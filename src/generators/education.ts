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

/** Curso de graduação e o que limita os demais campos do registro acadêmico. */
interface Course {
  name: string;
  /** Grau conferido pela graduação. */
  degree: 'Tecnólogo' | 'Bacharelado' | 'Licenciatura';
  /** Duração usual da graduação, em semestres. */
  semesters: number;
  /** Área com oferta comum de MBA. */
  mba?: boolean;
  /** Graduação vedada em EAD pelo Decreto 12.456/2025. */
  onSiteOnly?: boolean;
}

/**
 * Lista padrão de Cursos.
 *
 * As durações respeitam os mínimos da Resolução CNE/CES 2/2007 (bacharelados)
 * e a carga do catálogo de cursos superiores de tecnologia: 4 semestres para
 * 1.600 h e 5 para 2.000 h.
 */
const COURSES: readonly Course[] = [
  { name: 'Análise e Desenvolvimento de Sistemas', degree: 'Tecnólogo', semesters: 5, mba: true },
  { name: 'Ciência da Computação', degree: 'Bacharelado', semesters: 8, mba: true },
  { name: 'Engenharia de Software', degree: 'Bacharelado', semesters: 8, mba: true },
  { name: 'Engenharia da Computação', degree: 'Bacharelado', semesters: 10, mba: true },
  { name: 'Sistemas de Informação', degree: 'Bacharelado', semesters: 8, mba: true },
  { name: 'Tecnologia da Informação', degree: 'Tecnólogo', semesters: 5, mba: true },
  { name: 'Segurança da Informação', degree: 'Tecnólogo', semesters: 5, mba: true },
  { name: 'Administração', degree: 'Bacharelado', semesters: 8, mba: true },
  { name: 'Ciências Contábeis', degree: 'Bacharelado', semesters: 8, mba: true },
  { name: 'Economia', degree: 'Bacharelado', semesters: 8, mba: true },
  { name: 'Direito', degree: 'Bacharelado', semesters: 10, onSiteOnly: true },
  { name: 'Medicina', degree: 'Bacharelado', semesters: 12, onSiteOnly: true },
  { name: 'Enfermagem', degree: 'Bacharelado', semesters: 10, onSiteOnly: true },
  { name: 'Psicologia', degree: 'Bacharelado', semesters: 10, onSiteOnly: true },
  { name: 'Odontologia', degree: 'Bacharelado', semesters: 10, onSiteOnly: true },
  { name: 'Farmácia', degree: 'Bacharelado', semesters: 10 },
  { name: 'Arquitetura e Urbanismo', degree: 'Bacharelado', semesters: 10 },
  { name: 'Engenharia Civil', degree: 'Bacharelado', semesters: 10 },
  { name: 'Engenharia Mecânica', degree: 'Bacharelado', semesters: 10 },
  { name: 'Engenharia Elétrica', degree: 'Bacharelado', semesters: 10 },
  { name: 'Engenharia de Produção', degree: 'Bacharelado', semesters: 10, mba: true },
  { name: 'Marketing', degree: 'Tecnólogo', semesters: 4, mba: true },
  { name: 'Publicidade e Propaganda', degree: 'Bacharelado', semesters: 8, mba: true },
  { name: 'Jornalismo', degree: 'Bacharelado', semesters: 8 },
  { name: 'Design Gráfico', degree: 'Tecnólogo', semesters: 4 },
  { name: 'Logística', degree: 'Tecnólogo', semesters: 4, mba: true },
  { name: 'Recursos Humanos', degree: 'Tecnólogo', semesters: 4, mba: true },
  { name: 'Gestão Comercial', degree: 'Tecnólogo', semesters: 4, mba: true },
  { name: 'Gestão Financeira', degree: 'Tecnólogo', semesters: 4, mba: true },
  { name: 'Pedagogia', degree: 'Licenciatura', semesters: 8 }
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
  return pickRandom(COURSES).name;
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

/** Duração, em semestres, dos níveis de pós-graduação usados no registro. */
const POSTGRADUATE_SEMESTERS: Readonly<Record<string, number>> = {
  'Pós-Graduação': 3,
  'Especialização': 3,
  'MBA': 3,
  'Mestrado': 4,
  'Doutorado': 8
};

/**
 * Lista os níveis de formação compatíveis com um curso.
 *
 * Mestrado e doutorado ficam fora dos cursos cadastrados como tecnólogo, e o
 * MBA só aparece nas áreas de gestão, negócios e tecnologia.
 *
 * @param {Course} course - Curso sorteado
 * @returns {string[]} Níveis possíveis
 * @example
 * levelsFor(pedagogia) // ["Licenciatura", "Graduação", "Pós-Graduação", ...]
 */
function levelsFor(course: Course): string[] {
  const levels = [course.degree, 'Graduação', 'Pós-Graduação', 'Especialização'];
  if (course.mba) levels.push('MBA');
  if (course.degree !== 'Tecnólogo') levels.push('Mestrado', 'Doutorado');
  return levels;
}

/**
 * Gera um registro acadêmico completo, com campos coerentes entre si.
 *
 * O nível é compatível com o curso, e o semestre não passa da duração dele.
 * Registro concluído está no último semestre; registro em curso é do ano atual.
 * A instituição é sorteada à parte e pode não oferecer o curso.
 *
 * @returns {EducationData} Objeto contendo todos os dados acadêmicos.
 * @example
 * genEducation()
 * // { institution: "Universidade de São Paulo (USP)", course: "Direito",
 * //   level: "Bacharelado", status: "Cursando", semester: "7º Semestre", ... }
 */
export function genEducation(): EducationData {
  const course = pickRandom(COURSES);
  const level = pickRandom(levelsFor(course));
  const status = genEducationStatus();
  const postgraduateSemesters = POSTGRADUATE_SEMESTERS[level];
  const semesters = postgraduateSemesters ?? course.semesters;
  const onSiteOnly = course.onSiteOnly && postgraduateSemesters === undefined;
  const inProgress = status === 'Cursando' || status === 'Em andamento';

  return {
    institution: genEducationInstitution(),
    course: course.name,
    level,
    status,
    semester: `${status === 'Concluído' ? semesters : randInt(1, semesters)}º Semestre`,
    year: inProgress ? new Date().getFullYear() : genEducationYear(),
    period: onSiteOnly ? pickRandom(PERIODS.filter(period => period !== 'EAD')) : genEducationPeriod()
  };
}
