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
- **Testes**: 220 testes de geradores em `test/generators.test.ts`; 7 testes HTTP com `node:test` em `test/server/`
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
│   ├── types.ts                     # Interfaces: TemplateTag, InsomniaContext, TemplateTagArg
│   ├── utils.ts                     # Helpers: randInt, pickRandom, pad, getEnvValue,
│   │                                #          slugifyEmailPart, parseNumbersByLength,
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
│       ├── cpf.ts                   # CPF — geração, validarCpf, genCpf(context) + CPF_LIST
│       ├── cnpj.ts                  # CNPJ — geração, validarCnpj, genCnpj(context) + CNPJ_LIST
│       ├── cnh.ts                   # CNH — genCnh, validarCnh
│       ├── rg.ts                    # RG — genRg, validarRg
│       ├── passaporte.ts            # Número sintético de passaporte
│       ├── ctps.ts                  # Identificador sintético da CTPS Digital
│       ├── cin.ts                   # Número sintético da CIN
│       ├── pis.ts                   # PIS/PASEP — genPIS(context), validarPis + PIS_LIST
│       ├── cns.ts                   # CNS — genCNS(context), validarCns + CNS_LIST
│       ├── vehicle.ts               # Placas — genPlaca(context), genPlacaAntiga,
│       │                            #          genPlacaMercosul, validarPlaca + PLACA_LIST
│       ├── contact.ts               # Email(+EMAIL_LIST), telefone(+PHONE_LIST),
│       │                            #          celular(+CELULAR_LIST), WhatsApp(+WHATSAPP_LIST)
│       ├── address.ts               # CEP, logradouro, número, complemento, bairro,
│       │                            #          cidade, estado, timezone
│       ├── company.ts               # Empresa e RH: salario, cargaHoraria, tipoContrato, matriculaFuncional, dataAdmissao
│       ├── consentimentoLgpd.ts     # Registro sintético de consentimento para testes
│       ├── financial.ts             # Moeda, valor, plano, status pagamento, cupom
│       ├── datetime.ts              # DateTime ISO
│       ├── identifiers.ts           # UUID(+UUID_LIST), ULID, chave idempotência,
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
│   ├── generators.test.ts           # Suite de 220 testes (100%)
│   ├── stress.test.ts               # Teste de stress dos geradores
│   ├── sandbox.test.ts              # Compatibilidade com o sandbox de plugins do Insomnia
│   ├── terminal.ts                  # Runner interativo/direto das template tags
│   ├── check_consistency.js         # Valida consistência do pacote e documentação
│   └── server/
│       ├── server.ts                # Endpoint local POST /test-tags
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
6. Atualizar `README.md`, `DEVELOPMENT.md` e este arquivo.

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
| Interfaces | `PascalCase` | `TemplateTag`, `InsomniaContext` |
| Funções internas | `camelCase` | `calcularDigito`, `buildFromPIS` |

### JSDoc obrigatório

```typescript
/**
 * Descrição breve.
 *
 * @param {InsomniaContext} [context] - Contexto Insomnia (opcional)
 * @returns {string} Descrição do retorno
 * @example
 * genMeuDado() // "resultado"
 */
export function genMeuDado(context?: InsomniaContext): string { ... }
```

### Tipo de retorno sempre explícito

```typescript
// ✅ correto
export function genMeuDado(): string { ... }

// ❌ evitar
export function genMeuDado() { ... }
```

### Suporte a listas via Environment

Geradores que aceitam valores fixos via contexto Insomnia seguem este padrão:

```typescript
import { getEnvValue, pickRandom } from '../utils';
import { InsomniaContext } from '../types';

export function genMeuDado(context?: InsomniaContext): string {
  const list = getEnvValue(context, 'MEU_DADO_LIST');
  if (list && list.trim()) {
    const values = list.trim().split(/\s+/).filter(Boolean);
    if (values.length > 0) return pickRandom(values);
  }
  // geração aleatória como fallback
  return 'valor gerado';
}
```

---

## 5. LISTAS CUSTOMIZADAS VIA ENVIRONMENT

Tags que suportam valores fixos via variáveis de ambiente do Insomnia:

| Variável | Tag(s) afetadas |
|---|---|
| `CPF_LIST` | `{% cpf %}`, `{% ctps %}`, `{% cin %}` |
| `CNPJ_LIST` | `{% cnpj %}` |
| `EMAIL_LIST` | `{% email %}` |
| `UUID_LIST` | `{% uuid %}`, `{% chaveIdempotencia %}`, `{% correlationId %}`, `{% idempotencyKey %}` |
| `PHONE_LIST` | `{% telefone %}` |
| `CELULAR_LIST` | `{% celular %}` |
| `WHATSAPP_LIST` | `{% whatsapp %}` |
| `PIS_LIST` | `{% pis %}` |
| `CNS_LIST` | `{% numeroCNS %}` |
| `PLACA_LIST` | `{% placa %}` |
| `EDUCATION_INSTITUTION_LIST` | `{% instituicaoEnsino %}` |
| `EDUCATION_COURSE_LIST` | `{% curso %}` |
| `EDUCATION_LEVEL_LIST` | `{% nivelFormacao %}` |
| `EDUCATION_STATUS_LIST` | `{% statusAcademico %}` |
| `EDUCATION_PERIOD_LIST` | `{% periodoAcademico %}` |

As listas de documentos, contato, UUID e placa usam espaço como separador. As listas acadêmicas usam vírgula e/ou quebra de linha. Se a variável não existir, o gerador aleatório é usado.

O Insomnia expõe as variáveis em `context.context.<VARIAVEL>`. `getEnvValue` lê esse formato primeiro e mantém `context.context.environment` e `context.env` por compatibilidade.

---

## 6. TESTES

- **Execução**: `npm test` = `check:consistency` + compilação de `test/generators.test.ts`
  para `dist/insomnia-plugin-dados-falsos/` + execução dos 220 testes de geradores
  + `test:server` (7 testes HTTP) + `test:sandbox` (3 testes), ambos via `tsx --test`.
- **CI**: `npm test` em Node.js 18, 20, 22 e 24, mais typecheck, build e `check:package`
- **Cobertura atual**: 220 testes, 100% de aprovação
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

## 7. COMANDOS

| Comando | Descrição |
|---|---|
| `npm install` | Instala devDependencies |
| `npm run build` | Compila TypeScript para `dist/` |
| `npm run dev` | Watch mode — recompila ao salvar |
| `npm test` | Executa 220 testes dos geradores, 7 testes HTTP locais e 3 do sandbox |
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

## 8. REGRAS DE NEGÓCIO (CRÍTICO)

- **CPF/CNPJ**: gerados com DV válido pelo algoritmo oficial da Receita Federal. CNPJ suporta formato alfanumérico 2026 e numérico tradicional.
- **CNPJ na tag**: formato alfanumérico 2026 por padrão; permite selecionar o formato numérico tradicional.
- **E-mails sintéticos**: `email` e `emailCorporativo` usam `.invalid`. Domínio customizado e `EMAIL_LIST` são escolhas explícitas.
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
- **UUID**: padrão RFC 4122 v4.
- **ULID**: 10 caracteres de timestamp (ms) + 16 aleatórios em Crockford Base32.
- **Consentimento LGPD**: registro JSON fictício; não representa consentimento real nem garante conformidade.
- **Senha**: mínimo 12 caracteres, maiúscula + minúscula + número + especial.
- **IPv4**: apenas faixas de documentação RFC 5737 (não IPs privados ou públicos reais).
- **Performance**: todos os geradores < 0,01 ms. Evitar loops pesados.
- **JWT**: assinatura fixa (apenas estrutural — não é JWT criptograficamente válido).

---

## 9. EXEMPLO COMPLETO — ADICIONANDO UMA NOVA TAG

```typescript
// 1. src/generators/vehiclePlate.ts
import { randInt, getEnvValue, pickRandom } from '../utils';
import { InsomniaContext } from '../types';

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
 * Suporta PLACA_LIST via contexto Insomnia.
 * @param {InsomniaContext} [context]
 * @returns {string} Placa no formato AAA9999 ou AAA9A99
 */
export function genPlaca(context?: InsomniaContext): string {
  const list = getEnvValue(context, 'PLACA_LIST');
  if (list?.trim()) {
    const values = list.trim().split(/\s+/).filter(Boolean);
    if (values.length > 0) return pickRandom(values);
  }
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
  run: async (context?: InsomniaContext) => genPlaca(context)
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

## 10. DOCUMENTAÇÃO — CHECKLIST DE ATUALIZAÇÃO

Toda alteração deve manter estes arquivos sincronizados:

| Arquivo | O que atualizar |
|---|---|
| `README.md` | Tabela de tags, contadores, exemplo JSON, benchmarks |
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
- [ ] `README.md` — tabela e exemplo JSON
- [ ] Contadores atualizados (tags e testes)
- [ ] `npm run build` sem erros
- [ ] `npm test` — 100%

---

## 11. CI/CD

- **Push para `production` ou PR** → `test.yml`: `npm test` em Node.js 18, 20, 22 e 24; typecheck, build e `check:package` no 24
- **Tag `v*`** → `release.yml`: verificação da tag, testes, build, publicação npm e criação da release GitHub
  - A tag precisa apontar para um commit da `production` e corresponder à versão do `package.json`
  - O `CHANGELOG.md` precisa ter a seção `## [X.Y.Z]` da versão, usada como notas da release. Registre as mudanças em `[Unreleased]`; o script de release cria a seção da versão

---

## 12. ESTATÍSTICAS ATUAIS

| Métrica | Valor |
|---|---|
| Template Tags | 122 |
| Generators | 34 |
| Validadores exportados | 17 |
| Listas via Environment | 15 |
| Testes | 220 de geradores + 7 HTTP do endpoint local |
| Taxa de aprovação | 100% |
| Dependências de produção | 0 |
| Performance média por gerador | < 0,01 ms |

> **Nota:** os números desta tabela são validados por `npm run check:consistency`,
> que lê a versão do `package.json`. Se o `package.json` estiver desatualizado
> em relação à versão de referência do produto, o `check_consistency` passa
> mesmo assim — ele valida consistência interna, não a versão de referência.
> A versão de referência do produto é declarada em `AUDIT_PROTOCOL.md`.

**Última atualização:** 2026-12-18

---

## 13. PROTOCOLO DE AUDITORIA

Este arquivo é contexto factual do produto. Para processo de trabalho
(fases de Discovery → Auditoria → Plano → Implementação → Validação),
regras de Git, versionamento, priorização e padrão de comunicação,
consulte `AUDIT_PROTOCOL.md`.

**Não duplicar em `AUDIT_PROTOCOL.md`:** estrutura de pastas, contagens,
versão, comandos, regras de negócio. Essas informações vivem aqui.