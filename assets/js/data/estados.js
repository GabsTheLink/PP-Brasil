/* ============================================================
   Dados por Unidade da Federação (UF).
   Fontes: IBGE (Censo 2022, Contas Regionais 2021, PNAD Contínua),
   PNUD (IDHM 2021), TSE (2º turno presidencial 2022).
   Valores aproximados — snapshot para fins analíticos; os links
   na aba "Notícias & Fontes" levam às séries oficiais completas.
   ============================================================ */

window.PP = window.PP || {};

// grid: posição [coluna, linha] no cartograma de mosaico (fallback do mapa)
PP.ESTADOS = [
  { uf: "AC", nome: "Acre",                regiao: "Norte",        capital: "Rio Branco",     pop: 830018,   pibBi: 21.4,   pibPerCapita: 24700, idh: 0.710, gini: 0.535, desemprego: 8.7,  lula2022: 30.3, governador: "Gladson Cameli",      partidoGov: "PP",           bancadaCamara: 8,  grid: [0, 2] },
  { uf: "AL", nome: "Alagoas",             regiao: "Nordeste",     capital: "Maceió",         pop: 3127683,  pibBi: 76.3,   pibPerCapita: 23300, idh: 0.684, gini: 0.500, desemprego: 8.9,  lula2022: 58.7, governador: "Paulo Dantas",        partidoGov: "MDB",          bancadaCamara: 9,  grid: [6, 3] },
  { uf: "AP", nome: "Amapá",               regiao: "Norte",        capital: "Macapá",         pop: 733759,   pibBi: 20.1,   pibPerCapita: 24000, idh: 0.688, gini: 0.505, desemprego: 9.8,  lula2022: 52.8, governador: "Clécio Luís",         partidoGov: "Solidariedade",bancadaCamara: 8,  grid: [4, 0] },
  { uf: "AM", nome: "Amazonas",            regiao: "Norte",        capital: "Manaus",         pop: 3941613,  pibBi: 131.5,  pibPerCapita: 30600, idh: 0.700, gini: 0.510, desemprego: 8.6,  lula2022: 51.1, governador: "Wilson Lima",         partidoGov: "União Brasil", bancadaCamara: 8,  grid: [1, 1] },
  { uf: "BA", nome: "Bahia",               regiao: "Nordeste",     capital: "Salvador",       pop: 14141626, pibBi: 352.6,  pibPerCapita: 23600, idh: 0.691, gini: 0.535, desemprego: 10.9, lula2022: 72.2, governador: "Jerônimo Rodrigues",  partidoGov: "PT",           bancadaCamara: 39, grid: [4, 3] },
  { uf: "CE", nome: "Ceará",               regiao: "Nordeste",     capital: "Fortaleza",      pop: 8794957,  pibBi: 194.1,  pibPerCapita: 21200, idh: 0.699, gini: 0.525, desemprego: 7.6,  lula2022: 69.9, governador: "Elmano de Freitas",   partidoGov: "PT",           bancadaCamara: 22, grid: [5, 1] },
  { uf: "DF", nome: "Distrito Federal",    regiao: "Centro-Oeste", capital: "Brasília",       pop: 2817381,  pibBi: 286.9,  pibPerCapita: 92200, idh: 0.814, gini: 0.556, desemprego: 8.4,  lula2022: 41.6, governador: "Ibaneis Rocha",       partidoGov: "MDB",          bancadaCamara: 8,  grid: [3, 3] },
  { uf: "ES", nome: "Espírito Santo",      regiao: "Sudeste",      capital: "Vitória",        pop: 3833712,  pibBi: 186.3,  pibPerCapita: 47700, idh: 0.771, gini: 0.480, desemprego: 5.6,  lula2022: 42.4, governador: "Renato Casagrande",   partidoGov: "PSB",          bancadaCamara: 10, grid: [4, 4] },
  { uf: "GO", nome: "Goiás",               regiao: "Centro-Oeste", capital: "Goiânia",        pop: 7056495,  pibBi: 269.6,  pibPerCapita: 38300, idh: 0.737, gini: 0.470, desemprego: 5.7,  lula2022: 41.2, governador: "Ronaldo Caiado",      partidoGov: "União Brasil", bancadaCamara: 17, grid: [2, 3] },
  { uf: "MA", nome: "Maranhão",            regiao: "Nordeste",     capital: "São Luís",       pop: 6776699,  pibBi: 124.9,  pibPerCapita: 17800, idh: 0.676, gini: 0.520, desemprego: 7.9,  lula2022: 71.2, governador: "Carlos Brandão",      partidoGov: "PSB",          bancadaCamara: 18, grid: [4, 1] },
  { uf: "MT", nome: "Mato Grosso",         regiao: "Centro-Oeste", capital: "Cuiabá",         pop: 3658649,  pibBi: 233.4,  pibPerCapita: 65900, idh: 0.736, gini: 0.465, desemprego: 3.9,  lula2022: 34.9, governador: "Mauro Mendes",        partidoGov: "União Brasil", bancadaCamara: 8,  grid: [1, 3] },
  { uf: "MS", nome: "Mato Grosso do Sul",  regiao: "Centro-Oeste", capital: "Campo Grande",   pop: 2757013,  pibBi: 142.2,  pibPerCapita: 51900, idh: 0.742, gini: 0.480, desemprego: 4.3,  lula2022: 40.0, governador: "Eduardo Riedel",      partidoGov: "PSDB",         bancadaCamara: 8,  grid: [1, 4] },
  { uf: "MG", nome: "Minas Gerais",        regiao: "Sudeste",      capital: "Belo Horizonte", pop: 20539989, pibBi: 857.6,  pibPerCapita: 41200, idh: 0.774, gini: 0.485, desemprego: 5.3,  lula2022: 50.2, governador: "Romeu Zema",          partidoGov: "Novo",         bancadaCamara: 53, grid: [3, 4] },
  { uf: "PA", nome: "Pará",                regiao: "Norte",        capital: "Belém",          pop: 8121025,  pibBi: 262.9,  pibPerCapita: 30300, idh: 0.690, gini: 0.510, desemprego: 7.5,  lula2022: 54.4, governador: "Helder Barbalho",     partidoGov: "MDB",          bancadaCamara: 17, grid: [3, 1] },
  { uf: "PB", nome: "Paraíba",             regiao: "Nordeste",     capital: "João Pessoa",    pop: 3974687,  pibBi: 77.5,   pibPerCapita: 19400, idh: 0.698, gini: 0.520, desemprego: 8.3,  lula2022: 65.4, governador: "João Azevêdo",        partidoGov: "PSB",          bancadaCamara: 12, grid: [6, 2] },
  { uf: "PR", nome: "Paraná",              regiao: "Sul",          capital: "Curitiba",       pop: 11444380, pibBi: 549.9,  pibPerCapita: 47700, idh: 0.769, gini: 0.470, desemprego: 4.5,  lula2022: 37.6, governador: "Ratinho Junior",      partidoGov: "PSD",          bancadaCamara: 30, grid: [2, 5] },
  { uf: "PE", nome: "Pernambuco",          regiao: "Nordeste",     capital: "Recife",         pop: 9058931,  pibBi: 220.8,  pibPerCapita: 23400, idh: 0.719, gini: 0.540, desemprego: 10.5, lula2022: 66.9, governador: "Raquel Lyra",         partidoGov: "PSDB",         bancadaCamara: 25, grid: [5, 2] },
  { uf: "PI", nome: "Piauí",               regiao: "Nordeste",     capital: "Teresina",       pop: 3271199,  pibBi: 64.0,   pibPerCapita: 19900, idh: 0.690, gini: 0.525, desemprego: 8.0,  lula2022: 76.9, governador: "Rafael Fonteles",     partidoGov: "PT",           bancadaCamara: 10, grid: [4, 2] },
  { uf: "RJ", nome: "Rio de Janeiro",      regiao: "Sudeste",      capital: "Rio de Janeiro", pop: 16054524, pibBi: 949.3,  pibPerCapita: 55100, idh: 0.762, gini: 0.545, desemprego: 9.6,  lula2022: 43.4, governador: "Cláudio Castro",      partidoGov: "PL",           bancadaCamara: 46, grid: [4, 5] },
  { uf: "RN", nome: "Rio Grande do Norte", regiao: "Nordeste",     capital: "Natal",          pop: 3302729,  pibBi: 79.3,   pibPerCapita: 22800, idh: 0.728, gini: 0.525, desemprego: 9.5,  lula2022: 62.3, governador: "Fátima Bezerra",      partidoGov: "PT",           bancadaCamara: 8,  grid: [6, 1] },
  { uf: "RS", nome: "Rio Grande do Sul",   regiao: "Sul",          capital: "Porto Alegre",   pop: 10882965, pibBi: 581.3,  pibPerCapita: 51100, idh: 0.771, gini: 0.480, desemprego: 5.2,  lula2022: 43.6, governador: "Eduardo Leite",       partidoGov: "PSDB",         bancadaCamara: 31, grid: [2, 7] },
  { uf: "RO", nome: "Rondônia",            regiao: "Norte",        capital: "Porto Velho",    pop: 1581196,  pibBi: 58.2,   pibPerCapita: 34000, idh: 0.700, gini: 0.460, desemprego: 3.9,  lula2022: 29.4, governador: "Marcos Rocha",        partidoGov: "União Brasil", bancadaCamara: 8,  grid: [1, 2] },
  { uf: "RR", nome: "Roraima",             regiao: "Norte",        capital: "Boa Vista",      pop: 636707,   pibBi: 18.2,   pibPerCapita: 28700, idh: 0.699, gini: 0.510, desemprego: 6.9,  lula2022: 23.9, governador: "Antonio Denarium",    partidoGov: "PP",           bancadaCamara: 8,  grid: [2, 0] },
  { uf: "SC", nome: "Santa Catarina",      regiao: "Sul",          capital: "Florianópolis",  pop: 7610361,  pibBi: 428.6,  pibPerCapita: 56100, idh: 0.792, gini: 0.425, desemprego: 3.0,  lula2022: 30.7, governador: "Jorginho Mello",      partidoGov: "PL",           bancadaCamara: 16, grid: [2, 6] },
  { uf: "SP", nome: "São Paulo",           regiao: "Sudeste",      capital: "São Paulo",      pop: 44411238, pibBi: 2719.8, pibPerCapita: 61200, idh: 0.806, gini: 0.505, desemprego: 6.6,  lula2022: 44.8, governador: "Tarcísio de Freitas", partidoGov: "Republicanos", bancadaCamara: 70, grid: [3, 5] },
  { uf: "SE", nome: "Sergipe",             regiao: "Nordeste",     capital: "Aracaju",        pop: 2210004,  pibBi: 51.9,   pibPerCapita: 23500, idh: 0.702, gini: 0.520, desemprego: 9.7,  lula2022: 67.0, governador: "Fábio Mitidieri",     partidoGov: "PSD",          bancadaCamara: 8,  grid: [5, 3] },
  { uf: "TO", nome: "Tocantins",           regiao: "Norte",        capital: "Palmas",         pop: 1511460,  pibBi: 51.8,   pibPerCapita: 33600, idh: 0.731, gini: 0.490, desemprego: 5.4,  lula2022: 51.7, governador: "Wanderlei Barbosa",   partidoGov: "Republicanos", bancadaCamara: 8,  grid: [3, 2] }
];

// Indicadores disponíveis para mapa / análise por UF
PP.INDICADORES_UF = {
  pop:          { rotulo: "População (Censo 2022)",          unidade: "hab.",      fmt: v => v.toLocaleString("pt-BR") },
  pibBi:        { rotulo: "PIB 2021",                        unidade: "R$ bi",     fmt: v => "R$ " + v.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " bi" },
  pibPerCapita: { rotulo: "PIB per capita 2021",             unidade: "R$/hab.",   fmt: v => "R$ " + v.toLocaleString("pt-BR") },
  idh:          { rotulo: "IDH (2021)",                      unidade: "índice",    fmt: v => v.toFixed(3).replace(".", ",") },
  gini:         { rotulo: "Índice de Gini (renda, aprox.)",  unidade: "índice",    fmt: v => v.toFixed(3).replace(".", ",") },
  desemprego:   { rotulo: "Taxa de desocupação (2024)",      unidade: "%",         fmt: v => v.toFixed(1).replace(".", ",") + "%" },
  lula2022:     { rotulo: "2º turno 2022 — % Lula (PT)",     unidade: "%",         fmt: v => v.toFixed(1).replace(".", ",") + "%", divergente: true },
  bancadaCamara:{ rotulo: "Cadeiras na Câmara dos Deputados",unidade: "deputados", fmt: v => v + " dep." }
};

PP.REGIOES = ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"];
