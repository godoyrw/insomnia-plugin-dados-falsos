/**
 * Gerador de Chave de Acesso de NF-e e NFC-e
 * ===========================================
 * Gera e valida a chave de acesso de 44 dígitos das notas fiscais eletrônicas
 * (modelo 55, NF-e, e modelo 65, NFC-e), conforme o Manual de Orientação do
 * Contribuinte (MOC) da SEFAZ.
 *
 * Estrutura (44 dígitos):
 *   cUF (2) · AAMM (4) · CNPJ do emitente (14) · modelo (2) · série (3)
 *   · número da nota (9) · tipo de emissão (1) · código numérico (8) · DV (1)
 *
 * A chave é estrutural: a nota não existe na SEFAZ.
 *
 * @module generators/nfe
 */

import { CODIGO_UF_IBGE, UF } from '../constants/locations';
import { pad, pickRandom, randInt } from '../utils';
import { generateValidCnpj, validarCnpj } from './cnpj';

/** Modelos de documento fiscal aceitos na chave: NF-e e NFC-e. */
export type ModeloNfe = '55' | '65';

/**
 * Calcula o DV da chave de acesso: módulo 11 com pesos de 2 a 9, aplicados da
 * direita para a esquerda; resto 0 ou 1 resulta em 0.
 *
 * @param {string} base - Os 43 primeiros dígitos da chave.
 * @returns {number} Dígito verificador.
 */
function calcularDvChaveNfe(base: string): number {
  let soma = 0;
  let peso = 2;
  for (let i = base.length - 1; i >= 0; i--) {
    soma += Number(base[i]) * peso;
    peso = peso === 9 ? 2 : peso + 1;
  }
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

/**
 * Gera chave de acesso de NF-e ou NFC-e com DV válido.
 *
 * O ano e mês de emissão ficam nos últimos 24 meses; o CNPJ do emitente é
 * numérico e válido; a série vai de 001 a 889 (faixa da emissão normal) e o
 * tipo de emissão é 1 (normal).
 *
 * @param {string} [uf] - UF do emitente; vazia ou inválida sorteia uma.
 * @param {string} [modelo] - "55" (NF-e) ou "65" (NFC-e); outro valor sorteia.
 * @returns {string} Chave de acesso com 44 dígitos.
 * @example
 * genChaveNfe()           // "35261112345678000195550010000012341123456781"
 * genChaveNfe('SP', '65') // "35261112345678000195650010000012341123456784"
 */
export function genChaveNfe(uf?: string, modelo?: string): string {
  const sigla = uf && CODIGO_UF_IBGE[uf.toUpperCase()] ? uf.toUpperCase() : pickRandom(UF);
  const mod: ModeloNfe = modelo === '55' || modelo === '65' ? modelo : pickRandom<ModeloNfe>(['55', '65']);

  const emissao = new Date();
  emissao.setDate(1);
  emissao.setMonth(emissao.getMonth() - randInt(0, 23));
  const aamm = pad(emissao.getFullYear() % 100) + pad(emissao.getMonth() + 1);

  const numero = pad(randInt(1, 999999999), 9);
  let codigo: string;
  do {
    codigo = pad(randInt(0, 99999999), 8);
  } while (codigo === numero.slice(1));

  const base = CODIGO_UF_IBGE[sigla] + aamm + generateValidCnpj(false) + mod
    + pad(randInt(1, 889), 3) + numero + '1' + codigo;
  return base + calcularDvChaveNfe(base);
}

/**
 * Valida chave de acesso de NF-e ou NFC-e.
 *
 * Confere 44 dígitos, código de UF, mês, CNPJ do emitente, modelo 55 ou 65 e
 * o DV módulo 11.
 *
 * @param {string} chave - Chave de acesso, somente dígitos.
 * @returns {boolean} true se válida.
 * @example
 * validarChaveNfe(genChaveNfe()) // true
 */
export function validarChaveNfe(chave: string): boolean {
  if (typeof chave !== 'string' || !/^\d{44}$/.test(chave)) return false;
  if (!Object.values(CODIGO_UF_IBGE).includes(chave.slice(0, 2))) return false;
  const mes = Number(chave.slice(4, 6));
  if (mes < 1 || mes > 12) return false;
  if (!validarCnpj(chave.slice(6, 20))) return false;
  if (!['55', '65'].includes(chave.slice(20, 22))) return false;
  return calcularDvChaveNfe(chave.slice(0, 43)) === Number(chave[43]);
}
