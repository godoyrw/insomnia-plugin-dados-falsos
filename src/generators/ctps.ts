/**
 * Gerador de identificador sintético da CTPS Digital.
 *
 * @module generators/ctps
 */

import { genCpf } from './cpf';

/**
 * Gera o identificador da CTPS Digital, que corresponde a um CPF sintético.
 *
 * Reaproveita a geração do gerador de CPF.
 *
 * @returns {string} CPF sintético usado como identificador da CTPS Digital.
 * @example
 * genCtps() // "52998224725"
 */
export function genCtps(): string {
  return genCpf();
}
