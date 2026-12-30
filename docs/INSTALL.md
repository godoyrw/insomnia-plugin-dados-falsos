# Instalação — Dados Falsos

## Instalação via NPM no Insomnia (Recomendado)

No Insomnia: **Preferences → Plugins → Install Plugin** e digite:

```
insomnia-plugin-dados-falsos
```

O Insomnia baixa e instala automaticamente. Reinicie o Insomnia e confirme em **Preferences → Plugins**.

---

## Instalação Local (Desenvolvimento)

### Pré-requisitos

- Node.js 18+
- npm 10+
- Insomnia 2021.7.0+

### Passo a passo

**1. Clone o repositório**

```bash
git clone https://github.com/godoyrw/insomnia-plugin-dados-falsos.git
cd insomnia-plugin-dados-falsos
```

**2. Instale as dependências e compile**

```bash
npm ci
npm run typecheck
npm run build
```

**3. Localize a pasta de plugins do Insomnia**

| Sistema | Caminho |
|---|---|
| Linux | `$XDG_CONFIG_HOME/Insomnia/plugins/` ou `~/.config/Insomnia/plugins/` |
| macOS | `~/Library/Application Support/Insomnia/plugins/` |
| Windows | `%APPDATA%\Insomnia\plugins\` |

**4. Copie os arquivos do pacote e o código compilado**

```bash
# Linux
PLUGIN_DIR="${XDG_CONFIG_HOME:-$HOME/.config}/Insomnia/plugins/insomnia-plugin-dados-falsos"
mkdir -p "$PLUGIN_DIR"
cp -r package.json assets dist "$PLUGIN_DIR/"

# macOS
PLUGIN_DIR="$HOME/Library/Application Support/Insomnia/plugins/insomnia-plugin-dados-falsos"
mkdir -p "$PLUGIN_DIR"
cp -r package.json assets dist "$PLUGIN_DIR/"

# Windows (PowerShell)
New-Item -ItemType Directory -Force -Path "$env:APPDATA\Insomnia\plugins\insomnia-plugin-dados-falsos"
Copy-Item -Path "package.json", "assets", "dist" -Destination "$env:APPDATA\Insomnia\plugins\insomnia-plugin-dados-falsos\" -Recurse -Force
```

**5. Reinicie o Insomnia** e confirme em **Preferences → Plugins**.

---

## Usando o Plugin

Em qualquer campo de requisição use a sintaxe de template tag:

```
{% cpf %}
{% cnpj %}
{% nomeCompleto %}
{% email %}
{% uuid %}
```

Veja no [README.md](../README.md#template-tags) a lista completa de 128 tags e como usar argumentos e listas.

---

## Estrutura após o build

```
dist/insomnia-plugin-dados-falsos/
├── src/
│   ├── main.js
│   ├── types.js
│   ├── utils.js
│   ├── constants/
│   │   ├── names.js
│   │   ├── locations.js
│   │   ├── business.js
│   │   ├── enums.js
│   │   ├── countries.js
│   │   ├── http.js
│   │   ├── banking.js
│   │   └── templateTags.js
│   └── generators/
│       ├── identity.js
│       ├── numeroProcesso.js
│       ├── cpf.js
│       ├── cnpj.js
│       ├── cnh.js
│       ├── rg.js
│       ├── passaporte.js
│       ├── ctps.js
│       ├── cin.js
│       ├── pis.js
│       ├── cns.js
│       ├── vehicle.js
│       ├── contact.js
│       ├── address.js
│       ├── company.js
│       ├── consentimentoLgpd.js
│       ├── financial.js
│       ├── datetime.js
│       ├── identifiers.js
│       ├── content.js
│       ├── ecommerce.js
│       ├── geo.js
│       ├── countries.js
│       ├── http.js
│       ├── bloodType.js
│       ├── healthPlan.js
│       ├── allergy.js
│       ├── medicalRecordNumber.js
│       ├── professionalRegistration.js
│       ├── tituloEleitor.js
│       ├── education.js
│       ├── bancario.js
│       ├── boleto.js
│       └── creditCard.js
└── test/
    ├── generators.test.js
    ├── sandbox.test.js
    ├── stress.test.js
    └── terminal.js
```

O build gera os arquivos JavaScript e as declarações TypeScript correspondentes. O `package.json` fica na raiz do pacote do plugin, não dentro de `dist/`.

---

## Desinstalação

```bash
# Linux
rm -rf "${XDG_CONFIG_HOME:-$HOME/.config}/Insomnia/plugins/insomnia-plugin-dados-falsos"

# macOS
rm -rf "$HOME/Library/Application Support/Insomnia/plugins/insomnia-plugin-dados-falsos"

# Windows (PowerShell)
Remove-Item -Path "$env:APPDATA\Insomnia\plugins\insomnia-plugin-dados-falsos" -Recurse
```

Reinicie o Insomnia.

---

## Troubleshooting

**Plugin não aparece em Preferences → Plugins**
- Verifique se o build foi executado: `npm run build`
- Verifique se `dist/insomnia-plugin-dados-falsos/src/main.js` existe
- Reinicie o Insomnia completamente

**Erro ao usar template tags**
- Recompile: `npm run build`
- Verifique a sintaxe: `{% nomeTag %}` ou, com argumentos, `{% nomeTag 'valor' %}`

**"Module not found"**
- Execute `npm run build` e verifique se todos os arquivos em `dist/` estão presentes

---

Veja também: [README.md](../README.md) · [DEVELOPMENT.md](DEVELOPMENT.md) · [CONTRIBUTING.md](../CONTRIBUTING.md)
