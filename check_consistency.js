const fs = require('node:fs');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const main = fs.readFileSync('src/main.ts', 'utf8');
const tags = fs.readFileSync('src/constants/templateTags.ts', 'utf8');
const tests = fs.readFileSync('test/generators.test.ts', 'utf8');
const readme = fs.readFileSync('README.md', 'utf8');
const install = fs.readFileSync('INSTALL.md', 'utf8');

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

if (!main.includes(`@version ${expectedVersion}`)) {
  failures.push(`src/main.ts não declara a versão ${expectedVersion}`);
}

if (!iconPath || !fs.existsSync(iconPath)) {
  failures.push(`Ícone do Insomnia não encontrado: ${pkg.insomnia?.images?.icon ?? '(não configurado)'}`);
}

if (tagCount !== 111) {
  failures.push(`templateTags.ts contém ${tagCount} tags; esperado 111`);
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

if (testCount !== 202) {
  failures.push(`generators.test.ts contém ${testCount} testes; esperado 202`);
}

for (const [label, content] of [
  ['README.md', readme],
  ['TESTING.md', fs.readFileSync('TESTING.md', 'utf8')],
  ['DEVELOPMENT.md', fs.readFileSync('DEVELOPMENT.md', 'utf8')],
  ['AGENTS.md', fs.readFileSync('AGENTS.md', 'utf8')]
]) {
  if (!content.includes(String(tagCount))) {
    failures.push(`${label} não menciona a contagem atual de ${tagCount} tags`);
  }
  if (!content.includes(String(testCount))) {
    failures.push(`${label} não menciona a contagem atual de ${testCount} testes`);
  }
}

if (!install.includes(String(tagCount))) {
  failures.push(`INSTALL.md não menciona a contagem atual de ${tagCount} tags`);
}

if (failures.length > 0) {
  console.error('Falha de consistência:');
  failures.forEach(failure => console.error(`- ${failure}`));
  process.exit(1);
}

console.log(`Consistência ok: versão ${expectedVersion}, ${tagCount} tags, ${testCount} testes`);
