/* ============================================================
   Ferramentas de análise de dados:
   1. Construtor de gráficos (séries nacionais 2003–2024)
   2. Comparador de estados
   3. Dispersão & correlação entre indicadores estaduais
   4. Simulador didático de impacto de políticas públicas
   ============================================================ */

window.PP = window.PP || {};

PP.analise = (function () {
  const $ = (id) => document.getElementById(id);
  let ferramenta = "construtor";

  /* =============== 1. Construtor de gráficos =============== */
  const selecionados = new Set(["pib", "ipca"]);
  let tipoGrafico = "line";

  function initConstrutor() {
    $("cb-indicadores").innerHTML = Object.entries(PP.INDICADORES_ECO).map(([k, m]) =>
      '<button class="chip' + (selecionados.has(k) ? " active" : "") + '" data-k="' + k + '">' +
      m.rotulo + "</button>").join("");
    $("cb-indicadores").querySelectorAll(".chip").forEach((c) =>
      c.addEventListener("click", () => {
        const k = c.dataset.k;
        selecionados.has(k) ? selecionados.delete(k) : selecionados.add(k);
        c.classList.toggle("active");
        renderConstrutor();
      }));
    $("cb-tipo").addEventListener("change", () => { tipoGrafico = $("cb-tipo").value; renderConstrutor(); });
    renderConstrutor();
  }

  function renderConstrutor() {
    // destrói gráficos antigos deste bloco antes de recriar os canvases
    Object.keys(PP._charts).filter((k) => k.startsWith("cbchart-")).forEach((k) => {
      PP._charts[k].destroy(); delete PP._charts[k];
    });

    const grupos = {}; // unidade → [indicadores]  (nunca 2 escalas num mesmo eixo)
    [...selecionados].forEach((k) => {
      const u = PP.INDICADORES_ECO[k].unidade;
      (grupos[u] = grupos[u] || []).push(k);
    });

    const wrap = $("cb-charts");
    if (!selecionados.size) {
      wrap.innerHTML = '<p style="color:var(--text-muted)">Selecione ao menos um indicador acima.</p>';
      return;
    }
    wrap.innerHTML = Object.entries(grupos).map(([u, ks], i) =>
      '<div class="card"><h3>' + ks.map((k) => PP.INDICADORES_ECO[k].rotulo).join(" · ") +
      '</h3><p class="subtitle">Eixo em ' + u + " — fonte: " +
      [...new Set(ks.map((k) => PP.INDICADORES_ECO[k].fonte))].join(", ") +
      '</p><div class="chart-box"><canvas id="cbchart-' + i + '"></canvas></div></div>').join("");

    Object.entries(grupos).forEach(([u, ks], i) => {
      PP.desenhar("cbchart-" + i, {
        type: tipoGrafico,
        data: {
          labels: PP.ECONOMIA.anos,
          datasets: ks.map((k, j) => ({
            label: PP.INDICADORES_ECO[k].rotulo,
            data: PP.ECONOMIA[k],
            borderColor: PP.PALETA[j],
            backgroundColor: tipoGrafico === "bar" ? PP.PALETA[j] : PP.PALETA[j] + "22",
            fill: false,
            spanGaps: false
          }))
        },
        options: {
          maintainAspectRatio: false,
          plugins: { legend: { display: ks.length > 1 } },
          scales: PP.escalas(u.startsWith("%") ? "%" : "", { zero: tipoGrafico === "bar" })
        }
      });
    });
  }

  /* =============== 2. Comparador de estados =============== */
  function initComparador() {
    const ops = PP.ESTADOS.map((e) => '<option value="' + e.uf + '">' + e.nome + "</option>").join("");
    $("cmp-a").innerHTML = ops; $("cmp-a").value = "SP";
    $("cmp-b").innerHTML = ops; $("cmp-b").value = "BA";
    $("cmp-a").addEventListener("change", renderComparador);
    $("cmp-b").addEventListener("change", renderComparador);
    renderComparador();
  }

  function renderComparador() {
    const a = PP.ESTADOS.find((e) => e.uf === $("cmp-a").value);
    const b = PP.ESTADOS.find((e) => e.uf === $("cmp-b").value);
    const inds = Object.keys(PP.INDICADORES_UF);

    // normaliza cada indicador para % do máximo nacional (eixo único 0–100)
    const maxes = Object.fromEntries(inds.map((k) => [k, Math.max(...PP.ESTADOS.map((e) => e[k]))]));
    PP.desenhar("cmp-chart", {
      type: "bar",
      data: {
        labels: inds.map((k) => PP.INDICADORES_UF[k].rotulo),
        datasets: [
          { label: a.nome, data: inds.map((k) => (a[k] / maxes[k]) * 100), backgroundColor: PP.PALETA[0] },
          { label: b.nome, data: inds.map((k) => (b[k] / maxes[k]) * 100), backgroundColor: PP.PALETA[1] }
        ]
      },
      options: {
        indexAxis: "y",
        maintainAspectRatio: false,
        interaction: { mode: "index", axis: "y", intersect: false },
        plugins: {
          legend: { display: true },
          tooltip: { callbacks: { label: (c) => {
            const uf = c.datasetIndex === 0 ? a : b;
            const k = inds[c.dataIndex];
            return c.dataset.label + ": " + PP.INDICADORES_UF[k].fmt(uf[k]) +
                   " (" + c.parsed.x.toFixed(0) + "% do máx. nacional)";
          } } }
        },
        scales: {
          x: { min: 0, max: 100, grid: { color: PP.TEMA.grid }, border: { display: false },
               ticks: { color: PP.TEMA.muted, callback: (v) => v + "%" },
               title: { display: true, text: "% do máximo entre as 27 UFs", color: PP.TEMA.muted } },
          y: { grid: { display: false }, border: { color: PP.TEMA.baseline }, ticks: { color: PP.TEMA.ink2 } }
        }
      }
    });

    $("cmp-table").innerHTML =
      '<div class="table-wrap"><table class="data"><thead><tr><th>Indicador</th><th class="num">' +
      a.nome + '</th><th class="num">' + b.nome + "</th></tr></thead><tbody>" +
      inds.map((k) => {
        const m = PP.INDICADORES_UF[k];
        return "<tr><td>" + m.rotulo + '</td><td class="num">' + m.fmt(a[k]) +
               '</td><td class="num">' + m.fmt(b[k]) + "</td></tr>";
      }).join("") +
      "<tr><td>Governador(a)</td><td class='num'>" + a.governador + " (" + a.partidoGov +
      ")</td><td class='num'>" + b.governador + " (" + b.partidoGov + ")</td></tr>" +
      "</tbody></table></div>";
  }

  /* =============== 3. Dispersão & correlação =============== */
  function initDispersao() {
    const ops = Object.entries(PP.INDICADORES_UF)
      .map(([k, m]) => '<option value="' + k + '">' + m.rotulo + "</option>").join("");
    $("disp-x").innerHTML = ops; $("disp-x").value = "pibPerCapita";
    $("disp-y").innerHTML = ops; $("disp-y").value = "lula2022";
    $("disp-x").addEventListener("change", renderDispersao);
    $("disp-y").addEventListener("change", renderDispersao);
    renderDispersao();
  }

  function renderDispersao() {
    const kx = $("disp-x").value, ky = $("disp-y").value;
    const mx = PP.INDICADORES_UF[kx], my = PP.INDICADORES_UF[ky];
    const xs = PP.ESTADOS.map((e) => e[kx]);
    const ys = PP.ESTADOS.map((e) => e[ky]);
    const r = PP.stats.pearson(xs, ys);
    const { a, b } = PP.stats.regressao(xs, ys);
    const xmin = Math.min(...xs), xmax = Math.max(...xs);

    PP.desenhar("disp-chart", {
      data: {
        datasets: [
          {
            type: "scatter",
            label: "UFs",
            data: PP.ESTADOS.map((e) => ({ x: e[kx], y: e[ky], uf: e.nome + " (" + e.uf + ")" })),
            backgroundColor: PP.PALETA[0],
            pointRadius: 6,
            pointHoverRadius: 9,
            pointBorderColor: PP.TEMA.surface,
            pointBorderWidth: 2
          },
          {
            type: "line",
            label: "Tendência (regressão linear)",
            data: [{ x: xmin, y: a + b * xmin }, { x: xmax, y: a + b * xmax }],
            borderColor: PP.PALETA[3],
            borderDash: [6, 5],
            pointRadius: 0
          }
        ]
      },
      options: {
        maintainAspectRatio: false,
        interaction: { mode: "nearest", intersect: true },
        plugins: {
          legend: { display: true },
          tooltip: { callbacks: {
            label: (c) => c.raw.uf
              ? [c.raw.uf, mx.rotulo + ": " + mx.fmt(c.raw.x), my.rotulo + ": " + my.fmt(c.raw.y)]
              : null
          } }
        },
        scales: {
          x: { type: "linear", grid: { color: PP.TEMA.grid }, border: { display: false },
               ticks: { color: PP.TEMA.muted }, title: { display: true, text: mx.rotulo, color: PP.TEMA.muted } },
          y: { grid: { color: PP.TEMA.grid }, border: { display: false },
               ticks: { color: PP.TEMA.muted }, title: { display: true, text: my.rotulo, color: PP.TEMA.muted } }
        }
      }
    });

    const forca = Math.abs(r) >= 0.7 ? "forte" : Math.abs(r) >= 0.4 ? "moderada" : Math.abs(r) >= 0.2 ? "fraca" : "desprezível";
    const sentido = r > 0 ? "positiva" : "negativa";
    $("disp-result").innerHTML =
      "Correlação de Pearson: <b>r = " + r.toFixed(3) + "</b> — associação " + forca +
      (Math.abs(r) >= 0.2 ? " e " + sentido : "") + " entre <b>" + mx.rotulo + "</b> e <b>" + my.rotulo +
      "</b> nas 27 UFs. Reta ajustada: y = " + a.toFixed(2) + (b >= 0 ? " + " : " − ") +
      Math.abs(b).toFixed(4) + "·x. <br><span style='font-size:12.5px'>⚠️ Correlação não implica causalidade: " +
      "unidades federativas diferem em dezenas de dimensões não observadas aqui.</span>";
  }

  /* =============== 4. Simulador de políticas =============== */
  let modeloAtual = PP.MODELOS_POLITICA[0].id;

  function initSimulador() {
    $("sim-modelo").innerHTML = PP.MODELOS_POLITICA
      .map((m) => '<option value="' + m.id + '">' + m.nome + "</option>").join("");
    $("sim-modelo").addEventListener("change", () => { modeloAtual = $("sim-modelo").value; montarSimulador(); });
    montarSimulador();
  }

  function montarSimulador() {
    const m = PP.MODELOS_POLITICA.find((x) => x.id === modeloAtual);
    $("sim-desc").textContent = m.descricao;
    const sl = $("sim-slider");
    sl.min = m.min; sl.max = m.max; sl.step = m.passo; sl.value = m.inicial;
    sl.oninput = renderSimulador;
    renderSimulador();
  }

  function renderSimulador() {
    const m = PP.MODELOS_POLITICA.find((x) => x.id === modeloAtual);
    const v = parseFloat($("sim-slider").value);
    $("sim-param").innerHTML = m.parametro + ": <span class='sim-value'>" +
      v.toLocaleString("pt-BR") + "</span>";
    $("sim-efeitos").innerHTML = m.efeitos(v).map((e) =>
      '<tr><td>' + e.rotulo + '</td><td class="num">' + e.valor + "</td></tr>").join("");
    $("sim-ref").textContent = "Referência: " + m.referencia +
      " Este é um modelo linear didático de ordem de grandeza — não substitui avaliação de impacto (RCTs, diff-in-diff) nem os modelos estruturais do BCB/IPEA.";
  }

  /* =============== navegação entre ferramentas =============== */
  function trocar(nova) {
    ferramenta = nova;
    document.querySelectorAll("#analysis-tabs .chip").forEach((c) =>
      c.classList.toggle("active", c.dataset.tool === nova));
    document.querySelectorAll(".analysis-pane").forEach((p) =>
      p.style.display = p.id === "pane-" + nova ? "block" : "none");
  }

  function init() {
    document.querySelectorAll("#analysis-tabs .chip").forEach((c) =>
      c.addEventListener("click", () => trocar(c.dataset.tool)));
    initConstrutor();
    initComparador();
    initDispersao();
    initSimulador();
    trocar("construtor");
  }

  return { init };
})();
