# Testes - Dados Falsos

Documentação completa sobre os testes de qualidade do plugin Dados Falsos.

## Visão Geral

O projeto inclui uma suite de testes de qualidade que valida todos os geradores de dados. Os testes garantem que os dados gerados seguem os padrões brasileiros e formatos esperados.

A suite cobre as 128 template tags do plugin com 256 testes de geradores, além de 8 testes HTTP para o endpoint local de integração. Os testes dos geradores verificam formato, regras de negócio e cenários de stress.

| Categoria | Escopo |
|-----------|--------|
| Utilitários | Aleatoriedade, seleção de valores e constantes sem repetição |
| Listas geradas | Argumento Quantidade, limites, repetição e validade de cada item |
| Identidade | Nomes, documentos, gênero e datas |
| Privacidade e LGPD | Registro de consentimento sintético para testes |
| Contato | Emails, telefones, celulares e WhatsApp |
| Endereço BR | CEP, logradouro, número, bairro, cidade, UF e endereço completo relacionado |
| Empresa e RH | Dados corporativos, cargos, departamento, remuneração e vínculo sintético |
| Financeiro | Moeda, valores, planos, status e cupons |
| Datas e Tempo | Datetime ISO e timezone |
| Identificadores | UUID, ULID, API Key, JWT, senha e hash |
| Conteúdo | Cores, booleanos, textos e emoji |
| E-commerce | SKU, EAN, pedido, quantidade e frete |
| Geo e Rede | Latitude, longitude, IPv4 e IPv6 |
| Países do Mundo | Nome, código, DDI, moeda, objeto completo e unicidade de código e nome |
| Saúde | Tipos sanguíneos, prontuário, CNS e conselhos profissionais |
| PIS/PASEP | PIS com validação oficial |
| Título de Eleitor | Título com validação oficial |
| Bancário | Agência, conta, bancos, tipos de conta e chaves Pix |
| Boletos bancários | Código de barras, linha digitável, módulos 10/11 e correlação entre formatos |
| Pix copia e cola | BR Code estático, campos TLV obrigatórios e CRC16 |
| Fiscal | Chave de acesso de NF-e/NFC-e e inscrição estadual das 27 UFs |
| Veicular | Placas antigas e Mercosul, RENAVAM e chassi |
| Cartão de Crédito | Número, bandeira, CVV, validade, testes negativos e dados do titular |
| HTTP e APIs | Status, método, valores individuais de headers, Bearer token e IDs de correlação/idempotência |

## Executando os Testes

### Comando Básico

```bash
npm test
```

Este comando:

1. Valida a consistência entre código, documentação e pacote
2. Compila o arquivo de testes TypeScript
3. Executa os testes
4. Executa os testes HTTP do endpoint local
5. Executa os testes de compatibilidade com o sandbox do Insomnia
6. Exibe os relatórios de resultados

Se qualquer teste falhar, o comando termina com código de saída diferente de zero. Testes assíncronos são aguardados pelo runner.

### Modo Watch (Desenvolvimento)

```bash
npm run test:watch
```

Recompila os testes automaticamente quando arquivos são modificados.

### Executar tags manualmente no terminal

O runner interativo permite selecionar uma tag e informar seus argumentos. Também é possível executar uma tag diretamente:

```bash
npm run test:terminal
npm run test:terminal -- --list
npm run test:terminal -- --tag numeroCartao --arg Visa
npm run test:terminal -- --tag cpf --arg 3
```

Após executar o gerador, o runner usa o validador semântico existente quando disponível. Para tags sem validador semântico, informa essa limitação e confirma apenas que a saída não está vazia. Uma validação semântica com resultado inválido encerra o comando com código de saída diferente de zero.

### Endpoint local de integração das tags

O servidor recebe o body renderizado pelo Insomnia e confere a presença das 128 tags, valores vazios, campos inesperados e objetos JSON. A resposta inclui o relatório e os valores recebidos em `values`, sem persistir o body. O endpoint não repete a validação semântica dos geradores, que permanece coberta pela suite TypeScript. Use somente dados sintéticos.

Em um terminal:

```bash
npm run test:server:serve
```

No Insomnia:

1. Crie uma requisição `POST` para `http://127.0.0.1:3000/test-tags`.
2. Defina o header `Content-Type: application/json`.
3. No body, selecione o modo **JSON** e cole o conteúdo de `test/server/body.txt`, que tem as 128 tags e variações de argumentos. O aviso vermelho nas tags sem aspas, que retornam objetos ou listas, é só visual.
4. Envie a requisição.

| Resposta | Significado |
|---|---|
| `200` | O payload passou nas verificações estruturais |
| `422` | Há campos ausentes, inesperados ou inválidos, listados no relatório |
| `400` | O body não é um JSON válido |

Nas respostas `200` e `422`, `values` contém o body recebido. Campos opcionais no formato `tag__variacao` (por exemplo, `cnpj__numerico`) testam argumentos diferentes da mesma tag. As tags com o argumento Quantidade também aceitam um array de textos.

Para mudar a porta:

```bash
TEST_TAGS_PORT=3001 npm run test:server:serve
```

O servidor escuta apenas no loopback e limita o body a 64 KiB. Os testes automatizados do endpoint rodam com `npm run test:server` e também fazem parte de `npm test`.

### Compatibilidade com o sandbox do Insomnia

```bash
npm run test:sandbox
```

A opção experimental "Sandbox all plugin code" do Insomnia executa plugins isolados, com um `crypto` reduzido: sem `randomInt` e com `randomBytes` limitado a `toString`. Os 2 testes de `test/sandbox.test.ts` simulam essas restrições e executam todas as tags. Eles não usam o motor do aplicativo. O comando compila o projeto e roda o teste sobre o JS de `dist/`, o mesmo código publicado no pacote.

## Estrutura dos Testes

Os 256 testes dos geradores estão em `test/generators.test.ts`. Os 8 testes HTTP do servidor local estão em `test/server/server.test.ts`.

### Categorias de Testes

- **Identidade**: nomeCompleto, primeiroNome, sobrenome, nomeSocial, usuario, nomeUsuario, cpf, cnpj, cnh, rg, numeroProcesso, passaporte, ctps, cin, tituloEleitor, dataNascimento, idade, genero
- **Privacidade e LGPD**: consentimentoLgpd
- **Contato**: email, emailExemplo, telefone, celular, whatsapp
- **Endereço**: cep, logradouro, numero, complemento, endereco, enderecoNumero, bairro, cidade, estado, enderecoCompleto, timezone
- **Empresa e RH**: razaoSocial, nomeFantasia, emailCorporativo, cargo, departamento, salario, cargaHoraria, tipoContrato, matriculaFuncional, dataAdmissao
- **Financeiro**: moeda, valor, plano, statusPagamento, cupom
- **Datas**: datetimeIso, timezone
- **Identificadores**: uuid, ulid, chaveIdempotencia, chaveApi, tokenJwt, senha, hashSha256
- **Conteúdo**: corHex, booleano, titulo, descricao, textoLongo, emoji
- **E-commerce**: sku, ean, pedido, statusPedido, quantidade, frete
- **Geolocalização**: latitude, longitude, ipv4, ipv6
- **Países**: pais, codigoPais, codigoTelefonePais, moedaPais, paisCompleto
- **Saúde**: tipoSanguineo, numeroProntuario, numeroCNS, convenio, alergia, conselhoProfissional (CRM, CREA, OAB, CRO, COREN)
- **Educação**: instituicaoEnsino, curso, nivelFormacao, statusAcademico, periodoAcademico, semestreAcademico, anoAcademico, registroAcademico
- **PIS/PASEP**: pis
- **Título de Eleitor**: tituloEleitor (incluindo 1000 iterações de validação)
- **Bancário**: agencia, conta, pixAleatoria, codigoBanco, tipoConta, chavePixCpf, chavePixEmail e chavePixTelefone (incluindo 1000 iterações para agência, conta e Pix aleatória)
- **Boletos bancários**: linhaDigitavel, codigoBarrasBoleto e boletoCompleto (formato, DVs, 1000 iterações e correlação dos formatos)
- **Pix copia e cola**: pixCopiaECola (vetor de referência do CRC16, exemplo do manual do BR Code, rejeição de payload alterado e 1000 iterações)
- **Fiscal**: chaveNfe e inscricaoEstadual (exemplos do SINTEGRA, rejeição de DV alterado e 1000 iterações por UF)
- **Veicular**: placa, placaAntiga, placaMercosul, renavam e chassi (incluindo 1000 iterações para RENAVAM e chassi)
- **Cartão de Crédito**: numeroCartao, bandeiraCartao, cvv, validadeCartao, cartaoCompleto
- **HTTP e APIs**: statusHttp, metodoHttp, contentType, accept, acceptLanguage, cacheControl, userAgent, authorizationBearer, correlationId, idempotencyKey

## Resultado da Suite de Geradores

### Última Execução

```
──────────────────────────────────────────────────
  Resultados
──────────────────────────────────────────────────
  Total   256 testes
  Passou  256
  Score   100%
──────────────────────────────────────────────────
```

### Detalhes dos Testes por Categoria

**Utilitários (3 testes)**
- randInt (1), pickRandom (1), constantes sem valores repetidos (1)

**Listas geradas (8 testes)**
- genLista (4), argumento Quantidade em cada tag com lista (4)

**Identidade, educação e documentos (55 testes)**
- nomeCompleto (2), primeiroNome (2), sobrenome (1), nomeSocial (1), usuario (2), nomeUsuario (2)
- cpf (3), cnpj (6), cnh (3), rg (3), numeroProcesso (3), passaporte (1), ctps (1), cin (1)
- dataNascimento (3), idade (2), genero (1)
- instituicaoEnsino (2), curso (2), nivelFormacao (1), statusAcademico (1), periodoAcademico (1), semestreAcademico (1), anoAcademico (1), registroAcademico (1)
- pis (2), tituloEleitor (6)

**Privacidade e LGPD (1 teste)**
- consentimentoLgpd (1)

**Contato (12 testes)**
- email (4), emailExemplo (2), telefone (2), celular (2), whatsapp (2)

**Endereço (20 testes)**
- cep (2), logradouro (2), numero (1), complemento (1), endereco (1), enderecoNumero (1)
- bairro (1), cidade (1), estado (1), enderecoCompleto (8), timezone (1)

**Empresa e RH (13 testes)**
- razaoSocial (2), nomeFantasia (1), emailCorporativo (2), cargo (1), departamento (1)
- salario (1), cargaHoraria (1), tipoContrato (1), matriculaFuncional (1), dataAdmissao (1), registro das tags RH (1)

**Financeiro (7 testes)**
- moeda (1), valor (2), plano (1), statusPagamento (1), cupom (2)

**Datas e Tempo (4 testes)**
- datetimeIso (4)

**Identificadores (14 testes)**
- uuid (3), ulid (3), chaveIdempotencia (1), chaveApi (2), tokenJwt (2), senha (2), hashSha256 (1)

**Conteúdo (9 testes)**
- corHex (2), booleano (1), titulo (2), descricao (1), textoLongo (2), emoji (1)

**E-commerce (9 testes)**
- sku (1), ean (2), pedido (2), statusPedido (1), quantidade (2), frete (1)

**Geo e Rede (9 testes)**
- latitude (2), longitude (2), ipv4 (4), ipv6 (1)

**Países do Mundo (10 testes)**
- pais (2), codigoPais (2), codigoTelefonePais (3), moedaPais (1), paisCompleto (2)

**Saúde (10 testes)**
- tipoSanguineo (2), numeroProntuario (1), numeroCNS (1), convenio (1), alergia (1)
- conselhoProfissional sem parâmetro (1), CRM (1), CREA (1), OAB (1)

**Bancário (16 testes)**
- agencia (3), conta (4), pixAleatoria (3), registro das novas tags (1)
- codigoBanco (1), tipoConta (1), chavePixCpf (1), chavePixEmail (1), chavePixTelefone (1)

**Boletos bancários (6 testes)**
- registro das tags (1), código de barras (1), linha digitável (1)
- geração e validação em 1000 iterações (1), rejeição de DVs alterados (1), correlação entre formatos (1)

**Pix copia e cola (5 testes)**
- CRC16 com vetor de referência (1), exemplo do manual do BR Code (1)
- chave aleatória, moeda e país (1), rejeição de payload alterado (1), 1000 iterações (1)

**Fiscal (8 testes)**
- chaveNfe: formato e DV (1), UF e modelo da tag (1), mês de emissão e DV alterado (1), 1000 iterações (1)
- inscricaoEstadual: exemplos do SINTEGRA (1), DV alterado e UF trocada (1), UF da tag (1), 1000 iterações nas 27 UFs (1)

**Veicular (12 testes)**
- placa: tamanho (1), formato geral (1)
- placaAntiga: formato AAA9999 (1), letras e dígitos (1)
- placaMercosul: formato AAA9A99 (1), letra na 5ª posição (1)
- renavam: formato e DV (1), DV alterado (1), 1000 iterações (1)
- chassi: formato e WMI brasileiro (1), VIN de referência e DV alterado (1), 1000 iterações (1)

**Cartão de Crédito (15 testes)**
- numeroCartao (5), bandeiraCartao (1), cvv (2), validadeCartao (3), cartaoCompleto (3), validarCartao (1)

**HTTP e APIs (10 testes)**
- statusHttp (1), metodoHttp (1), contentType (1), accept (1), acceptLanguage (1)
- cacheControl (1), userAgent (1), authorizationBearer (1), correlationId (1), idempotencyKey (1)

## Cobertura de Testes

A suite valida:

- ✅ Formatos de dados brasileiros
- ✅ Dígitos verificadores reais (CPF, CNPJ, CNH, RG, PIS, CNS, EAN, Título de Eleitor, RENAVAM, chave de NF-e e inscrição estadual das 27 UFs)
- ✅ Número de processo CNJ sintético com validação do dígito módulo 97
- ✅ Veículos (placas antiga e Mercosul, RENAVAM e chassi)
- ✅ Padrões de telefone e email
- ✅ Identificadores únicos (UUID, ULID)
- ✅ Datas e horas
- ✅ Valores monetários
- ✅ Enumerações (status, planos, tipos)
- ✅ Geolocalização (latitude, longitude, IP)
- ✅ E-commerce (SKU, EAN, pedidos)
- ✅ Dados de saúde e conselhos profissionais
- ✅ Boletos bancários sintéticos com validação dos módulos 10/11 e correlação dos formatos
- ✅ Cartões de crédito sintéticos com validação por Luhn
- ✅ Pix copia e cola com estrutura TLV e CRC16, conferido com o exemplo do manual do BR Code
- ✅ Utilitários HTTP e APIs (status, método, valores individuais de headers, Bearer token, correlação/idempotência)

## Adicionando Novos Testes

Edite `test/generators.test.ts` seguindo o padrão:

```typescript
test('minhaTag: deve ter formato correto', () => {
  const v = genMinhaFuncao();
  assert(/regex/.test(v), `Formato inválido: "${v}"`);
});
```

## Troubleshooting

### Erro: "tsc not found"

```bash
npm install   # instala typescript local
```

### Erro: "Module not found"

```bash
npm run build
```

### Testes falhando

1. Execute `npm run build` para recompilar
2. Verifique os logs de erro no console

## Integração Contínua

O workflow `.github/workflows/test.yml` executa automaticamente em pushes para `production` e em pull requests:

- `npm test` em Node.js 18, 20, 22 e 24;
- `npm run typecheck`, `npm run build` e `npm run check:package` em Node.js 24.

## Performance

Os testes executam em menos de 1 segundo e incluem verificações de 1.000 iterações nos geradores com regra formal.
