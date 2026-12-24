/**
 * Geradores de Empresa
 * =====================
 * Módulo responsável por gerar dados corporativos:
 * - Razão social (nome legal da empresa)
 * - Nome fantasia (nome comercial)
 * - Email corporativo
 * - Cargo profissional
 * - Departamento
 * - Salário, carga horária, tipo de contrato, matrícula e data de admissão sintéticos
 *
 * Todos os geradores seguem padrões realistas de empresas brasileiras
 * e são úteis para testes de APIs de RH, CRM e sistemas corporativos.
 *
 * @module generators/company
 */

import { pickRandom, randInt, slugifyEmailPart } from '../utils';
import { DEPARTMENTS, POSITIONS, COMPANY_SUFFIXES, CORPORATE_DOMAINS } from '../constants/business';
import { genFirstName, genLastName } from './identity';

/**
 * Gera razão social de empresa
 * Combina adjetivo + substantivo + sufixo legal (LTDA, S.A., etc)
 * Formato realista de empresa brasileira
 *
 * @returns {string} Razão social completa
 * @example
 * genCompanyName() // "Silva Tecnologia LTDA"
 */
export function genCompanyName(): string {
  const adj = ['Souza', 'Silva', 'Costa', 'Oliveira', 'Pereira'];
  const noun = ['Tecnologia', 'Solucoes', 'Servicos', 'Consultoria', 'Inovacao'];
  const suffix = pickRandom(COMPANY_SUFFIXES);
  return `${pickRandom(adj)} ${pickRandom(noun)} ${suffix}`;
}

/**
 * Gera nome fantasia de empresa
 * Combina adjetivo + substantivo (sem sufixo legal)
 * Formato de nome comercial/marca
 *
 * @returns {string} Nome fantasia da empresa
 * @example
 * genCompanyFantasyName() // "Tech Soluções"
 */
export function genCompanyFantasyName(): string {
  const adj = ['Tech', 'Smart', 'Digital', 'Cloud', 'Dados'];
  const noun = ['Solucoes', 'Sistemas', 'Labs', 'Hub', 'Obras'];
  return `${pickRandom(adj)} ${pickRandom(noun)}`;
}

/**
 * Gera email corporativo com domínio reservado para testes.
 * Formato: primeiro.sobrenome@empresa.example.com
 *
 * @returns {string} Email corporativo
 * @example
 * genCorporateEmail() // "joao.silva@empresa.example.com"
 */
export function genCorporateEmail(): string {
  const first = slugifyEmailPart(genFirstName());
  const last = slugifyEmailPart(genLastName());
  return `${first}.${last}@${pickRandom(CORPORATE_DOMAINS)}`;
}

/**
 * Gera cargo profissional
 * Seleciona um cargo realista de empresa brasileira
 *
 * @returns {string} Cargo profissional
 * @example
 * genPosition() // "Engenheiro de Software"
 */
export function genPosition(): string {
  return pickRandom(POSITIONS);
}

/**
 * Gera departamento corporativo
 * Seleciona um departamento típico de empresa
 *
 * @returns {string} Departamento
 * @example
 * genDepartment() // "Tecnologia"
 */
export function genDepartment(): string {
  return pickRandom(DEPARTMENTS);
}

/**
 * Gera um salário mensal sintético em reais, entre R$ 1.500,00 e R$ 30.000,00.
 *
 * @returns {number} Valor mensal em reais com duas casas decimais
 * @example
 * genSalary() // 6500.75
 */
export function genSalary(): number {
  return randInt(150000, 3000000) / 100;
}

/**
 * Gera uma carga horária semanal comum em cenários de trabalho.
 *
 * @returns {number} Horas de trabalho por semana
 * @example
 * genWorkHours() // 40
 */
export function genWorkHours(): number {
  return pickRandom([20, 30, 36, 40, 44]);
}

/**
 * Gera uma modalidade sintética de contrato de trabalho.
 *
 * @returns {string} Tipo de contrato
 * @example
 * genContractType() // "CLT"
 */
export function genContractType(): string {
  return pickRandom(['CLT', 'PJ', 'Estágio', 'Temporário', 'Aprendiz', 'Autônomo']);
}

/**
 * Gera uma matrícula funcional sintética no formato MAT- seguido de seis dígitos.
 *
 * @returns {string} Identificador funcional sintético
 * @example
 * genEmployeeId() // "MAT-042781"
 */
export function genEmployeeId(): string {
  return `MAT-${String(randInt(1, 999999)).padStart(6, '0')}`;
}

/**
 * Gera uma data de admissão sintética nos últimos 20 anos.
 *
 * @returns {string} Data no formato ISO YYYY-MM-DD
 * @example
 * genAdmissionDate() // "2022-08-14"
 */
export function genAdmissionDate(): string {
  const daysAgo = randInt(0, 20 * 365);
  return new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}
