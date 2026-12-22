/**
 * Gerador de Placa Veicular
 * ==========================
 * Responsável por gerar placas veiculares brasileiras válidas.
 *
 * Dois formatos suportados:
 *
 *   • Antiga (padrão DENATRAN pré-2018)
 *     - Formato: AAA9999
 *     - 3 letras + 4 dígitos
 *     - Exemplo: ABC1234
 *
 *   • Mercosul (padrão vigente desde 2018)
 *     - Formato: AAA9A99
 *     - 3 letras + 1 dígito + 1 letra + 2 dígitos
 *     - Exemplo: ABC1D23
 *
 * @module generators/vehicle
 */

import { randInt } from '../utils';

/** Letras válidas para placas (exclui I, O e Q para evitar confusão visual) */
const LETRAS = 'ABCDEFGHJKLMNPRSTUVWXYZ';

/**
 * Retorna uma letra aleatória válida para placa.
 * @returns {string} Letra maiúscula aleatória.
 */
function letraAleatoria(): string {
  return LETRAS[randInt(0, LETRAS.length - 1)];
}

/**
 * Retorna um dígito aleatório (0–9) como string.
 * @returns {string} Dígito aleatório.
 */
function digitoAleatorio(): string {
  return String(randInt(0, 9));
}

/**
 * Gera placa no formato antigo: AAA9999
 * Padrão DENATRAN utilizado antes de 2018.
 *
 * @returns {string} Placa no formato AAA9999.
 * @example
 * genPlacaAntiga() // "ABC1234"
 */
export function genPlacaAntiga(): string {
  return (
    letraAleatoria() +
    letraAleatoria() +
    letraAleatoria() +
    digitoAleatorio() +
    digitoAleatorio() +
    digitoAleatorio() +
    digitoAleatorio()
  );
}

/**
 * Gera placa no formato Mercosul: AAA9A99
 * Padrão vigente desde setembro de 2018.
 *
 * @returns {string} Placa no formato AAA9A99.
 * @example
 * genPlacaMercosul() // "ABC1D23"
 */
export function genPlacaMercosul(): string {
  return (
    letraAleatoria() +
    letraAleatoria() +
    letraAleatoria() +
    digitoAleatorio() +
    letraAleatoria() +
    digitoAleatorio() +
    digitoAleatorio()
  );
}

/**
 * Gera placa veicular brasileira aleatória.
 * Sorteia entre o formato antigo (AAA9999) e o Mercosul (AAA9A99).
 *
 * @returns {string} Placa veicular aleatória.
 * @example
 * genPlaca()         // "ABC1234" ou "ABC1D23"
 */
export function genPlaca(): string {
  return randInt(0, 1) === 1 ? genPlacaAntiga() : genPlacaMercosul();
}

/**
 * Valida se uma string é uma placa veicular brasileira válida.
 * Aceita tanto o formato antigo quanto o Mercosul.
 *
 * @param {string} placa - Placa a ser validada.
 * @returns {boolean} true se válida.
 * @example
 * validarPlaca("ABC1234") // true  (antiga)
 * validarPlaca("ABC1D23") // true  (Mercosul)
 * validarPlaca("ABC123")  // false
 */
export function validarPlaca(placa: string): boolean {
  if (typeof placa !== 'string') return false;
  const p = placa.toUpperCase().trim();
  const antiga    = /^[A-Z]{3}\d{4}$/;
  const mercosul  = /^[A-Z]{3}\d[A-Z]\d{2}$/;
  return antiga.test(p) || mercosul.test(p);
}

// ============================================================================
// RENAVAM
// ============================================================================

/** Pesos do DV do RENAVAM, da esquerda para a direita, sobre os 10 primeiros dígitos. */
const PESOS_RENAVAM = [3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

/**
 * Calcula o dígito verificador do RENAVAM.
 *
 * Algoritmo do DENATRAN: soma dos 10 primeiros dígitos multiplicados por
 * 3, 2, 9, 8, 7, 6, 5, 4, 3, 2; o DV é `(soma × 10) mod 11`, e 10 vira 0.
 *
 * @param {string} base - Os 10 primeiros dígitos.
 * @returns {number} Dígito verificador.
 */
function calcularDvRenavam(base: string): number {
  const soma = PESOS_RENAVAM.reduce((acc, peso, i) => acc + Number(base[i]) * peso, 0);
  const dv = (soma * 10) % 11;
  return dv === 10 ? 0 : dv;
}

/**
 * Gera RENAVAM (Registro Nacional de Veículos Automotores) com DV válido.
 *
 * @returns {string} RENAVAM com 11 dígitos.
 * @example
 * genRenavam() // "63925292891"
 */
export function genRenavam(): string {
  let base = '';
  for (let i = 0; i < 10; i++) base += digitoAleatorio();
  return base + calcularDvRenavam(base);
}

/**
 * Valida RENAVAM de 11 dígitos pelo DV do DENATRAN.
 *
 * @param {string} renavam - RENAVAM a ser validado.
 * @returns {boolean} true se tiver 11 dígitos e DV correto.
 * @example
 * validarRenavam(genRenavam()) // true
 * validarRenavam("12345678901") // false
 */
export function validarRenavam(renavam: string): boolean {
  if (typeof renavam !== 'string' || !/^\d{11}$/.test(renavam)) return false;
  return calcularDvRenavam(renavam.slice(0, 10)) === Number(renavam[10]);
}

// ============================================================================
// CHASSI (VIN)
// ============================================================================

/**
 * WMI (3 primeiros caracteres do VIN) de montadoras com fábrica no Brasil.
 * O prefixo 9 identifica o país de fabricação.
 */
const WMI_BRASIL = ['9BW', '9BG', '9BD', '9BF', '9BR', '9BH', '93H', '93Y', '935', '936'];

/** Caracteres permitidos no VIN: dígitos e letras sem I, O e Q. */
const CARACTERES_VIN = '0123456789ABCDEFGHJKLMNPRSTUVWXYZ';

/** Códigos de ano-modelo da posição 10: sem I, O, Q, U, Z e 0. */
const ANOS_VIN = 'ABCDEFGHJKLMNPRSTVWXY123456789';

/** Valor de cada letra no cálculo do DV da posição 9 (transliteração ISO 3779). */
const VALOR_LETRA_VIN: Record<string, number> = {
  A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8,
  J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9,
  S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9
};

/** Pesos de cada posição do VIN no cálculo do DV. */
const PESOS_VIN = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];

/**
 * Calcula o dígito verificador da posição 9 do VIN.
 *
 * @param {string} vin - VIN com 17 caracteres (a posição 9 é ignorada).
 * @returns {string} Dígito de 0 a 9, ou "X" para resto 10.
 */
function calcularDvChassi(vin: string): string {
  let soma = 0;
  for (let i = 0; i < 17; i++) {
    const c = vin[i];
    const valor = c >= '0' && c <= '9' ? Number(c) : VALOR_LETRA_VIN[c];
    soma += valor * PESOS_VIN[i];
  }
  const resto = soma % 11;
  return resto === 10 ? 'X' : String(resto);
}

/**
 * Gera número de chassi (VIN) de 17 caracteres no padrão ISO 3779.
 *
 * Estrutura: WMI de montadora brasileira (1–3), descrição do veículo (4–8),
 * DV (9), ano-modelo (10), fábrica (11) e sequencial numérico (12–17).
 * O DV da posição 9 segue o cálculo norte-americano, que o Brasil não exige,
 * para que o valor passe também em validadores mais estritos.
 *
 * @returns {string} Chassi com 17 caracteres, sem I, O e Q.
 * @example
 * genChassi() // "9BWZZZ372VT004251"
 */
export function genChassi(): string {
  const caractere = (): string => CARACTERES_VIN[randInt(0, CARACTERES_VIN.length - 1)];
  let vds = '';
  for (let i = 0; i < 5; i++) vds += caractere();
  let sequencial = '';
  for (let i = 0; i < 6; i++) sequencial += digitoAleatorio();

  const semDv = `${WMI_BRASIL[randInt(0, WMI_BRASIL.length - 1)]}${vds}0`
    + `${ANOS_VIN[randInt(0, ANOS_VIN.length - 1)]}${caractere()}${sequencial}`;
  return semDv.slice(0, 8) + calcularDvChassi(semDv) + semDv.slice(9);
}

/**
 * Valida número de chassi (VIN).
 *
 * Confere 17 caracteres sem I, O e Q, os 4 últimos numéricos (regra do
 * DENATRAN) e o código de ano da posição 10. Com `exigirDv`, confere também o
 * DV da posição 9, que nem todo chassi fabricado no Brasil possui.
 *
 * @param {string} chassi - Chassi a ser validado.
 * @param {boolean} [exigirDv=false] - true para conferir o DV da posição 9.
 * @returns {boolean} true se válido.
 * @example
 * validarChassi(genChassi(), true)        // true
 * validarChassi("1M8GDM9AXKP042788", true) // true
 * validarChassi("9BWZZZ377VT00425I")       // false
 */
export function validarChassi(chassi: string, exigirDv = false): boolean {
  if (typeof chassi !== 'string') return false;
  const vin = chassi.toUpperCase().trim();
  if (!/^[A-HJ-NPR-Z0-9]{13}\d{4}$/.test(vin)) return false;
  if (/[UZ0]/.test(vin[9])) return false;
  return !exigirDv || calcularDvChassi(vin) === vin[8];
}
