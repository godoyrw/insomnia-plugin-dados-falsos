# Guia de Desenvolvimento — Dados Falsos

## Estrutura do Projeto

```
.
├── src/
│   ├── main.ts                      # Entry point do plugin
│   ├── types.ts                     # Interfaces compartilhadas
│   ├── utils.ts                     # Funções utilitárias (randInt, pickRandom, getEnvValue, ...)
│   ├── constants/
│   │   ├── names.ts                 # Nomes e sobrenomes brasileiros
│   │   ├── locations.ts             # Cidades, estados, bairros, DDDs e timezones
│   │   ├── banking.ts               # Bancos FEBRABAN/COMPE e tipos de conta
│   │   ├── business.ts              # Cargos, departamentos, sufixos, domínios
│   │   ├── enums.ts                 # Status, planos, tipos, emojis
│   │   ├── countries.ts             # Países, códigos ISO, telefones, moedas
│   │   ├── http.ts                  # Status HTTP e valores comuns de headers
│   │   └── templateTags.ts          # Definição das 122 template tags
│   └── generators/
│       ├── identity.ts              # Nomes e dados demográficos
│       ├── numeroProcesso.ts        # Processo judicial CNJ e DV módulo 97
│       ├── cpf.ts                   # CPF — geração, validação, CPF_LIST
│       ├── cnpj.ts                  # CNPJ — geração, validação, CNPJ_LIST (2026)
│       ├── cnh.ts                   # CNH — geração e validação
│       ├── rg.ts                    # RG — geração e validação
│       ├── passaporte.ts            # Número sintético de passaporte
│       ├── ctps.ts                  # Identificador sintético da CTPS Digital
│       ├── cin.ts                   # Número sintético da CIN
│       ├── pis.ts                   # PIS/PASEP — geração, validação, PIS_LIST
│       ├── cns.ts                   # CNS — geração, validação, CNS_LIST
│       ├── vehicle.ts               # Placas veiculares, PLACA_LIST
│       ├── contact.ts               # Email, telefone, celular, WhatsApp + listas
│       ├── address.ts               # CEP, logradouro, bairro, cidade, estado, timezone
│       ├── company.ts               # Dados corporativos e RH (salario, cargaHoraria, tipoContrato, matriculaFuncional, dataAdmissao)
│       ├── consentimentoLgpd.ts     # Registro sintético de consentimento para testes
│       ├── financial.ts             # Moeda, valor, plano, status, cupom
│       ├── datetime.ts              # DateTime ISO
│       ├── identifiers.ts           # UUID, ULID, API Key, JWT, senha, hash + UUID_LIST
│       ├── content.ts               # Título, texto, emoji, cor, booleano
│       ├── ecommerce.ts             # SKU, EAN, pedido, status, quantidade, frete
│       ├── geo.ts                   # Latitude, longitude, IPv4, IPv6
│       ├── countries.ts             # Países, códigos ISO, moeda
│       ├── bloodType.ts             # Tipo sanguíneo
│       ├── healthPlan.ts            # Convênio de saúde
│       ├── http.ts                  # Status HTTP, headers e identificadores de request
│       ├── allergy.ts               # Alergias
│       ├── medicalRecordNumber.ts   # Número de prontuário
│       ├── professionalRegistration.ts  # Conselhos profissionais (CRM, CREA, OAB...)
│       ├── tituloEleitor.ts         # Título de Eleitor
│       ├── bancario.ts              # Dados bancários (agência, conta, pix)
│       ├── boleto.ts                # Boletos sintéticos, linha digitável e validação
│       ├── education.ts             # Dados acadêmicos (instituição, curso, nível, status)
│       └── creditCard.ts            # Cartões sintéticos, testes negativos e titular
├── test/
│   ├── generators.test.ts           # Suite de 220 testes (100%)
│   ├── stress.test.ts               # Teste de stress dos geradores
│   ├── sandbox.test.ts              # Compatibilidade com o sandbox de plugins do Insomnia
│   ├── terminal.ts                  # Runner interativo/direto das template tags
│   ├── check_consistency.js         # Valida consistência do pacote e documentação
│   └── server/
│       ├── server.ts                # Endpoint local para testar o body com todas as tags
│       └── server.test.ts           # Testes HTTP do endpoint local (7 testes)
├── dist/                            # Código compilado (gerado pelo build)
├── .github/
│   ├── dependabot.yml               # Atualizações mensais de dependências e actions
│   ├── scripts/
│   │   ├── check-package.js         # Confere o conteúdo do pacote npm
│   │   └── release-notes.js         # Confere tag e versão e extrai notas do CHANGELOG
│   └── workflows/
│       ├── test.yml                 # CI: testes (Node 18 a 24), typecheck, build e pacote
│       └── release.yml              # CD: publica no npm e cria release via tag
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
├── CONTRIBUTING.md
├── DEVELOPMENT.md                   # Este arquivo
├── TESTING.md
├── INSTALL.md
├── SECURITY.md
├── AUDIT_PROTOCOL.md                # Protocolo de auditoria e evolução (antigo ABOUT.md)
└── LICENSE
```

## Tecnologias

- **TypeScript 5.0+** — type safety e melhor DX
- **Node.js 18+** — runtime
- **npm 10+** — gerenciador de pacotes
- **Insomnia Plugin API** — interface do plugin
- **tsx** — execução direta do runner, dos testes de stress e do servidor local

## Setup Inicial

```bash
npm ci         # instala devDependencies de forma reproduzível (typescript, tsx, @types/node)
npm run typecheck
npm run build  # compila para dist/
npm test       # executa 220 testes de geradores e 7 testes HTTP locais
```

## Comandos disponíveis

| Comando | Descrição |
|---|---|
| `npm run typecheck` | `tsc --noEmit` no projeto + checagem estrita de `test/server/` |
| `npm run build` | Compila TypeScript para `dist/` |
| `npm run dev` | Watch mode — recompila ao salvar |
| `npm test` | Executa `check:consistency`, os 220 testes de geradores, os 7 testes HTTP locais e os testes do sandbox |
| `npm run check:consistency` | Valida versão, contagem de tags e de testes contra o código |
| `npm run test:terminal` | Explora e executa template tags no terminal |
| `npm run test:server` | Executa os testes do endpoint local de tags |
| `npm run test:sandbox` | Verifica as tags com as restrições do sandbox de plugins do Insomnia |
| `npm run test:server:serve` | Inicia o servidor local em `127.0.0.1:3000` |
| `npm run test:watch` | Recompila testes ao salvar |
| `npm run test:stress` | 100 execuções consecutivas para detectar flakiness |
| `npm run check:package` | Gera o pacote npm e confere arquivos e tags (requer build) |
| `npm run clean` | Remove `dist/` e arquivos compilados |

O endpoint único `POST /test-tags` verifica se o body contém as 122 tags,
valores não vazios e objetos JSON válidos para as tags que os retornam. Ele
retorna o relatório de validação e os valores recebidos em `values`. Ele escuta
somente em `127.0.0.1`; no Insomnia, use o body em modo Text/Raw e mantenha
`Content-Type: application/json`. O modo JSON do editor pode sinalizar os
objetos dinâmicos como erros antes da interpolação. O servidor não armazena os
dados e é excluído do build e do pacote do plugin.

## Arquitetura

### Separação de responsabilidades

Cada domínio tem seu próprio arquivo em `src/generators/`. Regra geral:

- Documentos com DV (CPF, CNPJ, CNH, RG, PIS, CNS) → arquivo próprio com gerador **e** validador
- Dados que precisam de context Insomnia (CPF_LIST, etc.) → a função geradora aceita `context?: InsomniaContext`
- Dados sem validação formal → geradores simples sem validador exportado

### Listas via Environment

Tags que suportam listas fixas via variáveis de ambiente do Insomnia:

| Variável | Tag(s) |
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

## Adicionando um Novo Template Tag

O fluxo abaixo é obrigatório para toda tag pública. Antes de criar um arquivo,
verifique se o dado pertence a um domínio já existente: quando pertencer,
prefira estender o gerador correspondente em vez de criar outro arquivo.

1. Crie ou estenda o gerador em `src/generators/`. Dados estáticos devem ficar
   em `src/constants/`; o gerador deve conter somente a lógica:

```typescript
import { pickRandom } from '../utils';

/**
 * Gera meu dado
 * @returns {string} Valor gerado
 * @example
 * genMeuDado() // "valor"
 */
export function genMeuDado(): string {
  return pickRandom(['valor1', 'valor2']);
}
```

Para dados com regra oficial ou dígito verificador, exporte também um
`validarMeuDado(valor: string): boolean`. Caso a tag aceite uma lista fixa via
Environment do Insomnia, declare `context?: InsomniaContext` e use
`getEnvValue` com `pickRandom`, seguindo os geradores que já usam listas.

2. Importe o gerador em `src/constants/templateTags.ts` e adicione a tag ao
   array `templateTags`. Caso ela receba argumentos, declare-os em `args` e
   repasse-os para o gerador:

```typescript
import { genMeuDado } from '../generators/meuDado';

// ...no array templateTags:
{
  name: 'meuTag',
  displayName: 'dados-falsos → meuTag',
  description: 'Descrição do tag',
  args: [],
  run: async () => genMeuDado()
}
```

3. Adicione testes em `test/generators.test.ts`:

   - toda tag: registro em `templateTags`, retorno não vazio e formato esperado;
   - dados com regra formal: teste do validador ou da regra de negócio;
   - geração aleatória com regra formal: 1.000 iterações, quando aplicável;
   - listas via Environment: cobertura da lista e do fallback aleatório.

4. Atualize a documentação e os metadados afetados:

   - `README.md`: tabela da tag, exemplo JSON e contadores;
   - `TESTING.md`: escopo e quantidade de testes;
   - `DEVELOPMENT.md`, `AGENTS.md`, `CONTRIBUTING.md` e `AUDIT_PROTOCOL.md`
     (este último só se o processo mudar): estrutura, listas ou regras que
     tenham mudado;
   - `src/main.ts` e `package.json`: contadores ou descrição pública, quando
     necessários.

5. Compile e valide:

```bash
npm run typecheck
npm run build
npm test
npm run check:consistency
```

Use `npm run test:stress` quando a feature introduzir aleatoriedade, limites ou
regras que possam gerar flakiness.

### Checklist de feature

- [ ] Gerador implementado com retorno explícito e JSDoc
- [ ] Constantes separadas da lógica, quando houver dados estáticos
- [ ] Validador exportado, quando houver regra formal ou DV
- [ ] Suporte a Environment, quando a tag precisar de valores fixos
- [ ] Tag registrada em `templateTags.ts`, com argumentos e descrição corretos
- [ ] Testes de registro, formato e regras de negócio adicionados
- [ ] Documentação, metadados e contadores sincronizados
- [ ] `npm run typecheck`, `npm run build` e `npm test` concluídos com sucesso

## Padrões de Código

### Nomenclatura

| Tipo | Padrão | Exemplo |
|---|---|---|
| Geradores | `gen` + PascalCase | `genFullName` |
| Validadores | `validar` + PascalCase | `validarCpf` |
| Constantes | `UPPER_SNAKE_CASE` | `FIRST_NAMES` |
| Interfaces | `PascalCase` | `TemplateTag` |
| Funções internas | `camelCase` | `calcularDigito` |
| Arquivos | `camelCase.ts` | `creditCard.ts` |

### JSDoc obrigatório

```typescript
/**
 * Descrição breve
 *
 * @param {InsomniaContext} [context] - Contexto Insomnia (opcional)
 * @returns {type} Descrição do retorno
 * @example
 * genMeuDado() // "resultado"
 */
export function genMeuDado(context?: InsomniaContext): string { ... }
```

### Tipos explícitos

```typescript
// ✅ sempre declarar retorno
export function genMeuDado(): string { ... }

// ❌ retorno implícito
export function genMeuDado() { ... }
```

## CI/CD

- **Push para `production` ou PR** → `test.yml` executa `npm test` em Node.js 18, 20, 22 e 24, além de typecheck, build e `check:package`
- **Tag `v*`** → `release.yml` verifica a tag, executa os testes, publica no npm e cria a release GitHub
- Registre as mudanças em `[Unreleased]` no `CHANGELOG.md`. O script de release move o conteúdo para `[X.Y.Z] - AAAA-MM-DD`; sem essa seção, o `npm test` e a publicação falham

## Licença

MIT — veja `LICENSE` para detalhes.