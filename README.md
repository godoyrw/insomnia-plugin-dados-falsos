<img src="./assets/images/logo.png" alt="Dados Falsos - Plugin Insomnia" width="560">

# Dados Falsos — Plugin Insomnia

> ### <b>Gere dados sintéticos brasileiros com validação<br>oficial diretamente nas <i>Template Tags</i> do Insomnia.</b>

✔ CPF &nbsp;✔ CNPJ 2026 &nbsp;✔ CNH &nbsp;✔ CNS &nbsp;✔ PIS &nbsp;✔ RG &nbsp;✔ CEP &nbsp;✔ UUID &nbsp;✔ JWT &nbsp;✔ Placas Mercosul &nbsp;✔ RENAVAM &nbsp;✔ Inscrição Estadual &nbsp;✔ NF-e &nbsp;✔ Pix Copia e Cola &nbsp;✔ Cartões de Crédito

**128 Template Tags &nbsp;·&nbsp; 0 dependências de produção &nbsp;·&nbsp; Plugin em TypeScript**

<div>

  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  [![npm version](https://badge.fury.io/js/insomnia-plugin-dados-falsos.svg)](https://www.npmjs.com/package/insomnia-plugin-dados-falsos)
  [![npm downloads](https://img.shields.io/npm/dt/insomnia-plugin-dados-falsos.svg)](https://www.npmjs.com/package/insomnia-plugin-dados-falsos)
  [![TypeScript](https://img.shields.io/badge/TypeScript-7.1.2-blue)](https://www.typescriptlang.org/)
  [![Insomnia](https://img.shields.io/badge/Insomnia-Plugin-purple)](https://insomnia.rest/)
  ![100% Offline](https://img.shields.io/badge/100%25-Offline-2ea44f)
  ![LGPD Friendly](https://img.shields.io/badge/LGPD-Friendly-0052cc)
  ![Zero Dependencies](https://img.shields.io/badge/0-Production%20Dependencies-2ea44f)
  ![Official Algorithms](https://img.shields.io/badge/Algorithms-Official-6f42c1)
  ![128 Template Tags](https://img.shields.io/badge/Template%20Tags-128-orange)
  ![259 Tests](https://img.shields.io/badge/Tests-259%20Passing-success)
  [![Known Vulnerabilities](https://snyk.io/test/github/godoyrw/insomnia-plugin-dados-falsos/badge.svg)](https://snyk.io/test/github/godoyrw/insomnia-plugin-dados-falsos)
  [![Tests](https://github.com/godoyrw/insomnia-plugin-dados-falsos/actions/workflows/test.yml/badge.svg)](https://github.com/godoyrw/insomnia-plugin-dados-falsos/actions/workflows/test.yml)
  [![Release](https://github.com/godoyrw/insomnia-plugin-dados-falsos/actions/workflows/release.yml/badge.svg)](https://github.com/godoyrw/insomnia-plugin-dados-falsos/actions/workflows/release.yml)
  ![Static Badge](https://img.shields.io/badge/Godah-Code-blue?logo=github) 
  [![ORCID](https://img.shields.io/badge/ORCID-0009--0003--2100--4772-green.svg)](https://orcid.org/0009-0003-2100-4772)
  [![Sponsor](https://img.shields.io/badge/Patrocinador-Dados%20Falsos-pink?logo=github)](https://github.com/sponsors/godoyrw)

</div>

## Instalação

No Insomnia, abra **Preferences → Plugins → Install Plugin** e digite:

```
insomnia-plugin-dados-falsos
```

Reinicie o Insomnia e confirme em **Preferences → Plugins**.

Para instalar a partir do código-fonte ou desinstalar, veja o [INSTALL.md](docs/INSTALL.md).

## Uso rápido

Use as tags em qualquer campo da requisição: URL, headers ou body. No body JSON:

```
{
  "nome": "{% nomeCompleto %}",
  "cpf": "{% cpf %}",
  "email": "{% email %}",
  "cartao": "{% numeroCartao 'Visa' %}",
  "cnpjs": {% cnpj 'numerico', '3' %}
}
```

- **Argumentos vão entre aspas:** `{% numeroCartao 'Visa' %}`. Sem aspas, a opção é ignorada ou a tag falha.
- **Listas e tags que retornam JSON vão sem aspas ao redor:** veja [Gerar listas](#gerar-listas). No modo **JSON**, o editor pode marcar a primeira delas com um aviso vermelho. É só visual: o valor é gerado normalmente.

Exemplos de valores gerados:

```
{% cpf %}              → 52998224725
{% cnpj %}             → AB12CD34EF5602
{% cnh %}              → 12345678900
{% numeroCNS %}        → 123456789000005
{% pis %}              → 12345678900
{% placa %}            → ABC1D23
{% placaMercosul %}    → BRA1A23
{% renavam %}          → 63925292891
{% inscricaoEstadual 'SP' %} → 110042490114
{% uuid %}             → 550e8400-e29b-41d4-a716-446655440000
{% tokenJwt %}         → eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
{% datetimeIso %}      → 2026-07-16T14:35:20Z
```

## Gerar listas

Para receber vários valores de uma vez, informe a **Quantidade** (de 2 a 100). A tag devolve um array JSON:

**Entrada**

```
{
  "cpf": "{% cpf %}",
  "cpfs": {% cpf '3' %}
}
```

**Saída**

```json
{
  "cpf": "52998224725",
  "cpfs": ["11144477735", "12345678909", "98765432100"]
}
```

> **Atenção às aspas:** um valor único vai **com** aspas; uma lista vai **sem** aspas.

As tags abaixo aceitam **Quantidade** (49 no total):

#### Identidade e documentos

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% nomeCompleto '2' %}` | Nomes completos | ["Helena Xavier Pinto","Valter Vasconcelos"] |
| `{% primeiroNome '3' %}` | Primeiros nomes | ["Ismail","Tatiana","Larissa"] |
| `{% sobrenome '3' %}` | Sobrenomes | ["Teixeira","Dias","Oliveira"] |
| `{% nomeSocial '2' %}` | Nomes sociais | ["Gabi","Lú"] |
| `{% usuario '2' %}` | Usuários | ["renata.oliveira.5627","isabela.aguiar.9398"] |
| `{% nomeUsuario '2' %}` | Nomes de usuário | ["tiago.jardim.718","diego_yates_8058"] |
| `{% cpf '3' %}` | CPFs com DV válido | ["78911448427","02584207150","13540043454"] |
| `{% cnpj 'numerico', '2' %}` | CNPJs no formato escolhido | ["94537262251802","07610770925859"] |
| `{% rg '3' %}` | RGs com DV (SSP-SP) | ["656457686","097855472","987846175"] |
| `{% cnh '2' %}` | CNHs com 2 DVs | ["20216303970","11024763686"] |
| `{% tituloEleitor '2' %}` | Títulos de eleitor com DV | ["362406431902","567004002178"] |
| `{% ctps '2' %}` | CTPS Digital (mesmo número do CPF) | ["25458916905","06456632714"] |
| `{% cin '2' %}` | CIN (mesmo número do CPF) | ["16454508803","07223848820"] |
| `{% passaporte '2' %}` | Números sintéticos de passaporte | ["QH890424","WX245458"] |
| `{% numeroProcesso '2' %}` | Processos CNJ com DV módulo 97 | ["4026666-91.2018.5.57.7837","7606905-61.2007.5.80.7855"] |

#### Fiscal e veicular

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% chaveNfe 'SP', '55', '2' %}` | Chaves de NF-e/NFC-e com UF e modelo escolhidos | ["35251025095264...","35250390694293..."] |
| `{% inscricaoEstadual 'SP', '3' %}` | Inscrições estaduais da UF escolhida | ["165557604551","927421176030","445429783405"] |
| `{% placa '3' %}` | Placas antigas ou Mercosul | ["HEL9948","JTD5203","ANN9S47"] |
| `{% placaAntiga '3' %}` | Placas AAA9999 | ["USL9927","AFB9418","ZET3152"] |
| `{% placaMercosul '3' %}` | Placas AAA9A99 | ["JSG7Z76","USY8W86","FUT5H81"] |
| `{% renavam '3' %}` | RENAVAMs com DV | ["92213945357","52661159895","04513471815"] |
| `{% chassi '2' %}` | Chassis (VIN) com DV | ["93H66M7CXJX790559","93HEAFK96NF941961"] |

#### Saúde

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% numeroCNS '2' %}` | CNS com DV | ["109835487030009","178249963770003"] |
| `{% pis '2' %}` | PIS/PASEP com DV | ["65455152939","92202347895"] |
| `{% numeroProntuario '2' %}` | Números de prontuário | ["PRONTUARIO 25685","PRONT 843602"] |

#### Contato e empresa

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% email 'empresa.example.com', '2' %}` | E-mails, com domínio opcional | ["karina.lima.8732@empresa.example.com","julio.queiroz.7728@empresa.example.com"] |
| `{% emailCorporativo '2' %}` | E-mails corporativos | ["amelia.nascimento@souzatech.example.com","pedro.goncalves@corp.example.com"] |
| `{% telefone '2' %}` | Telefones fixos | ["(61) 7107-6820","(31) 7519-1864"] |
| `{% celular '2' %}` | Celulares | ["(99) 90104-3105","(82) 99503-3884"] |
| `{% whatsapp '2' %}` | Números de WhatsApp | ["+55 89 93063-7585","+55 71 92695-2833"] |
| `{% cep '3' %}` | CEPs | ["27853-800","78735-841","88264-767"] |
| `{% razaoSocial '2' %}` | Razões sociais | ["Pereira Consultoria ME","Silva Consultoria LTDA"] |
| `{% matriculaFuncional '3' %}` | Matrículas funcionais | ["MAT-614166","MAT-320343","MAT-554863"] |

#### Pagamentos

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% numeroCartao 'Visa', 'valid', '2' %}` | Cartões da bandeira escolhida, com Luhn válido ou inválido | ["4395521339545535","4225692795429393"] |
| `{% linhaDigitavel '2' %}` | Linhas digitáveis com DVs | ["32396.04949 84...","00193.09269 27..."] |
| `{% codigoBarrasBoleto '2' %}` | Códigos de barras de boleto com DV | ["03395185800117...","03391197800128..."] |
| `{% pixCopiaECola '2' %}` | Pix copia e cola com CRC16 | ["00020126580014...","00020126580014..."] |
| `{% pixAleatoria '2' %}` | Chaves Pix aleatórias (UUID v4) | ["20c6bfa2-6016-4b63-a64b-5746468c15ee","318c5214-d617-427d-811d-c62c4f7d0e72"] |
| `{% conta '3' %}` | Contas bancárias sintéticas | ["96474-5","41442-9","90202-9"] |
| `{% cupom '3' %}` | Cupons de desconto | ["NOVO28","BEMVINDO66","PROMO13"] |

#### Identificadores e rede

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% uuid '2' %}` | UUIDs v4 | ["d78c0df2-3a46-4026-bded-062dea430196","f357540f-12ca-4398-95ec-b0d65f66519e"] |
| `{% ulid '2' %}` | ULIDs | ["01MAG2XKZEPNDY7YV4BX5VYXJH","01MAG2XKZECQ5X7M7V5A0D4BC8"] |
| `{% correlationId '2' %}` | IDs de correlação | ["ee38851a-c0ec-4a02-b7f9-77f48d63451f","4dbaae38-7b02-479b-aa4d-b56020d86bb9"] |
| `{% idempotencyKey '2' %}` | Chaves de idempotência | ["c3722dd1-2739-46d2-94f8-2fdf380b3e5f","497353ef-6c52-463b-bc48-16460b3aec6f"] |
| `{% ipv4 '3' %}` | IPv4 de documentação (RFC 5737) | ["203.0.113.11","203.0.113.163","203.0.113.232"] |
| `{% ipv6 '3' %}` | IPv6 de documentação (RFC 3849) | ["2001:db8::2ec3","2001:db8::a1a","2001:db8::2e7"] |

#### E-commerce

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% ean '3' %}` | EAN-13 com DV | ["5196385841309","9731316024046","2147222751230"] |
| `{% sku '3' %}` | SKUs | ["SKU-79902","SKU-93471","SKU-62015"] |
| `{% pedido '2' %}` | IDs de pedido | ["ORD-20261222-9083","ORD-20261222-4948"] |

- A quantidade é sempre o último argumento: `{% cnpj 'numerico', '3' %}`, `{% email 'empresa.example.com', '2' %}`, `{% chaveNfe 'SP', '55', '2' %}`, `{% inscricaoEstadual 'MG', '2' %}` e `{% numeroCartao 'Visa', 'valid', '2' %}`.
- Sem quantidade, ou com `1`, a tag devolve um valor único.
- Os valores não se repetem, exceto quando a tag não tem opções suficientes, o que pode ocorrer em listas grandes de `primeiroNome`, `sobrenome`, `nomeSocial` e `razaoSocial`.
- Quantidades fora de 1 a 100 resultam em erro.

O Insomnia também tem uma tag nativa chamada `uuid`. Com o plugin instalado, a do plugin é usada no lugar dela, e `{% uuid 'v4' %}` continua gerando um UUID.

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
| `{% dataNascimento 'DD/MM/YYYY' %}` | Data formatada | 15/03/1985 |
| `{% dataNascimento 'YYYYMMDD' %}` | Data sem separadores | 19850315 |
| `{% dataNascimento 'ISO' %}` | Data ISO com timestamp | 1985-03-15T00:00:00Z |
| `{% idade %}` | Idade atual em anos completos (18 a 70) | 34 |
| `{% genero %}` | masculino / feminino / nao_binario / prefiro_nao_dizer | masculino |

`ctps` e `cin` usam a geração de CPF, mas cada tag é independente. Para usar o mesmo valor em vários campos, crie uma variável no Environment do Insomnia, como `cpf`, e use `{{ _.cpf }}` no lugar das tags.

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
| `{% conselhoProfissional 'CRM' %}` | CRM (Medicina) | CRM-SP 12345 |
| `{% conselhoProfissional 'CREA' %}` | CREA (Engenharia) | CREA-RJ 67890-3 |
| `{% conselhoProfissional 'OAB' %}` | OAB (Direito) | OAB/SP 12345 |
| `{% conselhoProfissional 'CRO' %}` | CRO (Odontologia) | CRO-MG 12345 |
| `{% conselhoProfissional 'COREN' %}` | COREN (Enfermagem) | COREN-DF 12345 |

### Veicular

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% placa %}` | Placa aleatória (antiga ou Mercosul) | ABC1234 |
| `{% placaAntiga %}` | Formato antigo AAA9999 | ABC1234 |
| `{% placaMercosul %}` | Formato Mercosul AAA9A99 | ABC1D23 |
| `{% renavam %}` | RENAVAM com 11 dígitos e DV (DENATRAN) | 63925292891 |
| `{% chassi %}` | Chassi (VIN) de 17 caracteres, montadora brasileira, DV na posição 9 | 9BWZZZ372VT004251 |

### Fiscal

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% chaveNfe %}` | Chave de acesso de NF-e ou NFC-e, 44 dígitos com DV | 35261112345678000195550010000012341123456781 |
| `{% chaveNfe 'SP', '65' %}` | Chave com UF e modelo escolhidos (55 NF-e, 65 NFC-e) | 35261112345678000195650010000012341123456784 |
| `{% inscricaoEstadual %}` | Inscrição estadual de UF sorteada, com DV pela regra da UF | 110042490114 |
| `{% inscricaoEstadual 'MG' %}` | Inscrição estadual da UF escolhida | 0623079040081 |

A chave de NF-e tem UF, mês de emissão (últimos 24 meses), CNPJ do emitente e DV válidos, mas a nota não existe na SEFAZ. A inscrição estadual segue o formato vigente e o cálculo de cada uma das 27 UFs, somente com dígitos.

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
| `{% pixCopiaECola %}` | Pix copia e cola (BR Code estático) com chave aleatória e CRC16 | `00020126580014br.gov.bcb.pix0136...6304A1B2` |
| `{% linhaDigitavel %}` | Linha digitável bancária sintética com 47 dígitos e DVs | `34198.80590 09681.458726 08761.537565 5 18710022749584` |
| `{% codigoBarrasBoleto %}` | Código de barras bancário sintético com 44 dígitos e DV geral | `34195187100227495848805909681458720876153756` |
| `{% boletoCompleto %}` | Objeto JSON com linha digitável e código de barras correlacionados | `{"codigoBarras":"34195187100227495848805909681458720876153756","linhaDigitavel":"34198.80590 09681.458726 08761.537565 5 18710022749584"}` |

Os boletos são apropriados para validar formato e dígitos verificadores em testes; não correspondem a cobranças registradas nem podem ser usados para pagamento.

O `pixCopiaECola` usa sempre uma chave aleatória (UUID) sintética, para que um pagamento feito por engano não chegue a uma chave de CPF, e-mail ou telefone de alguém. Valor, nome do recebedor, cidade e txid são sorteados.

### Cartão de Crédito

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% numeroCartao %}` | Número sintético válido por Luhn; a opção de teste negativo gera Luhn inválido | 4539148803436467 |
| `{% numeroCartao 'Visa' %}` | Número de cartão para uma bandeira específica | 4539148803436467 |
| `{% bandeiraCartao %}` | Bandeira do cartão | Visa |
| `{% cvv %}` | CVV do cartão | 382 |
| `{% cvv 'American Express' %}` | CVV com 4 dígitos para Amex | 3821 |
| `{% validadeCartao %}` | Validade futura em MM/YY ou MM/YYYY; permite gerar validade vencida | 08/29 |
| `{% cartaoCompleto %}` | Número, bandeira, CVV, validade, mês/ano separados e nome do titular | `{"numero":"4539148803436467","bandeira":"Visa","cvv":"382","validade":"08/30","mesValidade":"08","anoValidade":"2030","titular":"Ana Souza"}` |
| `{% cartaoCompleto 'American Express' %}` | Objeto coerente para uma bandeira específica, com opções para testes negativos | `{...}` |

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
| `{% registroAcademico %}` | Registro em JSON, com nível, semestre, ano e período coerentes com o curso e o status | `{"institution":"Universidade de Brasília (UnB)","course":"Direito","level":"Bacharelado","status":"Cursando","semester":"7º Semestre","year":2026,"period":"Noite"}` |

No `registroAcademico`, a instituição é sorteada à parte e pode não oferecer o curso. As demais tags desta seção são independentes entre si; para campos que combinam, use o registro.

### Contato

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% email %}` | Email aleatório em domínio reservado para testes | joao.silva.42@example.com |
| `{% email 'suaempresa.example.com' %}` | Email em domínio explicitamente selecionado | joao@suaempresa.example.com |
| `{% emailExemplo %}` | Email example.com | joao@example.com |
| `{% telefone %}` | Telefone fixo | (11) 3333-4444 |
| `{% celular %}` | Celular BR | (11) 91234-5678 |
| `{% whatsapp %}` | WhatsApp +55 | +55 11 91234-5678 |

`email` e `chavePixEmail` usam `example.com`, `example.net` e `example.org`; `emailCorporativo` usa subdomínios de `example.com`. São domínios reservados (RFC 2606): passam em validadores de formato e não pertencem a terceiros. Validadores que consultam o DNS (MX) ainda podem recusá-los. Domínios customizados são entradas explícitas do usuário; use valores de teste nesses casos.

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
| `{% enderecoCompleto %}` | Objeto JSON com cidade, UF e CEP relacionados | `{"cep":"80240-317","logradouro":"Rua Machado de Assis",...,"cidade":"Curitiba","uf":"PR"}` |
| `{% enderecoCompleto 'PR' %}` | O mesmo, em uma UF escolhida | `{...,"cidade":"Curitiba","uf":"PR"}` |

#### Endereço completo: o que combina e o que não combina

As tags `cep`, `cidade`, `estado` e `bairro` são sorteadas **separadamente**. Usadas juntas, podem gerar Manaus, RS e um CEP de Salvador. Quando os campos precisam combinar, use `enderecoCompleto`:

```
{
  "endereco": {% enderecoCompleto %},
  "entrega": {% enderecoCompleto 'PR' %}
}
```

Cada tag devolve um objeto JSON, por isso vai **sem** aspas ao redor:

```json
{
  "cep": "80240-317",
  "logradouro": "Rua Machado de Assis",
  "numero": "1578",
  "complemento": "Apto 52",
  "bairro": "Centro",
  "cidade": "Curitiba",
  "uf": "PR"
}
```

**Como funciona:** a tag sorteia um estado (ou usa a UF que você escolheu), depois uma cidade dele, e gera o CEP na faixa dessa cidade.

| Campos | Combinam? |
|---|---|
| `cidade` e `uf` | **Sim.** A UF é sempre a da cidade. |
| `cep` e `cidade` | **Sim, pela faixa.** O CEP está na faixa da cidade, mas pode não existir. |
| `logradouro` e `bairro` | **Não.** São nomes comuns, sem relação com o CEP nem garantia de que existam na cidade. |

- **Serve para** testar cadastros, cálculo de frete por faixa de CEP e regras por estado.
- **Não serve para** testar consulta de CEP: serviços como ViaCEP e Correios podem não encontrar o CEP ou devolver outra rua. Nesse caso, use um CEP real conhecido.
- **Cidades:** são 74, entre as capitais e até duas outras cidades por estado. `'PR'`, por exemplo, sorteia entre Curitiba, Londrina e Maringá. O Amapá tem duas cidades; Acre, Distrito Federal e Roraima têm só a capital.
- **Cada uso da tag gera um endereço novo.** Para ter os campos do mesmo endereço, use o objeto inteiro.
- Uma UF que não existe, como `'XX'`, resulta em erro.

### Empresa

| Tag | Descrição | Exemplo |
|---|---|---|
| `{% razaoSocial %}` | Razão social | ACME LTDA |
| `{% nomeFantasia %}` | Nome fantasia | ACME Tech |
| `{% emailCorporativo %}` | Email corporativo sintético em domínio reservado | contato@empresa.example.com |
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
| `{% uuid %}` | UUID v4 (RFC 4122) | 550e8400-e29b-41d4-a716-446655440000 |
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
| `{% moedaPais %}` | Moeda ISO 4217 | BRL |
| `{% paisCompleto %}` | JSON com todos os campos | {...} |

## Segurança e LGPD

Este plugin gera dados de forma local, a partir de constantes e algoritmos internos; nenhuma informação é obtida da internet nem de bases de dados externas. Documentos e identificadores podem ser matematicamente válidos para testes, mas podem coincidir com valores reais. Não os utilize para representar pessoas, empresas ou contas reais, e não os considere identificadores oficialmente emitidos.

Cada tag gera seu valor de forma independente. Nome, CPF, endereço, CEP, cidade e demais campos não formam automaticamente um cadastro coerente; para cidade, UF e CEP relacionados, use [`enderecoCompleto`](#endereço-completo-o-que-combina-e-o-que-não-combina). As tags compostas já existentes preservam coerência internamente; as tags simples não estabelecem relações entre execuções.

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

## Documentos suportados

### Com dígito verificador ou formato oficial

Os validadores são usados nos testes do plugin para conferir os valores gerados.

| Documento | Tag | Gerador | Validador | Regra |
|---|---|:---:|:---:|---|
| CPF | `cpf`, `chavePixCpf` | ✅ | ✅ | Receita Federal — módulo 11 |
| CNPJ (numérico e alfanumérico 2026) | `cnpj` | ✅ | ✅ | Receita Federal — módulo 11 |
| CIN — Carteira de Identidade Nacional | `cin` | ✅ | ✅ | Mesmo número do CPF |
| CTPS Digital | `ctps` | ✅ | ✅ | Mesmo número do CPF |
| RG | `rg` | ✅ | ✅ | SSP-SP — módulo 11 |
| CNH | `cnh` | ✅ | ✅ | CONTRAN / DENATRAN |
| Título de Eleitor | `tituloEleitor` | ✅ | ✅ | Justiça Eleitoral — módulo 11 |
| PIS/PASEP | `pis` | ✅ | ✅ | Caixa Econômica Federal — módulo 11 |
| CNS — Cartão Nacional de Saúde | `numeroCNS` | ✅ | ✅ | Ministério da Saúde — módulo 11 |
| Processo judicial | `numeroProcesso` | ✅ | ✅ | CNJ — módulo 97 |
| Placa antiga (AAA9999) e Mercosul (AAA9A99) | `placa`, `placaAntiga`, `placaMercosul` | ✅ | ✅ | CONTRAN — formato |
| RENAVAM | `renavam` | ✅ | ✅ | DENATRAN — módulo 11 |
| Chassi (VIN) | `chassi` | ✅ | ✅ | ISO 3779 — DV da posição 9 no cálculo norte-americano |
| Chave de acesso de NF-e e NFC-e | `chaveNfe` | ✅ | ✅ | SEFAZ (MOC) — módulo 11 |
| Inscrição estadual | `inscricaoEstadual` | ✅ | ✅ | SINTEGRA — regra de cada UF |
| Pix copia e cola (BR Code) | `pixCopiaECola` | ✅ | ✅ | Banco Central — EMV, CRC16-CCITT |
| Cartão de crédito | `numeroCartao`, `cartaoCompleto` | ✅ | ✅ | Luhn — módulo 10 |
| Boleto bancário | `linhaDigitavel`, `codigoBarrasBoleto`, `boletoCompleto` | ✅ | ✅ | Módulos 10 e 11 |
| EAN-13 | `ean` | ✅ | ✅ | GS1 — módulo 10 |
| UUID v4 | `uuid`, `pixAleatoria` | ✅ | ✅ | RFC 4122 / RFC 9562 |

Boletos gerados são dados estruturais sintéticos, com campo livre aleatório; não representam cobranças registradas e não podem ser pagos. As chaves de NF-e não correspondem a notas emitidas na SEFAZ. O Brasil não exige o DV da posição 9 do chassi; ele é incluído para que o valor passe também em validadores mais estritos.

### Somente formato

Estes números seguem apenas o formato do documento. Não têm validador, e um sistema que confira o número pode recusá-los.

| Documento | Tag | Formato |
|---|---|---|
| Passaporte | `passaporte` | 2 letras e 6 dígitos |
| Registro profissional (CRM, CREA, OAB, CRO e COREN) | `conselhoProfissional` | Sigla, UF e 5 dígitos; o dígito final do CREA é ilustrativo |
| Prontuário médico | `numeroProntuario` | Prefixo e número |
| Agência e conta bancária | `agencia`, `conta` | 4 dígitos e XXXXX-X; o dígito da conta é ilustrativo |
| Matrícula funcional | `matriculaFuncional` | MAT-000000 |

## Algoritmos implementados

Os documentos que possuem algoritmos oficiais são gerados conforme suas especificações de referência,
produzindo identificadores matematicamente válidos para uso em testes e homologação.

Os documentos que possuem dígitos verificadores implementam integralmente
as regras oficiais de validação definidas pelos respectivos órgãos reguladores e entidades normativas.

- **Receita Federal** — CPF (módulo 11), CNPJ numérico e alfanumérico 2026
- **CONTRAN / DENATRAN** — CNH (dois dígitos verificadores), Placas (antiga e Mercosul), RENAVAM (módulo 11)
- **Ministério da Saúde** — gera CNS definitivo derivado do PIS; o validador também reconhece CNS provisório
- **Caixa Econômica Federal** — PIS/PASEP (módulo 11, pesos 3-2-9-8-7-6-5-4-3-2)
- **SSP-SP** — RG com dígito verificador (módulo 11)
- **Justiça Eleitoral** — Título de Eleitor com dois dígitos verificadores (módulo 11)
- **CNJ** — número de processo judicial (módulo 97)
- **Luhn** — número de cartão de crédito (módulo 10)
- **Boleto bancário** — linha digitável (módulo 10) e código de barras (módulo 11)
- **GS1** — EAN-13 com dígito verificador
- **ISO 3779** — chassi (VIN) com DV da posição 9
- **SEFAZ (MOC)** — chave de acesso de NF-e e NFC-e (módulo 11)
- **SINTEGRA** — inscrição estadual com as regras de DV de cada uma das 27 UFs
- **Banco Central (BR Code)** — Pix copia e cola com CRC16-CCITT
- **RFC 4122 / RFC 9562** — UUID v4
- **RFC 5737 / RFC 3849** — IPv4 e IPv6 de documentação

## Performance

Benchmark dos geradores listados abaixo realizado em 1.000 execuções consecutivas (Node.js 24, AMD Ryzen), sem warm-up. Os geradores marcados com * foram medidos separadamente após aquecimento.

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
| RENAVAM | 0,003 ms* |
| Chassi | 0,003 ms* |
| Chave NF-e | 0,005 ms* |
| Inscrição estadual | 0,002 ms* |
| Pix copia e cola | 0,009 ms* |
| Boleto completo | 0,007 ms* |

* Boleto completo medido em Node.js 26.15.0 após 1.000 execuções de aquecimento e 10.000 execuções cronometradas. RENAVAM, chassi, chave NF-e, inscrição estadual e Pix copia e cola medidos em Node.js 26.15.0 após 5.000 execuções de aquecimento e 20.000 execuções cronometradas.

Todos os geradores da tabela têm tempo médio **abaixo de 0,01 ms** — sem I/O, sem rede, sem dependências externas.

## Compatibilidade

Para usar o plugin, basta o **Insomnia 2021.7.0 ou superior**.

Para compilar ou contribuir:

| Requisito | Versão |
|-----------|--------|
| Node.js | 18 ou superior |
| npm | 10 ou superior |
| TypeScript | 7.x (instalado pelo `npm ci`) |

## Desenvolvimento

### Setup

```bash
npm ci
npm run build
npm test
```

Guias para quem vai contribuir:

- [CONTRIBUTING.md](CONTRIBUTING.md): fluxo de branches, commits e pull requests
- [DEVELOPMENT.md](docs/DEVELOPMENT.md): [estrutura do projeto](docs/DEVELOPMENT.md#estrutura-do-projeto), arquitetura, comandos e como adicionar uma tag
- [TESTING.md](docs/TESTING.md): testes, terminal e servidor local para conferir as tags no Insomnia

## Roadmap

Contribuições são bem-vindas. Funcionalidades planejadas, na ordem sugerida:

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
