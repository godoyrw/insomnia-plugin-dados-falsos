/**
 * Gerador de Inscrição Estadual (IE)
 * ===================================
 * Gera e valida inscrições estaduais de contribuintes do ICMS nas 27 UFs,
 * seguindo as regras de conferência publicadas pelo SINTEGRA.
 *
 * Cada UF tem tamanho, prefixo e cálculo de dígito verificador próprios. A
 * maioria usa módulo 11 com pesos de 2 a 9 (de 2 a 7 em PR e RJ) da direita
 * para a esquerda; as
 * exceções (AL, AP, AM, BA, GO, MG, RN, RO, RR e SP) têm funções dedicadas.
 *
 * Gera o formato vigente de cada UF, somente com dígitos. As inscrições são
 * estruturais: não há garantia de que estejam ou não cadastradas.
 *
 * @module generators/inscricaoEstadual
 */

import { UF } from '../constants/locations';
import { pickRandom, randInt } from '../utils';

/** Regra de uma UF: como sortear a base e como completá-la com os DVs. */
interface RegraIe {
  /** Quantidade de dígitos da base, antes dos DVs. */
  tamanhoBase: number;
  /** Prefixos usados na geração; a validação não os exige. */
  prefixos: readonly string[];
  /** Devolve a inscrição completa, ou null se a base não admite DV. */
  completar: (base: string) => string | null;
}

/**
 * Soma ponderada com pesos de 2 até `pesoMaximo`, aplicados da direita para a
 * esquerda e reiniciados em 2 depois do máximo.
 *
 * @param {string} base - Dígitos.
 * @param {number} [pesoMaximo=9] - Último peso antes de voltar a 2.
 * @returns {number} Soma ponderada.
 */
function somaCiclica(base: string, pesoMaximo = 9): number {
  let soma = 0;
  let peso = 2;
  for (let i = base.length - 1; i >= 0; i--) {
    soma += Number(base[i]) * peso;
    peso = peso === pesoMaximo ? 2 : peso + 1;
  }
  return soma;
}

/**
 * Soma ponderada com pesos explícitos, da esquerda para a direita.
 *
 * @param {string} base - Dígitos.
 * @param {readonly number[]} pesos - Um peso por dígito.
 * @returns {number} Soma ponderada.
 */
function somaPesos(base: string, pesos: readonly number[]): number {
  return pesos.reduce((acc, peso, i) => acc + Number(base[i]) * peso, 0);
}

/**
 * DV módulo 11 padrão: resto 0 ou 1 resulta em 0; senão, 11 − resto.
 *
 * @param {number} soma - Soma ponderada.
 * @returns {number} Dígito verificador.
 */
function mod11(soma: number): number {
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

/**
 * DV calculado como `(soma × 10) mod 11`, com 10 resultando em 0 (AL e RN).
 *
 * @param {number} soma - Soma ponderada.
 * @returns {number} Dígito verificador.
 */
function mod11Vezes10(soma: number): number {
  const dv = (soma * 10) % 11;
  return dv === 10 ? 0 : dv;
}

/** Regra com um DV módulo 11 de pesos cíclicos (2 a `pesoMaximo`). */
function umDv(tamanhoBase: number, prefixos: readonly string[] = [''], pesoMaximo = 9): RegraIe {
  return { tamanhoBase, prefixos, completar: base => base + mod11(somaCiclica(base, pesoMaximo)) };
}

/** Regra com dois DVs módulo 11 de pesos cíclicos, o segundo sobre base + DV1. */
function doisDvs(tamanhoBase: number, prefixos: readonly string[] = [''], pesoMaximo = 9): RegraIe {
  return {
    tamanhoBase,
    prefixos,
    completar: base => {
      const comDv1 = base + mod11(somaCiclica(base, pesoMaximo));
      return comDv1 + mod11(somaCiclica(comDv1, pesoMaximo));
    }
  };
}

/** Amapá: o DV depende da faixa do número (p e d do SINTEGRA). */
function completarAp(base: string): string {
  const numero = Number(base);
  let p = 0;
  let d = 0;
  if (numero >= 3000001 && numero <= 3017000) {
    p = 5;
  } else if (numero >= 3017001 && numero <= 3019022) {
    p = 9;
    d = 1;
  }
  const dv = 11 - ((p + somaCiclica(base)) % 11);
  return base + (dv === 10 ? 0 : dv === 11 ? d : dv);
}

/** Amazonas: com soma menor que 11, o DV é 11 − soma. */
function completarAm(base: string): string | null {
  const soma = somaCiclica(base);
  const dv = soma < 11 ? 11 - soma : mod11(soma);
  return dv > 9 ? null : base + dv;
}

/**
 * Bahia (9 dígitos): o segundo dígito da base escolhe módulo 10 ou 11, e o DV
 * da última posição é calculado primeiro.
 */
function completarBa(base: string): string {
  const modulo = '679'.includes(base[1]) ? 11 : 10;
  const dv = (soma: number): number => {
    const resto = soma % modulo;
    if (modulo === 10) return resto === 0 ? 0 : 10 - resto;
    return resto < 2 ? 0 : 11 - resto;
  };
  const dv2 = dv(somaCiclica(base));
  const dv1 = dv(somaCiclica(base + dv2));
  return `${base}${dv1}${dv2}`;
}

/** Goiás: resto 1 resulta em 1 apenas na faixa 10103105–10119997. */
function completarGo(base: string): string {
  const resto = somaCiclica(base) % 11;
  const numero = Number(base);
  let dv = 11 - resto;
  if (resto === 0) dv = 0;
  if (resto === 1) dv = numero >= 10103105 && numero <= 10119997 ? 1 : 0;
  return base + dv;
}

/**
 * Minas Gerais (13 dígitos): o DV1 soma os algarismos dos produtos por 1 e 2
 * alternados, com um zero inserido após o código do município; o DV2 usa
 * módulo 11 com pesos 3, 2, 11, 10, …, 2.
 */
function completarMg(base: string): string {
  const comZero = base.slice(0, 3) + '0' + base.slice(3);
  let soma = 0;
  for (let i = 0; i < comZero.length; i++) {
    const produto = Number(comZero[i]) * (i % 2 === 0 ? 1 : 2);
    soma += Math.floor(produto / 10) + (produto % 10);
  }
  const dv1 = (10 - (soma % 10)) % 10;
  const comDv1 = base + dv1;
  const dv2 = mod11(somaPesos(comDv1, [3, 2, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2]));
  return comDv1 + dv2;
}

/** Rondônia (14 dígitos): 11 − resto; valores 10 e 11 perdem 10. */
function completarRo(base: string): string {
  const dv = 11 - (somaCiclica(base) % 11);
  return base + (dv >= 10 ? dv - 10 : dv);
}

/** Roraima: pesos de 1 a 8, DV = soma mod 9. */
function completarRr(base: string): string {
  return base + (somaPesos(base, [1, 2, 3, 4, 5, 6, 7, 8]) % 9);
}

/**
 * São Paulo (12 dígitos, comércio e indústria): DV na 9ª posição com pesos
 * 1, 3, 4, 5, 6, 7, 8, 10 e DV na 12ª com pesos 3, 2, 10, 9, …, 2; em ambos, o
 * algarismo das unidades do resto da divisão por 11.
 */
function completarSp(base: string): string {
  const parte1 = base.slice(0, 8);
  const dv1 = (somaPesos(parte1, [1, 3, 4, 5, 6, 7, 8, 10]) % 11) % 10;
  const ate11 = parte1 + dv1 + base.slice(8, 10);
  const dv2 = (somaPesos(ate11, [3, 2, 10, 9, 8, 7, 6, 5, 4, 3, 2]) % 11) % 10;
  return ate11 + dv2;
}

/** Regras por UF. `tamanhoBase` exclui os DVs, exceto em SP (DV1 no meio). */
const REGRAS: Readonly<Record<string, RegraIe>> = {
  AC: doisDvs(11, ['01']),
  AL: {
    tamanhoBase: 8,
    prefixos: ['240', '243', '245', '247', '248'],
    completar: base => base + mod11Vezes10(somaCiclica(base))
  },
  AP: { tamanhoBase: 8, prefixos: ['03'], completar: completarAp },
  AM: { tamanhoBase: 8, prefixos: ['04'], completar: completarAm },
  BA: { tamanhoBase: 7, prefixos: [''], completar: completarBa },
  CE: umDv(8, ['06']),
  DF: doisDvs(11, ['07']),
  ES: umDv(8, ['08']),
  GO: { tamanhoBase: 8, prefixos: ['10', '11', '15'], completar: completarGo },
  MA: umDv(8, ['12']),
  MT: umDv(10),
  MS: umDv(8, ['28']),
  MG: { tamanhoBase: 11, prefixos: [''], completar: completarMg },
  PA: umDv(8, ['15']),
  PB: umDv(8, ['16']),
  PR: doisDvs(8, [''], 7),
  PE: doisDvs(7),
  PI: umDv(8, ['19']),
  RJ: umDv(7, [''], 7),
  RN: {
    tamanhoBase: 8,
    prefixos: ['20'],
    completar: base => base + mod11Vezes10(somaCiclica(base))
  },
  RS: umDv(9),
  RO: { tamanhoBase: 13, prefixos: [''], completar: completarRo },
  RR: { tamanhoBase: 8, prefixos: ['24'], completar: completarRr },
  SC: umDv(8, ['25']),
  SP: { tamanhoBase: 10, prefixos: [''], completar: completarSp },
  SE: umDv(8, ['27']),
  TO: umDv(8, ['29'])
};

/** Quantidade de DVs que cada regra acrescenta à base. */
function quantidadeDvs(uf: string): number {
  return ['AC', 'BA', 'DF', 'MG', 'PR', 'PE'].includes(uf) ? 2 : 1;
}

/**
 * Gera Inscrição Estadual com DV válido para a UF informada.
 *
 * @param {string} [uf] - Sigla da UF; vazia ou inválida sorteia uma.
 * @returns {string} Inscrição estadual somente com dígitos.
 * @example
 * genInscricaoEstadual('SP') // "110042490114"
 * genInscricaoEstadual()     // IE de UF sorteada
 */
export function genInscricaoEstadual(uf?: string): string {
  const sigla = uf && REGRAS[uf.toUpperCase()] ? uf.toUpperCase() : pickRandom(UF);
  const regra = REGRAS[sigla];
  for (;;) {
    let base = pickRandom(regra.prefixos);
    if (sigla === 'RS') base = String(randInt(1, 467)).padStart(3, '0');
    while (base.length < regra.tamanhoBase) base += String(randInt(0, 9));
    const ie = regra.completar(base);
    if (ie) return ie;
  }
}

/**
 * Valida Inscrição Estadual pelo tamanho e pelos DVs da UF.
 *
 * Aceita a inscrição com ou sem pontuação. Valida o formato vigente de cada
 * UF; formatos antigos (BA com 8 dígitos, TO com 11, RO com 9) não são aceitos.
 *
 * @param {string} ie - Inscrição estadual.
 * @param {string} uf - Sigla da UF.
 * @returns {boolean} true se válida para a UF.
 * @example
 * validarInscricaoEstadual('110.042.490.114', 'SP') // true
 * validarInscricaoEstadual('110042490115', 'SP')    // false
 */
export function validarInscricaoEstadual(ie: string, uf: string): boolean {
  if (typeof ie !== 'string' || typeof uf !== 'string') return false;
  const sigla = uf.toUpperCase();
  const regra = REGRAS[sigla];
  if (!regra) return false;
  const digitos = ie.replace(/[.\-/\s]/g, '');
  const tamanho = sigla === 'SP' ? 12 : regra.tamanhoBase + quantidadeDvs(sigla);
  if (!/^\d+$/.test(digitos) || digitos.length !== tamanho) return false;
  const base = sigla === 'SP' ? digitos.slice(0, 8) + digitos.slice(9, 11) : digitos.slice(0, regra.tamanhoBase);
  return regra.completar(base) === digitos;
}
