/**
 * Gerador de número sintético da Carteira de Identidade Nacional.
 *
 * @module generators/cin
 */

import { genCpf } from './cpf';

/**
 * Gera o número da Carteira de Identidade Nacional usando um CPF sintético.
 *
 * Reaproveita a geração do gerador de CPF.
 *
 * @returns {string} CPF sintético usado como número da CIN.
 * @example
 * genCin() // "52998224725"
 */
export function genCin(): string {
  return genCpf();
}
