/* ============================================================
   O sistema político brasileiro: Três Poderes, sistema
   eleitoral, federalismo e instituições de controle.
   ============================================================ */

window.PP = window.PP || {};

PP.PODERES = [
  {
    nome: "Poder Executivo",
    quem: "Presidente da República · 39 ministérios · administração direta e indireta",
    itens: [
      "Presidente eleito por maioria absoluta (2 turnos), mandato de 4 anos, uma reeleição consecutiva",
      "Chefia de Estado e de governo (presidencialismo)",
      "Sanção/veto de leis, medidas provisórias (força de lei por 60+60 dias), decretos",
      "Comando das Forças Armadas e condução da política externa",
      "Nos estados: governadores; nos municípios: prefeitos — mesma lógica de 2 turnos (municípios >200 mil eleitores)"
    ]
  },
  {
    nome: "Poder Legislativo",
    quem: "Congresso Nacional: Câmara dos Deputados (513) + Senado Federal (81)",
    itens: [
      "Câmara: 513 deputados, eleição proporcional de lista aberta, mandato de 4 anos, bancadas de 8 a 70 por UF",
      "Senado: 81 senadores (3 por UF), eleição majoritária, mandato de 8 anos, renovação alternada de 1/3 e 2/3",
      "Funções: legislar, fiscalizar o Executivo (CPIs, TCU), aprovar orçamento (LOA/LDO/PPA)",
      "Processa impeachment: Câmara autoriza (2/3), Senado julga (2/3)",
      "Emendas constitucionais: 3/5 dos votos, em dois turnos, nas duas Casas"
    ]
  },
  {
    nome: "Poder Judiciário",
    quem: "STF (11 ministros) · STJ · TSE · Justiças Federal, Estadual, do Trabalho, Eleitoral e Militar",
    itens: [
      "STF: guardião da Constituição; ministros indicados pelo Presidente e sabatinados pelo Senado, até os 75 anos",
      "TSE: organiza e julga as eleições; composição mista (STF, STJ, advogados)",
      "STJ: uniformiza a interpretação da lei federal",
      "CNJ: controle administrativo e disciplinar da magistratura",
      "Controle de constitucionalidade difuso (qualquer juiz) e concentrado (ADI/ADC/ADPF no STF)"
    ]
  },
  {
    nome: "Funções essenciais à Justiça",
    quem: "Ministério Público · Defensoria Pública · Advocacia (OAB) · AGU",
    itens: [
      "MPF/MPs estaduais: autonomia constitucional, titular da ação penal, defesa da ordem jurídica e dos direitos difusos",
      "Procurador-Geral da República: indicado pelo Presidente, aprovado pelo Senado",
      "Defensoria: assistência jurídica gratuita a quem não pode pagar",
      "AGU: representa judicialmente a União",
      "Instituições de controle: TCU (contas), CGU (controle interno), COAF (inteligência financeira)"
    ]
  }
];

PP.SISTEMA_ELEITORAL = [
  {
    titulo: "Eleições majoritárias",
    texto: "Presidente, governadores e prefeitos de municípios com mais de 200 mil eleitores: vence quem obtém maioria absoluta dos votos válidos, com 2º turno entre os dois mais votados se necessário. Senadores: maioria simples em turno único."
  },
  {
    titulo: "Eleições proporcionais (lista aberta)",
    texto: "Deputados federais, estaduais e vereadores. As cadeiras são distribuídas primeiro entre partidos/federações pelo quociente eleitoral (votos válidos ÷ vagas) e pelas sobras (método D'Hondt ajustado); dentro de cada legenda, elegem-se os candidatos mais votados nominalmente. Desde 2017 não há mais coligações proporcionais."
  },
  {
    titulo: "Cláusula de barreira (EC 97/2017)",
    texto: "Para acessar fundo partidário e tempo de TV, o partido precisa atingir patamares crescentes de votação (em 2030: 3% dos votos válidos para a Câmara em 1/3 das UFs, ou 15 deputados). É o principal motor das fusões e federações partidárias recentes."
  },
  {
    titulo: "Federações partidárias (Lei 14.208/2021)",
    texto: "Partidos podem se federar e atuar como uma única legenda por no mínimo 4 anos, somando votos para o quociente eleitoral. Federações vigentes: Brasil da Esperança (PT-PCdoB-PV), PSOL-Rede, PSDB-Cidadania e União Progressista (União-PP)."
  },
  {
    titulo: "Voto e eleitorado",
    texto: "Voto obrigatório dos 18 aos 70 anos; facultativo aos 16-17 e 70+. Eleitorado 2024: ~155 milhões. Urna eletrônica desde 1996, com auditoria pública e teste de integridade. Biometria cobre a maioria do eleitorado."
  },
  {
    titulo: "Financiamento",
    texto: "Doações empresariais proibidas desde 2015 (STF, ADI 4650). Financiamento: Fundo Partidário, Fundo Especial de Financiamento de Campanha (FEFC, ~R$ 4,9 bi em 2024) e doações de pessoas físicas (limite de 10% da renda)."
  },
  {
    titulo: "Justiça Eleitoral",
    texto: "TSE + 27 TREs organizam, fiscalizam e julgam as eleições — modelo de governança eleitoral centralizado no Judiciário, criado em 1932. Julga registro de candidaturas, contas de campanha, inelegibilidades (Lei da Ficha Limpa, LC 135/2010) e cassações."
  },
  {
    titulo: "Federalismo",
    texto: "União, 26 estados, DF e 5.570 municípios — todos entes federativos autônomos (caso raro no mundo: municípios como ente). Repartição de receitas via FPE/FPM; saúde (SUS) e educação (Fundeb) com pisos constitucionais e gestão compartilhada."
  }
];

PP.CONGRESSO_2022 = {
  // Cadeiras eleitas na Câmara em 2022, por partido (soma 513)
  camara: [
    ["PL", 99], ["PT", 68], ["União Brasil", 59], ["PP", 47], ["MDB", 42],
    ["PSD", 42], ["Republicanos", 41], ["PDT", 17], ["PSB", 14], ["PSDB", 13],
    ["PSOL", 12], ["Podemos", 12], ["Avante", 7], ["PCdoB", 6], ["PV", 6],
    ["PSC*", 6], ["Cidadania", 5], ["Patriota*", 4], ["Solidariedade", 4],
    ["PROS*", 3], ["Novo", 3], ["Rede", 2], ["PTB*", 1]
  ],
  nota: "* Siglas extintas por fusão/incorporação após 2022: PSC → Podemos (2023); Patriota + PTB → PRD (2023); PROS → Solidariedade (2022)."
};
