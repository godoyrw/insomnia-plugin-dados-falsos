/** 
 * Gerador de Dados Acadêmicos
 * ===========================
 *
 * Responsável pela geração de informações sintéticas relacionadas à formação
 * acadêmica. Os dados podem ser utilizados em testes de sistemas de RH,
 * ATS, plataformas educacionais, ERPs acadêmicos e ambientes de homologação.
 *
 * Recursos disponíveis:
 *  • Instituição de Ensino
 *  • Curso
 *  • Nível de Formação
 *  • Status Acadêmico
 *  • Período
 *  • Semestre
 *  • Ano
 *  • Registro completo
 *
 * @module generators/education
 */

import { pickRandom, randInt } from '../utils';


/**
 * Lista padrão de Instituições de Ensino.
 */
const INSTITUTIONS = [
  'Universidade de São Paulo (USP)',
  'Universidade Estadual de Campinas (UNICAMP)',
  'Universidade Federal do Paraná (UFPR)',
  'Universidade Federal de Minas Gerais (UFMG)',
  'Universidade Federal do Rio de Janeiro (UFRJ)',
  'Universidade Federal do Rio Grande do Sul (UFRGS)',
  'Universidade de Brasília (UnB)',
  'Pontifícia Universidade Católica de São Paulo (PUC-SP)',
  'Pontifícia Universidade Católica do Rio de Janeiro (PUC-Rio)',
  'Pontifícia Universidade Católica de Minas Gerais (PUC Minas)',
  'Universidade Presbiteriana Mackenzie',
  'Fundação Getulio Vargas (FGV)',
  'Insper',
  'Universidade Anhembi Morumbi',
  'Universidade Cruzeiro do Sul',
  'Universidade Nove de Julho (UNINOVE)',
  'Centro Universitário SENAC',
  'Centro Universitário SENAI',
  'Universidade Estácio de Sá',
  'Universidade Paulista (UNIP)'
];

/**
 * Lista padrão de Cursos.
 */
const COURSES = [
  'Análise e Desenvolvimento de Sistemas',
  'Ciência da Computação',
  'Engenharia de Software',
  'Engenharia da Computação',
  'Sistemas de Informação',
  'Tecnologia da Informação',
  'Segurança da Informação',
  'Administração',
  'Ciências Contábeis',
  'Economia',
  'Direito',
  'Medicina',
  'Enfermagem',
  'Psicologia',
  'Odontologia',
  'Farmácia',
  'Arquitetura e Urbanismo',
  'Engenharia Civil',
  'Engenharia Mecânica',
  'Engenharia Elétrica',
  'Engenharia de Produção',
  'Marketing',
  'Publicidade e Propaganda',
  'Jornalismo',
  'Design Gráfico',
  'Logística',
  'Recursos Humanos',
  'Gestão Comercial',
  'Gestão Financeira',
  'Pedagogia'
];

/**
 * Retorna uma Instituição de Ensino.
 *
 * @returns {string} Nome da instituição.
 * @example
 * genEducationInstitution() // "Universidade de São Paulo (USP)"
 */
export function genEducationInstitution(): string {
  return pickRandom(INSTITUTIONS);
}

/**
 * Retorna um Curso.
 *
 * @returns {string} Nome do curso.
 * @example
 * genEducationCourse() // "Análise e Desenvolvimento de Sistemas"
 */
export function genEducationCourse(): string {
  return pickRandom(COURSES);
}

/** Lista de níveis de formação. */
const LEVELS = [
  'Ensino Fundamental','Ensino Médio','Curso Técnico','Tecnólogo',
  'Graduação','Licenciatura','Bacharelado','Pós-Graduação',
  'MBA','Especialização','Mestrado','Doutorado','Pós-Doutorado'
];

/** Situações acadêmicas possíveis. */
const STATUS = [
  'Cursando','Concluído','Trancado','Cancelado','Transferido','Em andamento'
];

/** Períodos de estudo. */
const PERIODS = ['Manhã','Tarde','Noite','Integral','EAD'];

/**
 * Representa um registro acadêmico completo.
 */
export interface EducationData {
  institution: string;
  course: string;
  level: string;
  status: string;
  semester: string;
  year: number;
  period: string;
}

/**
 * Gera um nível de formação.
 *
 * @returns {string} Nível de formação.
 * @example
 * genEducationLevel() // "Graduação"
 */
export function genEducationLevel(): string {
  return pickRandom(LEVELS);
}

/**
 * Gera um status acadêmico.
 *
 * @returns {string} Status acadêmico.
 * @example
 * genEducationStatus() // "Cursando"
 */
export function genEducationStatus(): string {
  return pickRandom(STATUS);
}

/**
 * Gera um período de estudo.
 *
 * @returns {string} Período acadêmico.
 * @example
 * genEducationPeriod() // "Manhã"
 */
export function genEducationPeriod(): string {
  return pickRandom(PERIODS);
}

/**
 * Gera um semestre entre 1º e 12º.
 *
 * @returns {string} Semestre no formato ordinal seguido de "Semestre".
 * @example
 * genEducationSemester() // "3º Semestre"
 */
export function genEducationSemester(): string {
  return `${randInt(1,12)}º Semestre`;
}

/**
 * Gera um ano acadêmico aleatório entre 2000 e o ano atual.
 *
 * @returns {number} Ano acadêmico.
 * @example
 * genEducationYear() // 2026
 */
export function genEducationYear(): number {
  return randInt(2000, new Date().getFullYear());
}

/**
 * Gera um registro acadêmico completo.
 *
 * @returns {EducationData} Objeto contendo todos os dados acadêmicos.
 * @example
 * genEducation()
 * // { institution: "Universidade de São Paulo (USP)", course: "Direito", ... }
 */
export function genEducation(): EducationData {
  return {
    institution: genEducationInstitution(),
    course: genEducationCourse(),
    level: genEducationLevel(),
    status: genEducationStatus(),
    semester: genEducationSemester(),
    year: genEducationYear(),
    period: genEducationPeriod()
  };
}