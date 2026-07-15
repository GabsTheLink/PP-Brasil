# PP·Brasil — Plataforma de Inteligência Política

Aplicação web analítica sobre o sistema político brasileiro, inspirada em plataformas de
inteligência de dados (estilo Palantir): múltiplos módulos que cruzam dados eleitorais,
econômicos, históricos e institucionais em um único painel.

## Como executar

Não há build nem dependências para instalar — é uma aplicação estática:

```bash
# opção 1: qualquer servidor estático
python3 -m http.server 8080
# e abra http://localhost:8080

# opção 2: abrir index.html diretamente no navegador
```

> O app funciona **100% offline** (Chart.js, Leaflet e as fronteiras reais dos estados
> estão embarcados no repositório). Com internet, ele ainda adiciona: mapa interativo
> estilo Google Maps (OpenStreetMap + malha oficial do IBGE), **indicadores em tempo
> real do Banco Central** (API SGS) e o **conector ao vivo da Câmara dos Deputados**
> (parlamentares e despesas da cota).

## Módulos

| Módulo | O que oferece |
|---|---|
| **Visão Geral** | Painel-síntese: partidos, eleitorado, Congresso, PIB×IPCA e composição da Câmara |
| **Sistema Político** | Três Poderes, funções essenciais à Justiça, regras eleitorais (quociente, cláusula de barreira, federações), federalismo |
| **Governo & Dados** | Composição atual dos três Poderes (Presidência e ministérios, mesas da Câmara/Senado, os 11 ministros do STF), conectores ao vivo da API da Câmara — busca de deputados + cota parlamentar e **votações nominais do Plenário com placar por partido** — e 16 conectores oficiais: Portal da Transparência (gastos, emendas), SIGA Brasil, CEAPS, DivulgaCandContas, DataJud, SIDRA e mais |
| **Partidos** | Ficha completa dos 29 partidos registrados no TSE: origem, trajetória, ideologia, dirigentes, bancadas, filiados, federações e links para site oficial, estatuto/registro no TSE e referência |
| **Mapa Territorial** | Coroplético com as **fronteiras geográficas reais** dos 27 estados (embarcadas, offline) + modo interativo Leaflet/OpenStreetMap com zoom e popups, incluindo **camada de municípios** (malha IBGE por estado, com população do Censo 2022 via API SIDRA ao clicar); dossiê por estado e ranking |
| **Economia** | Séries 2003–2024 (PIB, IPCA, Selic, câmbio, desemprego, dívida, salário mínimo), médias por governo e indicadores ao vivo via API do BCB |
| **Análise de Dados** | Construtor de gráficos, comparador de estados, correlação & dispersão, ranking regional, matriz de correlação e simulador didático de impacto de políticas públicas — com exportação CSV |
| **História** | Linha do tempo da Colônia à Nova República e galeria de presidentes |
| **Notícias & Fontes** | Diretório curado: imprensa política, checagem de fatos, canais oficiais e portais de dados abertos |

## Ferramentas de análise

- **Construtor de gráficos** — combine indicadores macroeconômicos em linhas ou barras,
  com exportação CSV. Indicadores com unidades diferentes são renderizados em gráficos
  separados (regra de eixo único: nunca duas escalas na mesma área de plotagem).
- **Comparador de estados** — barras pareadas normalizadas pelo máximo nacional +
  tabela de valores absolutos, com exportação CSV.
- **Correlação & dispersão** — dispersão das 27 UFs entre quaisquer dois indicadores,
  com correlação de Pearson, reta de regressão e alerta explícito de que correlação
  não implica causalidade.
- **Ranking de estados** — top N por indicador com filtro por região, média e
  desvio-padrão do recorte, e exportação CSV.
- **Matriz de correlação** — todos os pares de indicadores estaduais de uma vez;
  clicar numa célula abre a dispersão correspondente.
- **Simulador de políticas** — modelos lineares didáticos (transferência de renda,
  Selic, salário mínimo, investimento público, educação) com multiplicadores de
  ordem de grandeza extraídos da literatura empírica brasileira (IPEA, BCB, FGV).

## Dados e fontes

- **Embarcados (snapshot 2024–2025):** IBGE (Censo 2022, Contas Regionais 2021, PNAD),
  TSE (resultados 2022, registro partidário), BCB (Selic, câmbio, dívida), PNUD (IDHM).
  Os valores são aproximados/arredondados para fins analíticos e educativos — cada
  módulo linka as fontes oficiais para os dados vigentes.
- **Ao vivo:** API SGS do Banco Central (Selic, IPCA, dólar) e API de malhas do IBGE.
- Presidências partidárias, filiações e bancadas mudam com frequência; as fichas dos
  partidos apontam para o TSE, onde estão registro e estatuto atualizados.

## Arquitetura

```
index.html                    página única com os 9 módulos
assets/css/style.css          tema escuro + componentes
assets/js/data/*.js           bases de dados embarcadas (estados, partidos, economia,
                              história, sistema político, governo, fontes)
assets/js/data/br-svg.js      fronteiras reais dos 27 estados (SVG; @svg-maps/brazil,
                              MIT, base Wikimedia Commons)
assets/js/charts.js           tema de gráficos, paleta, estatística e exportação CSV
assets/js/map.js              coroplético SVG offline + modo Leaflet/OSM com malha IBGE
assets/js/analysis.js         as seis ferramentas de análise
assets/js/governo.js          composição dos Poderes + conector da API da Câmara
assets/js/app.js              navegação e renderização dos módulos
assets/vendor/                Chart.js 4.4.3 e Leaflet 1.9 embarcados
```

Sem framework, sem build: HTML + CSS + JavaScript puro, com Chart.js e Leaflet
embarcados. A paleta de dados usa uma escala categórica validada para daltonismo em
superfície escura, escala sequencial de um só matiz para magnitudes (mapa) e escala
divergente azul↔vermelho com ponto médio neutro para o dado eleitoral.

## Avisos

Projeto educativo e analítico. Não é afiliado a nenhum partido, órgão público ou
veículo de imprensa. Os modelos do simulador são simplificações lineares para fins
didáticos e **não** constituem previsão econômica.
