<img src="./assets/images/logo.png" alt="Dados Falsos - Plugin Insomnia" width="560">

# Dados Falsos — Plugin Insomnia

> ### <b>Gere dados sintéticos brasileiros com validação<br>oficial diretamente nas <i>Template Tags</i> do Insomnia.</b>

✔ CPF &nbsp;✔ CNPJ 2026 &nbsp;✔ CNH &nbsp;✔ CNS &nbsp;✔ PIS &nbsp;✔ RG &nbsp;✔ CEP &nbsp;✔ UUID &nbsp;✔ JWT &nbsp;✔ Placas Mercosul &nbsp;✔ Cartões de Crédito

**122 Template Tags &nbsp;·&nbsp; 0 dependências de produção &nbsp;·&nbsp; Plugin em TypeScript**

<div>

  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  [![npm version](https://badge.fury.io/js/insomnia-plugin-dados-falsos.svg)](https://www.npmjs.com/package/insomnia-plugin-dados-falsos)
  [![npm downloads](https://img.shields.io/npm/dt/insomnia-plugin-dados-falsos.svg)](https://www.npmjs.com/package/insomnia-plugin-dados-falsos)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue)](https://www.typescriptlang.org/)
  [![Insomnia](https://img.shields.io/badge/Insomnia-Plugin-purple)](https://insomnia.rest/)
  ![100% Offline](https://img.shields.io/badge/100%25-Offline-2ea44f)
  ![LGPD Friendly](https://img.shields.io/badge/LGPD-Friendly-0052cc)
  ![Zero Dependencies](https://img.shields.io/badge/0-Production%20Dependencies-2ea44f)
  ![Official Algorithms](https://img.shields.io/badge/Algorithms-Official-6f42c1)
  ![122 Template Tags](https://img.shields.io/badge/Template%20Tags-122-orange)
  ![220 Tests](https://img.shields.io/badge/Tests-220%20Passing-success)
  [![Known Vulnerabilities](https://snyk.io/test/github/godoyrw/insomnia-plugin-dados-falsos/badge.svg)](https://snyk.io/test/github/godoyrw/insomnia-plugin-dados-falsos)
  [![Tests](https://github.com/godoyrw/insomnia-plugin-dados-falsos/actions/workflows/test.yml/badge.svg)](https://github.com/godoyrw/insomnia-plugin-dados-falsos/actions/workflows/test.yml)
  [![Release](https://github.com/godoyrw/insomnia-plugin-dados-falsos/actions/workflows/release.yml/badge.svg)](https://github.com/godoyrw/insomnia-plugin-dados-falsos/actions/workflows/release.yml)
  ![Static Badge](https://img.shields.io/badge/Godah-Code-blue?logo=github) 
  [![ORCID](https://img.shields.io/badge/ORCID-0009--0003--2100--4772-green.svg)](https://orcid.org/0009-0003-2100-4772)
  [![Sponsor](https://img.shields.io/badge/Patrocinador-Dados%20Falsos-pink?logo=github)](https://github.com/sponsors/godoyrw)

</div>

## Segurança e LGPD

Este plugin gera dados de forma local, a partir de constantes e algoritmos internos; nenhuma informação é obtida da internet nem de bases de dados externas. Documentos e identificadores podem ser matematicamente válidos para testes, mas podem coincidir com valores reais. Não os utilize para representar pessoas, empresas ou contas reais, e não os considere identificadores oficialmente emitidos.

Cada tag gera seu valor de forma independente. Nome, CPF, endereço, CEP, cidade e demais campos não formam automaticamente um cadastro coerente. As tags compostas já existentes preservam coerência internamente; as tags simples não estabelecem relações entre execuções.

### Não há comunicação com APIs externas durante a geração dos dados.

### Limites dos identificadores estruturais

O `{% tokenJwt %}` gera um JWT estrutural sem assinatura criptográfica válida. Ele serve apenas para testes de parsing e estrutura; não é utilizável para autenticação ou autorização.

O `{% authorizationBearer %}` também contém esse JWT estrutural. Não o envie a sistemas que exijam credenciais reais.

## Diferenciais

| Característica                                 | Status |
| ---------------------------------------------- | :----: |
| Documentos brasileiros matematicamente válidos |    ✅   |
| Algoritmos oficiais implementados              |    ✅   |
| Suporte ao novo CNPJ Alfanumérico 2026         |    ✅   |
| Geração e validação de documentos              |    ✅   |
| Zero dependências de produção                  |    ✅   |
| Código do plugin em TypeScript                 |    ✅   |
| Compatível com Insomnia                        |    ✅   |
| Dados sintéticos para testes                   |    ✅   |

### Zero dependências de produção.

```json
"devDependencies": {
  "@types/node": "...",
  "tsx": "...",
  "typescript": "..."
}
```
## Documentos suportados

| Documento | Gerador | Validador | Algoritmo |
|---|---|---|---|
| CPF | ✅ | ✅ | Receita Federal |
| CNPJ (numérico e alfanumérico 2026) | ✅ | ✅ | Receita Federal |
| CNH | ✅ | ✅ | CONTRAN / DENATRAN |
| RG | ✅ | ✅ | SSP-SP |
| PIS/PASEP | ✅ | ✅ | Caixa Econômica Federal |
| Título de Eleitor | ✅ | ✅ | Justiça Eleitoral |
| CNS | ✅ | ✅ | Ministério da Saúde |
| EAN-13 | ✅ | ✅ | GS1 |
| Boleto bancário sintético | ✅ | ✅ | Código de barras e linha digitável — módulos 10/11 |
| UUID v4 | ✅ | ✅ | RFC 4122 / RFC 9562 |
| Placa Antiga (AAA9999) | ✅ | ✅ | CONTRAN |
| Placa Mercosul (AAA9A99) | ✅ | ✅ | CONTRAN |

Boletos gerados são dados estruturais sintéticos, com campo livre aleatório; não representam cobranças registradas e não podem ser pagos.

## Instalação

### Via NPM no Insomnia (Recomendado)

**Preferences → Plugins → Install Plugin** e digite:

```
insomnia-plugin-dados-falsos
```

### Instalação Local (Desenvolvimento)

```bash
git clone https://github.com/godoyrw/insomnia-plugin-dados-falsos.git
cd insomnia-plugin-dados-falsos
npm install && npm run build
```

### Instalação Local (Manual)

Pasta de plugins do Insomnia:

| Sistema | Caminho |
|---|---|
| macOS | `~/Library/Application Support/Insomnia/plugins/` |
| Windows | `%APPDATA%\Insomnia\plugins\` |
| Linux | `$XDG_CONFIG_HOME/Insomnia/plugins/` ou `~/.config/Insomnia/plugins/` |

Clone e compile o projeto:

```bash
git clone https://github.com/godoyrw/insomnia-plugin-dados-falsos.git
cd insomnia-plugin-dados-falsos
npm ci
npm run build
```

Depois, copie o plugin para a pasta do seu sistema.

**macOS**

```bash
PLUGIN_DIR="$HOME/Library/Application Support/Insomnia/plugins/insomnia-plugin-dados-falsos"
mkdir -p "$PLUGIN_DIR"
cp -r package.json assets dist "$PLUGIN_DIR/"
```

**Linux**

```bash
PLUGIN_DIR="${XDG_CONFIG_HOME:-$HOME/.config}/Insomnia/plugins/insomnia-plugin-dados-falsos"
mkdir -p "$PLUGIN_DIR"
cp -r package.json assets dist "$PLUGIN_DIR/"
```

**Windows (PowerShell)**

```powershell
$PluginDir = "$env:APPDATA\Insomnia\plugins\insomnia-plugin-dados-falsos"
New-Item -ItemType Directory -Force -Path $PluginDir
Copy-Item -Path package.json, assets, dist -Destination $PluginDir -Recurse -Force
```

Reinicie o Insomnia e confirme em **Preferences → Plugins**.

## Compatibilidade

| Requisito | Versão mínima |
|-----------|---------------|
| Node.js | 18 ou superior |
| npm | 10 ou superior |
| Insomnia | 2021.7.0 ou superior |
| TypeScript | 5.x (desenvolvimento) |

## Uso rápido

```
{% cpf %}              → 52998224725
{% cnpj %}             → AB12CD34EF5602
{% cnh %}              → 12345678900
{% numeroCNS %}        → 123456789000005
{% pis %}              → 12345678900
{% placa %}            → ABC1D23
{% placaMercosul %}    → BRA1A23
{% uuid %}             → 550e8400-e29b-41d4-a716-446655440000
{% tokenJwt %}         → eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
{% datetimeIso %}      → 2026-07-16T14:35:20Z
```

## Algoritmos implementados

Os documentos que possuem algoritmos oficiais são gerados conforme suas especificações de referência,
produzindo identificadores matematicamente válidos para uso em testes e homologação.

Os documentos que possuem dígitos verificadores implementam integralmente
as regras oficiais de validação definidas pelos respectivos órgãos reguladores e entidades normativas.

- **Receita Federal** — CPF (módulo 11), CNPJ numérico e alfanumérico 2026
- **CONTRAN / DENATRAN** — CNH (dois dígitos verificadores), Placas (antiga e Mercosul)
- **Ministério da Saúde** — gera CNS definitivo derivado do PIS; o validador também reconhece CNS provisório
- **Caixa Econômica Federal** — PIS/PASEP (módulo 11, pesos 3-2-9-8-7-6-5-4-3-2)
- **SSP-SP** — RG com dígito verificador (módulo 11)
- **GS1** — EAN-13 com dígito verificador
- **RFC 4122 / RFC 9562** — UUID v4
- **RFC 5737 / RFC 3849** — IPv4 e IPv6 de documentação

## Performance

Benchmark dos geradores listados abaixo realizado em 1.000 execuções consecutivas (Node.js 24, AMD Ryzen), sem warm-up. O boleto foi medido separadamente após aquecimento.

| Gerador | Tempo médio |
|---|---|
| CPF | 0,002 ms |
| PIS/PASEP | 0,002 ms |
| RG | 0,002 ms |
| UUID | 0,003 ms |
| CNS | 0,004 ms |
| CNH | 0,005 ms |
| CNPJ | 0,005 ms |
| Nome completo | 0,001 ms |
| Placa veicular | 0,001 ms |
| Boleto completo | 0,007 ms* |

* Boleto completo medido em Node.js 26.15.0 após 1.000 execuções de aquecimento e 10.000 execuções cronometradas.

Todos os geradores da tabela completam em **menos de 0,01 ms em regime aquecido** — sem I/O, sem rede, sem dependências externas.

## Template Tags

### Identidade

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% nomeCompleto %}` | Nome completo | João da Silva |
| `{% primeiroNome %}` | Primeiro nome | João |
| `{% sobrenome %}` | Sobrenome | Silva |
| `{% nomeSocial %}` | Nome social / apelido | Joca |
| `{% usuario %}` | Handle de usuário | joao.silva.42 |
| `{% nomeUsuario %}` | Username nome.sobrenome.num | joao.silva.42 |
| `{% cpf %}` | CPF com DV real | 52998224725 |
| `{% cnpj %}` | CNPJ alfanumérico 2026 (padrão) ou formato selecionável | AB12CD34EF5602 |
| `{% cnpj 'numerico' %}` | CNPJ numérico tradicional | 12345678000195 |
| `{% cnh %}` | CNH com 2 DVs reais | 12345678900 |
| `{% rg %}` | RG com DV (SSP-SP) | 123456789 |
| `{% numeroProcesso %}` | Número de processo judicial sintético com DV CNJ módulo 97 | 0000001-74.2026.8.26.0001 |
| `{% passaporte %}` | Número sintético estrutural, não representa documento emitido | AB123456 |
| `{% ctps %}` | Identificador da CTPS Digital (CPF sintético) | 52998224725 |
| `{% cin %}` | Número da Carteira de Identidade Nacional (CPF sintético) | 52998224725 |
| `{% tituloEleitor %}` | Título de Eleitor com DV real | 123456780191 |
| `{% dataNascimento %}` | Data ISO (YYYY-MM-DD) | 1985-03-15 |
| `{% dataNascimento DD/MM/YYYY %}` | Data formatada | 15/03/1985 |
| `{% dataNascimento YYYYMMDD %}` | Data sem separadores | 19850315 |
| `{% dataNascimento ISO %}` | Data ISO com timestamp | 1985-03-15T00:00:00Z |
| `{% idade %}` | Idade atual em anos completos (18 a 70) | 34 |
| `{% genero %}` | masculino / feminino / nao_binario / prefiro_nao_dizer | masculino |

`ctps` e `cin` usam a geração de CPF, mas cada tag é independente. Para obter o mesmo valor nas chamadas, defina um único CPF em `CPF_LIST`.

### Privacidade e LGPD

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% consentimentoLgpd %}` | Registro JSON sintético com aceite, data, versão da política e finalidade | `{"aceito":true,"data":"2026-03-04T12:30:00.000Z","versaoPolitica":"1.0","finalidade":"Receber newsletter"}` |

O registro é fictício e serve apenas para testes. Não representa consentimento real
nem garante conformidade com a LGPD.

### Saúde

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% tipoSanguineo %}` | Tipo sanguíneo ABO/Rh | O+ |
| `{% numeroProntuario %}` | Número de prontuário | PRONT 102938 |
| `{% numeroCNS %}` | CNS com DV (Ministério da Saúde) | 123456789000005 |
| `{% pis %}` | PIS/PASEP com DV real | 12345678900 |
| `{% convenio %}` | Convênio de saúde | Amil |
| `{% alergia %}` | Alergia comum | Penicilina |
| `{% conselhoProfissional %}` | Conselho aleatório | CRM-SP 12345 |
| `{% conselhoProfissional CRM %}` | CRM (Medicina) | CRM-SP 12345 |
| `{% conselhoProfissional CREA %}` | CREA (Engenharia) | CREA-RJ 67890-3 |
| `{% conselhoProfissional OAB %}` | OAB (Direito) | OAB/SP 12345 |
| `{% conselhoProfissional CRO %}` | CRO (Odontologia) | CRO-MG 12345 |
| `{% conselhoProfissional COREN %}` | COREN (Enfermagem) | COREN-DF 12345 |

### Veicular

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% placa %}` | Placa aleatória (antiga ou Mercosul) | ABC1234 |
| `{% placaAntiga %}` | Formato antigo AAA9999 | ABC1234 |
| `{% placaMercosul %}` | Formato Mercosul AAA9A99 | ABC1D23 |

### Bancário

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% agencia %}` | Agência bancária sintética (4 dígitos) | 4532 |
| `{% conta %}` | Conta bancária sintética (XXXXX-X) | 56789-3 |
| `{% pixAleatoria %}` | Chave Pix Aleatória (UUID v4 — formato Banco Central) | 550e8400-e29b-41d4-a716-446655440000 |
| `{% codigoBanco %}` | Banco no formato código FEBRABAN/COMPE e nome | 341 - Itaú Unibanco |
| `{% tipoConta %}` | Tipo de conta: corrente, poupança ou pagamento | corrente |
| `{% chavePixCpf %}` | Chave Pix CPF válida (11 dígitos) | 12345678909 |
| `{% chavePixEmail %}` | Chave Pix de e-mail válida | ana.souza.1234@example.com |
| `{% chavePixTelefone %}` | Chave Pix de telefone no formato E.164 | +5511998765432 |
| `{% linhaDigitavel %}` | Linha digitável bancária sintética com 47 dígitos e DVs | `34198.80590 09681.458726 08761.537565 5 18710022749584` |
| `{% codigoBarrasBoleto %}` | Código de barras bancário sintético com 44 dígitos e DV geral | `34195187100227495848805909681458720876153756` |
| `{% boletoCompleto %}` | Objeto JSON com linha digitável e código de barras correlacionados | `{"codigoBarras":"34195187100227495848805909681458720876153756","linhaDigitavel":"34198.80590 09681.458726 08761.537565 5 18710022749584"}` |

Os boletos são apropriados para validar formato e dígitos verificadores em testes; não correspondem a cobranças registradas nem podem ser usados para pagamento.

### Cartão de Crédito

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% numeroCartao %}` | Número sintético válido por Luhn; a opção de teste negativo gera Luhn inválido | 4539148803436467 |
| `{% numeroCartao Visa %}` | Número de cartão para uma bandeira específica | 4539148803436467 |
| `{% bandeiraCartao %}` | Bandeira do cartão | Visa |
| `{% cvv %}` | CVV do cartão | 382 |
| `{% cvv American Express %}` | CVV com 4 dígitos para Amex | 3821 |
| `{% validadeCartao %}` | Validade futura em MM/YY ou MM/YYYY; permite gerar validade vencida | 08/29 |
| `{% cartaoCompleto %}` | Número, bandeira, CVV, validade, mês/ano separados e nome do titular | `{"numero":"4539148803436467","bandeira":"Visa","cvv":"382","validade":"08/30","mesValidade":"08","anoValidade":"2030","titular":"Ana Souza"}` |
| `{% cartaoCompleto American Express %}` | Objeto coerente para uma bandeira específica, com opções para testes negativos | `{...}` |

`numeroCartao` permite selecionar Luhn válido ou inválido. `validadeCartao` permite escolher validade futura ou vencida e o formato `MM/YY` ou `MM/YYYY`. `cartaoCompleto` oferece essas mesmas opções e inclui `titular`, `mesValidade` e `anoValidade`.
Os números Visa gerados evitam os prefixos Elo compartilhados; Mastercard inclui as séries 51–55 e 2221–2720.

### Educação

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% instituicaoEnsino %}` | Instituição de ensino | Universidade de São Paulo (USP) |
| `{% curso %}` | Curso acadêmico | Ciência da Computação |
| `{% nivelFormacao %}` | Nível de formação | Graduação |
| `{% statusAcademico %}` | Status acadêmico | Cursando |
| `{% periodoAcademico %}` | Período de estudo | Manhã |
| `{% semestreAcademico %}` | Semestre acadêmico | 4º Semestre |
| `{% anoAcademico %}` | Ano acadêmico | 2026 |
| `{% registroAcademico %}` | Registro completo em JSON | `{...}` |

### Contato

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% email %}` | Email aleatório em domínio reservado não entregável | joao.silva.42@example.invalid |
| `{% email suaempresa.invalid %}` | Email em domínio explicitamente selecionado | joao@suaempresa.invalid |
| `{% emailExemplo %}` | Email example.com | joao@example.com |
| `{% telefone %}` | Telefone fixo | (11) 3333-4444 |
| `{% celular %}` | Celular BR | (11) 91234-5678 |
| `{% whatsapp %}` | WhatsApp +55 | +55 11 91234-5678 |

`email` e `emailCorporativo` usam domínios `.invalid`, reservados para evitar entrega a caixas reais. Domínios customizados e `EMAIL_LIST` são entradas explícitas do usuário; use valores de teste nesses casos.

### Endereço BR

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% cep %}` | CEP | 01310-100 |
| `{% logradouro %}` | Rua/Avenida | Rua Augusta |
| `{% numero %}` | Número | 123 |
| `{% complemento %}` | Complemento | Apto 42 |
| `{% endereco %}` | Logradouro | Rua Augusta |
| `{% enderecoNumero %}` | Logradouro + número | Rua Augusta, 123 |
| `{% bairro %}` | Bairro | Bela Vista |
| `{% cidade %}` | Cidade | São Paulo |
| `{% estado %}` | UF | SP |

### Empresa

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% razaoSocial %}` | Razão social | ACME LTDA |
| `{% nomeFantasia %}` | Nome fantasia | ACME Tech |
| `{% emailCorporativo %}` | Email corporativo sintético não entregável | contato@empresa.invalid |
| `{% cargo %}` | Cargo | Engenheiro de Software |
| `{% departamento %}` | Departamento | Tecnologia |
| `{% salario %}` | Salário mensal sintético em reais (R$ 1.500,00 a R$ 30.000,00) | 6500.75 |
| `{% cargaHoraria %}` | Carga horária semanal sintética, em horas | 40 |
| `{% tipoContrato %}` | Modalidade sintética de contrato | CLT |
| `{% matriculaFuncional %}` | Identificador funcional sintético no formato MAT-000000 | MAT-042781 |
| `{% dataAdmissao %}` | Data de admissão sintética em ISO (últimos 20 anos) | 2022-08-14 |

Os dados de RH são sintéticos e destinam-se a testes; salário, contrato,
matrícula e data não representam vínculo empregatício real nem regras legais.

### Financeiro

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% moeda %}` | Moeda | BRL |
| `{% valor %}` | Valor monetário numérico (sem zeros à direita) | 99.9 |
| `{% plano %}` | Plano de assinatura | profissional |
| `{% cupom %}` | Código de desconto | BEMVINDO42 |
| `{% statusPagamento %}` | Status pagamento | pago |

### Datas e Tempo

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% datetimeIso %}` | ISO 8601 completo | 2026-07-16T14:35:20Z |
| `{% timezone %}` | Timezone IANA | America/Sao_Paulo |

### Segurança e Identificadores

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% uuid %}` | UUID v4 (RFC 4122; gerado sem parâmetro) | 550e8400-e29b-41d4-a716-446655440000 |
| `{% ulid %}` | ULID (Crockford Base32, timestamp + aleatório) | 01ARZ3NDEKTSV4RRFFQ69G5FAV |
| `{% chaveIdempotencia %}` | Chave idempotente (UUID) | 9f1c2c2e-... |
| `{% chaveApi %}` | API Key | sk_test_abc123... |
| `{% tokenJwt %}` | JWT estrutural sintético — sem assinatura válida | eyJhbGciOiJIUzI1NiIs... |
| `{% senha %}` | Senha forte (12+ chars) | Xy!9pQ#2mL@z |
| `{% hashSha256 %}` | Hash SHA-256 (64 hex) | a94a8fe5... |

### HTTP e APIs

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% statusHttp %}` | Status HTTP comum | 201 |
| `{% metodoHttp %}` | Método HTTP | POST |
| `{% contentType %}` | Valor comum para Content-Type | application/json |
| `{% accept %}` | Valor comum para Accept | application/json |
| `{% acceptLanguage %}` | Valor comum para Accept-Language | pt-BR |
| `{% cacheControl %}` | Valor comum para Cache-Control | no-cache |
| `{% userAgent %}` | User-Agent de navegador ou cliente HTTP | curl/8.16.0 |
| `{% authorizationBearer %}` | Authorization Bearer com JWT estrutural — não usar para autenticação | Bearer eyJhbGciOiJIUzI1NiIs... |
| `{% correlationId %}` | ID de correlação UUID v4 | 550e8400-e29b-41d4-a716-446655440000 |
| `{% idempotencyKey %}` | Chave de idempotência UUID v4 | 9f1c2c2e-... |

### Conteúdo

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% titulo %}` | Título aleatório | Sistema de Pagamentos |
| `{% descricao %}` | Descrição curta | Descrição gerada automaticamente |
| `{% textoLongo %}` | Texto 200–500 chars | O cliente solicitou uma revisao completa do cadastro. Necessario validar todos os documentos enviados. Pendente confirmacao de endereco e telefone. Aguardando resposta do departamento de compliance. Recomenda-se atualizacao das informacoes bancarias. Processo em andamento, sem previsao de conclusao. |
| `{% emoji %}` | Emoji aleatório | 🚀 |
| `{% corHex %}` | Cor hexadecimal | #A1B2C3 |
| `{% booleano %}` | Booleano | true |

### E-commerce

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% sku %}` | Código de produto | SKU-12345 |
| `{% ean %}` | EAN-13 com DV real | 7891234567895 |
| `{% pedido %}` | ID de pedido | ORD-20260716-1234 |
| `{% statusPedido %}` | Status do pedido | enviado |
| `{% quantidade %}` | Quantidade | 3 |
| `{% frete %}` | Tipo de frete | expresso |

### Geo e Rede

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% latitude %}` | Latitude | -23.5505 |
| `{% longitude %}` | Longitude | -46.6333 |
| `{% ipv4 %}` | IPv4 reservado para documentação — RFC 5737 | 203.0.113.42 |
| `{% ipv6 %}` | IPv6 reservado para documentação — RFC 3849 | 2001:db8::a1b2 |

### Países do Mundo

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% pais %}` | Nome do país | Brasil |
| `{% codigoPais %}` | ISO 3166-1 alpha-2 | BR |
| `{% codigoTelefonePais %}` | Código DDI | +55 |
| `{% moedaPais %}` | Moeda ISO 4220 | BRL |
| `{% paisCompleto %}` | JSON com todos os campos | {...} |

## Listas Customizadas via Environment

Para repetir valores nos testes, defina listas no Environment do Insomnia. O plugin seleciona um valor da lista a cada execução. Se a variável não existir, gera um novo valor automaticamente. Prefira dados sintéticos; se um fluxo de homologação exigir registros existentes, use somente dados autorizados e minimizados, conforme a política de segurança.

### Variáveis suportadas

| Variável | Tag(s) | Separador | Formato esperado |
|---|---|---|---|
| `CPF_LIST` | `{% cpf %}`, `{% ctps %}`, `{% cin %}` | espaço | 11 dígitos numéricos |
| `CNPJ_LIST` | `{% cnpj %}` | espaço | 14 caracteres (numérico ou alfanumérico) |
| `EMAIL_LIST` | `{% email %}` | espaço | email válido |
| `UUID_LIST` | `{% uuid %}`, `{% chaveIdempotencia %}`, `{% correlationId %}`, `{% idempotencyKey %}` | espaço | UUID v4 |
| `PHONE_LIST` | `{% telefone %}` | espaço | telefone sem espaços |
| `CELULAR_LIST` | `{% celular %}` | espaço | celular sem espaços |
| `WHATSAPP_LIST` | `{% whatsapp %}` | espaço | WhatsApp sem espaços |
| `PIS_LIST` | `{% pis %}` | espaço | 11 dígitos numéricos |
| `CNS_LIST` | `{% numeroCNS %}` | espaço | 15 dígitos numéricos |
| `PLACA_LIST` | `{% placa %}` | espaço | AAA9999 ou AAA9A99 |
| `EDUCATION_INSTITUTION_LIST` | `{% instituicaoEnsino %}` | vírgula ou quebra de linha | nome da instituição |
| `EDUCATION_COURSE_LIST` | `{% curso %}` | vírgula ou quebra de linha | nome do curso |
| `EDUCATION_LEVEL_LIST` | `{% nivelFormacao %}` | vírgula ou quebra de linha | nível de formação |
| `EDUCATION_STATUS_LIST` | `{% statusAcademico %}` | vírgula ou quebra de linha | status acadêmico |
| `EDUCATION_PERIOD_LIST` | `{% periodoAcademico %}` | vírgula ou quebra de linha | período de estudo |

### Exemplos de configuração

**CPF_LIST** — CPFs cadastrados no banco de staging:
```
52998224725 98765432100 55544433380
```

**CNPJ_LIST** — CNPJs de empresas de homologação:
```
12345678000195 AB12CD34EF5602
```

**EMAIL_LIST** — endereços de exemplo para testar fluxos de autenticação:
```
qa1@suaempresa.invalid qa2@suaempresa.invalid qa3@suaempresa.invalid
```

**UUID_LIST** — UUIDs sintéticos para cenários de teste:
```
550e8400-e29b-41d4-a716-446655440000 6ba7b811-9dad-41d1-80b4-00c04fd430c8
```

**PHONE_LIST / CELULAR_LIST / WHATSAPP_LIST** — números sintéticos de teste (sem espaços, pois o espaço separa itens):
```
(11)3333-4444 (11)91234-5678 +551191234-5678
```

**PIS_LIST** — PIS sintéticos para testes:
```
12345678900 98765432103
```

**CNS_LIST** — CNS sintéticos para testes:
```
123456789000005 700000000000005
```

**PLACA_LIST** — placas cadastradas no sistema de frotas/logística de staging:
```
ABC1234 BRA1A23 XYZ9876
```

**EDUCATION_COURSE_LIST** — cursos de exemplo (vírgulas ou quebras de linha):
```
Ciência da Computação, Engenharia de Software
Administração
```

### Comportamento

- As listas de documentos, contato, UUID e placa usam **espaço** como separador
- As listas acadêmicas usam **vírgula** e/ou **quebra de linha**, preservando espaços dentro de cada valor
- Se a lista estiver vazia ou a variável não existir, o gerador aleatório é usado
- Um valor aleatório da lista é escolhido a cada execução da request

## Desenvolvimento

### Estrutura do Projeto

```
.
├── src/
│   ├── main.ts                      # Entry point do plugin
│   ├── types.ts                     # Interfaces compartilhadas
│   ├── utils.ts                     # Funções utilitárias
│   ├── constants/
│   │   ├── names.ts                 # Nomes e sobrenomes brasileiros
│   │   ├── locations.ts             # Cidades, estados, bairros, DDDs e timezones
│   │   ├── business.ts              # Cargos, departamentos, sufixos, domínios
│   │   ├── enums.ts                 # Status, planos, tipos, emojis
│   │   ├── countries.ts             # Países, códigos ISO, telefones, moedas
│   │   ├── http.ts                  # Status HTTP e valores comuns de headers
│   │   ├── banking.ts                # Bancos FEBRABAN/COMPE e tipos de conta
│   │   └── templateTags.ts           # Definição das 122 template tags
│   └── generators/
│       ├── address.ts               # CEP, logradouro, bairro, cidade, estado
│       ├── allergy.ts               # Alergias
│       ├── bancario.ts              # Agência, conta e Pix
│       ├── boleto.ts                # Boletos sintéticos, linha digitável e validação
│       ├── bloodType.ts             # Tipo sanguíneo
│       ├── cnh.ts                   # CNH — geração e validação
│       ├── cnpj.ts                  # CNPJ — geração, validação e CNPJ_LIST
│       ├── cns.ts                   # CNS — geração e validação
│       ├── company.ts               # Dados corporativos e informações sintéticas de RH
│       ├── consentimentoLgpd.ts     # Registro sintético de consentimento para testes
│       ├── contact.ts               # Email, telefone, celular, WhatsApp
│       ├── content.ts               # Título, texto, emoji, cor, booleano
│       ├── countries.ts             # Países, códigos ISO, moeda
│       ├── cpf.ts                   # CPF — geração, validação e CPF_LIST
│       ├── creditCard.ts            # Cartões de crédito sintéticos e Luhn
│       ├── datetime.ts              # DateTime ISO e timezone
│       ├── ecommerce.ts             # SKU, EAN, pedido, status, frete
│       ├── education.ts             # Instituição, curso e dados acadêmicos
│       ├── financial.ts             # Moeda, valor, plano, status, cupom
│       ├── geo.ts                   # Latitude, longitude, IPv4, IPv6
│       ├── healthPlan.ts            # Convênio de saúde
│       ├── http.ts                  # Status HTTP, headers e identificadores de request
│       ├── identifiers.ts           # UUID, ULID, API Key, JWT, senha, hash
│       ├── identity.ts              # Nomes e dados demográficos
│       ├── numeroProcesso.ts        # Processo judicial CNJ e DV módulo 97
│       ├── passaporte.ts            # Número sintético de passaporte
│       ├── ctps.ts                  # Identificador sintético da CTPS Digital
│       ├── cin.ts                   # Número sintético da CIN
│       ├── medicalRecordNumber.ts   # Número de prontuário
│       ├── pis.ts                   # PIS/PASEP — geração e validação
│       ├── professionalRegistration.ts # Conselhos profissionais
│       ├── rg.ts                    # RG — geração e validação
│       ├── tituloEleitor.ts         # Título de Eleitor
│       └── vehicle.ts               # Placas veiculares e listas de placas
├── test/
│   ├── generators.test.ts           # Suite de 220 testes (100%)
│   ├── stress.test.ts               # Teste de stress dos geradores
│   ├── sandbox.test.ts              # Compatibilidade com o sandbox de plugins do Insomnia
│   ├── terminal.ts                  # Runner interativo/direto das template tags
│   ├── check_consistency.js         # Valida consistência do pacote e documentação
│   └── server/
│       ├── server.ts                # Endpoint local POST /test-tags
│       └── server.test.ts           # Testes HTTP do servidor local (7 testes)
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
├── AGENTS.md
├── AUDIT_PROTOCOL.md
├── CHANGELOG.md
├── package.json
├── README.md
├── DEVELOPMENT.md
├── TESTING.md
├── INSTALL.md
├── CONTRIBUTING.md
├── SECURITY.md
└── LICENSE
```

### Setup

```bash
npm install
npm run build
npm test
```

### Testar as tags com o servidor local

O servidor local permite confirmar que o Insomnia resolveu as tags e enviou um
JSON estruturalmente válido com todas as 122 tags.

1. Inicie o servidor em um terminal:

   ```bash
   npm run test:server:serve
   ```

2. No Insomnia, crie uma requisição `POST` para
   `http://127.0.0.1:3000/test-tags`.
3. Defina o header `Content-Type: application/json`.
4. No body, selecione o modo **Text/Raw** e use o conteúdo completo de teste
   com as 122 tags. O modo JSON do editor tenta validar a expressão da tag antes
   de ela ser renderizada e marca como erro os objetos dinâmicos sem aspas.
   Mantenha `Content-Type: application/json`. Tags que retornam objetos JSON —
   `registroAcademico`, `paisCompleto`, `boletoCompleto`, `cartaoCompleto` e
   `consentimentoLgpd` —
   devem ficar sem aspas ao redor da expressão.
5. Envie a requisição. A resposta inclui o relatório e os valores renderizados
   em `values`. `200` indica que todas as tags passaram nas verificações
   estruturais. `422` lista campos ausentes, inesperados ou inválidos e também
   retorna os valores recebidos; `400` indica JSON malformado. O servidor não
   repete a validação semântica feita pelos testes dos geradores.

Campos opcionais no formato `tag__variacao` (por exemplo, `cnpj__numerico`) testam argumentos diferentes da mesma tag.

O servidor escuta apenas em `127.0.0.1`, aceita bodies de até 64 KiB e não
armazena os dados. Use somente dados sintéticos. Para usar outra porta, defina
`TEST_TAGS_PORT`, por exemplo:

```bash
TEST_TAGS_PORT=3001 npm run test:server:serve
```

Para executar os testes automatizados do endpoint, use `npm run test:server`;
eles também fazem parte de `npm test`.

## Roadmap

Contribuições são bem-vindas. Funcionalidades planejadas para próximas versões:

## Ordem de Implementação Sugerida

| # | Feature pendente | Esforço | Razão da ordem |
|---|---|---|---|
| 1 | **Cabeçalho HTTP Comum** (`headerComum`) | Muito baixo | Aproveita os geradores de cabeçalho existentes e atende ao uso do plugin no Insomnia |
| 2 | **Documentos adicionais** | Baixo | Menor prioridade de uso no dia a dia |

## Licença

MIT — Veja o arquivo [LICENSE](LICENSE) para detalhes.

## Autor

Desenvolvido por [Roberto Godoy](https://github.com/godoyrw)  
[![ORCID](https://img.shields.io/badge/ORCID-0009--0003--2100--4772-green.svg)](https://orcid.org/0009-0003-2100-4772)

## ❤️ Patrocinador

Se você acha este projeto útil, considere patrocinar o seu desenvolvimento.

👉 **https://github.com/sponsors/godoyrw**

[![Sponsor](https://img.shields.io/badge/Patrocinador-Dados%20Falsos-pink?logo=github)](https://github.com/sponsors/godoyrw)