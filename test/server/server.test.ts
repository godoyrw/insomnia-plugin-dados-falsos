import assert from 'node:assert/strict';
import { request as httpRequest } from 'node:http';
import { after, before, test } from 'node:test';
import { templateTags } from '../../src/constants/templateTags';
import { createTagTestServer, JSON_OUTPUT_TAGS } from './server';

interface TestResponse {
  statusCode: number;
  body: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function buildValidPayload(): Record<string, unknown> {
  return Object.fromEntries(
    templateTags.map(({ name }) => [name, JSON_OUTPUT_TAGS.has(name) ? { sample: true } : `sample-${name}`])
  );
}

function sendRequest(
  baseUrl: string,
  method: string,
  path: string,
  body?: string,
  contentType: string = 'application/json'
): Promise<TestResponse> {
  return new Promise((resolve, reject) => {
    const request = httpRequest(
      new URL(path, baseUrl),
      {
        method,
        headers: body === undefined ? {} : { 'Content-Type': contentType }
      },
      (response) => {
        const chunks: string[] = [];
        response.setEncoding('utf8');
        response.on('data', (chunk: string) => chunks.push(chunk));
        response.on('end', () => {
          try {
            resolve({
              statusCode: response.statusCode ?? 0,
              body: JSON.parse(chunks.join('')) as unknown
            });
          } catch {
            reject(new Error('O servidor retornou uma resposta que não é JSON válido.'));
          }
        });
      }
    );

    request.on('error', reject);
    if (body !== undefined) {
      request.write(body);
    }
    request.end();
  });
}

const server = createTagTestServer();
let baseUrl = '';

before(async () => {
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  const address = server.address();
  assert.ok(address && typeof address !== 'string');
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });
  });
});

test('POST /test-tags aceita o payload com todas as tags do catálogo', async () => {
  const payload = buildValidPayload();
  const response = await sendRequest(baseUrl, 'POST', '/test-tags', JSON.stringify(payload));

  assert.equal(response.statusCode, 200);
  assert.ok(isRecord(response.body));
  assert.equal(response.body.ok, true);
  assert.equal(response.body.expectedFieldCount, templateTags.length);
  assert.equal(response.body.receivedFieldCount, templateTags.length);
  assert.deepEqual(response.body.missingFields, []);
  assert.deepEqual(response.body.unexpectedFields, []);
  assert.deepEqual(response.body.invalidFields, []);
  assert.deepEqual(response.body.values, payload);
});

test('POST /test-tags lista campos ausentes, extras e inválidos', async () => {
  const payload = buildValidPayload();
  delete payload.nomeCompleto;
  payload.email = ' ';
  payload.cartaoCompleto = '{}';
  payload.consentimentoLgpd = '{}';
  payload.extra = 'não esperado';

  const response = await sendRequest(baseUrl, 'POST', '/test-tags', JSON.stringify(payload));

  assert.equal(response.statusCode, 422);
  assert.ok(isRecord(response.body));
  assert.equal(response.body.ok, false);
  assert.deepEqual(response.body.missingFields, ['nomeCompleto']);
  assert.deepEqual(response.body.unexpectedFields, ['extra']);
  assert.deepEqual(response.body.invalidFields, ['consentimentoLgpd', 'email', 'cartaoCompleto']);
  assert.deepEqual(response.body.values, payload);
});

test('POST /test-tags aceita variações de tags e aponta as inválidas', async () => {
  const payload = { ...buildValidPayload(), cnpj__numerico: '12345678000195', cartaoCompleto__Visa: { sample: true } };
  const accepted = await sendRequest(baseUrl, 'POST', '/test-tags', JSON.stringify(payload));

  assert.equal(accepted.statusCode, 200);
  assert.ok(isRecord(accepted.body));
  assert.equal(accepted.body.variationFieldCount, 2);

  const rejected = await sendRequest(
    baseUrl,
    'POST',
    '/test-tags',
    JSON.stringify({ ...payload, cnpj__numerico: '', cartaoCompleto__Visa: 'texto', inexistente__a: 'x', cpf__: 'x' })
  );

  assert.equal(rejected.statusCode, 422);
  assert.ok(isRecord(rejected.body));
  assert.deepEqual(rejected.body.invalidFields, ['cnpj__numerico', 'cartaoCompleto__Visa']);
  assert.deepEqual(rejected.body.unexpectedFields, ['inexistente__a', 'cpf__']);
});

test('POST /test-tags aceita listas somente nas tags com quantidade', async () => {
  const payload = { ...buildValidPayload(), cpf: ['a', 'b'], cnpj__lista: ['a', 'b'] };
  const response = await sendRequest(baseUrl, 'POST', '/test-tags', JSON.stringify(payload));
  assert.equal(response.statusCode, 200);

  const invalid = { ...buildValidPayload(), cpf: [], uuid: ['a', ''], genero: ['a', 'b'] };
  const invalidResponse = await sendRequest(baseUrl, 'POST', '/test-tags', JSON.stringify(invalid));
  assert.equal(invalidResponse.statusCode, 422);
  assert.ok(isRecord(invalidResponse.body));
  assert.deepEqual([...(invalidResponse.body.invalidFields as string[])].sort(), ['cpf', 'genero', 'uuid']);
});

test('POST /test-tags rejeita JSON malformado', async () => {
  const response = await sendRequest(baseUrl, 'POST', '/test-tags', '{');

  assert.equal(response.statusCode, 400);
});

test('POST /test-tags rejeita Content-Type diferente de JSON', async () => {
  const response = await sendRequest(baseUrl, 'POST', '/test-tags', '{}', 'text/plain');

  assert.equal(response.statusCode, 415);
});

test('POST /test-tags rejeita bodies acima do limite', async () => {
  const oversizedBody = ' '.repeat(64 * 1024 + 1);
  const response = await sendRequest(baseUrl, 'POST', '/test-tags', oversizedBody);

  assert.equal(response.statusCode, 413);
});

test('servidor rejeita métodos e caminhos diferentes do endpoint único', async () => {
  const wrongMethod = await sendRequest(baseUrl, 'GET', '/test-tags');
  const wrongPath = await sendRequest(baseUrl, 'POST', '/other', '{}');

  assert.equal(wrongMethod.statusCode, 405);
  assert.equal(wrongPath.statusCode, 404);
});
