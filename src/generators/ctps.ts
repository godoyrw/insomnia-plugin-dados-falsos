/**
 * Gerador de identificador sintético da CTPS Digital.
 *
 * @module generators/ctps
 */

import { InsomniaContext } from '../types';
import { genCpf } from './cpf';

/**
 * Gera o identificador da CTPS Digital, que corresponde a um CPF sintético.
 *
 * Reaproveita a geração e a variável de ambiente CPF_LIST do gerador de CPF.
 *
 * @param {InsomniaContext} [context] - Contexto do Insomnia com CPF_LIST opcional.
 * @returns {string} CPF sintético usado como identificador da CTPS Digital.
 * @example
 * genCtps() // "52998224725"
 */
export function genCtps(context?: InsomniaContext): string {
  return genCpf(context);
}
