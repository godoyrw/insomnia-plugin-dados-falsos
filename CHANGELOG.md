# Changelog

Todas as alterações relevantes deste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/),
e este projeto segue [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [Unreleased]

## [4.4.0] - 2026-12-30

### Changed
- `registroAcademico` gera campos coerentes entre si: o nível combina com o curso, o semestre não passa da duração, registro concluído fica no último semestre e registro em curso é do ano atual. Direito, Enfermagem, Medicina, Odontologia e Psicologia não saem mais em EAD na graduação. Ensino Fundamental, Ensino Médio, Curso Técnico e Pós-Doutorado deixam de aparecer no registro, mas continuam em `nivelFormacao`. O formato do JSON não muda.
- Documentação: `DEVELOPMENT.md`, `TESTING.md`, `INSTALL.md` e `AUDIT_PROTOCOL.md` passam da raiz para `docs/`, junto com o `FEATURES.md`, que ficava em `.dev/`. No pacote npm, o `INSTALL.md` passa a ser `docs/INSTALL.md`.

## [4.3.3] - 2026-12-24

### Fixed
- `email`, `emailCorporativo` e `chavePixEmail` não usam mais domínios `.invalid`, recusados por muitos validadores. Passam a usar `example.com`, `example.net` e `example.org`, e o `emailCorporativo`, subdomínios como `souzatech.example.com`. Todos são reservados e não pertencem a terceiros.

### Changed
- Build e testes com TypeScript 7.1.2 (compilador nativo), no lugar do 5.9. O código gerado continua CommonJS ES2020 e o pacote não muda.
- `npm test`, `test:watch` e `test:sandbox` compilam com `tsc -p tsconfig.json`; o `typecheck` de `test/server/` usa `--ignoreConfig`. O TypeScript 7 não aceita arquivos na linha de comando quando há `tsconfig.json`.
- O teste do sandbox roda sobre o JS compilado em `dist/`, o mesmo código publicado, porque o TypeScript 7 não tem API JS para transpilar.

## [4.3.2] - 2026-12-23

### Fixed
- Países: removidas entradas repetidas, que pesavam em dobro no sorteio: Argélia (DZ) duplicada, "Médio Oriente" com o código de Montenegro (ME) e "São Marino" com o código de San Marino (SM). A lista passa de 240 para 237 países.
- Países: VC corrigido para "São Vicente e Granadinas" e MP para "Ilhas Marianas do Norte".
- Logradouros: "Trecho" aparecia duas vezes em `STREET_TYPES`.

### Added
- Testes: nenhum array de `src/constants/` pode repetir valores, e cada país precisa ter código ISO e nome únicos.

## [4.3.1] - 2026-12-22

### Added
- Argumento **Quantidade** em mais 36 tags, que passam a gerar listas: `rg`, `cnh`, `tituloEleitor`, `ctps`, `cin`, `passaporte`, `numeroProcesso`, `chaveNfe`, `inscricaoEstadual`, `renavam`, `chassi`, `placaAntiga`, `placaMercosul`, `ulid`, `pixAleatoria`, `correlationId`, `idempotencyKey`, `ean`, `sku`, `pedido`, `numeroCartao`, `linhaDigitavel`, `codigoBarrasBoleto`, `emailCorporativo`, `cep`, `usuario`, `nomeUsuario`, `nomeSocial`, `razaoSocial`, `matriculaFuncional`, `numeroProntuario`, `ipv4`, `ipv6`, `cupom`, `conta` e `pixCopiaECola`. Ao todo, 49 tags geram listas.
- README: tabela das tags com Quantidade, por grupo, e rótulos de entrada e saída no exemplo de listas.

## [4.3.0] - 2026-12-22

### Added
- Tag `pixCopiaECola`: Pix copia e cola (BR Code estático) com chave aleatória sintética, valor, recebedor, cidade, txid e CRC16 válido.
- Tag `chaveNfe`: chave de acesso de NF-e ou NFC-e com 44 dígitos e DV, com escolha opcional de UF e modelo. A nota não existe na SEFAZ.
- Tag `inscricaoEstadual`: inscrição estadual com DV pelas regras de cada uma das 27 UFs, com escolha opcional da UF.
- Tag `renavam`: RENAVAM com 11 dígitos e DV.
- Tag `chassi`: chassi (VIN) de 17 caracteres com WMI de montadora brasileira e DV na posição 9.

### Changed
- A publicação no npm passa a usar trusted publishing (OIDC do GitHub Actions) com provenance, no lugar do token fixo `NPM_TOKEN`.

## [4.2.0] - 2026-12-20

### Changed
- `enderecoCompleto` passa a sortear entre 74 cidades: as capitais e até duas outras por estado. Uma UF fixa deixa de devolver sempre a capital, exceto em AC, DF e RR. Sem UF informada, todos os estados têm a mesma chance.

## [4.1.0] - 2026-12-19

### Added
- Tag `enderecoCompleto`: objeto JSON com cidade, UF e CEP relacionados, para as 26 capitais estaduais e Brasília, com escolha opcional da UF. O CEP está na faixa da cidade, mas pode não existir; rua e bairro são nomes comuns, sem relação com ele.

## [4.0.0] - 2026-12-19

### Added
- Geração de listas: argumento **Quantidade** (1 a 100) em `nomeCompleto`, `primeiroNome`, `sobrenome`, `cpf`, `cnpj`, `pis`, `numeroCNS`, `placa`, `email`, `telefone`, `celular`, `whatsapp` e `uuid`. A partir de 2, a tag devolve um array JSON, usado sem aspas no body: `{% cpf '3' %}`. O padrão continua sendo um valor único.
- O endpoint local de testes aceita arrays nas tags com Quantidade.
- Body de exemplo com todas as tags em `test/server/body.txt`.
- `check:consistency` acusa argumentos sem aspas, somas erradas no `TESTING.md` e tags ausentes no body de exemplo.

### Changed
- README reorganizado para quem usa o plugin; instalação local, servidor de testes e criação de tags ficam em `INSTALL.md`, `TESTING.md` e `DEVELOPMENT.md`.

### Removed
- **Incompatível:** removidas as 15 variáveis `*_LIST` do Environment (`CPF_LIST`, `CNPJ_LIST`, `EMAIL_LIST`, `UUID_LIST`, `PHONE_LIST`, `CELULAR_LIST`, `WHATSAPP_LIST`, `PIS_LIST`, `CNS_LIST`, `PLACA_LIST` e as cinco `EDUCATION_*_LIST`). Se ainda estiverem definidas, são ignoradas sem aviso e as tags geram valores aleatórios. Para usar um valor fixo, crie uma variável no Environment, como `cpf`, e use `{{ _.cpf }}` no lugar da tag.
- Opção `--env` do runner de terminal (`npm run test:terminal`).

### Fixed
- `{% uuid %}` deixa de aparecer como erro no editor do Insomnia, por conflito com a tag nativa de mesmo nome.
- Exemplos do README com argumentos sem aspas, que causavam erro ou eram ignorados; o correto é `{% numeroCartao 'Visa' %}`.
- Documentação: código ISO 4217 de `moedaPais`, exemplo de `chavePixEmail`, contagem de testes por categoria, árvore do build e processo de release.

## [3.4.1] - 2026-12-18

### Added
- CI testa Node.js 18, 20, 22 e 24 e valida typecheck, build e conteúdo do pacote (`npm run check:package`).
- Dependabot mensal para dependências de desenvolvimento e GitHub Actions.

### Changed
- A release só é publicada se a tag pertencer à `production`, corresponder à versão do `package.json` e tiver uma seção no `CHANGELOG.md`.
- As notas da release no GitHub passam a vir do `CHANGELOG.md`.

## [3.4.0] - 2026-12-18

### Added
- Tag `consentimentoLgpd`, com registro sintético de consentimento em JSON (`4a77d2b`).
- Servidor local de testes aceita campos `tag__variacao` para validar argumentos diferentes da mesma tag.

### Fixed
- Listas `*_LIST` agora são lidas no formato em que o Insomnia expõe o Environment (`context.context.<VARIAVEL>`).
- `CNPJ_LIST` passa a aceitar CNPJs alfanuméricos; antes eram ignorados.
- `ulid` gera timestamp nos 10 primeiros caracteres, conforme a especificação.
- Exemplos de documentos com dígito verificador inválido no README e no JSDoc.
- Suíte de geradores termina com código 1 quando há falha, aguarda testes assíncronos e não arredonda mais o score para 100%.
- Compatibilidade com o sandbox de plugins do Insomnia (opção experimental): a aleatoriedade usa apenas `randomBytes`, e os boletos passam a usar `randInt`.
- Teste intermitente de `codigoTelefonePais`, que rejeitava códigos válidos como `+44-1534`.
- `numeroCNS` gera somente CNS definitivos válidos, iniciados por 1 ou 2; antes, cerca de metade era inválida.
- `timezone` deixa de gerar `America/Belém` (corrigido para `America/Belem`) e `America/Rio_de_Janeiro`, inexistentes no padrão IANA.
- Contadores e estrutura de pastas sincronizados na documentação.

### Changed
- `check:consistency` deriva as contagens do código e aponta menções desatualizadas na documentação.
- Pacote npm deixa de incluir testes compilados e `tsconfig.tsbuildinfo`.
- Renomeado `ABOUT.md` para `AUDIT_PROTOCOL.md` (`f5193a9`), separando o protocolo de auditoria do contexto factual do produto (`AGENTS.md`).

## [3.3.0] - 2026-12-17

### Added
- Tags de RH sintéticas: `salario`, `cargaHoraria`, `tipoContrato`, `matriculaFuncional` e `dataAdmissao` (`47d32e2`).
- Novas tags de identidade: `passaporte`, `ctps`, `cin` e `idade` (`ae12ce8`, `183a393`).
- Tag `numeroProcesso` no formato CNJ, com cálculo e validação de DV módulo 97 (`ae12ce8`).
- Arquivo `ABOUT.md` com o protocolo de auditoria e evolução do projeto (`cdb9d9a`).

### Fixed
- Geração Visa evita prefixos Elo; Mastercard também usa a série 2 (2221–2720).
- Regra de dígito do Título de Eleitor compartilhada entre gerador e validador: resto 10 → 0; resto zero → 1 para SP e MG (`d913303`).
- Exemplos do README alinhados aos argumentos e valores realmente gerados; geração de CNS distinguida da validação de CNS provisório.
- Workflow de testes agora também dispara em pushes para `production`.

### Changed
- Catálogo atualizado para 121 template tags e 216 testes (`47d32e2`).
- Documentação, contadores e metadados sincronizados (`45c734c`, `bc7965a`, `5da35f3`).
- Instruções de instalação, comandos de CI e contadores da documentação sincronizados.

## [3.2.1] - 2026-12-17

### Fixed
- Correções de coerência entre documentação e código (`bc7965a`).
- Ajustes de instalação (`5da35f3`).

### Changed
- Versão incrementada para 3.2.1 (`7536ccb`, `719ff42`).

## [3.2.0] - 2026-12-17

### Added
- Runner de terminal interativo e direto para executar template tags, informar argumentos e simular variáveis de Environment (`947372d`).
- Opções para gerar números de cartão com Luhn inválido e validades vencidas em cenários de teste negativo (`7748dc3`).
- Campos de mês e ano da validade e nome do titular no objeto `cartaoCompleto` (`7748dc3`).
- Tags `linhaDigitavel`, `codigoBarrasBoleto` e `boletoCompleto`, com validação de DVs módulo 10/11 e formatos correlacionados. Os boletos são sintéticos e não pagáveis (`75d4af1`).

### Changed
- As tags `cvv` e `cartaoCompleto` aceitam uma bandeira opcional para gerar valores coerentes (`947372d`).
- `validadeCartao` e `cartaoCompleto` suportam os formatos `MM/YY` e `MM/YYYY` (`7748dc3`).
- A tag `cnpj` permite selecionar o formato numérico tradicional, mantendo o alfanumérico 2026 como padrão (`b1ac5ca`).
- Os domínios aleatórios de `email` e `emailCorporativo` usam `.invalid`; telefones, celulares e WhatsApp sorteiam DDDs atribuídos pela Anatel (`b1ac5ca`).
- Documentação sincronizada com o catálogo, os testes e o roadmap de funcionalidades pendentes.

## [3.1.6] - 2026-12-17

### Changed
- Metadados do pacote e do plugin Insomnia sincronizados para a versão 3.1.6 (`8602f93`).

## [3.1.5] - 2026-12-16

### Added
- Runner de terminal interativo e direto para executar template tags (`947372d`).

### Changed
- Metadados atualizados para a versão 3.1.5 (`8ac73f5`, `0145b33`).
- Documentação e checagem de consistência sincronizadas para 186 testes.

### Fixed
- Ajustes de GitHub Actions e versão do Node.js (`9759502`, `064e4b9`, `85cb6a8`, `fea0441`).

## [3.1.4] - 2026-12-16

### Changed
- Metadados atualizados para a versão 3.1.4 (`9268ac8`, `7ad5561`).
- Ajustes de GitHub Actions e versão do Node.js (`9759502`, `064e4b9`, `85cb6a8`, `fea0441`).

## [3.1.3] - 2026-12-16

### Changed
- Metadados atualizados para a versão 3.1.3 (`3d80f19`, `309b8ba`).
- Ajustes de GitHub Actions e versão do Node.js (`9759502`, `064e4b9`, `85cb6a8`, `fea0441`).

## [3.1.2] - 2026-12-16

### Changed
- Metadados atualizados para a versão 3.1.2 (`9c04cb2`, `e0b3c4b`, `30f4197`).
- Ajustes de GitHub Actions e versão do Node.js (`9759502`, `064e4b9`, `85cb6a8`, `fea0441`).
- Identidade visual do plugin atualizada (`25e76e4`, `d4abcc0`).

## [3.1.1] - 2026-12-14

### Security
- Atualização de segurança (`9892a5c`, `46e6cc2`, `d39f618`, `732eb99`).

### Changed
- Metadados atualizados para a versão 3.1.1 (`9a0ddc3`, `bbc1665`).

## [3.1.0] - 2026-07-31

### Added
- Utilitários HTTP/API: 10 novas template tags — `statusHttp`, `metodoHttp`, `contentType`, `accept`, `acceptLanguage`, `cacheControl`, `userAgent`, `authorizationBearer`, `correlationId` e `idempotencyKey` (`e2795ae`).

### Changed
- Documentação: contadores de template tags (98→108) e testes (172→182) atualizados em `AGENTS.md`, `DEVELOPMENT.md`, `TESTING.md` e `README.md` (`79cf44e`, `efc4523`).
- Changelog: entradas faltantes adicionadas para versões v1.0.0, v1.0.1, v3.0.6 e v3.0.7 (`79cf44e`, `efc4523`).
- Validação: verificação de que todos os geradores têm template tags e testes correspondentes.
- Correções de contagens e lacunas de documentação das template tags (`69f1884`).

## [3.0.8] - 2026-07-21

### Changed
- Versão incrementada para 3.0.8 (`2889b63`).
- Ajuste de substituição de versão na chave `insomnia` do `package.json` (`aecdf33`).

## [3.0.7] - 2026-07-21

### Changed
- Documentação: correção da seção "Patrocinadores" no `README.md` (`18811bc`).
- Ajuste de substituição de versão na chave `insomnia` do `package.json` (`bb593fa`).
- Versão incrementada para 3.0.7 (`416d919`).

## [3.0.6] - 2026-07-21

### Added
- **Tags de Utilitários HTTP/API** (10 novas tags) (`e2795ae`):
  - `{% statusHttp %}` — Código de status HTTP comum
  - `{% metodoHttp %}` — Método HTTP (GET, POST, etc.)
  - `{% contentType %}` — Valor de Content-Type
  - `{% accept %}` — Valor do cabeçalho Accept
  - `{% acceptLanguage %}` — Valor do cabeçalho Accept-Language
  - `{% cacheControl %}` — Valor do cabeçalho Cache-Control
  - `{% userAgent %}` — User-Agent representativo de navegador/cliente HTTP
  - `{% authorizationBearer %}` — Cabeçalho Authorization com JWT estrutural
  - `{% correlationId %}` — ID de correlação UUID v4 (suporta `UUID_LIST`)
  - `{% idempotencyKey %}` — Chave de idempotência UUID v4 (suporta `UUID_LIST`)
- Novo utilitário de teste de estresse em TypeScript (`test/stress.test.ts`) (`a7d449b`).
- Suporte para definir a quantidade de execuções via parâmetro de linha de comando (`a7d449b`).
- Relatório detalhado com progresso, ETA, tempo médio e resumo final no teste de estresse (`a7d449b`).

### Changed
- Estrutura do `package.json` padronizada conforme práticas recomendadas do ecossistema Node.js (`a7d449b`).
- Adicionado campo `packageManager` para documentar a versão utilizada durante o desenvolvimento (`a7d449b`).
- Revisados metadados do pacote (autor, mantenedores, licenciamento, etc.) (`a7d449b`).
- Mantida compatibilidade com Insomnia através de `peerDependencies` (sem alteração nas dependências de desenvolvimento) (`a7d449b`).
- Script de teste de estresse refatorado de Bash para TypeScript multiplataforma (`a7d449b`).
- Versão incrementada para 3.0.6 (`805e833`, `6701870`).

## [3.0.5] - 2026-07-21

### Added
- Expansão dos dados bancários com as template tags `{% codigoBanco %}`, `{% tipoConta %}`, `{% chavePixCpf %}`, `{% chavePixEmail %}` e `{% chavePixTelefone %}` (`b63f683`, `dc3b67d`).
- Catálogo de bancos e instituições de pagamento com códigos FEBRABAN/COMPE, incluindo Banco do Brasil, Santander, Caixa, Bradesco, Itaú, Nubank, PagBank, Mercado Pago, C6 Bank, Sicredi e Sicoob (`b63f683`, `dc3b67d`).
- Geração de chaves Pix por CPF, e-mail e telefone brasileiro no padrão internacional E.164 (`b63f683`, `dc3b67d`).

### Changed
- Catálogo público atualizado para 98 template tags e suíte de qualidade para 172 testes (`b53888a`).
- Documentação de desenvolvimento, testes e uso atualizada para cobrir o domínio bancário expandido.
- Versão incrementada para 3.0.5 (`b53888a`).

## [3.0.4] - 2026-07-21

### Added
- Novas template tags para cartões de crédito sintéticos: `numeroCartao`, `bandeiraCartao`, `cvv`, `validadeCartao` e `cartaoCompleto` (`f76fb68`, `2036b5a`).
- Gerador de cartões com suporte a Visa, Mastercard, Elo, Hipercard e American Express, incluindo validação pelo algoritmo de Luhn (`f76fb68`, `2036b5a`).
- Versionamento dos utilitários e documentos internos da pasta `.dev/` (`8203679`).

### Changed
- Documentação revisada e sincronizada com o catálogo atual: 93 template tags e 166 testes (`46c259c`).
- Instruções de listas customizadas atualizadas com os separadores suportados e as cinco listas acadêmicas (`46c259c`).
- Instalação local ajustada para preservar a estrutura esperada pelo campo `main` do pacote (`46c259c`).
- Versão incrementada para 3.0.4 (`cab14e9`).

## [3.0.3] - 2026-07-20

### Changed
- Metadados de versão atualizados para `3.0.3` (`74d0eaa`).
- Adicionada conta para patrocinadores (`67a3db6`).

## [3.0.2] - 2026-07-20

### Changed
- Ajustes de documentação em geral (`d7c46e5`).
- Versão incrementada para 3.0.2 (`741af5e`).

## [3.0.1] - 2026-07-20

### Changed
- Ajustes de documentação em geral (`2b6925a`).
- Versão incrementada para 3.0.1 (`9314ac9`).

## [3.0.0] - 2026-07-20

### Added
- Cartão de crédito: nova tag `cartaoCompleto` e geradores de número, bandeira, CVV e validade (`f76fb68`, `2036b5a`).
- Documentação ajustada (`e26b0b3`, `49149d3`).

### Changed
- Versão incrementada para 3.0.0 (`edb9361`).

## [2.0.5] - 2026-07-20

### Changed
- Ajustes de versionamento (`1e98fda`).
- Versão incrementada para 2.0.5 (`58a8241`).

## [2.0.4] - 2026-07-20

### Changed
- Ajustes de versionamento (`ab6d74b`).
- Versão incrementada para 2.0.4 (`bc0f287`).

## [2.0.3] - 2026-07-20

### Fixed
- Ajuste de badge com erro 404 — last commit (`4b234f5`).

### Changed
- Versão incrementada para 2.0.3 (`35eae47`).

## [2.0.2] - 2026-07-20

### Fixed
- Publicação do package no hub Insomnia (`6732cc3`).

### Changed
- Versão incrementada para 2.0.2 (`74acc99`).

## [2.0.1] - 2026-07-18

### Changed
- Ajuste de roadmap no `README.md` (`aa8663f`).
- Versão incrementada para 2.0.1 (`25cce01`).

## [2.0.0] - 2026-07-18

### Added
- Novas template tags para geração de dados acadêmicos (`8fff0f9`, `3e328ec`, `cbb1c72`):
  - `instituicaoEnsino`
  - `curso`
  - `nivelFormacao`
  - `statusAcademico`
  - `periodoAcademico`
  - `semestreAcademico`
  - `anoAcademico`
  - `registroAcademico`
- Suporte a listas customizadas via Environment para instituições e cursos (`8fff0f9`, `3e328ec`).
- Testes cobrindo a geração e validação das novas funcionalidades (`8fff0f9`).

### Changed
- Documentação atualizada para refletir o catálogo atual de 88 tags, 157 testes e a estrutura real do projeto (`8fff0f9`).
- Metadados do pacote e referências de versão ajustados (`8fff0f9`).
- Versão incrementada para 2.0.0 (`580fbe1`).

## [1.5.3] - 2026-07-18

### Changed
- Ajustes de JSDoc (`f52a12e`).
- Versão incrementada para 1.5.3 (`241ee77`).

## [1.5.2] - 2026-07-17

### Fixed
- Correção do ícone do Insomnia e erro de instalação (`f6e5d3e`, `795ce04`).
- Contagens de testes corrigidas para 135 (`557c0e5`).

### Changed
- Versão incrementada para 1.5.2 (`d9c8af5`).

## [1.5.1] - 2026-07-17

### Fixed
- Removido o campo `exports` do `package.json`, que causava incompatibilidade com o Yarn 1.x usado pelo Insomnia v13 (`a5d4ced`).
- Removidos os scripts `prepare` e `prepublishOnly` para evitar falhas na instalação via Insomnia (`a5d4ced`).
- Sincronizada a versão do metadata do Insomnia para `1.5.1` (`a5d4ced`).

### Changed
- Versão incrementada para 1.5.1 (`41bb225`).

## [1.5.0] - 2026-07-17

### Added
- Expansão do catálogo de template tags com suporte a `{% tituloEleitor %}`, `{% pis %}` e novos módulos de saúde, bancos, veicular e educação (`23479fb`).
- Novas tags: `{% tituloEleitor %}`, `{% pis %}`, `{% placa %}`, `{% placaAntiga %}` e `{% placaMercosul %}` (`23479fb`).
- Novos arquivos de documentação: `AGENTS.md`, `CHANGELOG.md`, `SECURITY.md` e `INSTALL.md` (`25ad2c3`, `649bafe`, `607e24e`).
- Suporte a 10 listas customizadas via Environment do Insomnia: `CPF_LIST`, `CNPJ_LIST`, `EMAIL_LIST`, `UUID_LIST`, `PHONE_LIST`, `CELULAR_LIST`, `WHATSAPP_LIST`, `PIS_LIST`, `CNS_LIST` e `PLACA_LIST` (`23479fb`).

### Changed
- Refatoração da estrutura interna para modularizar geradores e utilidades (`23479fb`).
- Padronização dos validadores para nomes como `validarRg`, `validarPis` e `validarCns` (`23479fb`).
- Documentação reorganizada em raiz (`TESTING.md`, `DEVELOPMENT.md` e `CONTRIBUTING.md`) (`23479fb`).

### Removed
- Arquivos órfãos `src/generators/health.ts` e `src/generators/professionalRegister.ts` (`23479fb`).
- Pasta `assets/docs/` removida (`23479fb`).

### Fixed
- Ajustes de geração e validação para os módulos de CNH, PIS e placas veiculares (`23479fb`).

### Security
- Atualização do fluxo de CI para usar `tsx` no teste automatizado (`23479fb`).

## [1.4.0] - 2026-07-03

### Added
- Novas tags de saúde: `{% tipoSanguineo %}`, `{% numeroProntuario %}`, `{% numeroCNS %}`, `{% convenio %}`, `{% alergia %}` e `{% conselhoProfissional %}` (`f4d471d`).
- Implementação de CNH com algoritmo CONTRAN real (`8705144`, `2e6edd0`).
- Implementação de RG com algoritmo SSP-SP (`8c01d77`).

## [1.3.1] - 2026-07-02

### Fixed
- Correção na geração de CNH com algoritmo oficial DENATRAN (`8705144`, `2e6edd0`).

### Changed
- Versão incrementada para 1.3.1 (`307cc8d`).

## [1.3.0] - 2026-07-02

### Added
- Dados de países do mundo com ISO 3166-1, DDI e moeda (`d359dc0`).
- Geolocalização com latitude, longitude, IPv4 RFC 5737 e IPv6 RFC 3849 (`d359dc0`).
- Suporte a e-commerce com SKU, EAN-13, pedido, status, quantidade e frete (`d359dc0`).

## [1.2.0] - 2026-07-01

### Added
- Identificadores: UUID v4, ULID, chave de idempotência, API Key, JWT, senha forte e SHA-256 (`52a6545`, `125b87d`, `e92a6ec`, `2d9cbd3`).
- Suporte a `CPF_LIST` e `CNPJ_LIST` via Environment do Insomnia (`52a6545`).

### Changed
- Versão incrementada para 1.2.0 (`52a6545`, `125b87d`, `e92a6ec`, `2d9cbd3`).

## [1.1.0] - 2026-06-29

### Added
- Documentação da tag `enderecoNumero` (endereço completo com número) (`8291357`, `baeaa45`).
- Novo padrão de CNPJ 2026 (`d359dc0`).

### Changed
- Licença alterada de AGPL-3.0 para MIT (`baeaa45`, `6a0c032`).
- Documentação das tags de endereço corrigida (`baeaa45`, `8291357`).
- Versão incrementada para 1.1.0 (`f5d173c`).

### Fixed
- Descrição da tag `endereco` corrigida (agora mostra apenas logradouro) (`8291357`).
- Referência incorreta de `{% pais %}` removida da seção "Endereço BR" (`8291357`).

## [1.0.1] - 2026-07-01

### Fixed
- Ajuste do caminho `main` e versão do Node.js (`35be6a9`, `bc423ca`, `018b802`).
- Ajustes de badges do npm para publicação (`68da945`).
- Adicionado `*.tgz` ao `.gitignore` (`48b09f1`).
- Adicionado ORCID do autor como badge (`c5a84ec`).

### Changed
- Versão incrementada para 1.0.1 (`b6d55f4`, `0ec185d`).

## [1.0.0] - 2026-06-28

### Added
- Commit inicial: Dados Falsos — 65 template tags para gerar dados fake em português (`430f8b1`).

### Fixed
- Algoritmo de validação e geração de CNPJ corrigido (`7c25e82`):
  - Implementa algoritmo correto de validação de CNPJ com pesos adequados.
  - Gera 12 dígitos aleatórios (8 raiz + 4 filial) ao invés de fixar filial.
  - Usa pesos corretos: `[5,4,3,2,9,8,7,6,5,4,3,2]` para 1º dígito.
  - Usa pesos corretos: `[6,5,4,3,2,9,8,7,6,5,4,3,2]` para 2º dígito.
  - Remove função `calcCnpjDigit` duplicada e simplifica implementação.
  - Remove funções duplicadas (`generateValidCpf`/`generateValidCnpj` em `identity.ts`).
  - Remove tag `pais` duplicada (mantém apenas gerador de países).
  - Remove função `genCountry()` obsoleta de `address.ts`.
  - CNPJs gerados agora passam em validadores externos (4devs, etc).
  - Todos os 74 testes continuam passando.