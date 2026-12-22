/**
 * Constantes de Localização
 * ==========================
 * Dados geográficos brasileiros: cidades, bairros, ruas, estados e fusos horários.
 * Usadas pelos geradores de endereço para criar dados realistas.
 *
 * @module constants/locations
 */

/**
 * Tipos de logradouro reconhecidos no Brasil.
 *
 * Inclui desde os mais comuns (Rua, Avenida) até variações oficiais e regionais,
 * como Viela, Travessa, Rodovia, entre outros. Esta lista é usada para compor
 * nomes de ruas completos e validar a geração de endereços.
 *
 * @constant {string[]}
 * @example
 * // Retorna um tipo aleatório
 * pickRandom(STREET_TYPES) // "Avenida"
 */
export const STREET_TYPES: string[] = [
  'Rua', 'Avenida', 'Av.', 'Alameda', 'Travessa', 'Rodovia', 'Estrada', 'Praça',
  'Largo', 'Viela', 'Beco', 'Parque', 'Viaduto', 'Marginal', 'Via', 'Passagem',
  'Galeria', 'Jardim', 'Conjunto', 'Bloco', 'Quadra', 'Sítio', 'Chácara',
  'Fazenda', 'Granja', 'Colônia', 'Núcleo', 'Residencial', 'Condomínio',
  'Pátio', 'Terreiro', 'Escadaria', 'Escadão', 'Morro', 'Ladeira', 'Ponte',
  'Trecho', 'Rotatória', 'Via Expressa', 'Transversal', 'Longitudinal',
  'Prolongamento', 'Acesso', 'Área', 'Balão', 'Cais', 'Calçada', 'Caminho',
  'Campo', 'Chapadão', 'Circular', 'Contorno', 'Corredor', 'Desvio',
  'Esplanada', 'Estação', 'Estradinha', 'Favela', 'Feira', 'Fonte', 'Ilha',
  'Loteamento', 'Mirante', 'Monumento', 'Outeiro', 'Passarela', 'Passeio',
  'Perimetral', 'Porto', 'Praia', 'Recanto', 'Rincão', 'Setor', 'Superquadra',
  'Trecho', 'Trilha', 'Vale', 'Vereda', 'Via de Acesso'
];

/**
 * Nomes de ruas e logradouros comuns no Brasil.
 *
 * A lista inclui nomes de plantas, árvores, personalidades históricas,
 * artistas, escritores, e elementos da natureza, refletindo a diversidade
 * das nomenclaturas encontradas em cidades brasileiras.
 *
 * @constant {string[]}
 * @example
 * // Retorna um nome de rua aleatório
 * pickRandom(STREET_NAMES) // "Paulista"
 */
export const STREET_NAMES: string[] = [
  'Jacarandá', 'Paineira', 'Ipê Amarelo', 'Manacá', 'Jasmim',
  'Lírio', 'Orquídea', 'Rosa', 'Violeta', 'Margarida',
  'Crisântemo', 'Hortênsia', 'Begônia', 'Azaleia', 'Magnólia',
  'Acácia', 'Angico', 'Figueira', 'Jequitibá', 'Cipreste',
  'Pinheiro', 'Carvalho', 'Oliveira', 'Palmeira', 'Mogno',
  'Cedro', 'Peroba', 'Araribá', 'Guarantã', 'Pitangueira',
  'Jabuticabeira', 'Goiabeira', 'Mangueira', 'Laranjeira', 'Limoeiro',
  'Riachuelo', 'Uruguai', 'Paraguai', 'Bolívia', 'Argentina',
  'Rui Barbosa', 'Joaquim Nabuco', 'Eusébio de Queirós', 'Visconde do Rio Branco', 'José Bonifácio',
  'Anchieta', 'São João Batista', 'São Sebastião', 'Sant\'Ana', 'Nossa Senhora Aparecida',
  'Nossa Senhora do Carmo', 'Nossa Senhora da Conceição', 'Nossa Senhora de Fátima', 'São José', 'São Pedro',
  'Cândido Portinari', 'Tarsila do Amaral', 'Anita Malfatti', 'Di Cavalcanti', 'Aleijadinho',
  'Oscar Niemeyer', 'Burle Marx', 'Villa-Lobos', 'Tom Jobim', 'Vinicius de Moraes',
  'Carlos Drummond', 'Guimarães Rosa', 'Clarice Lispector', 'Machado de Assis', 'Olavo Bilac',
  'Álvares de Azevedo', 'Casimiro de Abreu', 'Gonçalves Dias', 'José de Alencar', 'Monteiro Lobato',
  'Raul Pompeia', 'Lima Barreto', 'Aluísio Azevedo', 'Graciliano Ramos', 'Érico Veríssimo',
  'Manoel Bandeira', 'Cecília Meireles', 'Jorge Amado', 'Zélia Gattai', 'Mário de Andrade',
  'Oswald de Andrade', 'Menotti Del Picchia', 'Alcântara Machado', 'Venceslau Brás', 'Delfim Moreira',
  'Nilo Peçanha', 'Hermes da Fonseca', 'Afonso Pena', 'Francisco Glicério', 'Barão de Cotegipe',
  'Sabiá', 'Andorinha', 'Rouxinol', 'Canário', 'Beija-flor'
];

/**
 * Bairros das principais cidades brasileiras.
 *
 * A lista contém bairros conhecidos de São Paulo (capital) e algumas outras
 * cidades, com foco em nomes de bairros reais e comuns para gerar endereços
 * verossímeis.
 *
 * @constant {string[]}
 * @example
 * // Retorna um bairro aleatório
 * pickRandom(NEIGHBORHOODS) // "Vila Mariana"
 */
export const NEIGHBORHOODS: string[] = [
  // A
  'Água Branca', 'Água Rasa', 'Alto de Pinheiros', 'Anhanguera', 'Aricanduva',
  'Artur Alvim',
  // B
  'Barra Funda', 'Barragem', 'Bela Vista', 'Belém', 'Belenzinho', 'Bom Retiro',
  'Brás', 'Brasilândia', 'Butantã',
  // C
  'Cachoeirinha', 'Cambuci', 'Campo Belo', 'Campo Grande', 'Campo Limpo',
  'Cangaíba', 'Canindé', 'Capão Redondo', 'Capelinha', 'Carrão', 'Casa Verde',
  'Catumbi', 'Cerqueira César', 'Cidade Ademar', 'Cidade Dutra',
  'Cidade Jardim', 'Cidade Líder', 'Cidade Tiradentes', 'Colônia', 'Consolação',
  'Corisco', 'Cursino',
  // E
  'Engenho Velho', 'Ermelino Matarazzo',
  // F
  'Ferreira', 'Freguesia do Ó', 'Furnas',
  // G
  'Glicério', 'Grajaú', 'Granja Julieta', 'Guaianases',
  'Guarapiranga',
  // H
  'Higienópolis',
  // I
  'Iguatemi', 'Indianópolis', 'Interlagos', 'Ipiranga', 'Itaim Bibi',
  'Itaim Paulista', 'Itaquera',
  // J
  'Jabaquara', 'Jaçanã', 'Jaguara', 'Jaguaré', 'Jaraguá', 'Jardim Amália',
  'Jardim América', 'Jardim Ângela', 'Jardim Boa Vista', 'Jardim Europa',
  'Jardim Helena', 'Jardim Iva', 'Jardim Marajoara', 'Jardim Paulista',
  'Jardim São Luís', 'Jardim Vera Cruz', 'Jardim Vista Alegre',
  // L
  'Lapa', 'Liberdade', 'Limão', 'Luz',
  // M
  'Mandaqui', 'Marsilac', 'Mercado', 'Mirandópolis', 'Moema', 'Mooca',
  'Morumbi',
  // P
  'Pacaembu', 'Paraíso', 'Paraisópolis', 'Parelheiros', 'Pari',
  'Parque Continental', 'Parque do Carmo', 'Parque Vitória', 'Penha',
  'Perdizes', 'Pinheiros', 'Piraporinha', 'Planalto Paulista', 'Ponte Rasa',
  // R
  'Raposo Tavares', 'República', 'Rio Pequeno',
  // S
  'Sacomã', 'Santa Cecília', 'Santa Ifigênia', 'Santa Teresinha', 'Santana',
  'Santo Amaro', 'São Domingos', 'São Lucas', 'São Mateus',
  'São Miguel Paulista', 'São Rafael', 'Sapopemba', 'Saúde', 'Sé', 'Sumaré',
  // T
  'Tatuapé', 'Tremembé', 'Tucuruvi',
  // V
  'Vila Andrade', 'Vila Cachoeira', 'Vila Celeste', 'Vila Conceição',
  'Vila Cruzeiro', 'Vila Curuçá', 'Vila Esperança', 'Vila Formosa',
  'Vila Guilherme', 'Vila Jacuí', 'Vila Leopoldina', 'Vila Maria',
  'Vila Mariana', 'Vila Matilde', 'Vila Medeiros', 'Vila Pompeia',
  'Vila Prudente', 'Vila Rica', 'Vila Santa Isabel', 'Vila Sônia'
];

/**
 * Principais cidades brasileiras, incluindo todas as capitais e polos regionais.
 *
 * A lista contém 145 cidades, abrangendo todas as capitais estaduais e as
 * cidades mais populosas de cada região. É utilizada para gerar endereços
 * com nomes de cidades reais.
 *
 * @constant {string[]}
 * @example
 * // Retorna uma cidade aleatória
 * pickRandom(CITIES) // "Campinas"
 */
export const CITIES: string[] = [
  'Americana', 'Anápolis', 'Ananindeua', 'Aparecida de Goiânia', 'Aracaju',
  'Arapiraca', 'Araraquara', 'Atibaia', 'Bauru', 'Belém',
  'Belford Roxo', 'Belo Horizonte', 'Betim', 'Blumenau', 'Boa Vista',
  'Brasília', 'Camaçari', 'Campina Grande', 'Campinas', 'Campo Grande',
  'Campos dos Goytacazes', 'Canoas', 'Carapicuíba', 'Cariacica', 'Caruaru',
  'Cascavel', 'Caucaia', 'Caxias do Sul', 'Chapecó', 'Colombo',
  'Contagem', 'Cotia', 'Criciúma', 'Cruzeiro do Sul', 'Cuiabá',
  'Curitiba', 'Diadema', 'Divinópolis', 'Dourados', 'Duque de Caxias',
  'Feira de Santana', 'Florianópolis', 'Fortaleza', 'Foz do Iguaçu', 'Franca',
  'Francisco Morato', 'Goiânia', 'Governador Valadares', 'Gravataí', 'Guarulhos',
  'Guarujá', 'Hortolândia', 'Imperatriz', 'Ipatinga', 'Itajaí',
  'Itaquaquecetuba', 'Itatiba', 'Jaboatão dos Guararapes', 'Jacareí', 'Ji-Paraná',
  'Joinville', 'João Pessoa', 'Juazeiro', 'Juazeiro do Norte', 'Juiz de Fora',
  'Jundiaí', 'Lauro de Freitas', 'Londrina', 'Macapá', 'Maceió',
  'Manaus', 'Marabá', 'Maracanaú', 'Maringá', 'Mauá',
  'Montes Claros', 'Mossoró', 'Natal', 'Niterói', 'Nossa Senhora do Socorro',
  'Nova Iguaçu', 'Novo Hamburgo', 'Olinda', 'Osasco', 'Palmas',
  'Parauapebas', 'Parintins', 'Parnaíba', 'Parnamirim', 'Passo Fundo',
  'Paulista', 'Pelotas', 'Petrolina', 'Petrópolis', 'Picos',
  'Piracicaba', 'Ponta Grossa', 'Porto Alegre', 'Porto Velho', 'Praia Grande',
  'Recife', 'Ribeirão das Neves', 'Ribeirão Preto', 'Rio Branco', 'Rio de Janeiro',
  'Rondonópolis', 'Salvador', 'Salto', 'Santa Bárbara d\'Oeste', 'Santa Maria',
  'Santa Rita', 'Santarém', 'Santana', 'Santana de Parnaíba', 'Santo André',
  'Santos', 'São Bernardo do Campo', 'São Caetano do Sul', 'São Gonçalo', 'São José',
  'São José dos Campos', 'São José dos Pinhais', 'São Leopoldo', 'São Luís', 'São Paulo',
  'São Vicente', 'Serra', 'Sete Lagoas', 'Sobral', 'Sorocaba',
  'Sumaré', 'Taboão da Serra', 'Tatuí', 'Taubaté', 'Teresina',
  'Três Lagoas', 'Uberaba', 'Uberlândia', 'Valinhos', 'Várzea Grande',
  'Várzea Paulista', 'Vila Velha', 'Vitória', 'Vitória da Conquista', 'Volta Redonda'
];

/**
 * Siglas das Unidades Federativas do Brasil.
 *
 * Contém as 27 siglas oficiais de dois caracteres (AC, AL, ... TO),
 * incluindo o Distrito Federal. A ordem segue a disposição geográfica
 * e é utilizada para gerar estados em endereços.
 *
 * @constant {string[]}
 * @example
 * // Retorna uma sigla de estado aleatória
 * pickRandom(UF) // "SP"
 */
export const UF: string[] = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS',
  'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC',
  'SP', 'SE', 'TO'
];

/**
 * Código IBGE de cada UF, usado no início da chave de acesso da NF-e (cUF).
 *
 * @constant {Record<string, string>}
 * @example
 * CODIGO_UF_IBGE.SP // "35"
 */
export const CODIGO_UF_IBGE: Readonly<Record<string, string>> = {
  RO: '11', AC: '12', AM: '13', RR: '14', PA: '15', AP: '16', TO: '17',
  MA: '21', PI: '22', CE: '23', RN: '24', PB: '25', PE: '26', AL: '27',
  SE: '28', BA: '29', MG: '31', ES: '32', RJ: '33', SP: '35', PR: '41',
  SC: '42', RS: '43', MS: '50', MT: '51', GO: '52', DF: '53'
};

/** Cidade com a UF e as faixas de CEP a que pertence. */
export interface Localidade {
  cidade: string;
  uf: string;
  /** Faixas inclusivas dos 5 primeiros dígitos do CEP. */
  faixasCep: ReadonlyArray<readonly [number, number]>;
}

/**
 * Cidades com a UF e as faixas de CEP, usadas em `enderecoCompleto`.
 *
 * Contém as capitais e até duas outras cidades por estado. AC, DF e RR têm só a
 * capital: as demais cidades conferidas no AC e em RR usam um CEP geral, sem CEP
 * por logradouro.
 *
 * Faixas de tabelas públicas, conferidas com CEPs reais do ViaCEP em 19 e
 * 20/12/2026. Onde houve divergência no fim da faixa, foi mantido um limite
 * conservador. Para incluir outra cidade, confira a faixa e acrescente uma linha.
 */
export const LOCALIDADES: readonly Localidade[] = [
  { cidade: 'Rio Branco', uf: 'AC', faixasCep: [[69900, 69923]] },
  { cidade: 'Maceió', uf: 'AL', faixasCep: [[57000, 57099]] },
  { cidade: 'Arapiraca', uf: 'AL', faixasCep: [[57300, 57317]] },
  { cidade: 'Palmeira dos Índios', uf: 'AL', faixasCep: [[57600, 57609]] },
  { cidade: 'Macapá', uf: 'AP', faixasCep: [[68900, 68914]] },
  { cidade: 'Santana', uf: 'AP', faixasCep: [[68925, 68939]] },
  { cidade: 'Manaus', uf: 'AM', faixasCep: [[69000, 69099]] },
  { cidade: 'Parintins', uf: 'AM', faixasCep: [[69150, 69157]] },
  { cidade: 'Itacoatiara', uf: 'AM', faixasCep: [[69100, 69109]] },
  { cidade: 'Salvador', uf: 'BA', faixasCep: [[40000, 42599]] },
  { cidade: 'Feira de Santana', uf: 'BA', faixasCep: [[44000, 44099]] },
  { cidade: 'Vitória da Conquista', uf: 'BA', faixasCep: [[45000, 45099]] },
  { cidade: 'Fortaleza', uf: 'CE', faixasCep: [[60000, 61599]] },
  { cidade: 'Caucaia', uf: 'CE', faixasCep: [[61600, 61676]] },
  { cidade: 'Juazeiro do Norte', uf: 'CE', faixasCep: [[63000, 63079]] },
  { cidade: 'Brasília', uf: 'DF', faixasCep: [[70000, 72799], [73000, 73699]] },
  { cidade: 'Vitória', uf: 'ES', faixasCep: [[29000, 29099]] },
  { cidade: 'Vila Velha', uf: 'ES', faixasCep: [[29100, 29129]] },
  { cidade: 'Serra', uf: 'ES', faixasCep: [[29160, 29184]] },
  { cidade: 'Goiânia', uf: 'GO', faixasCep: [[74000, 74899]] },
  { cidade: 'Aparecida de Goiânia', uf: 'GO', faixasCep: [[74900, 74999]] },
  { cidade: 'Anápolis', uf: 'GO', faixasCep: [[75000, 75149]] },
  { cidade: 'São Luís', uf: 'MA', faixasCep: [[65000, 65099]] },
  { cidade: 'Imperatriz', uf: 'MA', faixasCep: [[65900, 65919]] },
  { cidade: 'Caxias', uf: 'MA', faixasCep: [[65600, 65609]] },
  { cidade: 'Cuiabá', uf: 'MT', faixasCep: [[78000, 78099]] },
  { cidade: 'Várzea Grande', uf: 'MT', faixasCep: [[78110, 78164]] },
  { cidade: 'Rondonópolis', uf: 'MT', faixasCep: [[78700, 78750]] },
  { cidade: 'Campo Grande', uf: 'MS', faixasCep: [[79000, 79124]] },
  { cidade: 'Dourados', uf: 'MS', faixasCep: [[79800, 79849]] },
  { cidade: 'Três Lagoas', uf: 'MS', faixasCep: [[79600, 79649]] },
  { cidade: 'Belo Horizonte', uf: 'MG', faixasCep: [[30000, 31999]] },
  { cidade: 'Uberlândia', uf: 'MG', faixasCep: [[38400, 38438]] },
  { cidade: 'Juiz de Fora', uf: 'MG', faixasCep: [[36000, 36099]] },
  { cidade: 'Belém', uf: 'PA', faixasCep: [[66000, 66999]] },
  { cidade: 'Ananindeua', uf: 'PA', faixasCep: [[67000, 67199]] },
  { cidade: 'Santarém', uf: 'PA', faixasCep: [[68000, 68099]] },
  { cidade: 'João Pessoa', uf: 'PB', faixasCep: [[58000, 58099]] },
  { cidade: 'Campina Grande', uf: 'PB', faixasCep: [[58400, 58439]] },
  { cidade: 'Patos', uf: 'PB', faixasCep: [[58700, 58708]] },
  { cidade: 'Curitiba', uf: 'PR', faixasCep: [[80000, 82999]] },
  { cidade: 'Londrina', uf: 'PR', faixasCep: [[86000, 86099]] },
  { cidade: 'Maringá', uf: 'PR', faixasCep: [[87000, 87109]] },
  { cidade: 'Recife', uf: 'PE', faixasCep: [[50000, 52999]] },
  { cidade: 'Jaboatão dos Guararapes', uf: 'PE', faixasCep: [[54000, 54499]] },
  { cidade: 'Caruaru', uf: 'PE', faixasCep: [[55000, 55099]] },
  { cidade: 'Teresina', uf: 'PI', faixasCep: [[64000, 64099]] },
  { cidade: 'Parnaíba', uf: 'PI', faixasCep: [[64200, 64219]] },
  { cidade: 'Picos', uf: 'PI', faixasCep: [[64600, 64608]] },
  { cidade: 'Rio de Janeiro', uf: 'RJ', faixasCep: [[20000, 23799]] },
  { cidade: 'Niterói', uf: 'RJ', faixasCep: [[24000, 24399]] },
  { cidade: 'Campos dos Goytacazes', uf: 'RJ', faixasCep: [[28000, 28099]] },
  { cidade: 'Natal', uf: 'RN', faixasCep: [[59000, 59139]] },
  { cidade: 'Mossoró', uf: 'RN', faixasCep: [[59600, 59649]] },
  { cidade: 'Parnamirim', uf: 'RN', faixasCep: [[59140, 59161]] },
  { cidade: 'Porto Alegre', uf: 'RS', faixasCep: [[90000, 91999]] },
  { cidade: 'Caxias do Sul', uf: 'RS', faixasCep: [[95000, 95124]] },
  { cidade: 'Pelotas', uf: 'RS', faixasCep: [[96000, 96099]] },
  { cidade: 'Porto Velho', uf: 'RO', faixasCep: [[76800, 76834]] },
  { cidade: 'Ji-Paraná', uf: 'RO', faixasCep: [[76900, 76914]] },
  { cidade: 'Ariquemes', uf: 'RO', faixasCep: [[76870, 76878]] },
  { cidade: 'Boa Vista', uf: 'RR', faixasCep: [[69300, 69339]] },
  { cidade: 'Florianópolis', uf: 'SC', faixasCep: [[88000, 88099]] },
  { cidade: 'Joinville', uf: 'SC', faixasCep: [[89200, 89239]] },
  { cidade: 'Blumenau', uf: 'SC', faixasCep: [[89000, 89079]] },
  { cidade: 'São Paulo', uf: 'SP', faixasCep: [[1000, 5999], [8000, 8499]] },
  { cidade: 'Campinas', uf: 'SP', faixasCep: [[13000, 13139]] },
  { cidade: 'Santos', uf: 'SP', faixasCep: [[11000, 11199]] },
  { cidade: 'Aracaju', uf: 'SE', faixasCep: [[49000, 49098]] },
  { cidade: 'Nossa Senhora do Socorro', uf: 'SE', faixasCep: [[49150, 49164]] },
  { cidade: 'Itabaiana', uf: 'SE', faixasCep: [[49500, 49511]] },
  { cidade: 'Palmas', uf: 'TO', faixasCep: [[77000, 77249]] },
  { cidade: 'Araguaína', uf: 'TO', faixasCep: [[77800, 77834]] },
  { cidade: 'Gurupi', uf: 'TO', faixasCep: [[77400, 77448]] }
];

/** Tipos de logradouro usados em `enderecoCompleto`. */
export const COMMON_STREET_TYPES: string[] = ['Rua', 'Avenida', 'Travessa', 'Alameda', 'Praça'];

/**
 * Nomes de bairro comuns no país, usados em `enderecoCompleto`.
 * Não indicam que o bairro exista na cidade sorteada.
 */
export const COMMON_NEIGHBORHOODS: string[] = [
  'Centro', 'São José', 'Santo Antônio', 'São Francisco', 'Santa Luzia',
  'Boa Vista', 'Bela Vista', 'Vila Nova', 'Jardim América', 'Industrial'
];

/** Códigos DDD atribuídos no Brasil conforme o Plano de Numeração da Anatel. */
export const DDD_CODES: string[] = [
  '11', '12', '13', '14', '15', '16', '17', '18', '19',
  '21', '22', '24', '27', '28',
  '31', '32', '33', '34', '35', '37', '38',
  '41', '42', '43', '44', '45', '46', '47', '48', '49',
  '51', '53', '54', '55',
  '61', '62', '63', '64', '65', '66', '67', '68', '69',
  '71', '73', '74', '75', '77', '79',
  '81', '82', '83', '84', '85', '86', '87', '88', '89',
  '91', '92', '93', '94', '95', '96', '97', '98', '99'
];

/**
 * Fusos horários brasileiros no formato IANA (Olson).
 *
 * Abrange todos os fusos oficiais do Brasil: UTC-5 (Acre), UTC-4 (Amazonas, Rondônia, Roraima, Mato Grosso, Mato Grosso do Sul),
 * UTC-3 (maioria dos estados) e UTC-2 (Fernando de Noronha).
 * Inclui variações regionais para maior realismo na geração de dados.
 *
 * @constant {string[]}
 * @example
 * // Retorna um fuso horário aleatório
 * pickRandom(TIMEZONES) // "America/Sao_Paulo"
 */
export const TIMEZONES: string[] = [
  // UTC-5
  'America/Rio_Branco',
  // UTC-4
  'America/Manaus',
  'America/Porto_Velho',
  'America/Boa_Vista',
  'America/Cuiaba',
  'America/Campo_Grande',
  // UTC-3 (maioria)
  'America/Sao_Paulo',
  'America/Belem',
  'America/Fortaleza',
  'America/Recife',
  'America/Maceio',
  'America/Bahia',
  'America/Araguaina',
  'America/Santarem',        // mesmo fuso, variação regional
  // UTC-2
  'America/Noronha'
];