/**
 * Gerador de número sintético da Carteira de Identidade Nacional.
 *
 * @module generators/cin
 */

import { InsomniaContext } from '../types';
import { genCpf } from './cpf';

/**
 * Gera o número da Carteira de Identidade Nacional usando um CPF sintético.
 *
 * Reaproveita a geração e a variável de ambiente CPF_LIST do gerador de CPF.
 *
 * @param {InsomniaContext} [context] - Contexto do Insomnia com CPF_LIST opcional.
 * @returns {string} CPF sintético usado como número da CIN.
 * @example
 * genCin() // "52998224725"
 */
export function genCin(context?: InsomniaContext): string {
  return genCpf(context);
}
