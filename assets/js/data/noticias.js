/* ============================================================
   Diretório de fontes: imprensa política, checagem, dados
   abertos e instituições oficiais.
   ============================================================ */

window.PP = window.PP || {};

PP.FONTES = [
  // --- Imprensa ---
  { nome: "G1 — Política", url: "https://g1.globo.com/politica/", tipo: "Imprensa", desc: "Cobertura política do maior portal de notícias do país (Grupo Globo)." },
  { nome: "Folha de S.Paulo — Poder", url: "https://www1.folha.uol.com.br/poder/", tipo: "Imprensa", desc: "Editoria de política da Folha; pesquisas Datafolha e colunismo plural." },
  { nome: "O Estado de S. Paulo — Política", url: "https://www.estadao.com.br/politica/", tipo: "Imprensa", desc: "Cobertura política do Estadão, com tradição em jornalismo investigativo." },
  { nome: "O Globo — Política", url: "https://oglobo.globo.com/politica/", tipo: "Imprensa", desc: "Editoria política do jornal O Globo; bastidores de Brasília." },
  { nome: "UOL — Política", url: "https://noticias.uol.com.br/politica/", tipo: "Imprensa", desc: "Portal UOL: notícias, colunas e transmissões ao vivo do Congresso." },
  { nome: "CNN Brasil — Política", url: "https://www.cnnbrasil.com.br/politica/", tipo: "Imprensa", desc: "Cobertura contínua de política nacional em TV e digital." },
  { nome: "BBC News Brasil", url: "https://www.bbc.com/portuguese/topics/cvjp2jr0k9rt", tipo: "Imprensa", desc: "Análises de política brasileira com perspectiva internacional." },
  { nome: "Poder360", url: "https://www.poder360.com.br", tipo: "Imprensa", desc: "Site especializado em poder e política; agregador de pesquisas eleitorais." },
  { nome: "Metrópoles", url: "https://www.metropoles.com/brasil/politica-brasil", tipo: "Imprensa", desc: "Portal de Brasília com forte cobertura de bastidores e colunas (Igor Gadelha, Guilherme Amado)." },
  { nome: "Nexo Jornal", url: "https://www.nexojornal.com.br", tipo: "Imprensa", desc: "Jornalismo explicativo e de contexto sobre políticas públicas." },
  { nome: "Congresso em Foco", url: "https://www.congressoemfoco.com.br", tipo: "Imprensa", desc: "Site especializado no acompanhamento do Congresso Nacional." },
  { nome: "JOTA", url: "https://www.jota.info", tipo: "Imprensa", desc: "Jornalismo especializado em Poder Judiciário, STF e regulação." },
  { nome: "Agência Pública", url: "https://apublica.org", tipo: "Imprensa", desc: "Agência de jornalismo investigativo sem fins lucrativos." },
  { nome: "The Intercept Brasil", url: "https://www.intercept.com.br", tipo: "Imprensa", desc: "Investigações de grande impacto (ex.: Vaza Jato)." },

  // --- Checagem ---
  { nome: "Aos Fatos", url: "https://www.aosfatos.org", tipo: "Checagem", desc: "Checagem de declarações de políticos e monitoramento de desinformação." },
  { nome: "Agência Lupa", url: "https://lupa.uol.com.br", tipo: "Checagem", desc: "Primeira agência de fact-checking do Brasil." },
  { nome: "Comprova", url: "https://projetocomprova.com.br", tipo: "Checagem", desc: "Coalizão de veículos para verificação de conteúdo viral eleitoral." },

  // --- Oficial / Estado ---
  { nome: "Agência Brasil (EBC)", url: "https://agenciabrasil.ebc.com.br/politica", tipo: "Oficial", desc: "Agência pública de notícias; conteúdo em licença aberta." },
  { nome: "Agência Câmara", url: "https://www.camara.leg.br/noticias", tipo: "Oficial", desc: "Noticiário oficial da Câmara dos Deputados; tramitação em tempo real." },
  { nome: "Agência Senado", url: "https://www12.senado.leg.br/noticias", tipo: "Oficial", desc: "Noticiário oficial do Senado Federal." },
  { nome: "TSE — Notícias", url: "https://www.tse.jus.br/comunicacao/noticias", tipo: "Oficial", desc: "Justiça Eleitoral: calendário, registro de partidos, estatísticas do eleitorado." },
  { nome: "STF — Notícias", url: "https://noticias.stf.jus.br", tipo: "Oficial", desc: "Pautas, julgamentos e decisões do Supremo Tribunal Federal." },
  { nome: "Planalto — Presidência", url: "https://www.gov.br/planalto/pt-br", tipo: "Oficial", desc: "Agenda presidencial, discursos e atos do Executivo federal." },
  { nome: "Diário Oficial da União", url: "https://www.in.gov.br", tipo: "Oficial", desc: "Publicação oficial de leis, decretos e nomeações." },

  // --- Dados abertos ---
  { nome: "Portal da Transparência", url: "https://portaldatransparencia.gov.br", tipo: "Dados", desc: "Execução orçamentária, emendas, servidores e benefícios sociais da União." },
  { nome: "Dados Abertos da Câmara", url: "https://dadosabertos.camara.leg.br", tipo: "Dados", desc: "API completa: deputados, votações, proposições, despesas de gabinete." },
  { nome: "Dados Abertos do Senado", url: "https://www12.senado.leg.br/dados-abertos", tipo: "Dados", desc: "API de senadores, matérias e votações." },
  { nome: "TSE — Dados Abertos", url: "https://dadosabertos.tse.jus.br", tipo: "Dados", desc: "Resultados eleitorais completos, prestação de contas, filiação partidária." },
  { nome: "IBGE", url: "https://www.ibge.gov.br", tipo: "Dados", desc: "Censo, PNAD, PIB, contas regionais; APIs SIDRA e de malhas territoriais." },
  { nome: "Banco Central — SGS", url: "https://www3.bcb.gov.br/sgspub/", tipo: "Dados", desc: "Sistema Gerenciador de Séries Temporais: Selic, câmbio, crédito, fiscal." },
  { nome: "IPEA Data", url: "http://www.ipeadata.gov.br", tipo: "Dados", desc: "Séries históricas macroeconômicas, sociais e regionais." },
  { nome: "Tesouro Transparente", url: "https://www.tesourotransparente.gov.br", tipo: "Dados", desc: "Resultado primário, dívida pública e relatórios fiscais." },
  { nome: "dados.gov.br", url: "https://dados.gov.br", tipo: "Dados", desc: "Catálogo central de dados abertos do governo federal." },
  { nome: "Atlas do Estado Brasileiro (IPEA)", url: "https://www.ipea.gov.br/atlasestado/", tipo: "Dados", desc: "Dados sobre funcionalismo e estrutura do Estado." },
  { nome: "Basedosdados.org", url: "https://basedosdados.org", tipo: "Dados", desc: "Datalake público com dados eleitorais, fiscais e sociais tratados (BigQuery)." },

  // --- Observatórios / academia ---
  { nome: "DataSenado", url: "https://www12.senado.leg.br/institucional/datasenado", tipo: "Observatório", desc: "Pesquisas de opinião do Senado sobre temas legislativos." },
  { nome: "CESOP/Unicamp", url: "https://www.cesop.unicamp.br", tipo: "Observatório", desc: "Acervo histórico de pesquisas de opinião pública." },
  { nome: "Observatório do Legislativo (FGV)", url: "https://fgv.br", tipo: "Observatório", desc: "Análises acadêmicas sobre o Congresso e as instituições." },
  { nome: "FGV IBRE", url: "https://portalibre.fgv.br", tipo: "Observatório", desc: "Instituto Brasileiro de Economia: IGP, índices de confiança e Boletim Macro." },
  { nome: "IPEA", url: "https://www.ipea.gov.br", tipo: "Observatório", desc: "Instituto de Pesquisa Econômica Aplicada: estudos sobre políticas públicas, Carta de Conjuntura e Atlas da Violência." },
  { nome: "DIEESE", url: "https://www.dieese.org.br", tipo: "Observatório", desc: "Estatísticas de emprego, salários, custo de vida e negociações coletivas." },
  { nome: "IFI — Instituição Fiscal Independente", url: "https://www12.senado.leg.br/ifi", tipo: "Observatório", desc: "Órgão do Senado que monitora as contas públicas e projeta cenários fiscais." },
  { nome: "INESC", url: "https://inesc.org.br", tipo: "Observatório", desc: "Análise do orçamento público sob a ótica de direitos e políticas sociais." },
  { nome: "Instituto Igarapé", url: "https://igarape.org.br", tipo: "Observatório", desc: "Segurança pública, clima e políticas digitais baseadas em evidências." },
  { nome: "Pindograma / dados eleitorais acadêmicos (CEPESP-FGV)", url: "https://cepespdata.io", tipo: "Observatório", desc: "Bases eleitorais tratadas para pesquisa (CEPESP-FGV)." }
];

PP.TIPOS_FONTE = ["Todos", "Imprensa", "Checagem", "Oficial", "Dados", "Observatório"];
