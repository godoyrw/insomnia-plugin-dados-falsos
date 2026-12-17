/**
 * Geração e validação de boletos bancários sintéticos.
 *
 * Os dados são estruturais e destinados apenas a testes; não representam
 * cobranças registradas nem podem ser usados para pagamento.
 *
 * @module generators/boleto
 */

import { randomBytes } from 'node:crypto';
import { BANKS } from '../constants/banking';
import { pad, pickRandom, randInt } from '../utils';

const DATA_BASE_FATOR_VENCIMENTO = Date.UTC(2025, 1, 22);
const MILISSEGUNDOS_POR_DIA = 24 * 60 * 60 * 1000;

/** Código de barras e linha digitável do mesmo boleto sintético. */
export interface BoletoCompleto {
  codigoBarras: string;
  linhaDigitavel: string;
}

/**
 * Calcula o dígito de um campo da linha digitável pelo módulo 10 bancário.
 *
 * @param {string} valor - Dígitos do campo sem o DV.
 * @returns {number} Dígito verificador entre 0 e 9.
 */
function calcularModulo10(valor: string): number {
  let soma = 0;
  let peso = 2;

  for (let i = valor.length - 1; i >= 0; i--) {
    const produto = Number(valor[i]) * peso;
    soma += Math.floor(produto / 10) + produto % 10;
    peso = peso === 2 ? 1 : 2;
  }

  return (10 - (soma % 10)) % 10;
}

/**
 * Calcula o dígito geral do código de barras pelo módulo 11 bancário.
 *
 * @param {string} valor - Código de barras sem o DV geral.
 * @returns {number} Dígito verificador conforme as regras de boleto.
 */
function calcularModulo11(valor: string): number {
  let soma = 0;
  let peso = 2;

  for (let i = valor.length - 1; i >= 0; i--) {
    soma += Number(valor[i]) * peso;
    peso = peso === 9 ? 2 : peso + 1;
  }

  const digito = 11 - (soma % 11);
  return digito === 0 || digito === 10 || digito === 11 ? 1 : digito;
}

/**
 * Gera um fator de vencimento futuro a partir da data de reinício em 2025.
 *
 * @returns {string} Fator de vencimento com quatro dígitos.
 * @throws {RangeError} Quando não há fator futuro representável com quatro dígitos.
 */
function gerarFatorVencimento(): string {
  const hoje = new Date();
  const inicioDoDiaUtc = Date.UTC(hoje.getUTCFullYear(), hoje.getUTCMonth(), hoje.getUTCDate());
  const fatorAtual = Math.max(
    999,
    1000 + Math.floor((inicioDoDiaUtc - DATA_BASE_FATOR_VENCIMENTO) / MILISSEGUNDOS_POR_DIA)
  );

  if (fatorAtual >= 9999) {
    throw new RangeError('Não há fator de vencimento futuro disponível no formato de 4 dígitos');
  }

  return pad(randInt(fatorAtual + 1, Math.min(fatorAtual + 365, 9999)), 4);
}

/**
 * Gera os 25 dígitos aleatórios do campo livre do boleto sintético.
 *
 * @returns {string} Campo livre com 25 dígitos decimais.
 */
function gerarCampoLivre(): string {
  const digitos: string[] = [];

  while (digitos.length < 25) {
    const bytes = randomBytes(32);
    for (let i = 0; i < bytes.length; i++) {
      const byte = bytes[i];
      // Rejeita os seis valores excedentes para manter os dez dígitos equiprováveis.
      if (byte >= 250) continue;

      digitos.push(String(byte % 10));
      if (digitos.length === 25) break;
    }
  }

  return digitos.join('');
}

/**
 * Converte o código de barras em linha digitável e calcula os DVs dos campos.
 *
 * @param {string} codigoBarras - Código de barras bancário com 44 dígitos.
 * @returns {string} Linha digitável formatada com 47 dígitos.
 */
function formatarLinhaDigitavel(codigoBarras: string): string {
  const campo1Base = codigoBarras.slice(0, 4) + codigoBarras.slice(19, 24);
  const campo2Base = codigoBarras.slice(24, 34);
  const campo3Base = codigoBarras.slice(34, 44);
  const campo1 = campo1Base + calcularModulo10(campo1Base);
  const campo2 = campo2Base + calcularModulo10(campo2Base);
  const campo3 = campo3Base + calcularModulo10(campo3Base);

  return `${campo1.slice(0, 5)}.${campo1.slice(5)} ${campo2.slice(0, 5)}.${campo2.slice(5)} ${campo3.slice(0, 5)}.${campo3.slice(5)} ${codigoBarras[4]} ${codigoBarras.slice(5, 19)}`;
}

/**
 * Gera o código de barras e a linha digitável correlacionados de um boleto.
 *
 * @returns {BoletoCompleto} Código de barras e linha digitável do mesmo boleto.
 */
function gerarBoleto(): BoletoCompleto {
  const codigoBanco = pickRandom([...BANKS]).code;
  const fatorVencimento = gerarFatorVencimento();
  const valor = pad(randInt(100, 100_000_000), 10);
  const campoLivre = gerarCampoLivre();
  const codigoSemDigito = `${codigoBanco}9${fatorVencimento}${valor}${campoLivre}`;
  const digitoGeral = calcularModulo11(codigoSemDigito);
  const codigoBarras = `${codigoSemDigito.slice(0, 4)}${digitoGeral}${codigoSemDigito.slice(4)}`;

  return {
    codigoBarras,
    linhaDigitavel: formatarLinhaDigitavel(codigoBarras)
  };
}

/**
 * Gera um código de barras bancário sintético de 44 dígitos.
 *
 * O DV geral segue módulo 11 e os dados são aleatórios; o resultado não
 * representa uma cobrança registrada nem pode ser usado para pagamento.
 *
 * @returns {string} Código de barras sintético
 * @example
 * genCodigoBarrasBoleto() // "34195187100227495848805909681458720876153756"
 */
export function genCodigoBarrasBoleto(): string {
  return gerarBoleto().codigoBarras;
}

/**
 * Valida o formato e o dígito verificador geral de um código de barras bancário.
 *
 * @param {string} codigoBarras - Código de barras com 44 dígitos
 * @returns {boolean} true se formato, moeda e DV geral forem válidos
 * @example
 * validarCodigoBarrasBoleto(genCodigoBarrasBoleto()) // true
 */
export function validarCodigoBarrasBoleto(codigoBarras: string): boolean {
  const codigo = codigoBarras.trim();
  if (!/^\d{44}$/.test(codigo) || codigo.slice(0, 3) === '000' || codigo[3] !== '9') {
    return false;
  }

  const codigoSemDigito = codigo.slice(0, 4) + codigo.slice(5);
  return Number(codigo[4]) === calcularModulo11(codigoSemDigito);
}

/**
 * Gera uma linha digitável bancária sintética no formato padrão de 47 dígitos.
 *
 * @returns {string} Linha digitável formatada
 * @example
 * genLinhaDigitavelBoleto() // "34198.80590 09681.458726 08761.537565 5 18710022749584"
 */
export function genLinhaDigitavelBoleto(): string {
  return gerarBoleto().linhaDigitavel;
}

/**
 * Valida os três DVs de campo e o DV geral da linha digitável.
 * Aceita a linha formatada ou os 47 dígitos sem pontuação.
 *
 * @param {string} linhaDigitavel - Linha digitável bancária
 * @returns {boolean} true se os formatos e dígitos verificadores forem válidos
 * @example
 * validarLinhaDigitavelBoleto(genLinhaDigitavelBoleto()) // true
 */
export function validarLinhaDigitavelBoleto(linhaDigitavel: string): boolean {
  const entrada = linhaDigitavel.trim();
  const formato = /^\d{5}\.\d{5} \d{5}\.\d{6} \d{5}\.\d{6} \d \d{14}$/;
  if (!/^\d{47}$/.test(entrada) && !formato.test(entrada)) {
    return false;
  }

  const digitos = entrada.replace(/[. ]/g, '');
  const campo1 = digitos.slice(0, 9);
  const campo2 = digitos.slice(10, 20);
  const campo3 = digitos.slice(21, 31);

  if (
    Number(digitos[9]) !== calcularModulo10(campo1) ||
    Number(digitos[20]) !== calcularModulo10(campo2) ||
    Number(digitos[31]) !== calcularModulo10(campo3)
  ) {
    return false;
  }

  const codigoBarras =
    digitos.slice(0, 4) +
    digitos[32] +
    digitos.slice(33, 47) +
    digitos.slice(4, 9) +
    digitos.slice(10, 20) +
    digitos.slice(21, 31);

  return validarCodigoBarrasBoleto(codigoBarras);
}

/**
 * Gera código de barras e linha digitável correlacionados para o mesmo boleto.
 *
 * Os dados são sintéticos e servem apenas para testes estruturais de APIs;
 * não correspondem a uma cobrança registrada nem podem ser pagos.
 *
 * @returns {BoletoCompleto} Objeto com código de barras e linha digitável
 * @example
 * genBoletoCompleto() // { codigoBarras: "...", linhaDigitavel: "..." }
 */
export function genBoletoCompleto(): BoletoCompleto {
  return gerarBoleto();
}
