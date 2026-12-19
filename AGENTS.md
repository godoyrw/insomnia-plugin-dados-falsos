# PROJETO: insomnia-plugin-dados-falsos

> **PROPÓSITO DESTE ARQUIVO**
> Contexto factual e fonte de verdade sobre o produto: arquitetura, estrutura de
> pastas, regras de negócio, convenções de código, comandos, testes e CI/CD.
>
> **Leia integralmente antes de qualquer alteração no repositório.**
>
> Este arquivo **não** define processo de trabalho, fases de auditoria, regras de
> Git ou protocolo de comunicação com o desenvolvedor. Para isso, consulte
> `AUDIT_PROTOCOL.md` (antigo `ABOUT.md`).
>
> **Fonte de verdade para:** estrutura, contagens, versão, regras de negócio,
> comandos, checklist de documentação.
> **Não é fonte de verdade para:** processo, priorização, regras de Git.

**VERSÃO:** v3.4.1
**OBJETIVO:** Plugin Insomnia para gerar dados falsos realistas em português brasileiro com 122 template tags, cobrindo identidade, documentos, saúde, veicular, contato, endereço, empresa, RH, financeiro, e-commerce, geolocalização, educação, privacidade, cartões e boletos bancários sintéticos.

---

## 1. TECH STACK

- **Linguagem**: TypeScript 5.0+
- **Runtime**: Node.js 18+
- **Build**: `npx tsc` (TypeScript Compiler)
- **Testes**: 226 testes de geradores em `test/generators.test.ts`; 8 testes HTTP com `node:test` em `test/server/`
- **CI**: GitHub Actions em Node.js 18, 20, 22 e 24 (`.github/workflows/test.yml`)
- **Gerenciador**: npm 10+
- **Dependências de produção**: zero
- **devDependencies**: `typescript`, `@types/node`, `tsx`

---

## 2. ESTRUTURA DE PASTAS

```
.
├── src/
│   ├── main.ts                      # Entry point — exporta templateTags para o Insomnia
│   ├── types.ts                     # Interfaces: TemplateTag, TemplateTagArg
│   ├── utils.ts                     # Helpers: randInt, pickRandom, pad, genLista,
│   │                                #          slugifyEmailPart,
│   │                                #          validarUuid, validarData, validarEmail,
│   │                                #          validarSenha, validarEan13
│   ├── constants/
│   │   ├── names.ts                 # Nomes, sobrenomes, apelidos, gêneros, domínios de email
│   │   ├── locations.ts             # Cidades, bairros, ruas, UF, DDDs, timezones
│   │   ├── banking.ts               # Bancos FEBRABAN/COMPE e tipos de conta
│   │   ├── business.ts              # Departamentos, cargos, sufixos legais, domínios corporativos
│   │   ├── enums.ts                 # Planos, status, tipos de frete, emojis, etc.
│   │   ├── countries.ts             # Países com código ISO, DDI, moeda
│   │   ├── http.ts                  # Status HTTP e valores comuns de headers
│   │   └── templateTags.ts          # Definição das 122 template tags
│   └── generators/
│       ├── identity.ts              # Nomes, username, gênero, data de nascimento
│       ├── numeroProcesso.ts        # Processo judicial CNJ e validarNumeroProcesso
│       ├── cpf.ts                   # CPF — geração, validarCpf, genCpf
│       ├── cnpj.ts                  # CNPJ — geração, validarCnpj, genCnpj
│       ├── cnh.ts                   # CNH — genCnh, validarCnh
│       ├── rg.ts                    # RG — genRg, validarRg
│       ├── passaporte.ts            # Número sintético de passaporte
│       ├── ctps.ts                  # Identificador sintético da CTPS Digital
│       ├── cin.ts                   # Número sintético da CIN
│       ├── pis.ts                   # PIS/PASEP — genPIS, validarPis
│       ├── cns.ts                   # CNS — genCNS, validarCns
│       ├── vehicle.ts               # Placas — genPlaca, genPlacaAntiga,
│       │                            #          genPlacaMercosul, validarPlaca
│       ├── contact.ts               # Email, telefone, celular, WhatsApp
│       ├── address.ts               # CEP, logradouro, número, complemento, bairro,
│       │                            #          cidade, estado, timezone
│       ├── company.ts               # Empresa e RH: salario, cargaHoraria, tipoContrato, matriculaFuncional, dataAdmissao
│       ├── consentimentoLgpd.ts     # Registro sintético de consentimento para testes
│       ├── financial.ts             # Moeda, valor, plano, status pagamento, cupom
│       ├── datetime.ts              # DateTime ISO
│       ├── identifiers.ts           # UUID, ULID, chave idempotência,
│       │                            #          API Key, JWT, senha, hash SHA256
│       ├── content.ts               # Cor hex, booleano, título, descrição, texto longo, emoji
│       ├── ecommerce.ts             # SKU, EAN, pedido, status pedido, quantidade, frete
│       ├── geo.ts                   # Latitude, longitude, IPv4, IPv6
│       ├── countries.ts             # Nome, código, DDI, moeda e objeto completo de país
│       ├── bloodType.ts             # Tipo sanguíneo
│       ├── healthPlan.ts            # Convênio de saúde
│       ├── http.ts                  # Status HTTP, headers e identificadores de request
│       ├── allergy.ts               # Alergias
│       ├── medicalRecordNumber.ts   # Número de prontuário
│       ├── professionalRegistration.ts  # Conselhos profissionais (CRM, CREA, OAB, CRO, COREN)
│       ├── tituloEleitor.ts         # Título de Eleitor — genTituloEleitor, validarTituloEleitor
│       ├── bancario.ts              # Agência, conta e Pix
│       ├── boleto.ts                # Código de barras, linha digitável e DVs de boleto
│       ├── education.ts             # Instituição, curso e dados acadêmicos
│       └── creditCard.ts            # Cartões sintéticos, testes negativos, validade e titular
├── test/
│   ├── generators.test.ts           # Suite de 226 testes (100%)
│   ├── stress.test.ts               # Teste de stress dos geradores
│   ├── sandbox.test.ts              # Compatibilidade com o sandbox de plugins do Insomnia
│   ├── terminal.ts                  # Runner interativo/direto das template tags
│   ├── check_consistency.js         # Valida consistência do pacote e documentação
│   └── server/
│       ├── server.ts                # Endpoint local POST /test-tags
│       ├── body.txt                # Body de exemplo com todas as tags, para o Insomnia
│       └── server.test.ts           # Testes HTTP do servidor local
├── dist/                            # Código compilado (gerado — não versionar)
├── .github/
│   ├── dependabot.yml               # Atualizações mensais de dependências e actions
│   ├── scripts/
│   │   ├── check-package.js         # Confere o conteúdo do pacote npm
│   │   └── release-notes.js         # Confere tag e versão e extrai notas do CHANGELOG
│   └── workflows/
│       ├── test.yml                 # CI: testes (Node 18 a 24), typecheck, build e pacote
│       └── release.yml              # CD: publica no npm e cria release via tag
├── AGENTS.md                        # Contexto para agentes de IA (lido automaticamente)
├── AUDIT_PROTOCOL.md                # Protocolo de auditoria e evolução (antigo ABOUT.md)
├── assets/
│   └── images/
│       ├── icon.png
│       ├── insomnia-plugin-dados-falsos.jpg
│       ├── insomnia-plugin-dados-falsos-run.png
│       ├── logo.png
│       └── logo_full.png
├── tsconfig.json
├── package.json
├── README.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── DEVELOPMENT.md
├── TESTING.md
├── INSTALL.md
├── SECURITY.md
└── LICENSE
```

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
6. Atualizar `test/server/body.txt`, `README.md`, `DEVELOPMENT.md` e este arquivo.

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

Disponível em `nomeCompleto`, `primeiroNome`, `sobrenome`, `cpf`, `cnpj`, `pis`, `numeroCNS`, `placa`, `email`, `telefone`, `celular`, `whatsapp` e `uuid`. Não usar em tags numéricas, booleanas ou que retornam JSON, pois os itens sairiam como texto.

---

## 5. TESTES

- **Execução**: `npm test` = `check:consistency` + compilação de `test/generators.test.ts`
  para `dist/insomnia-plugin-dados-falsos/` + execução dos 226 testes de geradores
  + `test:server` (8 testes HTTP) + `test:sandbox` (2 testes), ambos via `tsx --test`.
- **CI**: `npm test` em Node.js 18, 20, 22 e 24, mais typecheck, build e `check:package`
- **Cobertura atual**: 226 testes, 100% de aprovação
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
| `npm test` | Executa 226 testes dos geradores, 8 testes HTTP locais e 2 do sandbox |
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
- **E-mails sintéticos**: `email` e `emailCorporativo` usam `.invalid`. Domínio customizado é escolha explícita.
- **Telefones**: DDD sorteado exclusivamente da lista de códigos atribuídos no Plano de Numeração da Anatel.
- **CNH**: dois dígitos verificadores pelo algoritmo CONTRAN/DENATRAN.
- **RG**: dígito verificador pelo algoritmo SSP-SP.
- **PIS/PASEP**: DV pelo algoritmo da Caixa Econômica Federal (módulo 11).
- **CNS**: gerado derivado de PIS válido, algoritmo do Ministério da Saúde.
- **Número de processo CNJ**: formato `NNNNNNN-DD.AAAA.J.TR.OOOO`; `DD = 98 - (concat(NNNNNNN, AAAA, J, TR, OOOO, "00") mod 97)`.
- **Cartões sintéticos**: Visa evita prefixos Elo compartilhados; Mastercard contempla as séries 51–55 e 2221–2720.
- **EAN-13**: dígito verificador GS1.
- **Boletos bancários**: código de barras com 44 dígitos e DV geral módulo 11; linha digitável com 47 dígitos, três DVs módulo 10 e DV geral. Fator de vencimento reiniciado em 1000 em 22/02/2025. O campo livre é aleatório, portanto os valores são estruturais e não pagáveis.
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
| `DEVELOPMENT.md` | Estrutura de pastas, lista de generators |
| `TESTING.md` | Tabela de categorias/testes, detalhes por categoria |
| `CONTRIBUTING.md` | Padrões caso mudem |
| `src/main.ts` | Descrição e contagem de tags no JSDoc |
| `package.json` | `version` e `insomnia.version` |
| `AGENTS.md` | Este arquivo — estrutura, contagens, regras |
| `AUDIT_PROTOCOL.md` | Processo, fases, regras de Git (só se o processo mudar) |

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
  - O `CHANGELOG.md` precisa ter a seção `## [X.Y.Z]` da versão, usada como notas da release. Registre as mudanças em `[Unreleased]`; o mantenedor cria a seção da versão no release

---

## 11. ESTATÍSTICAS ATUAIS

| Métrica | Valor |
|---|---|
| Template Tags | 122 |
| Generators | 34 |
| Validadores exportados | 17 |
| Testes | 226 de geradores + 8 HTTP do endpoint local |
| Taxa de aprovação | 100% |
| Dependências de produção | 0 |
| Performance média por gerador | < 0,01 ms |

> **Nota:** a versão de referência do produto é a do `package.json`.
> `npm run check:consistency` confere com ela a `insomnia.version`, o
> `src/main.ts` e o `CHANGELOG.md`, e compara com o código as contagens de tags
> e de testes de geradores. A versão no topo deste arquivo e os demais números
> desta tabela não são conferidos automaticamente.

**Última atualização:** 2026-12-19

---

## 12. PROTOCOLO DE AUDITORIA

Este arquivo é contexto factual do produto. Para processo de trabalho
(fases de Discovery → Auditoria → Plano → Implementação → Validação),
regras de Git, versionamento, priorização e padrão de comunicação,
consulte `AUDIT_PROTOCOL.md`.

**Não duplicar em `AUDIT_PROTOCOL.md`:** estrutura de pastas, contagens,
versão, comandos, regras de negócio. Essas informações vivem aqui.