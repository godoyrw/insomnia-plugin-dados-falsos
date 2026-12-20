# Melhorias e funcionalidades

Este documento separa funcionalidades já entregues de propostas ainda pendentes. A lista foi conferida com o catálogo de tags e os geradores do projeto. A prioridade indica ordem sugerida, não dependência técnica.

## Backlog priorizado

| Prioridade | Proposta | Tag relacionada | Esforço | Escopo e observações |
|---:|---|---|---|---|
| 1 | Acrescentar 2 ou 3 cidades por estado além da capital | `enderecoCompleto` | Médio | Hoje a UF fixa devolve sempre a capital. Basta incluir linhas em `LOCALIDADES`, com as faixas de CEP conferidas em mais de uma fonte. O DF continua só com Brasília. |
| 2 | Dar coerência aos campos do registro acadêmico | `registroAcademico` | Médio | Curso, nível e semestre são sorteados sem relação entre si e podem formar combinações improváveis. |

## Concluído

| Proposta | Tag relacionada | Conclusão |
|---|---|---|
| Gerar endereço completo correlacionado | `enderecoCompleto` | Publicada na 4.1.0, em 19/12/2026. Relaciona cidade, UF e CEP das 26 capitais estaduais e Brasília. O CEP está na faixa da cidade, mas pode não existir; rua e bairro não têm relação com ele. |

## Critérios para implementar propostas

- Confirmar regras e formatos em fontes confiáveis antes de implementar validadores.
- Incluir testes de formato e de regras de validação quando aplicável.
- Manter os dados claramente sintéticos e evitar alegações de validade real, como correspondência postal ou conformidade legal sem suporte adequado.


# Adicionar por Categoria

Categorias identificadas
Categoria	Quantidade
Identidade	26
Contato	5
Endereço	9
Empresa	10
Financeiro	5
Datas e tempo	2
Segurança e identificadores	7
HTTP e APIs	10
Conteúdo	6
E-commerce	6
Geolocalização e rede	4
Países	5
Saúde	8
Veicular	3
Bancário	10
Cartão de crédito	5
Total	121

Para evitar que isso volte a acontecer, eu implementaria um teste automatizado no CI/CD:
1. Extrair todas as tags registradas no código.
2. Extrair todas as tags declaradas no README.
3. Comparar os dois conjuntos.
4. Falhar o pipeline se houver divergência.
Assim, nenhuma versão futura poderá ser publicada com documentação incompleta.

Resultado atual: nenhuma tag ausente no README da branch production.
