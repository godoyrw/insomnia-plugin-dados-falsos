/**
 * Testes de compatibilidade com o sandbox de plugins do Insomnia.
 *
 * Carrega o plugin em um contexto isolado cujo `crypto` oferece somente o que o
 * sandbox do Insomnia 13.5.0 expõe: sem `randomInt` e com `randomBytes` devolvendo
 * um objeto que só tem `length` e `toString`. É uma simulação dessas restrições,
 * não o motor usado pelo aplicativo.
 *
 * @module test/sandbox
 */

import { strict as assert } from 'node:assert';
import { createHash, createHmac, randomBytes, randomUUID } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';
import { ModuleKind, ScriptTarget, transpileModule } from 'typescript';
import type { TemplateTag } from '../src/types';
import { validarCodigoBarrasBoleto, validarLinhaDigitavelBoleto } from '../src/generators/boleto';

const sandboxCrypto = Object.freeze({
  createHash,
  createHmac,
  randomUUID,
  randomBytes: (size: number) => {
    const bytes = randomBytes(size);
    return { length: bytes.length, toString: (encoding?: BufferEncoding) => bytes.toString(encoding ?? 'hex') };
  }
});

/** Carrega o plugin, permitindo apenas módulos locais e o `crypto` restrito. */
function loadPluginInSandbox(): TemplateTag[] {
  const context = createContext({
    Buffer: { from: (value: string) => ({ toString: (encoding: BufferEncoding) => Buffer.from(value).toString(encoding) }) }
  });
  const cache = new Map<string, { exports: Record<string, unknown> }>();

  function load(file: string): Record<string, unknown> {
    const cached = cache.get(file);
    if (cached) return cached.exports;

    const module = { exports: {} as Record<string, unknown> };
    cache.set(file, module);
    const { outputText } = transpileModule(readFileSync(file, 'utf8'), {
      compilerOptions: { module: ModuleKind.CommonJS, target: ScriptTarget.ES2020 }
    });
    const localRequire = (id: string): unknown => {
      if (id === 'crypto' || id === 'node:crypto') return sandboxCrypto;
      const local = resolve(dirname(file), `${id}.ts`);
      if (!id.startsWith('.') || !existsSync(local)) throw new Error(`Módulo indisponível no sandbox: ${id}`);
      return load(local);
    };
    const wrapper = runInContext(`(function (module, exports, require) {${outputText}\n})`, context, { filename: file });
    wrapper(module, module.exports, localRequire);
    return module.exports;
  }

  return load(resolve(__dirname, '../src/main.ts')).templateTags as TemplateTag[];
}

const tags = loadPluginInSandbox();

function findTag(name: string): TemplateTag {
  const tag = tags.find((item) => item.name === name);
  assert.ok(tag, `Tag ${name} ausente`);
  return tag;
}

test('todas as tags geram valores com o crypto restrito do sandbox', async () => {
  assert.ok(tags.length > 0);
  for (const tag of tags) {
    const value = String(await tag.run({}, ...tag.args.map((arg) => arg.defaultValue)));
    assert.ok(value.length > 0, `${tag.name} retornou vazio`);
    assert.doesNotMatch(value, /NaN|undefined/, `${tag.name} retornou "${value}"`);
  }
});

test('boletos são válidos com o crypto restrito do sandbox', async () => {
  const boleto = JSON.parse(String(await findTag('boletoCompleto').run({})));
  assert.ok(validarCodigoBarrasBoleto(boleto.codigoBarras), boleto.codigoBarras);
  assert.ok(validarLinhaDigitavelBoleto(boleto.linhaDigitavel), boleto.linhaDigitavel);
});

test('listas do Environment funcionam no sandbox', async () => {
  assert.equal(await findTag('cpf').run({ context: { CPF_LIST: '52998224725' } }), '52998224725');
});
