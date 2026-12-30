# PROJETO: insomnia-plugin-dados-falsos

> **PROPÓSITO DESTE ARQUIVO**
> Contexto factual e fonte de verdade sobre o produto: arquitetura, estrutura de
> pastas, regras de negócio, convenções de código, comandos, testes e CI/CD.
>
> **Leia integralmente antes de qualquer alteração no repositório.**
>
> Este arquivo **não** define processo de trabalho, fases de auditoria, regras de
> Git ou protocolo de comunicação com o desenvolvedor. Para isso, consulte
> `docs/AUDIT_PROTOCOL.md` (antigo `ABOUT.md`).
>
> **Fonte de verdade para:** estrutura, contagens, versão, regras de negócio,
> comandos, checklist de documentação.
> **Não é fonte de verdade para:** processo, priorização, regras de Git.

**VERSÃO:** v4.4.0
**OBJETIVO:** Plugin Insomnia para gerar dados falsos realistas em português brasileiro com 128 template tags, cobrindo identidade, documentos, fiscal, saúde, veicular, contato, endereço, empresa, RH, financeiro, e-commerce, geolocalização, educação, privacidade, cartões, boletos e Pix copia e cola sintéticos.

---

## 1. TECH STACK

- **Linguagem**: TypeScript 7.1+ (compilador nativo; `tsc -p tsconfig.json`)
- **Runtime**: Node.js 18+
- **Build**: `npx tsc` (TypeScript Compiler)
- **Testes**: 259 testes de geradores em `test/generators.test.ts`; 8 testes HTTP com `node:test` em `test/server/`
- **CI**: GitHub Actions em Node.js 18, 20, 22 e 24 (`.github/workflows/test.yml`)
- **Gerenciador**: npm 10+
- **Dependências de produção**: zero
- **devDependencies**: `typescript`, `@types/node`, `tsx`

---

## 2. ESTRUTURA DE PASTAS

| Caminho | Conteúdo |
|---|---|
| `src/main.ts` | Entry point: exporta `templateTags` para o Insomnia |
| `src/types.ts` | Interfaces `TemplateTag` e `TemplateTagArg` |
| `src/utils.ts` | `randInt`, `pickRandom`, `pad`, `genLista` e validadores genéricos (UUID, data, email, senha, EAN-13) |
| `src/constants/` | Dados estáticos; `templateTags.ts` define as 128 template tags |
| `src/generators/` | Um arquivo por domínio, com o gerador e o validador (`cpf.ts`, `boleto.ts`) |
| `test/` | Testes de geradores, stress e sandbox, runner de terminal e `check_consistency.js` |
| `test/server/` | Endpoint local `POST /test-tags`, seus testes e o body de exemplo com todas as tags |
| `docs/` | Desenvolvimento, testes, instalação, protocolo de auditoria e backlog (`FEATURES.md`) |
| `.github/` | Workflows de CI e release, scripts de pacote e notas, Dependabot |
| `dist/` | Código compilado (gerado — não versionar) |

A árvore completa, arquivo por arquivo, está somente no `docs/DEVELOPMENT.md`, seção "Estrutura do Projeto". Ao criar, renomear ou remover arquivos, atualize-a.

---

## 3. ARQUITETURA E FLUXO DE DADOS

**Camadas:**
- `constants/` — dados estáticos (arrays de strings, enums). Sem lógica.
- `generators/` — funções puras que consomem constants e utils para gerar valores.
- `main.ts` — importa `templateTags` de `constants/templateTags.ts` e exporta para o Insomnia.

**Fluxo de uma nova tag:**
1. Criar `src/generators/meuDado.ts` com `genMeuDado()` e `validarMeuDado()`.
2. Adicionar JSDoc completo em português.
3. Importar em `constants/templateTags.ts`.
4. Adicionar objeto ao array `templateTags`.
5. Adicionar testes em `test/generators.test.ts`.
6. Atualizar `test/server/body.txt`, `README.md`, `docs/DEVELOPMENT.md` e este arquivo.

**Regra de ouro:** zero dependências externas. O plugin funciona sem instalação adicional além do Node.js.

---

## 4. PADRÕES DE CÓDIGO

### Nomenclatura

| Tipo | Padrão | Exemplo |
|---|---|---|
| Arquivos | `camelCase.ts` | `contact.ts`, `bloodType.ts` |
| Geradores | `gen` + PascalCase | `genEmail`, `genCpf`, `genPlacaMercosul` |
| Validadores | `validar` + PascalCase | `validarCpf`, `validarPlaca`, `validarRg` |
| Constantes | `UPPER_SNAKE_CASE` | `FIRST_NAMES`, `BLOOD_TYPES` |
| Interfaces | `PascalCase` | `TemplateTag`, `TemplateTagArg` |
| Funções internas | `camelCase` | `calcularDigito`, `buildFromPIS` |

### JSDoc obrigatório

```typescript
/**
 * Descrição breve.
 *
 * @returns {string} Descrição do retorno
 * @example
 * genMeuDado() // "resultado"
 */
export function genMeuDado(): string { ... }
```

### Tipo de retorno sempre explícito

```typescript
// ✅ correto
export function genMeuDado(): string { ... }

// ❌ evitar
export function genMeuDado() { ... }
```

### Geração de listas

Tags com o argumento **Quantidade** devolvem um valor puro com 1 (padrão) ou um array JSON de 2 a 100 itens. O gerador continua retornando um único valor; a lista é montada na definição da tag:

```typescript
args: [ARG_QUANTIDADE], // sempre o último argumento
run: async (_context, quantidade) => genLista(genMeuDado, quantidade)
```

Disponível em 49 das tags do catálogo; a lista completa, por grupo, está no README, seção "Gerar listas", e em `TAGS_COM_LISTA` nos testes. Nas tags com opções (`cnpj`, `email`, `chaveNfe`, `inscricaoEstadual`, `numeroCartao`), a Quantidade vem depois delas, e o gerador vai numa função: `genLista(() => genX(opcao), quantidade)`.

Não usar em tags numéricas, booleanas ou que retornam JSON, pois os itens sairiam como texto, nem em tags com poucos valores possíveis (enums), em que a lista só repetiria valores.

---

## 5. TESTES

- **Execução**: `npm test` = `check:consistency` + compilação do projeto com
  `tsc -p tsconfig.json` para `dist/insomnia-plugin-dados-falsos/` + execução dos
  259 testes de geradores + `test:server` (8 testes HTTP, via `tsx --test`) +
  `test:sandbox` (2 testes, via `node --test` sobre o JS compilado: o TypeScript 7
  não tem API JS para transpilar dentro do teste).
- **CI**: `npm test` em Node.js 18, 20, 22 e 24, mais typecheck, build e `check:package`
- **Cobertura atual**: 259 testes, 100% de aprovação
- **Padrão**:

```typescript
test('minhaTag: deve ter formato correto', () => {
  const v = genMeuDado();
  assert(/^[A-Z]{3}-\d{3}$/.test(v), `Formato inválido: "${v}"`);
});

test('minhaTag: deve ter DV válido', () => {
  const v = genMeuDado();
  assert(validarMeuDado(v), `DV inválido: "${v}"`);
});

test('minhaTag: deve ser válido em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) {
    const v = genMeuDado();
    assert(validarMeuDado(v), `Inválido na iteração ${i}: "${v}"`);
  }
});
```

---

## 6. COMANDOS

| Comando | Descrição |
|---|---|
| `npm install` | Instala devDependencies |
| `npm run build` | Compila TypeScript para `dist/` |
| `npm run dev` | Watch mode — recompila ao salvar |
| `npm test` | Executa 259 testes dos geradores, 8 testes HTTP locais e 2 do sandbox |
| `npm run test:terminal` | Executa e valida tags manualmente no terminal |
| `npm run test:server` | Executa os testes HTTP do endpoint local |
| `npm run test:sandbox` | Verifica as tags com as restrições do sandbox de plugins do Insomnia |
| `npm run test:server:serve` | Inicia o endpoint local em `127.0.0.1:3000` |
| `npm run test:watch` | Recompila testes ao salvar |
| `npm run test:stress` | 100 execuções consecutivas |
| `npm run typecheck` | `tsc --noEmit` no projeto + checagem estrita de `test/server/` |
| `npm run check:consistency` | Valida versão, contagem de tags e de testes contra o código |
| `npm run check:package` | Gera o pacote npm e confere arquivos e tags (requer build) |
| `npm run clean` | Remove `dist/` e arquivos compilados |

---

## 7. REGRAS DE NEGÓCIO (CRÍTICO)

- **CPF/CNPJ**: gerados com DV válido pelo algoritmo oficial da Receita Federal. CNPJ suporta formato alfanumérico 2026 e numérico tradicional.
- **CNPJ na tag**: formato alfanumérico 2026 por padrão; permite selecionar o formato numérico tradicional.
- **E-mails sintéticos**: `email` e `chavePixEmail` usam `example.com`, `example.net` e `example.org`; `emailCorporativo` usa subdomínios de `example.com`. São reservados (RFC 2606); não usar domínios que possam ter dono, como `mail.com`, nem `.invalid`, que validadores de formato recusam. Domínio customizado é escolha explícita.
- **Telefones**: DDD sorteado exclusivamente da lista de códigos atribuídos no Plano de Numeração da Anatel.
- **CNH**: dois dígitos verificadores pelo algoritmo CONTRAN/DENATRAN.
- **RG**: dígito verificador pelo algoritmo SSP-SP.
- **PIS/PASEP**: DV pelo algoritmo da Caixa Econômica Federal (módulo 11).
- **CNS**: gerado derivado de PIS válido, algoritmo do Ministério da Saúde.
- **Número de processo CNJ**: formato `NNNNNNN-DD.AAAA.J.TR.OOOO`; `DD = 98 - (concat(NNNNNNN, AAAA, J, TR, OOOO, "00") mod 97)`.
- **Cartões sintéticos**: Visa evita prefixos Elo compartilhados; Mastercard contempla as séries 51–55 e 2221–2720.
- **EAN-13**: dígito verificador GS1.
- **RENAVAM**: 11 dígitos; DV = `(soma × 10) mod 11` com pesos 3, 2, 9, 8, 7, 6, 5, 4, 3, 2; 10 vira 0.
- **Chassi (VIN)**: 17 caracteres sem I, O e Q, WMI de montadora brasileira e 4 últimos numéricos. O DV da posição 9 segue o cálculo norte-americano, que o Brasil não exige; `validarChassi` só o confere com `exigirDv`.
- **Chave de NF-e/NFC-e**: 44 dígitos (cUF IBGE, AAMM dos últimos 24 meses, CNPJ numérico válido, modelo 55 ou 65, série 001–889, tpEmis 1, cNF diferente do número da nota) e DV módulo 11 com pesos 2 a 9. A nota não existe na SEFAZ.
- **Inscrição estadual**: formato vigente de cada UF, só dígitos, com o DV das regras do SINTEGRA. Pesos de 2 a 7 em PR e RJ; regras próprias em AL, AP, AM, BA, GO, MG, RN, RO, RR e SP. Exemplos oficiais do SINTEGRA estão nos testes; ao mexer numa regra, eles precisam continuar passando.
- **Pix copia e cola**: BR Code estático com campos TLV e CRC16-CCITT-FALSE. Usar sempre chave aleatória (UUID): chave de CPF, e-mail ou telefone sorteada poderia pertencer a alguém e receber um pagamento por engano.
- **Boletos bancários**: código de barras com 44 dígitos e DV geral módulo 11; linha digitável com 47 dígitos, três DVs módulo 10 e DV geral. Fator de vencimento reiniciado em 1000 em 22/02/2025. O campo livre é aleatório, portanto os valores são estruturais e não pagáveis.
- **Endereço completo**: sortear a cidade em `LOCALIDADES` e obter dela a UF e a faixa do CEP; nunca sortear esses campos separadamente. Uma cidade nova exige faixa de CEP conferida em mais de uma fonte. Não afirmar que o CEP existe nem que rua e bairro correspondem a ele.
- **Registro acadêmico**: sortear o curso em `COURSES` e obter dele nível, duração e período; nunca sortear esses campos separadamente. Concluído fica no último semestre, e em curso, no ano atual. Direito, Enfermagem, Medicina, Odontologia e Psicologia não têm graduação EAD (Decreto 12.456/2025). Não afirmar que a instituição oferece o curso.
- **Placas**: formato antigo `AAA9999` e Mercosul `AAA9A99` — letras sem I, O, Q.
- **Aleatoriedade**: usar sempre `randInt`/`pickRandom`. O sandbox de plugins do Insomnia não oferece `randomInt`, e seu `randomBytes` só permite `toString`; não importar `node:crypto` nos geradores.
- **UUID**: padrão RFC 4122 v4. A tag `uuid` sobrepõe a nativa do Insomnia com `priority: -1` e aceita `'v4'` e `'v1'`, os argumentos da nativa.
- **Nomes de tags**: não usar nomes de tags nativas do Insomnia (`base64`, `cookie`, `faker`, `file`, `hash`, `jsonpath`, `now`, `os`, `prompt`, `request`, `response`).
- **ULID**: 10 caracteres de timestamp (ms) + 16 aleatórios em Crockford Base32.
- **Consentimento LGPD**: registro JSON fictício; não representa consentimento real nem garante conformidade.
- **Senha**: mínimo 12 caracteres, maiúscula + minúscula + número + especial.
- **IPv4**: apenas faixas de documentação RFC 5737 (não IPs privados ou públicos reais).
- **Performance**: todos os geradores < 0,01 ms. Evitar loops pesados.
- **JWT**: assinatura fixa (apenas estrutural — não é JWT criptograficamente válido).

---

## 8. EXEMPLO COMPLETO — ADICIONANDO UMA NOVA TAG

```typescript
// 1. src/generators/vehicle.ts
import { randInt } from '../utils';

/**
 * Valida placa veicular brasileira (antiga ou Mercosul).
 * @param {string} placa - Placa a ser validada
 * @returns {boolean} true se válida
 */
export function validarPlaca(placa: string): boolean {
  const p = placa.toUpperCase().trim();
  return /^[A-Z]{3}\d{4}$/.test(p) || /^[A-Z]{3}\d[A-Z]\d{2}$/.test(p);
}

/**
 * Gera placa veicular brasileira aleatória.
 * @returns {string} Placa no formato AAA9999 ou AAA9A99
 */
export function genPlaca(): string {
  // geração aleatória ...
}

// 2. src/constants/templateTags.ts
import { genPlaca } from '../generators/vehicle';

// no array templateTags:
{
  name: 'placa',
  displayName: 'dados-falsos → placa',
  description: 'Placa veicular brasileira (antiga ou Mercosul)',
  args: [],
  run: async () => genPlaca()
}

// 3. test/generators.test.ts
import { genPlaca, validarPlaca } from '../src/generators/vehicle';

test('placa: deve ter 7 caracteres', () => {
  assert(genPlaca().length === 7, '...');
});
test('placa: deve ser formato válido', () => {
  assert(validarPlaca(genPlaca()), '...');
});
test('placa: deve ser válida em 1000 iterações', () => {
  for (let i = 0; i < 1000; i++) assert(validarPlaca(genPlaca()), `...`);
});
```

---

## 9. DOCUMENTAÇÃO — CHECKLIST DE ATUALIZAÇÃO

Toda alteração deve manter estes arquivos sincronizados:

| Arquivo | O que atualizar |
|---|---|
| `README.md` | Tabela de tags, contadores, seção Gerar listas, benchmarks |
| `docs/DEVELOPMENT.md` | Árvore completa do projeto (única), arquitetura, comandos |
| `docs/TESTING.md` | Tabela de categorias/testes, detalhes por categoria |
| `CONTRIBUTING.md` | Padrões caso mudem |
| `src/main.ts` | Descrição e contagem de tags no JSDoc |
| `package.json` | `version` e `insomnia.version` |
| `AGENTS.md` | Este arquivo — resumo das pastas, contagens, regras |
| `docs/AUDIT_PROTOCOL.md` | Processo, fases, regras de Git (só se o processo mudar) |
| `docs/FEATURES.md` | Backlog, entregas concluídas e tags por categoria |

**Checklist mínimo para qualquer nova tag:**
- [ ] Generator + validador implementados
- [ ] JSDoc completo
- [ ] Testes adicionados (formato + DV/regra + 1000 iterações se aplicável)
- [ ] `templateTags.ts` atualizado
- [ ] `README.md` — tabela
- [ ] `test/server/body.txt` — campo da nova tag
- [ ] Contadores atualizados (tags e testes)
- [ ] `npm run build` sem erros
- [ ] `npm test` — 100%

---

## 10. CI/CD

- **Push para `production` ou PR** → `test.yml`: `npm test` em Node.js 18, 20, 22 e 24; typecheck, build e `check:package` no 24
- **Tag `v*`** → `release.yml`: verificação da tag, testes, build, publicação npm e criação da release GitHub
  - A tag precisa apontar para um commit da `production` e corresponder à versão do `package.json`
  - Publicação por trusted publishing (OIDC, environment `npm`), com provenance; sem token do npm em secrets
  - O `CHANGELOG.md` precisa ter a seção `## [X.Y.Z]` da versão, usada como notas da release. Registre as mudanças em `[Unreleased]`; o mantenedor cria a seção da versão no release

---

## 11. ESTATÍSTICAS ATUAIS

| Métrica | Valor |
|---|---|
| Template Tags | 128 |
| Generators | 37 |
| Validadores exportados | 23 |
| Testes | 259 de geradores + 8 HTTP do endpoint local |
| Taxa de aprovação | 100% |
| Dependências de produção | 0 |
| Performance média por gerador | < 0,01 ms |

> **Nota:** a versão de referência do produto é a do `package.json`.
> `npm run check:consistency` confere com ela a `insomnia.version`, o
> `src/main.ts` e o `CHANGELOG.md`, e compara com o código as contagens de tags
> e de testes de geradores. A versão no topo deste arquivo e os demais números
> desta tabela não são conferidos automaticamente.

**Última atualização:** 2026-12-30

---

## 12. PROTOCOLO DE AUDITORIA

Este arquivo é contexto factual do produto. Para processo de trabalho
(fases de Discovery → Auditoria → Plano → Implementação → Validação),
regras de Git, versionamento, priorização e padrão de comunicação,
consulte `docs/AUDIT_PROTOCOL.md`.

**Não duplicar em `docs/AUDIT_PROTOCOL.md`:** estrutura de pastas, contagens,
versão, comandos, regras de negócio. Essas informações vivem aqui.
---

## 13. MENSAGENS DE COMMIT

Os tipos (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `ci:`, `chore:`) e
a marcação de breaking change estão em `CONTRIBUTING.md`, "Diretrizes de
Commit". Esta seção define como escrever a mensagem.

### Assunto

- `tipo: verbo na 3ª pessoa + o quê`, em português, até 72 caracteres, sem
  ponto final: `feat: adiciona Quantidade nas tags de documentos`.
- Nomeie as tags, arquivos ou comandos afetados quando couberem.

### Corpo

Separado do assunto por uma linha em branco, com linhas de até 72 caracteres.
Mudanças pequenas pedem uma ou duas frases: o que mudou e por quê. Mudanças
maiores seguem esta ordem, e cada seção só entra se tiver conteúdo:

1. **Resumo**: o que muda para quem usa o plugin e o que continua igual.
2. **Lista do que mudou**: tags, arquivos ou comportamentos, agrupados como
   no README (Documentos, Fiscal e veicular, Pagamentos…).
3. **Implementação**: decisões técnicas e o que ficou de fora, com o motivo.
4. **Testes**: testes novos ou alterados, o que cada um confere e as
   contagens finais (geradores, HTTP, sandbox), conferidas no `npm test`.
5. **Documentação**: arquivo por arquivo, o que foi atualizado.

### Regras

- Números são os do código no momento do commit (tags, testes, tempos
  medidos), nunca estimativas.
- Explique o porquê das decisões que não são óbvias pelo diff, como uma
  regra de negócio ou um caso que ficou de fora.
- Sem linhas de atribuição (`Co-Authored-By`, "Generated with").

### Exemplo

```
feat: adiciona tags pixCopiaECola, chaveNfe e renavam

Três tags novas, com gerador e validador; o catálogo ganha três
entradas.

- pixCopiaECola: BR Code estático com chave aleatória e CRC16
- chaveNfe: chave de acesso com 44 dígitos e DV, UF e modelo opcionais
- renavam: 11 dígitos com DV do DENATRAN

Implementação:

- A chave Pix é sempre aleatória (UUID): uma chave CPF ou telefone
  sorteada poderia pertencer a alguém e receber um pagamento por engano.

Testes:

- Exemplo do manual do BR Code e vetor de referência do CRC16.
- 1000 iterações por tag; N testes de geradores, N HTTP e N do
  sandbox passando (contagens do `npm test`).

Documentação:

- README (tabelas e documentos suportados), TESTING, AGENTS e
  CHANGELOG em [Unreleased].
```
