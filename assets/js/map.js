/* ============================================================
   Mapa territorial do Brasil (coroplético por UF).
   1º: tenta baixar a malha oficial do IBGE (API de malhas v3)
       e renderiza o mapa geográfico real em SVG.
   2º: sem rede, usa o cartograma de mosaico embutido (grid).
   ============================================================ */

window.PP = window.PP || {};

PP.mapa = (function () {
  const IBGE_MALHA_URL =
    "https://servicodados.ibge.gov.br/api/v3/malhas/paises/BR?formato=application/vnd.geo+json&qualidade=minima&intrarregiao=UF";

  // código IBGE → sigla da UF
  const COD_UF = {
    11: "RO", 12: "AC", 13: "AM", 14: "RR", 15: "PA", 16: "AP", 17: "TO",
    21: "MA", 22: "PI", 23: "CE", 24: "RN", 25: "PB", 26: "PE", 27: "AL", 28: "SE", 29: "BA",
    31: "MG", 32: "ES", 33: "RJ", 35: "SP",
    41: "PR", 42: "SC", 43: "RS",
    50: "MS", 51: "MT", 52: "GO", 53: "DF"
  };

  const W = 760, H = 720;
  let geo = null;          // GeoJSON da malha (se carregou)
  let indicadorAtual = "lula2022";
  let ufSelecionada = null;

  const $ = (id) => document.getElementById(id);
  const porUF = () => Object.fromEntries(PP.ESTADOS.map((e) => [e.uf, e]));

  /* ---------- projeção simples (equiretangular c/ correção de latitude) ---------- */
  function projetor(features) {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const k = Math.cos((-14 * Math.PI) / 180); // latitude média do Brasil
    const cada = (coords, fn) => {
      if (typeof coords[0] === "number") fn(coords);
      else coords.forEach((c) => cada(c, fn));
    };
    features.forEach((f) => cada(f.geometry.coordinates, ([lon, lat]) => {
      const x = lon * k, y = -lat;
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }));
    const s = Math.min((W - 20) / (maxX - minX), (H - 20) / (maxY - minY));
    return ([lon, lat]) => [
      10 + (lon * k - minX) * s,
      10 + (-lat - minY) * s
    ];
  }

  function geoParaPath(geometry, proj) {
    const anel = (r) => r.map((pt, i) => (i ? "L" : "M") + proj(pt).map((v) => v.toFixed(1)).join(",")).join("") + "Z";
    const poly = (p) => p.map(anel).join("");
    return geometry.type === "Polygon" ? poly(geometry.coordinates)
         : geometry.type === "MultiPolygon" ? geometry.coordinates.map(poly).join("")
         : "";
  }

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

  /* ---------- render ---------- */
  function render() {
    const wrap = $("map-svg-wrap");
    const { cor, legenda } = escalaCor(indicadorAtual);
    const dados = porUF();
    let svg;

    if (geo) {
      const proj = projetor(geo.features);
      const paths = geo.features.map((f) => {
        const uf = COD_UF[String(f.properties.codarea).slice(0, 2)];
        const e = dados[uf];
        if (!e) return "";
        return '<path class="uf-shape" data-uf="' + uf + '" d="' + geoParaPath(f.geometry, proj) +
               '" fill="' + cor(e[indicadorAtual]) + '"><title>' + e.nome + "</title></path>";
      }).join("");
      svg = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Mapa do Brasil por UF">' + paths + "</svg>";
    } else {
      // cartograma de mosaico (fallback offline)
      const T = 74, G = 6;
      const tiles = PP.ESTADOS.map((e) => {
        const [c, r] = e.grid;
        const x = 20 + c * (T + G), y = 20 + r * (T + G);
        return '<g class="uf-shape" data-uf="' + e.uf + '">' +
          '<rect x="' + x + '" y="' + y + '" width="' + T + '" height="' + T +
          '" rx="8" fill="' + cor(e[indicadorAtual]) + '"></rect>' +
          '<text class="uf-tile-label" x="' + (x + 10) + '" y="' + (y + 24) + '">' + e.uf + "</text></g>";
      }).join("");
      svg = '<svg viewBox="0 0 600 660" role="img" aria-label="Cartograma do Brasil por UF">' + tiles + "</svg>" +
            '<p style="font-size:11.5px;color:var(--text-muted)">Cartograma esquemático (malha geográfica do IBGE indisponível sem conexão).</p>';
    }
    wrap.innerHTML = svg;

    wrap.querySelectorAll(".uf-shape").forEach((el) => {
      const e = dados[el.dataset.uf];
      el.addEventListener("mousemove", (ev) => moverTooltip(ev, e));
      el.addEventListener("mouseleave", esconderTooltip);
      el.addEventListener("click", () => { ufSelecionada = e.uf; renderDetalhe(); });
    });

    renderLegenda(legenda);
    renderTabela();
    renderDetalhe();
  }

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

  /* ---------- init ---------- */
  function init() {
    const sel = $("map-indicador");
    sel.innerHTML = Object.entries(PP.INDICADORES_UF)
      .map(([k, m]) => '<option value="' + k + '"' + (k === indicadorAtual ? " selected" : "") + ">" + m.rotulo + "</option>")
      .join("");
    sel.addEventListener("change", () => { indicadorAtual = sel.value; render(); });

    render(); // desenha já com o fallback

    fetch(IBGE_MALHA_URL)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((gj) => { if (gj && gj.features && gj.features.length) { geo = gj; render(); } })
      .catch(() => { /* mantém o cartograma */ });
  }

  return { init };
})();
