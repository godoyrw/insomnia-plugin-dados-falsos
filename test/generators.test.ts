/**
 * Testes de Qualidade — Dados Falsos
 * ===================================
 * Suite de testes para validação de formatos e integridade de dados.
 *
 * Objetivo: garantir que todos os dados gerados seguem os padrões esperados,
 * validando não apenas formato mas também qualidade real dos dados gerados
 * (dígitos verificadores, intervalos válidos, listas de valores conhecidos).
 *
 * Asserções usam o módulo nativo `node:assert` (modo strict) — não há mais
 * uma função `assert` customizada. O runner (`test`) e o relatório de
 * resultados continuam sendo um wrapper local, responsável por agrupar,
 * cronometrar e imprimir cada caso de teste no formato usado pelo CI.
 *
 * Execução:
 *   npm run test          # Executa uma vez
 *   npm run test:watch    # Modo watch
 *   npm run test:stress   # 100 execuções consecutivas (detecta flakiness)
 *
 * @author Roberto Godoy
 * @license MIT
 * @module test/generators
 */

// ============================================================================
// IMPORTS — NODE NATIVO
// ============================================================================

import { strict as assert } from 'node:assert';

// ============================================================================
// IMPORTS — CONSTANTS
// ============================================================================

import { CODIGO_UF_IBGE, DDD_CODES, STREET_TYPES, UF, TIMEZONES, LOCALIDADES } from '../src/constants/locations';
import * as BANKING from '../src/constants/banking';
import * as BUSINESS from '../src/constants/business';
import * as COUNTRIES_MOD from '../src/constants/countries';
import * as ENUMS from '../src/constants/enums';
import * as HTTP from '../src/constants/http';
import * as LOCATIONS from '../src/constants/locations';
import * as NAMES from '../src/constants/names';
import { COUNTRIES } from '../src/constants/countries';
import { EMAIL_DOMAINS } from '../src/constants/names';
import { CORPORATE_DOMAINS } from '../src/constants/business';
import { ACCOUNT_TYPES, BANKS } from '../src/constants/banking';
import {
  ACCEPT_HEADERS,
  ACCEPT_LANGUAGES,
  CACHE_CONTROLS,
  CONTENT_TYPES,
  HTTP_METHODS,
  HTTP_STATUS,
  USER_AGENTS
} from '../src/constants/http';

// ============================================================================
// IMPORTS — GERADORES POR DOMÍNIO
// ============================================================================

// Identidade e documentos
import { genFullName, genFirstName, genLastName, genNickname, genUsername, genBirthdate, genAge, genGender } from '../src/generators/identity';
import { genCpf, validarCpf } from '../src/generators/cpf';
import { genCnpj, validarCnpj } from '../src/generators/cnpj';
import { genCnh, validarCnh } from '../src/generators/cnh';
import { genRg, validarRg } from '../src/generators/rg';
import { genPassaporte } from '../src/generators/passaporte';
import { genCtps } from '../src/generators/ctps';
import { genCin } from '../src/generators/cin';
import { genNumeroProcesso, validarNumeroProcesso } from '../src/generators/numeroProcesso';
import { genPIS, validarPis } from '../src/generators/pis';
import { genTituloEleitor, validarTituloEleitor } from '../src/generators/tituloEleitor';
import { genConsentimentoLgpd } from '../src/generators/consentimentoLgpd';

// Contato
import { genEmail, genEmailExample, genPhone, genCellphone, genWhatsapp } from '../src/generators/contact';

// Endereço
import { genCep, genStreet, genAddressNumber, genComplement, genAddress, genNeighborhood, genCity, genStateUf, genTimezone, genEnderecoCompleto, validarEnderecoCompleto } from '../src/generators/address';

// Empresa e trabalho
import {
  genCompanyName,
  genCompanyFantasyName,
  genCorporateEmail,
  genPosition,
  genDepartment,
  genSalary,
  genWorkHours,
  genContractType,
  genEmployeeId,
  genAdmissionDate
} from '../src/generators/company';

// Financeiro
import { genCurrency, genAmount, genPaymentPlan, genPaymentStatus, genCoupon } from '../src/generators/financial';

// Datas e tempo
import { genDatetimeIso } from '../src/generators/datetime';

// Identificadores e segurança
import { genUuid, genUlid, genIdempotencyKey, genApiKey, genJwtToken, genPassword, genSha256Hash } from '../src/generators/identifiers';

// Conteúdo / texto
import { genHexColor, genBoolean, genContentTitle, genContentDescription, genLongText, genEmoji } from '../src/generators/content';

// E-commerce
import { genSku, genEan, genOrderId, genOrderStatus, genQuantity, genShippingType } from '../src/generators/ecommerce';

// Geolocalização
import { genLatitude, genLongitude, genIpv4, genIpv6 } from '../src/generators/geo';

// Países do mundo
import { genCountryName, genCountryCode, genCountryPhoneCode, genCountryCurrency, genCountryFull } from '../src/generators/countries';

// Saúde
import { genBloodType } from '../src/generators/bloodType';
import { genHealthPlan } from '../src/generators/healthPlan';
import { genAllergy } from '../src/generators/allergy';
import { genMedicalRecordNumber } from '../src/generators/medicalRecordNumber';
import { genCNS, validarCns } from '../src/generators/cns';
import { genProfessionalRegistration } from '../src/generators/professionalRegistration';

// Veicular
import { genChassi, genPlaca, genPlacaAntiga, genPlacaMercosul, genRenavam, validarChassi, validarPlaca, validarRenavam } from '../src/generators/vehicle';

// Fiscal
import { genChaveNfe, validarChaveNfe } from '../src/generators/nfe';
import { genInscricaoEstadual, validarInscricaoEstadual } from '../src/generators/inscricaoEstadual';

// Bancário
import { genAgencia, genCodigoBanco, genConta, genTipoConta } from '../src/generators/bancario';
import {
  genBoletoCompleto,
  genCodigoBarrasBoleto,
  genLinhaDigitavelBoleto,
  validarCodigoBarrasBoleto,
  validarLinhaDigitavelBoleto
} from '../src/generators/boleto';
import {
  crc16Pix,
  genChavePixCpf,
  genChavePixEmail,
  genChavePixTelefone,
  genPixAleatoria,
  genPixCopiaECola,
  validarPixCopiaECola
} from '../src/generators/pix';

// Cartão de crédito
import {
  genNumeroCartao,
  genBandeiraCartao,
  genCvv,
  genValidadeCartao,
  genCartaoCompleto,
  validarCartao
} from '../src/generators/creditCard';

// HTTP / API
import {
  genAccept,
  genAcceptLanguage,
  genAuthorizationBearer,
  genCacheControl,
  genContentType,
  genCorrelationId,
  genHttpIdempotencyKey,
  genHttpMethod,
  genHttpStatus,
  genUserAgent
} from '../src/generators/http';

// Educação
import {
  genEducationInstitution,
  genEducationCourse,
  genEducationLevel,
  genEducationStatus,
  genEducationPeriod,
  genEducationSemester,
  genEducationYear,
  genEducation
} from '../src/generators/education';

// ============================================================================
// IMPORTS — CATÁLOGO E UTILITÁRIOS
// ============================================================================

import { templateTags } from '../src/constants/templateTags';
import { validarUuid, validarData, validarEmail, validarSenha, validarEan13 } from '../src/utils';
import { randInt, pickRandom, genLista, MAX_LISTA } from '../src/utils';

// ============================================================================
// FRAMEWORK DE TESTES
// ============================================================================

/**
 * Resultado individual de um teste executado.
 */
interface TestResult {
  name: string;
  passed: boolean;
  error?: string;
}

/** Acumula os resultados de todos os testes executados nesta run. */
const results: TestResult[] = [];

/** Caso de teste registrado, síncrono ou assíncrono. */
interface TestCase {
  name: string;
  fn: () => void | Promise<void>;
}

/** Testes registrados, executados em ordem por `runTests`. */
const testCases: TestCase[] = [];

/**
 * Registra um caso de teste para execução posterior por `runTests`.
 *
 * @param {string} name Nome descritivo do teste.
 * @param {() => void | Promise<void>} fn Função contendo as asserções do teste.
 */
function test(name: string, fn: () => void | Promise<void>): void {
  testCases.push({ name, fn });
}

/**
 * Executa os testes registrados em sequência, aguardando os assíncronos,
 * mede o tempo de cada um e registra o resultado em `results`, imprimindo o
 * status no console com formatação colorida (ANSI). Qualquer erro lançado ou
 * Promise rejeitada é tratado como falha do teste.
 *
 * @returns {Promise<void>} Resolvida quando todos os testes terminarem.
 */
async function runTests(): Promise<void> {
  for (let i = 0; i < testCases.length; i++) {
    const { name, fn } = testCases[i];
    const start = performance.now();
    try {
      await fn();
      const ms = (performance.now() - start).toFixed(1);
      results.push({ name, passed: true });
      console.log(`  \x1b[32m✓\x1b[0m ${name} \x1b[37m(${ms}ms)\x1b[0m`);
    } catch (error) {
      const ms = (performance.now() - start).toFixed(1);
      results.push({ name, passed: false, error: String(error) });
      console.log(`  \x1b[31m✗\x1b[0m \x1b[1m${name}\x1b[0m \x1b[37m(${ms}ms)\x1b[0m`);
      console.log(`    \x1b[31m→ ${error}\x1b[0m`);
    }
  }
}

// ============================================================================
// UTILITÁRIOS
// ============================================================================

test('randInt: deve respeitar limites inclusivos em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const value = randInt(-5, 5);
    assert(value >= -5 && value <= 5, `Limite inválido na iteração ${i}: "${value}"`);
  }
});

test('pickRandom: deve lançar erro para lista vazia', () => {
  assert.throws(() => pickRandom([]), RangeError);
});

test('constantes: nenhum array de constantes deve repetir valores', () => {
  // Um valor repetido pesa em dobro no sorteio e costuma ser erro de cadastro.
  const modulos = { BANKING, BUSINESS, COUNTRIES_MOD, ENUMS, HTTP, LOCATIONS, NAMES };
  for (const [modulo, exportados] of Object.entries(modulos)) {
    for (const [nome, valor] of Object.entries(exportados)) {
      if (!Array.isArray(valor)) continue;
      const chaves = valor.map(item => JSON.stringify(item));
      const repetidos = chaves.filter((chave, i) => chaves.indexOf(chave) !== i);
      assert(repetidos.length === 0, `${modulo}.${nome} repete: ${repetidos.join(', ')}`);
    }
  }
});

// ============================================================================
// LISTAS GERADAS
// ============================================================================

/** Tags com o argumento Quantidade e a regra que cada item deve cumprir. */
const TAGS_COM_LISTA: Record<string, (valor: string) => boolean> = {
  nomeCompleto: v => v.split(' ').length >= 2,
  primeiroNome: v => v.length >= 2,
  sobrenome: v => v.length >= 2,
  cpf: validarCpf,
  cnpj: validarCnpj,
  email: validarEmail,
  telefone: v => /^\(\d{2}\) \d{4}-\d{4}$/.test(v),
  celular: v => /^\(\d{2}\) 9\d{4}-\d{4}$/.test(v),
  whatsapp: v => /^\+55 \d{2} 9\d{4}-\d{4}$/.test(v),
  uuid: validarUuid,
  numeroCNS: validarCns,
  pis: validarPis,
  placa: validarPlaca,
  // Documentos
  rg: validarRg,
  cnh: validarCnh,
  tituloEleitor: validarTituloEleitor,
  ctps: validarCpf,
  cin: validarCpf,
  passaporte: v => /^[A-Z]{2}\d{6}$/.test(v),
  numeroProcesso: validarNumeroProcesso,
  // Fiscal e veicular
  chaveNfe: validarChaveNfe,
  inscricaoEstadual: v => UF.some(uf => validarInscricaoEstadual(v, uf)),
  renavam: validarRenavam,
  chassi: v => validarChassi(v, true),
  placaAntiga: v => /^[A-Z]{3}\d{4}$/.test(v),
  placaMercosul: v => /^[A-Z]{3}\d[A-Z]\d{2}$/.test(v),
  // Identificadores
  ulid: v => /^[0-9A-HJKMNP-TV-Z]{26}$/.test(v),
  pixAleatoria: validarUuid,
  correlationId: validarUuid,
  idempotencyKey: validarUuid,
  // E-commerce
  ean: validarEan13,
  sku: v => /^SKU-\d{5}$/.test(v),
  pedido: v => /^ORD-\d{8}-\d{4}$/.test(v),
  // Pagamentos
  numeroCartao: validarCartao,
  linhaDigitavel: validarLinhaDigitavelBoleto,
  codigoBarrasBoleto: validarCodigoBarrasBoleto,
  pixCopiaECola: validarPixCopiaECola,
  conta: v => /^\d{5}-\d$/.test(v),
  // Contato, empresa e outros
  emailCorporativo: validarEmail,
  cep: v => /^\d{5}-\d{3}$/.test(v),
  usuario: v => /^\S{3,}$/.test(v),
  nomeUsuario: v => /^\S{3,}$/.test(v),
  nomeSocial: v => v.trim().length >= 2,
  razaoSocial: v => v.trim().length >= 3,
  matriculaFuncional: v => /^MAT-\d{6}$/.test(v),
  numeroProntuario: v => /\d/.test(v),
  cupom: v => /^[A-Z0-9]{3,}$/.test(v),
  ipv4: v => /^(192\.0\.2|198\.51\.100|203\.0\.113)\.\d{1,3}$/.test(v),
  ipv6: v => /^2001:db8:/i.test(v)
};

/** Opções passadas antes da Quantidade nas tags que têm outros argumentos. */
const OPCOES_LISTA: Record<string, string[]> = {
  cnpj: ['alfanumerico'],
  email: [''],
  chaveNfe: ['', ''],
  inscricaoEstadual: [''],
  numeroCartao: ['', 'valid']
};

async function executarTag(nome: string, ...args: string[]): Promise<string> {
  const tag = templateTags.find(item => item.name === nome);
  assert.ok(tag, `Tag ${nome} ausente`);
  return String(await tag.run({}, ...args));
}

test('genLista: quantidade 1, vazia ou ausente deve devolver o valor puro', () => {
  for (const quantidade of [undefined, null, '', ' ', 1, '1', ' 1 ']) {
    assert.equal(genLista(() => 'a', quantidade), 'a');
  }
});

test('genLista: deve devolver array JSON do tamanho pedido e sem repetidos', () => {
  for (const quantidade of [2, '3', MAX_LISTA]) {
    const valores = JSON.parse(genLista(genCpf, quantidade)) as string[];
    assert.equal(valores.length, Number(quantidade));
    assert.equal(new Set(valores).size, valores.length, 'Lista com repetidos');
  }
});

test('genLista: deve completar com repetidos quando faltam valores distintos', () => {
  assert.deepEqual(JSON.parse(genLista(() => 'a', 3)), ['a', 'a', 'a']);
});

test('genLista: deve rejeitar quantidade inválida', () => {
  for (const quantidade of [0, -1, 1.5, MAX_LISTA + 1, 'abc', '1e1', '0x10', true]) {
    assert.throws(() => genLista(genCpf, quantidade), RangeError, `Aceitou "${quantidade}"`);
  }
});

test('listas: somente as tags previstas devem ter Quantidade, sempre como último argumento', () => {
  const comQuantidade = templateTags.filter(tag => tag.args.some(arg => arg.displayName.startsWith('Quantidade')));
  assert.deepEqual(comQuantidade.map(tag => tag.name).sort(), Object.keys(TAGS_COM_LISTA).sort());
  for (const tag of comQuantidade) {
    const ultimo = tag.args[tag.args.length - 1];
    assert(ultimo.displayName.startsWith('Quantidade'), `Quantidade não é o último argumento de ${tag.name}`);
    assert.equal(ultimo.defaultValue, '1');
  }
});

test('listas: cada tag deve gerar valor puro por padrão e itens válidos em lista', async () => {
  for (const [nome, valido] of Object.entries(TAGS_COM_LISTA)) {
    const unico = await executarTag(nome);
    assert(valido(unico), `${nome} inválido sem quantidade: "${unico}"`);

    const opcoes = OPCOES_LISTA[nome] ?? [];
    const valores = JSON.parse(await executarTag(nome, ...opcoes, '5')) as string[];
    assert.equal(valores.length, 5, `${nome} gerou ${valores.length} itens`);
    for (const valor of valores) assert(valido(valor), `${nome} inválido na lista: "${valor}"`);
  }
});

test('listas: cnpj e email devem respeitar a opção própria da tag', async () => {
  const cnpjs = JSON.parse(await executarTag('cnpj', 'numerico', '10')) as string[];
  assert(cnpjs.every(v => /^\d{14}$/.test(v)), `CNPJ não numérico: ${cnpjs}`);
  const emails = JSON.parse(await executarTag('email', 'empresa.invalid', '10')) as string[];
  assert(emails.every(v => v.endsWith('@empresa.invalid')), `Domínio ignorado: ${emails}`);
});

test('listas: chaveNfe, inscricaoEstadual e numeroCartao devem respeitar as opções da tag', async () => {
  const chaves = JSON.parse(await executarTag('chaveNfe', 'SP', '65', '10')) as string[];
  assert(chaves.every(v => v.startsWith('35') && v.slice(20, 22) === '65'), `UF ou modelo ignorados: ${chaves}`);
  const inscricoes = JSON.parse(await executarTag('inscricaoEstadual', 'MG', '10')) as string[];
  assert(inscricoes.every(v => validarInscricaoEstadual(v, 'MG')), `UF ignorada: ${inscricoes}`);
  const cartoes = JSON.parse(await executarTag('numeroCartao', 'Visa', 'invalid', '10')) as string[];
  assert(cartoes.every(v => v.startsWith('4') && !validarCartao(v)), `Bandeira ou Luhn ignorados: ${cartoes}`);
});

// ============================================================================
// IDENTIDADE
// ============================================================================
/**
 * Testes de identidade, documentos e dados demográficos.
 * Cobre nomes completos, apelidos, usuário, CPF, CNPJ, CNH, RG, PIS/PASEP,
 * Título de Eleitor, nascimento, gênero e dados acadêmicos.
 */

test('nomeCompleto: deve ter pelo menos 2 palavras', () => {
  const v = genFullName();
  assert(v.split(' ').length >= 2, `Esperado 2+ palavras: "${v}"`);
});

test('nomeCompleto: não deve conter números ou caracteres especiais', () => {
  const v = genFullName();
  assert(!/[0-9!@#$%^&*()_+=[\]{};':"\\|,.<>/?]/.test(v), `Nome inválido: "${v}"`);
});

test('primeiroNome: deve ter pelo menos 2 caracteres', () => {
  const v = genFirstName();
  assert(v.length >= 2, `Esperado 2+ chars: "${v}"`);
});

test('primeiroNome: não deve conter números', () => {
  const v = genFirstName();
  assert(!/\d/.test(v), `Nome com número: "${v}"`);
});

test('sobrenome: deve ter pelo menos 2 caracteres', () => {
  const v = genLastName();
  assert(v.length >= 2, `Esperado 2+ chars: "${v}"`);
});

test('nomeSocial: deve ter pelo menos 2 caracteres', () => {
  const v = genNickname();
  assert(v.length >= 2, `Esperado 2+ chars: "${v}"`);
});

test('nomeUsuario: deve ter formato nome.sobrenome.numero ou nome_sobrenome_numero', () => {
  const v = genUsername();
  assert(/^[a-z]+[._][a-z]+[._]\d+$/.test(v), `Formato inválido: "${v}"`);
});

test('nomeUsuario: não deve conter acentos', () => {
  const v = genUsername();
  assert(!/[àáâãäåèéêëìíîïòóôõöùúûüçñ]/i.test(v), `Username com acento: "${v}"`);
});

test('usuario: deve ter formato nome.sobrenome.numero ou nome_sobrenome_numero', () => {
  const v = genUsername();
  assert(/^[a-z]+[._][a-z]+[._]\d+$/.test(v), `Formato inválido: "${v}"`);
});

test('usuario: não deve ser igual a nomeSocial (apelido)', () => {
  // usuario deve retornar username estruturado (ex: joao.silva.42), não apelido (ex: Mari)
  const v = genUsername();
  assert(/^[a-z]+[._][a-z]+[._]\d+$/.test(v), `usuario retornou apelido ao invés de username: "${v}"`);
});

test('cpf: deve ter 11 dígitos numéricos', () => {
  const v = genCpf();
  assert(/^\d{11}$/.test(v), `CPF inválido: "${v}"`);
});

test('cpf: deve ter dígito verificador válido (algoritmo Receita Federal)', () => {
  const v = genCpf();
  assert(validarCpf(v), `CPF com DV inválido: "${v}"`);
});

test('cpf: não deve ser sequência repetida', () => {
  const v = genCpf();
  assert(!/^(\d)\1{10}$/.test(v), `CPF sequência repetida: "${v}"`);
});

test('cnpj: alfanumérico deve ter 14 caracteres', () => {
  const v = genCnpj();
  assert(v.length === 14, `Esperado 14 chars: "${v}"`);
});

test('cnpj: alfanumérico deve ter base A-Z/0-9 e DVs numéricos', () => {
  const v = genCnpj();
  assert(/^[A-Z0-9]{12}\d{2}$/.test(v), `Formato inválido: "${v}"`);
});

test('cnpj: alfanumérico deve ter dígito verificador válido', () => {
  const v = genCnpj();
  assert(validarCnpj(v), `CNPJ AN com DV inválido: "${v}"`);
});

test('cnpj: numérico deve conter apenas dígitos', () => {
  const v = genCnpj(false);
  assert(/^\d{14}$/.test(v), `CNPJ numérico inválido: "${v}"`);
});

test('cnpj: numérico deve ter dígito verificador válido', () => {
  const v = genCnpj(false);
  assert(validarCnpj(v), `CNPJ numérico com DV inválido: "${v}"`);
});

test('cnpj: template tag deve expor os formatos alfanumérico e numérico', () => {
  const cnpjTag = templateTags.find(tag => tag.name === 'cnpj');
  assert.ok(cnpjTag, 'Tag cnpj ausente');

  const formato = cnpjTag.args.find(arg => arg.displayName === 'Formato');
  assert.ok(formato, 'Opção de formato ausente');
  assert.equal(formato.type, 'enum');
  assert.equal(formato.defaultValue, 'alfanumerico');
  assert(formato.options?.some(option => option.value === 'numerico'), 'Formato numérico não disponível');
});

test('cnh: deve ter exatamente 11 dígitos', () => {
  const v = genCnh();
  assert(/^\d{11}$/.test(v), `CNH inválida: "${v}"`);
});

test('cnh: não deve ser sequência repetida', () => {
  const v = genCnh();
  assert(!/^(\d)\1{10}$/.test(v), `CNH sequência repetida: "${v}"`);
});

test('cnh: deve possuir dígitos verificadores válidos', () => {
  const v = genCnh();
  assert(validarCnh(v), `CNH com dígitos verificadores inválidos: "${v}"`);
});

test('rg: deve ter exatamente 9 caracteres', () => {
  const v = genRg();
  assert(/^\d{8}[\dX]$/.test(v), `RG inválido: "${v}"`);
});

test('rg: não deve ser sequência repetida', () => {
  const v = genRg();
  assert(!/^(\d)\1{7}[\dX]$/.test(v), `RG sequência repetida: "${v}"`);
});

test('rg: deve possuir dígito verificador válido', () => {
  const v = genRg();
  assert(validarRg(v), `RG inválido: "${v}"`);
});

test('numeroProcesso: deve gerar formato CNJ e estar registrado', () => {
  const valor = genNumeroProcesso();
  assert(/^\d{7}-\d{2}\.\d{4}\.\d\.\d{2}\.\d{4}$/.test(valor), `Formato inválido: "${valor}"`);
  assert(templateTags.some(tag => tag.name === 'numeroProcesso'), 'Tag numeroProcesso não registrada');
});

test('numeroProcesso: deve validar módulo 97 e rejeitar formato ou DV inválidos', () => {
  assert(validarNumeroProcesso('0000001-74.2026.8.26.0001'), 'Número CNJ de referência deveria ser válido');
  assert(!validarNumeroProcesso('0000001-73.2026.8.26.0001'), 'DV incorreto deveria ser rejeitado');
  assert(!validarNumeroProcesso('0000001-74-2026-8-26-0001'), 'Formato incorreto deveria ser rejeitado');
});

test('numeroProcesso: deve gerar números válidos em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const valor = genNumeroProcesso();
    assert(validarNumeroProcesso(valor), `Número inválido na iteração ${i}: "${valor}"`);
  }
});

test('passaporte: deve seguir o formato sintético e estar registrado', () => {
  const valor = genPassaporte();
  assert(/^[A-Z]{2}\d{6}$/.test(valor), `Formato sintético inválido: "${valor}"`);
  assert(templateTags.some(tag => tag.name === 'passaporte'), 'Tag passaporte não registrada');
});

test('ctps: deve usar CPF válido e estar registrada', () => {
  const valor = genCtps();
  assert(validarCpf(valor), `Identificador CTPS inválido: "${valor}"`);
  assert(templateTags.some(tag => tag.name === 'ctps'), 'Tag ctps não registrada');
});

test('cin: deve usar CPF válido e estar registrada', () => {
  const valor = genCin();
  assert(validarCpf(valor), `Número CIN inválido: "${valor}"`);
  assert(templateTags.some(tag => tag.name === 'cin'), 'Tag cin não registrada');
});

test('dataNascimento: deve estar no formato YYYY-MM-DD', () => {
  const v = genBirthdate();
  assert(/^\d{4}-\d{2}-\d{2}$/.test(v), `Formato inválido: "${v}"`);
});

test('dataNascimento: deve ser uma data real e válida', () => {
  const v = genBirthdate();
  const [ano, mes, dia] = v.split('-').map(Number);
  assert(validarData(ano, mes, dia), `Data irreal: "${v}"`);
});

test('dataNascimento: deve ser entre 18 e 70 anos atrás', () => {
  const v = genBirthdate();
  const [anoNasc, mesNasc, diaNasc] = v.split('-').map(Number);
  const agora = new Date();
  const aniversarioAindaNaoOcorreu =
    agora.getMonth() + 1 < mesNasc ||
    (agora.getMonth() + 1 === mesNasc && agora.getDate() < diaNasc);
  const idade = agora.getFullYear() - anoNasc - (aniversarioAindaNaoOcorreu ? 1 : 0);
  assert(idade >= 18 && idade <= 70, `Idade fora do intervalo: ${idade} anos`);
});

test('idade: deve retornar anos completos entre 18 e 70', () => {
  const idade = genAge();
  assert(Number.isInteger(idade) && idade >= 18 && idade <= 70, `Idade inválida: ${idade}`);
});

test('idade: deve estar registrada como template tag', () => {
  assert(templateTags.some(tag => tag.name === 'idade'), 'Tag idade não registrada');
});

test('genero: deve ser um dos valores válidos', () => {
  const validos = ['masculino', 'feminino', 'nao_binario', 'prefiro_nao_dizer'];
  const v = genGender();
  assert(validos.includes(v), `Gênero inválido: "${v}"`);
});

test('instituicaoEnsino: deve estar registrada como template tag', () => {
  const tag = templateTags.find(item => item.name === 'instituicaoEnsino');
  assert(Boolean(tag), 'Tag instituicaoEnsino não registrada');
});

test('instituicaoEnsino: deve gerar valor não vazio', () => {
  const v = genEducationInstitution();
  assert(v.length > 0, 'Instituição vazia');
});

test('curso: deve estar registrada como template tag', () => {
  const tag = templateTags.find(item => item.name === 'curso');
  assert(Boolean(tag), 'Tag curso não registrada');
});

test('curso: deve gerar valor não vazio', () => {
  const v = genEducationCourse();
  assert(v.length > 0, 'Curso vazio');
});

test('nivelFormacao: deve gerar valor não vazio', () => {
  const v = genEducationLevel();
  assert(v.length > 0, 'Nível vazio');
});

test('statusAcademico: deve gerar valor não vazio', () => {
  const v = genEducationStatus();
  assert(v.length > 0, 'Status vazio');
});

test('periodoAcademico: deve gerar valor não vazio', () => {
  const v = genEducationPeriod();
  assert(v.length > 0, 'Período vazio');
});

test('semestreAcademico: deve ter formato válido', () => {
  const v = genEducationSemester();
  assert(/^\d+º Semestre$/.test(v), `Semestre inválido: "${v}"`);
});

test('anoAcademico: deve estar entre 2000 e o ano atual', () => {
  const v = genEducationYear();
  assert(v >= 2000 && v <= new Date().getFullYear(), `Ano inválido: ${v}`);
});

test('registroAcademico: deve retornar objeto completo', () => {
  const v = genEducation();
  assert(typeof v.institution === 'string' && v.institution.length > 0, 'Instituição ausente');
  assert(typeof v.course === 'string' && v.course.length > 0, 'Curso ausente');
  assert(typeof v.level === 'string' && v.level.length > 0, 'Nível ausente');
  assert(typeof v.status === 'string' && v.status.length > 0, 'Status ausente');
  assert(typeof v.semester === 'string' && v.semester.length > 0, 'Semestre ausente');
  assert(typeof v.year === 'number', 'Ano ausente');
  assert(typeof v.period === 'string' && v.period.length > 0, 'Período ausente');
});

test('registroAcademico: nível deve ser compatível com o curso', () => {
  const tecnologos = [
    'Análise e Desenvolvimento de Sistemas', 'Tecnologia da Informação', 'Segurança da Informação', 'Marketing',
    'Design Gráfico', 'Logística', 'Recursos Humanos', 'Gestão Comercial', 'Gestão Financeira'
  ];
  const semMba = ['Medicina', 'Enfermagem', 'Odontologia', 'Direito', 'Pedagogia'];
  for (let i = 0; i < 5000; i++) {
    const { course, level } = genEducation();
    const grau = tecnologos.includes(course) ? 'Tecnólogo' : course === 'Pedagogia' ? 'Licenciatura' : 'Bacharelado';
    const niveis = [grau, 'Graduação', 'Pós-Graduação', 'Especialização'];
    if (!semMba.includes(course)) niveis.push('MBA');
    if (grau !== 'Tecnólogo') niveis.push('Mestrado', 'Doutorado');
    assert(niveis.includes(level), `Combinação improvável: ${course} / ${level}`);
  }
});

test('registroAcademico: semestre e ano devem respeitar duração e status', () => {
  const pos: Record<string, number> = {
    'Pós-Graduação': 3, 'Especialização': 3, MBA: 3, Mestrado: 4, Doutorado: 8
  };
  const cursos: Record<string, number> = {
    Medicina: 12, Direito: 10, 'Engenharia Civil': 10, 'Administração': 8, Pedagogia: 8,
    'Análise e Desenvolvimento de Sistemas': 5, 'Logística': 4
  };
  for (let i = 0; i < 5000; i++) {
    const anoAntes = new Date().getFullYear();
    const v = genEducation();
    const contexto = JSON.stringify(v);
    const semestre = Number(/^(\d+)º Semestre$/.exec(v.semester)?.[1]);
    const duracao = pos[v.level] ?? cursos[v.course];
    assert(semestre >= 1 && semestre <= (duracao ?? 10), `Semestre além da duração: ${contexto}`);
    if (v.status === 'Concluído' && duracao) {
      assert.equal(semestre, duracao, `Concluído fora do último semestre: ${contexto}`);
    }
    if (v.status === 'Cursando' || v.status === 'Em andamento') {
      assert(v.year >= anoAntes && v.year <= new Date().getFullYear(), `Em curso fora do ano atual: ${contexto}`);
    }
  }
});

test('registroAcademico: graduação só presencial não deve sair em EAD', () => {
  const presenciais = ['Direito', 'Medicina', 'Enfermagem', 'Odontologia', 'Psicologia'];
  const graduacao = ['Bacharelado', 'Graduação'];
  for (let i = 0; i < 5000; i++) {
    const v = genEducation();
    if (presenciais.includes(v.course) && graduacao.includes(v.level)) {
      assert(v.period !== 'EAD', `Graduação vedada em EAD: ${JSON.stringify(v)}`);
    }
  }
});

test('pis: deve ter exatamente 11 dígitos numéricos', () => {
  const v = genPIS();
  assert(/^\d{11}$/.test(v), `PIS inválido: "${v}"`);
});

test('pis: deve ter dígito verificador válido (algoritmo oficial)', () => {
  const v = genPIS();
  assert(validarPis(v), `PIS com DV inválido: "${v}"`);
});

test('tituloEleitor: deve ter exatamente 12 dígitos numéricos', () => {
  const v = genTituloEleitor();
  assert(/^\d{12}$/.test(v), `Título de Eleitor inválido: "${v}"`);
});

test('tituloEleitor: deve ter dígito verificador válido (algoritmo oficial)', () => {
  const v = genTituloEleitor();
  assert(validarTituloEleitor(v), `Título de Eleitor com DV inválido: "${v}"`);
});

test('tituloEleitor: resto zero no primeiro DV deve resultar em 1 para SP e MG', () => {
  const titulos = ['000000000116', '000000000213'];
  for (const titulo of titulos) {
    assert(validarTituloEleitor(titulo), `Título com primeiro DV de resto zero inválido: "${titulo}"`);
    assert(!validarTituloEleitor(`${titulo.slice(0, 10)}0${titulo[11]}`), `Aceitou primeiro DV 0: "${titulo}"`);
  }
});

test('tituloEleitor: resto zero no segundo DV deve resultar em 1 para SP e MG', () => {
  const titulos = ['200000000141', '400000000281'];
  for (const titulo of titulos) {
    assert(validarTituloEleitor(titulo), `Título com segundo DV de resto zero inválido: "${titulo}"`);
    assert(!validarTituloEleitor(`${titulo.slice(0, 11)}0`), `Aceitou segundo DV 0: "${titulo}"`);
  }
});

test('tituloEleitor: deve ser válido em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const v = genTituloEleitor();
    assert(validarTituloEleitor(v), `Título inválido na iteração ${i}: "${v}"`);
  }
});

test('tituloEleitor: UF deve ser entre 01 e 28', () => {
  const v = genTituloEleitor();
  const uf = parseInt(v.substring(8, 10));
  assert(uf >= 1 && uf <= 28, `UF inválida: ${uf}`);
});

test('consentimentoLgpd: deve gerar registro sintético válido e estar registrada', () => {
  const value = genConsentimentoLgpd();
  const date = new Date(value.data);
  const tag = templateTags.find(item => item.name === 'consentimentoLgpd');

  assert(typeof value.aceito === 'boolean', 'Aceite deve ser booleano');
  assert(Number.isFinite(date.getTime()) && date.toISOString() === value.data, `Data ISO inválida: "${value.data}"`);
  assert(date.getTime() <= Date.now(), `Data futura: "${value.data}"`);
  assert(/^\d+\.\d+$/.test(value.versaoPolitica), `Versão inválida: "${value.versaoPolitica}"`);
  assert(value.finalidade.trim().length > 0, 'Finalidade não pode ser vazia');
  assert(tag, 'Tag consentimentoLgpd não registrada');
});

// ============================================================================
// CONTATO
// ============================================================================
/**
 * Testes de contato e comunicação.
 * Cobre e-mails, telefones, celulares e WhatsApp.
 */

test('email: deve ter formato válido (RFC 5322)', () => {
  const v = genEmail();
  assert(validarEmail(v), `Email inválido: "${v}"`);
});

test('email: não deve ter espaços', () => {
  const v = genEmail();
  assert(!v.includes(' '), `Email com espaço: "${v}"`);
});

test('email: domínio aleatório deve ser reservado para testes', () => {
  const reservado = /^example\.(com|net|org)$/;
  assert(EMAIL_DOMAINS.every(domain => reservado.test(domain)), 'A lista contém domínio não reservado');
  const v = genEmail();
  assert(reservado.test(v.split('@')[1]), `Email pode pertencer a domínio real: "${v}"`);
});

test('email: domínio customizado explícito deve continuar funcionando', () => {
  const v = genEmail('empresa.invalid');
  assert(v.endsWith('@empresa.invalid'), `Domínio customizado ignorado: "${v}"`);
});

test('emailExemplo: deve usar domínio example.com', () => {
  const v = genEmailExample();
  assert(v.endsWith('@example.com') || v.includes('@example.com'), `Domínio inválido: "${v}"`);
});

test('emailExemplo: deve ter formato válido', () => {
  const v = genEmailExample();
  assert(validarEmail(v), `Email exemplo inválido: "${v}"`);
});

test('telefone: deve ter formato (XX) XXXX-XXXX', () => {
  const v = genPhone();
  assert(/^\(\d{2}\) \d{4}-\d{4}$/.test(v), `Formato inválido: "${v}"`);
});

test('telefone: fixo, celular e WhatsApp devem usar DDD atribuído pela Anatel', () => {
  const valores = [genPhone(), genCellphone(), genWhatsapp()];
  for (const value of valores) {
    const digits = value.replace(/\D/g, '');
    const ddd = value.startsWith('+55') ? digits.slice(2, 4) : digits.slice(0, 2);
    assert(DDD_CODES.includes(ddd), `DDD não atribuído: ${ddd} em "${value}"`);
  }
});

test('celular: deve ter formato (XX) 9XXXX-XXXX', () => {
  const v = genCellphone();
  assert(/^\(\d{2}\) 9\d{4}-\d{4}$/.test(v), `Formato inválido: "${v}"`);
});

test('celular: deve começar com dígito 9', () => {
  const v = genCellphone();
  const digits = v.replace(/\D/g, '');
  assert(digits[2] === '9', `Celular sem dígito 9: "${v}"`);
});

test('whatsapp: deve ter formato +55 XX 9XXXX-XXXX', () => {
  const v = genWhatsapp();
  assert(/^\+55 \d{2} 9\d{4}-\d{4}$/.test(v), `Formato inválido: "${v}"`);
});

test('whatsapp: deve ter código +55 (Brasil)', () => {
  const v = genWhatsapp();
  assert(v.startsWith('+55'), `Código país inválido: "${v}"`);
});

// ============================================================================
// ENDEREÇO
// ============================================================================
/**
 * Testes de endereços brasileiros.
 * Cobre CEP, logradouro, número, complemento, bairro, cidade, UF e timezone.
 */

test('cep: deve ter formato XXXXX-XXX', () => {
  const v = genCep();
  assert(/^\d{5}-\d{3}$/.test(v), `Formato inválido: "${v}"`);
});

test('cep: não deve ser todos zeros', () => {
  const v = genCep();
  assert(v !== '00000-000', `CEP zerado: "${v}"`);
});

test('logradouro: deve ter pelo menos 3 caracteres', () => {
  const v = genStreet();
  assert(v.length >= 3, `Logradouro muito curto: "${v}"`);
});

test('logradouro: deve começar com tipo (Rua, Av, etc)', () => {
  const v = genStreet();
  const vt = STREET_TYPES.some(tipo => v.startsWith(tipo));
  assert(vt, `Sem tipo de logradouro: "${v}"`);
});

test('numero: deve ser inteiro positivo', () => {
  const v = genAddressNumber();
  assert(/^\d+$/.test(v) && parseInt(v) > 0, `Número inválido: "${v}"`);
});

test('complemento: deve ter pelo menos 2 caracteres', () => {
  const v = genComplement();
  assert(v.length >= 2, `Complemento muito curto: "${v}"`);
});

test('endereco: deve ter pelo menos 3 caracteres', () => {
  const v = genAddress();
  assert(v.length >= 3, `Endereço muito curto: "${v}"`);
});

test('enderecoNumero: deve conter vírgula separando rua e número', () => {
  const v = `${genStreet()}, ${genAddressNumber()}`;
  assert(/^.+,\s\d+$/.test(v), `Formato inválido: "${v}"`);
});

test('bairro: deve ter pelo menos 2 caracteres', () => {
  const v = genNeighborhood();
  assert(v.length >= 2, `Bairro muito curto: "${v}"`);
});

test('cidade: deve ter pelo menos 2 caracteres', () => {
  const v = genCity();
  assert(v.length >= 2, `Cidade muito curta: "${v}"`);
});

test('estado: deve ser uma UF brasileira válida', () => {
  const v = genStateUf();
  assert(UF.includes(v), `UF inválida: "${v}"`);
});

test('enderecoCompleto: deve ter todos os campos preenchidos', () => {
  const v = genEnderecoCompleto();
  assert.deepStrictEqual(Object.keys(v), ['cep', 'logradouro', 'numero', 'complemento', 'bairro', 'cidade', 'uf']);
  assert(Object.values(v).every(campo => campo.length > 0), `Campo vazio: ${JSON.stringify(v)}`);
});

test('enderecoCompleto: cidade, UF e CEP devem combinar em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const v = genEnderecoCompleto();
    assert(validarEnderecoCompleto(v), `Sem relação na iteração ${i}: ${JSON.stringify(v)}`);
  }
});

test('enderecoCompleto: deve respeitar cada UF informada', () => {
  for (const uf of UF) {
    for (let i = 0; i < 50; i++) {
      const v = genEnderecoCompleto(uf);
      assert(v.uf === uf && validarEnderecoCompleto(v), `UF ${uf}: ${JSON.stringify(v)}`);
    }
  }
});

test('enderecoCompleto: UF aleatória deve sortear os estados por igual', () => {
  const total = 27000;
  const contagem = new Map<string, number>();
  for (let i = 0; i < total; i++) {
    const { uf } = genEnderecoCompleto();
    contagem.set(uf, (contagem.get(uf) ?? 0) + 1);
  }
  for (const uf of UF) {
    const vezes = contagem.get(uf) ?? 0;
    // Esperado: 1000 por UF, com desvio padrão próximo de 31.
    assert(vezes > 750 && vezes < 1250, `UF ${uf} saiu ${vezes} vezes em ${total}`);
  }
});

test('enderecoCompleto: UF fixa deve sortear todas as cidades dela', () => {
  for (const uf of UF) {
    const esperadas = LOCALIDADES.filter(local => local.uf === uf).map(local => local.cidade);
    const geradas = new Set(Array.from({ length: 200 }, () => genEnderecoCompleto(uf).cidade));
    assert(geradas.size === esperadas.length && esperadas.every(cidade => geradas.has(cidade)), `UF ${uf}: ${Array.from(geradas).join(", ")}`);
  }
});

test('enderecoCompleto: deve recusar UF inexistente', () => {
  assert.throws(() => genEnderecoCompleto('XX'), RangeError);
});

test('enderecoCompleto: validador deve recusar cidade, UF ou CEP que não combinam', () => {
  const ok = { cep: '80240-317', cidade: 'Curitiba', uf: 'PR' };
  assert(validarEnderecoCompleto(ok), 'Recusou endereço coerente');
  for (const troca of [{ cep: '69005-060' }, { cidade: 'Manaus' }, { uf: 'AM' }, { cep: '80240317' }]) {
    assert(!validarEnderecoCompleto({ ...ok, ...troca }), `Aceitou: ${JSON.stringify(troca)}`);
  }
});

test('enderecoCompleto: faixas de CEP não devem se sobrepor', () => {
  const faixas = LOCALIDADES.flatMap(local => [...local.faixasCep]).sort((a, b) => a[0] - b[0]);
  faixas.forEach(([inicio, fim], i) => {
    assert(inicio <= fim && (i === 0 || inicio > faixas[i - 1][1]), `Faixa inválida: ${inicio}-${fim}`);
  });
});

test('timezone: deve ser uma timezone IANA válida', () => {
  const v = genTimezone();
  assert(TIMEZONES.includes(v), `Timezone inválida: "${v}"`);
  TIMEZONES.forEach(timeZone => {
    assert.doesNotThrow(() => new Intl.DateTimeFormat('pt-BR', { timeZone }), `Timezone inexistente: "${timeZone}"`);
  });
});

// ============================================================================
// EMPRESA
// ============================================================================
/**
 * Testes de representação empresarial e dados sintéticos de RH.
 * Cobre dados da empresa, cargo, departamento, remuneração e vínculo de trabalho.
 */

test('razaoSocial: deve ter pelo menos 3 caracteres', () => {
  const v = genCompanyName();
  assert(v.length >= 3, `Razão social muito curta: "${v}"`);
});

test('razaoSocial: deve conter sufixo legal (LTDA, S/A, etc)', () => {
  const v = genCompanyName();
  assert(/(LTDA|S\.?A\.?|EIRELI|ME|EPP|SS|SRL)/i.test(v), `Sem sufixo legal: "${v}"`);
});

test('nomeFantasia: deve ter pelo menos 2 caracteres', () => {
  const v = genCompanyFantasyName();
  assert(v.length >= 2, `Nome fantasia muito curto: "${v}"`);
});

test('emailCorporativo: deve ter formato válido', () => {
  const v = genCorporateEmail();
  assert(validarEmail(v), `Email corporativo inválido: "${v}"`);
});

test('emailCorporativo: deve usar domínio reservado para testes', () => {
  assert(CORPORATE_DOMAINS.every(domain => domain.endsWith('.example.com')), 'A lista contém domínio não reservado');
  const v = genCorporateEmail();
  assert(v.endsWith('.example.com'), `Email corporativo pode pertencer a domínio real: "${v}"`);
});

test('cargo: deve ter pelo menos 2 caracteres', () => {
  const v = genPosition();
  assert(v.length >= 2, `Cargo muito curto: "${v}"`);
});

test('departamento: deve ter pelo menos 2 caracteres', () => {
  const v = genDepartment();
  assert(v.length >= 2, `Departamento muito curto: "${v}"`);
});

test('salario: deve ser um valor mensal sintético dentro da faixa definida', () => {
  const v = genSalary();
  assert(v >= 1500 && v <= 30000, `Salário fora da faixa: ${v}`);
  assert(Math.abs(v * 100 - Math.round(v * 100)) < 1e-8, `Salário deve ter no máximo duas casas decimais: ${v}`);
});

test('cargaHoraria: deve ser uma carga semanal comum', () => {
  assert([20, 30, 36, 40, 44].includes(genWorkHours()));
});

test('tipoContrato: deve retornar uma modalidade sintética conhecida', () => {
  assert(['CLT', 'PJ', 'Estágio', 'Temporário', 'Aprendiz', 'Autônomo'].includes(genContractType()));
});

test('matriculaFuncional: deve seguir o formato sintético MAT-000000', () => {
  assert(/^MAT-\d{6}$/.test(genEmployeeId()));
});

test('dataAdmissao: deve ser ISO e não estar no futuro', () => {
  const value = genAdmissionDate();
  assert(/^\d{4}-\d{2}-\d{2}$/.test(value), `Formato inválido: "${value}"`);
  const parsed = new Date(`${value}T00:00:00Z`);
  assert(Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value, `Data inválida: "${value}"`);
  assert(value <= new Date().toISOString().slice(0, 10), `Data futura: "${value}"`);
});

test('dados RH: as cinco tags devem estar registradas no catálogo', () => {
  const names = ['salario', 'cargaHoraria', 'tipoContrato', 'matriculaFuncional', 'dataAdmissao'];
  for (const name of names) {
    assert(templateTags.some(tag => tag.name === name), `Tag não registrada: "${name}"`);
  }
});

// ============================================================================
// FINANCEIRO
// ============================================================================
/**
 * Testes financeiros e comerciais básicos.
 * Cobre moeda, valores, planos, status de pagamento e cupons.
 */

test('moeda: deve ser BRL', () => {
  const v = genCurrency();
  assert(v === 'BRL', `Moeda inválida: "${v}"`);
});

test('valor: deve ser número positivo maior que zero', () => {
  const v = genAmount();
  assert(typeof v === 'number' && v > 0, `Valor inválido: ${v}`);
});

test('valor: deve ter no máximo 2 casas decimais', () => {
  const v = genAmount();
  const str = v.toFixed(2);
  assert(/^\d+\.\d{2}$/.test(str), `Casas decimais inválidas: ${str}`);
});

test('plano: deve ser um dos valores válidos', () => {
  const validos = ['gratuito', 'profissional', 'empresarial'];
  const v = genPaymentPlan();
  assert(validos.includes(v), `Plano inválido: "${v}"`);
});

test('statusPagamento: deve ser um dos valores válidos', () => {
  const validos = ['pago', 'pendente', 'falhou', 'reembolsado'];
  const v = genPaymentStatus();
  assert(validos.includes(v), `Status inválido: "${v}"`);
});

test('cupom: deve ter pelo menos 4 caracteres', () => {
  const v = genCoupon();
  assert(v.length >= 4, `Cupom muito curto: "${v}"`);
});

test('cupom: deve ser alfanumérico em maiúsculas', () => {
  const v = genCoupon();
  assert(/^[A-Z0-9]+$/.test(v), `Cupom com formato inválido: "${v}"`);
});

// ============================================================================
// DATAS E TEMPO
// ============================================================================
/**
 * Testes de data, hora e fuso horário.
 * Cobre timestamps ISO 8601 e a validade real dos valores gerados.
 */

test('datetimeIso: deve ter formato ISO 8601 completo', () => {
  const v = genDatetimeIso();
  assert(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(v), `Formato inválido: "${v}"`);
});

test('datetimeIso: deve ser uma data e hora reais', () => {
  const v = genDatetimeIso();
  const d = new Date(v);
  assert(!isNaN(d.getTime()), `Data inválida: "${v}"`);
});

test('datetimeIso: horas deve estar entre 0-23', () => {
  const v = genDatetimeIso();
  const hora = parseInt(v.split('T')[1].split(':')[0]);
  assert(hora >= 0 && hora <= 23, `Hora inválida: ${hora}`);
});

test('datetimeIso: minutos deve estar entre 0-59', () => {
  const v = genDatetimeIso();
  const min = parseInt(v.split('T')[1].split(':')[1]);
  assert(min >= 0 && min <= 59, `Minutos inválidos: ${min}`);
});

// ============================================================================
// IDENTIFICADORES E SEGURANÇA
// ============================================================================
/**
 * Testes de identificação e segurança.
 * Cobre UUIDs, ULIDs, chaves, tokens JWT, senhas e hashes SHA256.
 */

test('uuid: deve ter formato UUID v4 válido e a tag não deve exigir parâmetro', async () => {
  const v = genUuid();
  assert(validarUuid(v), `UUID v4 inválido: "${v}"`);

  const uuidTag = templateTags.find(tag => tag.name === 'uuid');
  assert.ok(uuidTag, 'Tag uuid ausente');
  assert.deepEqual(uuidTag.args.map(arg => arg.displayName), ['Quantidade (1 a 100)']);

  const generated = await uuidTag.run(undefined);
  assert(validarUuid(String(generated)), `UUID v4 inválido: "${generated}"`);
  assert.equal(String(generated)[14], '4', `UUID não é versão 4: "${generated}"`);
});

test('uuid: deve sobrepor a tag nativa do Insomnia e aceitar seus argumentos', async () => {
  const uuidTag = templateTags.find(tag => tag.name === 'uuid');
  assert.ok(uuidTag, 'Tag uuid ausente');
  assert((uuidTag.priority ?? 0) < 0, 'Prioridade deve ser menor que a das tags nativas');
  for (const versao of ['v4', 'v1']) {
    const valor = String(await uuidTag.run({}, versao));
    assert(validarUuid(valor), `UUID inválido com '${versao}': "${valor}"`);
  }
});

test('uuid: deve ter 5 segmentos separados por hífen', () => {
  const v = genUuid();
  const segs = v.split('-');
  assert(segs.length === 5, `Segmentos inválidos: "${v}"`);
  assert(
    segs[0].length === 8 && segs[1].length === 4 && segs[2].length === 4 && segs[3].length === 4 && segs[4].length === 12,
    `Tamanho de segmento inválido: "${v}"`
  );
});

test('ulid: deve ter 26 caracteres', () => {
  const v = genUlid();
  assert(v.length === 26, `ULID com tamanho inválido: "${v}"`);
});

test('ulid: deve conter apenas caracteres Crockford Base32', () => {
  const v = genUlid();
  assert(/^[0123456789ABCDEFGHJKMNPQRSTVWXYZ]{26}$/.test(v), `ULID com chars inválidos: "${v}"`);
});

test('ulid: deve codificar o timestamp atual nos 10 primeiros caracteres', () => {
  const chars = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  const antes = Date.now();
  const v = genUlid();
  const depois = Date.now();
  const timestamp = v.slice(0, 10).split('').reduce((total, c) => total * 32 + chars.indexOf(c), 0);
  assert(timestamp >= antes && timestamp <= depois, `Timestamp inválido no ULID: "${v}"`);
});

test('chaveIdempotencia: deve ser UUID v4 válido', () => {
  const v = genIdempotencyKey();
  assert(validarUuid(v), `Chave de idempotência inválida: "${v}"`);
});

test('chaveApi: deve ter pelo menos 32 caracteres', () => {
  const v = genApiKey();
  assert(v.length >= 32, `API Key muito curta: "${v}"`);
});

test('chaveApi: deve conter apenas caracteres alfanuméricos e underscores', () => {
  const v = genApiKey();
  assert(/^[a-zA-Z0-9_]+$/.test(v), `API Key com chars inválidos: "${v}"`);
});

test('tokenJwt: deve ter 3 partes separadas por ponto', () => {
  const v = genJwtToken();
  assert(v.split('.').length === 3, `JWT sem 3 partes: "${v}"`);
});

test('tokenJwt: header deve ser Base64 decodificável com alg e typ', () => {
  const v = genJwtToken();
  const header = JSON.parse(Buffer.from(v.split('.')[0], 'base64').toString());
  assert(header.alg && header.typ === 'JWT', `Header JWT inválido: ${JSON.stringify(header)}`);
});

test('senha: deve ter pelo menos 12 caracteres', () => {
  const v = genPassword();
  assert(v.length >= 12, `Senha muito curta: "${v}"`);
});

test('senha: deve ser forte (maiúscula, minúscula, número, especial)', () => {
  const v = genPassword();
  assert(validarSenha(v), `Senha fraca: "${v}"`);
});

test('hashSha256: deve ter exatamente 64 caracteres hexadecimais', () => {
  const v = genSha256Hash();
  assert(/^[a-f0-9]{64}$/.test(v), `Hash SHA256 inválido: "${v}"`);
});

// ============================================================================
// CONTEÚDO / TEXTO
// ============================================================================
/**
 * Testes de geração de conteúdo textual e utilitário.
 * Cobre títulos, descrições, textos longos, emojis, cores e booleanos.
 */

test('corHex: deve ter formato #RRGGBB válido', () => {
  const v = genHexColor();
  assert(/^#[0-9A-Fa-f]{6}$/.test(v), `Cor hex inválida: "${v}"`);
});

test('corHex: deve ter exatamente 7 caracteres', () => {
  const v = genHexColor();
  assert(v.length === 7, `Cor hex com tamanho inválido: "${v}"`);
});

test('booleano: deve ser exatamente "true" ou "false"', () => {
  const v = genBoolean();
  assert(v === 'true' || v === 'false', `Booleano inválido: "${v}"`);
});

test('titulo: deve ter pelo menos 3 caracteres', () => {
  const v = genContentTitle();
  assert(v.length >= 3, `Título muito curto: "${v}"`);
});

test('titulo: não deve ser apenas espaços', () => {
  const v = genContentTitle();
  assert(v.trim().length > 0, `Título vazio: "${v}"`);
});

test('descricao: deve ter pelo menos 5 caracteres', () => {
  const v = genContentDescription();
  assert(v.length >= 5, `Descrição muito curta: "${v}"`);
});

test('textoLongo: deve ter pelo menos 50 caracteres', () => {
  const v = genLongText();
  assert(v.length >= 50, `Texto longo muito curto: ${v.length} chars`);
});

test('textoLongo: deve ter no máximo 500 caracteres', () => {
  const v = genLongText();
  assert(v.length <= 500, `Texto longo muito grande: ${v.length} chars`);
});

test('emoji: deve ter pelo menos 1 caractere', () => {
  const v = genEmoji();
  assert(v.length > 0, 'Emoji vazio');
});

// ============================================================================
// E-COMMERCE / PEDIDOS
// ============================================================================
/**
 * Testes voltados a comércio eletrônico e pedidos.
 * Cobre SKU, EAN, pedidos, status, quantidade e frete.
 */

test('sku: deve ter formato SKU-XXXXX', () => {
  const v = genSku();
  assert(/^SKU-\d{5}$/.test(v), `SKU inválido: "${v}"`);
});

test('ean: deve ter 13 dígitos', () => {
  const v = genEan();
  assert(/^\d{13}$/.test(v), `EAN inválido: "${v}"`);
});

test('ean: deve ter dígito verificador válido (EAN-13)', () => {
  const v = genEan();
  assert(validarEan13(v), `EAN-13 com DV inválido: "${v}"`);
});

test('pedido: deve ter formato ORD-YYYYMMDD-XXXX', () => {
  const v = genOrderId();
  assert(/^ORD-\d{8}-\d{4}$/.test(v), `Pedido inválido: "${v}"`);
});

test('pedido: data embutida deve ser válida', () => {
  const v = genOrderId();
  const dateStr = v.split('-')[1];
  const ano = parseInt(dateStr.slice(0, 4));
  const mes = parseInt(dateStr.slice(4, 6));
  const dia = parseInt(dateStr.slice(6, 8));
  assert(validarData(ano, mes, dia), `Data do pedido inválida: "${dateStr}"`);
});

test('statusPedido: deve ser um dos valores válidos', () => {
  const validos = ['criado', 'pago', 'enviado', 'entregue', 'cancelado'];
  const v = genOrderStatus();
  assert(validos.includes(v), `Status de pedido inválido: "${v}"`);
});

test('quantidade: deve ser inteiro positivo', () => {
  const v = genQuantity();
  assert(Number.isInteger(v) && v > 0, `Quantidade inválida: ${v}`);
});

test('quantidade: deve estar em intervalo realista (1-9999)', () => {
  const v = genQuantity();
  assert(v >= 1 && v <= 9999, `Quantidade fora do intervalo: ${v}`);
});

test('frete: deve ser um dos valores válidos', () => {
  const validos = ['padrao', 'expresso'];
  const v = genShippingType();
  assert(validos.includes(v), `Frete inválido: "${v}"`);
});

// ============================================================================
// GEOLOCALIZAÇÃO E REDE
// ============================================================================
/**
 * Testes de geolocalização e rede.
 * Cobre coordenadas geográficas e endereços IPv4/IPv6.
 */

test('latitude: deve estar entre -90 e 90', () => {
  const v = parseFloat(genLatitude());
  assert(v >= -90 && v <= 90, `Latitude fora do intervalo: ${v}`);
});

test('latitude: deve ter casas decimais (não inteiro)', () => {
  const v = genLatitude();
  assert(v.includes('.'), `Latitude sem decimais: "${v}"`);
});

test('longitude: deve estar entre -180 e 180', () => {
  const v = parseFloat(genLongitude());
  assert(v >= -180 && v <= 180, `Longitude fora do intervalo: ${v}`);
});

test('longitude: deve ter casas decimais (não inteiro)', () => {
  const v = genLongitude();
  assert(v.includes('.'), `Longitude sem decimais: "${v}"`);
});

test('ipv4: deve ter 4 octetos', () => {
  const v = genIpv4();
  assert(v.split('.').length === 4, `IPv4 com octetos incorretos: "${v}"`);
});

test('ipv4: octetos devem estar entre 0 e 255', () => {
  const v = genIpv4();
  v.split('.').map(Number).forEach(o => {
    assert(o >= 0 && o <= 255, `Octeto inválido ${o} em "${v}"`);
  });
});

test('ipv4: não deve ser IP privado (deve ser documentação RFC 5737)', () => {
  const v = genIpv4();
  assert(
    v.startsWith('192.0.2.') || v.startsWith('198.51.100.') || v.startsWith('203.0.113.'),
    `IPv4 fora da faixa de documentação: "${v}"`
  );
});

test('ipv4: deve permanecer em faixa RFC 5737 em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const v = genIpv4();
    assert(
      v.startsWith('192.0.2.') || v.startsWith('198.51.100.') || v.startsWith('203.0.113.'),
      `IPv4 fora da faixa de documentação na iteração ${i}: "${v}"`
    );
  }
});

test('ipv6: deve ter formato válido com dois pontos', () => {
  const v = genIpv6();
  assert(v.includes(':') && v.split(':').length >= 4, `IPv6 inválido: "${v}"`);
});

// ============================================================================
// PAÍSES DO MUNDO
// ============================================================================
/**
 * Testes de contexto internacional.
 * Cobre nomes, códigos ISO, códigos de telefone e moedas de países.
 */

test('pais: deve ter pelo menos 3 caracteres', () => {
  const v = genCountryName();
  assert(v.length >= 3, `País muito curto: "${v}"`);
});

test('pais: não deve conter números', () => {
  const v = genCountryName();
  assert(!/\d/.test(v), `País com número: "${v}"`);
});

test('codigoPais: deve ser sigla ISO 3166-1 alpha-2 (2 letras maiúsculas)', () => {
  const v = genCountryCode();
  assert(/^[A-Z]{2}$/.test(v), `Código de país inválido: "${v}"`);
});

test('codigoPais: cada código ISO e cada nome devem aparecer em um só país', () => {
  for (const campo of ['code', 'name'] as const) {
    const vistos = new Set<string>();
    COUNTRIES.forEach(pais => {
      const chave = pais[campo].toLowerCase();
      assert(!vistos.has(chave), `${campo} repetido: "${pais[campo]}"`);
      vistos.add(chave);
    });
  }
});

test('codigoTelefonePais: deve começar com +', () => {
  const v = genCountryPhoneCode();
  assert(v.startsWith('+'), `Código sem +: "${v}"`);
});

test('codigoTelefonePais: deve ter apenas dígitos após +', () => {
  const v = genCountryPhoneCode();
  assert(/^\+\d+(-\d+)?$/.test(v), `Código de telefone inválido: "${v}"`);
});

test('codigoTelefonePais: todos os países devem ter DDI de 1 a 3 dígitos e código de área opcional', () => {
  COUNTRIES.forEach(({ name, phoneCode }) => {
    assert(/^\+\d{1,3}(-\d{3,4})?$/.test(phoneCode), `Código inválido para ${name}: "${phoneCode}"`);
  });
});

test('moedaPais: deve ser sigla ISO 4217 (3 letras maiúsculas)', () => {
  const v = genCountryCurrency();
  assert(/^[A-Z]{3}$/.test(v), `Moeda inválida: "${v}"`);
});

test('paisCompleto: deve ter todos os campos obrigatórios', () => {
  const v = genCountryFull() as any;
  assert(
    v && v.name && v.code && v.phoneCode && v.currency,
    `Objeto país incompleto: ${JSON.stringify(v)}`
  );
});

test('paisCompleto: código deve bater com nome do país', () => {
  const v = genCountryFull() as any;
  assert(/^[A-Z]{2}$/.test(v.code), `Código do país inválido: "${v.code}"`);
  assert(v.name.length >= 3, `Nome do país muito curto: "${v.name}"`);
});

// ============================================================================
// SAÚDE
// ============================================================================
/**
 * Testes de dados de saúde.
 * Cobre tipo sanguíneo, prontuário, CNS, convênio, alergias e conselhos
 * profissionais (CRM, CREA, OAB, CRO, COREN).
 */

test('tipoSanguineo: deve ser um dos tipos sanguíneos válidos', () => {
  const validos = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const v = genBloodType();
  assert(validos.includes(v), `Tipo sanguíneo inválido: "${v}"`);
});

test('tipoSanguineo: deve seguir o formato Letra+/- ou AB+/-', () => {
  const v = genBloodType();
  assert(/^(A|B|AB|O)[+-]$/.test(v), `Formato inválido: "${v}"`);
});

test('numeroProntuario: deve ter formato com prefixo e números', () => {
  const v = genMedicalRecordNumber();
  // Deve ter padrão como "PRONT 123456" ou similar
  assert(/^[A-Z]+[A-Z ]* [0-9]+$/.test(v), `Formato inválido: "${v}"`);
});

test('numeroCNS: deve ser CNS definitivo válido em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const v = genCNS();
    assert(/^[12]\d{14}$/.test(v), `CNS deve ter 15 dígitos e começar com 1 ou 2: "${v}"`);
    assert(validarCns(v), `CNS inválido na iteração ${i}: "${v}"`);
    const soma = v.split('').reduce((total, digito, indice) => total + Number(digito) * (15 - indice), 0);
    assert(soma % 11 === 0, `Soma ponderada do CNS inválida: "${v}"`);
  }
});

test('convenio: deve ser uma string não vazia', () => {
  const v = genHealthPlan();
  assert(typeof v === 'string' && v.length > 0, `Convênio inválido: "${v}"`);

  // Verificar se é um dos planos conhecidos
  const planosConhecidos = [
    'Amil', 'SulAmérica', 'Bradesco Saúde', 'Unimed', 'NotreDame Intermédica',
    'Hapvida', 'Santa Casa', 'Biomédica', 'Freedom Health', 'GNDI', 'Golden Cross',
    'Filipenson', 'Qualicorp', 'Porto Seguro Saúde', 'Allianz Saúde'
  ];
  assert(planosConhecidos.includes(v), `Convênio não reconhecido: "${v}"`);
});

test('alergia: deve ser uma string não vazia', () => {
  const v = genAllergy();
  assert(typeof v === 'string' && v.length > 0, `Alergia inválida: "${v}"`);

  // Verificar se é uma das alergias conhecidas
  const alergiasConhecidas = [
    'Penicilina', 'Lactose', 'Glúten', 'Pólen', 'Ácaro', 'Marisco (camarão, lagosta, etc.)',
    'Amendoim', 'Castanhas', 'Ovos', 'Leite', 'Soja', 'Trigo', 'Peixe', 'Frutas cítricas',
    'Álcool', 'Latex', 'Picada de inseto', 'Poeira', 'Mofo', 'Medicamentos à base de sulfa'
  ];
  assert(alergiasConhecidas.includes(v), `Alergia não reconhecida: "${v}"`);
});

test('conselhoProfissional: deve gerar CRM quando especificado', () => {
  const v = genProfessionalRegistration('CRM');
  // Formato: CRM-UF XXXXX ou CRM/UF XXXXX
  assert(/^CRM-[A-Z]{2} [0-9]+$|^CRM\/[A-Z]{2} [0-9]+$/.test(v), `Formato CRM inválido: "${v}"`);
});

test('conselhoProfissional: deve gerar CREA quando especificado', () => {
  const v = genProfessionalRegistration('CREA');
  // Formato: CREA-UF XXXXX-D (com dígito verificador)
  assert(/^CREA-[A-Z]{2} [0-9]+-[0-9]$|^CREA\/[A-Z]{2} [0-9]+-[0-9]$/.test(v), `Formato CREA inválido: "${v}"`);
});

test('conselhoProfissional: deve gerar OAB quando especificado', () => {
  const v = genProfessionalRegistration('OAB');
  // Formato: OAB/UF XXXXX ou OAB-UF XXXXX, opcionalmente com letra sufixo
  assert(/^OAB\/[A-Z]{2} [0-9]+(-[A-Z])?$|^OAB-[A-Z]{2} [0-9]+(-[A-Z])?$/.test(v), `Formato OAB inválido: "${v}"`);
});

test('conselhoProfissional: deve funcionar sem parâmetro (qualquer conselho)', () => {
  const v = genProfessionalRegistration();
  // Deve corresponder a algum formato de conselho conhecido
  const formatoValido = /^(CRM|CREA|OAB|CRO|COREN)[\-\/][A-Z]{2} [0-9]+(-[0-9A-Z])?$/.test(v);
  assert(formatoValido, `Formato de conselho profissional inválido: "${v}"`);
});

// ============================================================================
// BANCÁRIO
// ============================================================================
/**
 * Testes de dados bancários sintéticos.
 * Cobre agência, conta, bancos, tipos de conta e chaves Pix.
 */

test('agencia: deve ter exatamente 4 dígitos numéricos', () => {
  const v = genAgencia();
  assert(/^\d{4}$/.test(v), `Agência inválida: "${v}"`);
});

test('agencia: não deve ser 0000', () => {
  const v = genAgencia();
  assert(v !== '0000', `Agência zerada: "${v}"`);
});

test('agencia: deve ser válida em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const v = genAgencia();
    assert(/^\d{4}$/.test(v) && v !== '0000', `Agência inválida na iteração ${i}: "${v}"`);
  }
});

test('conta: deve ter formato XXXXX-X', () => {
  const v = genConta();
  assert(/^\d{5}-\d$/.test(v), `Conta inválida: "${v}"`);
});

test('conta: número principal deve estar entre 10000 e 99999', () => {
  const v = genConta();
  const numero = parseInt(v.split('-')[0]);
  assert(numero >= 10000 && numero <= 99999, `Número de conta inválido: ${numero}`);
});

test('conta: dígito verificador deve ser entre 0 e 9', () => {
  const v = genConta();
  const dv = parseInt(v.split('-')[1]);
  assert(dv >= 0 && dv <= 9, `Dígito verificador inválido: ${dv}`);
});

test('conta: deve ser válida em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const v = genConta();
    assert(/^\d{5}-\d$/.test(v), `Conta inválida na iteração ${i}: "${v}"`);
  }
});

test('pixAleatoria: deve ser UUID v4 válido', () => {
  const v = genPixAleatoria();
  assert(validarUuid(v), `Chave Pix Aleatória inválida: "${v}"`);
});

test('pixAleatoria: deve ter formato UUID v4', () => {
  const v = genPixAleatoria();
  assert(
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(v),
    `Formato UUID v4 inválido para Pix: "${v}"`
  );
});

test('pixAleatoria: deve ser válida em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const v = genPixAleatoria();
    assert(validarUuid(v), `Pix inválida na iteração ${i}: "${v}"`);
  }
});

test('bancario: novas tags devem estar registradas no catálogo', () => {
  const names = ['codigoBanco', 'tipoConta', 'chavePixCpf', 'chavePixEmail', 'chavePixTelefone'];
  for (const name of names) {
    assert(templateTags.some(tag => tag.name === name), `Tag bancária ausente: "${name}"`);
  }
});

test('codigoBanco: deve usar código FEBRABAN/COMPE e banco conhecidos', () => {
  const value = genCodigoBanco();
  assert(BANKS.some(bank => value === `${bank.code} - ${bank.name}`), `Banco inválido: "${value}"`);
});

test('tipoConta: deve ser um tipo de conta aceito', () => {
  const value = genTipoConta();
  assert(ACCOUNT_TYPES.includes(value as typeof ACCOUNT_TYPES[number]), `Tipo de conta inválido: "${value}"`);
});

test('chavePixCpf: deve gerar CPF válido', () => {
  const value = genChavePixCpf();
  assert(validarCpf(value), `Chave Pix CPF inválida: "${value}"`);
});

test('chavePixEmail: deve gerar e-mail válido', () => {
  const value = genChavePixEmail();
  assert(validarEmail(value), `Chave Pix e-mail inválida: "${value}"`);
});

test('chavePixTelefone: deve usar o formato E.164 brasileiro', () => {
  const value = genChavePixTelefone();
  assert(/^\+55\d{11}$/.test(value), `Chave Pix telefone inválida: "${value}"`);
});

test('boleto: as três tags devem estar registradas no catálogo', () => {
  const names = ['linhaDigitavel', 'codigoBarrasBoleto', 'boletoCompleto'];
  for (const name of names) {
    assert(templateTags.some(tag => tag.name === name), `Tag de boleto ausente: "${name}"`);
  }
});

test('codigoBarrasBoleto: deve ter 44 dígitos e DV geral válido', () => {
  const value = genCodigoBarrasBoleto();
  assert(/^\d{44}$/.test(value), `Código de barras inválido: "${value}"`);
  assert(validarCodigoBarrasBoleto(value), `DV do código de barras inválido: "${value}"`);
});

test('linhaDigitavel: deve ter o formato de boleto e DVs válidos', () => {
  const value = genLinhaDigitavelBoleto();
  assert(/^\d{5}\.\d{5} \d{5}\.\d{6} \d{5}\.\d{6} \d \d{14}$/.test(value), `Linha digitável inválida: "${value}"`);
  assert(validarLinhaDigitavelBoleto(value), `DVs da linha digitável inválidos: "${value}"`);
  assert(validarLinhaDigitavelBoleto(value.replace(/[. ]/g, '')), 'Linha digitável sem formatação deve ser aceita');
});

test('boleto: código e linha devem ser válidos em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const boleto = genBoletoCompleto();
    assert(validarCodigoBarrasBoleto(boleto.codigoBarras), `Código inválido na iteração ${i}`);
    assert(validarLinhaDigitavelBoleto(boleto.linhaDigitavel), `Linha inválida na iteração ${i}`);
  }
});

test('boleto: validadores devem rejeitar dígitos verificadores alterados', () => {
  const codigo = genCodigoBarrasBoleto();
  const codigoAlterado = `${codigo.slice(0, 4)}${(Number(codigo[4]) + 1) % 10}${codigo.slice(5)}`;
  assert(!validarCodigoBarrasBoleto(codigoAlterado), 'Código com DV geral alterado foi aceito');

  const linha = genLinhaDigitavelBoleto();
  const linhaAlterada = `${linha.slice(0, 9)}${(Number(linha[9]) + 1) % 10}${linha.slice(10)}`;
  assert(!validarLinhaDigitavelBoleto(linhaAlterada), 'Linha com DV de campo alterado foi aceita');
});

test('boletoCompleto: deve manter código de barras e linha digitável correlacionados', () => {
  const boleto = genBoletoCompleto();
  const digitos = boleto.linhaDigitavel.replace(/[. ]/g, '');
  const codigoReconstruido =
    digitos.slice(0, 4) +
    digitos[32] +
    digitos.slice(33, 47) +
    digitos.slice(4, 9) +
    digitos.slice(10, 20) +
    digitos.slice(21, 31);

  assert.equal(codigoReconstruido, boleto.codigoBarras, 'Os formatos não representam o mesmo boleto');
});

// ============================================================================
// PIX COPIA E COLA
// ============================================================================
/**
 * Testes do BR Code estático: estrutura TLV, campos obrigatórios e CRC16.
 */

test('pixCopiaECola: CRC16 deve bater com o vetor de referência CCITT-FALSE', () => {
  assert.equal(crc16Pix('123456789'), '29B1');
});

test('pixCopiaECola: deve aceitar o exemplo do manual do BR Code', () => {
  const exemplo = '00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-426655440000'
    + '5204000053039865802BR5913Fulano de Tal6008BRASILIA62070503***63041D3D';
  assert(validarPixCopiaECola(exemplo), 'Exemplo do Banco Central rejeitado');
});

test('pixCopiaECola: deve ter chave aleatória UUID, BRL e país BR', () => {
  const v = genPixCopiaECola();
  assert(v.startsWith('000201'), `Início inválido: "${v}"`);
  assert(/0014br\.gov\.bcb\.pix0136[0-9a-f-]{36}/.test(v), `Chave aleatória ausente: "${v}"`);
  assert(v.includes('5303986') && v.includes('5802BR'), `Moeda ou país inválidos: "${v}"`);
  assert(/6304[0-9A-F]{4}$/.test(v), `CRC ausente: "${v}"`);
});

test('pixCopiaECola: deve rejeitar payload alterado', () => {
  const v = genPixCopiaECola();
  const alterado = v.replace('5802BR', '5802AR');
  assert(!validarPixCopiaECola(alterado), `Aceitou payload alterado: "${alterado}"`);
});

test('pixCopiaECola: deve ser válido em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const v = genPixCopiaECola();
    assert(validarPixCopiaECola(v), `Inválido na iteração ${i}: "${v}"`);
  }
});

// ============================================================================
// FISCAL
// ============================================================================
/**
 * Testes de chave de acesso de NF-e/NFC-e e de inscrição estadual.
 */

test('chaveNfe: deve ter 44 dígitos, modelo 55 ou 65 e DV válido', () => {
  const v = genChaveNfe();
  assert(/^\d{44}$/.test(v), `Formato inválido: "${v}"`);
  assert(['55', '65'].includes(v.slice(20, 22)), `Modelo inválido: "${v}"`);
  assert(validarChaveNfe(v), `Chave inválida: "${v}"`);
});

test('chaveNfe: deve respeitar UF e modelo escolhidos na tag', async () => {
  for (const uf of UF) {
    const v = await executarTag('chaveNfe', uf, '65');
    assert.equal(v.slice(0, 2), CODIGO_UF_IBGE[uf], `cUF errado para ${uf}: "${v}"`);
    assert.equal(v.slice(20, 22), '65', `Modelo errado: "${v}"`);
  }
});

test('chaveNfe: emissão deve estar nos últimos 24 meses e DV alterado deve falhar', () => {
  const hoje = new Date();
  const atual = hoje.getFullYear() * 12 + hoje.getMonth();
  for (let i = 0; i < 200; i++) {
    const v = genChaveNfe();
    const emissao = (2000 + Number(v.slice(2, 4))) * 12 + Number(v.slice(4, 6)) - 1;
    assert(atual - emissao >= 0 && atual - emissao <= 23, `Emissão fora do intervalo: "${v}"`);
    const dvErrado = v.slice(0, 43) + ((Number(v[43]) + 1) % 10);
    assert(!validarChaveNfe(dvErrado), `Aceitou DV errado: "${dvErrado}"`);
  }
});

test('chaveNfe: deve ser válida em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const v = genChaveNfe();
    assert(validarChaveNfe(v), `Inválida na iteração ${i}: "${v}"`);
  }
});

test('inscricaoEstadual: deve aceitar os exemplos do SINTEGRA', () => {
  const exemplos: [string, string][] = [
    ['AC', '01.004.823/001-12'], ['AL', '24000004-8'], ['AP', '03.012.345-9'],
    ['BA', '1000003-06'], ['CE', '06000001-5'], ['DF', '07.300.001.001-09'],
    ['GO', '10.987.654-7'], ['MA', '12000038-5'], ['MT', '0013000001-9'],
    ['MG', '062.307.904/0081'], ['PA', '15-999999-5'], ['PR', '123.45678-50'],
    ['PE', '0321418-40'], ['PI', '19.301.656-7'], ['RJ', '99.999.99-3'],
    ['RN', '20.040.040-1'], ['RS', '224/3658792'], ['RO', '0000000062521-3'],
    ['RR', '24006628-1'], ['SC', '251.040.852'], ['SP', '110.042.490.114'],
    ['SE', '27123456-3']
  ];
  for (const [uf, ie] of exemplos) {
    assert(validarInscricaoEstadual(ie, uf), `Exemplo de ${uf} rejeitado: "${ie}"`);
  }
});

test('inscricaoEstadual: deve rejeitar DV alterado e UF trocada', () => {
  assert(!validarInscricaoEstadual('110.042.490.115', 'SP'), 'Aceitou DV errado de SP');
  assert(!validarInscricaoEstadual('110.042.490.114', 'RJ'), 'Aceitou IE de SP como RJ');
  for (const uf of UF) {
    const v = genInscricaoEstadual(uf);
    const dvErrado = v.slice(0, -1) + ((Number(v.slice(-1)) + 1) % 10);
    assert(!validarInscricaoEstadual(dvErrado, uf), `Aceitou DV errado de ${uf}: "${dvErrado}"`);
  }
});

test('inscricaoEstadual: a tag deve respeitar a UF escolhida', async () => {
  for (const uf of UF) {
    const v = await executarTag('inscricaoEstadual', uf);
    assert(/^\d+$/.test(v), `IE com caracteres inválidos: "${v}"`);
    assert(validarInscricaoEstadual(v, uf), `IE inválida para ${uf}: "${v}"`);
  }
});

test('inscricaoEstadual: deve ser válida nas 27 UFs em 1000 iterações', () => {
  for (const uf of UF) {
    for (let i = 0; i < 1000; i++) {
      const v = genInscricaoEstadual(uf);
      assert(validarInscricaoEstadual(v, uf), `Inválida em ${uf} na iteração ${i}: "${v}"`);
    }
  }
});

// ============================================================================
// VEICULAR
// ============================================================================
/**
 * Testes de veículos e placas brasileiras.
 * Cobre placas no formato antigo (AAA9999) e Mercosul (AAA9A99).
 */

test('placa: deve ter exatamente 7 caracteres', () => {
  const v = genPlaca();
  assert(v.length === 7, `Placa com tamanho inválido: "${v}"`);
});

test('placa: deve ser formato antigo ou Mercosul', () => {
  const v = genPlaca();
  assert(validarPlaca(v), `Formato de placa inválido: "${v}"`);
});

test('placaAntiga: deve ter formato AAA9999', () => {
  const v = genPlacaAntiga();
  assert(/^[A-Z]{3}\d{4}$/.test(v), `Formato antigo inválido: "${v}"`);
});

test('placaAntiga: deve ter 3 letras seguidas de 4 dígitos', () => {
  const v = genPlacaAntiga();
  assert(/^[A-Z]{3}/.test(v), `Letras iniciais inválidas: "${v}"`);
  assert(/\d{4}$/.test(v), `Dígitos finais inválidos: "${v}"`);
});

test('placaMercosul: deve ter formato AAA9A99', () => {
  const v = genPlacaMercosul();
  assert(/^[A-Z]{3}\d[A-Z]\d{2}$/.test(v), `Formato Mercosul inválido: "${v}"`);
});

test('placaMercosul: deve ter letra na 5ª posição (índice 4)', () => {
  const v = genPlacaMercosul();
  assert(/[A-Z]/.test(v[4]), `5ª posição não é letra: "${v}"`);
});

test('renavam: deve ter 11 dígitos e DV válido', () => {
  const v = genRenavam();
  assert(/^\d{11}$/.test(v), `Formato inválido: "${v}"`);
  assert(validarRenavam(v), `DV inválido: "${v}"`);
});

test('renavam: deve rejeitar DV alterado', () => {
  const v = genRenavam();
  const dvErrado = v.slice(0, 10) + ((Number(v[10]) + 1) % 10);
  assert(!validarRenavam(dvErrado), `Aceitou DV errado: "${dvErrado}"`);
});

test('renavam: deve ser válido em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const v = genRenavam();
    assert(validarRenavam(v), `Inválido na iteração ${i}: "${v}"`);
  }
});

test('chassi: deve ter 17 caracteres sem I, O e Q e WMI brasileiro', () => {
  const v = genChassi();
  assert(/^9[A-HJ-NPR-Z0-9]{12}\d{4}$/.test(v), `Formato inválido: "${v}"`);
});

test('chassi: deve aceitar o VIN de referência e rejeitar DV alterado', () => {
  assert(validarChassi('1M8GDM9AXKP042788', true), 'VIN de referência rejeitado');
  assert(!validarChassi('1M8GDM9A1KP042788', true), 'Aceitou DV errado');
  assert(!validarChassi('1M8GDM9AXKP04278I'), 'Aceitou letra nos 4 últimos');
});

test('chassi: deve ser válido com DV em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const v = genChassi();
    assert(validarChassi(v, true), `Inválido na iteração ${i}: "${v}"`);
  }
});

// ============================================================================
// CARTÃO DE CRÉDITO
// ============================================================================
/**
 * Testes de cartão de crédito sintético.
 * Cobre número (algoritmo de Luhn), bandeira, CVV, validade e o objeto
 * completo gerado por `genCartaoCompleto`.
 */

test('genNumeroCartao: deve gerar número válido pelo algoritmo de Luhn', () => {
  const numero = genNumeroCartao();
  assert(validarCartao(numero), `Número inválido: "${numero}"`);
});

test('genNumeroCartao: Visa deve evitar prefixos Elo em 20000 iterações', () => {
  const eloVisaPrefixes = ['4011', '4312', '4389', '4514', '4573'];

  for (let i = 0; i < 20000; i++) {
    const numero = genNumeroCartao('Visa');
    assert(/^4\d{15}$/.test(numero), `Formato Visa inválido na iteração ${i}: "${numero}"`);
    assert(validarCartao(numero), `Número Visa inválido na iteração ${i}: "${numero}"`);
    assert(
      !eloVisaPrefixes.some((prefix) => numero.startsWith(prefix)),
      `Prefixo Visa também atribuído ao Elo na iteração ${i}: "${numero}"`
    );
  }
});

test('genNumeroCartao: Mastercard deve incluir a série 2 (2221–2720)', () => {
  let encontrouSerie2 = false;

  for (let i = 0; i < 1000; i++) {
    const numero = genNumeroCartao('Mastercard');
    const prefixo = Number(numero.slice(0, 4));
    const serieTradicional = /^5[1-5]\d{14}$/.test(numero);
    const serie2 = /^\d{16}$/.test(numero) && prefixo >= 2221 && prefixo <= 2720;

    assert(serieTradicional || serie2, `Prefixo Mastercard inválido: "${numero}"`);
    assert(validarCartao(numero), `Número Mastercard inválido: "${numero}"`);
    encontrouSerie2 ||= serie2;
  }

  assert(encontrouSerie2, 'Nenhum prefixo Mastercard da série 2 foi gerado');
});

test('genNumeroCartao: American Express deve ter 15 dígitos', () => {
  const numero = genNumeroCartao('American Express');
  assert(/^3[47]\d{13}$/.test(numero), `Formato Amex inválido: "${numero}"`);
  assert(validarCartao(numero), `Número Amex inválido: "${numero}"`);
});

test('genNumeroCartao: deve permitir gerar Luhn inválido para testes negativos', () => {
  const numero = genNumeroCartao('Visa', true);
  assert(/^4\d{15}$/.test(numero), `Formato Visa inválido: "${numero}"`);
  assert(!validarCartao(numero), `Número deveria ser inválido por Luhn: "${numero}"`);
});

test('genBandeiraCartao: deve retornar uma bandeira conhecida', () => {
  const bandeiras = ['Visa', 'Mastercard', 'Elo', 'Hipercard', 'American Express'];
  const b = genBandeiraCartao();
  assert(bandeiras.includes(b), `Bandeira desconhecida: "${b}"`);
});

test('genCvv: deve ter 3 dígitos por padrão', () => {
  const cvv = genCvv();
  assert(/^\d{3}$/.test(cvv), `CVV inválido: "${cvv}"`);
});

test('genCvv: American Express deve ter 4 dígitos', () => {
  const cvv = genCvv('American Express');
  assert(/^\d{4}$/.test(cvv), `CVV Amex inválido: "${cvv}"`);
});

test('genValidadeCartao: deve ter formato MM/YY com ano futuro', () => {
  const validade = genValidadeCartao();
  assert(/^\d{2}\/\d{2}$/.test(validade), `Formato inválido: "${validade}"`);

  const [mes, ano] = validade.split('/').map(Number);
  assert(mes >= 1 && mes <= 12, `Mês inválido: ${mes}`);

  const anoAtual = new Date().getFullYear() % 100;
  assert(ano > anoAtual, `Ano deveria ser futuro: ${ano}`);
});

test('genValidadeCartao: deve suportar o formato MM/YYYY', () => {
  const validade = genValidadeCartao('MM/YYYY');
  assert(/^\d{2}\/\d{4}$/.test(validade), `Formato inválido: "${validade}"`);

  const [mes, ano] = validade.split('/').map(Number);
  assert(mes >= 1 && mes <= 12, `Mês inválido: ${mes}`);
  assert(ano > new Date().getFullYear(), `Ano deveria ser futuro: ${ano}`);
});

test('genValidadeCartao: deve gerar validade vencida para testes negativos', () => {
  const validade = genValidadeCartao('MM/YYYY', true);
  const [mes, ano] = validade.split('/').map(Number);

  assert(mes >= 1 && mes <= 12, `Mês inválido: ${mes}`);
  assert(ano < new Date().getFullYear(), `Ano deveria estar vencido: ${ano}`);
});

test('genCartaoCompleto: deve retornar objeto coerente e válido', () => {
  const cartao = genCartaoCompleto();
  assert(validarCartao(cartao.numero), `Número inválido no objeto: "${cartao.numero}"`);
  assert(typeof cartao.bandeira === 'string' && cartao.bandeira.length > 0, `Bandeira ausente ou inválida: "${cartao.bandeira}"`);
  assert(/^\d{3,4}$/.test(cartao.cvv), `CVV inválido no objeto: "${cartao.cvv}"`);
  assert(/^\d{2}\/\d{2}$/.test(cartao.validade), `Validade inválida no objeto: "${cartao.validade}"`);
  assert(cartao.titular.trim().length > 0, `Titular ausente: "${cartao.titular}"`);
  assert(/^\d{2}$/.test(cartao.mesValidade), `Mês separado inválido: "${cartao.mesValidade}"`);
  assert(/^\d{4}$/.test(cartao.anoValidade), `Ano separado inválido: "${cartao.anoValidade}"`);
  assert(cartao.validade === `${cartao.mesValidade}/${cartao.anoValidade.slice(-2)}`, 'Validade não corresponde aos campos separados');
});

test('genCartaoCompleto: deve permitir combinar Luhn inválido e validade vencida', () => {
  const cartao = genCartaoCompleto('Visa', {
    luhnInvalido: true,
    validadeVencida: true,
    formatoValidade: 'MM/YYYY'
  });

  assert(!validarCartao(cartao.numero), `Número deveria ser inválido por Luhn: "${cartao.numero}"`);
  assert(/^\d{2}\/\d{4}$/.test(cartao.validade), `Formato inválido: "${cartao.validade}"`);
  assert(cartao.validade === `${cartao.mesValidade}/${cartao.anoValidade}`, 'Validade não corresponde aos campos separados');
  assert(Number(cartao.anoValidade) < new Date().getFullYear(), `Ano deveria estar vencido: ${cartao.anoValidade}`);
  assert(cartao.titular.trim().length > 0, `Titular ausente: "${cartao.titular}"`);
});

test('genCartaoCompleto: deve manter coerência com American Express', () => {
  const cartao = genCartaoCompleto('American Express');
  assert(cartao.bandeira === 'American Express', `Bandeira incorreta: "${cartao.bandeira}"`);
  assert(/^3[47]\d{13}$/.test(cartao.numero), `Número Amex inconsistente: "${cartao.numero}"`);
  assert(validarCartao(cartao.numero), `Número Amex inválido: "${cartao.numero}"`);
  assert(/^\d{4}$/.test(cartao.cvv), `CVV Amex inconsistente: "${cartao.cvv}"`);
});

test('validarCartao: deve rejeitar números inválidos', () => {
  assert(!validarCartao('1234567890123456'), 'Deveria rejeitar número com dígito verificador inválido');
  assert(!validarCartao('abc'), 'Deveria rejeitar entrada não numérica');
  assert(!validarCartao('4444444444444444'), 'Deveria rejeitar sequência de dígitos repetidos'); // regra extra anti-sequência
});

// ============================================================================
// HTTP / API
// ============================================================================
/**
 * Testes dos geradores HTTP/API — módulo pensado especificamente para o
 * contexto de testes de API dentro do Insomnia.
 * Cobre status HTTP, método, Content-Type, Accept, Accept-Language,
 * Cache-Control, User-Agent, Authorization Bearer, Correlation ID e
 * Idempotency Key.
 */

test('genHttpStatus: deve gerar um status HTTP numérico conhecido', () => {
  const value = genHttpStatus();
  assert(typeof value === 'number', `Esperado number, recebido ${typeof value}`);
  assert(HTTP_STATUS.includes(value), `Status HTTP desconhecido: ${value}`);
});

test('genHttpMethod: deve gerar um método HTTP conhecido', () => {
  const value = genHttpMethod();
  assert(typeof value === 'string', `Esperado string, recebido ${typeof value}`);
  assert(HTTP_METHODS.includes(value), `Método HTTP desconhecido: "${value}"`);
});

test('genContentType: deve gerar um Content-Type conhecido', () => {
  const value = genContentType();
  assert(typeof value === 'string', `Esperado string, recebido ${typeof value}`);
  assert(CONTENT_TYPES.includes(value), `Content-Type desconhecido: "${value}"`);
});

test('genAccept: deve gerar um header Accept conhecido', () => {
  const value = genAccept();
  assert(typeof value === 'string', `Esperado string, recebido ${typeof value}`);
  assert(ACCEPT_HEADERS.includes(value), `Accept desconhecido: "${value}"`);
});

test('genAcceptLanguage: deve gerar um Accept-Language conhecido', () => {
  const value = genAcceptLanguage();
  assert(typeof value === 'string', `Esperado string, recebido ${typeof value}`);
  assert(ACCEPT_LANGUAGES.includes(value), `Accept-Language desconhecido: "${value}"`);
});

test('genCacheControl: deve gerar um Cache-Control conhecido', () => {
  const value = genCacheControl();
  assert(typeof value === 'string', `Esperado string, recebido ${typeof value}`);
  assert(CACHE_CONTROLS.includes(value), `Cache-Control desconhecido: "${value}"`);
});

test('genUserAgent: deve gerar um User-Agent conhecido', () => {
  const value = genUserAgent();
  assert(typeof value === 'string', `Esperado string, recebido ${typeof value}`);
  assert(USER_AGENTS.includes(value), `User-Agent desconhecido: "${value}"`);
});

test('genAuthorizationBearer: deve gerar um Bearer Token com 3 partes JWT', () => {
  const value = genAuthorizationBearer();
  assert(typeof value === 'string', `Esperado string, recebido ${typeof value}`);
  assert(value.startsWith('Bearer '), `Deveria começar com "Bearer ": "${value}"`);

  const token = value.substring(7);
  assert(token.length > 20, `Token muito curto: "${token}"`);
  assert(token.split('.').length === 3, `Token deveria ter 3 partes separadas por ponto: "${token}"`);
});

test('genCorrelationId: deve gerar UUID v4 válido', () => {
  const value = genCorrelationId();
  assert(typeof value === 'string', `Esperado string, recebido ${typeof value}`);
  assert(
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value),
    `Correlation ID não é um UUID v4 válido: "${value}"`
  );
});

test('genHttpIdempotencyKey: deve gerar UUID v4 válido', () => {
  const value = genHttpIdempotencyKey();
  assert(typeof value === 'string', `Esperado string, recebido ${typeof value}`);
  assert(
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value),
    `Idempotency Key não é um UUID v4 válido: "${value}"`
  );
});

// ============================================================================
// RESUMO FINAL
// ============================================================================
/**
 * Consolida os resultados de todos os testes executados e imprime um
 * resumo formatado no console, incluindo a lista de falhas (se houver).
 * Havendo falha, o processo termina com código 1. O CI também verifica a
 * presença de "Score 100%" nesse output.
 */
function printReport(): void {
  const passed = results.filter(r => r.passed).length;
  const failed = results.filter(r => !r.passed).length;
  const total = results.length;
  // Arredonda para baixo: 100% só aparece quando nenhum teste falha.
  const pct = Math.floor((passed / total) * 100);

  console.log('\n\x1b[37m' + '─'.repeat(50) + '\x1b[0m');
  console.log('\x1b[1;37m  Resultados\x1b[0m');
  console.log('\x1b[37m' + '─'.repeat(50) + '\x1b[0m');
  console.log(`  \x1b[37mTotal   ${total} testes\x1b[0m`);
  console.log(`  \x1b[32mPassou  ${passed}\x1b[0m`);
  if (failed > 0) console.log(`  \x1b[31mFalhou  ${failed}\x1b[0m`);
  console.log(`  \x1b[1;${failed === 0 ? '32' : '31'}mScore   ${pct}%\x1b[0m`);
  console.log('\x1b[37m' + '─'.repeat(50) + '\x1b[0m\n');

  if (failed > 0) {
    process.exitCode = 1;
    console.log('\x1b[31m  Falhas:\x1b[0m');
    results
      .filter(r => !r.passed)
      .forEach(r => {
        console.log(`  \x1b[31m✗ ${r.name}\x1b[0m`);
        console.log(`    \x1b[37m→ ${r.error}\x1b[0m`);
      });
    console.log();
  }
}

runTests().then(printReport).catch((error: unknown) => {
  console.error('Falha ao executar a suíte:', error);
  process.exitCode = 1;
});
