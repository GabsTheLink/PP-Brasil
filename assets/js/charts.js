/* ============================================================
   Tema e utilitários de gráficos (Chart.js) + funções estatísticas.
   Paleta categórica validada para superfície escura (ver README).
   ============================================================ */

window.PP = window.PP || {};

PP.PALETA = ["#3987e5", "#008300", "#d55181", "#c98500", "#199e70", "#d95926", "#9085e9", "#e66767"];

PP.TEMA = {
  surface: "#1a1a19",
  grid: "#2c2c2a",
  baseline: "#383835",
  ink: "#ffffff",
  ink2: "#c3c2b7",
  muted: "#898781"
};

// Rampa sequencial (azul) — em superfície escura o valor baixo recua para o fundo
PP.RAMPA_SEQ = ["#0d366b", "#104281", "#184f95", "#1c5cab", "#256abf", "#2a78d6", "#3987e5", "#5598e7", "#86b6ef", "#cde2fb"];

PP.chartsDisponiveis = () => typeof window.Chart !== "undefined";

PP.configurarChartDefaults = function () {
  if (!PP.chartsDisponiveis()) return;
  const C = window.Chart;
  C.defaults.locale = "pt-BR";
  C.defaults.color = PP.TEMA.ink2;
  C.defaults.borderColor = PP.TEMA.grid;
  C.defaults.font.family = 'system-ui, -apple-system, "Segoe UI", sans-serif';
  C.defaults.font.size = 12;
  C.defaults.plugins.legend.labels.boxWidth = 12;
  C.defaults.plugins.legend.labels.boxHeight = 12;
  C.defaults.plugins.tooltip.backgroundColor = "#2a2a28";
  C.defaults.plugins.tooltip.borderColor = "rgba(255,255,255,0.10)";
  C.defaults.plugins.tooltip.borderWidth = 1;
  C.defaults.plugins.tooltip.titleColor = "#ffffff";
  C.defaults.plugins.tooltip.bodyColor = "#c3c2b7";
  C.defaults.plugins.tooltip.padding = 10;
  C.defaults.elements.line.borderWidth = 2;
  C.defaults.elements.line.tension = 0.25;
  C.defaults.elements.point.radius = 0;
  C.defaults.elements.point.hoverRadius = 5;
  C.defaults.elements.bar.borderRadius = 4;
  C.defaults.interaction = { mode: "index", intersect: false };
};

PP._charts = {};

/** Cria/recria um gráfico num canvas, destruindo instância anterior. */
PP.desenhar = function (canvasId, config) {
  const el = document.getElementById(canvasId);
  if (!el) return null;
  if (!PP.chartsDisponiveis()) {
    const box = el.parentElement;
    if (box && !box.querySelector(".offline-msg")) {
      const msg = document.createElement("p");
      msg.className = "offline-msg";
      msg.style.cssText = "color:var(--text-muted);font-size:13px;padding:20px;";
      msg.textContent = "Gráficos indisponíveis: a biblioteca Chart.js não pôde ser carregada (sem conexão com o CDN).";
      box.appendChild(msg);
    }
    return null;
  }
  if (PP._charts[canvasId]) PP._charts[canvasId].destroy();
  PP._charts[canvasId] = new Chart(el.getContext("2d"), config);
  return PP._charts[canvasId];
};

/** Escalas padrão (grade discreta, eixo recessivo). */
PP.escalas = function (unidadeY, opts = {}) {
  return {
    x: {
      grid: { display: false },
      border: { color: PP.TEMA.baseline },
      ticks: { color: PP.TEMA.muted, maxRotation: 0, autoSkipPadding: 12 }
    },
    y: {
      grid: { color: PP.TEMA.grid },
      border: { display: false },
      beginAtZero: opts.zero !== false,
      ticks: {
        color: PP.TEMA.muted,
        callback: (v) => PP.fmtNum(v) + (unidadeY ? " " + unidadeY : "")
      },
      title: opts.tituloY ? { display: true, text: opts.tituloY, color: PP.TEMA.muted } : undefined
    }
  };
};

PP.fmtNum = function (v, dec) {
  if (v === null || v === undefined || Number.isNaN(v)) return "—";
  return Number(v).toLocaleString("pt-BR", { maximumFractionDigits: dec ?? 2 });
};

/* ---------------- Estatística ---------------- */
PP.stats = {
  media(xs) {
    const v = xs.filter((x) => x != null);
    return v.reduce((a, b) => a + b, 0) / v.length;
  },
  desvio(xs) {
    const v = xs.filter((x) => x != null);
    const m = PP.stats.media(v);
    return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1));
  },
  /** Correlação de Pearson entre dois vetores pareados. */
  pearson(xs, ys) {
    const pares = xs.map((x, i) => [x, ys[i]]).filter(([a, b]) => a != null && b != null);
    const n = pares.length;
    const mx = PP.stats.media(pares.map((p) => p[0]));
    const my = PP.stats.media(pares.map((p) => p[1]));
    let num = 0, dx = 0, dy = 0;
    for (const [x, y] of pares) {
      num += (x - mx) * (y - my);
      dx += (x - mx) ** 2;
      dy += (y - my) ** 2;
    }
    return num / Math.sqrt(dx * dy);
  },
  /** Regressão linear simples: retorna {a, b} de y = a + b·x. */
  regressao(xs, ys) {
    const pares = xs.map((x, i) => [x, ys[i]]).filter(([a, b]) => a != null && b != null);
    const mx = PP.stats.media(pares.map((p) => p[0]));
    const my = PP.stats.media(pares.map((p) => p[1]));
    let num = 0, den = 0;
    for (const [x, y] of pares) {
      num += (x - mx) * (y - my);
      den += (x - mx) ** 2;
    }
    const b = num / den;
    return { a: my - b * mx, b };
  }
};

/** Gera e baixa um CSV (separador ';', padrão pt-BR/Excel). */
PP.baixarCSV = function (nomeArquivo, linhas) {
  const esc = (c) => {
    const s = String(c ?? "");
    return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const csv = "﻿" + linhas.map((l) => l.map(esc).join(";")).join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = nomeArquivo;
  a.click();
  URL.revokeObjectURL(a.href);
};

/* Interpolação linear entre cores hex (para rampas do mapa). */
PP.lerpCor = function (c1, c2, t) {
  const p = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  const [r1, g1, b1] = p(c1), [r2, g2, b2] = p(c2);
  const h = (x) => Math.round(x).toString(16).padStart(2, "0");
  return "#" + h(r1 + (r2 - r1) * t) + h(g1 + (g2 - g1) * t) + h(b1 + (b2 - b1) * t);
};

/** Cor numa rampa multi-parada, t ∈ [0,1]. */
PP.corNaRampa = function (rampa, t) {
  const n = rampa.length - 1;
  const pos = Math.min(Math.max(t, 0), 1) * n;
  const i = Math.min(Math.floor(pos), n - 1);
  return PP.lerpCor(rampa[i], rampa[i + 1], pos - i);
};
