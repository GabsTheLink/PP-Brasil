/* ============================================================
   Aba Governo: composição atual dos Três Poderes + conectores
   de transparência + explorador ao vivo de parlamentares e
   despesas via API de Dados Abertos da Câmara dos Deputados.
   ============================================================ */

window.PP = window.PP || {};

PP.governo = (function () {
  const $ = (id) => document.getElementById(id);
  const G = () => PP.GOVERNO;

  /* ---------------- composição dos poderes ---------------- */
  function renderPoderes() {
    const g = G();

    $("gov-executivo").innerHTML =
      "<h3>" + g.executivo.titulo + "</h3>" +
      g.executivo.chefia.map((c) =>
        '<p style="margin-bottom:4px"><b style="color:var(--text-primary)">' + c.nome + "</b> — " +
        c.cargo + " (" + c.partido + ")</p>").join("") +
      '<div class="table-wrap" style="margin-top:10px"><table class="data"><thead><tr><th>Pasta</th><th>Ministro(a)</th><th>Partido</th></tr></thead><tbody>' +
      g.executivo.ministros.map((m) =>
        "<tr><td>" + m.pasta + "</td><td>" + m.nome + "</td><td>" + m.partido + "</td></tr>").join("") +
      "</tbody></table></div>" +
      '<p class="note">' + g.executivo.nota + ' <a href="' + g.executivo.fonte.url +
      '" target="_blank" rel="noopener">' + g.executivo.fonte.rotulo + " ↗</a></p>";

    $("gov-legislativo").innerHTML =
      "<h3>" + g.legislativo.titulo + "</h3>" +
      g.legislativo.mesas.map((m) =>
        '<p style="margin-bottom:4px"><b style="color:var(--text-primary)">' + m.casa + "</b><br>" +
        "Presidência: " + m.presidencia + " · " + m.mandato +
        ' · <a href="' + m.url + '" target="_blank" rel="noopener">portal ↗</a></p>').join("") +
      "<ul style='padding-left:18px;margin-top:10px'>" +
      g.legislativo.itens.map((i) => '<li style="color:var(--text-secondary);font-size:13.5px;margin-bottom:4px">' + i + "</li>").join("") +
      "</ul>" +
      '<p class="note"><a href="' + g.legislativo.fonte.url + '" target="_blank" rel="noopener">' +
      g.legislativo.fonte.rotulo + " ↗</a></p>";

    $("gov-judiciario").innerHTML =
      "<h3>" + g.judiciario.titulo + "</h3>" +
      '<div class="table-wrap"><table class="data"><thead><tr><th>Ministro(a)</th><th>Função</th><th>Indicação</th></tr></thead><tbody>' +
      g.judiciario.ministros.map((m) =>
        "<tr><td>" + m.nome + "</td><td>" + m.papel + "</td><td>" + m.indicacao + "</td></tr>").join("") +
      "</tbody></table></div>" +
      "<ul style='padding-left:18px;margin-top:10px'>" +
      g.judiciario.outros.map((i) => '<li style="color:var(--text-secondary);font-size:13.5px;margin-bottom:4px">' + i + "</li>").join("") +
      "</ul>" +
      '<p class="note">Snapshot 2025–2026 — composição vigente em <a href="' + g.judiciario.fonte.url +
      '" target="_blank" rel="noopener">' + g.judiciario.fonte.rotulo + " ↗</a></p>";
  }

  /* ---------------- conectores oficiais ---------------- */
  function renderConectores() {
    const grupos = [...new Set(G().conectores.map((c) => c.grupo))];
    $("gov-conectores").innerHTML = grupos.map((gr) =>
      '<h4 style="font-size:12.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--text-secondary);margin:16px 0 8px">' +
      gr + '</h4><div class="grid cols-3">' +
      G().conectores.filter((c) => c.grupo === gr).map((c) =>
        '<a class="card source-card" href="' + c.url + '" target="_blank" rel="noopener">' +
        '<div class="src-name">' + c.nome + ' <span>↗</span></div>' +
        '<div class="src-desc">' + c.desc + "</div></a>").join("") +
      "</div>").join("");
  }

  /* ---------------- conector ao vivo: Câmara ---------------- */
  function buscarDeputados() {
    const nome = $("dep-busca").value.trim();
    const uf = $("dep-uf").value;
    const alvo = $("dep-lista");
    alvo.innerHTML = '<p style="color:var(--text-muted);font-size:13px">Consultando a API da Câmara…</p>';
    const params = new URLSearchParams({ ordem: "ASC", ordenarPor: "nome", itens: "24" });
    if (nome) params.set("nome", nome);
    if (uf !== "Todas") params.set("siglaUf", uf);

    fetch(PP.CAMARA_API + "/deputados?" + params, { headers: { Accept: "application/json" } })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((j) => {
        if (!j.dados.length) { alvo.innerHTML = '<p style="color:var(--text-muted)">Nenhum deputado encontrado.</p>'; return; }
        alvo.innerHTML = '<div class="grid cols-4">' + j.dados.map((d) =>
          '<div class="card dep-card" data-id="' + d.id + '" data-nome="' + d.nome +
          '" style="cursor:pointer;display:flex;gap:10px;align-items:center">' +
          '<img src="' + d.urlFoto + '" alt="" width="46" height="58" loading="lazy" ' +
          'style="border-radius:6px;object-fit:cover;background:var(--surface-3)" onerror="this.style.display=\'none\'">' +
          '<div><b style="font-size:13.5px">' + d.nome + "</b><br>" +
          '<span style="font-size:12px;color:var(--text-muted)">' + d.siglaPartido + "-" + d.siglaUf +
          "</span></div></div>").join("") + "</div>";
        alvo.querySelectorAll(".dep-card").forEach((c) =>
          c.addEventListener("click", () => carregarDespesas(c.dataset.id, c.dataset.nome)));
      })
      .catch(() => {
        alvo.innerHTML = '<p style="color:var(--text-muted);font-size:13px">Sem conexão com a API da Câmara ' +
          '(dadosabertos.camara.leg.br). Este conector precisa de internet; os links do diretório abaixo ' +
          "abrem os mesmos dados no navegador.</p>";
      });
  }

  function carregarDespesas(id, nome) {
    const alvo = $("dep-despesas");
    alvo.style.display = "block";
    alvo.innerHTML = "<h3>Cota parlamentar — " + nome +
      '</h3><p style="color:var(--text-muted);font-size:13px">Carregando despesas…</p>';
    fetch(PP.CAMARA_API + "/deputados/" + id + "/despesas?ordem=DESC&ordenarPor=dataDocumento&itens=15",
      { headers: { Accept: "application/json" } })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((j) => {
        if (!j.dados.length) {
          alvo.innerHTML = "<h3>Cota parlamentar — " + nome + '</h3><p style="color:var(--text-muted)">Sem despesas registradas recentemente.</p>';
          return;
        }
        const total = j.dados.reduce((a, d) => a + (d.valorLiquido || 0), 0);
        alvo.innerHTML = "<h3>Cota parlamentar — " + nome + "</h3>" +
          '<p class="subtitle">15 lançamentos mais recentes · total exibido: R$ ' +
          total.toLocaleString("pt-BR", { minimumFractionDigits: 2 }) + "</p>" +
          '<div class="table-wrap"><table class="data"><thead><tr><th>Data</th><th>Tipo</th><th>Fornecedor</th>' +
          '<th class="num">Valor (R$)</th></tr></thead><tbody>' +
          j.dados.map((d) =>
            "<tr><td>" + (d.dataDocumento ? d.dataDocumento.slice(0, 10).split("-").reverse().join("/") : "—") +
            '</td><td style="white-space:normal">' + d.tipoDespesa +
            '</td><td style="white-space:normal">' + (d.nomeFornecedor || "—") +
            '</td><td class="num">' + (d.valorLiquido || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 }) +
            "</td></tr>").join("") +
          "</tbody></table></div>" +
          '<p class="note">Fonte: API de Dados Abertos da Câmara (cota para exercício da atividade parlamentar). ' +
          'Histórico completo em <a href="https://www.camara.leg.br/transparencia/gastos-parlamentares" target="_blank" rel="noopener">camara.leg.br ↗</a></p>';
      })
      .catch(() => {
        alvo.innerHTML = "<h3>Cota parlamentar — " + nome +
          '</h3><p style="color:var(--text-muted);font-size:13px">Não foi possível carregar as despesas (sem conexão com a API).</p>';
      });
  }

  /* ---------------- conector ao vivo: votações nominais ---------------- */
  function listarVotacoes() {
    const alvo = $("vot-lista");
    alvo.innerHTML = '<p style="color:var(--text-muted);font-size:13px">Buscando votações recentes do Plenário…</p>';
    fetch(PP.CAMARA_API + "/votacoes?siglaOrgao=PLEN&ordem=DESC&ordenarPor=dataHoraRegistro&itens=12",
      { headers: { Accept: "application/json" } })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((j) => {
        if (!j.dados.length) { alvo.innerHTML = '<p style="color:var(--text-muted)">Nenhuma votação recente encontrada.</p>'; return; }
        alvo.innerHTML = '<div class="table-wrap"><table class="data"><thead><tr><th>Data</th><th>Votação</th></tr></thead><tbody>' +
          j.dados.map((v) => {
            const desc = (v.descricao || v.proposicaoObjeto || "Votação " + v.id).slice(0, 160);
            return '<tr class="vot-row" data-id="' + v.id + '" data-desc="' + desc.replace(/"/g, "&quot;") +
              '" style="cursor:pointer"><td>' + (v.dataHoraRegistro || "").slice(0, 10).split("-").reverse().join("/") +
              '</td><td style="white-space:normal">' + desc + "</td></tr>";
          }).join("") + "</tbody></table></div>" +
          '<p class="note">Clique numa votação para o placar por partido (quando a votação foi nominal).</p>';
        alvo.querySelectorAll(".vot-row").forEach((tr) =>
          tr.addEventListener("click", () => carregarVotos(tr.dataset.id, tr.dataset.desc)));
      })
      .catch(() => {
        alvo.innerHTML = '<p style="color:var(--text-muted);font-size:13px">Sem conexão com a API da Câmara — ' +
          'as votações ao vivo exigem internet. Acompanhe também em ' +
          '<a href="https://www.camara.leg.br/votacoes" target="_blank" rel="noopener">camara.leg.br/votacoes ↗</a></p>';
      });
  }

  async function carregarVotos(id, desc) {
    const alvo = $("vot-resultado");
    alvo.style.display = "block";
    alvo.innerHTML = '<h3>Placar por partido</h3><p style="color:var(--text-muted);font-size:13px">Carregando votos nominais…</p>';
    try {
      const votos = [];
      for (let pagina = 1; pagina <= 4; pagina++) {
        const r = await fetch(PP.CAMARA_API + "/votacoes/" + id + "/votos?itens=200&pagina=" + pagina,
          { headers: { Accept: "application/json" } });
        if (!r.ok) throw new Error(r.status);
        const j = await r.json();
        votos.push(...j.dados);
        if (!(j.links || []).some((l) => l.rel === "next")) break;
      }
      if (!votos.length) {
        alvo.innerHTML = "<h3>Placar por partido</h3><p style='color:var(--text-muted);font-size:13.5px'>" +
          "Esta votação foi <b>simbólica</b> (sem registro nominal de votos) — comum em matérias consensuais. " +
          "Escolha outra votação da lista.</p>";
        return;
      }

      // agrega por partido × tipo de voto
      const TIPOS = ["Sim", "Não", "Abstenção", "Outros"];
      const porPartido = {};
      votos.forEach((v) => {
        const p = (v.deputado_ && v.deputado_.siglaPartido) || "—";
        const t = v.tipoVoto === "Sim" || v.tipoVoto === "Não" || v.tipoVoto === "Abstenção" ? v.tipoVoto : "Outros";
        porPartido[p] = porPartido[p] || { Sim: 0, "Não": 0, "Abstenção": 0, Outros: 0 };
        porPartido[p][t]++;
      });
      const partidos = Object.keys(porPartido)
        .sort((a, b) => Object.values(porPartido[b]).reduce((x, y) => x + y, 0) -
                        Object.values(porPartido[a]).reduce((x, y) => x + y, 0));
      const totais = TIPOS.map((t) => votos.filter((v) =>
        (t === "Outros" ? !["Sim", "Não", "Abstenção"].includes(v.tipoVoto) : v.tipoVoto === t)).length);

      alvo.innerHTML = "<h3>Placar por partido</h3>" +
        '<p class="subtitle" style="white-space:normal">' + desc + "</p>" +
        '<p style="font-size:14px;margin-bottom:10px">' +
        '<b style="color:var(--series-2)">Sim: ' + totais[0] + "</b> · " +
        '<b style="color:var(--series-8)">Não: ' + totais[1] + "</b> · " +
        "Abstenções: " + totais[2] + " · Outros (obstrução/art. 17): " + totais[3] +
        " · Votantes: " + votos.length + "</p>" +
        '<div class="chart-box tall"><canvas id="vot-chart"></canvas></div>' +
        '<p class="note">Fonte: API de Dados Abertos da Câmara — votos nominais do Plenário. ' +
        '"Outros" agrega obstrução e presenças sem voto (art. 17 do regimento).</p>';

      const CORES = { Sim: "#008300", "Não": "#e66767", "Abstenção": "#c98500", Outros: "#898781" };
      PP.desenhar("vot-chart", {
        type: "bar",
        data: {
          labels: partidos,
          datasets: TIPOS.map((t) => ({
            label: t, data: partidos.map((p) => porPartido[p][t]),
            backgroundColor: CORES[t], borderColor: PP.TEMA.surface, borderWidth: 1
          }))
        },
        options: {
          indexAxis: "y", maintainAspectRatio: false,
          interaction: { mode: "index", axis: "y", intersect: false },
          plugins: { legend: { display: true } },
          scales: {
            x: { stacked: true, grid: { color: PP.TEMA.grid }, border: { display: false },
                 ticks: { color: PP.TEMA.muted }, title: { display: true, text: "Votos", color: PP.TEMA.muted } },
            y: { stacked: true, grid: { display: false }, border: { color: PP.TEMA.baseline },
                 ticks: { color: PP.TEMA.ink2, autoSkip: false, font: { size: 11 } } }
          }
        }
      });
    } catch {
      alvo.innerHTML = '<h3>Placar por partido</h3><p style="color:var(--text-muted);font-size:13px">' +
        "Não foi possível carregar os votos (sem conexão com a API da Câmara).</p>";
    }
  }

  /* ---------------- init ---------------- */
  function init() {
    renderPoderes();
    renderConectores();
    $("dep-uf").innerHTML = ["Todas", ...PP.ESTADOS.map((e) => e.uf)].map((u) => "<option>" + u + "</option>").join("");
    $("dep-buscar").addEventListener("click", buscarDeputados);
    $("dep-busca").addEventListener("keydown", (ev) => { if (ev.key === "Enter") buscarDeputados(); });
    buscarDeputados(); // primeira carga (lista alfabética)
    listarVotacoes();
  }

  return { init };
})();
