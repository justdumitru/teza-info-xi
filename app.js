"use strict";
// ================== Teza la informatică XI · aplicația ==================
const TOPICS = {
  pas_tipuri: "Pascal: tipuri de date, tipul expresiilor", pas_string: "Pascal: șiruri (Length, Copy, Pos…)", pas_fisiere: "Pascal: fișiere text",
  pas_program: "Pascal: programe", pas_tablou: "Pascal: tablouri unidimensionale", pas_articol: "Pascal: articole (record)", pas_multime: "Pascal: mulțimi (set)",
  numeratie: "Sisteme de numerație",
  info_notiuni: "Noțiuni ↔ definiții (asociere)", info_teorie: "Informația: noțiuni (A/F, completări)", info_cantitate: "Cantitatea de informație",
  info_codificare: "Codificare, coduri binare, ASCII", info_imagine: "Imagini și video", info_sunet: "Mesaje continue (eșantionare)", info_transmitere: "Transmiterea informației",
};
const SUBJ = { I: t => t.startsWith("info_") || t === "numeratie", II: t => t.startsWith("pas_") };
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- progres (salvat în browser; se poate exporta/importa) ----------
const LS = "teza11_v2";
let ST = {}, canStore = true;
try { ST = JSON.parse(localStorage.getItem(LS) || "{}"); } catch (e) { canStore = false; }
const initST = () => { ST.q = ST.q || {}; ST.gen = ST.gen || {}; ST.les = ST.les || {}; ST.mocks = ST.mocks || []; ST.xp = ST.xp || 0; };
initST();
const save = () => { if (canStore) try { localStorage.setItem(LS, JSON.stringify(ST)); } catch (e) {} };
function record(id, ok, kind) {
  const r = ST.q[id] || (ST.q[id] = { s: 0, c: 0, w: 0, streak: 0 });
  r.s++; ok ? (r.c++, r.streak++) : (r.w++, r.streak = 0); r.last = Date.now();
  if (kind) { const g = ST.gen[kind] || (ST.gen[kind] = { c: 0, w: 0 }); ok ? g.c++ : g.w++; }
  if (ok) ST.xp += 10;
  save(); if (typeof refreshSide === "function") refreshSide();
}

// ---------- date ----------
let Q = [];
function loadQ() {
  const seen = new Set(); Q = [];
  for (const q of (window.QUESTIONS || [])) {
    if (!q || !q.id || seen.has(q.id) || !TOPICS[q.topic]) continue;   // C++ (cpp_*) și matricele nu se mai încarcă
    if (/matric|bidimensional/i.test(q.prompt + " " + (q.code || ""))) continue;
    if (/#include|\bcout\b|\bcin\s*>>|printf|int main|ifstream|ofstream|VARIANTA C\+\+/.test(q.prompt + " " + (q.code || "") + " " + (q.answer || []).join(" "))) continue;   // clasa lucrează în Pascal
    seen.add(q.id); Q.push(q);
  }
  for (const c of (window.CORRECTIONS || [])) { const q = Q.find(x => x.id === c.id); if (q) Object.assign(q, c.patch); }
}

// ---------- verificarea răspunsului ----------
const strip = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim().replace(/\s+/g, " ").replace(/[.;:!]+$/, "");
function normNum(s) {
  let t0 = String(s).trim();
  const mw = t0.match(/^([0-9]+(?:[.,][0-9]+)?)\s+[A-Za-zĂÂÎȘȚăâîșțŞşŢţ/ ]+$/);   // „25 pixeli”, „6 KB”, „1228 parole”
  if (mw) t0 = mw[1];
  let x = t0.toUpperCase().replace(/\s+/g, "").replace(/,/g, ".");
  x = x.replace(/^\((.*)\)(\d+)?$/, "$1");
  x = x.replace(/^([0-9]+(?:\.[0-9]+)?)(?:[KMGT](?:B|BIȚI|BITI|BITS|BIT|OCTEȚI|OCTETI)?|BIȚI|BITI|BITS|BIT|OCTEȚI|OCTETI|PAROLE|CUVINTE|CODURI|CADRE)$/, "$1");
  if (x.includes(".")) x = x.replace(/0+$/, "").replace(/\.$/, "");
  x = x.replace(/^0+(?=[0-9A-F])/, "");
  return x;
}
function check(q, given) {
  if (q.type === "mcq") return String(given).toLowerCase() === String(q.answer[0]).toLowerCase().replace(/[)\s]/g, "");
  if (q.type === "tf") return given === String(q.answer[0]).toUpperCase();
  if (q.type === "multi" || q.type === "match") return String(given).replace(/\s/g, "") === String(q.answer[0]).replace(/\s/g, "");
  if (q.type === "numeric") return q.answer.some(a => normNum(a) === normNum(given));
  if (q.type === "short") {
    const raw = x => String(x).trim(), nows = x => String(x).replace(/\s+/g, "");
    if (q.caseSensitive || q.exact) return q.answer.some(a => raw(a) === raw(given) || nows(a) === nows(given));
    return q.answer.some(a => {
      const A = strip(a), G = strip(given);
      if (!A) return raw(a) === raw(given);
      if (/^[a-z]$/i.test(raw(a)) && !q.topic.startsWith("pas_")) return raw(a) === raw(given);
      return A === G || nows(A).replace(/;$/, "") === nows(G).replace(/;$/, "");
    });
  }
  return null;
}
function rightText(q) {
  if (q.type === "mcq") { const o = (q.options || []).find(o => (o.match(/^\s*([a-z])\)/i) || [])[1]?.toLowerCase() === q.answer[0].toLowerCase()); return o || q.answer[0]; }
  if (q.type === "tf") return q.answer[0] === "A" ? "A (adevărat)" : "F (fals)";
  if (q.type === "multi") return q.answer[0].split(",").filter(Boolean).map(i => q.options[+i]).join(" · ") || "niciuna";
  if (q.type === "match") return q.answer[0].split(",").map((i, k) => `${q.fields[k]} → ${q.options[+i]}`).join("<br>");
  if (q.type === "numeric") return q.answer.join("  sau  ").replace(/\./g, ",");
  return q.answer.join("  sau  ");
}

// ---------- afișarea unei întrebări ----------
function renderQ(box, q, opts = {}) {
  const { onDone, mock } = opts;
  box.innerHTML = `
   <div class="qmeta">${esc(q.source || TOPICS[q.topic] || "")}${q.points ? ` · ${q.points} p` : ""}</div>
   <div class="qp">${q.prompt}</div>
   ${q.code ? `<pre class="qcode">${esc(q.code)}</pre>` : ""}
   ${q.hint && !mock ? `<details class="small"><summary>Indiciu</summary>${q.hint}</details>` : ""}
   <div class="qa"></div><div class="qf"></div>`;
  const qa = box.querySelector(".qa"), qf = box.querySelector(".qf");
  let answered = false;
  const finish = (ok, given, selfPts) => {
    if (answered) return; answered = true;
    if (ok !== null) record(q.generated ? "gen" : q.id, ok, q.generated ? q.id.replace("gen-", "") : null);
    if (mock) { onDone && onDone(ok, given, selfPts); return; }
    if (q.type !== "open") qf.innerHTML = `<div class="fb ${ok ? "ok" : "bad"}"><b>${ok ? "Corect ✓" : "Greșit ✗"}</b>${ok ? "" : `<div>Răspuns corect: <b>${rightText(q)}</b></div>`}
      ${q.explanation ? `<div style="margin-top:6px">${q.explanation}</div>` : ""}</div>`;
    onDone && onDone(ok, given, selfPts);
  };
  const T = q.type;
  box._reveal = () => { if (answered || T === "open") return; finish(false, "(nu știu)"); };
  box._answered = () => answered;
  box._key = null;
  if (T === "mcq") {
    (q.options || []).forEach(o => {
      const b = document.createElement("button"); b.className = "opt"; b.innerHTML = esc(o);
      const letter = (o.match(/^\s*([a-zA-Z])\)/) || [])[1];
      b.onclick = () => { if (answered) return; const ok = check(q, letter || ""); b.classList.add(ok ? "ok" : "bad");
        if (!ok && !mock) qa.querySelectorAll(".opt").forEach(x => { const l = (x.textContent.match(/^\s*([a-zA-Z])\)/) || [])[1]; if (l && l.toLowerCase() === q.answer[0].toLowerCase()) x.classList.add("ok"); });
        finish(ok, o); };
      qa.appendChild(b);
    });
    const btns = [...qa.querySelectorAll(".opt")];
    box._key = k => { const i = /^[1-9]$/.test(k) ? +k - 1 : "abcdefgh".indexOf(k.toLowerCase()); if (btns[i]) btns[i].click(); };
  } else if (T === "tf") {
    qa.innerHTML = `<div class="row"><button class="btn sec" data-a="A">A · adevărat</button><button class="btn sec" data-a="F">F · fals</button></div>`;
    box._key = k => { const b = qa.querySelector(`[data-a="${k.toUpperCase()}"]`); if (b) b.click(); };
    qa.querySelectorAll("button").forEach(b => b.onclick = () => { const ok = check(q, b.dataset.a); b.style.background = ok ? "var(--okSoft)" : "var(--badSoft)"; b.style.color = ok ? "var(--ok)" : "var(--bad)"; finish(ok, b.dataset.a); });
  } else if (T === "multi") {
    qa.innerHTML = `<p class="mut small">Bifează TOATE variantele corecte.</p>` + q.options.map((o, i) => `<label class="opt"><input type="checkbox" value="${i}"> ${esc(o)}</label>`).join("") + `<button class="btn" style="margin-top:6px">Verifică</button>`;
    qa.querySelector(".btn").onclick = () => { const g = [...qa.querySelectorAll("input:checked")].map(x => x.value).join(","); const ok = check(q, g);
      qa.querySelectorAll("label").forEach((l, i) => { const good = q.answer[0].split(",").includes(String(i)); if (!mock) l.classList.add(good ? "ok" : (l.querySelector("input").checked ? "bad" : "x")); });
      finish(ok, g.split(",").filter(Boolean).map(i => q.options[+i]).join(" · ") || "(nimic)"); };
  } else if (T === "match") {
    const extra = q.options.length > q.fields.length ? `<p class="mut small">Atenție: sunt ${q.options.length - q.fields.length} variante în plus (capcană).</p>` : "";
    qa.innerHTML = extra + q.fields.map((f, k) => `<div class="row" style="margin:6px 0"><span style="flex:1;min-width:140px"><b>${esc(f)}</b></span>
      <select data-k="${k}" style="flex:2"><option value="">— alege —</option>${q.options.map((o, i) => `<option value="${i}">${esc(o)}</option>`).join("")}</select></div>`).join("") + `<button class="btn" style="margin-top:6px">Verifică</button>`;
    qa.querySelector(".btn").onclick = () => { const sel = [...qa.querySelectorAll("select")]; if (sel.some(s => s.value === "")) { alert("Completează toate perechile."); return; }
      const g = sel.map(s => s.value).join(","); const ok = check(q, g); const right = q.answer[0].split(",");
      if (!mock) sel.forEach((s, k) => s.style.borderColor = s.value === right[k] ? "var(--ok)" : "var(--bad)");
      finish(ok, sel.map((s, k) => `${q.fields[k]} → ${q.options[+s.value]}`).join("; ")); };
  } else if (T === "open") {
    qa.innerHTML = `<p class="mut small">Scrie rezolvarea pe foaie (sau aici), apoi compar-o cu soluția model și acordă-ți punctele cinstit, după barem.</p>
      <textarea placeholder="Rezolvarea ta…"></textarea><div class="row" style="margin-top:8px"><button class="btn">Arată soluția</button></div><div class="sol"></div>`;
    qa.querySelector("button").onclick = () => {
      const sol = qa.querySelector(".sol"), P = q.points || 10;
      sol.innerHTML = `<h3>Soluția model</h3><pre class="qcode">${esc(q.answer[0])}</pre>${q.explanation ? `<div class="fb neu">${q.explanation}</div>` : ""}
        <div class="row" style="margin-top:8px">Câte puncte îți dai? <select>${Array.from({ length: P + 1 }, (_, i) => `<option>${i}</option>`).join("")}</select><button class="btn">Confirm</button></div>`;
      sol.querySelector(".btn").onclick = () => { const p = +sol.querySelector("select").value; const ok = p >= P * 0.8;
        if (!mock) qf.innerHTML = `<div class="fb ${ok ? "ok" : "bad"}">Notat: ${p}/${P} p</div>`; finish(ok, p + " p", p); };
    };
  } else {
    qa.innerHTML = `<div class="row"><input type="text" placeholder="${T === "numeric" ? "ex: 6  sau  76,5  sau  C5,CA8" : "răspunsul tău"}" style="flex:1"><button class="btn">Verifică</button></div>`;
    const inp = qa.querySelector("input"), b = qa.querySelector("button");
    const go = () => { if (!inp.value.trim()) return; const ok = check(q, inp.value); inp.style.borderColor = ok ? "var(--ok)" : "var(--bad)"; finish(ok, inp.value); };
    b.onclick = go; inp.onkeydown = e => { if (e.key === "Enter") { e.stopPropagation(); go(); } };
    setTimeout(() => inp.focus(), 30);
  }
}

// ---------- navigare ----------
const views = {};
let mockTimer = null;
function show(v, arg) {
  document.onkeydown = null;
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("on", b.dataset.v === v));
  $("#main").innerHTML = ""; views[v](arg); window.scrollTo(0, 0); refreshSide();
  $("#main").classList.toggle("wide", v === "lesson");
  history.replaceState(null, "", "#" + v + (arg ? "/" + arg : ""));
}
document.querySelectorAll("nav button").forEach(b => b.onclick = () => show(b.dataset.v));

// ---------- o sesiune de exerciții (folosită de lecții, exersare, generator) ----------
// next(): întoarce următoarea întrebare; mastery: {need, of} = câte corecte din ultimele „of”
function runSession(box, next, o = {}) {
  const S = { done: 0, ok: 0, recent: [] };
  const of = o.mastery?.of || 6;
  const dots = () => `<span class="dots" title="ultimele ${of} răspunsuri">${Array.from({ length: of }, (_, k) => { const v = S.recent[k]; return `<i class="${v === undefined ? "" : v ? "y" : "n"}"></i>`; }).join("")}</span>`;
  const draw = () => {
    let q; if (S.forceEasy && o.easy) { S.forceEasy = false; q = o.easy(); } else q = next(S);
    if (!q) { box.innerHTML = `<div class="card"><h3>Gata, nu mai sunt întrebări aici.</h3><p>${S.ok} / ${S.done} corecte.</p>${o.after || ""}</div>`; o.onEnd && o.onEnd(S); return; }
    box.innerHTML = `<div class="card qcard">
      <div class="qhead">${o.mastery ? dots() : ""}<span class="mut small" id="sscore">${S.ok}/${S.done} corecte${o.mastery ? ` · ținta ${o.mastery.need} din ${of}` : ""}</span><span style="flex:1"></span>${o.extraBtn || ""}</div>
      <div id="qb"></div>
      <div class="qactions"><button class="btn sec small" id="idk">Nu știu → arată rezolvarea</button></div>
      <div id="mbanner"></div>
      <div id="qnext" class="hidden"><button class="btn wide" id="nx">Următoarea <kbd>Enter</kbd></button></div></div>`;
    const qb = $("#qb");
    let ans = false;
    renderQ(qb, q, { onDone: ok => {
      S.done++; if (ok) S.ok++; S.recent.push(!!ok); if (S.recent.length > of) S.recent.shift();
      $("#sscore").textContent = `${S.ok}/${S.done} corecte${o.mastery ? ` · ținta ${o.mastery.need} din ${of}` : ""}`;
      const d = box.querySelector(".dots"); if (d) d.outerHTML = dots();
      if (o.mastery) {
        S.run = ok ? 0 : (S.run || 0) + 1;
        const mast = S.recent.length >= of && S.recent.filter(Boolean).length >= o.mastery.need;
        if (S.run >= 2 && o.easy) { S.run = 0; S.forceEasy = true; setTimeout(() => { const m = $("#mbanner"); if (m && !m.innerHTML) m.innerHTML = `<div class="fb neu"><b>Două greșeli la rând.</b> Deschide lecția (butonul „Lecția ▾”) și recitește exemplul rezolvat. Urmează un exercițiu mai ușor.</div>`; }, 0); }
        if (!mast && S.done >= 12 && !S.capped) { S.capped = true; setTimeout(() => { const m = $("#mbanner"); if (m) m.innerHTML = `<div class="fb neu"><b>Ai făcut 12 exerciții.</b> Nu te bloca aici: treci la lecția următoare. Greșelile au intrat în „Doar greșelile” și le reiei la final. ${o.capMsg || ""}</div>`; o.onCap && o.onCap(); }, 0); }
      }
      $(".qactions").classList.add("hidden"); $("#qnext").classList.remove("hidden");
      if (o.mastery && S.recent.length >= of && S.recent.filter(Boolean).length >= o.mastery.need) { o.onMastered && o.onMastered(S); $("#mbanner").innerHTML = `<div class="fb ok"><b>Stăpânit ✓</b> ${o.masteredMsg || ""}</div>`; }
      setTimeout(() => { ans = true; const n = $("#qnext"); if (n && n.getBoundingClientRect().bottom > innerHeight) n.scrollIntoView({ behavior: "smooth", block: "end" }); }, 200);
    } });
    $("#idk").onclick = () => qb._reveal && qb._reveal();
    $("#nx").onclick = draw;
    document.onkeydown = e => {
      const tag = e.target.tagName;
      if (e.key === "Enter" && ans && tag !== "TEXTAREA" && tag !== "SELECT") { e.preventDefault(); draw(); return; }
      if (!ans && qb._key && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT" && e.key.length === 1 && !e.ctrlKey && !e.metaKey) qb._key(e.key);
    };
    const top = box.getBoundingClientRect().top; if (top < 0 || top > innerHeight * 0.6) box.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  draw();
}
// alege întrebări pentru un „pool”: întâi cele nelucrate / greșite, cu prioritate la weight mare; alternează cu generatorul
function poolPicker(pool) {
  // potrivire strictă: topic/id + (opțional) include/exclude pe textul întrebării; „warm” = exerciții generate ușoare la început
  const txt = q => (q.prompt + " " + (q.code || "") + " " + (q.options || []).join(" ")).replace(/<[^>]+>/g, " ");
  const inc = pool.include ? new RegExp(pool.include, "i") : null, exc = pool.exclude ? new RegExp(pool.exclude, "i") : null;
  const bank = Q.filter(q => q.type !== "open" && ((pool.topics || []).includes(q.topic) || (pool.ids || []).some(p => q.id.startsWith(p)))
    && (!inc || inc.test(txt(q))) && (!exc || !exc.test(txt(q))));
  const score = q => { const r = ST.q[q.id]; const w = q.weight || 2; if (!r) return 10 + w; if (r.streak === 0) return 8 + w; return w - r.streak * 2; };
  const used = new Set();
  let turn = 0;
  const warm = (pool.warm || []).slice();
  return () => {
    turn++;
    if (warm.length) return GEN.make(warm.shift());
    const useGen = pool.gen && pool.gen.length && (!bank.length || turn % 2 === 0);
    if (useGen) return GEN.make(pool.gen[Math.floor(Math.random() * pool.gen.length)]);
    const cand = bank.filter(q => !used.has(q.id));
    if (!cand.length) { used.clear(); return bank.length ? shuffle(bank)[0] : (pool.gen ? GEN.make(pool.gen[0]) : null); }
    const best = shuffle(cand).sort((a, b) => score(b) - score(a))[0];
    used.add(best.id); return best;
  };
}
// numărul de întrebări din bancă pe care le folosește o lecție (pentru verificare)
window.lessonBankCount = pool => { const txt = q => (q.prompt + " " + (q.code || "") + " " + (q.options || []).join(" ")).replace(/<[^>]+>/g, " ");
  const inc = pool.include ? new RegExp(pool.include, "i") : null, exc = pool.exclude ? new RegExp(pool.exclude, "i") : null;
  return Q.filter(q => q.type !== "open" && ((pool.topics || []).includes(q.topic) || (pool.ids || []).some(p => q.id.startsWith(p))) && (!inc || inc.test(txt(q))) && (!exc || !exc.test(txt(q)))); };

// ---------- ROADMAP ----------
const EXAM = new Date(2026, 11, 17, 9, 0, 0);   // teza: 17 decembrie, 9:00
function untilExam() { const ms = EXAM - Date.now(); if (ms <= 0) return "azi"; const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60; return h ? `${h} h ${m} min` : `${m} min`; }
function nextLesson() { return LESSONS.find(l => !ST.les[l.id]?.mastered); }
function refreshSide() {
  const done = LESSONS.filter(l => ST.les[l.id]?.mastered).length;
  const sc = document.getElementById("sidecard");
  if (sc) sc.innerHTML = `<div class="mut small">Până la teză</div><div class="big">${untilExam()}</div>
    <div style="margin:10px 0 6px" class="small">${done} / ${LESSONS.length} lecții · ${ST.xp} XP</div><div class="bar"><i style="width:${Math.round(done / LESSONS.length * 100)}%"></i></div>`;
  const tb = document.getElementById("tbxp"); if (tb) tb.textContent = `${done}/${LESSONS.length} · ${ST.xp} XP`;
}
setInterval(refreshSide, 30000);
views.road = () => {
  const done = LESSONS.filter(l => ST.les[l.id]?.mastered).length, nx = nextLesson();
  const answered = Object.values(ST.q).reduce((s, r) => s + r.s, 0) + Object.values(ST.gen).reduce((s, g) => s + g.c + g.w, 0);
  const block = (when, title, sub) => {
    const ls = LESSONS.filter(l => l.when === when);
    return `<div class="card"><div class="phase"><h3>${title}</h3><span class="pill">${ls.reduce((s, l) => s + l.min, 0)} min</span></div>${sub ? `<p class="mut small" style="margin:-6px 0 8px">${sub}</p>` : ""}` + ls.map(l => {
      const st = ST.les[l.id] || {}; const n = LESSONS.indexOf(l) + 1; const isNext = nx && nx.id === l.id;
      return `<div class="lrow ${st.mastered ? "done" : ""} ${isNext ? "next" : ""}" data-l="${l.id}">
        <div class="lnum">${st.mastered ? "✓" : n}</div>
        <div style="flex:1;min-width:0"><b>${esc(l.title)}</b><div class="mut small">${l.min} min · ${l.pts}${st.done ? ` · ${st.ok}/${st.done} corecte` : ""}</div></div>
        <button class="btn ${isNext ? "" : "sec"}">${st.mastered ? "Repetă" : st.done ? "Continuă" : isNext ? "Începe →" : "Deschide"}</button></div>`; }).join("") + `</div>`;
  };
  $("#main").innerHTML = `<div class="card hero">
     <div class="pill">Teza · mâine, 9:00 · în ${untilExam()}</div>
     <h2 style="margin-top:12px">${done === 0 ? "Hai să începem." : done === LESSONS.length ? "Ai terminat roadmap-ul! " : "Continuă de unde ai rămas."}</h2>
     <p>Planul de dimineață (~90 min, în ordine). Pentru fiecare lecție: o citești → exerciții exact pe ea → <b>5 corecte din ultimele 6</b> → următoarea. Fiecare lecție are cronometru: când expiră timpul, <b>treci mai departe</b>.</p>${window.CUT_ORDER ? `<p class="small" style="opacity:.85">${window.CUT_ORDER}</p>` : ""}
     <div class="stats"><div><b>${done}/${LESSONS.length}</b><span>lecții stăpânite</span></div><div><b>${answered}</b><span>răspunsuri date</span></div><div><b>${ST.xp}</b><span>XP</span></div>${ST.mocks.length ? `<div><b>${ST.mocks[ST.mocks.length - 1].n}</b><span>nota la ultima simulare</span></div>` : ""}</div>
     <div class="row" style="position:relative;z-index:1">${nx ? `<button class="btn" id="goNext">▶ ${esc(nx.title.split("·")[0].trim())}: ${esc((nx.title.split("·")[1] || "").trim())}</button>` : `<button class="btn" id="goMock2">Simularea profesoarei</button>`}<button class="btn sec" id="goForm">Formulele</button></div>
     <div class="bar" style="margin-top:16px;background:color-mix(in srgb, var(--heroInk) 15%, transparent)"><i style="width:${Math.round(done / LESSONS.length * 100)}%"></i></div></div>` +
    (window.MORNING ? window.MORNING.map(b => b.lessons.length
        ? block(b.id, `<span class="pill acc">${b.at}</span> ${b.title}`, b.note)
        : `<div class="card"><div class="phase"><h3><span class="pill acc">${b.at}</span> ${b.title}</h3></div><p class="mut small" style="margin:0">${b.note}</p>${b.id === "B6" ? `<div class="row" style="margin-top:10px"><button class="btn" id="goMini">Mini-simulare 15 min</button><button class="btn sec" id="goWrong2">Doar greșelile</button><button class="btn sec" id="goForm2">Formulele</button></div>` : ""}</div>`).join("")
      + (LESSONS.some(l => l.when === "extra") ? block("extra", "Dacă îți rămâne timp", "Recapitulare amestecată sau simularea profesoarei (90 min).") : "")
     : block("seara", "Azi seara", "") + block("dimineata", "Mâine dimineață", "")) +
    `<div class="card"><div class="phase"><h3>${window.MORNING ? "Simularea profesoarei (dacă ai timp: 90 min)" : "Finalul"}</h3></div><div class="row"><button class="btn" id="goMock">Simularea profesoarei · 69 p · 90 min</button><button class="btn sec" id="goWrong">Doar greșelile</button></div>
     <p class="mut small" style="margin-top:10px">Ultimele 15–20 de minute înainte de teză: fără material nou. Doar formulele. Și dormi minimum 7 ore: somnul fixează ce ai învățat azi.</p></div>`;
  $("#main").querySelectorAll(".lrow").forEach(r => r.querySelector("button").onclick = () => show("lesson", r.dataset.l));
  if ($("#goNext")) $("#goNext").onclick = () => show("lesson", nx.id);
  if ($("#goMock2")) $("#goMock2").onclick = () => show("mock");
  if ($("#goWrong2")) $("#goWrong2").onclick = () => { show("practice"); setTimeout(() => { $("#fMode").value = "wrong"; $("#go").click(); }, 0); };
  if ($("#goForm2")) $("#goForm2").onclick = () => show("fisa");
  if ($("#goMini")) $("#goMini").onclick = () => show("mock", "mini");
  $("#goForm").onclick = () => show("fisa");
  $("#goMock").onclick = () => show("mock");
  $("#goWrong").onclick = () => { show("practice"); setTimeout(() => { $("#fMode").value = "wrong"; $("#go").click(); }, 0); };
};

views.lesson = (id) => {
  const L = LESSONS.find(l => l.id === id) || LESSONS[0];
  const st = ST.les[L.id] || (ST.les[L.id] = { done: 0, ok: 0 });
  const i = LESSONS.indexOf(L), nextL = LESSONS[i + 1];
  $("#main").innerHTML = `<div class="lhead" style="max-width:none"><button class="btn sec small" id="back">← Roadmap</button><span class="pill acc">Lecția ${i + 1}/${LESSONS.length}</span><span class="pill" id="ltimer">⏱ 0/${L.min} min</span><span class="pill">${esc(L.pts)}</span>${st.mastered ? '<span class="pill okp">✓ stăpânită</span>' : ""}</div>
    <div class="lgrid" id="lgrid"><div class="card" id="lcard"><h2>${esc(L.title)}</h2><div id="lbody">${L.html}</div>
    <div id="lstart"><div class="warn" style="margin-top:14px"><b>Înainte de exerciții, pe foaie (2–3 min):</b> fără să te uiți, rezolvă problema completă din lecție: <b>formula → calculele → răspunsul cu unitatea</b>. Abia apoi verifici și treci la exerciții.</div>
    <div class="row" style="margin-top:12px"><button class="btn" id="startEx">Am citit → exerciții</button><span class="mut small">Poți reciti lecția oricând în timpul exercițiilor.</span></div></div></div><div id="lbox"></div></div>`;
  const t0 = Date.now(), cap = L.min * 60000;
  clearInterval(window._lt); window._lt = setInterval(() => { const el = document.getElementById("ltimer"); if (!el) { clearInterval(window._lt); return; }
    const used = Date.now() - t0, m = Math.floor(used / 60000);
    el.textContent = `⏱ ${m}/${L.min} min`; el.classList.toggle("over", used > cap);
    if (used > cap && !document.getElementById("overmsg") && nextL) { const b = document.getElementById("lbox"); if (b) { b.insertAdjacentHTML("afterbegin", `<div class="fb bad" id="overmsg">Timpul alocat lecției a trecut. Regula: <b>treci mai departe</b> (revii la final, dacă ai timp). <a href="#" id="overnext">${esc(nextL.title)} →</a></div>`); document.getElementById("overnext").onclick = e => { e.preventDefault(); show("lesson", nextL.id); }; } } }, 5000);
  $("#back").onclick = () => show("road");
  const setCollapsed = c => { $("#lcard").classList.toggle("collapsed", c); const t = $("#ltoggle"); if (t) t.textContent = c ? "Lecția ▾" : "Ascunde lecția ▴"; };
  $("#startEx").onclick = () => {
    $("#lstart").remove();
    $("#lcard").insertAdjacentHTML("afterbegin", `<button class="btn sec small ltoggle" id="ltoggle">Lecția ▾</button>`);
    $("#ltoggle").onclick = () => setCollapsed(!$("#lcard").classList.contains("collapsed"));
    setCollapsed(true); $("#lgrid").classList.add("quiz");
    const pick = poolPicker(L.pool);
    runSession($("#lbox"), () => pick(), {
      mastery: { need: 5, of: 6 },
      easy: L.pool.warm && L.pool.warm.length ? () => GEN.make(L.pool.warm[0]) : null,
      capMsg: nextL ? `<a href="#" id="capL">${esc(nextL.title)} →</a>` : "",
      onCap: () => { const a = $("#capL"); if (a) a.onclick = e => { e.preventDefault(); show("lesson", nextL.id); }; },
      masteredMsg: nextL ? `Poți trece mai departe: <a href="#" id="nextL">${esc(nextL.title)} →</a> sau mai faci câteva.` : "Ai terminat roadmap-ul! Fă simularea profesoarei.",
      onMastered: () => { st.mastered = true; save(); setTimeout(() => { const a = $("#nextL"); if (a) a.onclick = e => { e.preventDefault(); show("lesson", nextL.id); }; }, 0); },
    });
    window._recHook = (ok) => { st.done++; if (ok) st.ok++; save(); };
  };
};
// leagă contorul lecției de record()
const _record = record;
record = function (id, ok, kind) { _record(id, ok, kind); if (window._recHook && location.hash.startsWith("#lesson")) window._recHook(ok); };

// ---------- FORMULE + TEORIE ----------
views.fisa = () => {
  const sections = [...(window.FISA || []), ...(window.MANUAL_DEFS ? [{ id: "mdefs", title: "Definiții din manual (pentru asocieri)", html: window.MANUAL_DEFS.html }] : []), ...((window.SITE_THEORY || []).map(s => ({ ...s, title: "Teoria profesoarei · " + s.title })))];
  $("#main").innerHTML = `<div class="card"><h2>Formule și teorie</h2><p class="mut">Apasă <b>Mod test</b> ca să ascunzi formulele și să le spui din memorie.</p>
    <div class="row"><button class="btn sec" id="hideF">Mod test (ascunde formulele)</button></div><div class="row small" style="margin-top:8px">${sections.map(s => `<a href="#" data-j="${s.id}">${esc(s.title)}</a>`).join(" · ")}</div></div>` +
    sections.map(s => `<div class="card" id="f-${s.id}"><h2>${s.title}</h2>${s.html}</div>`).join("");
  $("#main").querySelectorAll("a[data-j]").forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById("f-" + a.dataset.j).scrollIntoView({ behavior: "smooth" }); });
  $("#hideF").onclick = () => {
    const tb = $("#f-formule table"); if (!tb) return;
    tb.querySelectorAll("tr").forEach((tr, i) => { if (!i) return; const td = tr.children[1]; if (!td.dataset.h) { td.dataset.h = td.innerHTML; td.innerHTML = `<button class="btn sec small">arată</button>`; td.querySelector("button").onclick = () => { td.innerHTML = td.dataset.h; delete td.dataset.h; }; } });
    tb.scrollIntoView({ behavior: "smooth" });
  };
};

// ---------- EXERSARE LIBERĂ ----------
views.practice = () => {
  const counts = {}; Q.forEach(q => counts[q.topic] = (counts[q.topic] || 0) + 1);
  const wrongIds = new Set(Object.entries(ST.q).filter(([, r]) => r.w > 0 && r.streak < 2).map(([id]) => id));
  $("#main").innerHTML = `<div class="card"><h2>Exersează liber</h2>
   <div class="row">
    <select id="fTopic"><option value="all">Toate temele (${Q.length})</option>
     <option value="S:II">Subiectul II · Pascal (${Q.filter(q => SUBJ.II(q.topic)).length})</option>
     <option value="S:I">Subiectul I · Informația + numerația (${Q.filter(q => SUBJ.I(q.topic)).length})</option>
     ${Object.entries(TOPICS).filter(([k]) => counts[k]).map(([k, v]) => `<option value="${k}">${v} (${counts[k]})</option>`).join("")}
    </select>
    <select id="fSrc"><option value="all">Toate sursele</option><option value="site">Site-ul profesoarei</option><option value="pbank">Banca oficială (Pascal)</option><option value="bank">Banca oficială (informație)</option><option value="bac">BAC itemii 1–2</option></select>
    <select id="fMode"><option value="smart">Întâi nelucrate și greșite</option><option value="wrong">Doar greșelile (${wrongIds.size})</option><option value="rand">Aleator</option></select>
    <label class="small"><input type="checkbox" id="fOpen"> include programe lungi</label>
    <button class="btn" id="go">Începe</button>
   </div></div><div id="pbox"></div>`;
  $("#go").onclick = () => {
    const t = $("#fTopic").value, src = $("#fSrc").value, mode = $("#fMode").value, open = $("#fOpen").checked;
    let pool = Q.filter(q => (t === "all" || (t.startsWith("S:") ? SUBJ[t.slice(2)](q.topic) : q.topic === t))
      && (src === "all" || q.id.startsWith(src + "-")) && (open || q.type !== "open"));
    if (mode === "wrong") pool = pool.filter(q => wrongIds.has(q.id));
    pool = shuffle(pool);
    if (mode === "smart") { const sc = q => { const r = ST.q[q.id]; return !r ? 2 : r.streak === 0 ? 1 : 0; }; pool.sort((a, b) => sc(b) - sc(a) || (b.weight || 2) - (a.weight || 2)); }
    let i = 0; runSession($("#pbox"), () => pool[i++] || null);
  };
};

// ---------- GENERATOR ----------
views.gen = () => {
  $("#main").innerHTML = `<div class="card"><h2>Generator nelimitat</h2>
   <p class="mut">Exerciții noi la fiecare apăsare, cu răspunsul calculat exact și rezolvarea pas cu pas. Ținta: <b>3 corecte la rând</b> din fiecare tip.</p>
   <div class="row"><select id="gk"><option value="mix">Amestec (toate tipurile)</option>${Object.entries(GEN.kinds).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>
   <button class="btn" id="gg">Pornește</button></div></div><div id="gbox"></div>`;
  $("#gg").onclick = () => { const k = $("#gk").value; runSession($("#gbox"), () => GEN.make(k)); };
};

// ---------- SIMULARE ----------
function buildMini() {
  const by = (re, n = 1, f = () => true) => shuffle(Q.filter(q => q.type !== "open" && f(q) && re.test(q.prompt.replace(/<[^>]+>/g, " ")))).slice(0, n);
  const L = [];
  L.push(...shuffle(Q.filter(q => q.type === "match" && q.topic === "info_notiuni")).slice(0, 1));
  L.push(GEN.make("code_len"), GEN.make("image_kb"), GEN.make("video"), GEN.make("order4"), GEN.make("odd_digits"), GEN.make("base_to_dec"));
  L.push(...by(/Tipul expresiei/i, 2, q => q.id.startsWith("site-")), ...by(/Valoarea expresiei/i, 2, q => q.id.startsWith("site-")));
  L.push(...shuffle(Q.filter(q => q.type === "tf" && SUBJ.II(q.topic) && /tablou|Length|Reset|șir|fișier/i.test(q.prompt))).slice(0, 3));
  L.push(...by(/stat\.txt|Ce număr se scrie/i, 1));
  L.push(...by(/Rewrite|Assign|Close\(/i, 1, q => q.topic === "pas_fisiere" && q.type === "short"));
  return L.map(q => [SUBJ.II(q.topic) ? "II" : "I", q]);
}
views.mock = (arg) => {
  const teacher = Q.filter(q => q.id.startsWith("site-exam-"));
  $("#main").innerHTML = `<div class="card"><h2>Simulare teză</h2>
   <p><b>Simularea profesoarei</b>: exact itemii și punctajul din simularea de pe site-ul ei (${teacher.reduce((s, q) => s + (q.points || 1), 0)} p, ${teacher.length} itemi). Cea mai apropiată de teza reală.</p>
   <p><b>Simulare nouă</b>: aceleași proporții (Subiectul I informație + numerație ≈ 36 p, Subiectul II Pascal ≈ 33 p), cu itemi aleși din toate sursele și din generator. O poți repeta de câte ori vrei.</p>
   <p class="mut">Nu vezi răspunsurile pe parcurs; le vezi pe toate la final. Lucrează pe foaie, ca la teză.</p>
   ${window.READ_CHECK ? `<div class="warn"><b>Citește condiția (profesoara a insistat):</b><ul style="margin:6px 0 0">${READ_CHECK.map(x => `<li>${x}</li>`).join("")}</ul></div>` : ""}
   <div class="row" style="margin-top:12px"><button class="btn" id="mMini">Mini-simulare (15 min, un item din fiecare tip)</button></div>
   <div class="row" style="margin-top:10px"><button class="btn sec" id="mT" ${teacher.length ? "" : "disabled"}>Simularea profesoarei (90 min)</button><button class="btn sec" id="mN">Simulare nouă (90 min)</button><button class="btn sec" id="mH">Simulare scurtă (45 min)</button></div>
   ${ST.mocks.length ? `<p class="small" style="margin-top:10px">Rezultate anterioare: ${ST.mocks.slice(-6).map(m => `${m.kind}: ${m.p}/${m.max} → nota ${m.n}`).join(" · ")}</p>` : ""}</div><div id="mbox"></div>`;
  $("#mMini").onclick = () => startMock(buildMini(), 15, "mini");
  if (arg === "mini") setTimeout(() => $("#mMini").click(), 0);
  $("#mT").onclick = () => startMock(teacher.map(q => [SUBJ.II(q.topic) ? "II" : "I", q]), 90, "profesoară");
  $("#mN").onclick = () => startMock(buildMock(1), 90, "nouă");
  $("#mH").onclick = () => startMock(buildMock(0.5), 45, "scurtă");
};
function pickPts(pool, target) {
  const out = []; let s = 0;
  for (const q of shuffle(pool)) { const p = q.points || 1; if (s + p <= target) { out.push(q); s += p; } if (s >= target) break; }
  return out;
}
function buildMock(k) {
  const nonOpen = Q.filter(q => q.type !== "open" && !q.id.startsWith("site-exam-"));
  const I = [
    ...pickPts(nonOpen.filter(q => q.topic === "info_notiuni"), Math.round(6 * k)),
    ...pickPts(nonOpen.filter(q => ["info_cantitate", "info_codificare", "info_imagine"].includes(q.topic)), Math.round(12 * k)),
    ...["video", "image_kb", "code_len"].slice(0, k < 1 ? 1 : 3).map(g => GEN.make(g)),
    ...["base_to_dec", "base_to_dec", "order4", "valid_bases", "odd_digits", "compare2"].slice(0, k < 1 ? 3 : 6).map(g => GEN.make(g)),
  ];
  const II = [
    ...pickPts(nonOpen.filter(q => q.topic === "pas_tipuri"), Math.round(8 * k)),
    ...pickPts(nonOpen.filter(q => q.topic === "pas_string"), Math.round(8 * k)),
    ...pickPts(nonOpen.filter(q => ["pas_fisiere", "pas_program"].includes(q.topic)), Math.round(10 * k)),
    ...pickPts(nonOpen.filter(q => q.topic === "pas_tablou"), Math.round(5 * k)),
  ];
  return [...I.map(q => ["I", q]), ...II.map(q => ["II", q])];
}
function nota(p) { return p >= 57 ? 10 : p >= 54 ? 9 : p >= 44 ? 8 : p >= 35 ? 7 : p >= 25 ? 6 : p >= 15 ? 5 : p >= 11 ? 4 : p >= 6 ? 3 : p >= 1 ? 2 : 1; }
function startMock(list, minutes, kind) {
  const res = []; let i = 0; const end = Date.now() + minutes * 60000;
  clearInterval(mockTimer);
  const box = $("#mbox");
  const draw = () => {
    if (i >= list.length) return finishMock(list, res, kind);
    const [sj, q] = list[i];
    box.innerHTML = `<div class="card"><div class="row mut small" style="justify-content:space-between"><span>Subiectul ${sj} · item ${i + 1} / ${list.length}</span><span class="timer" id="tm"></span></div><div id="mq"></div>
      <div class="row" style="margin-top:10px"><button class="btn sec" id="skip">Sari (0 p)</button><button class="btn sec" id="stop">Termină acum</button></div></div>`;
    renderQ($("#mq"), q, { mock: true, onDone: (ok, given, selfPts) => { res[i] = { ok, given, selfPts }; i++; draw(); } });
    $("#skip").onclick = () => { res[i] = { ok: false, given: "(sărit)" }; i++; draw(); };
    $("#stop").onclick = () => finishMock(list, res, kind);
    box.scrollIntoView();
  };
  mockTimer = setInterval(() => { const t = $("#tm"); const left = Math.max(0, end - Date.now()); if (t) t.textContent = `⏱ ${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, "0")}`; if (!left) finishMock(list, res, kind); }, 500);
  draw();
}
function finishMock(list, res, kind) {
  clearInterval(mockTimer);
  let got = 0, max = 0; const per = { I: [0, 0], II: [0, 0] };
  list.forEach(([sj, q], i) => { const p = q.points || 1, r = res[i] || {}; const g = q.type === "open" ? (r.selfPts || 0) : (r.ok ? p : 0); got += g; max += p; per[sj][0] += g; per[sj][1] += p; });
  const scaled = max ? Math.round(got / max * 60) : 0;
  ST.mocks.push({ kind, p: got, max, n: nota(scaled), t: Date.now() }); save();
  $("#mbox").innerHTML = `<div class="card"><h2>Rezultat: ${got} / ${max} p → nota ${nota(scaled)}</h2>
    <p>Subiectul I: ${per.I[0]}/${per.I[1]} · Subiectul II: ${per.II[0]}/${per.II[1]}</p>
    <p class="mut">Nota e calculată proporțional, după tabelul de conversie al tezei. Mai jos sunt toți itemii, cu răspunsul corect. Cei greșiți au intrat automat în „Doar greșelile”.</p></div>
    <div class="card"><h3>Corectează-ți foaia ca profesoara</h3><p class="small">La fiecare problemă de calcul: <b>formula 1 p · calculele 1 p · răspunsul cu unitatea 1 p</b>. Pentru fiecare greșeală, notează pe foaie <b>tipul</b> ei:</p>
    <div class="row">${["unitatea greșită", "uitat × 3 (color)", "minute → secunde", "sensul ordonării", "cifre nepermise în bază", "tip vs valoare", "apostrofuri / ; lipsă", "calcul"].map(t => `<span class="pill">${t}</span>`).join(" ")}</div>
    <p class="small mut" style="margin-top:8px">Apoi „Doar greșelile”: începi cu tipul de greșeală care te-a costat cele mai multe puncte.</p></div>` +
    list.map(([sj, q], i) => { const r = res[i] || {}; const okk = q.type === "open" ? null : r.ok;
      return `<div class="card"><div class="small mut">Subiectul ${sj} · ${esc(q.source || "")} · ${q.points || 1} p</div><div style="white-space:pre-line">${q.prompt}</div>${q.code ? `<pre class="qcode">${esc(q.code)}</pre>` : ""}
      <div class="fb ${okk === null ? "neu" : okk ? "ok" : "bad"}">Răspunsul tău: <b>${esc(r.given ?? "(nerăspuns)")}</b><br>Corect: <b>${q.type === "open" ? "vezi soluția" : rightText(q)}</b>
      ${q.type === "open" ? `<details><summary>Soluția model</summary><pre class="qcode">${esc(q.answer[0])}</pre></details>` : ""}
      ${q.explanation ? `<div style="margin-top:6px">${q.explanation}</div>` : ""}</div></div>`; }).join("");
  window.scrollTo(0, 0);
}

// ---------- PROGRES ----------
views.stats = () => {
  const by = {};
  Q.forEach(q => { const b = by[q.topic] || (by[q.topic] = { n: 0, seen: 0, ok: 0, tries: 0 }); b.n++; const r = ST.q[q.id]; if (r) { b.seen++; b.ok += r.c; b.tries += r.s; } });
  $("#main").innerHTML = `<div class="card"><h2>Progres</h2><p>${ST.xp} XP · ${Object.keys(ST.q).length} exerciții lucrate · ${LESSONS.filter(l => ST.les[l.id]?.mastered).length}/${LESSONS.length} lecții stăpânite</p>
     <p class="mut small">Progresul se salvează în acest browser. Ca să-l muți pe alt dispozitiv (de pe calculator pe telefon), apasă <b>Copiază codul</b> și lipește-l acolo la <b>Importă</b>.</p>
     <div class="row"><button class="btn sec" id="exp">Copiază codul de progres</button><button class="btn sec" id="imp">Importă cod</button><button class="btn sec" id="reset">Șterge tot</button></div></div><div class="grid">` +
    Object.entries(TOPICS).filter(([k]) => by[k]).map(([k, v]) => { const b = by[k]; const pc = b.tries ? Math.round(b.ok / b.tries * 100) : 0;
      return `<div class="card"><b>${v}</b><div class="mut small">${b.seen}/${b.n} lucrate · ${b.tries ? pc + "% corecte" : "neîncepută"}</div><div class="bar"><i style="width:${pc}%;background:${pc >= 70 ? "var(--ok)" : pc >= 40 ? "#e0a800" : "var(--bad)"}"></i></div></div>`; }).join("") +
    `</div><div class="card"><h3>Generator</h3>${Object.entries(ST.gen).map(([k, g]) => `<div class="small">${GEN.kinds[k] || k}: ${g.c} corecte, ${g.w} greșite</div>`).join("") || '<span class="mut">încă nimic</span>'}</div>`;
  $("#exp").onclick = async () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(ST)))); try { await navigator.clipboard.writeText(code); alert("Codul a fost copiat. Lipește-l pe celălalt dispozitiv la Importă."); } catch (e) { prompt("Copiază codul:", code); } };
  $("#imp").onclick = () => { const c = prompt("Lipește codul de progres:"); if (!c) return; try { ST = JSON.parse(decodeURIComponent(escape(atob(c.trim())))); initST(); save(); show("stats"); } catch (e) { alert("Cod invalid."); } };
  $("#reset").onclick = () => { if (confirm("Sigur ștergi tot progresul?")) { ST = {}; initST(); save(); show("stats"); } };
};

// ---------- pornire ----------
if (window.LESSON_OVERRIDES) for (const l of LESSONS) if (LESSON_OVERRIDES[l.id]) Object.assign(l, LESSON_OVERRIDES[l.id]);
loadQ();
const [h0, h1] = (location.hash.slice(1) || "road").split("/");
show(views[h0] ? h0 : "road", h1);
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});

// ---------- temă: auto / luminos / întunecat ----------
const THEMES = ["auto", "light", "dark"], THEME_LBL = { auto: "auto", light: "luminoasă", dark: "întunecată" };
function paintTheme() { const t = document.documentElement.dataset.theme || "auto"; document.querySelectorAll(".themelbl").forEach(e => e.textContent = THEME_LBL[t]); }
window.cycleTheme = () => { const t = document.documentElement.dataset.theme || "auto"; const n = THEMES[(THEMES.indexOf(t) + 1) % 3]; document.documentElement.dataset.theme = n; try { localStorage.setItem("teza_theme", n); } catch (e) {} paintTheme(); };
paintTheme();
