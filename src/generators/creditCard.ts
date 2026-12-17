/**
 * Gerador de Cartão de Crédito
 * =============================
 * Responsável por gerar e validar números de cartão de crédito
 * sintéticos, válidos pelo algoritmo de Luhn (ISO/IEC 7812).
 *
 * Suporta as bandeiras mais comuns no mercado brasileiro: Visa,
 * Mastercard, Elo, Hipercard e American Express — cada uma com seu
 * prefixo (BIN), comprimento de número e comprimento de CVV corretos.
 *
 * @module generators/creditCard
 */

import { randInt, pickRandom } from '../utils';
import { genFullName } from './identity';

/** Formatos aceitos para exibir a validade do cartão. */
export type CardValidityFormat = 'MM/YY' | 'MM/YYYY';

/**
 * Opções para gerar cenários positivos e negativos de cartão.
 *
 * @property {boolean} [luhnInvalido] Gera número com DV Luhn inválido.
 * @property {boolean} [validadeVencida] Gera cartão com validade passada.
 * @property {CardValidityFormat} [formatoValidade] Define como a validade é formatada.
 */
export interface CartaoCompletoOptions {
  luhnInvalido?: boolean;
  validadeVencida?: boolean;
  formatoValidade?: CardValidityFormat;
}

interface CardValidityParts {
  mes: string;
  ano: string;
}

/**
 * Definição de uma bandeira de cartão suportada.
 */
interface CardBrand {
  name: string;
  prefixes: string[];
  prefixRange?: [number, number];
  excludedPrefixes?: string[];
  length: number;
  cvvLength: number;
}

const ELO_PREFIXES: string[] = ['4011', '4312', '4389', '4514', '4573', '6363', '6550'];

/**
 * Bandeiras suportadas com seus prefixos (BIN), comprimento total do
 * número e comprimento do CVV.
 */
const CARD_BRANDS: CardBrand[] = [
  {
    name: 'Visa',
    prefixes: ['4'],
    excludedPrefixes: ELO_PREFIXES.filter((prefix) => prefix.startsWith('4')),
    length: 16,
    cvvLength: 3
  },
  {
    name: 'Mastercard',
    prefixes: ['51', '52', '53', '54', '55'],
    prefixRange: [2221, 2720],
    length: 16,
    cvvLength: 3
  },
  { name: 'Elo', prefixes: ELO_PREFIXES, length: 16, cvvLength: 3 },
  { name: 'Hipercard', prefixes: ['606282'], length: 16, cvvLength: 3 },
  { name: 'American Express', prefixes: ['34', '37'], length: 15, cvvLength: 4 }
];

/**
 * Resolve a bandeira solicitada (case-insensitive) ou retorna uma
 * bandeira aleatória caso não seja informada ou não seja reconhecida.
 *
 * @param {string} [bandeira] Nome da bandeira desejada.
 * @returns {CardBrand} Bandeira resolvida.
 */
function resolveBrand(bandeira?: string): CardBrand {
  if (!bandeira) return pickRandom(CARD_BRANDS);

  const found = CARD_BRANDS.find(
    (b) => b.name.toLowerCase() === bandeira.toLowerCase()
  );

  return found ?? pickRandom(CARD_BRANDS);
}

/**
 * Calcula o dígito verificador de Luhn para um número parcial
 * (sem o último dígito).
 *
 * @param {string} numeroParcial Número sem o dígito verificador.
 * @returns {number} Dígito verificador calculado (0-9).
 */
function calcularDigitoLuhn(numeroParcial: string): number {
  let sum = 0;
  let dobrar = true;

  for (let i = numeroParcial.length - 1; i >= 0; i--) {
    let d = Number(numeroParcial[i]);

    if (dobrar) {
      d *= 2;
      if (d > 9) d -= 9;
    }

    sum += d;
    dobrar = !dobrar;
  }

  return (10 - (sum % 10)) % 10;
}

/**
 * Gera número de cartão de crédito para uma bandeira específica ou aleatória.
 * Por padrão, o número é válido pelo algoritmo de Luhn; `luhnInvalido` permite
 * gerar um número estruturalmente válido com dígito verificador incorreto.
 *
 * @param {string} [bandeira] Nome da bandeira (ex: "Visa", "Mastercard").
 * Se omitido ou não reconhecido, uma bandeira aleatória é usada.
 * @param {boolean} [luhnInvalido=false] Gera número inválido por Luhn para testes negativos.
 * @returns {string} Número do cartão, apenas dígitos.
 *
 * @example
 * genNumeroCartao() // "4539148803436467"
 * genNumeroCartao('American Express') // "374245455400126"
 * genNumeroCartao('Visa', true) // número Visa com Luhn inválido
 */
export function genNumeroCartao(bandeira?: string, luhnInvalido: boolean = false): string {
  const brand = resolveBrand(bandeira);
  let partial: string;

  do {
    const range = brand.prefixRange;
    const prefix = range && randInt(0, brand.prefixes.length) === brand.prefixes.length
      ? String(randInt(range[0], range[1]))
      : pickRandom(brand.prefixes);
    const remaining = brand.length - prefix.length - 1;
    const middle = Array.from({ length: remaining }, () => randInt(0, 9)).join('');
    partial = prefix + middle;
  } while (brand.excludedPrefixes?.some((prefix) => partial.startsWith(prefix)));

  const checkDigit = calcularDigitoLuhn(partial);
  const finalDigit = luhnInvalido ? (checkDigit + 1) % 10 : checkDigit;

  return partial + finalDigit;
}

/**
 * Gera o nome de uma bandeira de cartão aleatória.
 *
 * @returns {string} Nome da bandeira.
 *
 * @example
 * genBandeiraCartao() // "Mastercard"
 */
export function genBandeiraCartao(): string {
  return pickRandom(CARD_BRANDS).name;
}

/**
 * Gera um CVV válido para uma bandeira específica ou aleatória.
 * American Express usa 4 dígitos; as demais bandeiras usam 3.
 *
 * @param {string} [bandeira] Nome da bandeira.
 * @returns {string} CVV gerado.
 *
 * @example
 * genCvv() // "382"
 * genCvv('American Express') // "1234"
 */
export function genCvv(bandeira?: string): string {
  const brand = bandeira
    ? resolveBrand(bandeira)
    : CARD_BRANDS.find((cardBrand) => cardBrand.name !== 'American Express') ?? CARD_BRANDS[0];

  const digits = Array.from({ length: brand.cvvLength }, () => randInt(0, 9));
  return digits.join('');
}

/**
 * Gera uma validade de cartão futura ou vencida.
 *
 * @param {CardValidityFormat} [formato='MM/YY'] Formato da validade.
 * @param {boolean} [vencida=false] Gera data vencida para testes negativos.
 * @returns {string} Data de validade no formato selecionado.
 *
 * @example
 * genValidadeCartao() // "08/29"
 * genValidadeCartao('MM/YYYY') // "08/2030"
 * genValidadeCartao('MM/YY', true) // "08/23"
 */
export function genValidadeCartao(
  formato: CardValidityFormat = 'MM/YY',
  vencida: boolean = false
): string {
  if (formato !== 'MM/YY' && formato !== 'MM/YYYY') {
    throw new Error(`Formato de validade não suportado: ${formato}`);
  }

  const { mes, ano } = gerarPartesValidade(vencida);
  const anoFormatado = formato === 'MM/YYYY' ? ano : ano.slice(-2);
  return `${mes}/${anoFormatado}`;
}

/**
 * Gera mês e ano de validade futuros ou vencidos para testes negativos.
 *
 * @param {boolean} vencida - Quando true, gera validade passada.
 * @returns {CardValidityParts} Mês e ano da validade.
 */
function gerarPartesValidade(vencida: boolean): CardValidityParts {
  const anoAtual = new Date().getFullYear();
  const deslocamentoAno = randInt(1, 5) * (vencida ? -1 : 1);

  return {
    mes: String(randInt(1, 12)).padStart(2, '0'),
    ano: String(anoAtual + deslocamentoAno)
  };
}

/**
 * Gera um conjunto completo de dados de cartão de crédito
 * (número, bandeira, CVV, validade e titular). Por padrão, o número é válido
 * por Luhn e a validade é futura. Inclui mês e ano em campos separados.
 *
 * @param {string} [bandeira] Nome da bandeira desejada.
 * @param {CartaoCompletoOptions} [options] Opções para testes negativos e formato da validade.
 * @returns {{ numero: string; bandeira: string; cvv: string; validade: string; mesValidade: string; anoValidade: string; titular: string }}
 * Objeto com os dados do cartão.
 *
 * @example
 * genCartaoCompleto()
 * // { numero: "4539148803436467", bandeira: "Visa", cvv: "382", validade: "08/30", mesValidade: "08", anoValidade: "2030", titular: "Ana Souza" }
 */
export function genCartaoCompleto(
  bandeira?: string,
  options: CartaoCompletoOptions = {}
): {
  numero: string;
  bandeira: string;
  cvv: string;
  validade: string;
  mesValidade: string;
  anoValidade: string;
  titular: string;
} {
  const brand = resolveBrand(bandeira);
  const validityParts = gerarPartesValidade(options.validadeVencida ?? false);
  const formato = options.formatoValidade ?? 'MM/YY';

  if (formato !== 'MM/YY' && formato !== 'MM/YYYY') {
    throw new Error(`Formato de validade não suportado: ${formato}`);
  }

  const anoValidade = formato === 'MM/YYYY'
    ? validityParts.ano
    : validityParts.ano.slice(-2);

  return {
    numero: genNumeroCartao(brand.name, options.luhnInvalido ?? false),
    bandeira: brand.name,
    cvv: genCvv(brand.name),
    validade: `${validityParts.mes}/${anoValidade}`,
    mesValidade: validityParts.mes,
    anoValidade: validityParts.ano,
    titular: genFullName()
  };
}

/**
 * Valida um número de cartão de crédito pelo algoritmo de Luhn.
 * Aceita apenas dígitos, com comprimento entre 13 e 19.
 *
 * @param {string} numero Número do cartão a ser validado.
 * @returns {boolean} true se válido.
 *
 * @example
 * validarCartao("4539148803436467") // true
 * validarCartao("1234567890123456") // false
 */
export function validarCartao(numero: string): boolean {
  if (!/^\d{13,19}$/.test(numero)) return false;
  if (/^(\d)\1+$/.test(numero)) return false;

  let sum = 0;
  let dobrar = false;

  for (let i = numero.length - 1; i >= 0; i--) {
    let d = Number(numero[i]);

    if (dobrar) {
      d *= 2;
      if (d > 9) d -= 9;
    }

    sum += d;
    dobrar = !dobrar;
  }

  return sum % 10 === 0;
}