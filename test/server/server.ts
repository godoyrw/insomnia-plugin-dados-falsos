import { createServer as createHttpServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import { templateTags } from '../../src/constants/templateTags';

const ENDPOINT_PATH = '/test-tags';
const MAX_BODY_BYTES = 64 * 1024;
const TAG_NAMES = templateTags.map((tag) => tag.name);
/** Separa a tag da variação em campos opcionais, como `cnpj__numerico`. */
const VARIATION_SEPARATOR = '__';
export const JSON_OUTPUT_TAGS: ReadonlySet<string> = new Set([
  'registroAcademico',
  'paisCompleto',
  'boletoCompleto',
  'enderecoCompleto',
  'cartaoCompleto',
  'consentimentoLgpd'
]);

/** Tags com o argumento Quantidade, que podem enviar um array de textos. */
const LIST_TAGS: ReadonlySet<string> = new Set(
  templateTags
    .filter((tag) => tag.args.some((arg) => arg.displayName.startsWith('Quantidade')))
    .map((tag) => tag.name)
);

interface ValidationReport {
  ok: boolean;
  expectedFieldCount: number;
  receivedFieldCount: number;
  variationFieldCount: number;
  missingFields: string[];
  unexpectedFields: string[];
  invalidFields: string[];
}

class RequestBodyError extends Error {
  constructor(
    public readonly statusCode: 400 | 413,
    message: string
  ) {
    super(message);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readJsonBody(request: IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let bodySize = 0;
    let bodyTooLarge = false;

    request.on('data', (chunk: Buffer) => {
      bodySize += chunk.byteLength;

      if (bodySize > MAX_BODY_BYTES) {
        bodyTooLarge = true;
        chunks.length = 0;
        return;
      }

      if (!bodyTooLarge) {
        chunks.push(chunk);
      }
    });

    request.on('end', () => {
      if (bodyTooLarge) {
        reject(new RequestBodyError(413, `O body excede o limite de ${MAX_BODY_BYTES} bytes.`));
        return;
      }

      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown);
      } catch {
        reject(new RequestBodyError(400, 'O body precisa conter JSON válido.'));
      }
    });

    request.on('error', reject);
  });
}

function isValidValue(tagName: string, value: unknown): boolean {
  if (JSON_OUTPUT_TAGS.has(tagName)) {
    return isRecord(value) && Object.keys(value).length > 0;
  }

  if (Array.isArray(value)) {
    return LIST_TAGS.has(tagName)
      && value.length > 0
      && value.every((item) => typeof item === 'string' && item.trim().length > 0);
  }

  return (typeof value === 'string' && value.trim().length > 0)
    || (typeof value === 'number' && Number.isFinite(value))
    || typeof value === 'boolean';
}

/** Retorna a tag de um campo de variação, ou undefined se não for uma variação válida. */
function getVariationTag(field: string, tagNames: ReadonlySet<string>): string | undefined {
  const separatorIndex = field.indexOf(VARIATION_SEPARATOR);
  if (separatorIndex < 1 || separatorIndex + VARIATION_SEPARATOR.length === field.length) {
    return undefined;
  }

  const tagName = field.slice(0, separatorIndex);
  return tagNames.has(tagName) ? tagName : undefined;
}

function validatePayload(payload: Record<string, unknown>): ValidationReport {
  const receivedFields = Object.keys(payload);
  const receivedFieldSet = new Set(receivedFields);
  const expectedFieldSet = new Set(TAG_NAMES);
  const missingFields = TAG_NAMES.filter((name) => !receivedFieldSet.has(name));
  const extraFields = receivedFields.filter((name) => !expectedFieldSet.has(name));
  const variationFields = extraFields.filter((name) => getVariationTag(name, expectedFieldSet) !== undefined);
  const unexpectedFields = extraFields.filter((name) => getVariationTag(name, expectedFieldSet) === undefined);
  const invalidFields = [
    ...TAG_NAMES.filter((name) => receivedFieldSet.has(name) && !isValidValue(name, payload[name])),
    ...variationFields.filter((name) => !isValidValue(getVariationTag(name, expectedFieldSet) ?? name, payload[name]))
  ];

  return {
    ok: missingFields.length === 0 && unexpectedFields.length === 0 && invalidFields.length === 0,
    expectedFieldCount: TAG_NAMES.length,
    receivedFieldCount: receivedFields.length,
    variationFieldCount: variationFields.length,
    missingFields,
    unexpectedFields,
    invalidFields
  };
}

function sendJson(response: ServerResponse, statusCode: number, body: object): void {
  if (response.destroyed || response.writableEnded) {
    return;
  }

  response.writeHead(statusCode, {
    'Cache-Control': 'no-store',
    Connection: 'close',
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff'
  });
  response.end(JSON.stringify(body));
}

async function handleRequest(request: IncomingMessage, response: ServerResponse): Promise<void> {
  let pathname: string;
  try {
    pathname = new URL(request.url ?? '/', 'http://127.0.0.1').pathname;
  } catch {
    sendJson(response, 400, { error: 'URL da requisição inválida.' });
    return;
  }

  if (pathname !== ENDPOINT_PATH) {
    sendJson(response, 404, { error: 'Endpoint não encontrado.' });
    return;
  }

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    sendJson(response, 405, { error: 'Use o método POST.' });
    return;
  }

  const contentType = request.headers['content-type']?.split(';', 1)[0].trim().toLowerCase();
  if (contentType !== 'application/json') {
    sendJson(response, 415, { error: 'Content-Type precisa ser application/json.' });
    return;
  }

  try {
    const payload = await readJsonBody(request);
    if (!isRecord(payload)) {
      sendJson(response, 400, { error: 'O JSON precisa ser um objeto.' });
      return;
    }

    const report = validatePayload(payload);
    sendJson(response, report.ok ? 200 : 422, {
      ...report,
      values: payload
    });
  } catch (error) {
    if (error instanceof RequestBodyError) {
      sendJson(response, error.statusCode, { error: error.message });
      return;
    }

    console.error('Falha ao processar o body de teste das tags:', error);
    sendJson(response, 500, { error: 'Falha interna ao processar o body.' });
  }
}

export function createTagTestServer(): Server {
  return createHttpServer((request, response) => {
    void handleRequest(request, response);
  });
}

function startServer(): void {
  const rawPort = process.env.TEST_TAGS_PORT ?? '3000';
  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new RangeError(`TEST_TAGS_PORT deve ser uma porta entre 1 e 65535; recebido: "${rawPort}".`);
  }

  const server = createTagTestServer();
  server.once('error', (error: Error) => {
    console.error('Não foi possível iniciar o servidor local de teste:', error);
    process.exitCode = 1;
  });
  server.listen(port, '127.0.0.1', () => {
    console.log(`Servidor de teste das tags em http://127.0.0.1:${port}${ENDPOINT_PATH}`);
  });
}

if (require.main === module) {
  startServer();
}
