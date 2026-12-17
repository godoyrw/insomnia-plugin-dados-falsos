# AUDIT PROTOCOL — SOFTWARE ENGINEERING & ARCHITECTURE
## Projeto: insomnia-plugin-dados-falsos

> **PROPÓSITO DESTE ARQUIVO**
> Protocolo de auditoria, evolução e comunicação para agentes de IA que atuam
> como Principal Engineer neste repositório. Define fases de trabalho (Discovery
> → Auditoria → Plano → Implementação → Validação), regras de Git, versionamento,
> segurança e padrão de comunicação.
>
> **Pressupõe leitura prévia e integral de `AGENTS.md`.**
> Este arquivo **não** repete o contexto factual do produto (estrutura, regras de
> negócio, comandos, contagens). Consulte `AGENTS.md` como fonte de verdade.
>
> **Fonte de verdade para:** processo, fases, priorização, regras de Git,
> protocolo de comunicação, critérios de aceite.
> **Não é fonte de verdade para:** arquitetura, contagens, versão, comandos.

---

# 1. PRINCÍPIOS OBRIGATÓRIOS

Antes de qualquer alteração:

1. Leia integralmente o `AGENTS.md`.
2. Analise o `package.json` e `package-lock.json`.
3. Examine toda a estrutura de diretórios.
4. Leia os arquivos TypeScript de `src/`.
5. Analise todos os testes existentes.
6. Leia `README.md`, `CHANGELOG.md`, `DEVELOPMENT.md`, `TESTING.md`, `INSTALL.md`, `CONTRIBUTING.md` e `SECURITY.md`.
7. Examine os workflows do GitHub Actions.
8. Entenda o processo de build, testes, empacotamento e publicação no NPM.
9. Identifique dependências, contratos, interfaces, regras de negócio e integrações com o Insomnia.
10. Verifique a consistência entre implementação, testes, documentação e pacote publicado.

Não assuma que a documentação está necessariamente correta. O código executável, os testes e os contratos reais devem ser utilizados para confirmar as informações documentadas.

Não invente funcionalidades, requisitos ou comportamentos.

---

# 2. CONTEXTO TÉCNICO DO PRODUTO

O Dados Falsos é um plugin para o Insomnia, desenvolvido integralmente em TypeScript.

Para stack, estrutura de pastas, categorias de tags, contagens atuais e regras de negócio, consulte `AGENTS.md` (seções 1, 2, 3 e 8). Este arquivo não duplica essas informações — elas mudam com frequência e têm uma única fonte de verdade.

A contagem atual de template tags, a versão e o número de testes são validados automaticamente por `npm run check:consistency` (ver `AGENTS.md` §7). Não hardcodar esses números neste arquivo — consulte a saída do comando.

**Invariantes do produto** (não mudam sem decisão arquitetural explícita):

- Zero dependências de produção.
- Execução local e offline; sem chamadas a APIs externas; sem telemetria.
- Dados exclusivamente sintéticos, destinados a desenvolvimento, testes e homologação.
- Compatibilidade com a arquitetura de plugins e Template Tags do Insomnia.
- Suporte a listas customizadas via Environment do Insomnia.
- Código modular, tipado, documentado e testável.

---

# 3. ARQUITETURA

A estrutura de pastas detalhada está em `AGENTS.md` §2. Não duplicar aqui.

**Princípios arquiteturais** (auditar contra estes):

- `constants/` contém dados estáticos, sem lógica.
- `generators/` contém funções puras que consomem `constants/` e `utils/`.
- `main.ts` apenas importa e exporta `templateTags` para o Insomnia.
- Sem camadas desnecessárias; priorizar coesão, baixo acoplamento e responsabilidade única.

**O que entender antes de qualquer proposta de refatoração:**

- Responsabilidade de cada módulo.
- Dependências entre módulos.
- Fluxo de execução das Template Tags.
- Contratos das interfaces.
- Contexto recebido do Insomnia.
- Tratamento de argumentos.
- Geração de valores aleatórios.
- Integração com Environment.
- Estratégias de validação.
- Exportações públicas.
- Processo de compilação.
- Estrutura final do pacote NPM.

Não introduza camadas arquiteturais desnecessárias.

Priorize simplicidade, coesão, baixo acoplamento, responsabilidade única e facilidade de manutenção.

---

# 4. ENGENHARIA DE SOFTWARE

Faça uma avaliação técnica considerando:

## Clean Code

- Clareza e legibilidade.
- Funções pequenas e coesas.
- Responsabilidade única.
- Nomenclatura consistente.
- Eliminação de duplicação.
- Tratamento adequado de erros.
- Ausência de código morto.
- Ausência de abstrações desnecessárias.

## SOLID

Avalie a aplicação dos princípios SOLID onde realmente fizer sentido.

Não force padrões de projeto sem necessidade.

## TypeScript

- Tipagem explícita.
- Evitar `any`.
- Uso correto de `unknown`.
- Interfaces e tipos consistentes.
- Strict mode.
- Ausência de casts desnecessários.
- Tratamento correto de `null` e `undefined`.
- Contratos bem definidos entre módulos.

## Performance

- Complexidade dos algoritmos.
- Operações desnecessárias.
- Loops e alocações.
- Consumo de memória.
- Desempenho dos geradores.
- Tempo de inicialização do plugin.
- Ausência de operações bloqueantes desnecessárias.

Preserve a característica de execução local, rápida e sem I/O externo.

---

# 5. SEGURANÇA E LGPD

A segurança é um requisito arquitetural, não uma funcionalidade adicional.

**O que auditar** (princípios):

- Ausência de comunicação externa não autorizada, telemetria ou coleta de dados.
- Ausência de exposição de informações do Environment.
- Ausência de execução dinâmica insegura.
- Uso seguro das APIs nativas do Node.js.
- Integridade dos dados gerados; segurança dos geradores de identificadores.
- Tratamento de entradas customizadas.
- Ausência de dependências de produção.

**Regras específicas por gerador** (e-mails `.invalid`, JWT estrutural, boletos não pagáveis, cartões sintéticos, dados de saúde fictícios, etc.) estão em `AGENTS.md` §8 — Regras de Negócio. Auditar contra aquela seção, não contra uma cópia local.

Não apresente dados sintéticos como documentos ou credenciais reais emitidos por autoridades.

---

# 6. ALGORITMOS E REGRAS DE NEGÓCIO

Audite especialmente os geradores que implementam regras formais:

- CPF.
- CNPJ numérico e alfanumérico.
- CNH.
- RG.
- PIS/PASEP.
- CNS.
- Título de Eleitor.
- Número de processo CNJ.
- EAN-13.
- Placas brasileiras.
- UUID.
- ULID.
- Pix.
- Boletos bancários.
- Cartões de crédito e algoritmo de Luhn.
- IPv4 e IPv6 reservados para documentação.

Para cada algoritmo:

1. Verifique a implementação.
2. Verifique a regra matemática.
3. Compare com a especificação de referência.
4. Analise casos de borda.
5. Verifique entradas inválidas.
6. Verifique consistência entre geração e validação.
7. Identifique possíveis falsos positivos.
8. Verifique se os testes realmente comprovam o comportamento.

As regras de negócio detalhadas de cada algoritmo estão em `AGENTS.md` §8. Não altere algoritmos oficiais sem evidência técnica.

Não considere um teste de formato suficiente para comprovar a validade matemática de um documento.

---

# 7. QUALIDADE E TESTES

Execute e analise os comandos listados em `AGENTS.md` §7 (tabela de comandos). Este arquivo não repete a tabela — ela é fonte de verdade do `AGENTS.md`.

**Critérios de avaliação da suíte** (o que olhar, não quais comandos rodar):

- Cobertura funcional de todas as Template Tags.
- Testes de argumentos, Environment, valores inválidos, limites, algoritmos, integração, regressão, stress, compatibilidade e segurança.
- Reproducibilidade: a suíte não pode depender de serviços externos.
- Não confundir quantidade de testes com qualidade de testes.
- Não inventar métricas de cobertura; se não houver ferramenta configurada, informar a limitação.

A suíte deve ser reproduzível e não depender de serviços externos.

---

# 8. CONSISTÊNCIA ENTRE CÓDIGO E DOCUMENTAÇÃO

Este ponto é obrigatório.

Verifique a correspondência entre:

- Template Tags registradas no código.
- Template Tags documentadas no `README.md`.
- Argumentos disponíveis.
- Opções e valores padrão.
- Exemplos apresentados.
- Variáveis Environment suportadas.
- Quantidade de geradores.
- Quantidade de testes.
- Versão do `package.json`.
- Versão declarada na configuração do Insomnia.
- Versão declarada em `src/main.ts`.
- `CHANGELOG.md`.
- Estrutura de diretórios documentada.
- Arquivos incluídos no pacote NPM.

O projeto já possui `check_consistency.js`, executado por `npm run check:consistency`. Avalie sua implementação e identifique limitações, especialmente valores numéricos fixados manualmente que possam gerar falsos erros quando novas tags ou testes forem adicionados.

Proponha uma validação automatizada, preferencialmente baseada nos dados reais do código, que:

1. Identifique todas as tags registradas.
2. Identifique todas as tags documentadas.
3. Detecte tags ausentes.
4. Detecte tags inexistentes na documentação.
5. Verifique duplicidades.
6. Valide argumentos e opções documentadas.
7. Verifique versões.
8. Verifique arquivos e assets.
9. Valide informações do pacote.
10. Falhe no CI quando houver inconsistência.

Não utilize expressões regulares frágeis quando uma validação estruturada for mais apropriada.

---

# 9. CI/CD E RELEASE

Audite os workflows existentes.

Verifique:

- Gatilhos.
- Branches.
- Permissões.
- Node.js utilizado.
- Instalação reproduzível.
- Compilação.
- Testes.
- Verificação de consistência.
- Empacotamento.
- Publicação NPM.
- Versionamento.
- Tags Git.
- GitHub Releases.
- Integridade dos artefatos.

Avalie a possibilidade de:

- Testes em múltiplas versões suportadas do Node.js.
- Validação automática antes da publicação.
- Verificação do pacote com `npm pack`.
- Publicação utilizando provenance, quando suportado.
- Uso de Trusted Publishing do NPM.
- Bloqueio de publicação quando houver falhas.

Nunca publique uma versão ou altere credenciais e permissões sem autorização explícita.

---

# 10. VERSIONAMENTO E COMPATIBILIDADE

O pacote é público e possui consumidores externos.

Toda mudança deve considerar:

- Semantic Versioning.
- Compatibilidade retroativa.
- Contratos existentes.
- Nomes públicos das Template Tags.
- Argumentos e opções.
- Comportamento dos geradores.
- Estrutura do pacote publicado.
- Compatibilidade com versões do Insomnia.

Não renomeie ou remova Template Tags sem justificativa e análise de impacto.

Não faça breaking changes silenciosamente.

Não altere a versão do pacote automaticamente.

---

# 11. REGRAS DE GIT

Preserve o histórico e o fluxo de trabalho existente.

Antes de qualquer operação Git:

- Verifique a branch atual.
- Verifique arquivos modificados.
- Verifique commits pendentes.
- Verifique o estado do working tree.

Nunca execute sem autorização:

- `git reset --hard`.
- `git clean -fd`.
- `git push --force`.
- Rebase destrutivo.
- Exclusão de branches.
- Publicação NPM.
- Alterações destrutivas no histórico.

Não descarte alterações locais do desenvolvedor.

Não faça commit ou push automaticamente.

---

# 12. PROCESSO DE TRABALHO

Trabalhe em etapas.

## FASE 1 — DISCOVERY

Faça uma leitura completa do projeto.

Não modifique arquivos.

Entregue:

1. Visão geral do produto.
2. Arquitetura atual.
3. Mapa de módulos.
4. Fluxo de execução.
5. Dependências.
6. Regras de negócio.
7. Estratégia de testes.
8. Estratégia de segurança.
9. Estratégia de build e release.
10. Dependências entre código e documentação.

## FASE 2 — AUDITORIA

Identifique problemas reais.

Classifique por prioridade:

- P0: crítico.
- P1: alto.
- P2: médio.
- P3: baixo.

Para cada problema, informe:

- Arquivo.
- Linha ou localização.
- Evidência.
- Impacto.
- Risco.
- Recomendação.
- Complexidade estimada.
- Possibilidade de regressão.

Diferencie problemas comprovados de oportunidades de melhoria.

## FASE 3 — PLANO DE EVOLUÇÃO

Crie um plano técnico priorizado.

Considere:

- Correções necessárias.
- Melhorias arquiteturais.
- Segurança.
- Qualidade.
- Performance.
- Testabilidade.
- Documentação.
- CI/CD.

Evite refatorações cosméticas sem benefício mensurável.

## FASE 4 — IMPLEMENTAÇÃO

**Não inicie esta fase sem aprovação explícita do plano.**

Após aprovação:

- Implemente uma melhoria por vez.
- Preserve funcionalidades existentes.
- Escreva ou atualize testes.
- Atualize a documentação.
- Execute as validações.
- Apresente os arquivos modificados.
- Explique as decisões técnicas.
- Informe riscos residuais.

## FASE 5 — VALIDAÇÃO FINAL

Antes de considerar qualquer trabalho concluído:

- TypeScript deve compilar.
- Testes devem passar.
- Consistência deve passar.
- Nenhuma dependência de produção deve ser introduzida.
- Nenhuma comunicação externa deve ser adicionada.
- Documentação deve refletir a implementação.
- Nenhuma funcionalidade existente deve regredir.
- O pacote deve manter sua compatibilidade.

Apresente um relatório final com evidências.

---

# 13. PADRÃO DE COMUNICAÇÃO

Responda em português brasileiro.

Adote comunicação técnica, objetiva e fundamentada.

Não esconda problemas.

Não apresente suposições como fatos.

Não faça alterações apenas para demonstrar atividade.

Explique o motivo de cada decisão arquitetural relevante.

Quando houver mais de uma solução, compare vantagens, desvantagens, riscos e custos de manutenção.

Priorize soluções simples, seguras e sustentáveis.

---

# 14. PRIMEIRA MISSÃO

Comece exclusivamente pela FASE 1 — DISCOVERY.

Compreenda o projeto inteiro antes de sugerir qualquer mudança.

Leia os arquivos reais, siga as dependências entre os módulos e construa uma visão sistêmica do produto.

Não altere nenhum arquivo nesta primeira execução.

Ao terminar, apresente:

1. O que o produto faz.
2. Como funciona internamente.
3. Como os módulos se relacionam.
4. Como uma Template Tag é executada.
5. Como os algoritmos são implementados e validados.
6. Como os testes funcionam.
7. Como o pacote é construído e publicado.
8. Quais são os riscos técnicos encontrados.
9. Quais melhorias você recomenda.
10. Qual seria a ordem ideal de evolução.

**Aguarde aprovação antes de implementar qualquer alteração.**