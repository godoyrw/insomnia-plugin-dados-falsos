/**
 * Gera o pacote npm em uma pasta temporária e confere o que seria publicado:
 * arquivos obrigatórios, ausência de testes e carregamento das template tags.
 *
 * Requer `npm run build` antes da execução.
 */
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const source = fs.readFileSync('src/constants/templateTags.ts', 'utf8');
const expectedTags = [...source.matchAll(/^    name: '([^']+)'/gm)].map(match => match[1]);
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'dados-falsos-'));
const failures = [];

try {
  const output = execFileSync(
    'npm',
    ['pack', '--json', '--ignore-scripts', '--pack-destination', temp],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }
  );
  const [{ filename, files, size }] = JSON.parse(output);
  const paths = files.map(file => file.path);

  const required = [
    'package.json', 'README.md', 'CHANGELOG.md', 'LICENSE',
    pkg.main, path.posix.normalize(pkg.insomnia.images.icon)
  ];
  for (const file of required) {
    if (!paths.includes(file)) failures.push(`arquivo ausente: ${file}`);
  }
  for (const file of paths) {
    if (/(^|\/)test\/|\.test\.|\.tsbuildinfo$/.test(file)) failures.push(`arquivo indevido: ${file}`);
  }

  execFileSync('tar', ['-xzf', path.join(temp, filename), '-C', temp]);
  const { templateTags } = require(path.join(temp, 'package', pkg.main));
  const packagedTags = new Set((templateTags ?? []).map(tag => tag.name));
  const missing = expectedTags.filter(name => !packagedTags.has(name));
  if (expectedTags.length === 0 || packagedTags.size !== expectedTags.length || missing.length > 0) {
    failures.push(`pacote com ${packagedTags.size} tags; esperado ${expectedTags.length}. Ausentes: [${missing.join(', ')}]`);
  }

  if (failures.length === 0) {
    console.log(`Pacote ok: ${pkg.name}@${pkg.version}, ${packagedTags.size} tags, ${paths.length} arquivos, ${(size / 1024).toFixed(0)} kB`);
  }
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}

if (failures.length > 0) {
  console.error('Falha no pacote:');
  failures.forEach(failure => console.error(`- ${failure}`));
  process.exit(1);
}
