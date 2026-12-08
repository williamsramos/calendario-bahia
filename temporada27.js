/* ===========================================================
   TEMPORADA 2027 — Dados, competições e UI da temporada 2027
   Carregue após script.js e antes de classificacao27.js:
   <script src="script.js"></script>
   <script src="temporada27.js"></script>
   <script src="classificacao27.js"></script>
   =========================================================== */

/* ===========================================================
   1. JOGOS INICIAIS DA TEMPORADA 2027 E MESCLAGEM NO ESTADO
   =========================================================== */

const JOGOS_TEMPORADA_2027 = [
  // MASCULINO — BAIANO 27
  { id: cryptoId(), category: "masculino", comp: "baiano 27", round: "1ª rodada", date: "10/01", year: "2027", team1: "bahia", team2: "ssafc", stadium: "Arena Fonte Nova", time: "a definir", score: "x" },
  { id: cryptoId(), category: "masculino", comp: "baiano 27", round: "2ª rodada", date: "13/01", year: "2027", team1: "jacuipense", team2: "bahia", stadium: "A definir", time: "a definir", score: "x" },
  { id: cryptoId(), category: "masculino", comp: "baiano 27", round: "3ª rodada", date: "17/01", year: "2027", team1: "jequie", team2: "bahia", stadium: "A definir", time: "a definir", score: "x" },
  { id: cryptoId(), category: "masculino", comp: "baiano 27", round: "4ª rodada", date: "20/01", year: "2027", team1: "bahia", team2: "juazeirense", stadium: "Arena Fonte Nova", time: "a definir", score: "x" },
  { id: cryptoId(), category: "masculino", comp: "baiano 27", round: "5ª rodada", date: "24/01", year: "2027", team1: "bahia", team2: "vitoria", stadium: "Arena Fonte Nova", time: "a definir", score: "x" },
  { id: cryptoId(), category: "masculino", comp: "baiano 27", round: "6ª rodada", date: "31/01", year: "2027", team1: "porto", team2: "bahia", stadium: "A definir", time: "a definir", score: "x" },
  { id: cryptoId(), category: "masculino", comp: "baiano 27", round: "7ª rodada", date: "07/02", year: "2027", team1: "bahia", team2: "galicia", stadium: "Arena Fonte Nova", time: "a definir", score: "x" },
  { id: cryptoId(), category: "masculino", comp: "baiano 27", round: "8ª rodada", date: "14/02", year: "2027", team1: "barcelona-ba", team2: "bahia", stadium: "A definir", time: "a definir", score: "x" },
  { id: cryptoId(), category: "masculino", comp: "baiano 27", round: "9ª rodada", date: "21/02", year: "2027", team1: "bahia", team2: "flu de feira", stadium: "Arena Fonte Nova", time: "a definir", score: "x" },
];

if (typeof listaAtualizadaDeGames !== "undefined" && Array.isArray(listaAtualizadaDeGames)) {
  listaAtualizadaDeGames.push(...JOGOS_TEMPORADA_2027);
}

(function mergeJogos2027() {
  if (typeof games === "undefined" || !Array.isArray(games)) return;
  const semSufixo = c => String(c || "").replace(/ 27$/, "");
  games.forEach(g => {
    if (g.year === "2027" && (g.category || "masculino") === "masculino" && g.comp && !/ 27$/.test(g.comp)) {
      g.comp = g.comp + " 27";
    }
  });
  const chave = g => [g.category || "masculino", semSufixo(g.comp), g.round, g.date, g.year || "2026"].join("|");
  const existentes = new Set(games.map(chave));
  const novos = JOGOS_TEMPORADA_2027.filter(g => g.year === "2027" && !existentes.has(chave(g)));
  if (novos.length > 0) {
    games = games.concat(novos);
    if (typeof saveGames === "function") saveGames();
  }
})();

/* ===========================================================
   2. COMPETIÇÕES E POSIÇÕES — TEMPORADA 2027
   =========================================================== */

const COMPS_MASCULINO_2027 = [
  { id: "todos",           label: "Todos" },
  { id: "brasileiro 27",   label: "Brasileiro Série A 27", match: ["brasileiro 27"] },
  { id: "libertadores 27", label: "Libertadores 27",       match: ["libertadores 27"] },
  { id: "copas 27",        label: "Copas",                 match: ["copadobrasil 27"] },
  { id: "estadual 27",     label: "Baiano",                match: ["baiano 27"] },
  { id: "amistoso 27",     label: "Amistosos",             match: ["amistoso 27"] },
];

const posicoesCompeticao2027 = {
  "todos": "-",
  "brasileiro 27": "-",
  "libertadores 27": "-",
  "copas 27": "-",
  "estadual 27": "-",
  "amistoso 27": "-",
};

// Aba da temporada 2027: "jogos" (Jogos & Agenda) ou "classificacao" (Classificação 2027)
let activeView2027 = "jogos";

// Alternância "Ver só as próximas" / "Ver todas" nas abas Baiano, Brasileiro e Libertadores
const ABAS_PROXIMOS_TOGGLE_2027 = ["estadual 27", "brasileiro 27", "libertadores 27"];
let mostrarSoProximas2027 = false;

/* ===========================================================
   3. JOGOS DE INTERESSE — TEMPORADA 2027
   =========================================================== */

const CLUBES_INTERESSE_2027 = [
  "athletico-pr", "atletico-mg", "bragantino", "corinthians",
  "coritiba", "cruzeiro", "flamengo", "fortaleza", "fluminense",
  "gremio", "juventude", "mirassol", "novorizontino", "palmeiras",
  "santos", "sao-paulo", "vasco", "vila nova", "vitoria",
];

const CHAVE_INTERESSE_2027 = "bahia_jogos_interesse_2027";
let jogosInteresse2027 = (StorageUtils.get(CHAVE_INTERESSE_2027, []) || []).map(normalizarJogoInteresse);

/* ===========================================================
   4. SELETOR DE VISUALIZAÇÃO E BOTÃO #btnProximosToggle
   =========================================================== */

function toggle2027Disponivel() {
  return activeSeason === "2027" && activeCategory === "masculino";
}

function viewClassificacaoAtiva() {
  return toggle2027Disponivel() && activeView2027 === "classificacao";
}

function proximosToggle2027Disponivel() {
  return (
    toggle2027Disponivel() &&
    activeView2027 === "jogos" &&
    ABAS_PROXIMOS_TOGGLE_2027.includes(activeTab)
  );
}

function garantirContainer2027() {
  let toggle = document.getElementById("viewToggle2027");
  if (toggle) return toggle;

  const ref = document.getElementById("heroNext") || document.getElementById("listsWrap");
  if (!ref || !ref.parentNode) return null;

  toggle = document.createElement("div");
  toggle.id = "viewToggle2027";
  toggle.className = "hidden flex w-full max-w-xl mx-auto mt-4 p-1.5 gap-1.5 rounded-2xl border border-white/10 bg-navy-900/70 backdrop-blur-md";
  ref.parentNode.insertBefore(toggle, ref);
  return toggle;
}

function renderViewToggle2027() {
  const toggle = garantirContainer2027();
  if (!toggle) return;

  const mostrar = toggle2027Disponivel();
  toggle.classList.toggle("hidden", !mostrar);
  if (!mostrar) { toggle.innerHTML = ""; return; }

  const botao = (id, icone, rotulo) => {
    const ativo = activeView2027 === id;
    return `<button type="button" onclick="setView2027('${id}')" aria-pressed="${ativo}"
      class="flex-1 px-2 sm:px-4 py-3 rounded-xl text-sm sm:text-base font-semibold whitespace-nowrap transition-all ${
        ativo ? "bg-gold text-navy-950 shadow-md" : "text-slate-400 hover:text-white"
      }">${icone} ${rotulo}</button>`;
  };

  toggle.innerHTML = botao("jogos", "📅", "Jogos & Agenda") + botao("classificacao", "🏆", "Classificação 2027");
}

function setView2027(view) {
  activeView2027 = view;
  if (typeof renderApp === "function") renderApp();
  else {
    renderViewToggle2027();
    if (typeof renderClassificacao === "function") renderClassificacao();
  }
}

function garantirBotaoProximosToggle() {
  let btn = document.getElementById("btnProximosToggle");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "btnProximosToggle";
    btn.type = "button";
    btn.className = "text-[11px] font-semibold text-slate-400 hover:text-white transition-colors shrink-0";
    btn.textContent = "Ver só as próximas";

    const secProximos = document.getElementById("section-proximos");
    const headerProximos = secProximos && secProximos.querySelector("div");
    const listsWrap = document.getElementById("listsWrap");

    if (headerProximos) {
      headerProximos.appendChild(btn);
    } else if (listsWrap) {
      const wrap = document.createElement("div");
      wrap.className = "flex justify-end mb-3";
      wrap.appendChild(btn);
      listsWrap.insertBefore(wrap, listsWrap.firstChild);
    } else {
      return null;
    }
  }

  if (!btn.dataset.bound2027) {
    btn.addEventListener("click", () => {
      mostrarSoProximas2027 = !mostrarSoProximas2027;
      if (typeof render === "function") render();
      else renderProximosToggle2027();
    });
    btn.dataset.bound2027 = "1";
  }

  return btn;
}

function renderProximosToggle2027() {
  const btn = garantirBotaoProximosToggle();
  if (!btn) return;

  const disponivel = proximosToggle2027Disponivel();
  btn.classList.toggle("hidden", !disponivel);
  if (!disponivel) return;

  btn.setAttribute("aria-pressed", String(mostrarSoProximas2027));
  btn.textContent = mostrarSoProximas2027 ? "Ver todas" : "Ver só as próximas";
}

/* ===========================================================
   5. INTEGRAÇÃO COM A RENDERIZAÇÃO DE JOGOS (2027)
   =========================================================== */

(function integrarProximosToggle2027() {
  if (typeof gamesForTab === "function") {
    const originalGamesForTab = gamesForTab;
    gamesForTab = function (tabId) {
      let lista = originalGamesForTab(tabId);
      if (
        toggle2027Disponivel() &&
        activeView2027 === "jogos" &&
        mostrarSoProximas2027 &&
        ABAS_PROXIMOS_TOGGLE_2027.includes(tabId)
      ) {
        lista = lista.filter(g => !g.score || g.score.trim().toLowerCase() === "x");
      }
      return lista;
    };
  }

  if (typeof render === "function") {
    const originalRender = render;
    render = function () {
      originalRender();
      renderProximosToggle2027();
    };
  }
})();

/* ===========================================================
   6. INICIALIZAÇÃO DO MÓDULO 2027
   =========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof renderApp === "function") {
    renderApp();
  }
  renderProximosToggle2027();
});