#!/usr/bin/env bash

###############################################################################
# Script Name : publish_release.sh
# Project     : insomnia-plugin-dados-falsos
# Description : Prepara release, valida e envia branch/tag ao remoto.
#               A publicação npm/GitHub é concluída pelo workflow disparado pela tag.
#
# Fluxo:
#   1. Valida tipo de incremento (patch|minor|major).
#   2. Valida dependências (git, node, npm).
#   3. Valida package.json.
#   4. Valida branch (exige production ou main, ou confirmação).
#   5. Verifica repositório limpo e se [Unreleased] do CHANGELOG tem conteúdo.
#   6. Lê versão atual.
#   7. Incrementa versão via npm.
#   8. Atualiza referências de versão nos docs e fecha a versão no CHANGELOG.
#   9. Valida testes e build antes de publicar.
#  10. Verifica conflitos de tag local/remota.
#  11. Faz stage e commit da release.
#  12. Cria (ou recria) tag Git local.
#  13. Publica branch e tag atomicamente no remoto.
#
#   Se algo falhar ou for abortado entre as etapas 7 e 13, o script desfaz o
#   que fez localmente: versão, docs, CHANGELOG, commit e tag.
#
# Uso:
#   ./publish_release.sh                   → incrementa PATCH
#   ./publish_release.sh patch   # 1.2.3 → 1.2.4 (correção de bug)
#   ./publish_release.sh minor   # 1.2.3 → 1.3.0 (nova funcionalidade)
#   ./publish_release.sh major   # 1.2.3 → 2.0.0 (mudança que quebra compatibilidade)
#   ./publish_release.sh patch --force-tag → recria tag existente
#
# Autor  : Roberto Wanderley Godoy
# Licença: MIT
###############################################################################

set -Eeuo pipefail

###############################################################################
# PARÂMETROS
###############################################################################

FORCE=false
BUMP="${1:-patch}"
[[ "${2:-}" == "--force-tag" ]] && FORCE=true

###############################################################################
# TRATAMENTO GLOBAL DE ERROS
###############################################################################

trap 'echo "❌ Error on line $LINENO"; exit 1' ERR

###############################################################################
# DESFAZER A RELEASE LOCAL EM CASO DE FALHA
#
# A partir da ETAPA 7 o script altera arquivos e cria commit e tag.
# Se algo falhar, ou a release for abortada, antes do push, tudo volta ao
# estado anterior. O push é atômico: se falhar, o remoto não recebeu nada.
# Depois dele, nada é desfeito, porque o remoto já tem a branch e a tag.
###############################################################################

ROLLBACK_ARMED=false
START_HEAD=""
TAG=""
TAG_CREATED=false
OLD_TAG_REF=""
TOUCHED_FILES=()

rollback() {
    set +e
    trap - ERR

    echo
    echo "↩️  Desfazendo as alterações locais da release..."

    # Tag: restaura a anterior, se o script a apagou, ou remove a criada.
    if [[ -n "$OLD_TAG_REF" ]]; then
        git update-ref "refs/tags/$TAG" "$OLD_TAG_REF"
        echo "   Tag $TAG restaurada como estava."
    elif $TAG_CREATED; then
        git tag -d "$TAG" >/dev/null
        echo "   Tag $TAG removida."
    fi

    # Commit e arquivos: volta o HEAD e restaura só os arquivos que o script mexe.
    if [[ "$(git rev-parse HEAD)" != "$START_HEAD" ]]; then
        git reset --quiet "$START_HEAD"
        echo "   Commit da release desfeito."
    fi
    git checkout --quiet "$START_HEAD" -- "${TOUCHED_FILES[@]}"
    echo "   Arquivos restaurados: ${TOUCHED_FILES[*]}"

    echo
    echo "   Repositório local de volta ao estado anterior à release."
    echo
}

on_exit() {
    local status=$?
    if [[ $status -ne 0 ]] && $ROLLBACK_ARMED; then
        rollback
    fi
    exit "$status"
}

trap on_exit EXIT
trap 'exit 130' INT TERM

###############################################################################
# ETAPA 1 — Validação do Tipo de Incremento
###############################################################################

case "$BUMP" in
    patch | minor | major) ;;
    *)
        echo
        echo "❌ Tipo inválido: '$BUMP'"
        echo
        echo "   Uso: $0 [patch|minor|major] [--force-tag]"
        echo
        exit 1
        ;;
esac

###############################################################################
# ETAPA 2 — Validação das Dependências
###############################################################################

for c in git node npm; do
    command -v "$c" >/dev/null || {
        echo
        echo "❌ Dependência não encontrada: $c"
        echo
        exit 1
    }
done

###############################################################################
# ETAPA 3 — Validação do Projeto
###############################################################################

[[ -f package.json ]] || {
    echo
    echo "❌ package.json não encontrado."
    echo
    exit 1
}

###############################################################################
# ETAPA 4 — Validação da Branch
#
# Releases devem partir de production ou main.
# Outras branches exigem confirmação explícita.
###############################################################################

if ! CURRENT_BRANCH=$(git symbolic-ref --quiet --short HEAD); then
    echo
    echo "❌ HEAD destacado. Faça checkout de uma branch antes de publicar."
    echo
    exit 1
fi

if [[ "$CURRENT_BRANCH" != "production" && "$CURRENT_BRANCH" != "main" ]]; then
    echo
    echo "⚠️  Branch atual: $CURRENT_BRANCH"
    echo
    echo "   Releases devem partir de 'production' ou 'main'."
    echo
    read -rp "   Continuar mesmo assim? [y/N] " BRANCH_ANSWER
    echo
    if [[ ! "$BRANCH_ANSWER" =~ ^[Yy] ]]; then
        echo "Release aborted."
        exit 1
    fi
fi

###############################################################################
# ETAPA 5 — Verificação do Repositório Limpo
###############################################################################

if [[ -n "$(git status --porcelain --untracked-files=normal)" ]]; then
    echo
    echo "⚠️  Existem alterações não commitadas."
    echo
    echo "   Faça commit ou stash antes de criar uma release."
    echo
    exit 1
fi

# As mudanças da versão ficam em [Unreleased] e viram as notas da release.
if ! awk '/^## \[/ { inside = ($0 ~ /^## \[Unreleased\]/); next } inside && /^- / { found = 1 } END { exit !found }' CHANGELOG.md; then
    echo
    echo "❌ A seção [Unreleased] do CHANGELOG.md não existe ou está vazia."
    echo
    echo "   Descreva as mudanças desta versão antes de criar a release."
    echo
    exit 1
fi

###############################################################################
# ETAPA 6 — Leitura da Versão Atual
###############################################################################

OLD=$(node -p "require('./package.json').version")

# Arquivos de documentação com referências de versão (ETAPA 8).
FILES=(
    README.md
    docs/DEVELOPMENT.md
    CONTRIBUTING.md
    docs/TESTING.md
    docs/INSTALL.md
    SECURITY.md
    AGENTS.md
    src/main.ts
)

# A partir daqui o script altera o repositório: arma o rollback.
# Só entram na restauração os arquivos versionados que o script pode alterar.
START_HEAD=$(git rev-parse HEAD)
for f in "${FILES[@]}" package.json package-lock.json CHANGELOG.md; do
    git cat-file -e "$START_HEAD:$f" 2>/dev/null && TOUCHED_FILES+=("$f")
done
ROLLBACK_ARMED=true

###############################################################################
# ETAPA 7 — Incremento da Versão
#
# npm version atualiza package.json e package-lock.json.
# --no-git-tag-version evita commit/tag automáticos do npm.
###############################################################################

npm version "$BUMP" --no-git-tag-version >/dev/null

NEW=$(node -p "require('./package.json').version")

node -e "
const fs=require('fs');
const pkg=require('./package.json');
pkg.insomnia.version='${NEW}';
fs.writeFileSync('package.json', JSON.stringify(pkg,null,2)+'\n');
"

TAG="v$NEW"

###############################################################################
# ETAPA 8 — Atualização dos Documentos
#
# Substitui as referências de versão nos arquivos listados.
# package.json é tratado separadamente (npm version já o atualizou).
###############################################################################

OLD_ESC="${OLD//./\\.}"
SEMVER='[0-9]\+\.[0-9]\+\.[0-9]\+'

for f in "${FILES[@]}"; do
    [[ -f "$f" ]] || continue

    if sed --version >/dev/null 2>&1; then
        # GNU sed (Linux)
        sed -i \
            -e "s/v${OLD_ESC}/v${NEW}/g" \
            -e "s/version: ${SEMVER}/version: ${NEW}/g" \
            -e "s/@version ${SEMVER}/@version ${NEW}/g" \
            "$f"
    else
        # BSD sed (macOS)
        sed -i '' \
            -e "s/v${OLD_ESC}/v${NEW}/g" \
            -e "s/version: ${SEMVER}/version: ${NEW}/g" \
            -e "s/@version ${SEMVER}/@version ${NEW}/g" \
            "$f"
    fi

done

# CHANGELOG: move o conteúdo de [Unreleased] para a nova versão, com a data de hoje,
# e deixa [Unreleased] vazia. As versões anteriores não são alteradas.
node -e "
const fs=require('fs');
const text=fs.readFileSync('CHANGELOG.md','utf8');
const today='$(date +%F)';
fs.writeFileSync('CHANGELOG.md', text.replace(/^## \[Unreleased\].*\$/m, '## [Unreleased]\n\n## [${NEW}] - '+today));
"

###############################################################################
# ETAPA 9 — Validação: Testes e Build
###############################################################################

echo
echo "🧪 Executando testes..."
echo
npm test

echo
echo "🔨 Executando build..."
echo
npm run build

###############################################################################
# ETAPA 10 — Verificação de Conflito da Tag
###############################################################################

LOCAL_TAG_EXISTS=false
if git show-ref --verify --quiet "refs/tags/$TAG"; then
    LOCAL_TAG_EXISTS=true
fi

REMOTE_TAG_REF=$(git ls-remote --tags origin "refs/tags/$TAG")
REMOTE_TAG_EXISTS=false
if [[ -n "$REMOTE_TAG_REF" ]]; then
    REMOTE_TAG_EXISTS=true
fi

REPLACE_TAG=false
if $LOCAL_TAG_EXISTS || $REMOTE_TAG_EXISTS; then
    if $FORCE; then
        REPLACE_TAG=true
    else
        read -rp "Tag $TAG já existe localmente ou no remoto. Recriar? [y/N] " ANSWER
        if [[ ! "$ANSWER" =~ ^[Yy] ]]; then
            echo
            echo "Release aborted."
            echo
            exit 1
        fi
        REPLACE_TAG=true
    fi
fi

###############################################################################
# ETAPA 11 — Stage e Commit da Release
###############################################################################

for f in "${FILES[@]}"; do
    [[ -f "$f" ]] && git add "$f"
done

git add package.json CHANGELOG.md
[[ -f package-lock.json ]] && git add package-lock.json

if git diff --cached --quiet; then
    echo
    echo "ℹ️  Nenhuma alteração para commitar."
    echo
else
    git commit -m "chore(release): $TAG"
fi

###############################################################################
# ETAPA 12 — Criação (ou Recriação) da Tag Local
###############################################################################

if $LOCAL_TAG_EXISTS; then
    # Guarda a tag antiga para o rollback poder restaurá-la.
    OLD_TAG_REF=$(git rev-parse "refs/tags/$TAG")
    git tag -d "$TAG"
fi

git tag "$TAG"
TAG_CREATED=true

###############################################################################
# ETAPA 13 — Publicação Atômica
###############################################################################

echo

echo "🚀 Publicando branch $CURRENT_BRANCH e tag $TAG..."
if $REPLACE_TAG; then
    git push --atomic origin \
        "refs/heads/$CURRENT_BRANCH:refs/heads/$CURRENT_BRANCH" \
        "+refs/tags/$TAG:refs/tags/$TAG"
else
    git push --atomic origin \
        "refs/heads/$CURRENT_BRANCH:refs/heads/$CURRENT_BRANCH" \
        "refs/tags/$TAG:refs/tags/$TAG"
fi

# O remoto já recebeu branch e tag: a partir daqui não se desfaz nada.
ROLLBACK_ARMED=false

###############################################################################
# RESUMO FINAL
###############################################################################

echo
echo "════════════════════════════════════════════════════════════"
echo "           TAG ENVIADA COM SUCESSO"
echo "════════════════════════════════════════════════════════════"
echo "✅ Branch e tag enviadas; workflow de release acionado."
echo "   Confirme a conclusão no GitHub Actions antes de considerar a release publicada."
echo
echo " ->  📦 Versão anterior : $OLD"
echo " ->  📦 Nova versão     : $NEW"
echo " ->  🏷️  Tag Git        : $TAG"
echo " ->  🌿 Branch          : $CURRENT_BRANCH"
echo