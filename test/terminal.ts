import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { templateTags } from '../src/constants/templateTags';
import {
  validarEmail,
  validarEan13,
  validarSenha,
  validarUuid
} from '../src/utils';
import { validarCnh } from '../src/generators/cnh';
import { validarCnpj } from '../src/generators/cnpj';
import { validarCns } from '../src/generators/cns';
import { validarCpf } from '../src/generators/cpf';
import { validarCartao } from '../src/generators/creditCard';
import { validarPis } from '../src/generators/pis';
import { validarRg } from '../src/generators/rg';
import { validarTituloEleitor } from '../src/generators/tituloEleitor';
import { validarPlaca } from '../src/generators/vehicle';
import { InsomniaContext, TemplateTag, TemplateTagArgValue } from '../src/types';

type OutputValidator = (value: string | number) => boolean;

interface CliOptions {
  tag?: string;
  args: string[];
  env: Record<string, string>;
  list: boolean;
  help: boolean;
}

const knownBrands = ['Visa', 'Mastercard', 'Elo', 'Hipercard', 'American Express'];

const validators: Record<string, OutputValidator> = {
  cpf: (value) => validarCpf(String(value)),
  chavePixCpf: (value) => validarCpf(String(value)),
  cnpj: (value) => validarCnpj(String(value)),
  cnh: (value) => validarCnh(String(value)),
  rg: (value) => validarRg(String(value)),
  pis: (value) => validarPis(String(value)),
  numeroCNS: (value) => validarCns(String(value)),
  tituloEleitor: (value) => validarTituloEleitor(String(value)),
  placa: (value) => validarPlaca(String(value)),
  numeroCartao: (value) => validarCartao(String(value)),
  email: (value) => validarEmail(String(value)),
  emailExemplo: (value) => validarEmail(String(value)),
  emailCorporativo: (value) => validarEmail(String(value)),
  chavePixEmail: (value) => validarEmail(String(value)),
  ean: (value) => validarEan13(String(value)),
  senha: (value) => validarSenha(String(value)),
  uuid: (value) => validarUuid(String(value)),
  chaveIdempotencia: (value) => validarUuid(String(value)),
  correlationId: (value) => validarUuid(String(value)),
  idempotencyKey: (value) => validarUuid(String(value)),
  cartaoCompleto: validarCartaoCompleto
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFutureExpiry(value: string): boolean {
  const match = /^(\d{2})\/(\d{2})$/.exec(value);
  if (!match) return false;

  const month = Number(match[1]);
  const shortYear = Number(match[2]);
  if (month < 1 || month > 12) return false;

  const now = new Date();
  const currentYear = now.getFullYear();
  let year = Math.floor(currentYear / 100) * 100 + shortYear;
  if (year < currentYear) year += 100;

  return year > currentYear || month >= now.getMonth() + 1;
}

function validarCartaoCompleto(value: string | number): boolean {
  let data: unknown;
  try {
    data = JSON.parse(String(value));
  } catch (error) {
    if (error instanceof SyntaxError) return false;
    throw error;
  }

  if (!isRecord(data)) return false;

  const { numero, bandeira, cvv, validade } = data;
  if (
    typeof numero !== 'string'
    || typeof bandeira !== 'string'
    || typeof cvv !== 'string'
    || typeof validade !== 'string'
    || !knownBrands.includes(bandeira)
    || !validarCartao(numero)
    || !isFutureExpiry(validade)
  ) {
    return false;
  }

  const brandRules: Record<string, { prefix: RegExp; length: number; cvvLength: number }> = {
    Visa: { prefix: /^4/, length: 16, cvvLength: 3 },
    Mastercard: { prefix: /^5[1-5]/, length: 16, cvvLength: 3 },
    Elo: { prefix: /^(4011|4312|4389|4514|4573|6363|6550)/, length: 16, cvvLength: 3 },
    Hipercard: { prefix: /^606282/, length: 16, cvvLength: 3 },
    'American Express': { prefix: /^3[47]/, length: 15, cvvLength: 4 }
  };
  const rule = brandRules[bandeira];

  return rule.prefix.test(numero)
    && numero.length === rule.length
    && new RegExp(`^\\d{${rule.cvvLength}}$`).test(cvv);
}

function parseEnvironmentEntry(entry: string): [string, string] {
  const separator = entry.indexOf('=');
  if (separator <= 0) {
    throw new Error(`Variável Environment inválida: "${entry}". Use CHAVE=VALOR.`);
  }

  const key = entry.slice(0, separator).trim();
  if (!key) throw new Error('O nome da variável Environment não pode ser vazio.');
  return [key, entry.slice(separator + 1)];
}

function parseCliOptions(argv: string[]): CliOptions {
  const options: CliOptions = { args: [], env: {}, list: false, help: false };

  for (let index = 0; index < argv.length; index++) {
    const option = argv[index];
    if (option === '--help' || option === '-h') {
      options.help = true;
    } else if (option === '--list') {
      options.list = true;
    } else if (option === '--tag') {
      const name = argv[++index];
      if (!name) throw new Error('--tag exige o nome de uma tag.');
      if (options.tag) throw new Error('--tag só pode ser informado uma vez.');
      options.tag = name;
    } else if (option === '--arg') {
      if (index + 1 >= argv.length) throw new Error('--arg exige um valor.');
      options.args.push(argv[++index]);
    } else if (option === '--env') {
      const entry = argv[++index];
      if (entry === undefined) throw new Error('--env exige CHAVE=VALOR.');
      const [key, value] = parseEnvironmentEntry(entry);
      options.env[key] = value;
    } else {
      throw new Error(`Opção desconhecida: "${option}". Use --help para ver o uso.`);
    }
  }

  if (options.list && (options.tag || options.args.length > 0)) {
    throw new Error('--list não pode ser combinado com --tag ou --arg.');
  }
  if (!options.tag && options.args.length > 0) {
    throw new Error('--arg exige que --tag também seja informado.');
  }

  return options;
}

function findTag(name: string): TemplateTag {
  const tag = templateTags.find((candidate) => candidate.name === name);
  if (!tag) throw new Error(`Tag "${name}" não encontrada. Use --list para ver as tags.`);
  return tag;
}

function buildContext(env: Record<string, string>): InsomniaContext | undefined {
  if (Object.keys(env).length === 0) return undefined;
  return { env, context: { environment: env } };
}

function validateArguments(tag: TemplateTag, values: string[]): TemplateTagArgValue[] {
  if (values.length > tag.args.length) {
    throw new Error(`A tag "${tag.name}" aceita no máximo ${tag.args.length} argumento(s).`);
  }

  return tag.args.map((definition, index) => {
    const value = values[index] ?? definition.defaultValue;
    if (
      value !== undefined
      && definition.type === 'enum'
      && !definition.options?.some((option) => option.value === value)
    ) {
      const accepted = definition.options?.map((option) => option.value).join(', ') ?? '';
      throw new Error(`Valor inválido para "${definition.displayName}". Opções: ${accepted}`);
    }
    return value;
  });
}

async function promptArguments(
  tag: TemplateTag,
  question: (prompt: string) => Promise<string>
): Promise<TemplateTagArgValue[]> {
  const values: string[] = [];

  for (const definition of tag.args) {
    if (definition.type === 'enum' && definition.options?.length) {
      console.log(`\n${definition.displayName}:`);
      definition.options.forEach((option, index) => {
        console.log(`  ${index + 1}) ${option.displayName} [${option.value || 'aleatório'}]`);
      });

      const answer = await question('Selecione pelo número ou informe o valor: ');
      if (!answer.trim() && definition.defaultValue !== undefined) {
        values.push(definition.defaultValue);
        continue;
      }

      const selectedByIndex = Number(answer);
      const selectedOption = Number.isInteger(selectedByIndex)
        ? definition.options[selectedByIndex - 1]
        : definition.options.find((option) => option.value === answer);
      if (!selectedOption) {
        throw new Error(`Seleção inválida para "${definition.displayName}".`);
      }
      values.push(selectedOption.value);
      continue;
    }

    const answer = await question(`${definition.displayName}${definition.defaultValue ? ` [${definition.defaultValue}]` : ''}: `);
    values.push(answer || definition.defaultValue || '');
  }

  return validateArguments(tag, values);
}

async function promptEnvironment(
  question: (prompt: string) => Promise<string>,
  env: Record<string, string>
): Promise<void> {
  console.log('\nEnvironment (opcional): informe uma variável no formato CHAVE=VALOR.');
  console.log('Exemplo: EMAIL_LIST=teste@example.com');
  console.log('A variável só terá efeito se for suportada pela tag selecionada.');
  console.log('Pressione Enter sem digitar nada para continuar.');
  while (true) {
    const entry = await question('Environment> ');
    if (!entry.trim()) return;
    const [key, value] = parseEnvironmentEntry(entry);
    env[key] = value;
  }
}

function printTagList(): void {
  for (const tag of templateTags) {
    console.log(`${tag.name} — ${tag.description}`);
  }
}

function printResult(tag: TemplateTag, result: string | number): boolean {
  console.log(`\nTag: ${tag.name}`);
  console.log('Resultado:');
  if (typeof result === 'string') {
    const trimmed = result.trim();
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        console.log(JSON.stringify(JSON.parse(trimmed), null, 2));
      } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
        console.log(result);
      }
    } else {
      console.log(result);
    }
  } else {
    console.log(result);
  }

  if (result === null || result === undefined || String(result).trim() === '') {
    console.log('Validação: INVÁLIDO — resultado vazio.');
    return false;
  }

  const validator = validators[tag.name];
  if (!validator) {
    console.log('Validação: SEM VALIDADOR SEMÂNTICO — saída não vazia.');
    return true;
  }

  const valid = validator(result);
  console.log(`Validação semântica: ${valid ? 'VÁLIDO' : 'INVÁLIDO'}`);
  return valid;
}

function printHelp(): void {
  console.log(`Uso:
  npm run test:terminal                       modo interativo
  npm run test:terminal -- --list             lista as tags
  npm run test:terminal -- --tag cpf          executa uma tag
  npm run test:terminal -- --tag numeroCartao --arg Visa
  npm run test:terminal -- --tag cpf --env CPF_LIST=52998224725

Opções:
  --tag NOME       Tag a executar; sem esta opção inicia o modo interativo
  --arg VALOR      Argumento da tag; pode ser repetido conforme a definição
  --env CHAVE=VALOR Variável Environment; pode ser repetida
  --list           Lista tags disponíveis
  --help, -h       Exibe esta ajuda`);
}

async function runInteractive(env: Record<string, string>): Promise<boolean> {
  const terminal = createInterface({ input: stdin, output: stdout });
  try {
    console.log('Tags disponíveis:');
    console.log(templateTags.map((tag) => tag.name).join(', '));

    const name = (await terminal.question('\nNome da tag: ')).trim();
    const tag = findTag(name);
    const args = await promptArguments(tag, (prompt) => terminal.question(prompt));
    await promptEnvironment((prompt) => terminal.question(prompt), env);
    const result = await tag.run(buildContext(env), ...args);
    return printResult(tag, result);
  } finally {
    terminal.close();
  }
}

async function main(): Promise<void> {
  const options = parseCliOptions(process.argv.slice(2));
  if (options.help) {
    printHelp();
    return;
  }
  if (options.list) {
    printTagList();
    return;
  }
  if (!options.tag) {
    if (!stdin.isTTY || !stdout.isTTY) {
      throw new Error('Modo interativo exige um terminal. Use --tag NOME para execução direta.');
    }
    if (options.args.length > 0) throw new Error('--arg exige --tag para execução direta.');
    const valid = await runInteractive(options.env);
    if (!valid) process.exitCode = 1;
    return;
  }

  const tag = findTag(options.tag);
  const args = validateArguments(tag, options.args);
  const result = await tag.run(buildContext(options.env), ...args);
  if (!printResult(tag, result)) process.exitCode = 1;
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Erro: ${message}`);
  process.exitCode = 1;
});
