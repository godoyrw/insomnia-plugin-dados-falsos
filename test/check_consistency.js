const fs = require('node:fs');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const main = fs.readFileSync('src/main.ts', 'utf8');
const tags = fs.readFileSync('src/constants/templateTags.ts', 'utf8');
const tests = fs.readFileSync('test/generators.test.ts', 'utf8');
const readme = fs.readFileSync('README.md', 'utf8');
const changelog = fs.readFileSync('CHANGELOG.md', 'utf8');

const tagCount = (tags.match(/\n\s+\{\s*\n\s+name:/g) || []).length;
const testCount = (tests.match(/^\s*test\(/gm) || []).length;
const expectedVersion = pkg.version;
const iconPath = pkg.insomnia?.images?.icon?.replace(/^\.\//, '');
const tagNames = [...tags.matchAll(/^\s+name:\s+'([^']+)'/gm)].map(match => match[1]);
const duplicateTags = tagNames.filter((name, index) => tagNames.indexOf(name) !== index);
const readmeTagNames = [...readme.matchAll(/^\|\s*`?\{% ?([A-Za-z][A-Za-z0-9_]*)/gm)].map(match => match[1]);
const readmeTagSet = new Set(readmeTagNames);
const tagNameSet = new Set(tagNames);
const missingReadmeTags = tagNames.filter(name => !readmeTagSet.has(name));
const unknownReadmeTags = [...readmeTagSet].filter(name => !tagNameSet.has(name));
const imageAssets = fs.readdirSync('assets/images', { withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => entry.name)
  .sort();

const failures = [];

if (pkg.insomnia.version !== expectedVersion) {
  failures.push(`package.json (${expectedVersion}) != insomnia.version (${pkg.insomnia.version})`);
}

if (!changelog.includes(`\n## [${expectedVersion}]`)) {
  failures.push(`CHANGELOG.md não tem a seção [${expectedVersion}]`);
}

if (!main.includes(`@version ${expectedVersion}`)) {
  failures.push(`src/main.ts não declara a versão ${expectedVersion}`);
}

if (!iconPath || !fs.existsSync(iconPath)) {
  failures.push(`Ícone do Insomnia não encontrado: ${pkg.insomnia?.images?.icon ?? '(não configurado)'}`);
}

if (tagCount === 0 || tagCount !== tagNames.length) {
  failures.push(`templateTags.ts: ${tagCount} objetos de tag, mas ${tagNames.length} nomes encontrados`);
}

if (!tags.includes(`Contém todas as ${tagCount} tags organizadas por categoria`)) {
  failures.push(`templateTags.ts não documenta a contagem atual de ${tagCount} tags`);
}

if (duplicateTags.length > 0) {
  failures.push(`templateTags.ts contém nomes duplicados: ${[...new Set(duplicateTags)].join(', ')}`);
}

if (missingReadmeTags.length > 0) {
  failures.push(`README.md não declara estas tags: ${missingReadmeTags.join(', ')}`);
}

if (unknownReadmeTags.length > 0) {
  failures.push(`README.md declara tags ausentes do catálogo: ${unknownReadmeTags.join(', ')}`);
}

for (const [label, content] of [
  ['README.md', readme],
  ['DEVELOPMENT.md', fs.readFileSync('DEVELOPMENT.md', 'utf8')],
  ['AGENTS.md', fs.readFileSync('AGENTS.md', 'utf8')]
]) {
  const tree = content.match(/^├── assets\/\n│   └── images\/\n((?:│       [├└]── [^\n]+\n)+)/m);
  const documentedAssets = tree
    ? [...tree[1].matchAll(/[├└]── ([^\n]+)/g)].map(match => match[1]).sort()
    : [];
  const missingAssets = imageAssets.filter(name => !documentedAssets.includes(name));
  const unknownAssets = documentedAssets.filter(name => !imageAssets.includes(name));

  if (!tree || missingAssets.length > 0 || unknownAssets.length > 0) {
    failures.push(
      `${label} assets/images inconsistente: faltando [${missingAssets.join(', ')}], ` +
      `inexistentes [${unknownAssets.join(', ')}]`
    );
  }
}

if (testCount === 0) {
  failures.push('generators.test.ts não contém testes');
}

// Toda menção a contagens nos documentos deve coincidir com o código.
const tagMentions = [
  /(\d+) (?:template )?tags\b/gi,
  /Template Tags \| (\d+)/g,
  /Template%20Tags-(\d+)/g
];
const testMentions = [
  /(\d+) testes d[eo]s? geradores/g,
  /Suite de (\d+) testes/g,
  /Cobertura atual\*\*: (\d+) testes/g,
  /Testes \| (\d+) de geradores/g,
  /Total\s+(\d+) testes/g,
  /Passou\s+(\d+)/g,
  /Tests-(\d+)%20Passing/g
];

function checkMentions(label, content, patterns, expected, unit) {
  const found = patterns.flatMap(pattern => [...content.matchAll(pattern)].map(match => Number(match[1])));
  const outdated = [...new Set(found.filter(count => count !== expected))];
  if (found.length === 0) {
    failures.push(`${label} não menciona a contagem atual de ${expected} ${unit}`);
  }
  if (outdated.length > 0) {
    failures.push(`${label} menciona ${outdated.join(', ')} ${unit}; o código contém ${expected}`);
  }
}

const docs = Object.fromEntries(
  ['README.md', 'TESTING.md', 'DEVELOPMENT.md', 'AGENTS.md', 'INSTALL.md']
    .map(label => [label, fs.readFileSync(label, 'utf8')])
);

checkMentions('src/main.ts', main, tagMentions, tagCount, 'tags');
for (const [label, content] of Object.entries(docs)) {
  checkMentions(label, content, tagMentions, tagCount, 'tags');
  if (label !== 'INSTALL.md') {
    checkMentions(label, content, testMentions, testCount, 'testes');
  }
}

const generatorFiles = fs.readdirSync('src/generators').filter(name => name.endsWith('.ts'));
for (const label of ['README.md', 'DEVELOPMENT.md', 'AGENTS.md']) {
  const missing = generatorFiles.filter(name => !docs[label].includes(`── ${name} `));
  if (missing.length > 0) {
    failures.push(`${label} não lista estes geradores: ${missing.join(', ')}`);
  }
}

// Sem aspas, o Nunjucks trata o argumento como variável: a opção é ignorada ou a tag falha.
const body = fs.readFileSync('test/server/body.txt', 'utf8');
for (const [label, content] of Object.entries({
  ...docs,
  'CONTRIBUTING.md': fs.readFileSync('CONTRIBUTING.md', 'utf8'),
  'test/server/body.txt': body
})) {
  const unquoted = [...content.matchAll(/\{% ?([A-Za-z]\w*) +([^%\n]+?) *%\}/g)]
    .filter(([, name, args]) => tagNameSet.has(name) && !/^'[^']*'(?:, *'[^']*')*$/.test(args))
    .map(([tag]) => tag);
  if (unquoted.length > 0) {
    failures.push(`${label} tem argumentos sem aspas: ${unquoted.join(', ')}`);
  }
}

const bodyFields = new Set([...body.matchAll(/^ {2}"([^"]+)":/gm)].map(match => match[1]));
const missingBodyTags = tagNames.filter(name => !bodyFields.has(name));
if (missingBodyTags.length > 0) {
  failures.push(`test/server/body.txt não tem estas tags: ${missingBodyTags.join(', ')}`);
}

// No TESTING.md, os itens devem somar o total da categoria, e as categorias, o total da suíte.
const categories = [...docs['TESTING.md'].matchAll(/^\*\*(.+) \((\d+) testes?\)\*\*\n((?:- .*\n)+)/gm)];
const categoryTotal = categories.reduce((sum, [, , count]) => sum + Number(count), 0);
if (categoryTotal !== testCount) {
  failures.push(`TESTING.md: as categorias somam ${categoryTotal} testes; o código contém ${testCount}`);
}
for (const [, name, count, items] of categories) {
  const total = [...items.matchAll(/\((\d+)\)/g)].reduce((sum, match) => sum + Number(match[1]), 0);
  if (total !== Number(count)) {
    failures.push(`TESTING.md: "${name}" declara ${count} testes, mas os itens somam ${total}`);
  }
}

if (failures.length > 0) {
  console.error('Falha de consistência:');
  failures.forEach(failure => console.error(`- ${failure}`));
  process.exit(1);
}

console.log(`Consistência ok: versão ${expectedVersion}, ${tagCount} tags, ${testCount} testes`);
