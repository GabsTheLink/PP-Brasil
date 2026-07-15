/* ============================================================
   PP-Brasil — módulo principal: navegação, visão geral,
   sistema político, partidos, economia (com dados ao vivo do
   Banco Central), história e diretório de fontes.
   ============================================================ */

window.PP = window.PP || {};

(function () {
  const $ = (id) => document.getElementById(id);
  const E = PP.ECONOMIA;
  const ultimo = (arr) => arr.filter((v) => v != null).at(-1);

  /* ================= navegação ================= */
  const renderizadas = new Set();
  function abrirAba(id) {
    document.querySelectorAll(".rail-nav button").forEach((b) =>
      b.classList.toggle("active", b.dataset.tab === id));
    document.querySelectorAll(".tab-section").forEach((s) =>
      s.classList.toggle("active", s.id === "tab-" + id));
    if (!renderizadas.has(id)) {
      renderizadas.add(id);
      ({ visao: renderVisao, sistema: renderSistema, partidos: renderPartidos,
         mapa: () => PP.mapa.init(), economia: renderEconomia,
         analise: () => PP.analise.init(), historia: renderHistoria,
         fontes: renderFontes, governo: () => PP.governo.init() }[id] || (() => {}))();
    }
    window.scrollTo({ top: 0 });
  }

  /* ================= visão geral ================= */
  function tile(rotulo, valor, unidade, contexto) {
    return '<div class="card stat-tile"><h3>' + rotulo + '</h3><div class="value">' + valor +
      (unidade ? ' <span class="unit">' + unidade + "</span>" : "") +
      '</div><div class="context">' + contexto + "</div></div>";
  }

  function renderVisao() {
    const totalFiliados = PP.PARTIDOS.reduce((a, p) => a + p.filiados, 0);
    $("visao-tiles").innerHTML =
      tile("Partidos registrados no TSE", PP.PARTIDOS.length, "", "4 federações partidárias vigentes") +
      tile("Eleitorado", "155", "mi", "eleitores aptos (TSE, 2024)") +
      tile("Congresso Nacional", "513 + 81", "", "deputados federais + senadores") +
      tile("Filiados a partidos", (totalFiliados / 1000).toFixed(1).replace(".", ","), "mi", "soma aproximada (TSE)") +
      tile("Crescimento do PIB", ultimo(E.pib).toFixed(1).replace(".", ","), "%", "em 2024 (IBGE)") +
      tile("Inflação IPCA", ultimo(E.ipca).toFixed(1).replace(".", ","), "%", "acumulado 2024 (IBGE)") +
      tile("Municípios", "5.570", "", "entes federativos autônomos") +
      tile("Unidades da Federação", "27", "", "26 estados + Distrito Federal");

    // PIB × inflação (ambos em %, um único eixo)
    PP.desenhar("visao-chart-eco", {
      type: "line",
      data: {
        labels: E.anos,
        datasets: [
          { label: "Crescimento do PIB (%)", data: E.pib, borderColor: PP.PALETA[0], backgroundColor: PP.PALETA[0] },
          { label: "Inflação IPCA (%)", data: E.ipca, borderColor: PP.PALETA[1], backgroundColor: PP.PALETA[1] }
        ]
      },
      options: { maintainAspectRatio: false, plugins: { legend: { display: true } },
                 scales: PP.escalas("%", { zero: false }) }
    });

    // composição da Câmara (identidade partidária → cor oficial de cada partido)
    const seats = PP.CONGRESSO_2022.camara;
    const corPartido = (nome) => {
      const p = PP.PARTIDOS.find((x) => x.sigla === nome || x.nome === nome ||
        (nome === "União Brasil" && x.sigla === "UNIÃO"));
      return p ? p.cor : "#55544f";
    };
    PP.desenhar("visao-chart-camara", {
      type: "bar",
      data: {
        labels: seats.map((s) => s[0]),
        datasets: [{ label: "Cadeiras", data: seats.map((s) => s[1]),
                     backgroundColor: seats.map((s) => corPartido(s[0])) }]
      },
      options: {
        indexAxis: "y", maintainAspectRatio: false,
        plugins: { legend: { display: false },
          tooltip: { callbacks: { label: (c) => c.parsed.x + " cadeiras (" + (c.parsed.x / 513 * 100).toFixed(1) + "%)" } } },
        scales: {
          x: { grid: { color: PP.TEMA.grid }, border: { display: false }, ticks: { color: PP.TEMA.muted } },
          y: { grid: { display: false }, border: { color: PP.TEMA.baseline }, ticks: { color: PP.TEMA.ink2, autoSkip: false, font: { size: 11 } } }
        }
      }
    });
    $("visao-camara-nota").textContent = PP.CONGRESSO_2022.nota;
  }

  /* ================= sistema político ================= */
  function renderSistema() {
    $("sistema-poderes").innerHTML = PP.PODERES.map((p) =>
      '<div class="card power-card"><h3>' + p.nome + '</h3><div class="who">' + p.quem +
      "</div><ul>" + p.itens.map((i) => "<li>" + i + "</li>").join("") + "</ul></div>").join("");

    $("sistema-eleitoral").innerHTML = PP.SISTEMA_ELEITORAL.map((s) =>
      '<div class="card"><h3>' + s.titulo + '</h3><p style="font-size:13.5px;color:var(--text-secondary)">' +
      s.texto + "</p></div>").join("");

    $("sistema-federacoes").innerHTML =
      '<div class="table-wrap"><table class="data"><thead><tr><th>Federação</th><th>Partidos</th><th class="num">Desde</th></tr></thead><tbody>' +
      PP.FEDERACOES.map((f) => "<tr><td>" + f.nome + "</td><td>" + f.membros.join(" · ") +
        '</td><td class="num">' + f.desde + "</td></tr>").join("") + "</tbody></table></div>";
  }

  /* ================= partidos ================= */
  let filtroEspectro = "Todos";
  let buscaPartido = "";

  function renderPartidos() {
    $("partidos-chips").innerHTML = ["Todos", ...PP.ESPECTROS].map((e) =>
      '<button class="chip' + (e === filtroEspectro ? " active" : "") + '" data-e="' + e + '">' + e + "</button>").join("");
    $("partidos-chips").querySelectorAll(".chip").forEach((c) =>
      c.addEventListener("click", () => { filtroEspectro = c.dataset.e; renderPartidos(); }));
    $("partidos-busca").oninput = (ev) => { buscaPartido = ev.target.value.toLowerCase(); desenharCards(); };
    desenharCards();
  }

  function desenharCards() {
    const lista = PP.PARTIDOS
      .filter((p) => filtroEspectro === "Todos" || p.espectro === filtroEspectro)
      .filter((p) => !buscaPartido || (p.sigla + " " + p.nome + " " + p.ideologia.join(" "))
        .toLowerCase().includes(buscaPartido))
      .sort((a, b) => b.camara2022 - a.camara2022);

    $("partidos-grid").innerHTML = lista.map((p) =>
      '<div class="party-card" style="--pc:' + p.cor + '" data-sigla="' + p.sigla + '">' +
      '<span class="numero">' + p.numero + '</span><div class="sigla">' + p.sigla + "</div>" +
      '<div class="nome">' + p.nome + '</div>' +
      '<div class="meta"><span>' + p.espectro + "</span><span>" + p.camara2022 + " dep.</span></div></div>").join("") ||
      '<p style="color:var(--text-muted)">Nenhum partido encontrado.</p>';

    $("partidos-grid").querySelectorAll(".party-card").forEach((c) =>
      c.addEventListener("click", () => abrirPartido(c.dataset.sigla)));
  }

  function abrirPartido(sigla) {
    const p = PP.PARTIDOS.find((x) => x.sigla === sigla);
    const kv = (k, v) => '<div class="kv"><div class="k">' + k + '</div><div class="v">' + v + "</div></div>";
    $("modal-body").innerHTML =
      "<h2>" + p.sigla + ' <kbd class="num">' + p.numero + "</kbd></h2>" +
      '<div class="modal-sub">' + p.nome + " · <span class='badge'>" + p.espectro + "</span> " +
      p.ideologia.map((i) => "<span class='badge'>" + i + "</span>").join(" ") + "</div>" +
      '<div class="kv-grid">' +
      kv("Fundação", p.fundacao) + kv("Registro no TSE", p.registro) +
      kv("Presidência nacional", p.presidente) +
      kv("Filiados (aprox.)", p.filiados >= 1000 ? (p.filiados / 1000).toFixed(1).replace(".", ",") + " mi" : p.filiados + " mil") +
      kv("Câmara (eleitos 2022)", p.camara2022 + " / 513") +
      kv("Senado (aprox. 2023)", p.senado + " / 81") +
      kv("Governadores (2022)", p.governadores + " / 27") +
      (p.federacao ? kv("Federação", p.federacao) : "") +
      "</div>" +
      "<h4>Origem</h4><p>" + p.origem + "</p>" +
      "<h4>Trajetória</h4><p>" + p.historia + "</p>" +
      "<h4>Principais bandeiras</h4><ul>" + p.posicoes.map((x) => "<li>" + x + "</li>").join("") + "</ul>" +
      '<h4>Links oficiais</h4><p class="links">' +
      '<a href="' + p.site + '" target="_blank" rel="noopener">Site oficial ↗</a>' +
      '<a href="' + PP.TSE_REGISTRO_URL + '" target="_blank" rel="noopener">Registro e estatuto no TSE ↗</a>' +
      '<a href="' + p.wiki + '" target="_blank" rel="noopener">Wikipédia ↗</a></p>' +
      '<p class="note">Snapshot 2024–2025: presidências, filiações e bancadas mudam com frequência — os links oficiais acima têm os dados vigentes.</p>';
    $("modal-backdrop").classList.add("open");
  }

  /* ================= economia ================= */
  function renderEconomia() {
    $("eco-tiles").innerHTML =
      tile("PIB 2024", "+" + ultimo(E.pib).toFixed(1).replace(".", ","), "%", "crescimento real (IBGE)") +
      tile("IPCA 2024", ultimo(E.ipca).toFixed(1).replace(".", ","), "%", "inflação acumulada no ano") +
      tile("Selic (dez/2024)", ultimo(E.selic).toFixed(2).replace(".", ","), "% a.a.", "meta definida pelo Copom") +
      tile("Salário mínimo 2024", "R$ " + ultimo(E.salarioMinimo).toLocaleString("pt-BR"), "", "R$ 1.518 a partir de 2025");

    fetchDadosVivos();

    const cfgLinha = (rotulos, series, unidade, zero) => ({
      type: "line",
      data: { labels: rotulos, datasets: series.map((s, i) => ({
        label: s.label, data: s.data, borderColor: PP.PALETA[i], backgroundColor: PP.PALETA[i] + "22",
        fill: series.length === 1, spanGaps: false })) },
      options: { maintainAspectRatio: false, plugins: { legend: { display: series.length > 1 } },
                 scales: PP.escalas(unidade, { zero }) }
    });

    PP.desenhar("eco-pib", {
      type: "bar",
      data: { labels: E.anos, datasets: [{ label: "Crescimento do PIB (%)", data: E.pib,
        backgroundColor: E.pib.map((v) => (v >= 0 ? PP.PALETA[0] : PP.PALETA[7])) }] },
      options: { maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: PP.escalas("%") }
    });
    PP.desenhar("eco-juros", cfgLinha(E.anos, [
      { label: "IPCA (% a.a.)", data: E.ipca },
      { label: "Selic dez. (% a.a.)", data: E.selic }
    ], "%", true));
    PP.desenhar("eco-cambio", cfgLinha(E.anos, [{ label: "R$/US$ (dez.)", data: E.cambio }], "", false));
    PP.desenhar("eco-desemprego", cfgLinha(E.anos, [{ label: "Desocupação (%)", data: E.desemprego }], "%", true));
    PP.desenhar("eco-divida", cfgLinha(E.anos, [{ label: "Dívida bruta (% PIB)", data: E.divida }], "%", false));
    PP.desenhar("eco-salario", {
      type: "bar",
      data: { labels: E.anos, datasets: [{ label: "Salário mínimo (R$)", data: E.salarioMinimo, backgroundColor: PP.PALETA[4] }] },
      options: { maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: PP.escalas("") }
    });

    $("eco-governos").innerHTML =
      '<div class="table-wrap"><table class="data"><thead><tr><th>Período</th><th>Presidente</th><th>Partido</th>' +
      '<th class="num">PIB médio</th><th class="num">IPCA médio</th></tr></thead><tbody>' +
      PP.GOVERNOS.map((g) => {
        const idx = E.anos.map((a, i) => (a >= g.inicio && a <= Math.min(g.fim, 2024) ? i : -1)).filter((i) => i >= 0);
        const med = (serie) => PP.stats.media(idx.map((i) => serie[i]).filter((v) => v != null));
        return "<tr><td>" + g.inicio + "–" + g.fim + "</td><td>" + g.presidente + "</td><td>" + g.partido +
          '</td><td class="num">' + med(E.pib).toFixed(1).replace(".", ",") + "%</td><td class=\"num\">" +
          med(E.ipca).toFixed(1).replace(".", ",") + "%</td></tr>";
      }).join("") + "</tbody></table></div>";
  }

  function fetchDadosVivos() {
    const alvo = $("eco-live");
    alvo.innerHTML = '<p style="color:var(--text-muted);font-size:13px">Consultando a API SGS do Banco Central…</p>';
    Promise.all(PP.SGS_SERIES.map((s) =>
      fetch("https://api.bcb.gov.br/dados/serie/bcdata.sgs." + s.codigo + "/dados/ultimos/1?formato=json")
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((j) => ({ ...s, data: j[0].data, valor: parseFloat(j[0].valor) }))
        .catch(() => ({ ...s, erro: true }))
    )).then((res) => {
      const ok = res.filter((r) => !r.erro);
      if (!ok.length) {
        alvo.innerHTML = '<p style="color:var(--text-muted);font-size:13px">Sem conexão com a API do Banco Central — exibindo apenas a série histórica embarcada.</p>';
        return;
      }
      alvo.innerHTML = '<div class="grid cols-4">' + ok.map((r) =>
        '<div class="card stat-tile"><h3><span class="live-dot"></span>' + r.rotulo + '</h3>' +
        '<div class="value">' + r.valor.toLocaleString("pt-BR", { maximumFractionDigits: 4 }) +
        ' <span class="unit">' + r.unidade + '</span></div>' +
        '<div class="context">API SGS/BCB · ref. ' + r.data + "</div></div>").join("") + "</div>";
    });
  }

  /* ================= história ================= */
  function renderHistoria() {
    $("historia-eras").innerHTML = PP.HISTORIA.map((era) =>
      '<div class="era-block"><h2>' + era.era + ' <span class="era-range">' + era.periodo + "</span></h2>" +
      '<p style="color:var(--text-secondary);font-size:14px;margin-bottom:14px">' + era.resumo + "</p>" +
      '<div class="timeline">' + era.eventos.map((ev) =>
        '<div class="tl-item" style="--tlc:' + era.cor + '"><span class="tl-year">' + ev.ano +
        '</span><div class="tl-title">' + ev.titulo + '</div><div class="tl-text">' + ev.texto + "</div></div>").join("") +
      "</div></div>").join("");

    $("historia-presidentes").innerHTML =
      '<div class="table-wrap"><table class="data"><thead><tr><th>Presidente</th><th>Partido</th><th>Mandato</th><th>Marcas do governo</th></tr></thead><tbody>' +
      PP.PRESIDENTES_RECENTES.map((p) =>
        "<tr><td>" + p.nome + "</td><td>" + p.partido + "</td><td>" + p.mandato +
        '</td><td style="white-space:normal;min-width:340px">' + p.nota + "</td></tr>").join("") +
      "</tbody></table></div>";
  }

  /* ================= fontes ================= */
  let filtroFonte = "Todos";
  function renderFontes() {
    $("fontes-chips").innerHTML = PP.TIPOS_FONTE.map((t) =>
      '<button class="chip' + (t === filtroFonte ? " active" : "") + '" data-t="' + t + '">' + t + "</button>").join("");
    $("fontes-chips").querySelectorAll(".chip").forEach((c) =>
      c.addEventListener("click", () => { filtroFonte = c.dataset.t; renderFontes(); }));

    $("fontes-grid").innerHTML = PP.FONTES
      .filter((f) => filtroFonte === "Todos" || f.tipo === filtroFonte)
      .map((f) =>
        '<a class="card source-card" href="' + f.url + '" target="_blank" rel="noopener">' +
        '<div class="src-name">' + f.nome + " <span>↗</span></div>" +
        '<div class="src-desc">' + f.desc + '</div>' +
        '<div class="src-tags"><span class="badge">' + f.tipo + "</span></div></a>").join("");
  }

  /* ================= boot ================= */
  document.addEventListener("DOMContentLoaded", () => {
    PP.configurarChartDefaults();
    document.querySelectorAll(".rail-nav button").forEach((b) =>
      b.addEventListener("click", () => abrirAba(b.dataset.tab)));
    $("modal-close").addEventListener("click", () => $("modal-backdrop").classList.remove("open"));
    $("modal-backdrop").addEventListener("click", (ev) => {
      if (ev.target === $("modal-backdrop")) $("modal-backdrop").classList.remove("open");
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") $("modal-backdrop").classList.remove("open");
    });
    abrirAba("visao");
  });
})();
