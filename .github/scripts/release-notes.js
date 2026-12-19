/**
 * Confere se a tag corresponde à versão do package.json e imprime as notas da
 * versão, extraídas da seção `## [X.Y.Z]` do CHANGELOG.md.
 *
 * Uso: node .github/scripts/release-notes.js v3.4.0
 */
const fs = require('node:fs');

function fail(message) {
  console.error(`Falha na release: ${message}`);
  process.exit(1);
}

const tag = process.argv[2];
const { version } = JSON.parse(fs.readFileSync('package.json', 'utf8'));

if (tag !== `v${version}`) {
  fail(`a tag ${tag ?? '(não informada)'} não corresponde à versão ${version} do package.json`);
}

const lines = fs.readFileSync('CHANGELOG.md', 'utf8').split(/\r?\n/);
const start = lines.findIndex(line => line.startsWith(`## [${version}]`));
if (start === -1) {
  fail(`CHANGELOG.md não tem a seção [${version}]`);
}

const nextSection = lines.findIndex((line, index) => index > start && line.startsWith('## ['));
const notes = lines.slice(start + 1, nextSection === -1 ? undefined : nextSection).join('\n').trim();
if (!notes) {
  fail(`a seção [${version}] do CHANGELOG.md está vazia`);
}

console.log(notes);
