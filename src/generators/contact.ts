/**
 * Geradores de Contato
 * =====================
 * Módulo responsável por gerar dados de contato:
 * - Email (com domínio customizável)
 * - Telefone fixo (formato brasileiro)
 * - Celular (formato brasileiro)
 * - WhatsApp (com código de país +55)
 *
 * @module generators/contact
 */

import { randInt, pickRandom, pad, slugifyEmailPart } from '../utils';
import { EMAIL_DOMAINS } from '../constants/names';
import { DDD_CODES } from '../constants/locations';
import { genFirstName, genLastName } from './identity';

/**
 * Gera email aleatório usando domínio reservado para testes por padrão.
 * Um domínio customizado só é usado quando informado explicitamente.
 *
 * @param {string} [domainOpt] - Domínio customizado
 * @returns {string} Email no formato nome.sobrenome.token@dominio.invalid
 * @example
 * genEmail()                   // "mariana.silva.4521@example.invalid"
 * genEmail('empresa.invalid')  // "joao.lima.8932@empresa.invalid"
 */
export function genEmail(domainOpt?: string): string {
  const full = `${genFirstName()} ${genLastName()}`;
  const parts = full.split(' ');
  const first = parts[0];
  const last = parts[parts.length - 1];
  const token = randInt(10, 9999);
  const local = slugifyEmailPart(`${first}.${last}.${token}`);
  const domain = (domainOpt && String(domainOpt).trim()) ? String(domainOpt).trim() : pickRandom(EMAIL_DOMAINS);
  return `${local}@${domain}`;
}

/**
 * Gera email de exemplo com domínio example.com
 * Útil para testes que precisam de emails de exemplo padrão
 *
 * @returns {string} Email com domínio example.com
 * @example
 * genEmailExample() // "bruno.costa.3421@example.com"
 */
export function genEmailExample(): string {
  return genEmail('example.com');
}

/**
 * Gera telefone fixo brasileiro.
 *
 * @returns {string} Telefone no formato (XX) XXXX-XXXX
 * @example
 * genPhone() // "(11) 3456-7890"
 */
export function genPhone(): string {
  const areaCode = pickRandom(DDD_CODES);
  const firstPart = pad(randInt(2000, 9999), 4);
  const secondPart = pad(randInt(1000, 9999), 4);
  return `(${areaCode}) ${firstPart}-${secondPart}`;
}

/**
 * Gera celular brasileiro.
 *
 * @returns {string} Celular no formato (XX) 9XXXX-XXXX
 * @example
 * genCellphone() // "(21) 98765-4321"
 */
export function genCellphone(): string {
  const areaCode = pickRandom(DDD_CODES);
  const firstPart = pad(randInt(90000, 99999), 5);
  const secondPart = pad(randInt(1000, 9999), 4);
  return `(${areaCode}) ${firstPart}-${secondPart}`;
}

/**
 * Gera WhatsApp com código de país +55.
 *
 * @returns {string} WhatsApp no formato +55 XX 9XXXX-XXXX
 * @example
 * genWhatsapp() // "+55 11 99876-5432"
 */
export function genWhatsapp(): string {
  const areaCode = pickRandom(DDD_CODES);
  const number = pad(randInt(900000000, 999999999), 9);
  return `+55 ${areaCode} ${number.slice(0, 5)}-${number.slice(5)}`;
}
