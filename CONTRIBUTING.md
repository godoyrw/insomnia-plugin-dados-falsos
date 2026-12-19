# Contribuindo para Dados Falsos

Obrigado por considerar contribuir! Aqui estão as diretrizes para tornar o processo simples e eficiente.

## Como Contribuir

1. **Fork** o repositório

2. **Clone** seu fork:

```bash
git clone https://github.com/seu-usuario/insomnia-plugin-dados-falsos.git
cd insomnia-plugin-dados-falsos
```

3. **Instale as dependências de desenvolvimento**:

```bash
npm ci
```

Isso instala TypeScript, `@types/node` e `tsx`, necessários para compilar e executar os testes e o runner de terminal.

4. **Crie uma branch** para sua feature, a partir de `development`:

```bash
git checkout development
git checkout -b feature/sua-feature
```

> O fluxo do projeto é `development` → `production` direto. PRs devem apontar
> para `development`. A branch `production` recebe apenas releases.

5. **Faça suas mudanças** nos arquivos apropriados e atualize a documentação relevante em `README.md`, `DEVELOPMENT.md`, `TESTING.md`, `AGENTS.md` e `AUDIT_PROTOCOL.md` (este último só se o processo de trabalho mudar) quando adicionar ou alterar tags

6. **Compile e teste**:

```bash
npm run typecheck
npm run build
npm test
npm run check:consistency
```

> `npm test` já executa `check:consistency` internamente. Rodar
> `npm run check:consistency` explicitamente é útil para ver a saída isolada
> (versão, contagem de tags, contagem de testes).

7. **Commit** suas mudanças com mensagens claras:

```bash
git commit -m "feat: descrição clara da feature"
```

8. **Push** para sua branch:

```bash
git push origin feature/sua-feature
```

9. **Abra um Pull Request** com descrição detalhada

## Tipos de Contribuição

- 🐛 **Bug fixes**: Correções de erros e problemas
- ✨ **Features**: Novos template tags ou funcionalidades
- 📚 **Documentação**: Melhorias no README, CONTRIBUTING ou comentários
- 🧪 **Testes**: Adicionar testes e validações
- 🎨 **Melhorias**: Refatoração e otimizações de código

## Diretrizes de Código

- Mantenha o código limpo e legível
- Use TypeScript com tipos bem definidos
- Adicione comentários JSDoc para todas as funções
- Siga o padrão de nomenclatura camelCase (detalhes em `AGENTS.md` §4)
- Compile antes de fazer commit: `npm run typecheck && npm run build`

## Dependências do Projeto

O projeto é **minimalista** com 3 devDependencies:

- **typescript** (^5.0.0): Compilador TypeScript
- **@types/node** (^20.0.0): Tipos do Node.js para Buffer e module
- **tsx** (^4.22.4): Execução direta de TypeScript em testes e scripts

**Sem dependências de produção!** O plugin usa apenas APIs nativas do Node.js.

## Diretrizes de Commit

Use mensagens descritivas no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/):

- `feat:` novas tags ou funcionalidades
- `fix:` correções
- `docs:` documentação
- `refactor:` refatorações
- `test:` testes
- `ci:` workflows e automações
- `chore:` manutenção e dependências

Para mudanças incompatíveis, use `!` após o tipo, como `refactor!:`, e descreva o impacto em `BREAKING CHANGE:`.

Exemplo:

```bash
git commit -m "feat: adiciona tag para gerar placa"
```

> **Não altere a versão do `package.json` em PRs.** O mantenedor atualiza a
> versão e o `CHANGELOG.md` antes de criar a tag `v*`. O `release.yml` apenas
> confere se a tag corresponde à versão e publica. Registre sua mudança em
> `[Unreleased]` no `CHANGELOG.md`. Consulte `AUDIT_PROTOCOL.md` §10.

## Reportar Bugs

Abra uma issue descrevendo:

- **Título claro**: Descreva o problema em uma linha
- **Descrição**: O que esperava vs o que aconteceu
- **Passos para reproduzir**: Como replicar o problema
- **Ambiente**: Node.js version, SO, Insomnia version
- **Screenshots**: Se aplicável

## Padrão para Novos Template Tags

Se estiver adicionando um novo tag, siga este padrão:

1. Crie a função geradora em `src/generators/seu-arquivo.ts`:

```typescript
/**
 * Gera meu dado
 * @returns {string} Valor gerado
 */
export function genMeuDado(): string {
  return 'valor gerado';
}
```

2. Importe em `src/constants/templateTags.ts`

3. Adicione à lista `templateTags`:

```typescript
{
  name: 'meuTag',
  displayName: 'dados-falsos → meuTag',
  description: 'Descrição clara do tag',
  args: [],
  run: async () => genMeuDado()
}
```

4. Adicione testes em `test/generators.test.ts` (registro, formato e regra de
   negócio; 1.000 iterações para regras formais quando aplicável)

5. Atualize `README.md`, `TESTING.md`, `DEVELOPMENT.md`, `AGENTS.md` e
   `AUDIT_PROTOCOL.md` (este último só se o processo mudar) quando a nova tag
   alterar tabelas, estrutura, listas ou contadores. Atualize também
   `src/main.ts` e `package.json` se a descrição pública ou a contagem mudar.

6. Compile: `npm run typecheck && npm run build`

7. Teste: `npm test` (inclui `check:consistency` e `test:server`)

## Licença

Ao contribuir, você concorda que suas contribuições serão licenciadas sob MIT.

## Contribuidores

Agradecemos a todos que contribuem para melhorar o Dados Falsos! 🙏

| Nome | GitHub | Contribuição |
|------|--------|--------------|
| Roberto Godoy | [@godoyrw](https://github.com/godoyrw) | Criador |
| Você? | [@seu-usuario](https://github.com/seu-usuario) | Abra PR |

### Como Adicionar Seu Nome

Quando seu PR for aceito:

1. Adicione uma linha na tabela de contribuidores
2. Inclua seu nome, link do GitHub e tipo de contribuição
3. Exemplo: `| João Silva | [@joaosilva](https://github.com/joaosilva) | Feature: novo tag |`

## Dúvidas?

- Abra uma issue com a tag `question`
- Consulte a documentação em DEVELOPMENT.md
- Veja exemplos no README.md

Obrigado por contribuir! 🚀