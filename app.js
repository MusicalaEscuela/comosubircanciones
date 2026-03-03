import { HOME, GLOSSARY, CHECKLIST, QUIZ, ROUTENOTE_STEPS, WARNINGS } from "./data.js";

const $ = (sel) => document.querySelector(sel);

const state = {
  view: "home", // home | glossary | checklist | quiz | wizard
  quiz: {
    budget: null,
    releaseType: null,
    isCover: null,
  },
  stepIndex: 0,
};

function escapeHtml(str){
  return (str ?? "").toString()
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

function percent(n, d){
  if(!d) return 0;
  return Math.max(0, Math.min(100, Math.round((n/d)*100)));
}

function badge(dotClass, text){
  return `<span class="badge"><span class="dot ${dotClass}"></span>${escapeHtml(text)}</span>`;
}

function renderHome(){
  const facts = HOME.quickFacts.map(f =>
    `<div class="box"><div class="label">${escapeHtml(f.label)}</div><div class="value">${escapeHtml(f.value)}</div></div>`
  ).join("");

  $("#view").innerHTML = `
    <div class="grid">
      <div>
        <h1 class="h1">${escapeHtml(HOME.headline)}</h1>
        <p class="p">${escapeHtml(HOME.intro)}</p>
        <ul class="list">
          ${HOME.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>

        <div class="pills">
          ${badge("","Distribuidor ≠ Spotify")}
          ${badge("v","ISRC/UPC")}
          ${badge("p","Créditos")}
        </div>

        <div class="actions">
          <button class="btn primary" id="btnStart">Empezar (asistente)</button>
          <button class="btn" id="btnWizard">Ir directo a RouteNote</button>
        </div>
      </div>

      <div>
        <div class="kpi">${facts}</div>
        <div class="hr"></div>
        <p class="p muted small">
          Consejo de vida: pon una fecha futura para el lanzamiento. Arreglar cosas el mismo día casi nunca sale bien.
        </p>
      </div>
    </div>
  `;

  $("#btnStart").onclick = () => { state.view = "quiz"; render(); };
  $("#btnWizard").onclick = () => { state.view = "wizard"; state.stepIndex = 0; render(); };
}

function renderGlossary(){
  $("#view").innerHTML = `
    <h1 class="h1">Glosario (en español humano)</h1>
    <p class="p muted">Esto es lo que te exigen aprender para “solo subir una canción”. Bienvenido. 😅</p>
    <div class="hr"></div>
    <ul class="list">
      ${GLOSSARY.map(g => `<li><b>${escapeHtml(g.term)}:</b> ${escapeHtml(g.def)}</li>`).join("")}
    </ul>
    <div class="actions">
      <button class="btn primary" id="btnBackHome">Volver</button>
      <button class="btn" id="btnGoQuiz">Usar asistente</button>
    </div>
  `;
  $("#btnBackHome").onclick = () => { state.view = "home"; render(); };
  $("#btnGoQuiz").onclick = () => { state.view = "quiz"; render(); };
}

function renderChecklist(){
  $("#view").innerHTML = `
    <h1 class="h1">${escapeHtml(CHECKLIST.headline)}</h1>
    <ul class="list">
      ${CHECKLIST.items.map(i => `
        <li>
          <b>${escapeHtml(i.title)}</b><br/>
          <span class="muted">${escapeHtml(i.detail)}</span>
        </li>
      `).join("")}
    </ul>
    <div class="actions">
      <button class="btn primary" id="btnGoQuiz">Empezar</button>
      <button class="btn" id="btnBackHome">Volver</button>
    </div>
  `;
  $("#btnGoQuiz").onclick = () => { state.view = "quiz"; render(); };
  $("#btnBackHome").onclick = () => { state.view = "home"; render(); };
}

function renderQuiz(){
  const q = QUIZ.questions;

  const qHtml = q.map(question => {
    const current = state.quiz[question.id];
    return `
      <div class="box" style="margin:10px 0">
        <div class="label">${escapeHtml(question.label)}</div>
        <div class="actions" style="margin-top:10px">
          ${question.options.map(opt => `
            <button class="btn ${current===opt.value ? "primary" : ""}" data-q="${question.id}" data-v="${opt.value}">
              ${escapeHtml(opt.label)}
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }).join("");

  const complete = q.every(qq => !!state.quiz[qq.id]);

  let warnings = "";
  if(state.quiz.budget){
    warnings += `<p class="p">${escapeHtml(WARNINGS.freeVsPaid[state.quiz.budget])}</p>`;
  }
  if(state.quiz.isCover === "yes"){
    warnings += `<p class="p"><b>Importante:</b> ${escapeHtml(WARNINGS.cover)}</p>`;
  }

  $("#view").innerHTML = `
    <h1 class="h1">${escapeHtml(QUIZ.headline)}</h1>
    <p class="p muted">Marca opciones y te doy recomendaciones + la ruta RouteNote.</p>

    <div class="hr"></div>
    ${qHtml}

    <div class="hr"></div>
    ${warnings ? `<div class="card" style="box-shadow:none; margin-top:10px">${warnings}</div>` : ""}

    <div class="actions">
      <button class="btn primary" id="btnToWizard" ${complete ? "" : "disabled"}>Ir al paso a paso RouteNote</button>
      <button class="btn" id="btnBackHome">Volver</button>
    </div>
    <p class="p muted small" style="margin-top:8px">
      Tip: si eres estudiante y es tu primer lanzamiento, un single con fecha futura es lo más sano.
    </p>
  `;

  // hook up quiz buttons
  document.querySelectorAll("[data-q][data-v]").forEach(btn => {
    btn.onclick = () => {
      const id = btn.getAttribute("data-q");
      const v = btn.getAttribute("data-v");
      state.quiz[id] = v;
      renderQuiz();
    };
  });

  $("#btnToWizard").onclick = () => { state.view = "wizard"; state.stepIndex = 0; render(); };
  $("#btnBackHome").onclick = () => { state.view = "home"; render(); };
}

function renderWizard(){
  const step = ROUTENOTE_STEPS[state.stepIndex];
  const total = ROUTENOTE_STEPS.length;
  const p = percent(state.stepIndex + 1, total);

  const personalized = buildPersonalizedNotes();

  $("#view").innerHTML = `
    <div class="stepper">
      <div class="left">
        ${badge("v", "RouteNote")}
        ${badge("", step.tag)}
        ${state.quiz.releaseType ? badge("p", `Lanzamiento: ${state.quiz.releaseType.toUpperCase()}`) : ""}
      </div>
      <div class="left">
        <div class="progress" aria-label="Progreso"><div style="width:${p}%"></div></div>
        <div class="muted small">${state.stepIndex + 1} / ${total}</div>
      </div>
    </div>

    <div class="hr"></div>

    <h1 class="h1">${escapeHtml(step.title)}</h1>

    ${step.body.map(line => {
      const trimmed = line.trim();
      if(trimmed.startsWith("- ")){
        // handled later
        return "";
      }
      return `<p class="p">${escapeHtml(line)}</p>`;
    }).join("")}

    ${renderBullets(step.body)}

    ${step.tips?.length ? `
      <div class="hr"></div>
      <div class="badge">${escapeHtml("Tips")} ✨</div>
      <ul class="list">
        ${step.tips.map(t => `<li>${escapeHtml(t)}</li>`).join("")}
      </ul>
    ` : ""}

    ${personalized ? `
      <div class="hr"></div>
      <div class="badge"><span class="dot p"></span>Recomendación según tu caso</div>
      <ul class="list">
        ${personalized.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
      </ul>
    ` : ""}

    <div class="actions">
      <button class="btn" id="btnPrev" ${state.stepIndex===0 ? "disabled" : ""}>Atrás</button>
      <button class="btn primary" id="btnNext">${state.stepIndex===total-1 ? "Terminar" : "Siguiente"}</button>
      <button class="btn ghost" id="btnRestart">Reiniciar</button>
    </div>
  `;

  $("#btnPrev").onclick = () => {
    if(state.stepIndex>0){ state.stepIndex--; render(); }
  };
  $("#btnNext").onclick = () => {
    if(state.stepIndex<total-1){ state.stepIndex++; render(); }
    else { state.view="home"; render(); }
  };
  $("#btnRestart").onclick = () => {
    state.view = "quiz";
    state.stepIndex = 0;
    state.quiz = { budget:null, releaseType:null, isCover:null };
    render();
  };
}

function renderBullets(lines){
  const bullets = lines
    .map(l => l.trim())
    .filter(l => l.startsWith("- "))
    .map(l => l.replace(/^-\s+/, ""));
  if(!bullets.length) return "";
  return `<ul class="list">${bullets.map(b => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`;
}

function buildPersonalizedNotes(){
  const notes = [];
  const { budget, releaseType, isCover } = state.quiz;

  if(releaseType === "single") notes.push("Single es perfecto para tu primer lanzamiento: más simple, menos variables.");
  if(releaseType === "ep") notes.push("EP: revisa orden de tracks y consistencia de portada/metadata para todo el conjunto.");
  if(releaseType === "album") notes.push("Álbum: arma un checklist de créditos por canción (sí, uno por uno).");

  if(budget === "free") notes.push("En plan gratis, sé paciente con tiempos y revisa bien comisiones/porcentajes.");
  if(budget === "paid") notes.push("Si pagas, revisa qué incluye: Content ID, splits, soporte y costos de renovaciones.");

  if(isCover === "yes") notes.push("Cover: no lo subas a ciegas. Verifica licencias y políticas específicas del distribuidor.");

  return notes.length ? notes : null;
}

function wireTopNav(){
  $("#btnHome").onclick = () => { state.view = "home"; render(); };
  $("#btnGlossary").onclick = () => { state.view = "glossary"; render(); };
  $("#btnChecklist").onclick = () => { state.view = "checklist"; render(); };
}

function render(){
  wireTopNav();
  if(state.view === "home") return renderHome();
  if(state.view === "glossary") return renderGlossary();
  if(state.view === "checklist") return renderChecklist();
  if(state.view === "quiz") return renderQuiz();
  if(state.view === "wizard") return renderWizard();
  state.view = "home";
  renderHome();
}

render();
