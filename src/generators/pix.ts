/**
 * Gerador de Pix
 * ===============
 * Gera chaves Pix (aleatória, CPF, e-mail e telefone no padrão E.164).
 *
 * Também gera e valida o payload estático do Pix no padrão BR Code do Banco Central,
 * baseado no EMV® QR Code Merchant-Presented Mode (MPM).
 *
 * Cada campo é um TLV: ID (2 dígitos) + tamanho (2 dígitos) + valor. O payload
 * termina no campo 63, com o CRC16-CCITT (polinômio 0x1021, inicial 0xFFFF)
 * calculado sobre todo o texto anterior, incluindo "6304".
 *
 * No copia e cola, a chave é sempre aleatória (UUID v4): uma chave CPF, e-mail ou telefone
 * sorteada poderia pertencer a alguém e receber um pagamento feito por engano.
 *
 * @module generators/pix
 */

import { LOCALIDADES } from '../constants/locations';
import { pad, pickRandom, randInt } from '../utils';
import { genCellphone, genEmail } from './contact';
import { genCpf } from './cpf';
import { genFullName } from './identity';
import { genUuid } from './identifiers';

/** Identificador do arranjo Pix no campo 26 (GUI). */
const GUI_PIX = 'br.gov.bcb.pix';

/** Caracteres do txid: alfanuméricos, até 25. */
const CARACTERES_TXID = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

/**
 * Monta um campo TLV.
 *
 * @param {string} id - ID do campo, com 2 dígitos.
 * @param {string} valor - Conteúdo do campo (até 99 caracteres).
 * @returns {string} Campo no formato ID + tamanho + valor.
 */
function tlv(id: string, valor: string): string {
  return id + pad(valor.length) + valor;
}

/** CRC16 de cada byte com o polinômio 0x1021, calculado uma vez no carregamento. */
const TABELA_CRC16: readonly number[] = Array.from({ length: 256 }, (_, byte) => {
  let crc = byte << 8;
  for (let bit = 0; bit < 8; bit++) {
    crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc;
});

/**
 * Calcula o CRC16-CCITT-FALSE (polinômio 0x1021, inicial 0xFFFF) usado no BR Code.
 *
 * @param {string} texto - Texto ASCII sobre o qual calcular o CRC.
 * @returns {string} CRC com 4 dígitos hexadecimais maiúsculos.
 * @example
 * crc16Pix("123456789") // "29B1"
 */
export function crc16Pix(texto: string): string {
  let crc = 0xffff;
  for (let i = 0; i < texto.length; i++) {
    crc = ((crc << 8) & 0xffff) ^ TABELA_CRC16[((crc >> 8) ^ texto.charCodeAt(i)) & 0xff];
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

/**
 * Remove acentos, deixa em maiúsculas e corta no tamanho máximo do campo.
 *
 * @param {string} texto - Nome ou cidade.
 * @param {number} max - Tamanho máximo.
 * @returns {string} Texto ASCII para o BR Code.
 */
function normalizarCampo(texto: string, max: number): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9 ]/g, '')
    .toUpperCase()
    .slice(0, max)
    .trim();
}

/**
 * Gera Pix copia e cola estático com CRC16 válido.
 *
 * Contém chave aleatória, valor entre R$ 1,00 e R$ 999,99, nome do recebedor
 * (até 25 caracteres), cidade (até 15) e txid alfanumérico.
 *
 * @returns {string} Payload BR Code.
 * @example
 * genPixCopiaECola()
 * // "00020126580014br.gov.bcb.pix0136...5204000053039865406123.455802BR5914MARIA DA SILVA6009SAO PAULO62140510AB12CD34EF63041A2B"
 */
export function genPixCopiaECola(): string {
  const centavos = randInt(100, 99999);
  const valor = `${Math.floor(centavos / 100)}.${pad(centavos % 100)}`;
  let txid = '';
  const tamanhoTxid = randInt(10, 25);
  for (let i = 0; i < tamanhoTxid; i++) txid += CARACTERES_TXID[randInt(0, CARACTERES_TXID.length - 1)];

  const payload = tlv('00', '01')
    + tlv('26', tlv('00', GUI_PIX) + tlv('01', genUuid()))
    + tlv('52', '0000')
    + tlv('53', '986')
    + tlv('54', valor)
    + tlv('58', 'BR')
    + tlv('59', normalizarCampo(genFullName(), 25))
    + tlv('60', normalizarCampo(pickRandom(LOCALIDADES).cidade, 15))
    + tlv('62', tlv('05', txid))
    + '6304';
  return payload + crc16Pix(payload);
}

/**
 * Lê os campos TLV de um nível do payload.
 *
 * @param {string} texto - Trecho com campos TLV em sequência.
 * @returns {Map<string, string> | null} Campos por ID, ou null se malformado.
 */
function lerTlv(texto: string): Map<string, string> | null {
  const campos = new Map<string, string>();
  let i = 0;
  while (i < texto.length) {
    const cabecalho = texto.slice(i, i + 4);
    if (!/^\d{4}$/.test(cabecalho)) return null;
    const tamanho = Number(cabecalho.slice(2));
    const valor = texto.slice(i + 4, i + 4 + tamanho);
    if (valor.length !== tamanho) return null;
    campos.set(cabecalho.slice(0, 2), valor);
    i += 4 + tamanho;
  }
  return campos;
}

/**
 * Valida Pix copia e cola (BR Code).
 *
 * Confere a estrutura TLV, os campos obrigatórios (00, 26 com o GUI do Pix,
 * 52, 53 = 986, 58 = BR, 59, 60) e o CRC16 do campo 63, que deve ser o último.
 *
 * @param {string} payload - Texto do Pix copia e cola.
 * @returns {boolean} true se válido.
 * @example
 * validarPixCopiaECola(genPixCopiaECola()) // true
 */
export function validarPixCopiaECola(payload: string): boolean {
  if (typeof payload !== 'string' || payload.length < 8) return false;
  const corpo = payload.slice(0, -4);
  if (!corpo.endsWith('6304') || crc16Pix(corpo) !== payload.slice(-4).toUpperCase()) return false;

  const campos = lerTlv(payload);
  if (!campos || campos.get('00') !== '01') return false;
  const conta = lerTlv(campos.get('26') ?? '');
  if (!conta || conta.get('00')?.toLowerCase() !== GUI_PIX) return false;
  return campos.get('52') !== undefined
    && campos.get('53') === '986'
    && campos.get('58') === 'BR'
    && Boolean(campos.get('59'))
    && Boolean(campos.get('60'));
}

/**
 * Gera uma chave Pix Aleatória no formato UUID v4.
 *
 * Conforme definido pelo Banco Central do Brasil,
 * a chave Pix aleatória é um UUID v4.
 *
 * @returns {string} Chave Pix Aleatória (UUID v4).
 * @example
 * genPixAleatoria() // "550e8400-e29b-41d4-a716-446655440000"
 */
export function genPixAleatoria(): string {
  return genUuid();
}

/**
 * Gera uma chave Pix CPF válida.
 * Reaproveita `genCpf`.
 *
 * @returns {string} CPF de 11 dígitos válido como chave Pix.
 * @example
 * genChavePixCpf() // "12345678909"
 */
export function genChavePixCpf(): string {
  return genCpf();
}

/**
 * Gera uma chave Pix de e-mail válida.
 * Reaproveita `genEmail`.
 *
 * @returns {string} E-mail válido como chave Pix.
 * @example
 * genChavePixEmail() // "ana.souza.1234@example.com"
 */
export function genChavePixEmail(): string {
  return genEmail();
}

/**
 * Gera uma chave Pix de telefone brasileiro no formato internacional E.164.
 * Reaproveita `genCellphone`.
 *
 * @returns {string} Telefone no formato +55XXXXXXXXXXX.
 * @example
 * genChavePixTelefone() // "+5511998765432"
 */
export function genChavePixTelefone(): string {
  return `+55${genCellphone().replace(/\D/g, '')}`;
}
