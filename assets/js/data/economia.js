/* ============================================================
   Séries macroeconômicas anuais do Brasil (2003–2024).
   Fontes: IBGE (PIB, IPCA, PNAD Contínua), Banco Central do
   Brasil (Selic, câmbio, dívida), Ministério do Trabalho
   (salário mínimo). Valores aproximados/arredondados — a aba
   Economia também consulta a API SGS do Banco Central ao vivo.
   ============================================================ */

window.PP = window.PP || {};

PP.ECONOMIA = {
  anos:        [2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],

  // Crescimento real do PIB (% a.a.) — IBGE
  pib:         [1.1, 5.8, 3.2, 4.0, 6.1, 5.1, -0.1, 7.5, 4.0, 1.9, 3.0, 0.5, -3.5, -3.3, 1.3, 1.8, 1.2, -3.3, 4.8, 3.0, 3.2, 3.4],

  // Inflação IPCA acumulada no ano (%) — IBGE
  ipca:        [9.3, 7.6, 5.7, 3.1, 4.5, 5.9, 4.3, 5.9, 6.5, 5.8, 5.9, 6.4, 10.7, 6.3, 2.9, 3.7, 4.3, 4.5, 10.1, 5.8, 4.6, 4.8],

  // Meta Selic em dezembro (% a.a.) — BCB/Copom
  selic:       [16.5, 17.75, 18.0, 13.25, 11.25, 13.75, 8.75, 10.75, 11.0, 7.25, 10.0, 11.75, 14.25, 13.75, 7.0, 6.5, 4.5, 2.0, 9.25, 13.75, 11.75, 12.25],

  // Câmbio R$/US$ (dezembro) — BCB
  cambio:      [2.89, 2.65, 2.34, 2.14, 1.77, 2.34, 1.74, 1.67, 1.88, 2.04, 2.34, 2.66, 3.90, 3.26, 3.31, 3.87, 4.03, 5.20, 5.58, 5.22, 4.84, 6.18],

  // Taxa de desocupação média anual (%) — PNAD Contínua (série desde 2012)
  desemprego:  [null, null, null, null, null, null, null, null, null, 7.4, 7.1, 6.9, 8.6, 11.6, 12.8, 12.4, 12.0, 13.8, 13.2, 9.3, 8.0, 6.8],

  // Dívida bruta do governo geral (% do PIB) — BCB (série desde 2007)
  divida:      [null, null, null, null, 56.7, 55.9, 59.2, 51.8, 51.3, 53.7, 51.5, 56.3, 65.5, 69.8, 73.7, 75.3, 74.4, 86.9, 78.3, 71.7, 74.4, 76.1],

  // Salário mínimo nominal (R$, vigente no ano)
  salarioMinimo: [240, 260, 300, 350, 380, 415, 465, 510, 545, 622, 678, 724, 788, 880, 937, 954, 998, 1045, 1100, 1212, 1320, 1412]
};

PP.INDICADORES_ECO = {
  pib:           { rotulo: "Crescimento do PIB",       unidade: "% a.a.",   fonte: "IBGE" },
  ipca:          { rotulo: "Inflação (IPCA)",          unidade: "% a.a.",   fonte: "IBGE" },
  selic:         { rotulo: "Taxa Selic (dez.)",        unidade: "% a.a.",   fonte: "BCB" },
  cambio:        { rotulo: "Câmbio R$/US$ (dez.)",     unidade: "R$",       fonte: "BCB" },
  desemprego:    { rotulo: "Desocupação (média)",      unidade: "%",        fonte: "IBGE/PNAD" },
  divida:        { rotulo: "Dívida bruta/PIB",         unidade: "% do PIB", fonte: "BCB" },
  salarioMinimo: { rotulo: "Salário mínimo",           unidade: "R$",       fonte: "MTE" }
};

// Presidências por período (para sobrepor contexto político às séries)
PP.GOVERNOS = [
  { presidente: "Lula (1º/2º)",      partido: "PT",   inicio: 2003, fim: 2010 },
  { presidente: "Dilma Rousseff",    partido: "PT",   inicio: 2011, fim: 2016 },
  { presidente: "Michel Temer",      partido: "MDB",  inicio: 2016, fim: 2018 },
  { presidente: "Jair Bolsonaro",    partido: "PL",   inicio: 2019, fim: 2022 },
  { presidente: "Lula (3º)",         partido: "PT",   inicio: 2023, fim: 2026 }
];

/* Séries da API SGS do Banco Central consultadas ao vivo
   (https://api.bcb.gov.br/dados/serie/bcdata.sgs.{codigo}/dados/ultimos/{n}?formato=json) */
PP.SGS_SERIES = [
  { codigo: 432,   rotulo: "Meta Selic",            unidade: "% a.a." },
  { codigo: 433,   rotulo: "IPCA (mensal)",         unidade: "% no mês" },
  { codigo: 13522, rotulo: "IPCA acum. 12 meses",   unidade: "%" },
  { codigo: 1,     rotulo: "Dólar comercial (venda)", unidade: "R$" }
];

/* ------------------------------------------------------------
   Modelos simplificados de impacto de política pública.
   Elasticidades/multiplicadores derivados de literatura empírica
   brasileira (IPEA, BCB, FGV) — valores didáticos de ordem de
   grandeza, NÃO previsões. Cada ferramenta exibe essa ressalva.
   ------------------------------------------------------------ */
PP.MODELOS_POLITICA = [
  {
    id: "transferencia",
    nome: "Transferência de renda (ex.: Bolsa Família)",
    parametro: "Gasto adicional em R$ bilhões/ano",
    min: 0, max: 100, passo: 5, inicial: 30,
    descricao: "Programas de transferência direta têm multiplicador fiscal elevado porque beneficiários de baixa renda consomem quase toda a renda extra (alta propensão marginal a consumir).",
    efeitos: (x) => ([
      { rotulo: "Impulso estimado no PIB", valor: (x * 1.4).toFixed(0) + " R$ bi (multiplicador ≈ 1,4×, ref. IPEA)" },
      { rotulo: "Variação no PIB (%)", valor: "+" + (x * 1.4 / 11000 * 100).toFixed(2) + " p.p. sobre PIB de ~R$ 11 tri" },
      { rotulo: "Famílias alcançadas (R$ 600/mês)", valor: Math.round(x * 1e9 / (600 * 12) / 1e6).toLocaleString("pt-BR") + " milhões" },
      { rotulo: "Pressão fiscal", valor: "+" + (x / 11000 * 100).toFixed(2) + " p.p. de gasto primário/PIB" }
    ]),
    referencia: "Multiplicadores de transferências focalizadas ≈ 1,3–1,8 (IPEA, 2013; Banco Mundial, 2020)."
  },
  {
    id: "selic",
    nome: "Política monetária (variação da Selic)",
    parametro: "Variação da taxa Selic em pontos percentuais",
    min: -5, max: 5, passo: 0.25, inicial: 1,
    descricao: "A política monetária age com defasagem de 6 a 18 meses: juros mais altos encarecem crédito, reduzem demanda e inflação, mas desaceleram o PIB e elevam o custo da dívida pública.",
    efeitos: (x) => ([
      { rotulo: "Inflação (12–18 meses)", valor: (x > 0 ? "" : "+") + (-x * 0.35).toFixed(2) + " p.p. no IPCA (aprox.)" },
      { rotulo: "Atividade econômica", valor: (x > 0 ? "" : "+") + (-x * 0.25).toFixed(2) + " p.p. no crescimento do PIB" },
      { rotulo: "Custo anual da dívida pública", valor: (x >= 0 ? "+" : "") + (x * 45).toFixed(0) + " R$ bi/ano (dívida indexada ~R$ 4,5 tri)" },
      { rotulo: "Câmbio (tendência)", valor: x > 0 ? "apreciação do real (entrada de capital)" : x < 0 ? "depreciação do real" : "neutro" }
    ]),
    referencia: "Funções de resposta típicas dos modelos do BCB (Relatório de Inflação): 1 p.p. de Selic ≈ 0,3–0,4 p.p. de IPCA em 12m."
  },
  {
    id: "salario",
    nome: "Valorização do salário mínimo",
    parametro: "Aumento real do salário mínimo (%)",
    min: 0, max: 20, passo: 1, inicial: 5,
    descricao: "O salário mínimo indexa aposentadorias, BPC e seguro-desemprego: cada aumento real eleva a renda da base, mas pressiona as contas públicas e pode afetar o emprego formal de baixa produtividade.",
    efeitos: (x) => ([
      { rotulo: "Trabalhadores diretamente afetados", valor: "~25 milhões (empregados no mínimo) + ~28 milhões de benefícios indexados" },
      { rotulo: "Impacto fiscal (Previdência/BPC)", valor: "+" + (x * 4.0).toFixed(0) + " R$ bi/ano (~R$ 400 mi por 0,1% — Tesouro)" },
      { rotulo: "Efeito distributivo", valor: "redução estimada de " + (x * 0.15).toFixed(1) + "% no índice de Gini (elasticidade histórica)" },
      { rotulo: "Massa salarial", valor: "+" + (x * 0.5).toFixed(1) + "% na renda do trabalho da base da distribuição" }
    ]),
    referencia: "Regra de bolso do Tesouro Nacional: +R$ 1 no mínimo ≈ +R$ 400 mi/ano de despesa primária."
  },
  {
    id: "investimento",
    nome: "Investimento público em infraestrutura",
    parametro: "Investimento adicional em R$ bilhões/ano",
    min: 0, max: 150, passo: 10, inicial: 50,
    descricao: "Investimento público tem o maior multiplicador entre os gastos, com efeitos de curto prazo (obras, emprego) e de longo prazo (produtividade, logística).",
    efeitos: (x) => ([
      { rotulo: "Impulso no PIB (curto prazo)", valor: (x * 1.7).toFixed(0) + " R$ bi (multiplicador ≈ 1,7×)" },
      { rotulo: "Empregos diretos e indiretos", valor: Math.round(x * 14000).toLocaleString("pt-BR") + " postos (≈14 mil por R$ 1 bi em construção)" },
      { rotulo: "Variação no PIB (%)", valor: "+" + (x * 1.7 / 11000 * 100).toFixed(2) + " p.p." },
      { rotulo: "Efeito de longo prazo", valor: "ganho de produtividade e redução do 'custo Brasil' logístico" }
    ]),
    referencia: "Multiplicadores de investimento público no Brasil ≈ 1,5–2,0 (IPEA; FGV IBRE)."
  },
  {
    id: "educacao",
    nome: "Gasto em educação básica",
    parametro: "Gasto adicional em R$ bilhões/ano",
    min: 0, max: 80, passo: 5, inicial: 20,
    descricao: "Educação é a política com maior retorno de longuíssimo prazo: os efeitos sobre renda aparecem quando as coortes beneficiadas entram no mercado de trabalho (15–20 anos).",
    efeitos: (x) => ([
      { rotulo: "Alunos beneficiados (custo-aluno ~R$ 8 mil/ano)", valor: Math.round(x * 1e9 / 8000 / 1e6).toLocaleString("pt-BR") + " milhões de matrículas equivalentes" },
      { rotulo: "Retorno privado por ano extra de escolaridade", valor: "≈ +10–15% de renda individual (mincerian returns, Brasil)" },
      { rotulo: "Efeito de longo prazo no PIB", valor: "+".concat((x * 2.0).toFixed(0), " R$ bi/ano após maturação (retorno social ≈ 2×)"),},
      { rotulo: "Efeito distributivo", valor: "forte — educação pública básica é progressiva na distribuição de renda" }
    ]),
    referencia: "Retornos mincerianos de escolaridade no Brasil ≈ 11%/ano (Psacharopoulos; IPEA)."
  }
];
