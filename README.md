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

> Com conexão à internet a aplicação carrega o Chart.js (CDN), a **malha territorial
> oficial do IBGE** (API de malhas v3) e **indicadores em tempo real do Banco Central**
> (API SGS). Sem conexão, tudo degrada graciosamente para os dados embarcados e um
> cartograma esquemático.

## Módulos

| Módulo | O que oferece |
|---|---|
| **Visão Geral** | Painel-síntese: partidos, eleitorado, Congresso, PIB×IPCA e composição da Câmara |
| **Sistema Político** | Três Poderes, funções essenciais à Justiça, regras eleitorais (quociente, cláusula de barreira, federações), federalismo |
| **Partidos** | Ficha completa dos 29 partidos registrados no TSE: origem, trajetória, ideologia, dirigentes, bancadas, filiados, federações e links para site oficial, estatuto/registro no TSE e referência |
| **Mapa Territorial** | Coroplético das 27 UFs (malha IBGE ao vivo) cruzando 2º turno de 2022, PIB, IDH, Gini, desemprego e mais; dossiê por estado e ranking |
| **Economia** | Séries 2003–2024 (PIB, IPCA, Selic, câmbio, desemprego, dívida, salário mínimo), médias por governo e indicadores ao vivo via API do BCB |
| **Análise de Dados** | Construtor de gráficos, comparador de estados, correlação de Pearson com regressão linear e simulador didático de impacto de políticas públicas |
| **História** | Linha do tempo da Colônia à Nova República e galeria de presidentes |
| **Notícias & Fontes** | Diretório curado: imprensa política, checagem de fatos, canais oficiais e portais de dados abertos |

## Ferramentas de análise

- **Construtor de gráficos** — combine indicadores macroeconômicos em linhas ou barras.
  Indicadores com unidades diferentes são renderizados em gráficos separados
  (regra de eixo único: nunca duas escalas na mesma área de plotagem).
- **Comparador de estados** — barras pareadas normalizadas pelo máximo nacional +
  tabela de valores absolutos.
- **Correlação & dispersão** — dispersão das 27 UFs entre quaisquer dois indicadores,
  com correlação de Pearson, reta de regressão e alerta explícito de que correlação
  não implica causalidade.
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
index.html               página única com os 8 módulos
assets/css/style.css     tema escuro + componentes
assets/js/data/*.js      bases de dados embarcadas (estados, partidos, economia,
                         história, sistema político, fontes)
assets/js/charts.js      tema de gráficos, paleta e estatística (Pearson, regressão)
assets/js/map.js         coroplético SVG (malha IBGE com fallback em cartograma)
assets/js/analysis.js    as quatro ferramentas de análise
assets/js/app.js         navegação e renderização dos módulos
```

Sem framework, sem build: HTML + CSS + JavaScript puro, com Chart.js (CDN) como única
biblioteca. A paleta de dados usa uma escala categórica validada para daltonismo em
superfície escura, escala sequencial de um só matiz para magnitudes (mapa) e escala
divergente azul↔vermelho com ponto médio neutro para o dado eleitoral.

## Avisos

Projeto educativo e analítico. Não é afiliado a nenhum partido, órgão público ou
veículo de imprensa. Os modelos do simulador são simplificações lineares para fins
didáticos e **não** constituem previsão econômica.
