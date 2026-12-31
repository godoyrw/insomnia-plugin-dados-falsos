# Melhorias e funcionalidades

Este documento separa funcionalidades já entregues de propostas ainda pendentes. A lista foi conferida com o catálogo de tags e os geradores do projeto em 31/12/2026, na versão 4.4.0. A prioridade indica ordem sugerida, não dependência técnica.

## Backlog priorizado

Nenhuma proposta pendente.

## Concluído

Da entrega mais recente para a mais antiga. As versões das tags foram conferidas no catálogo de cada tag do Git; quando o `CHANGELOG.md` indica outra versão, vale o código. Versões só de metadados, documentação ou ajustes de publicação não entram aqui.

### Versão 4 (dezembro de 2026)

| Versão | Entrega | Tags | Observações |
|---|---|---|---|
| 4.4.0 (30/12) | Dar coerência aos campos do registro acadêmico | `registroAcademico` | Nível, semestre, ano e período dependem do curso e do status. A instituição continua sorteada à parte e pode não oferecer o curso. Três testes novos (256 → 259 testes de geradores). |
| 4.4.0 (30/12) | Reunir os documentos de apoio em `docs/` | — | `DEVELOPMENT.md`, `TESTING.md`, `INSTALL.md` e `AUDIT_PROTOCOL.md` saíram da raiz, e o `FEATURES.md`, de `.dev/`. O pacote npm leva o `docs/INSTALL.md`. |
| 4.3.3 (24/12) | Trocar domínios `.invalid` por reservados nos e-mails | `email`, `emailCorporativo`, `chavePixEmail` | Muitos validadores recusavam `.invalid`. Agora usam `example.com`, `example.net`, `example.org` e subdomínios de `example.com`, que não pertencem a terceiros. |
| 4.3.3 (24/12) | Atualizar o TypeScript para a versão 7 | — | Da 5.9.3 para a 7.1.2, o compilador nativo. Os scripts compilam com `tsc -p tsconfig.json`, porque a 7 recusa arquivos na linha de comando quando há `tsconfig.json`. O teste do sandbox passou a carregar o JS de `dist/`, já que a 7 não tem `transpileModule`. |
| 4.3.3 (24/12) | Reunir os geradores de chave Pix em `pix.ts` | `pixAleatoria`, `chavePixCpf`, `chavePixEmail`, `chavePixTelefone` | Refatoração, sem mudança nas tags. |
| 4.3.2 (23/12) | Remover países e logradouro repetidos nas constantes | `pais`, `codigoPais`, `codigoTelefonePais`, `moedaPais`, `paisCompleto`, `logradouro` | Saíram a Argélia (DZ) duplicada, "Médio Oriente" com o código de Montenegro (ME) e "São Marino" com o de San Marino (SM): a lista foi de 240 para 237 países. VC virou "São Vicente e Granadinas" e MP, "Ilhas Marianas do Norte". "Trecho" aparecia duas vezes em `STREET_TYPES`, que ficou com 78 tipos. Dois testes novos: nenhum array de `src/constants/` repete valores, e cada país tem código ISO e nome únicos (254 → 256 testes de geradores). |
| 4.3.1 (22/12) | Gerar listas em mais tags | 36 tags, listadas no CHANGELOG da 4.3.1 | O argumento Quantidade passou de 13 para 49 tags. Ficaram de fora as tags numéricas, booleanas, de JSON e de poucos valores possíveis. O `test/server/body.txt` cobre as 128 tags, as 49 listas e as 27 UFs de `chaveNfe` e `inscricaoEstadual`. |
| 4.3.0 (22/12) | Adicionar documentos fiscais, veiculares e Pix copia e cola | `pixCopiaECola`, `chaveNfe`, `inscricaoEstadual`, `renavam`, `chassi` | Cada tag tem gerador e validador com o DV oficial; a inscrição estadual cobre as 27 UFs pelas regras do SINTEGRA. O Pix usa sempre chave aleatória, e a NF-e não existe na SEFAZ. O catálogo foi de 123 para 128 tags. |
| 4.3.0 (22/12) | Publicar no npm por trusted publishing | — | O release usa OIDC do GitHub Actions, com provenance, no lugar do token fixo `NPM_TOKEN`. |
| 4.2.0 (20/12) | Acrescentar cidades além da capital | `enderecoCompleto` | São 74 cidades: as capitais e até duas outras por estado. AC, DF e RR seguem só com a capital: as outras cidades conferidas no AC e em RR têm apenas CEP geral. |
| 4.1.0 (19/12) | Gerar endereço completo correlacionado | `enderecoCompleto` | Relaciona cidade, UF e CEP das 26 capitais estaduais e Brasília. O CEP está na faixa da cidade, mas pode não existir; rua e bairro não têm relação com ele. |
| 4.0.0 (19/12) | Gerar listas com o argumento Quantidade | 13 tags, listadas no CHANGELOG da 4.0.0 | De 2 a 100 itens em um array JSON. Mudança incompatível: saíram as 15 variáveis `*_LIST` do Environment. |
| 4.0.0 (19/12) | Body de exemplo com todas as tags | — | `test/server/body.txt`, conferido pelo `check:consistency`. O endpoint local passou a aceitar arrays. |

### Versão 3 (julho a dezembro de 2026)

| Versão | Entrega | Tags | Observações |
|---|---|---|---|
| 3.4.1 (18/12) | Reforçar CI e release | — | CI em Node.js 18, 20, 22 e 24, `check:package` e Dependabot mensal. A release exige tag na `production`, versão igual à do `package.json` e seção no `CHANGELOG.md`. |
| 3.4.0 (18/12) | Registro de consentimento LGPD | `consentimentoLgpd` | JSON fictício; não representa consentimento real. |
| 3.4.0 (18/12) | Compatibilidade com o sandbox de plugins do Insomnia | — | A aleatoriedade usa só `randomBytes`, com teste próprio (`test:sandbox`). |
| 3.4.0 (18/12) | Impedir que o README fique sem alguma tag | — | Implementada no `npm run check:consistency`, que roda no `npm test` e no CI. Ele compara as tags do catálogo com as do README e falha se faltar ou sobrar alguma. |
| 3.4.0 (18/12) | Corrigir CNS, ULID e fuso horário | `numeroCNS`, `ulid`, `timezone` | CNS só definitivo e válido, timestamp do ULID conforme a especificação e fusos existentes no padrão IANA. |
| 3.3.0 (17/12) | Tags de RH | `salario`, `cargaHoraria`, `tipoContrato`, `matriculaFuncional`, `dataAdmissao` | Com as de identidade, o catálogo foi de 111 para 121 tags. |
| 3.3.0 (17/12) | Novos documentos e idade | `passaporte`, `ctps`, `cin`, `idade`, `numeroProcesso` | O número de processo segue o formato CNJ, com DV módulo 97. |
| 3.2.1 (17/12) | Endpoint local para testar tags | — | `POST /test-tags`, em `test/server/`. |
| 3.2.0 (17/12) | Opções de cartão, CNPJ e telefone | `numeroCartao`, `cvv`, `validadeCartao`, `cartaoCompleto`, `cnpj`, `telefone`, `celular`, `whatsapp` | Luhn inválido e validade vencida para testes negativos, bandeira opcional, CNPJ numérico ou alfanumérico e DDDs atribuídos pela Anatel. |
| 3.1.6 (17/12) | Boletos bancários | `linhaDigitavel`, `codigoBarrasBoleto`, `boletoCompleto` | DVs módulo 10 e 11. Os boletos são estruturais e não pagáveis. |
| 3.1.6 (17/12) | Runner de terminal | — | `npm run test:terminal`, interativo ou direto. |
| 3.1.0 (31/07) | Utilitários HTTP e de API | `statusHttp`, `metodoHttp`, `contentType`, `accept`, `acceptLanguage`, `cacheControl`, `userAgent`, `authorizationBearer`, `correlationId`, `idempotencyKey` | O catálogo foi de 98 para 108 tags. |
| 3.0.6 (21/07) | Teste de estresse em TypeScript | — | `npm run test:stress`, com quantidade de execuções configurável. |
| 3.0.5 (21/07) | Dados bancários e chaves Pix | `codigoBanco`, `tipoConta`, `chavePixCpf`, `chavePixEmail`, `chavePixTelefone` | Códigos FEBRABAN/COMPE de bancos e instituições de pagamento. |
| 3.0.0 (20/07) | Cartões de crédito | `numeroCartao`, `bandeiraCartao`, `cvv`, `validadeCartao`, `cartaoCompleto` | Visa, Mastercard, Elo, Hipercard e American Express, com Luhn. |

### Versão 1 (julho de 2026)

| Versão | Entrega | Tags | Observações |
|---|---|---|---|
| 1.5.3 (18/07) | Educação | `instituicaoEnsino`, `curso`, `nivelFormacao`, `statusAcademico`, `periodoAcademico`, `semestreAcademico`, `anoAcademico`, `registroAcademico` | Com as do item seguinte, o catálogo foi de 76 para 88 tags. |
| 1.5.3 (18/07) | Título de eleitor e dados de conta | `tituloEleitor`, `agencia`, `conta`, `pixAleatoria` | — |
| 1.5.0 (17/07) | PIS e placas | `pis`, `placa`, `placaAntiga`, `placaMercosul` | Placas no formato antigo e Mercosul. Geradores separados por domínio. |
| 1.4.0 (03/07) | CNH | `cnh` | DVs pelo algoritmo do CONTRAN/DENATRAN. |
| 1.3.1 (02/07) | Saúde | `tipoSanguineo`, `numeroProntuario`, `numeroCNS`, `convenio`, `alergia`, `conselhoProfissional` | O catálogo foi de 65 para 71 tags. |
| 1.0.0 (01/07) | Catálogo inicial | 65 tags | Identidade, contato, endereço, empresa, financeiro, identificadores, e-commerce, geolocalização e países, entre outras. |

## Tags por categoria

Contagem das seções de `src/constants/templateTags.ts`. O README agrupa algumas de outro jeito: por exemplo, as 8 tags de educação ficam numa seção própria lá e dentro de Identidade aqui.

| Categoria | Tags |
|---|---:|
| Identidade | 26 |
| Privacidade e LGPD | 1 |
| Contato | 5 |
| Endereço | 10 |
| Empresa e trabalho | 10 |
| Financeiro | 5 |
| Datas e tempo | 2 |
| Identificadores e segurança | 7 |
| Conteúdo e texto | 4 |
| Cores e utilitários | 2 |
| E-commerce e pedidos | 6 |
| Geo e rede | 4 |
| Países do mundo | 5 |
| Saúde | 7 |
| Veicular | 5 |
| Fiscal | 2 |
| Bancário | 12 |
| Cartão de crédito | 5 |
| HTTP e APIs | 10 |
| **Total** | **128** |

## Critérios para implementar propostas

- Confirmar regras e formatos em fontes confiáveis antes de implementar validadores.
- Incluir testes de formato e de regras de validação quando aplicável.
- Manter os dados claramente sintéticos e evitar alegações de validade real, como correspondência postal ou conformidade legal sem suporte adequado.
