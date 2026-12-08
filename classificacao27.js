/* ===========================================================
   CLASSIFICAÇÃO 2027 — Módulo isolado com 3 tabelas (somente leitura na UI):
   1. Baiano 2027 (`estadual 27`)
   2. Brasileiro Série A 2027 (`brasileiro 27`)
   3. Libertadores 2027 (`libertadores 27`)

   Atualização manual quando enviar foto da classificação + jogos:
   Edite os valores (v, e, d, gp, gc) e o grupo da Libertadores diretamente aqui
   e, se já abriu a página antes, limpe a chave `bahia_classificacao_2027` e
   `bahia_grupo_libertadores_2027` do localStorage (ou use `definirClassificacao2027`).
   =========================================================== */

const CHAVE_CLASSIFICACAO_2027 = "bahia_classificacao_2027";
const CHAVE_GRUPO_LIBERTADORES_2027 = "bahia_grupo_libertadores_2027";

const COMPS_CLASSIFICACAO_2027 = [
  { id: "estadual 27",     label: "Baiano 2027" },
  { id: "brasileiro 27",   label: "Brasileiro Série A 2027" },
  { id: "libertadores 27", label: "Libertadores 2027" },
];

/* -----------------------------------------------------------
   DADOS INICIAIS POR COMPETIÇÃO (atualize aqui conforme as fotos)
   ----------------------------------------------------------- */

const DADOS_INICIAIS_CLASSIFICACAO_2027 = {
  // 1. BAIANO 2027
  "estadual 27": [
    { time: "bahia",        v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "barcelona-ba", v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "flu de feira", v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "galicia",      v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "jacuipense",   v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "jequie",       v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "juazeirense",  v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "porto",        v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "ssafc",        v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "vitoria",      v: 0, e: 0, d: 0, gp: 0, gc: 0 },
  ],

  // 2. BRASILEIRO SÉRIE A 2027
  "brasileiro 27": [
    { time: "bahia",         v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "athletico-pr",  v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "atletico-mg",   v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "bragantino",    v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "corinthians",   v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "coritiba",      v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "cruzeiro",      v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "flamengo",      v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "fortaleza",     v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "fluminense",    v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "gremio",        v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "juventude",     v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "mirassol",      v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "novorizontino", v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "palmeiras",     v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "santos",        v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "sao-paulo",     v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "vasco",         v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "vila-nova",     v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    { time: "vitoria",       v: 0, e: 0, d: 0, gp: 0, gc: 0 },
  ],

  // 3. LIBERTADORES 2027 (preencha/descomente quando sair o grupo)
  "libertadores 27": [
    // { time: "bahia", v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    // { time: "time-2", v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    // { time: "time-3", v: 0, e: 0, d: 0, gp: 0, gc: 0 },
    // { time: "time-4", v: 0, e: 0, d: 0, gp: 0, gc: 0 },
  ],
};

let classifComp = "estadual 27";
let classifEditando = null;
const grupoLibertadores2027 = StorageUtils.get(CHAVE_GRUPO_LIBERTADORES_2027, "Grupo a definir") || "Grupo a definir";

function normalizarLinhaClassificacao(item) {
  const slug = slugify(item.time || "");
  return {
    id: item.id || ("c_" + slug),
    time: slug,
    v: Number(item.v) || 0,
    e: Number(item.e) || 0,
    d: Number(item.d) || 0,
    gp: Number(item.gp) || 0,
    gc: Number(item.gc) || 0,
  };
}

function carregarClassificacao2027() {
  const salvo = StorageUtils.get(CHAVE_CLASSIFICACAO_2027, null);
  const base = (salvo && typeof salvo === "object" && !Array.isArray(salvo)) ? { ...salvo } : {};

  COMPS_CLASSIFICACAO_2027.forEach(c => {
    if (!Array.isArray(base[c.id]) || base[c.id].length === 0) {
      base[c.id] = (DADOS_INICIAIS_CLASSIFICACAO_2027[c.id] || []).map(normalizarLinhaClassificacao);
    } else {
      base[c.id] = base[c.id].map(normalizarLinhaClassificacao);
    }
  });

  StorageUtils.set(CHAVE_CLASSIFICACAO_2027, base);
  return base;
}

const classificacao2027 = carregarClassificacao2027();

/**
 * Helper para aplicar de uma vez uma tabela enviada por foto:
 * definirClassificacao2027("brasileiro 27", [{ time: "bahia", v: 1, e: 0, d: 0, gp: 2, gc: 1 }])
 */
function definirClassificacao2027(compId, linhas) {
  if (!Array.isArray(linhas)) return;
  classificacao2027[compId] = linhas.map(normalizarLinhaClassificacao);
  StorageUtils.set(CHAVE_CLASSIFICACAO_2027, classificacao2027);
  if (typeof renderClassificacao === "function") renderClassificacao();
}

function tabelaOrdenada(compId) {
  return (classificacao2027[compId] || [])
    .map(l => ({ ...l, j: l.v + l.e + l.d, p: l.v * 3 + l.e, sg: l.gp - l.gc }))
    .sort((a, b) =>
      (b.p - a.p) || (b.v - a.v) || (b.sg - a.sg) || (b.gp - a.gp) ||
      getTeam(a.time).name.localeCompare(getTeam(b.time).name));
}

function garantirViewClassificacao() {
  let view = document.getElementById("classificacaoView");
  if (view) return view;

  const toggle = document.getElementById("viewToggle2027");
  const ref = (toggle && toggle.nextSibling) || document.getElementById("heroNext") || document.getElementById("listsWrap");
  if (!ref || !ref.parentNode) return null;

  view = document.createElement("section");
  view.id = "classificacaoView";
  view.className = "hidden mt-6";
  ref.parentNode.insertBefore(view, ref);
  return view;
}

function setClassifComp(id) {
  classifComp = id;
  renderClassificacao();
}

function renderClassificacao() {
  const view = garantirViewClassificacao();
  if (!view) return;

  const mostrar = typeof viewClassificacaoAtiva === "function" && viewClassificacaoAtiva();
  view.classList.toggle("hidden", !mostrar);
  if (!mostrar) { view.innerHTML = ""; return; }

  const compAtual = COMPS_CLASSIFICACAO_2027.find(c => c.id === classifComp) || COMPS_CLASSIFICACAO_2027[0];
  const ehLibertadores = classifComp === "libertadores 27";
  const linhas = tabelaOrdenada(classifComp);

  const pills = COMPS_CLASSIFICACAO_2027.map(c => {
    const ativo = classifComp === c.id;
    return `<button type="button" onclick="setClassifComp('${c.id}')" aria-pressed="${ativo}"
      class="px-5 py-2.5 rounded-full border text-sm sm:text-base font-semibold transition-colors ${
        ativo ? "border-gold bg-gold/10 text-gold" : "border-white/10 bg-navy-950/50 text-slate-300 hover:text-white hover:border-white/30"
      }">${c.label}</button>`;
  }).join("");

  const th = "px-1.5 sm:px-3 py-3 text-center text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400";
  const td = "px-1.5 sm:px-3 py-4 text-center font-mono text-sm sm:text-base";

  const corpo = linhas.map((l, i) => {
    const t = getTeam(l.time);
    const ehBahia = l.time === "bahia";
    const sg = l.sg > 0 ? `+${l.sg}` : l.sg;
    return `
      <tr class="border-b border-white/10 ${ehBahia ? "bg-[#101d42]" : ""}">
        <td class="pl-3 pr-1 sm:px-3 py-4 text-center font-mono text-sm sm:text-base text-slate-300">${i + 1}</td>
        <td class="px-2 sm:px-3 py-4">
          <div class="flex items-center gap-2.5">
            <img src="${t.logo}" alt="${t.name}" class="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0" onerror="this.onerror=null; this.src='img/default.png';">
            <span class="font-display text-base sm:text-lg truncate max-w-[4.5rem] sm:max-w-[14rem] ${ehBahia ? "text-gold font-semibold" : "text-slate-100"}">${t.name}</span>
          </div>
        </td>
        <td class="${td} font-bold text-white">${l.p}</td>
        <td class="${td} text-slate-100">${l.j}</td>
        <td class="${td} text-emerald-400">${l.v}</td>
        <td class="${td} text-slate-100">${l.e}</td>
        <td class="${td} text-rose-400">${l.d}</td>
        <td class="${td} text-slate-100">${l.gp}</td>
        <td class="${td} text-slate-100">${l.gc}</td>
        <td class="${td} text-slate-100">${sg}</td>
      </tr>`;
  }).join("");

  const bannerLibertadores = ehLibertadores ? `
    <div class="mt-4 rounded-2xl border border-gold/25 bg-navy-950/60 px-4 py-3">
      <span class="text-[11px] font-bold tracking-wider uppercase text-gold">Fase de Grupos · Libertadores 2027</span>
      <p class="text-xs sm:text-sm text-slate-200 mt-0.5">${grupoLibertadores2027}</p>
    </div>` : "";

  const vazioMsg = ehLibertadores
    ? "Grupo da Libertadores 2027 ainda não definido."
    : "Nenhum time na tabela ainda.";

  view.innerHTML = `
    <div class="rounded-3xl border border-white/10 bg-gradient-to-b from-navy-900/90 to-navy-950/90 backdrop-blur-md shadow-2xl p-5 sm:p-8">
      <p class="text-[11px] sm:text-xs font-bold tracking-[0.3em] text-gold uppercase">Tabela oficial · ${compAtual.label}</p>
      <h2 class="font-display text-3xl sm:text-4xl font-semibold text-white uppercase mt-1">Classificação 2027</h2>

      <div class="flex flex-wrap gap-3 mt-5">${pills}</div>
      ${bannerLibertadores}

      ${linhas.length ? `
      <div class="mt-6 overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="border-b-2 border-white/15">
              <th class="pl-3 pr-1 sm:px-3 py-3 text-center text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400">#</th>
              <th class="px-2 sm:px-3 py-3 text-left text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400">Time</th>
              <th class="${th} !text-white">P</th><th class="${th}">J</th><th class="${th}">V</th><th class="${th}">E</th>
              <th class="${th}">D</th><th class="${th}">GP</th><th class="${th}">GC</th><th class="${th}">SG</th>
            </tr>
          </thead>
          <tbody>${corpo}</tbody>
        </table>
      </div>` : `<p class="mt-6 text-sm text-slate-400">${vazioMsg}</p>`}
    </div>`;
}

function editarGrupoLibertadores() {}
function removerLinhaClassificacao() {}
function garantirModalClassificacao() { return null; }
function abrirModalClassificacao() {}
function fecharModalClassificacao() {
  classifEditando = null;
  const ov = document.getElementById("modalClassificacao");
  if (ov) ov.style.display = "none";
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof renderClassificacao === "function") {
    renderClassificacao();
  }
});