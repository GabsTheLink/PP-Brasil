/* ============================================================
   Linha do tempo da história política do Brasil e galeria de
   presidentes da República.
   ============================================================ */

window.PP = window.PP || {};

PP.HISTORIA = [
  {
    era: "Brasil Colônia", periodo: "1500–1822", cor: "var(--series-4)",
    resumo: "Três séculos de administração portuguesa: capitanias hereditárias, governo-geral, economia escravista de exportação (açúcar, ouro) e revoltas nativistas que prefiguram a independência.",
    eventos: [
      { ano: 1500, titulo: "Chegada de Cabral", texto: "Início da colonização portuguesa." },
      { ano: 1549, titulo: "Governo-Geral", texto: "Tomé de Sousa centraliza a administração colonial em Salvador." },
      { ano: 1789, titulo: "Inconfidência Mineira", texto: "Conjuração separatista em Minas; Tiradentes torna-se mártir republicano." },
      { ano: 1808, titulo: "Corte portuguesa no Rio", texto: "Fuga da família real; abertura dos portos e elevação do Brasil a Reino Unido (1815)." }
    ]
  },
  {
    era: "Império", periodo: "1822–1889", cor: "var(--series-2)",
    resumo: "Monarquia constitucional sob Pedro I e Pedro II: Poder Moderador, parlamentarismo às avessas, economia cafeeira e escravidão, abolida somente em 1888.",
    eventos: [
      { ano: 1822, titulo: "Independência", texto: "Pedro I proclama a independência; Império do Brasil." },
      { ano: 1824, titulo: "1ª Constituição", texto: "Outorgada, cria o Poder Moderador acima dos demais." },
      { ano: 1840, titulo: "Golpe da Maioridade", texto: "Pedro II assume aos 14 anos; estabilidade do Segundo Reinado." },
      { ano: 1888, titulo: "Lei Áurea", texto: "Abolição da escravidão, sem reforma agrária ou integração dos libertos." },
      { ano: 1889, titulo: "Proclamação da República", texto: "Golpe militar liderado por Deodoro da Fonseca depõe a monarquia." }
    ]
  },
  {
    era: "República Velha", periodo: "1889–1930", cor: "var(--series-5)",
    resumo: "República oligárquica: política dos governadores, 'café com leite' (SP × MG), coronelismo, voto de cabresto e exclusão da maioria da população do processo eleitoral.",
    eventos: [
      { ano: 1891, titulo: "1ª Constituição republicana", texto: "Federalismo, presidencialismo e voto aberto masculino (não secreto)." },
      { ano: 1896, titulo: "Canudos", texto: "Guerra de Canudos expõe o abismo social do sertão." },
      { ano: 1922, titulo: "Ano-chave", texto: "Semana de Arte Moderna, fundação do PCB e Revolta dos 18 do Forte: nasce a contestação à ordem oligárquica." },
      { ano: 1930, titulo: "Revolução de 1930", texto: "Getúlio Vargas chega ao poder e encerra a Primeira República." }
    ]
  },
  {
    era: "Era Vargas e República de 46", periodo: "1930–1964", cor: "var(--series-3)",
    resumo: "Getúlio Vargas domina o período: Estado Novo (ditadura, 1937–45), leis trabalhistas (CLT), industrialização nacional-desenvolvimentista; depois, democracia de 1946 com PSD, UDN e PTB.",
    eventos: [
      { ano: 1932, titulo: "Revolução Constitucionalista", texto: "São Paulo se levanta exigindo constituição; derrota militar, vitória política (Constituinte de 1934, voto feminino)." },
      { ano: 1937, titulo: "Estado Novo", texto: "Golpe de Vargas: ditadura, censura (DIP) e corporativismo." },
      { ano: 1943, titulo: "CLT", texto: "Consolidação das Leis do Trabalho, marco do trabalhismo." },
      { ano: 1954, titulo: "Suicídio de Vargas", texto: "'Saio da vida para entrar na história' — crise política profunda." },
      { ano: 1956, titulo: "Anos JK", texto: "Juscelino Kubitschek: '50 anos em 5', industrialização e construção de Brasília (1960)." },
      { ano: 1961, titulo: "Renúncia de Jânio", texto: "Crise da posse de João Goulart; parlamentarismo temporário (1961–63)." }
    ]
  },
  {
    era: "Regime Militar", periodo: "1964–1985", cor: "var(--series-6)",
    resumo: "Ditadura militar de 21 anos: atos institucionais, bipartidarismo forçado (ARENA × MDB), censura, tortura e desaparecimentos; 'milagre econômico' seguido de crise da dívida; abertura 'lenta, gradual e segura'.",
    eventos: [
      { ano: 1964, titulo: "Golpe de 1964", texto: "Deposição de João Goulart; militares assumem o poder." },
      { ano: 1968, titulo: "AI-5", texto: "Ato Institucional nº 5: fechamento do Congresso, censura total, auge da repressão." },
      { ano: 1974, titulo: "Distensão", texto: "Geisel inicia abertura política; MDB cresce nas urnas." },
      { ano: 1979, titulo: "Anistia e pluripartidarismo", texto: "Lei da Anistia; fim do bipartidarismo — nascem PT, PDT, PTB e o PMDB." },
      { ano: 1984, titulo: "Diretas Já", texto: "Maior mobilização popular da história; emenda Dante de Oliveira derrotada no Congresso." }
    ]
  },
  {
    era: "Nova República", periodo: "1985–hoje", cor: "var(--series-1)",
    resumo: "Redemocratização, Constituição Cidadã de 1988, estabilização com o Plano Real, alternância PT × PSDB, impeachments de Collor (1992) e Dilma (2016), ascensão do bolsonarismo e polarização contemporânea.",
    eventos: [
      { ano: 1985, titulo: "Fim do regime militar", texto: "Tancredo Neves eleito indiretamente morre antes da posse; José Sarney assume." },
      { ano: 1988, titulo: "Constituição Cidadã", texto: "Nova Constituição: direitos sociais, SUS, voto facultativo aos 16." },
      { ano: 1989, titulo: "1ª eleição direta pós-ditadura", texto: "Collor derrota Lula no 2º turno." },
      { ano: 1992, titulo: "Impeachment de Collor", texto: "Renúncia durante o processo; caras-pintadas nas ruas; Itamar assume." },
      { ano: 1994, titulo: "Plano Real", texto: "FHC estabiliza a moeda e vence a eleição; fim da hiperinflação." },
      { ano: 2002, titulo: "Lula presidente", texto: "Ex-metalúrgico eleito; era de crescimento com inclusão social (Bolsa Família, 2003)." },
      { ano: 2013, titulo: "Jornadas de Junho", texto: "Protestos de massa difusos; início da crise de representação." },
      { ano: 2014, titulo: "Lava Jato", texto: "Maior operação anticorrupção da história; abala todo o sistema partidário." },
      { ano: 2016, titulo: "Impeachment de Dilma", texto: "Afastamento por pedaladas fiscais; Temer assume com agenda liberal (teto de gastos)." },
      { ano: 2018, titulo: "Eleição de Bolsonaro", texto: "Onda conservadora e antipetista leva o capitão reformado ao Planalto." },
      { ano: 2022, titulo: "Lula III", texto: "Eleição mais apertada da história (50,9% × 49,1%); terceira via colapsa." },
      { ano: 2023, titulo: "8 de Janeiro", texto: "Invasão das sedes dos Três Poderes por golpistas; resposta institucional do STF/Congresso." }
    ]
  }
];

PP.PRESIDENTES_RECENTES = [
  { nome: "José Sarney",        partido: "PMDB",  mandato: "1985–1990", nota: "Transição democrática; Constituição de 1988; hiperinflação e planos Cruzado/Bresser/Verão." },
  { nome: "Fernando Collor",    partido: "PRN",   mandato: "1990–1992", nota: "Primeiro eleito direto pós-ditadura; abertura comercial; renunciou durante impeachment." },
  { nome: "Itamar Franco",      partido: "PMDB",  mandato: "1992–1994", nota: "Governo de coalizão; lançou o Plano Real com FHC na Fazenda." },
  { nome: "Fernando H. Cardoso",partido: "PSDB",  mandato: "1995–2002", nota: "Estabilização monetária, privatizações, LRF, tripé macroeconômico; reeleição criada em 1997." },
  { nome: "Luiz Inácio Lula da Silva", partido: "PT", mandato: "2003–2010", nota: "Boom de commodities, Bolsa Família, ProUni, pré-sal; saiu com ~87% de aprovação." },
  { nome: "Dilma Rousseff",     partido: "PT",    mandato: "2011–2016", nota: "Primeira mulher presidente; nova matriz econômica, recessão de 2015–16 e impeachment." },
  { nome: "Michel Temer",       partido: "MDB",   mandato: "2016–2018", nota: "Teto de gastos (EC 95), reforma trabalhista; denúncias da JBS." },
  { nome: "Jair Bolsonaro",     partido: "PSL→PL",mandato: "2019–2022", nota: "Reforma da Previdência, pandemia de Covid-19, auxílio emergencial; inelegível até 2030 (TSE, 2023)." },
  { nome: "Luiz Inácio Lula da Silva", partido: "PT", mandato: "2023–", nota: "Terceiro mandato; novo arcabouço fiscal, reforma tributária (EC 132/2023), reconstrução ambiental." }
];
