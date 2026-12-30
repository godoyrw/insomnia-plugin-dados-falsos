/**
 * Registro público das template tags expostas ao Insomnia.
 *
 * Este módulo centraliza o catálogo do plugin Dados Falsos e conecta cada
 * tag a um gerador específico. O array exportado `templateTags` é consumido
 * pelo ponto de entrada do plugin para disponibilizar os recursos na
 * interface do Insomnia.
 *
 * Cada entrada do array define um identificador, um nome exibido, uma
 * descrição, argumentos opcionais e a função responsável por gerar o valor.
 *
 * @module constants/templateTags
 * @description Catálogo de tags públicas do plugin.
 */

import { TemplateTag, TemplateTagArg } from '../types';
import { genLista, MAX_LISTA } from '../utils';

// Importa geradores de identidade (nomes e dados demográficos)
import {
  genFirstName,
  genLastName,
  genFullName,
  genNickname,
  genGender,
  genBirthdate,
  genAge,
  genUsername
} from '../generators/identity';
import { genConsentimentoLgpd } from '../generators/consentimentoLgpd';

// Importa geradores de documentos de identificação
import { genCpf } from '../generators/cpf';
import { genCnpj } from '../generators/cnpj';
import { genCnh } from '../generators/cnh';
import { genRg } from '../generators/rg';
import { genPassaporte } from '../generators/passaporte';
import { genCtps } from '../generators/ctps';
import { genCin } from '../generators/cin';
import { genNumeroProcesso } from '../generators/numeroProcesso';

// Importa geradores de contato
import {
  genEmail,
  genEmailExample,
  genPhone,
  genCellphone,
  genWhatsapp
} from '../generators/contact';

// Importa geradores de endereço
import {
  genCep,
  genStreet,
  genAddressNumber,
  genAddress,
  genComplement,
  genNeighborhood,
  genCity,
  genStateUf,
  genTimezone,
  genEnderecoCompleto
} from '../generators/address';
import { UF } from './locations';

// Importa geradores de empresa
import {
  genCompanyName,
  genCompanyFantasyName,
  genCorporateEmail,
  genPosition,
  genDepartment,
  genSalary,
  genWorkHours,
  genContractType,
  genEmployeeId,
  genAdmissionDate
} from '../generators/company';

// Importa geradores de financeiro
import {
  genCurrency,
  genAmount,
  genPaymentPlan,
  genPaymentStatus,
  genCoupon
} from '../generators/financial';

// Importa geradores de data e hora
import {
  genDatetimeIso
} from '../generators/datetime';

// Importa geradores de identificadores
import {
  genUuid,
  genUlid,
  genIdempotencyKey,
  genApiKey,
  genJwtToken,
  genPassword,
  genSha256Hash
} from '../generators/identifiers';

// Importa geradores de utilitários HTTP e APIs
import {
  genAccept,
  genAcceptLanguage,
  genAuthorizationBearer,
  genCacheControl,
  genContentType,
  genCorrelationId,
  genHttpIdempotencyKey,
  genHttpMethod,
  genHttpStatus,
  genUserAgent
} from '../generators/http';

// Importa geradores de conteúdo
import {
  genHexColor,
  genBoolean,
  genContentTitle,
  genContentDescription,
  genLongText,
  genEmoji
} from '../generators/content';

// Importa geradores de e-commerce
import {
  genSku,
  genEan,
  genOrderId,
  genOrderStatus,
  genQuantity,
  genShippingType
} from '../generators/ecommerce';

// Importa geradores de geolocalização
import {
  genLatitude,
  genLongitude,
  genIpv4,
  genIpv6
} from '../generators/geo';

// Importa geradores de países
import {
  genCountryName,
  genCountryCode,
  genCountryPhoneCode,
  genCountryCurrency,
  genCountryFull
} from '../generators/countries';

// Importa geradores de saúde
import {
  genBloodType
} from '../generators/bloodType';
import {
  genHealthPlan
} from '../generators/healthPlan';
import {
  genAllergy
} from '../generators/allergy';
import {
  genMedicalRecordNumber
} from '../generators/medicalRecordNumber';
import {
  genCNS
} from '../generators/cns';
import {
  genProfessionalRegistration
} from '../generators/professionalRegistration';

// Importa gerador de PIS/PASEP
import {
  genPIS
} from '../generators/pis';

// Importa gerador de Título de Eleitor
import {
  genTituloEleitor
} from '../generators/tituloEleitor';

// Importa geradores veiculares
import {
  genChassi,
  genPlaca,
  genPlacaAntiga,
  genPlacaMercosul,
  genRenavam
} from '../generators/vehicle';

// Importa geradores fiscais
import { genChaveNfe } from '../generators/nfe';
import { genInscricaoEstadual } from '../generators/inscricaoEstadual';

// Importa geradores bancários
import { genAgencia, genCodigoBanco, genConta, genTipoConta } from '../generators/bancario';
import {
  genBoletoCompleto,
  genCodigoBarrasBoleto,
  genLinhaDigitavelBoleto
} from '../generators/boleto';
import {
  genChavePixCpf,
  genChavePixEmail,
  genChavePixTelefone,
  genPixAleatoria,
  genPixCopiaECola
} from '../generators/pix';

// Importa geradores de educação
import {
  genEducationInstitution,
  genEducationCourse,
  genEducationLevel,
  genEducationStatus,
  genEducationPeriod,
  genEducationSemester,
  genEducationYear,
  genEducation
} from '../generators/education';

// Importa geradores de cartão de crédito
import {
  genNumeroCartao,
  genBandeiraCartao,
  genCvv,
  genValidadeCartao,
  genCartaoCompleto
} from '../generators/creditCard';

/** Argumento das tags que geram listas; deve ser sempre o último da tag. */
const ARG_QUANTIDADE: TemplateTagArg = {
  displayName: `Quantidade (1 a ${MAX_LISTA})`,
  type: 'string',
  defaultValue: '1'
};

/**
 * Array de template tags exportado para o Insomnia
 * Contém todas as 128 tags organizadas por categoria
 */
export const templateTags: TemplateTag[] = [
  // ========================================================================
  // IDENTIDADE
  // ========================================================================
  /**
   * Tags de identidade, documentos e dados demográficos.
   * Inclui nomes completos, apelidos, CPF/CNPJ, nascimento, gênero e título de eleitor.
   */
  {
    name: 'nomeCompleto',
    displayName: 'dados-falsos → nomeCompleto',
    description: 'Nome completo',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genFullName, quantidade)
  },
  {
    name: 'primeiroNome',
    displayName: 'dados-falsos → primeiroNome',
    description: 'Primeiro nome',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genFirstName, quantidade)
  },
  {
    name: 'sobrenome',
    displayName: 'dados-falsos → sobrenome',
    description: 'Sobrenome',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genLastName, quantidade)
  },
  {
    name: 'nomeSocial',
    displayName: 'dados-falsos → nomeSocial',
    description: 'Nome social / apelido',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genNickname, quantidade)
  },
  {
    name: 'usuario',
    displayName: 'dados-falsos → usuario',
    description: 'Usuário',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genUsername, quantidade)
  },
  {
    name: 'nomeUsuario',
    displayName: 'dados-falsos → nomeUsuario',
    description: 'Nome de usuário',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genUsername, quantidade)
  },
  {
    name: 'cpf',
    displayName: 'dados-falsos → cpf',
    description: 'CPF válido',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genCpf, quantidade)
  },
  {
    name: 'cnpj',
    displayName: 'dados-falsos → cnpj',
    description: 'CNPJ válido (alfanumérico 2026 ou numérico tradicional)',
    args: [
      {
        displayName: 'Formato',
        type: 'enum',
        options: [
          { displayName: 'Alfanumérico (2026)', value: 'alfanumerico' },
          { displayName: 'Numérico tradicional', value: 'numerico' }
        ],
        defaultValue: 'alfanumerico'
      },
      ARG_QUANTIDADE
    ],
    run: async (_context, formato, quantidade) => genLista(() => genCnpj(formato !== 'numerico'), quantidade)
  },
  {
    name: 'cnh',
    displayName: 'dados-falsos → cnh',
    description: 'CNH válida com 11 dígitos',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genCnh, quantidade)
  },
  {
    name: 'rg',
    displayName: 'dados-falsos → rg',
    description: 'RG válido',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genRg, quantidade)
  },
  {
    name: 'numeroProcesso',
    displayName: 'dados-falsos → numeroProcesso',
    description: 'Número de processo judicial sintético no padrão CNJ com DV módulo 97',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genNumeroProcesso, quantidade)
  },
  {
    name: 'passaporte',
    displayName: 'dados-falsos → passaporte',
    description: 'Número sintético de passaporte (apenas estrutural)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genPassaporte, quantidade)
  },
  {
    name: 'ctps',
    displayName: 'dados-falsos → ctps',
    description: 'Identificador sintético da CTPS Digital (CPF)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genCtps, quantidade)
  },
  {
    name: 'cin',
    displayName: 'dados-falsos → cin',
    description: 'Número sintético da Carteira de Identidade Nacional (CPF)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genCin, quantidade)
  },
  {
    name: 'dataNascimento',
    displayName: 'dados-falsos → dataNascimento',
    description: 'Data de nascimento',
    args: [
      {
        displayName: 'Formato',
        type: 'enum',
        options: [
          { displayName: 'YYYY-MM-DD', value: 'YYYY-MM-DD' },
          { displayName: 'DD/MM/YYYY', value: 'DD/MM/YYYY' },
          { displayName: 'YYYYMMDD', value: 'YYYYMMDD' },
          { displayName: 'ISO', value: 'ISO' }
        ],
        defaultValue: 'YYYY-MM-DD'
      }
    ],
    run: async (_context, format) => genBirthdate(typeof format === 'string' ? format : undefined)
  },
  {
    name: 'idade',
    displayName: 'dados-falsos → idade',
    description: 'Idade atual entre 18 e 70 anos',
    args: [],
    run: async () => genAge()
  },
  {
    name: 'genero',
    displayName: 'dados-falsos → genero',
    description: 'Gênero / pronome',
    args: [],
    run: async () => genGender()
  },
  {
    name: 'instituicaoEnsino',
    displayName: 'dados-falsos → instituicaoEnsino',
    description: 'Instituição de ensino',
    args: [],
    run: async () => genEducationInstitution()
  },
  {
    name: 'curso',
    displayName: 'dados-falsos → curso',
    description: 'Curso acadêmico',
    args: [],
    run: async () => genEducationCourse()
  },
  {
    name: 'nivelFormacao',
    displayName: 'dados-falsos → nivelFormacao',
    description: 'Nível de formação acadêmica',
    args: [],
    run: async () => genEducationLevel()
  },
  {
    name: 'statusAcademico',
    displayName: 'dados-falsos → statusAcademico',
    description: 'Status acadêmico',
    args: [],
    run: async () => genEducationStatus()
  },
  {
    name: 'periodoAcademico',
    displayName: 'dados-falsos → periodoAcademico',
    description: 'Período de estudo',
    args: [],
    run: async () => genEducationPeriod()
  },
  {
    name: 'semestreAcademico',
    displayName: 'dados-falsos → semestreAcademico',
    description: 'Semestre acadêmico',
    args: [],
    run: async () => genEducationSemester()
  },
  {
    name: 'anoAcademico',
    displayName: 'dados-falsos → anoAcademico',
    description: 'Ano acadêmico',
    args: [],
    run: async () => genEducationYear().toString()
  },
  {
    name: 'registroAcademico',
    displayName: 'dados-falsos → registroAcademico',
    description: 'Registro acadêmico em JSON com nível, semestre, ano e período coerentes com o curso e o status',
    args: [],
    run: async () => JSON.stringify(genEducation())
  },
  {
    name: 'tituloEleitor',
    displayName: 'dados-falsos → tituloEleitor',
    description: 'Título de Eleitor válido',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genTituloEleitor, quantidade)
  },

  // ========================================================================
  // PRIVACIDADE E LGPD
  // ========================================================================
  {
    name: 'consentimentoLgpd',
    displayName: 'dados-falsos → consentimentoLgpd',
    description: 'Registro JSON sintético para testes; não representa consentimento legal válido',
    args: [],
    run: async () => JSON.stringify(genConsentimentoLgpd())
  },

  // ========================================================================
  // CONTATO
  // ========================================================================
  /**
   * Tags de contato e comunicação.
   * Inclui e-mails, telefones, celulares e WhatsApp.
   */
  {
    name: 'email',
    displayName: 'dados-falsos → email',
    description: 'Email aleatório',
    args: [{ displayName: 'Domínio', type: 'string', defaultValue: '' }, ARG_QUANTIDADE],
    run: async (_context, domain, quantidade) => genLista(
      () => genEmail(typeof domain === 'string' ? domain : undefined),
      quantidade
    )
  },
  {
    name: 'emailExemplo',
    displayName: 'dados-falsos → emailExemplo',
    description: 'Email de exemplo',
    args: [],
    run: async () => genEmailExample()
  },
  {
    name: 'telefone',
    displayName: 'dados-falsos → telefone',
    description: 'Telefone fixo',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genPhone, quantidade)
  },
  {
    name: 'celular',
    displayName: 'dados-falsos → celular',
    description: 'Celular',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genCellphone, quantidade)
  },
  {
    name: 'whatsapp',
    displayName: 'dados-falsos → whatsapp',
    description: 'WhatsApp',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genWhatsapp, quantidade)
  },

  // ========================================================================
  // ENDEREÇO
  // ========================================================================
  /**
   * Tags relacionadas a endereços brasileiros.
   * Incluem CEP, logradouro, número, complemento, bairro, cidade, estado e endereço completo.
   */
  {
    name: 'cep',
    displayName: 'dados-falsos → cep',
    description: 'CEP',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genCep, quantidade)
  },
  {
    name: 'logradouro',
    displayName: 'dados-falsos → logradouro',
    description: 'Logradouro',
    args: [],
    run: async () => genStreet()
  },
  {
    name: 'numero',
    displayName: 'dados-falsos → numero',
    description: 'Número do endereço',
    args: [],
    run: async () => genAddressNumber()
  },
  {
    name: 'complemento',
    displayName: 'dados-falsos → complemento',
    description: 'Complemento',
    args: [],
    run: async () => genComplement()
  },
  {
    name: 'endereco',
    displayName: 'dados-falsos → endereco',
    description: 'Endereço (somente logradouro)',
    args: [],
    run: async () => genStreet()
  },
  {
    name: 'enderecoNumero',
    displayName: 'dados-falsos → endereco → numero',
    description: 'Endereço completo com número',
    args: [],
    run: async () => genAddress()
  },
  {
    name: 'bairro',
    displayName: 'dados-falsos → bairro',
    description: 'Bairro',
    args: [],
    run: async () => genNeighborhood()
  },
  {
    name: 'cidade',
    displayName: 'dados-falsos → cidade',
    description: 'Cidade',
    args: [],
    run: async () => genCity()
  },
  {
    name: 'estado',
    displayName: 'dados-falsos → estado',
    description: 'Estado (UF)',
    args: [],
    run: async () => genStateUf()
  },
  {
    name: 'enderecoCompleto',
    displayName: 'dados-falsos → enderecoCompleto',
    description: 'Endereço em JSON com cidade, UF e CEP relacionados',
    args: [
      {
        displayName: 'UF',
        type: 'enum',
        options: [
          { displayName: 'Aleatória', value: '' },
          ...UF.map(sigla => ({ displayName: sigla, value: sigla }))
        ],
        defaultValue: ''
      }
    ],
    run: async (_context, uf) => JSON.stringify(genEnderecoCompleto(String(uf ?? '')))
  },

  // ========================================================================
  // EMPRESA E TRABALHO
  // ========================================================================
  /**
   * Tags de representação e organização empresarial.
   * Inclui dados da empresa, cargo, departamento e informações sintéticas de RH.
   */
  {
    name: 'razaoSocial',
    displayName: 'dados-falsos → razaoSocial',
    description: 'Razão social',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genCompanyName, quantidade)
  },
  {
    name: 'nomeFantasia',
    displayName: 'dados-falsos → nomeFantasia',
    description: 'Nome fantasia',
    args: [],
    run: async () => genCompanyFantasyName()
  },
  {
    name: 'emailCorporativo',
    displayName: 'dados-falsos → emailCorporativo',
    description: 'E-mail corporativo',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genCorporateEmail, quantidade)
  },
  {
    name: 'cargo',
    displayName: 'dados-falsos → cargo',
    description: 'Cargo',
    args: [],
    run: async () => genPosition()
  },
  {
    name: 'departamento',
    displayName: 'dados-falsos → departamento',
    description: 'Departamento',
    args: [],
    run: async () => genDepartment()
  },
  {
    name: 'salario',
    displayName: 'dados-falsos → salario',
    description: 'Salário mensal sintético em reais (R$ 1.500,00 a R$ 30.000,00)',
    args: [],
    run: async () => genSalary()
  },
  {
    name: 'cargaHoraria',
    displayName: 'dados-falsos → cargaHoraria',
    description: 'Carga horária semanal sintética em horas',
    args: [],
    run: async () => genWorkHours()
  },
  {
    name: 'tipoContrato',
    displayName: 'dados-falsos → tipoContrato',
    description: 'Tipo de contrato de trabalho sintético',
    args: [],
    run: async () => genContractType()
  },
  {
    name: 'matriculaFuncional',
    displayName: 'dados-falsos → matriculaFuncional',
    description: 'Matrícula funcional sintética',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genEmployeeId, quantidade)
  },
  {
    name: 'dataAdmissao',
    displayName: 'dados-falsos → dataAdmissao',
    description: 'Data de admissão sintética no formato ISO',
    args: [],
    run: async () => genAdmissionDate()
  },

  // ========================================================================
  // FINANCEIRO
  // ========================================================================
  /**
   * Tags financeiras e comerciais básicas.
   * Inclui moeda, valores, planos, status de pagamento e cupons.
   */
  {
    name: 'moeda',
    displayName: 'dados-falsos → moeda',
    description: 'Moeda',
    args: [],
    run: async () => genCurrency()
  },
  {
    name: 'valor',
    displayName: 'dados-falsos → valor',
    description: 'Valor',
    args: [],
    run: async () => genAmount()
  },
  {
    name: 'plano',
    displayName: 'dados-falsos → plano',
    description: 'Plano',
    args: [],
    run: async () => genPaymentPlan()
  },
  {
    name: 'cupom',
    displayName: 'dados-falsos → cupom',
    description: 'Cupom',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genCoupon, quantidade)
  },
  {
    name: 'statusPagamento',
    displayName: 'dados-falsos → statusPagamento',
    description: 'Status pagamento',
    args: [],
    run: async () => genPaymentStatus()
  },

  // ========================================================================
  // DATAS E TEMPO
  // ========================================================================
  /**
   * Tags de data, hora e fuso horário.
   * Facilita a geração de timestamps e valores temporais sintéticos.
   */
  {
    name: 'datetimeIso',
    displayName: 'dados-falsos → datetimeIso',
    description: 'Data e hora ISO',
    args: [],
    run: async () => genDatetimeIso()
  },
  {
    name: 'timezone',
    displayName: 'dados-falsos → timezone',
    description: 'Fuso horário',
    args: [],
    run: async () => genTimezone()
  },

  // ========================================================================
  // IDENTIFICADORES E SEGURANÇA
  // ========================================================================
  /**
   * Tags de identificação e segurança.
   * Inclui UUIDs, ULIDs, chaves, tokens, senhas e hashes.
   */
  {
    name: 'uuid',
    displayName: 'dados-falsos → uuid',
    description: 'Identificador único (UUID v4)',
    // O Insomnia tem uma tag nativa `uuid`. Sem prioridade menor que a dela, o editor
    // usa a definição nativa e marca `{% uuid %}` como erro.
    priority: -1,
    args: [ARG_QUANTIDADE],
    // 'v4' e 'v1' são os argumentos que o Insomnia insere pela tag nativa.
    run: async (_context, quantidade) =>
      genLista(genUuid, quantidade === 'v4' || quantidade === 'v1' ? 1 : quantidade)
  },
  {
    name: 'ulid',
    displayName: 'dados-falsos → ulid',
    description: 'Identificador único (ULID)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genUlid, quantidade)
  },
  {
    name: 'chaveIdempotencia',
    displayName: 'dados-falsos → chaveIdempotencia',
    description: 'Chave de Idempotência',
    args: [],
    run: async () => genIdempotencyKey()
  },
  {
    name: 'chaveApi',
    displayName: 'dados-falsos → chaveApi',
    description: 'Chave de API',
    args: [],
    run: async () => genApiKey()
  },
  {
    name: 'tokenJwt',
    displayName: 'dados-falsos → tokenJwt',
    description: 'JWT estrutural sintético — sem assinatura criptográfica válida',
    args: [],
    run: async () => genJwtToken()
  },
  {
    name: 'senha',
    displayName: 'dados-falsos → senha',
    description: 'Senha forte',
    args: [],
    run: async () => genPassword()
  },
  {
    name: 'hashSha256',
    displayName: 'dados-falsos → hashSha256',
    description: 'Hash SHA256',
    args: [],
    run: async () => genSha256Hash()
  },

  // ========================================================================
  // HTTP E APIs
  // ========================================================================
  {
    name: 'statusHttp',
    displayName: 'dados-falsos → statusHttp',
    description: 'Status HTTP comum',
    args: [],
    run: async () => genHttpStatus()
  },
  {
    name: 'metodoHttp',
    displayName: 'dados-falsos → metodoHttp',
    description: 'Método HTTP',
    args: [],
    run: async () => genHttpMethod()
  },
  {
    name: 'contentType',
    displayName: 'dados-falsos → contentType',
    description: 'Valor comum para Content-Type',
    args: [],
    run: async () => genContentType()
  },
  {
    name: 'accept',
    displayName: 'dados-falsos → accept',
    description: 'Valor comum para Accept',
    args: [],
    run: async () => genAccept()
  },
  {
    name: 'acceptLanguage',
    displayName: 'dados-falsos → acceptLanguage',
    description: 'Valor comum para Accept-Language',
    args: [],
    run: async () => genAcceptLanguage()
  },
  {
    name: 'cacheControl',
    displayName: 'dados-falsos → cacheControl',
    description: 'Valor comum para Cache-Control',
    args: [],
    run: async () => genCacheControl()
  },
  {
    name: 'userAgent',
    displayName: 'dados-falsos → userAgent',
    description: 'User-Agent de navegador ou cliente HTTP',
    args: [],
    run: async () => genUserAgent()
  },
  {
    name: 'authorizationBearer',
    displayName: 'dados-falsos → authorizationBearer',
    description: 'Authorization Bearer com JWT estrutural sintético — não utilizar para autenticação',
    args: [],
    run: async () => genAuthorizationBearer()
  },
  {
    name: 'correlationId',
    displayName: 'dados-falsos → correlationId',
    description: 'ID de correlação UUID v4',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genCorrelationId, quantidade)
  },
  {
    name: 'idempotencyKey',
    displayName: 'dados-falsos → idempotencyKey',
    description: 'Chave de idempotência UUID v4',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genHttpIdempotencyKey, quantidade)
  },

  // ========================================================================
  // CONTEÚDO / TEXTO
  // ========================================================================
  /**
   * Tags para geração de conteúdo textual e utilitário.
   * Inclui títulos, descrições, textos longos e emojis.
   */
  {
    name: 'titulo',
    displayName: 'dados-falsos → titulo',
    description: 'Título',
    args: [],
    run: async () => genContentTitle()
  },
  {
    name: 'descricao',
    displayName: 'dados-falsos → descricao',
    description: 'Descrição',
    args: [],
    run: async () => genContentDescription()
  },
  {
    name: 'textoLongo',
    displayName: 'dados-falsos → textoLongo',
    description: 'Observação longa',
    args: [],
    run: async () => genLongText()
  },
  {
    name: 'emoji',
    displayName: 'dados-falsos → emoji',
    description: 'Emoji',
    args: [],
    run: async () => genEmoji()
  },

  // ========================================================================
  // E-COMMERCE / PEDIDOS
  // ========================================================================
  /**
   * Tags voltadas a comércio eletrônico e pedidos.
   * Inclui SKU, EAN, pedidos, status, quantidade e frete.
   */
  {
    name: 'sku',
    displayName: 'dados-falsos → sku',
    description: 'Código de produto (SKU)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genSku, quantidade)
  },
  {
    name: 'ean',
    displayName: 'dados-falsos → ean',
    description: 'Código de barras (EAN)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genEan, quantidade)
  },
  {
    name: 'pedido',
    displayName: 'dados-falsos → pedido',
    description: 'Pedido',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genOrderId, quantidade)
  },
  {
    name: 'statusPedido',
    displayName: 'dados-falsos → statusPedido',
    description: 'Status pedido',
    args: [],
    run: async () => genOrderStatus()
  },
  {
    name: 'quantidade',
    displayName: 'dados-falsos → quantidade',
    description: 'Quantidade',
    args: [],
    run: async () => genQuantity()
  },
  {
    name: 'frete',
    displayName: 'dados-falsos → frete',
    description: 'Frete',
    args: [],
    run: async () => genShippingType()
  },

  // ========================================================================
  // GEO E REDE
  // ========================================================================
  /**
   * Tags para geolocalização e rede.
   * Inclui coordenadas geográficas e endereços IP.
   */
  {
    name: 'latitude',
    displayName: 'dados-falsos → latitude',
    description: 'Latitude',
    args: [],
    run: async () => genLatitude()
  },
  {
    name: 'longitude',
    displayName: 'dados-falsos → longitude',
    description: 'Longitude',
    args: [],
    run: async () => genLongitude()
  },
  {
    name: 'ipv4',
    displayName: 'dados-falsos → ipv4',
    description: 'Endereço IP v4',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genIpv4, quantidade)
  },
  {
    name: 'ipv6',
    displayName: 'dados-falsos → ipv6',
    description: 'Endereço IP v6',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genIpv6, quantidade)
  },

  // ========================================================================
  // CORES E UTILITÁRIOS
  // ========================================================================
  /**
   * Tags utilitárias para valores simples.
   * Inclui cores hexadecimais e booleanos.
   */
  {
    name: 'corHex',
    displayName: 'dados-falsos → corHex',
    description: 'Cor hexadecimal',
    args: [],
    run: async () => genHexColor()
  },
  {
    name: 'booleano',
    displayName: 'dados-falsos → booleano',
    description: 'Booleano',
    args: [],
    run: async () => genBoolean()
  },

  // ========================================================================
  // PAÍSES DO MUNDO
  // ========================================================================
  /**
   * Tags de contexto internacional.
   * Inclui nomes, códigos, códigos de telefone e moedas de países.
   */
  {
    name: 'pais',
    displayName: 'dados-falsos → pais',
    description: 'Nome do país',
    args: [],
    run: async () => genCountryName()
  },
  {
    name: 'codigoPais',
    displayName: 'dados-falsos → codigoPais',
    description: 'Código ISO do país',
    args: [],
    run: async () => genCountryCode()
  },
  {
    name: 'codigoTelefonePais',
    displayName: 'dados-falsos → codigoTelefonePais',
    description: 'Código de telefone do país',
    args: [],
    run: async () => genCountryPhoneCode()
  },
  {
    name: 'moedaPais',
    displayName: 'dados-falsos → moedaPais',
    description: 'Moeda do país',
    args: [],
    run: async () => genCountryCurrency()
  },
  {
    name: 'paisCompleto',
    displayName: 'dados-falsos → paisCompleto',
    description: 'Dados completos do país',
    args: [],
    run: async () => JSON.stringify(genCountryFull())
  },
  // ========================================================================
  // SAÚDE
  // ========================================================================
  /**
   * Tags relacionadas a dados de saúde.
   * Inclui tipos sanguíneos, prontuários, CNS, PIS e convênios.
   */
  {
    name: 'tipoSanguineo',
    displayName: 'dados-falsos → tipoSanguineo',
    description: 'Tipo sanguíneo',
    args: [],
    run: async () => genBloodType()
  },
  {
    name: 'numeroProntuario',
    displayName: 'dados-falsos → numeroProntuario',
    description: 'Número de prontuário médico',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genMedicalRecordNumber, quantidade)
  },
  {
    name: 'numeroCNS',
    displayName: 'dados-falsos → numeroCNS',
    description: 'Número do Cartão Nacional de Saúde (CNS)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genCNS, quantidade)
  },
  {
    name: 'pis',
    displayName: 'dados-falsos → pis',
    description: 'Número do PIS/PASEP válido (11 dígitos com DV)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genPIS, quantidade)
  },
  {
    name: 'convenio',
    displayName: 'dados-falsos → convenio',
    description: 'Nome de convênio de saúde',
    args: [],
    run: async () => genHealthPlan()
  },
  {
    name: 'alergia',
    displayName: 'dados-falsos → alergia',
    description: 'Alergia',
    args: [],
    run: async () => genAllergy()
  },
  {
    name: 'conselhoProfissional',
    displayName: 'dados-falsos → conselhoProfissional',
    description: 'Número do conselho profissional (CRM, CREA, OAB, etc.)',
    args: [
      {
        displayName: 'Tipo de conselho',
        type: 'enum',
        options: [
          { displayName: 'Qualquer (aleatório)', value: '' },
          { displayName: 'CRM (Medicina)', value: 'CRM' },
          { displayName: 'CREA (Engenharia)', value: 'CREA' },
          { displayName: 'OAB (Direito)', value: 'OAB' },
          { displayName: 'CRO (Odontologia)', value: 'CRO' },
          { displayName: 'COREN (Enfermagem)', value: 'COREN' }
        ],
        defaultValue: ''
      }
    ],
    run: async (_context, tipo) => genProfessionalRegistration(typeof tipo === 'string' ? tipo : undefined)
  },

  // ========================================================================
  // VEICULAR
  // ========================================================================
  /**
   * Tags de veículos e placas brasileiras.
   * Inclui placas antigas, Mercosul e variações.
   */
  {
    name: 'placa',
    displayName: 'dados-falsos → placa',
    description: 'Placa veicular brasileira (antiga ou Mercosul, aleatório)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genPlaca, quantidade)
  },
  {
    name: 'placaAntiga',
    displayName: 'dados-falsos → placaAntiga',
    description: 'Placa veicular formato antigo (AAA9999)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genPlacaAntiga, quantidade)
  },
  {
    name: 'placaMercosul',
    displayName: 'dados-falsos → placaMercosul',
    description: 'Placa veicular formato Mercosul (AAA9A99)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genPlacaMercosul, quantidade)
  },
  {
    name: 'renavam',
    displayName: 'dados-falsos → renavam',
    description: 'RENAVAM com 11 dígitos e DV válido',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genRenavam, quantidade)
  },
  {
    name: 'chassi',
    displayName: 'dados-falsos → chassi',
    description: 'Chassi (VIN) de 17 caracteres de montadora brasileira, com DV na posição 9',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genChassi, quantidade)
  },

  // ========================================================================
  // FISCAL
  // ========================================================================
  /**
   * Tags de documentos fiscais.
   * Inclui chave de acesso de NF-e/NFC-e e inscrição estadual por UF.
   */
  {
    name: 'chaveNfe',
    displayName: 'dados-falsos → chaveNfe',
    description: 'Chave de acesso de NF-e ou NFC-e com 44 dígitos e DV válido (nota inexistente)',
    args: [
      {
        displayName: 'UF',
        type: 'enum',
        options: [
          { displayName: 'Aleatória', value: '' },
          ...UF.map(sigla => ({ displayName: sigla, value: sigla }))
        ],
        defaultValue: ''
      },
      {
        displayName: 'Modelo',
        type: 'enum',
        options: [
          { displayName: 'Aleatório', value: '' },
          { displayName: '55 — NF-e', value: '55' },
          { displayName: '65 — NFC-e', value: '65' }
        ],
        defaultValue: ''
      },
      ARG_QUANTIDADE
    ],
    run: async (_context, uf, modelo, quantidade) => genLista(
      () => genChaveNfe(String(uf ?? ''), String(modelo ?? '')),
      quantidade
    )
  },
  {
    name: 'inscricaoEstadual',
    displayName: 'dados-falsos → inscricaoEstadual',
    description: 'Inscrição estadual com DV válido pelas regras da UF, somente dígitos',
    args: [
      {
        displayName: 'UF',
        type: 'enum',
        options: [
          { displayName: 'Aleatória', value: '' },
          ...UF.map(sigla => ({ displayName: sigla, value: sigla }))
        ],
        defaultValue: ''
      },
      ARG_QUANTIDADE
    ],
    run: async (_context, uf, quantidade) => genLista(() => genInscricaoEstadual(String(uf ?? '')), quantidade)
  },

  // ========================================================================
  // BANCÁRIO
  // ========================================================================
  /**
   * Tags de dados bancários sintéticos.
   * Inclui agência, conta e chave Pix.
   */
  {
    name: 'agencia',
    displayName: 'dados-falsos → agencia',
    description: 'Agência bancária sintética (4 dígitos)',
    args: [],
    run: async () => genAgencia()
  },
  {
    name: 'conta',
    displayName: 'dados-falsos → conta',
    description: 'Conta bancária sintética (XXXXX-X)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genConta, quantidade)
  },
  {
    name: 'pixAleatoria',
    displayName: 'dados-falsos → pixAleatoria',
    description: 'Chave Pix Aleatória (UUID v4 — formato Banco Central)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genPixAleatoria, quantidade)
  },
  {
    name: 'codigoBanco',
    displayName: 'dados-falsos → codigoBanco',
    description: 'Banco no formato código FEBRABAN/COMPE e nome',
    args: [],
    run: async () => genCodigoBanco()
  },
  {
    name: 'tipoConta',
    displayName: 'dados-falsos → tipoConta',
    description: 'Tipo de conta bancária: corrente, poupança ou pagamento',
    args: [],
    run: async () => genTipoConta()
  },
  {
    name: 'chavePixCpf',
    displayName: 'dados-falsos → chavePixCpf',
    description: 'Chave Pix CPF válida (11 dígitos)',
    args: [],
    run: async () => genChavePixCpf()
  },
  {
    name: 'chavePixEmail',
    displayName: 'dados-falsos → chavePixEmail',
    description: 'Chave Pix de e-mail válida',
    args: [],
    run: async () => genChavePixEmail()
  },
  {
    name: 'chavePixTelefone',
    displayName: 'dados-falsos → chavePixTelefone',
    description: 'Chave Pix de telefone no formato internacional +55',
    args: [],
    run: async () => genChavePixTelefone()
  },
  {
    name: 'pixCopiaECola',
    displayName: 'dados-falsos → pixCopiaECola',
    description: 'Pix copia e cola (BR Code estático) com chave aleatória sintética e CRC16 válido',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genPixCopiaECola, quantidade)
  },
  {
    name: 'linhaDigitavel',
    displayName: 'dados-falsos → linhaDigitavel',
    description: 'Linha digitável bancária sintética (47 dígitos com DV)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genLinhaDigitavelBoleto, quantidade)
  },
  {
    name: 'codigoBarrasBoleto',
    displayName: 'dados-falsos → codigoBarrasBoleto',
    description: 'Código de barras bancário sintético (44 dígitos com DV)',
    args: [ARG_QUANTIDADE],
    run: async (_context, quantidade) => genLista(genCodigoBarrasBoleto, quantidade)
  },
  {
    name: 'boletoCompleto',
    displayName: 'dados-falsos → boletoCompleto',
    description: 'Objeto com linha digitável e código de barras correlacionados',
    args: [],
    run: async () => JSON.stringify(genBoletoCompleto())
  },

  // ========================================================================
  // CARTÃO DE CRÉDITO
  // ========================================================================
  /**
   * Tags de cartão de crédito sintético.
   * Números válidos pelo algoritmo de Luhn, com bandeira, CVV e validade.
   */
  {
    name: 'numeroCartao',
    displayName: 'dados-falsos → numeroCartao',
    description: 'Número sintético de cartão; permite gerar Luhn inválido para testes negativos',
    args: [
      {
        displayName: 'Bandeira',
        type: 'enum',
        options: [
          { displayName: 'Qualquer (aleatório)', value: '' },
          { displayName: 'Visa', value: 'Visa' },
          { displayName: 'Mastercard', value: 'Mastercard' },
          { displayName: 'Elo', value: 'Elo' },
          { displayName: 'Hipercard', value: 'Hipercard' },
          { displayName: 'American Express', value: 'American Express' }
        ],
        defaultValue: ''
      },
      {
        displayName: 'Validação de Luhn',
        type: 'enum',
        options: [
          { displayName: 'Válido (padrão)', value: 'valid' },
          { displayName: 'Inválido (teste negativo)', value: 'invalid' }
        ],
        defaultValue: 'valid'
      },
      ARG_QUANTIDADE
    ],
    run: async (_context, bandeira, luhnMode, quantidade) => genLista(
      () => genNumeroCartao(typeof bandeira === 'string' ? bandeira : undefined, luhnMode === 'invalid'),
      quantidade
    )
  },
  {
    name: 'bandeiraCartao',
    displayName: 'dados-falsos → bandeiraCartao',
    description: 'Bandeira de cartão de crédito',
    args: [],
    run: async () => genBandeiraCartao()
  },
  {
    name: 'cvv',
    displayName: 'dados-falsos → cvv',
    description: 'CVV do cartão de crédito',
    args: [
      {
        displayName: 'Bandeira',
        type: 'enum',
        options: [
          { displayName: 'Qualquer (aleatório)', value: '' },
          { displayName: 'Visa', value: 'Visa' },
          { displayName: 'Mastercard', value: 'Mastercard' },
          { displayName: 'Elo', value: 'Elo' },
          { displayName: 'Hipercard', value: 'Hipercard' },
          { displayName: 'American Express', value: 'American Express' }
        ],
        defaultValue: ''
      }
    ],
    run: async (_context, bandeira) => genCvv(typeof bandeira === 'string' ? bandeira : undefined)
  },
  {
    name: 'validadeCartao',
    displayName: 'dados-falsos → validadeCartao',
    description: 'Validade futura ou vencida, nos formatos MM/YY ou MM/YYYY',
    args: [
      {
        displayName: 'Formato',
        type: 'enum',
        options: [
          { displayName: 'MM/YY (padrão)', value: 'MM/YY' },
          { displayName: 'MM/YYYY', value: 'MM/YYYY' }
        ],
        defaultValue: 'MM/YY'
      },
      {
        displayName: 'Situação',
        type: 'enum',
        options: [
          { displayName: 'Futura (padrão)', value: 'future' },
          { displayName: 'Vencida (teste negativo)', value: 'expired' }
        ],
        defaultValue: 'future'
      }
    ],
    run: async (_context, formato, situacao) => genValidadeCartao(
      formato === 'MM/YYYY' ? 'MM/YYYY' : 'MM/YY',
      situacao === 'expired'
    )
  },
  {
    name: 'cartaoCompleto',
    displayName: 'dados-falsos → cartaoCompleto',
    description: 'Cartão sintético com titular e validade detalhada; permite cenários negativos',
    args: [
      {
        displayName: 'Bandeira',
        type: 'enum',
        options: [
          { displayName: 'Qualquer (aleatório)', value: '' },
          { displayName: 'Visa', value: 'Visa' },
          { displayName: 'Mastercard', value: 'Mastercard' },
          { displayName: 'Elo', value: 'Elo' },
          { displayName: 'Hipercard', value: 'Hipercard' },
          { displayName: 'American Express', value: 'American Express' }
        ],
        defaultValue: ''
      },
      {
        displayName: 'Validação de Luhn',
        type: 'enum',
        options: [
          { displayName: 'Válido (padrão)', value: 'valid' },
          { displayName: 'Inválido (teste negativo)', value: 'invalid' }
        ],
        defaultValue: 'valid'
      },
      {
        displayName: 'Situação da validade',
        type: 'enum',
        options: [
          { displayName: 'Futura (padrão)', value: 'future' },
          { displayName: 'Vencida (teste negativo)', value: 'expired' }
        ],
        defaultValue: 'future'
      },
      {
        displayName: 'Formato da validade',
        type: 'enum',
        options: [
          { displayName: 'MM/YY (padrão)', value: 'MM/YY' },
          { displayName: 'MM/YYYY', value: 'MM/YYYY' }
        ],
        defaultValue: 'MM/YY'
      }
    ],
    run: async (_context, bandeira, luhnMode, validadeStatus, formato) => JSON.stringify(
      genCartaoCompleto(
        typeof bandeira === 'string' ? bandeira : undefined,
        {
          luhnInvalido: luhnMode === 'invalid',
          validadeVencida: validadeStatus === 'expired',
          formatoValidade: formato === 'MM/YYYY' ? 'MM/YYYY' : 'MM/YY'
        }
      )
    )
  },
];
