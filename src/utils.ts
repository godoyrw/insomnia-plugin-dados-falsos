/**
 * Funções Utilitárias
 * ====================
 * Helpers reutilizáveis para geração de dados
 * Funções matemáticas, de validação e de formatação
 *
 * @module utils
 */

import { InsomniaContext } from './types';
import { randomBytes } from 'node:crypto';

/** Quantidade de valores distintos em 32 bits (4 bytes) e em 48 bits (6 bytes). */
const RANGE_32_BITS = 2 ** 32;
const RANGE_48_BITS = 2 ** 48;

/** Bytes aleatórios em latin1 (um caractere por byte), obtidos em lote. */
let randomPool = '';

/** Posição do próximo byte ainda não consumido em `randomPool`. */
let randomPoolOffset = 0;

/**
 * Obtém um inteiro aleatório com a quantidade de bytes informada.
 *
 * Usa apenas `randomBytes(n).toString('latin1')`: o sandbox de plugins do
 * Insomnia não oferece `randomInt` nem acesso por índice aos bytes retornados.
 *
 * @param {number} byteLength - Quantidade de bytes (4 ou 6)
 * @returns {number} Inteiro entre 0 e 256^byteLength - 1
 */
function randomUint(byteLength: number): number {
  if (randomPoolOffset + byteLength > randomPool.length) {
    randomPool = randomBytes(1024).toString('latin1');
    randomPoolOffset = 0;
  }
  let value = 0;
  for (let i = 0; i < byteLength; i++) {
    value = value * 256 + randomPool.charCodeAt(randomPoolOffset++);
  }
  return value;
}

/**
 * Extrai valor de variável de ambiente do contexto Insomnia
 * Tenta múltiplas fontes para compatibilidade com diferentes versões:
 * `context.context[name]` (formato do Insomnia), `context.context.environment[name]`
 * e `context.env[name]`. Números são convertidos para string; outros tipos são ignorados.
 *
 * @param {InsomniaContext} [context] - Contexto do Insomnia
 * @param {string} name - Nome da variável de ambiente
 * @returns {string} Valor da variável ou string vazia se não encontrada
 * @example
 * getEnvValue(context, 'CPF_LIST') // "52998224725 98765432100"
 */
export function getEnvValue(context: InsomniaContext | undefined, name: string): string {
  const value: unknown = context?.context?.[name]
    ?? context?.context?.environment?.[name]
    ?? context?.env?.[name];
  if (typeof value === 'number') return String(value);
  return typeof value === 'string' ? value : '';
}

/**
 * Gera número inteiro aleatório entre min e max (inclusive)
 * Usa geração criptograficamente segura por meio de node:crypto
 *
 * @param {number} min - Valor mínimo (inclusive)
 * @param {number} max - Valor máximo (inclusive)
 * @returns {number} Número inteiro aleatório
 * @example
 * randInt(1, 10) // 7
 */
export function randInt(min: number, max: number): number {
  const range = max - min + 1;
  if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max) || min > max || range > RANGE_48_BITS) {
    throw new RangeError('randInt exige limites inteiros válidos');
  }
  const space = range <= RANGE_32_BITS ? RANGE_32_BITS : RANGE_48_BITS;
  const byteLength = space === RANGE_32_BITS ? 4 : 6;
  // Descarta a sobra do espaço sorteado para manter os valores equiprováveis.
  const limit = space - (space % range);
  let value: number;
  do {
    value = randomUint(byteLength);
  } while (value >= limit);
  return min + (value % range);
}

/**
 * Seleciona elemento aleatório de array
 * Retorna string vazia se array vazio (fail-safe)
 *
 * @template T
 * @param {readonly T[]} arr - Array de elementos
 * @returns {T} Elemento aleatório ou string vazia
 * @example
 * pickRandom(['a', 'b', 'c']) // "b"
 */
export function pickRandom<T>(arr: readonly T[]): T {
  if (!arr || arr.length === 0) {
    throw new RangeError('pickRandom exige uma lista não vazia');
  }
  return arr[randInt(0, arr.length - 1)];
}

/**
 * Extrai números de comprimento específico de string
 * Usa regex global para encontrar todas as ocorrências
 *
 * @param {string} input - String de entrada
 * @param {number} len - Comprimento dos números a extrair
 * @returns {string[]} Array de números encontrados
 * @example
 * parseNumbersByLength('12345678901 98765432100', 11) // ['12345678901', '98765432100']
 */
export function parseNumbersByLength(input: string, len: number): string[] {
  if (!input) return [];
  const re = new RegExp(`\\d{${len}}`, 'g');
  const matches = String(input).match(re);
  return matches ? matches : [];
}

/**
 * Preenche número com zeros à esquerda
 * Útil para formatação de datas, horas, etc
 *
 * @param {number | string} n - Número ou string a preencher
 * @param {number} [len=2] - Comprimento final (padrão: 2)
 * @returns {string} String preenchida com zeros
 * @example
 * pad(5, 2) // "05"
 * pad(15, 3) // "015"
 */
export function pad(n: number | string, len: number = 2): string {
  return String(n).padStart(len, '0');
}

/**
 * Normaliza string para uso em email
 * Remove acentos, converte para minúsculas, substitui espaços por pontos
 *
 * @param {string} s - String a normalizar
 * @returns {string} String normalizada para email
 * @example
 * slugifyEmailPart('João Silva') // "joao.silva"
 */
export function slugifyEmailPart(s: string): string {
  return String(s)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/^\.+|\.+$/g, '')
    .replace(/\.+/g, '.');
}

/**
 * Valida UUID v4
 * @param {string} uuid - UUID a ser validado
 * @returns {boolean} True se v\u00e1lido
 * @example
 * validarUuid('123e4567-e89b-12d3-a456-426614174000') // true
 */
export function validarUuid(uuid: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(uuid);
}

/**
 * Valida data real (considera dias por m\u00eas e anos bissextos)
 * @param {number} ano - Ano (ex: 2023)
 * @param {number} mes - M\u00eas (1-12)
 * @param {number} dia - Dia (1-31)
 * @returns {boolean} True se for uma data v\u00e1lida
 * @example
 * validarData(2023, 2, 28) // true
 * validarData(2023, 2, 29) // false (ano n\u00e3o bissexto)
 */
export function validarData(ano: number, mes: number, dia: number): boolean {
  const d = new Date(ano, mes - 1, dia);
  return d.getFullYear() === ano && d.getMonth() === mes - 1 && d.getDate() === dia;
}

/**
 * Valida email com regex completo RFC 5322 simplificado
 * @param {string} email - Email a ser validado
 * @returns {boolean} True se v\u00e1lido
 * @example
 * validarEmail('usuario@example.com') // true
 * validarEmail('usuario@invalido') // false
 */
export function validarEmail(email: string): boolean {
  return /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(email);
}

/**
 * Valida senha forte: mai\u00fascula, min\u00fascula, n\u00famero, especial, 12+ chars
 * @param {string} senha - Senha a ser validada
 * @returns {boolean} True se for uma senha forte
 * @example
 * validarSenha('SenhaFort3!') // true
 * validarSenha('fraca') // false
 */
export function validarSenha(senha: string): boolean {
  return senha.length >= 12
    && /[A-Z]/.test(senha)
    && /[a-z]/.test(senha)
    && /[0-9]/.test(senha)
    && /[^A-Za-z0-9]/.test(senha);
}

/**
 * Valida EAN-13 com d\u00edgito verificador
 * @param {string} ean - EAN a ser validado
 * @returns {boolean} True se v\u00e1lido
 * @example
 * validarEan13('7891234567895') // true
 * validarEan13('7891234567891') // false
 */
export function validarEan13(ean: string): boolean {
  if (!/^\d{13}$/.test(ean)) return false;
  const sum = ean.split('').slice(0, 12).reduce((acc, d, i) => {
    return acc + parseInt(d) * (i % 2 === 0 ? 1 : 3);
  }, 0);
  const dv = (10 - (sum % 10)) % 10;
  return dv === parseInt(ean[12]);
}

/**
 * Converte uma lista textual em um array de valores.
 *
 * Aceita listas separadas por:
 *
 *   • Vírgula (,)
 *   • Quebra de linha (\n)
 *
 * Cada item é normalizado através da remoção de espaços em branco
 * no início e no fim da string. Valores vazios são descartados.
 *
 * Exemplos:
 *
 * Entrada:
 *
 * "João,Maria,Carlos"
 *
 * Resultado:
 *
 * ["João", "Maria", "Carlos"]
 *
 * Entrada:
 *
 * "João
 * Maria
 * Carlos"
 *
 * Resultado:
 *
 * ["João", "Maria", "Carlos"]
 *
 * Entrada:
 *
 * "João, Maria,
 * Carlos"
 *
 * Resultado:
 *
 * ["João", "Maria", "Carlos"]
 *
 * @param {string} input
 * Lista contendo valores separados por vírgulas e/ou quebras de linha.
 *
 * @returns {string[]}
 * Array contendo apenas valores válidos, já normalizados.
 * @example
 * parseList('Ana, Bruno\nCarla') // ['Ana', 'Bruno', 'Carla']
 */
export function parseList(input: string): string[] {
  return input
    .split(/[,\n]/)
    .map(value => value.trim())
    .filter(Boolean);
}