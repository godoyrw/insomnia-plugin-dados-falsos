/**
 * Gerador de Título de Eleitor
 * ============================
 * Responsável por gerar e validar números de Título de Eleitor
 * utilizando o algoritmo oficial da Justiça Eleitoral.
 *
 * O Título de Eleitor possui 12 dígitos:
 * - 8 dígitos sequenciais
 * - 2 dígitos do código de estado (01–28)
 * - 2 dígitos verificadores
 *
 * @module generators/tituloEleitor
 */

import { randInt } from '../utils';

/**
 * Calcula um dígito verificador do Título de Eleitor considerando a UF.
 *
 * O dígito é o próprio resto da divisão por 11, com duas exceções:
 * - resto 10 resulta em 0, em todas as UFs;
 * - resto 0 resulta em 1 em SP (01) e MG (02); nas demais, permanece 0.
 *
 * Regra conferida com os 49.433 títulos únicos dos dados abertos de
 * candidatos do TSE (consulta_cand de 2014 e 2018), sem divergências.
 *
 * @param {number} soma - Soma ponderada dos dígitos da base.
 * @param {number} uf - Código numérico da UF.
 * @returns {number} Dígito verificador.
 */
function calcularDigitoVerificador(soma: number, uf: number): number {
  const resto = soma % 11;
  if (resto === 10) return 0;
  if (resto === 0 && (uf === 1 || uf === 2)) return 1;
  return resto;
}

/**
 * Gera um número de Título de Eleitor válido.
 *
 * @returns {string} Título de Eleitor com 12 dígitos.
 * @example
 * genTituloEleitor() // "123456780191"
 */
export function genTituloEleitor(): string {
  const digits = Array.from({ length: 8 }, () => randInt(0, 9));

  // Código da UF (01–28)
  const uf = randInt(1, 28);
  const ufDigits = uf.toString().padStart(2, '0').split('').map(Number);

  // Primeiro dígito verificador
  const weights1 = [2, 3, 4, 5, 6, 7, 8, 9];
  let sum1 = 0;
  for (let i = 0; i < 8; i++) {
    sum1 += digits[i] * weights1[i];
  }
  const dv1 = calcularDigitoVerificador(sum1, uf);

  // Segundo dígito verificador
  const sum2 = ufDigits[0] * 7 + ufDigits[1] * 8 + dv1 * 9;
  const dv2 = calcularDigitoVerificador(sum2, uf);

  return digits.join('') + ufDigits.join('') + dv1 + dv2;
}

/**
 * Valida um número de Título de Eleitor.
 *
 * @param {string} value Título a ser validado.
 * @returns {boolean} true se válido.
 * @example
 * validarTituloEleitor("123456780191") // true
 */
export function validarTituloEleitor(value: string): boolean {
  const titulo = value.replace(/\D/g, '');

  if (!/^\d{12}$/.test(titulo)) return false;
  if (/^(\d)\1{11}$/.test(titulo)) return false;

  const digits = titulo.substring(0, 8).split('').map(Number);
  const ufDigits = titulo.substring(8, 10).split('').map(Number);
  const uf = Number(ufDigits.join(''));
  const dvInformado1 = Number(titulo[10]);
  const dvInformado2 = Number(titulo[11]);

  // Primeiro DV
  const weights1 = [2, 3, 4, 5, 6, 7, 8, 9];
  let sum1 = 0;
  for (let i = 0; i < 8; i++) {
    sum1 += digits[i] * weights1[i];
  }
  const dv1 = calcularDigitoVerificador(sum1, uf);

  // Segundo DV
  const sum2 = ufDigits[0] * 7 + ufDigits[1] * 8 + dv1 * 9;
  const dv2 = calcularDigitoVerificador(sum2, uf);

  return dv1 === dvInformado1 && dv2 === dvInformado2;
}
