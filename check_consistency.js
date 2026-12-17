const fs = require('node:fs');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const main = fs.readFileSync('src/main.ts', 'utf8');
const tags = fs.readFileSync('src/constants/templateTags.ts', 'utf8');
const tests = fs.readFileSync('test/generators.test.ts', 'utf8');
const readme = fs.readFileSync('README.md', 'utf8');

const tagCount = (tags.match(/\n\s+\{\s*\n\s+name:/g) || []).length;
const testCount = (tests.match(/^\s*test\(/gm) || []).length;
const expectedVersion = pkg.version;
const iconPath = pkg.insomnia?.images?.icon?.replace(/^\.\//, '');
const tagNames = [...tags.matchAll(/^\s+name:\s+'([^']+)'/gm)].map(match => match[1]);
const duplicateTags = tagNames.filter((name, index) => tagNames.indexOf(name) !== index);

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

if (duplicateTags.length > 0) {
  failures.push(`templateTags.ts contém nomes duplicados: ${[...new Set(duplicateTags)].join(', ')}`);
}

if (testCount !== 196) {
  failures.push(`generators.test.ts contém ${testCount} testes; esperado 196`);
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

if (failures.length > 0) {
  console.error('Falha de consistência:');
  failures.forEach(failure => console.error(`- ${failure}`));
  process.exit(1);
}

console.log(`Consistência ok: versão ${expectedVersion}, ${tagCount} tags, ${testCount} testes`);
