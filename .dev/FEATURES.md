# Melhorias e funcionalidades

Este documento separa funcionalidades já entregues de propostas ainda pendentes. A lista foi conferida com o catálogo de tags e os geradores do projeto em 22/12/2026, na versão 4.3.1. A prioridade indica ordem sugerida, não dependência técnica.

## Backlog priorizado

| Prioridade | Proposta | Tag relacionada | Esforço | Escopo e observações |
|---:|---|---|---|---|
| 1 | Dar coerência aos campos do registro acadêmico | `registroAcademico` | Médio | Curso, nível e semestre são sorteados sem relação entre si e podem formar combinações improváveis. |

## Concluído

| Proposta | Tag relacionada | Conclusão |
|---|---|---|
| Gerar endereço completo correlacionado | `enderecoCompleto` | Publicada na 4.1.0, em 19/12/2026. Relaciona cidade, UF e CEP das 26 capitais estaduais e Brasília. O CEP está na faixa da cidade, mas pode não existir; rua e bairro não têm relação com ele. |
| Acrescentar cidades além da capital | `enderecoCompleto` | Publicada na 4.2.0, em 20/12/2026. São 74 cidades: as capitais e até duas outras por estado. AC, DF e RR seguem só com a capital: as outras cidades conferidas no AC e em RR têm apenas CEP geral. |
| Adicionar documentos fiscais, veiculares e Pix copia e cola | `pixCopiaECola`, `chaveNfe`, `inscricaoEstadual`, `renavam`, `chassi` | Publicada na 4.3.0, em 22/12/2026. Cada tag tem gerador e validador com o DV oficial; a inscrição estadual cobre as 27 UFs pelas regras do SINTEGRA. O Pix usa sempre chave aleatória, e a NF-e não existe na SEFAZ. O catálogo foi de 123 para 128 tags. |
| Publicar no npm por trusted publishing | — | Publicada na 4.3.0, em 22/12/2026. O release usa OIDC do GitHub Actions, com provenance, no lugar do token fixo `NPM_TOKEN`. |
| Gerar listas em mais tags | 36 tags, listadas no CHANGELOG da 4.3.1 | Publicada na 4.3.1, em 22/12/2026. O argumento Quantidade passou de 13 para 49 tags. Ficaram de fora as tags numéricas, booleanas, de JSON e de poucos valores possíveis. O `test/server/body.txt` cobre as 128 tags, as 49 listas e as 27 UFs de `chaveNfe` e `inscricaoEstadual`. |
| Remover países e logradouro repetidos nas constantes | `pais`, `codigoPais`, `codigoTelefonePais`, `moedaPais`, `paisCompleto`, `logradouro` | Implementada em 22/12/2026, ainda não publicada. Saíram a Argélia (DZ) duplicada, "Médio Oriente" com o código de Montenegro (ME) e "São Marino" com o de San Marino (SM): a lista foi de 240 para 237 países. VC virou "São Vicente e Granadinas" e MP, "Ilhas Marianas do Norte". "Trecho" aparecia duas vezes em `STREET_TYPES`, que ficou com 78 tipos. Dois testes novos: nenhum array de `src/constants/` repete valores, e cada país tem código ISO e nome únicos (254 → 256 testes de geradores). |
| Atualizar o TypeScript para a versão 7 | — | Implementada em 23/12/2026, ainda não publicada. Da 5.9.3 para a 7.1.2, o compilador nativo. Os scripts compilam com `tsc -p tsconfig.json`, porque a 7 recusa arquivos na linha de comando quando há `tsconfig.json`. O teste do sandbox passou a carregar o JS de `dist/`, já que a 7 não tem `transpileModule`. |
| Impedir que o README fique sem alguma tag | — | Implementada no `npm run check:consistency`, que roda no `npm test` e no CI. Ele compara as tags do catálogo com as do README e falha se faltar ou sobrar alguma. |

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
