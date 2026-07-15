/* ============================================================
   Base de dados dos partidos políticos brasileiros registrados
   no TSE. Snapshot 2024–2025 — presidências, filiados e bancadas
   mudam com frequência; cada ficha traz links para o site oficial,
   o registro/estatuto no TSE e a página de referência.

   camara2022  = cadeiras eleitas na Câmara dos Deputados em 2022
   senado      = bancada aproximada no Senado (legislatura 2023–27)
   governadores= governadores eleitos em 2022
   filiados    = filiados aproximados (TSE, milhares)
   ============================================================ */

window.PP = window.PP || {};

PP.TSE_REGISTRO_URL = "https://www.tse.jus.br/partidos/partidos-registrados-no-tse";

PP.PARTIDOS = [
  {
    sigla: "PT", nome: "Partido dos Trabalhadores", numero: 13,
    fundacao: 1980, registro: 1982, cor: "#c4122d",
    espectro: "Esquerda", ideologia: ["Socialismo democrático", "Trabalhismo", "Desenvolvimentismo"],
    presidente: "Edinho Silva", filiados: 1600, camara2022: 68, senado: 9, governadores: 4,
    origem: "Fundado no Colégio Sion (SP) por sindicalistas do ABC paulista, intelectuais, movimentos sociais e setores progressistas da Igreja, no contexto das greves metalúrgicas de 1978–80.",
    historia: "Principal partido da esquerda brasileira desde a redemocratização. Elegeu Luiz Inácio Lula da Silva em 2002, 2006 e 2022 e Dilma Rousseff em 2010 e 2014 (impeachment em 2016). Criou programas como o Bolsa Família e o ProUni; enfrentou as crises do Mensalão (2005) e da Lava Jato (2014–2021), com condenações posteriormente anuladas pelo STF no caso de Lula. Integra a federação Brasil da Esperança (PT–PCdoB–PV).",
    posicoes: ["Fortalecimento do Estado como indutor do desenvolvimento", "Programas de transferência de renda e valorização do salário mínimo", "Reforma agrária e direitos trabalhistas", "Política externa multilateral (BRICS, integração sul-americana)"],
    federacao: "Federação Brasil da Esperança (com PCdoB e PV)",
    site: "https://pt.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_dos_Trabalhadores"
  },
  {
    sigla: "PL", nome: "Partido Liberal", numero: 22,
    fundacao: 2006, registro: 2006, cor: "#1b3f8f",
    espectro: "Direita", ideologia: ["Conservadorismo", "Liberalismo econômico", "Nacionalismo"],
    presidente: "Valdemar Costa Neto", filiados: 1100, camara2022: 99, senado: 13, governadores: 2,
    origem: "Surgiu como Partido da República (PR), da fusão do PL histórico com o PRONA de Enéas Carneiro; retomou o nome Partido Liberal em 2019.",
    historia: "Tradicional partido do 'Centrão', tornou-se em 2021 a casa de Jair Bolsonaro e a maior bancada da Câmara nas eleições de 2022, quando lançou a chapa Bolsonaro–Braga Netto (derrotada no 2º turno). Hoje é o principal polo da direita bolsonarista, com forte presença no Sul, Sudeste e Norte.",
    posicoes: ["Pauta conservadora nos costumes", "Liberalização econômica e apoio ao agronegócio", "Segurança pública com endurecimento penal", "Oposição ao governo federal eleito em 2022"],
    site: "https://www.partidoliberal.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_Liberal_(2006)"
  },
  {
    sigla: "UNIÃO", nome: "União Brasil", numero: 44,
    fundacao: 2021, registro: 2022, cor: "#2957a4",
    espectro: "Centro-direita", ideologia: ["Liberalismo econômico", "Big tent (agregador)"],
    presidente: "Antonio Rueda", filiados: 1000, camara2022: 59, senado: 9, governadores: 4,
    origem: "Fusão do DEM (ex-PFL, herdeiro da dissidência liberal da ARENA) com o PSL, sigla pela qual Bolsonaro se elegeu em 2018.",
    historia: "Nasceu como o partido com maior fundo eleitoral do país. Reúne quadros liberais e conservadores de perfis variados e participa de governos estaduais e do bloco majoritário do Congresso. Formou em 2024 a federação União Progressista com o PP, criando a maior força parlamentar do país.",
    posicoes: ["Reformas liberais (administrativa e tributária)", "Privatizações e Estado mínimo regulatório", "Agronegócio e infraestrutura", "Pragmatismo de coalizão ('Centrão')"],
    federacao: "Federação União Progressista (com PP)",
    site: "https://uniaobrasil.org.br", wiki: "https://pt.wikipedia.org/wiki/Uni%C3%A3o_Brasil"
  },
  {
    sigla: "PP", nome: "Progressistas", numero: 11,
    fundacao: 1995, registro: 1995, cor: "#00618e",
    espectro: "Centro-direita", ideologia: ["Conservadorismo", "Liberalismo econômico"],
    presidente: "Ciro Nogueira", filiados: 1400, camara2022: 47, senado: 7, governadores: 2,
    origem: "Herdeiro mais direto da ARENA (partido de sustentação do regime militar), via PDS e PPB; adotou o nome Progressistas em 2017.",
    historia: "Núcleo histórico do 'Centrão', participa de praticamente todos os governos desde a redemocratização — comandou a Casa Civil no governo Bolsonaro e preside comissões-chave no Congresso. Forte no Nordeste e no Sul. Integra a federação União Progressista com o União Brasil.",
    posicoes: ["Agenda econômica liberal com pragmatismo fisiológico", "Agronegócio e bancada ruralista", "Pauta de segurança pública", "Emendas e orçamento como eixo de atuação parlamentar"],
    federacao: "Federação União Progressista (com União Brasil)",
    site: "https://progressistas.org.br", wiki: "https://pt.wikipedia.org/wiki/Progressistas"
  },
  {
    sigla: "MDB", nome: "Movimento Democrático Brasileiro", numero: 15,
    fundacao: 1980, registro: 1981, cor: "#00a651",
    espectro: "Centro", ideologia: ["Big tent (agregador)", "Liberalismo social", "Municipalismo"],
    presidente: "Baleia Rossi", filiados: 2000, camara2022: 42, senado: 10, governadores: 3,
    origem: "Sucessor do MDB histórico (1966–1979), único partido de oposição consentida durante o regime militar; chamou-se PMDB de 1980 a 2017.",
    historia: "Protagonista da redemocratização (Diretas Já, Constituinte de 1988) e maior máquina partidária municipal do país. Deu ao país os presidentes Sarney, Itamar Franco e Michel Temer. Caracteriza-se pela flexibilidade de alianças: já governou com PSDB, PT e Bolsonaro.",
    posicoes: ["Centrismo pragmático e governismo", "Federalismo e força dos municípios", "Estabilidade institucional", "Reformas graduais"],
    site: "https://www.mdb.org.br", wiki: "https://pt.wikipedia.org/wiki/Movimento_Democr%C3%A1tico_Brasileiro_(1980)"
  },
  {
    sigla: "PSD", nome: "Partido Social Democrático", numero: 55,
    fundacao: 2011, registro: 2011, cor: "#0080c9",
    espectro: "Centro", ideologia: ["Big tent (agregador)", "Pragmatismo"],
    presidente: "Gilberto Kassab", filiados: 500, camara2022: 42, senado: 11, governadores: 2,
    origem: "Criado por Gilberto Kassab a partir de dissidências do DEM, PSDB e outros partidos; definido pelo fundador como um partido 'nem de esquerda, nem de direita, nem de centro'.",
    historia: "Cresceu rapidamente atraindo prefeitos, deputados e senadores de outras legendas. Tem uma das maiores bancadas do Senado e participa simultaneamente de governos estaduais de perfis opostos — expressão máxima do pragmatismo da política brasileira contemporânea.",
    posicoes: ["Governismo e ocupação de espaços institucionais", "Agenda econômica moderadamente liberal", "Municipalismo", "Baixa rigidez programática"],
    site: "https://psd.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_Social_Democr%C3%A1tico_(2011)"
  },
  {
    sigla: "REPUBLICANOS", nome: "Republicanos", numero: 10,
    fundacao: 2005, registro: 2005, cor: "#005dab",
    espectro: "Direita", ideologia: ["Conservadorismo social", "Liberalismo econômico"],
    presidente: "Marcos Pereira", filiados: 500, camara2022: 41, senado: 4, governadores: 2,
    origem: "Fundado como PMR e depois PRB, com forte ligação histórica com a Igreja Universal do Reino de Deus; renomeado Republicanos em 2019.",
    historia: "Eixo da bancada evangélica no Congresso. Elegeu Tarcísio de Freitas governador de São Paulo em 2022, tornando-se peça central da direita pós-bolsonarista. José Alencar, vice-presidente de Lula, foi seu quadro histórico mais notório; hoje a legenda orbita o campo conservador.",
    posicoes: ["Defesa da família e pauta de costumes conservadora", "Empreendedorismo e liberdade econômica", "Segurança pública", "Liberdade religiosa"],
    site: "https://republicanos10.org.br", wiki: "https://pt.wikipedia.org/wiki/Republicanos_(partido_pol%C3%ADtico)"
  },
  {
    sigla: "PDT", nome: "Partido Democrático Trabalhista", numero: 12,
    fundacao: 1979, registro: 1981, cor: "#e30613",
    espectro: "Centro-esquerda", ideologia: ["Trabalhismo", "Nacionalismo desenvolvimentista", "Social-democracia"],
    presidente: "André Figueiredo (interino)", filiados: 1200, camara2022: 17, senado: 3, governadores: 0,
    origem: "Fundado por Leonel Brizola no exílio, reivindicando a herança do trabalhismo getulista (PTB histórico) após perder a sigla PTB em disputa judicial.",
    historia: "Partido de Brizola (governador RJ/RS) e Darcy Ribeiro, com marca forte em educação pública (CIEPs/Brizolões). Lançou Ciro Gomes à Presidência em 2018 (3º lugar) e 2022. Comandou o Ministério da Previdência no governo Lula III.",
    posicoes: ["Educação pública integral como prioridade", "Nacionalismo econômico e soberania", "Direitos trabalhistas", "Desenvolvimentismo industrial"],
    site: "https://www.pdt.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_Democr%C3%A1tico_Trabalhista"
  },
  {
    sigla: "PSB", nome: "Partido Socialista Brasileiro", numero: 40,
    fundacao: 1985, registro: 1988, cor: "#ffcb08",
    espectro: "Centro-esquerda", ideologia: ["Socialismo democrático", "Social-democracia"],
    presidente: "João Campos", filiados: 700, camara2022: 14, senado: 4, governadores: 3,
    origem: "Refundação do PSB histórico (1947–1965), extinto pelo regime militar; reorganizado na redemocratização.",
    historia: "Forte em Pernambuco (ciclo Eduardo Campos) e no Espírito Santo. Elegeu Geraldo Alckmin vice-presidente na chapa de Lula em 2022 e comanda ministérios no governo federal. Eduardo Campos morreu em campanha presidencial em 2014; Marina Silva concorreu em seu lugar.",
    posicoes: ["Socialismo democrático e economia mista", "Transição ecológica e pauta ambiental", "Ciência, tecnologia e inovação", "Aliança de centro-esquerda"],
    site: "https://psb40.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_Socialista_Brasileiro"
  },
  {
    sigla: "PSDB", nome: "Partido da Social Democracia Brasileira", numero: 45,
    fundacao: 1988, registro: 1989, cor: "#0080ff",
    espectro: "Centro", ideologia: ["Social-democracia (origem)", "Social-liberalismo"],
    presidente: "Marconi Perillo", filiados: 1300, camara2022: 13, senado: 3, governadores: 3,
    origem: "Fundado por dissidentes do PMDB paulista (FHC, Mário Covas, Franco Montoro, Serra) durante a Constituinte, com inspiração na social-democracia europeia.",
    historia: "Governou o país com Fernando Henrique Cardoso (1995–2002): Plano Real, privatizações, Lei de Responsabilidade Fiscal. Polarizou com o PT em seis eleições presidenciais seguidas. Governou São Paulo por 28 anos consecutivos (1995–2022). Vive desde 2016 um declínio acelerado, perdendo quadros para PSD, União e Republicanos.",
    posicoes: ["Responsabilidade fiscal e estabilidade monetária", "Gestão pública profissional e privatizações", "Programas sociais focalizados", "Centro democrático"],
    site: "https://psdb.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_da_Social_Democracia_Brasileira"
  },
  {
    sigla: "PODE", nome: "Podemos", numero: 19,
    fundacao: 1995, registro: 1997, cor: "#4b0082",
    espectro: "Centro-direita", ideologia: ["Conservadorismo liberal", "Antipetismo", "Pauta anticorrupção"],
    presidente: "Renata Abreu", filiados: 450, camara2022: 12, senado: 5, governadores: 0,
    origem: "Fundado como PTN (Partido Trabalhista Nacional); renomeado Podemos em 2017, inspirado no lema 'políticas, não políticos'.",
    historia: "Abrigou Sergio Moro na pré-campanha presidencial de 2022 (depois eleito senador pelo União) e incorporou o PSC em 2023, ampliando a bancada evangélica. Aposta em pautas anticorrupção e plebiscitárias.",
    posicoes: ["Combate à corrupção e apoio à Lava Jato", "Mecanismos de democracia direta (referendos)", "Liberalismo econômico", "Costumes conservadores"],
    site: "https://www.podemos.org.br", wiki: "https://pt.wikipedia.org/wiki/Podemos_(Brasil)"
  },
  {
    sigla: "PSOL", nome: "Partido Socialismo e Liberdade", numero: 50,
    fundacao: 2004, registro: 2005, cor: "#febc11",
    espectro: "Esquerda", ideologia: ["Socialismo democrático", "Ecossocialismo", "Feminismo"],
    presidente: "Paula Coradi", filiados: 270, camara2022: 12, senado: 0, governadores: 0,
    origem: "Fundado por parlamentares expulsos ou desligados do PT (Heloísa Helena, Luciana Genro, Babá) contrários à reforma da Previdência do primeiro governo Lula.",
    historia: "Tornou-se a principal força da esquerda à esquerda do PT, com bancada urbana forte (RJ, SP). Elegeu Guilherme Boulos e Marielle Franco (assassinada em 2018) entre seus quadros mais conhecidos. Integra federação com a Rede Sustentabilidade e apoia o governo Lula III com autonomia crítica.",
    posicoes: ["Taxação de grandes fortunas", "Direitos humanos, antirracismo e pauta LGBTQIA+", "Ecossocialismo e demarcação de terras indígenas", "Reforma urbana e moradia"],
    federacao: "Federação PSOL–Rede",
    site: "https://psol50.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_Socialismo_e_Liberdade"
  },
  {
    sigla: "NOVO", nome: "Partido Novo", numero: 30,
    fundacao: 2011, registro: 2015, cor: "#f17021",
    espectro: "Direita", ideologia: ["Liberalismo clássico", "Libertarianismo econômico"],
    presidente: "Eduardo Ribeiro", filiados: 60, camara2022: 3, senado: 1, governadores: 1,
    origem: "Fundado por executivos e profissionais liberais liderados pelo engenheiro João Amoêdo, com financiamento exclusivo por filiados (recusa fundo partidário).",
    historia: "Único partido que rejeita recursos públicos de fundo partidário/eleitoral. Elegeu Romeu Zema governador de Minas Gerais (2018 e 2022). João Amoêdo foi candidato presidencial em 2018 (5º lugar).",
    posicoes: ["Estado mínimo, privatizações amplas", "Livre mercado e abertura comercial", "Recusa de fundo partidário público", "Reforma administrativa profunda"],
    site: "https://novo.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_Novo"
  },
  {
    sigla: "PCdoB", nome: "Partido Comunista do Brasil", numero: 65,
    fundacao: 1962, registro: 1988, cor: "#cc0000",
    espectro: "Esquerda", ideologia: ["Comunismo", "Marxismo-leninismo", "Socialismo"],
    presidente: "Luciana Santos", filiados: 400, camara2022: 6, senado: 0, governadores: 0,
    origem: "Cisão do PCB em 1962 reivindicando a fundação original do partido em 1922; organizou a Guerrilha do Araguaia contra o regime militar.",
    historia: "Legalizado em 1988, é aliado histórico do PT desde 1989. Comandou os ministérios do Esporte (era Lula/Dilma) e da Ciência e Tecnologia (Lula III, com Luciana Santos). Flávio Dino (STF) e Manuela d'Ávila são quadros de origem. Integra a federação Brasil da Esperança.",
    posicoes: ["Socialismo com planejamento estatal", "Soberania nacional e defesa das estatais", "Movimentos estudantil (UNE) e sindical", "Antiimperialismo"],
    federacao: "Federação Brasil da Esperança (com PT e PV)",
    site: "https://pcdob.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_Comunista_do_Brasil"
  },
  {
    sigla: "PV", nome: "Partido Verde", numero: 43,
    fundacao: 1986, registro: 1993, cor: "#006600",
    espectro: "Centro-esquerda", ideologia: ["Ambientalismo", "Ecologia política"],
    presidente: "José Luiz Penna", filiados: 400, camara2022: 6, senado: 0, governadores: 0,
    origem: "Fundado por ex-exilados e ambientalistas (Fernando Gabeira, Alfredo Sirkis) no Rio de Janeiro, na esteira do movimento verde europeu.",
    historia: "Marina Silva obteve 19,3% na eleição presidencial de 2010 pelo PV, o auge da legenda. Desde 2022 integra a federação Brasil da Esperança com PT e PCdoB, apoiando o governo Lula III.",
    posicoes: ["Transição ecológica e descarbonização", "Amazônia e biodiversidade", "Economia verde", "Democracia participativa"],
    federacao: "Federação Brasil da Esperança (com PT e PCdoB)",
    site: "https://pv.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_Verde_(Brasil)"
  },
  {
    sigla: "CIDADANIA", nome: "Cidadania", numero: 23,
    fundacao: 1992, registro: 1992, cor: "#ec008c",
    espectro: "Centro", ideologia: ["Social-liberalismo", "Republicanismo"],
    presidente: "Comte Bittencourt", filiados: 350, camara2022: 5, senado: 1, governadores: 0,
    origem: "Nasceu como PPS (Partido Popular Socialista), refundação democrática do antigo PCB; renomeado Cidadania em 2019, abandonando o referencial socialista.",
    historia: "Roberto Freire liderou a legenda por décadas; Ciro Gomes foi seu candidato presidencial em 1998 e 2002. Federou-se ao PSDB entre 2022 e 2026, compondo o campo do centro liberal.",
    posicoes: ["Reformas liberais com proteção social", "Sustentabilidade", "Defesa da democracia representativa", "Combate ao populismo"],
    federacao: "Federação PSDB–Cidadania",
    site: "https://cidadania23.org.br", wiki: "https://pt.wikipedia.org/wiki/Cidadania_(partido_pol%C3%ADtico)"
  },
  {
    sigla: "AVANTE", nome: "Avante", numero: 70,
    fundacao: 1989, registro: 1994, cor: "#009c8d",
    espectro: "Centro", ideologia: ["Trabalhismo", "Pragmatismo"],
    presidente: "Luís Tibé", filiados: 300, camara2022: 7, senado: 0, governadores: 0,
    origem: "Fundado como PTdoB (Partido Trabalhista do Brasil) por dissidentes do PTB; renomeado Avante em 2017.",
    historia: "Legenda de médio porte com base em Minas Gerais, historicamente disposta a compor com governos de diferentes orientações. André Janones (deputado com forte presença digital) é seu quadro mais conhecido.",
    posicoes: ["Trabalhismo difuso", "Pautas municipalistas", "Flexibilidade de alianças", "Comunicação digital popular"],
    site: "https://avante70.org.br", wiki: "https://pt.wikipedia.org/wiki/Avante_(partido_pol%C3%ADtico)"
  },
  {
    sigla: "SOLIDARIEDADE", nome: "Solidariedade", numero: 77,
    fundacao: 2012, registro: 2013, cor: "#f58220",
    espectro: "Centro", ideologia: ["Sindicalismo", "Trabalhismo"],
    presidente: "Paulinho da Força", filiados: 250, camara2022: 4, senado: 1, governadores: 1,
    origem: "Criado a partir da central sindical Força Sindical, liderada pelo deputado Paulo Pereira da Silva (Paulinho da Força).",
    historia: "Incorporou o PROS em 2022. Elegeu Clécio Luís governador do Amapá. Orbita entre o sindicalismo de resultados e o pragmatismo do Centrão.",
    posicoes: ["Defesa do emprego e da renda", "Sindicalismo de resultados", "Proteção da indústria nacional", "Pragmatismo de coalizão"],
    site: "https://solidariedade.org.br", wiki: "https://pt.wikipedia.org/wiki/Solidariedade_(partido_pol%C3%ADtico)"
  },
  {
    sigla: "PRD", nome: "Partido Renovação Democrática", numero: 25,
    fundacao: 2023, registro: 2023, cor: "#0f4c81",
    espectro: "Direita", ideologia: ["Conservadorismo", "Nacionalismo"],
    presidente: "Ovasco Resende", filiados: 400, camara2022: 5, senado: 0, governadores: 0,
    origem: "Fusão do Patriota com o PTB (legenda que fora presidida por Roberto Jefferson), aprovada pelo TSE em 2023. Herdou o número 25 do antigo PRP/patriotas.",
    historia: "Reúne o espólio de duas siglas da direita: o PTB pós-getulista (que abrigou Jefferson e, brevemente, quadros bolsonaristas) e o Patriota, pelo qual Bolsonaro quase se filiou em 2019. Bancada eleita em 2022 somada de PTB (1) e Patriota (4).",
    posicoes: ["Conservadorismo nos costumes", "Nacionalismo econômico difuso", "Segurança pública", "Reorganização do campo da direita"],
    site: "https://prd25.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_Renova%C3%A7%C3%A3o_Democr%C3%A1tica"
  },
  {
    sigla: "REDE", nome: "Rede Sustentabilidade", numero: 18,
    fundacao: 2013, registro: 2015, cor: "#009639",
    espectro: "Centro-esquerda", ideologia: ["Ambientalismo", "Democracia participativa"],
    presidente: "Porta-vozes nacionais (direção colegiada)", filiados: 30, camara2022: 2, senado: 1, governadores: 0,
    origem: "Fundada por Marina Silva após sua saída do PT e do PV, com foco na agenda socioambiental e na renovação da política.",
    historia: "Marina Silva, sua fundadora, é ministra do Meio Ambiente nos governos Lula (2003–2008 pelo PT; desde 2023 pela Rede). O partido usa porta-vozes em vez de presidente. Integra federação com o PSOL.",
    posicoes: ["Emergência climática como eixo central", "Desmatamento zero", "Nova economia de baixo carbono", "Renovação e transparência política"],
    federacao: "Federação PSOL–Rede",
    site: "https://redesustentabilidade.org.br", wiki: "https://pt.wikipedia.org/wiki/Rede_Sustentabilidade"
  },
  {
    sigla: "AGIR", nome: "Agir", numero: 36,
    fundacao: 1985, registro: 1990, cor: "#00a0e3",
    espectro: "Centro-direita", ideologia: ["Democracia cristã", "Conservadorismo liberal"],
    presidente: "Daniel Tourinho", filiados: 120, camara2022: 0, senado: 0, governadores: 0,
    origem: "Fundado como PTC (antes PJ — Partido da Juventude, pelo qual Fernando Collor se elegeu em 1989); renomeado Agir em 2022.",
    historia: "Legenda nanica comandada desde a origem por Daniel Tourinho. Sua maior marca histórica é ter sido o veículo da eleição de Collor (então PRN, sigla ligada). Sobrevive sem representação relevante no Congresso.",
    posicoes: ["Democracia cristã", "Empreendedorismo", "Pauta municipal", "Alianças pontuais"],
    site: "https://agir36.com.br", wiki: "https://pt.wikipedia.org/wiki/Agir_(partido_pol%C3%ADtico)"
  },
  {
    sigla: "MOBILIZA", nome: "Mobilização Nacional", numero: 33,
    fundacao: 1984, registro: 1990, cor: "#7b2d26",
    espectro: "Centro", ideologia: ["Nacionalismo", "Trabalhismo"],
    presidente: "Antônio Massarollo", filiados: 200, camara2022: 0, senado: 0, governadores: 0,
    origem: "Fundado como PMN (Partido da Mobilização Nacional), de inspiração nacionalista; renomeado Mobiliza em 2023.",
    historia: "Partido nanico de trajetória longa e discreta; já abrigou candidaturas locais expressivas, mas sem bancada federal desde 2022.",
    posicoes: ["Nacionalismo econômico", "Soberania e defesa nacional", "Pautas regionais", "Renovação de quadros"],
    site: "https://mobiliza33.org.br", wiki: "https://pt.wikipedia.org/wiki/Mobiliza%C3%A7%C3%A3o_Nacional"
  },
  {
    sigla: "DC", nome: "Democracia Cristã", numero: 27,
    fundacao: 1995, registro: 1997, cor: "#005baa",
    espectro: "Direita", ideologia: ["Democracia cristã", "Conservadorismo social"],
    presidente: "José Maria Eymael", filiados: 200, camara2022: 0, senado: 0, governadores: 0,
    origem: "Fundado como PSDC por José Maria Eymael ('o democrata cristão'), candidato presidencial em seis eleições.",
    historia: "Sigla nanica identificada com o conservadorismo católico. Eymael é figura folclórica das eleições presidenciais brasileiras pelo jingle 'ey, ey, Eymael'.",
    posicoes: ["Doutrina social cristã", "Defesa da vida e da família", "Economia social de mercado", "Humanismo cristão"],
    site: "https://democraciacristabrasil.org.br", wiki: "https://pt.wikipedia.org/wiki/Democracia_Crist%C3%A3_(Brasil)"
  },
  {
    sigla: "PRTB", nome: "Partido Renovador Trabalhista Brasileiro", numero: 28,
    fundacao: 1994, registro: 1997, cor: "#0d5c2e",
    espectro: "Direita", ideologia: ["Nacionalismo", "Conservadorismo", "Trabalhismo de direita"],
    presidente: "Direção nacional (ver TSE)", filiados: 120, camara2022: 0, senado: 0, governadores: 0,
    origem: "Fundado por Levy Fidelix (criador da proposta do 'aerotrem'), candidato presidencial recorrente até sua morte em 2021.",
    historia: "Foi o partido do vice de Bolsonaro, general Hamilton Mourão, em 2018. Em 2024 lançou Pablo Marçal à prefeitura de São Paulo, obtendo votação expressiva e projetando a sigla no campo da direita digital.",
    posicoes: ["Conservadorismo nos costumes", "Empreendedorismo popular", "Nacionalismo", "Antipetismo"],
    site: "https://www.prtb.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_Renovador_Trabalhista_Brasileiro"
  },
  {
    sigla: "PMB", nome: "Partido da Mulher Brasileira", numero: 35,
    fundacao: 2008, registro: 2015, cor: "#7d3f98",
    espectro: "Centro-direita", ideologia: ["Conservadorismo", "Pauta feminina (nominal)"],
    presidente: "Suêd Haidar", filiados: 60, camara2022: 0, senado: 0, governadores: 0,
    origem: "Fundado por Suêd Haidar com discurso de representação feminina, embora com programa de perfil conservador.",
    historia: "Sem bancada própria eleita; ficou conhecido em 2015 ao receber deputados migrantes que logo deixaram a sigla. Permanece nanico.",
    posicoes: ["Representação feminina (bandeira nominal)", "Costumes conservadores", "Empreendedorismo", "Assistência social"],
    site: "https://pmb35.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_da_Mulher_Brasileira"
  },
  {
    sigla: "PCB", nome: "Partido Comunista Brasileiro", numero: 21,
    fundacao: 1922, registro: 1996, cor: "#a60000",
    espectro: "Esquerda", ideologia: ["Comunismo", "Marxismo-leninismo"],
    presidente: "Edmilson Costa", filiados: 15, camara2022: 0, senado: 0, governadores: 0,
    origem: "Partido político mais antigo do Brasil em atividade, fundado em 1922 em Niterói; passou a maior parte do século XX na ilegalidade.",
    historia: "Protagonista da história da esquerda brasileira (Luís Carlos Prestes foi seu líder histórico). A maior parte de seus quadros migrou para o PPS (hoje Cidadania) em 1992; o PCB atual é a ala que manteve o projeto comunista. Concorre à Presidência com candidaturas testemunhais.",
    posicoes: ["Revolução socialista", "Poder popular e sovietismo", "Antiimperialismo", "Crítica à conciliação de classes"],
    site: "https://pcb.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_Comunista_Brasileiro"
  },
  {
    sigla: "PSTU", nome: "Partido Socialista dos Trabalhadores Unificado", numero: 16,
    fundacao: 1994, registro: 1995, cor: "#d40000",
    espectro: "Esquerda", ideologia: ["Trotskismo", "Socialismo revolucionário"],
    presidente: "José Maria de Almeida", filiados: 15, camara2022: 0, senado: 0, governadores: 0,
    origem: "Fundado pela corrente Convergência Socialista, expulsa do PT em 1992 por defender o 'Fora Collor' com ruptura revolucionária.",
    historia: "Ligado à central sindical CSP-Conlutas. José Maria de Almeida ('Zé Maria') é seu candidato presidencial recorrente. Atua sobretudo em greves e no movimento sindical de base.",
    posicoes: ["Socialismo revolucionário", "Estatização sob controle operário", "Não pagamento da dívida pública", "Independência de classe"],
    site: "https://www.pstu.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_Socialista_dos_Trabalhadores_Unificado"
  },
  {
    sigla: "PCO", nome: "Partido da Causa Operária", numero: 29,
    fundacao: 1995, registro: 1997, cor: "#b30000",
    espectro: "Esquerda", ideologia: ["Trotskismo", "Comunismo"],
    presidente: "Rui Costa Pimenta", filiados: 4, camara2022: 0, senado: 0, governadores: 0,
    origem: "Fundado pela Causa Operária, corrente trotskista expulsa do PT em 1990.",
    historia: "Menor partido registrado do país. Rui Costa Pimenta é candidato presidencial recorrente; o partido mantém linha de agitação classista e defesa incondicional de governos de esquerda contra o que chama de golpismo.",
    posicoes: ["Ditadura do proletariado", "Frente única operária", "Ruptura com o imperialismo", "Crítica ao reformismo"],
    site: "https://www.causaoperaria.org.br", wiki: "https://pt.wikipedia.org/wiki/Partido_da_Causa_Oper%C3%A1ria"
  },
  {
    sigla: "UP", nome: "Unidade Popular", numero: 80,
    fundacao: 2016, registro: 2019, cor: "#e2001a",
    espectro: "Esquerda", ideologia: ["Socialismo revolucionário", "Marxismo-leninismo"],
    presidente: "Leonardo Péricles", filiados: 10, camara2022: 0, senado: 0, governadores: 0,
    origem: "Construído a partir do MLB (Movimento de Luta nos Bairros, Vilas e Favelas) e de correntes do movimento estudantil e popular.",
    historia: "Partido mais novo do sistema até 2025. Leonardo Péricles foi candidato presidencial em 2022. Atua principalmente em ocupações urbanas e luta por moradia.",
    posicoes: ["Socialismo", "Reforma urbana e moradia popular", "Feminismo classista", "Organização popular de base"],
    site: "https://unidadepopular.org.br", wiki: "https://pt.wikipedia.org/wiki/Unidade_Popular_(Brasil)"
  }
];

// Metadados agregados
PP.ESPECTROS = ["Esquerda", "Centro-esquerda", "Centro", "Centro-direita", "Direita"];

PP.FEDERACOES = [
  { nome: "Brasil da Esperança", membros: ["PT", "PCdoB", "PV"], desde: 2022 },
  { nome: "PSOL–Rede", membros: ["PSOL", "REDE"], desde: 2022 },
  { nome: "PSDB–Cidadania", membros: ["PSDB", "CIDADANIA"], desde: 2022 },
  { nome: "União Progressista", membros: ["UNIÃO", "PP"], desde: 2024 }
];

PP.corDoEspectro = function (espectro) {
  // Cores categóricas fixas por posição no espectro (identidade, ordem fixa)
  return {
    "Esquerda": "var(--series-8)",
    "Centro-esquerda": "var(--series-3)",
    "Centro": "var(--series-4)",
    "Centro-direita": "var(--series-5)",
    "Direita": "var(--series-1)"
  }[espectro] || "var(--series-7)";
};
