/**
 * Gerador de número sintético de passaporte.
 *
 * @module generators/passaporte
 */

import { randInt } from '../utils';

/**
 * Gera um número sintético de passaporte no formato estrutural de duas letras e seis dígitos.
 *
 * O valor é apenas para testes e não representa nem valida um documento emitido.
 *
 * @returns {string} Número sintético com oito caracteres.
 * @example
 * genPassaporte() // "AB123456"
 */
export function genPassaporte(): string {
  const letras = String.fromCharCode(65 + randInt(0, 25), 65 + randInt(0, 25));
  const numero = String(randInt(0, 999999)).padStart(6, '0');
  return `${letras}${numero}`;
}
