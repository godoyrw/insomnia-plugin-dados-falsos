# Política de Segurança

## Versões suportadas

| Versão | Correções de segurança |
|---|:---:|
| 4.x | ✅ |
| 3.x e anteriores | ❌ |

As correções saem sempre em uma nova versão 4.x. Se você usa uma versão anterior, atualize: o [CHANGELOG](CHANGELOG.md) mostra o que mudou e o que é incompatível.

Para ver a versão instalada, abra **Preferences → Plugins** no Insomnia.

## Como relatar uma vulnerabilidade

**Não publique os detalhes em uma issue, discussão ou pull request.**

1. Abra um [relato privado no GitHub](https://github.com/godoyrw/insomnia-plugin-dados-falsos/security/advisories/new). Só você e o mantenedor terão acesso.
2. Se o link não funcionar, abra uma [issue](https://github.com/godoyrw/insomnia-plugin-dados-falsos/issues/new) pedindo um canal privado, **sem descrever a falha**.

Inclua no relato:

- versão do plugin, do Insomnia e do sistema operacional;
- passos para reproduzir;
- impacto: o que alguém conseguiria fazer com a falha;
- evidências, como logs ou capturas de tela, sem dados reais.

O relato é analisado e, se a falha for confirmada, a correção sai em uma nova versão e é registrada no CHANGELOG. Aguarde essa versão antes de divulgar os detalhes.

## O que é uma vulnerabilidade

| Relate em privado | Abra uma issue comum |
|---|---|
| Execução de código inesperada | Documento gerado com dígito verificador errado |
| Acesso a arquivos, variáveis ou credenciais do Insomnia | Tag com erro ou valor fora do formato |
| Envio de dados para fora da máquina | Erro na documentação |
| Pacote do npm diferente do código deste repositório | Sugestão de nova tag |

## Como o plugin protege você

- **Funciona offline:** os valores são gerados na sua máquina, sem consultar nem enviar dados a serviços externos.
- **Não coleta dados:** as tags não leem o Environment, as requisições nem as respostas do Insomnia.
- **Zero dependências de produção:** instalar o plugin não traz código de terceiros.
- **Publicação automatizada:** cada versão é publicada no npm pelo GitHub Actions, depois de passar nos testes.

## Uso dos dados gerados

Os dados são sintéticos e servem para desenvolvimento, testes e homologação.

- **Podem coincidir com dados reais:** um CPF ou CNPJ matematicamente válido pode pertencer a alguém. Não use os valores para identificar, consultar ou contatar pessoas e empresas.
- **Não servem como credenciais:** `tokenJwt` e `authorizationBearer` têm só a estrutura de um JWT, sem assinatura válida. Não use valores gerados, como `senha` e `chaveApi`, para proteger sistemas reais.
