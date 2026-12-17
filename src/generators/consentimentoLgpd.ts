/**
 * Geração de registros sintéticos de consentimento para testes.
 *
 * Os dados não representam consentimento real nem garantem conformidade legal.
 *
 * @module generators/consentimentoLgpd
 */

import { pickRandom, randInt } from '../utils';

const POLICY_VERSIONS = ['1.0', '1.1', '2.0'];
const CONSENT_PURPOSES = [
  'Receber comunicações promocionais',
  'Receber newsletter',
  'Participar de pesquisas de satisfação'
];

/** Registro de consentimento sintético para cenários de teste. */
export interface ConsentimentoLgpd {
  aceito: boolean;
  data: string;
  versaoPolitica: string;
  finalidade: string;
}

/**
 * Gera um registro de consentimento sintético.
 *
 * @returns {ConsentimentoLgpd} Dados fictícios para testes, sem validade legal.
 * @example
 * genConsentimentoLgpd()
 * // { aceito: true, data: "2026-03-04T12:30:00.000Z", versaoPolitica: "1.0", ... }
 */
export function genConsentimentoLgpd(): ConsentimentoLgpd {
  const daysAgo = randInt(0, 2 * 365);

  return {
    aceito: randInt(0, 1) === 1,
    data: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString(),
    versaoPolitica: pickRandom(POLICY_VERSIONS),
    finalidade: pickRandom(CONSENT_PURPOSES)
  };
}
