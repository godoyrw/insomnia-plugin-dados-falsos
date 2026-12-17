/**
 * Geração e validação de números de processo judicial no padrão CNJ.
 *
 * @module generators/numeroProcesso
 */

import { randInt } from '../utils';

/**
 * Calcula o resto de uma sequência decimal sem converter o valor completo para Number.
 *
 * @param {string} digits - Sequência formada apenas por dígitos.
 * @returns {number} Resto da divisão da sequência por 97.
 */
function modulo97(digits: string): number {
  let remainder = 0;
  for (const digit of digits) {
    remainder = (remainder * 10 + Number(digit)) % 97;
  }
  return remainder;
}

/**
 * Calcula o DV CNJ a partir dos campos sem DV, acrescentando "00" ao final.
 *
 * @param {string} sequencial - Sequencial com sete dígitos.
 * @param {string} ano - Ano com quatro dígitos.
 * @param {string} segmento - Segmento do Judiciário.
 * @param {string} tribunal - Código do tribunal com dois dígitos.
 * @param {string} origem - Código de origem com quatro dígitos.
 * @returns {string} Dígito verificador com dois dígitos.
 */
function calcularDigitoVerificador(
  sequencial: string,
  ano: string,
  segmento: string,
  tribunal: string,
  origem: string
): string {
  const remainder = modulo97(`${sequencial}${ano}${segmento}${tribunal}${origem}00`);
  return String(98 - remainder).padStart(2, '0');
}

/**
 * Gera um número sintético de processo judicial no padrão CNJ.
 *
 * O dígito verificador é calculado pelo algoritmo módulo 97. Os componentes
 * gerados são estruturais e não identificam intencionalmente um processo real.
 * O cálculo segue a Resolução CNJ nº 65/2008, Anexo VIII.
 *
 * @returns {string} Número no formato NNNNNNN-DD.AAAA.J.TR.OOOO.
 * @example
 * genNumeroProcesso() // "0000001-74.2026.8.26.0001"
 */
export function genNumeroProcesso(): string {
  const sequencial = String(randInt(1, 9999999)).padStart(7, '0');
  const ano = String(randInt(2000, new Date().getFullYear()));
  const segmento = String(randInt(1, 9));
  const tribunal = String(randInt(1, 99)).padStart(2, '0');
  const origem = String(randInt(0, 9999)).padStart(4, '0');
  const digito = calcularDigitoVerificador(sequencial, ano, segmento, tribunal, origem);

  return `${sequencial}-${digito}.${ano}.${segmento}.${tribunal}.${origem}`;
}

/**
 * Valida o formato e o dígito verificador módulo 97 de um número de processo CNJ.
 *
 * @param {string} processo - Número de processo no formato CNJ.
 * @returns {boolean} True quando o formato e o dígito verificador são válidos.
 * @example
 * validarNumeroProcesso('0000001-74.2026.8.26.0001') // true
 */
export function validarNumeroProcesso(processo: string): boolean {
  const match = /^(\d{7})-(\d{2})\.(\d{4})\.(\d)\.(\d{2})\.(\d{4})$/.exec(processo);
  if (!match) return false;

  const [, sequencial, digito, ano, segmento, tribunal, origem] = match;
  return digito === calcularDigitoVerificador(sequencial, ano, segmento, tribunal, origem);
}
