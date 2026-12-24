/**
 * Gerador de Dados Bancários
 * ==========================
 * Responsável por gerar dados bancários sintéticos para testes.
 *
 * Os valores gerados seguem formatos comuns utilizados por bancos
 * brasileiros, porém não representam contas reais.
 *
 * As chaves Pix ficam em `generators/pix`.
 *
 * @module generators/bancario
 */

import { pickRandom, randInt } from '../utils';
import { ACCOUNT_TYPES, BANKS } from '../constants/banking';

/**
 * Gera uma agência bancária sintética.
 *
 * Formato: XXXX (4 dígitos)
 *
 * @returns {string} Agência com 4 dígitos.
 * @example
 * genAgencia() // "4532"
 */
export function genAgencia(): string {
  return randInt(1000, 9999).toString();
}

/**
 * Gera um número de conta bancária sintética.
 *
 * Formato: XXXXX-X (5 dígitos + dígito verificador)
 *
 * @returns {string} Conta bancária sintética.
 * @example
 * genConta() // "56789-3"
 */
export function genConta(): string {
  const numero = randInt(10000, 99999);
  const dv = randInt(0, 9);
  return `${numero}-${dv}`;
}

/**
 * Gera banco no formato código FEBRABAN/COMPE e nome da instituição.
 *
 * @returns {string} Banco no formato "001 - Banco do Brasil".
 * @example
 * genCodigoBanco() // "341 - Itaú Unibanco"
 */
export function genCodigoBanco(): string {
  const bank = pickRandom([...BANKS]);
  return `${bank.code} - ${bank.name}`;
}

/**
 * Gera um tipo de conta bancária aceito pelo Pix.
 *
 * @returns {string} Tipo de conta: corrente, poupança ou pagamento.
 * @example
 * genTipoConta() // "corrente"
 */
export function genTipoConta(): string {
  return pickRandom([...ACCOUNT_TYPES]);
}
