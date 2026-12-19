/**
 * Gerador de PIS/PASEP
 * ====================
 * Responsável por gerar e validar números de PIS/PASEP válidos.
 *
 * @module generators/pis
 */

import { randInt } from '../utils';

/**
 * Calcula o dígito verificador de um número de PIS/PASEP.
 *
 * Algoritmo:
 *
 * 1. Multiplica cada um dos 10 primeiros dígitos pelos pesos:
 *    3,2,9,8,7,6,5,4,3,2
 *
 * 2. Soma todos os resultados.
 *
 * 3. Calcula:
 *
 *      DV = 11 - (soma % 11)
 *
 * 4. Caso o resultado seja 10 ou 11,
 *    o dígito verificador passa a ser 0.
 *
 * @param {string} base Número base contendo exatamente 10 dígitos.
 * @returns {number} Dígito verificador calculado.
 */
function calculatePISDigit(base: string): number {
  // Pesos oficiais definidos para o cálculo do PIS/PASEP
  const weights = [3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

  let sum = 0;

  // Multiplica cada dígito pelo respectivo peso
  for (let i = 0; i < 10; i++) {
    sum += Number(base[i]) * weights[i];
  }

  // Calcula o resto da divisão por 11
  const remainder = 11 - (sum % 11);

  // Regra oficial:
  // Se o resultado for 10 ou 11,
  // o dígito verificador deve ser zero.
  return remainder === 10 || remainder === 11
    ? 0
    : remainder;
}

/**
 * Gera PIS/PASEP válido, opcionalmente com o primeiro dígito definido.
 *
 * @param {number} [primeiroDigito] - Primeiro dígito (0-9); aleatório por padrão
 * @returns {string} PIS/PASEP válido com 11 dígitos
 * @example
 * generateValidPis(1) // "12345678900"
 */
export function generateValidPis(primeiroDigito: number = randInt(0, 9)): string {
  const base = primeiroDigito + Array.from({ length: 9 }, () => randInt(0, 9)).join('');
  return base + calculatePISDigit(base);
}

/**
 * Gera um número de PIS/PASEP válido.
 *
 * @returns {string} Número de PIS/PASEP válido com 11 dígitos.
 *
 * @example
 * genPIS()         // "12345678900"
 */
export function genPIS(): string {
  return generateValidPis();
}

/**
 * Valida um número de PIS/PASEP.
 *
 * Processo de validação:
 *
 * 1. Verifica se possui exatamente 11 dígitos numéricos;
 * 2. Separa os 10 primeiros dígitos;
 * 3. Recalcula o dígito verificador;
 * 4. Compara o resultado com o dígito informado.
 *
 * @param {string} pis Número do PIS/PASEP a ser validado.
 * @returns {boolean} Retorna true se o número for válido; caso contrário, false.
 *
 * @example
 * validarPis("12345678900")
 * // true
 */
export function validarPis(pis: string): boolean {
  // Verifica se contém exatamente 11 dígitos
  if (!/^\d{11}$/.test(pis)) {
    return false;
  }

  // Obtém os 10 primeiros dígitos
  const base = pis.substring(0, 10);

  // Obtém o dígito verificador informado
  const digit = Number(pis[10]);

  // Recalcula o dígito e compara
  return calculatePISDigit(base) === digit;
}