/* ============================================================
   Mapa territorial do Brasil (coroplético por UF).
   Dois modos:
   · SVG — fronteiras geográficas reais embarcadas (funciona
     offline; fonte @svg-maps/brazil, base Wikimedia Commons)
   · Interativo — Leaflet + OpenStreetMap com a malha oficial
     do IBGE sobreposta (estilo Google Maps: zoom, arrastar)
   ============================================================ */

window.PP = window.PP || {};

PP.mapa = (function () {
  const IBGE_MALHA_URL =
    "https://servicodados.ibge.gov.br/api/v3/malhas/paises/BR?formato=application/vnd.geo+json&qualidade=minima&intrarregiao=UF";

  // código IBGE → sigla da UF (para a malha do IBGE no modo interativo)
  const COD_UF = {
    11: "RO", 12: "AC", 13: "AM", 14: "RR", 15: "PA", 16: "AP", 17: "TO",
    21: "MA", 22: "PI", 23: "CE", 24: "RN", 25: "PB", 26: "PE", 27: "AL", 28: "SE", 29: "BA",
    31: "MG", 32: "ES", 33: "RJ", 35: "SP",
    41: "PR", 42: "SC", 43: "RS",
    50: "MS", 51: "MT", 52: "GO", 53: "DF"
  };

  let indicadorAtual = "lula2022";
  let ufSelecionada = null;
  let modo = "svg";               // "svg" | "leaflet"
  let leafletMap = null, leafletLayer = null, leafletGeo = null, leafletErro = false;
  let muniLayer = null, muniNomes = {};

  const $ = (id) => document.getElementById(id);
  const porUF = () => Object.fromEntries(PP.ESTADOS.map((e) => [e.uf, e]));

  /* ---------- escala de cor ---------- */
  function escalaCor(indicador) {
    const meta = PP.INDICADORES_UF[indicador];
    const vals = PP.ESTADOS.map((e) => e[indicador]);
    const min = Math.min(...vals), max = Math.max(...vals);
    if (meta.divergente) {
      // divergente em torno de 50%: azul (oposição) ↔ neutro ↔ vermelho (PT)
      return {
        cor(v) {
          const t = (v - 50) / Math.max(max - 50, 50 - min); // -1..1
          return t >= 0
            ? PP.lerpCor("#383835", "#e66767", Math.min(t, 1))
            : PP.lerpCor("#383835", "#3987e5", Math.min(-t, 1));
        },
        legenda: { tipo: "div", esq: "Bolsonaro (PL)", dir: "Lula (PT)", min, max }
      };
    }
    return {
      cor: (v) => PP.corNaRampa(PP.RAMPA_SEQ, (v - min) / (max - min || 1)),
      legenda: { tipo: "seq", min, max }
    };
  }

  /* ---------- tooltip ---------- */
  function moverTooltip(ev, estado) {
    const tt = $("map-tooltip");
    const meta = PP.INDICADORES_UF[indicadorAtual];
    tt.innerHTML =
      "<b>" + estado.nome + " (" + estado.uf + ")</b>" +
      '<div class="row"><span>' + meta.rotulo + "</span><span>" + meta.fmt(estado[indicadorAtual]) + "</span></div>" +
      '<div class="row"><span>Governador(a)</span><span>' + estado.governador + " · " + estado.partidoGov + "</span></div>" +
      '<div class="row"><span>Região</span><span>' + estado.regiao + "</span></div>";
    tt.style.display = "block";
    const x = Math.min(ev.clientX + 14, window.innerWidth - 280);
    tt.style.left = x + "px";
    tt.style.top = ev.clientY + 14 + "px";
  }
  function esconderTooltip() { $("map-tooltip").style.display = "none"; }

  /* ---------- modo SVG: fronteiras reais embarcadas ---------- */
  function renderSvg() {
    const wrap = $("map-svg-wrap");
    const { cor } = escalaCor(indicadorAtual);
    const dados = porUF();
    const paths = Object.entries(PP.BR_SVG.paths).map(([uf, d]) => {
      const e = dados[uf];
      return '<path class="uf-shape" data-uf="' + uf + '" d="' + d +
             '" fill="' + cor(e[indicadorAtual]) + '"><title>' + e.nome + "</title></path>";
    }).join("");
    wrap.innerHTML =
      '<svg viewBox="' + PP.BR_SVG.viewBox + '" role="img" aria-label="Mapa do Brasil por unidade da federação">' +
      paths + "</svg>";

    wrap.querySelectorAll(".uf-shape").forEach((el) => {
      const e = dados[el.dataset.uf];
      el.addEventListener("mousemove", (ev) => moverTooltip(ev, e));
      el.addEventListener("mouseleave", esconderTooltip);
      el.addEventListener("click", () => { ufSelecionada = e.uf; renderDetalhe(); });
    });
  }

  /* ---------- modo interativo: Leaflet + OSM + malha IBGE ---------- */
  function initLeaflet() {
    if (leafletMap || typeof window.L === "undefined") return;
    leafletMap = L.map("map-leaflet", { center: [-14.5, -53], zoom: 4, minZoom: 3, maxZoom: 12 });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; colaboradores do <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(leafletMap);

    fetch(IBGE_MALHA_URL)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((gj) => { leafletGeo = gj; desenharCamadaLeaflet(); })
      .catch(() => {
        leafletErro = true;
        $("map-leaflet-status").textContent =
          "Não foi possível baixar a malha do IBGE — o mapa base continua navegável; use o modo SVG para o coroplético.";
      });
  }

  function desenharCamadaLeaflet() {
    if (!leafletMap || !leafletGeo) return;
    const { cor } = escalaCor(indicadorAtual);
    const meta = PP.INDICADORES_UF[indicadorAtual];
    const dados = porUF();
    if (leafletLayer) leafletLayer.remove();
    leafletLayer = L.geoJSON(leafletGeo, {
      style: (f) => {
        const uf = COD_UF[String(f.properties.codarea).slice(0, 2)];
        const e = dados[uf];
        return { color: "#0d0d0d", weight: 1, fillColor: e ? cor(e[indicadorAtual]) : "#555", fillOpacity: 0.72 };
      },
      onEachFeature: (f, layer) => {
        const uf = COD_UF[String(f.properties.codarea).slice(0, 2)];
        const e = dados[uf];
        if (!e) return;
        layer.bindPopup(
          "<b>" + e.nome + " (" + e.uf + ")</b><br>" +
          meta.rotulo + ": <b>" + meta.fmt(e[indicadorAtual]) + "</b><br>" +
          "Governador(a): " + e.governador + " (" + e.partidoGov + ")<br>" +
          "Capital: " + e.capital + " · Região " + e.regiao);
        layer.on("click", () => { ufSelecionada = e.uf; renderDetalhe(); });
      }
    }).addTo(leafletMap);
    $("map-leaflet-status").textContent = "Malha oficial do IBGE sobreposta ao OpenStreetMap — clique num estado para o dossiê; role para dar zoom.";
  }

  /* ---------- camada de municípios (malha IBGE por UF) ---------- */
  function carregarMunicipios(uf) {
    if (!leafletMap) return;
    if (muniLayer) { muniLayer.remove(); muniLayer = null; }
    if (!uf) {
      leafletMap.setView([-14.5, -53], 4);
      if (leafletLayer) leafletLayer.setStyle({ fillOpacity: 0.72 });
      $("map-leaflet-status").textContent = "Camada municipal desativada — exibindo estados.";
      return;
    }
    $("map-leaflet-status").textContent = "Baixando a malha dos municípios de " + uf + " (IBGE)…";
    Promise.all([
      fetch("https://servicodados.ibge.gov.br/api/v3/malhas/estados/" + uf +
            "?formato=application/vnd.geo+json&qualidade=minima&intrarregiao=municipio")
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }),
      fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados/" + uf + "/municipios")
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    ]).then(([gj, nomes]) => {
      muniNomes = Object.fromEntries(nomes.map((m) => [String(m.id), m.nome]));
      if (leafletLayer) leafletLayer.setStyle({ fillOpacity: 0.08 }); // deixa o OSM aparecer
      muniLayer = L.geoJSON(gj, {
        style: { color: "#c98500", weight: 1, fillColor: "#3987e5", fillOpacity: 0.06 },
        onEachFeature: (f, layer) => {
          const cod = String(f.properties.codarea);
          const nome = muniNomes[cod] || "Município " + cod;
          layer.bindPopup("<b>" + nome + " (" + uf + ")</b><br>Código IBGE: " + cod +
            '<br><span class="muni-pop">Buscando população (Censo 2022)…</span>');
          layer.on("popupopen", (ev) => {
            fetch("https://servicodados.ibge.gov.br/api/v3/agregados/4714/periodos/2022/variaveis/93?localidades=N6[" + cod + "]")
              .then((r) => r.json())
              .then((j) => {
                const serie = j[0].resultados[0].series[0].serie;
                const pop = parseInt(Object.values(serie)[0], 10);
                const el = ev.popup.getElement().querySelector(".muni-pop");
                if (el) el.textContent = "População (Censo 2022): " + pop.toLocaleString("pt-BR") + " hab.";
              })
              .catch(() => {
                const el = ev.popup.getElement().querySelector(".muni-pop");
                if (el) el.textContent = "População indisponível (sem conexão com a API SIDRA).";
              });
          });
          layer.on("mouseover", () => layer.setStyle({ weight: 2.2, fillOpacity: 0.25 }));
          layer.on("mouseout", () => layer.setStyle({ weight: 1, fillOpacity: 0.06 }));
        }
      }).addTo(leafletMap);
      leafletMap.fitBounds(muniLayer.getBounds(), { padding: [10, 10] });
      $("map-leaflet-status").textContent = Object.keys(muniNomes).length +
        " municípios de " + uf + " carregados — clique num município para nome e população (Censo 2022).";
    }).catch(() => {
      $("map-leaflet-status").textContent =
        "Não foi possível baixar a malha municipal de " + uf + " (a API do IBGE exige conexão).";
    });
  }

  function trocarModo(novo) {
    modo = novo;
    document.querySelectorAll("#map-modo .chip").forEach((c) =>
      c.classList.toggle("active", c.dataset.modo === novo));
    $("map-svg-card").style.display = novo === "svg" ? "block" : "none";
    $("map-leaflet-card").style.display = novo === "leaflet" ? "block" : "none";
    if (novo === "leaflet") {
      if (typeof window.L === "undefined") {
        $("map-leaflet-status").textContent = "Biblioteca Leaflet não carregada.";
        return;
      }
      initLeaflet();
      setTimeout(() => leafletMap && leafletMap.invalidateSize(), 60);
    }
  }

  /* ---------- painel lateral ---------- */
  function renderLegenda(lg) {
    const el = $("map-legend");
    const meta = PP.INDICADORES_UF[indicadorAtual];
    if (lg.tipo === "div") {
      const stops = [-1, -0.5, 0, 0.5, 1].map((t) =>
        t >= 0 ? PP.lerpCor("#383835", "#e66767", t) : PP.lerpCor("#383835", "#3987e5", -t));
      el.innerHTML = "<span>" + lg.esq + '</span><div class="ramp">' +
        stops.map((c) => '<div style="background:' + c + '"></div>').join("") +
        "</div><span>" + lg.dir + "</span>";
    } else {
      const stops = [0, 0.25, 0.5, 0.75, 1].map((t) => PP.corNaRampa(PP.RAMPA_SEQ, t));
      el.innerHTML = "<span>" + meta.fmt(lg.min) + '</span><div class="ramp">' +
        stops.map((c) => '<div style="background:' + c + '"></div>').join("") +
        "</div><span>" + meta.fmt(lg.max) + "</span>";
    }
  }

  function renderDetalhe() {
    const el = $("map-detail");
    if (!ufSelecionada) {
      el.innerHTML = '<h3>Detalhe da UF</h3><p style="color:var(--text-muted);font-size:13.5px">Clique em um estado no mapa para ver todos os indicadores.</p>';
      return;
    }
    const e = porUF()[ufSelecionada];
    const linhas = Object.entries(PP.INDICADORES_UF).map(([k, m]) =>
      '<tr><td>' + m.rotulo + '</td><td class="num">' + m.fmt(e[k]) + "</td></tr>").join("");
    el.innerHTML =
      "<h3>" + e.nome + " (" + e.uf + ")</h3>" +
      '<p style="font-size:13px;color:var(--text-secondary);margin-bottom:8px">Capital: ' + e.capital +
      " · Região " + e.regiao + "<br>Governador(a): <b style='color:var(--text-primary)'>" + e.governador +
      "</b> (" + e.partidoGov + ")</p>" +
      '<div class="table-wrap"><table class="data"><tbody>' + linhas + "</tbody></table></div>";
  }

  function renderTabela() {
    const meta = PP.INDICADORES_UF[indicadorAtual];
    const ordenado = [...PP.ESTADOS].sort((a, b) => b[indicadorAtual] - a[indicadorAtual]);
    $("map-table").innerHTML =
      "<h3>Ranking — " + meta.rotulo + '</h3><div class="table-wrap"><table class="data"><thead><tr>' +
      '<th>#</th><th>UF</th><th class="num">Valor</th><th>Governador(a)</th></tr></thead><tbody>' +
      ordenado.map((e, i) =>
        "<tr><td>" + (i + 1) + "</td><td>" + e.nome + '</td><td class="num">' + meta.fmt(e[indicadorAtual]) +
        "</td><td>" + e.governador + " (" + e.partidoGov + ")</td></tr>").join("") +
      "</tbody></table></div>";
  }

  function renderTudo() {
    const { legenda } = escalaCor(indicadorAtual);
    renderSvg();
    if (modo === "leaflet") desenharCamadaLeaflet();
    renderLegenda(legenda);
    renderTabela();
    renderDetalhe();
  }

  /* ---------- init ---------- */
  function init() {
    const sel = $("map-indicador");
    sel.innerHTML = Object.entries(PP.INDICADORES_UF)
      .map(([k, m]) => '<option value="' + k + '"' + (k === indicadorAtual ? " selected" : "") + ">" + m.rotulo + "</option>")
      .join("");
    sel.addEventListener("change", () => { indicadorAtual = sel.value; renderTudo(); });

    document.querySelectorAll("#map-modo .chip").forEach((c) =>
      c.addEventListener("click", () => trocarModo(c.dataset.modo)));

    const selMuni = $("map-muni-uf");
    selMuni.innerHTML = '<option value="">— oculta —</option>' +
      PP.ESTADOS.map((e) => '<option value="' + e.uf + '">' + e.nome + " (" + e.uf + ")</option>").join("");
    selMuni.addEventListener("change", () => carregarMunicipios(selMuni.value));

    renderTudo();
  }

  return { init };
})();
