/* ============================================================
   Composição atual dos Três Poderes (snapshot 2025–2026) e
   conectores para os sistemas oficiais de transparência.
   Cargos mudam com frequência — cada bloco linka a fonte
   oficial onde a composição vigente está sempre atualizada.
   ============================================================ */

window.PP = window.PP || {};

PP.GOVERNO = {
  executivo: {
    titulo: "Poder Executivo Federal",
    fonte: { rotulo: "gov.br — Ministros de Estado", url: "https://www.gov.br/planalto/pt-br/conheca-a-presidencia/ministros" },
    chefia: [
      { cargo: "Presidente da República", nome: "Luiz Inácio Lula da Silva", partido: "PT" },
      { cargo: "Vice-Presidente (e MDIC)", nome: "Geraldo Alckmin", partido: "PSB" }
    ],
    ministros: [
      { pasta: "Fazenda", nome: "Fernando Haddad", partido: "PT" },
      { pasta: "Casa Civil", nome: "Rui Costa", partido: "PT" },
      { pasta: "Justiça e Segurança Pública", nome: "Ricardo Lewandowski", partido: "—" },
      { pasta: "Defesa", nome: "José Múcio Monteiro", partido: "—" },
      { pasta: "Relações Exteriores", nome: "Mauro Vieira", partido: "—" },
      { pasta: "Meio Ambiente e Mudança do Clima", nome: "Marina Silva", partido: "Rede" },
      { pasta: "Saúde", nome: "Alexandre Padilha", partido: "PT" },
      { pasta: "Educação", nome: "Camilo Santana", partido: "PT" },
      { pasta: "Desenvolvimento Social (MDS)", nome: "Wellington Dias", partido: "PT" },
      { pasta: "Trabalho e Emprego", nome: "Luiz Marinho", partido: "PT" },
      { pasta: "Agricultura e Pecuária", nome: "Carlos Fávaro", partido: "PSD" },
      { pasta: "Minas e Energia", nome: "Alexandre Silveira", partido: "PSD" },
      { pasta: "Transportes", nome: "Renan Filho", partido: "MDB" },
      { pasta: "Planejamento e Orçamento", nome: "Simone Tebet", partido: "MDB" },
      { pasta: "Ciência, Tecnologia e Inovação", nome: "Luciana Santos", partido: "PCdoB" },
      { pasta: "Cultura", nome: "Margareth Menezes", partido: "—" },
      { pasta: "Povos Indígenas", nome: "Sonia Guajajara", partido: "PSOL" },
      { pasta: "Igualdade Racial", nome: "Anielle Franco", partido: "—" }
    ],
    nota: "Seleção das principais pastas — a Esplanada tem ~38 ministérios e secretarias com status de ministério; a lista completa e vigente está no link oficial."
  },

  legislativo: {
    titulo: "Poder Legislativo — Congresso Nacional",
    fonte: { rotulo: "Congresso Nacional", url: "https://www.congressonacional.leg.br" },
    mesas: [
      { casa: "Câmara dos Deputados (513)", presidencia: "Hugo Motta (Republicanos-PB)", mandato: "Mesa 2025–2027", url: "https://www.camara.leg.br" },
      { casa: "Senado Federal (81)", presidencia: "Davi Alcolumbre (União-AP)", mandato: "Mesa 2025–2027", url: "https://www12.senado.leg.br" }
    ],
    itens: [
      "Legislatura 2023–2027 (57ª): eleita em outubro de 2022",
      "Maiores bancadas na Câmara (eleitas): PL, Federação Brasil da Esperança (PT-PCdoB-PV) e União Brasil",
      "Comissões permanentes, CPIs e frentes parlamentares — acompanhe pela Agência Câmara/Senado",
      "O orçamento (PLOA/LDO) e as emendas parlamentares tramitam na Comissão Mista de Orçamento (CMO)"
    ]
  },

  judiciario: {
    titulo: "Poder Judiciário — Supremo Tribunal Federal",
    fonte: { rotulo: "STF — Composição atual", url: "https://portal.stf.jus.br/ostf/composicao/" },
    ministros: [
      { nome: "Edson Fachin", papel: "Presidente (biênio 2025–2027)", indicacao: "Dilma Rousseff (2015)" },
      { nome: "Alexandre de Moraes", papel: "Vice-Presidente", indicacao: "Michel Temer (2017)" },
      { nome: "Gilmar Mendes", papel: "Decano", indicacao: "FHC (2002)" },
      { nome: "Cármen Lúcia", papel: "Ministra", indicacao: "Lula (2006)" },
      { nome: "Dias Toffoli", papel: "Ministro", indicacao: "Lula (2009)" },
      { nome: "Luiz Fux", papel: "Ministro", indicacao: "Dilma Rousseff (2011)" },
      { nome: "Nunes Marques", papel: "Ministro", indicacao: "Bolsonaro (2020)" },
      { nome: "André Mendonça", papel: "Ministro", indicacao: "Bolsonaro (2021)" },
      { nome: "Cristiano Zanin", papel: "Ministro", indicacao: "Lula (2023)" },
      { nome: "Flávio Dino", papel: "Ministro", indicacao: "Lula (2023)" },
      { nome: "Jorge Messias", papel: "Ministro", indicacao: "Lula (2025)" }
    ],
    outros: [
      "Procuradoria-Geral da República: Paulo Gonet (PGR)",
      "Tribunal Superior Eleitoral (TSE): composição mista de ministros do STF, STJ e juristas",
      "Conselho Nacional de Justiça (CNJ): presidido pelo presidente do STF"
    ]
  },

  /* ---------- Conectores: sistemas oficiais de dados ---------- */
  conectores: [
    { nome: "Portal da Transparência — Despesas", url: "https://portaldatransparencia.gov.br/despesas", grupo: "Gastos públicos", desc: "Toda a execução da despesa federal: por órgão, programa, favorecido e cartões corporativos." },
    { nome: "Portal da Transparência — Emendas parlamentares", url: "https://portaldatransparencia.gov.br/emendas", grupo: "Gastos públicos", desc: "Emendas individuais, de bancada, de comissão e de relator: autor, valor empenhado e pago, localidade." },
    { nome: "SIGA Brasil (Senado)", url: "https://www12.senado.leg.br/orcamento/sigabrasil", grupo: "Gastos públicos", desc: "Painéis avançados do orçamento federal — a ferramenta mais completa de análise orçamentária." },
    { nome: "Tesouro Transparente", url: "https://www.tesourotransparente.gov.br", grupo: "Gastos públicos", desc: "Resultado primário, dívida pública, transferências a estados e municípios." },
    { nome: "Câmara — Dados Abertos (API)", url: "https://dadosabertos.camara.leg.br", grupo: "Parlamento", desc: "API REST: deputados, cota parlamentar (despesas), votações, proposições, frentes e órgãos." },
    { nome: "Senado — Dados Abertos (API)", url: "https://www12.senado.leg.br/dados-abertos", grupo: "Parlamento", desc: "API de senadores, matérias, votações nominais e CEAPS (despesas)." },
    { nome: "Câmara — Cota parlamentar", url: "https://www.camara.leg.br/transparencia/gastos-parlamentares", grupo: "Parlamento", desc: "Consulta visual aos gastos da cota de cada deputado federal." },
    { nome: "Senado — CEAPS", url: "https://www6g.senado.leg.br/transparencia/sen", grupo: "Parlamento", desc: "Cota para o Exercício da Atividade Parlamentar dos senadores." },
    { nome: "TSE — DivulgaCandContas", url: "https://divulgacandcontas.tse.jus.br", grupo: "Eleições & partidos", desc: "Bens, receitas e despesas de campanha de todos os candidatos, eleição a eleição." },
    { nome: "TSE — Prestação de contas partidárias", url: "https://www.tse.jus.br/partidos/contas-partidarias", grupo: "Eleições & partidos", desc: "Balanços anuais dos partidos e repasses do Fundo Partidário e FEFC." },
    { nome: "TSE — Estatísticas de filiados", url: "https://sig.tse.jus.br/ords/dwapr/r/seai/sig-eleicao-filiados/home", grupo: "Eleições & partidos", desc: "Painel oficial com o número de filiados por partido, UF, sexo e faixa etária." },
    { nome: "STF — Estatísticas", url: "https://transparencia.stf.jus.br/extensions/decisoes/decisoes.html", grupo: "Judiciário", desc: "Painéis de decisões, acervo e produtividade do Supremo." },
    { nome: "CNJ — DataJud / Justiça em Números", url: "https://www.cnj.jus.br/pesquisas-judiciarias/justica-em-numeros/", grupo: "Judiciário", desc: "A radiografia anual completa do Poder Judiciário brasileiro." },
    { nome: "IBGE — SIDRA (API)", url: "https://sidra.ibge.gov.br", grupo: "Estatísticas", desc: "Todas as tabelas do IBGE (Censo, PNAD, PIB regional) consultáveis por API." },
    { nome: "IPEA Data", url: "http://www.ipeadata.gov.br", grupo: "Estatísticas", desc: "Milhares de séries macroeconômicas, sociais e regionais históricas." },
    { nome: "Atlas do Desenvolvimento Humano (PNUD)", url: "http://www.atlasbrasil.org.br", grupo: "Estatísticas", desc: "IDHM de todos os municípios e UFs, com séries desde 1991." }
  ]
};

/* API de Dados Abertos da Câmara usada pelo conector ao vivo */
PP.CAMARA_API = "https://dadosabertos.camara.leg.br/api/v2";
