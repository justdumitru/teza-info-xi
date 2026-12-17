// Ajustări + planul de dimineață (05:00–08:15). Se încarcă după lessons_v2*.js.
window.LESSON_OVERRIDES = window.LESSON_OVERRIDES || {};
const LO = window.LESSON_OVERRIDES;

// L2: Ord / Chr (apar în banca oficială)
if (LO.L2) LO.L2.html += `
<h3>Bonus · Ord și Chr (codul ASCII al unui caracter)</h3>
<p>Fiecare caracter are un număr (codul ASCII). <code>Ord(c)</code> dă numărul, <code>Chr(n)</code> dă caracterul. Se știe: <b>'A' = 65</b>, <b>'a' = 97</b>, <b>'0' = 48</b>, iar literele și cifrele sunt consecutive.</p>
<table class="t"><tr><th>Expresia</th><th>Valoarea</th><th>Tipul</th></tr>
<tr><td><code>Ord('E')</code></td><td>65 + 4 = 69</td><td>Integer</td></tr>
<tr><td><code>Chr(100)</code></td><td>'d' (97 + 3)</td><td>Char</td></tr>
<tr><td><code>Ord('c') - Ord('a')</code></td><td>2</td><td>Integer</td></tr>
<tr><td><code>Chr(Ord('A') + 3)</code></td><td>'D'</td><td>Char</td></tr>
<tr><td><code>Ord('9')</code></td><td>48 + 9 = 57</td><td>Integer</td></tr></table>
<details class="try"><summary>Încearcă: Chr(Ord('a') - 32) = ?</summary>97 − 32 = 65 ⇒ <b>'A'</b> (litera mare corespunzătoare; diferența dintre mici și mari e 32).</details>`;

// L5: trucul „compară în binar” ca alternativă
if (LO.L5) LO.L5.html += `
<h3>Truc · Când NU e niciun număr în baza 10</h3>
<p>Dacă toate numerele sunt în bazele 2, 8, 16, le poți trece pe toate în <b>binar</b> (octal: câte 3 biți pe cifră, hexa: câte 4), le aliniezi la virgulă și compari de la stânga: cel cu mai multe cifre în partea întreagă e mai mare; la lungime egală, primul bit diferit decide.</p>
<p>Exemplu: (674,5)<sub>8</sub> = 110 111 100,101 = <b>110111100,101</b>; (1BC,D)<sub>16</sub> = 0001 1011 1100,1101 = <b>110111100,1101</b>. Partea întreagă e egală; după virgulă: 101<b>0</b> vs 110<b>1</b> → al doilea bit diferă (0 &lt; 1) ⇒ (674,5)<sub>8</sub> &lt; (1BC,D)<sub>16</sub>.</p>
<p class="mut small">Dacă în enunț e și un număr zecimal sau ți se cere explicit „valoarea în baza 10”, folosește metoda cu baza 10 de mai sus (așa cere profesoara în simulare).</p>`;

// L12: nu mai e opțional
if (LO.L12) LO.L12.title = (LO.L12.title || "").replace(/^Opțional\s*·\s*/, "Pascal 5 · ");

// L8: formularea din simularea profesoarei
if (LO.L8) LO.L8.html += `<p class="mut small">Formulare de la profesoară: „Scrie <b>baza puterii</b> care exprimă numărul de coduri binare” → răspuns: <b>2</b> (pentru că numărul de coduri e 2<sup>m</sup>).</p>`;

// L3: exercițiul pe foaie pentru programul cu fișier (≈7 p scrise de mână)
if (LO.L3) { LO.L3.min = 25; LO.L3.html += `
<div class="key"><b>Pe foaie, 10 minute (cel mai valoros exercițiu din Pascal):</b><br>
Închide lecția. Scrie DIN MEMORIE programul „Orașe”: citește n de la tastatură, scrie n pe prima linie din <code>ORASE.TXT</code>, apoi citește n denumiri și scrie fiecare pe o linie. Compară cu Șablonul 1 și corectează. <b>Scrie-l de 2 ori.</b><br>
Verifică-te: <code>var F: Text;</code> · <code>Assign(F, 'ORASE.TXT');</code> · <code>Rewrite(F);</code> · <code>ReadLn(n);</code> · <code>WriteLn(F, n);</code> · <code>for i := 1 to n do begin ReadLn(S); WriteLn(F, S); end;</code> · <code>Close(F);</code></div>`; }

// L4: scurtat la ce se punctează; sortarea devine opțională
if (LO.L4) { LO.L4.min = 8; LO.L4.title = "Pascal 4 · Tablouri unidimensionale (esențialul)";
  LO.L4.html = `<div class="key"><b>Ce se punctează la teză (citește asta sigur):</b> numărul de componente = <b>sus − jos + 1</b> (<code>array[3..7]</code> → 5); indicii pot începe de la orice valoare (<code>A[1]</code> nu există în <code>array[2..6]</code>); toate componentele au <b>același tip</b>; indicele e de tip <b>ordinal</b> (un Real nu poate fi indice). Restul lecției (parcurgeri, sortare) e bine de știut, dar valorează puțin: citește-l doar dacă ești în grafic.</div>` + LO.L4.html; }

if (LO.LB) LO.LB.min = 20;
// L12: opțional (0 p în simularea profesoarei)
if (LO.L12) LO.L12.title = "Opțional · Articole (record) și mulțimi (set): doar dacă ai timp";

// Cum scrii răspunsul pe foaie (puncte pierdute din formă)
const FMT = {
  L1: "La teză nu ai listă din care să alegi: scrii singur numele tipului, exact: <b>Integer / Real / Boolean / String / Char / Text</b>. Valoarea unui <code>/</code> e Real: scrie <b>3.0</b>, nu 3. Boolean: <b>True</b> / <b>False</b>.",
  L2: "Un rezultat String se scrie <b>între apostrofuri</b>: <b>'ial'</b>. Un rezultat Integer (Length, Pos) se scrie fără apostrofuri. Boolean: <b>True</b> / <b>False</b>.",
  L3: "Fiecare instrucțiune se termină cu <b>;</b> (înainte de <code>end.</code> nu e obligatoriu). Declari <b>var F : Text;</b>. Numele fișierului e între apostrofuri: <b>'ORASE.TXT'</b>. Nu uita <b>Close(F);</b> la final.",
  L5: "Scrie forma dezvoltată (cifră · baza<sup>poziție</sup>), apoi valoarea cu baza ca indice: <b>(305,6)<sub>8</sub> = 197,75<sub>10</sub></b>. La ordonare scrii literele cu semnul cerut: <b>C &lt; D &lt; A &lt; B</b> (crescător) sau cu &gt; (descrescător).",
  L6: "Rezultatul conversiei se scrie cu baza ca indice: <b>(11010,1)<sub>2</sub></b>. Arată împărțirile succesive (resturile citite de jos în sus) și înmulțirile părții fracționare.",
};
for (const id in FMT) if (LO[id]) LO[id].html += `<div class="key"><b>Cum scrii răspunsul pe foaie:</b> ${FMT[id]}</div>`;
if (LO.L1) { LO.L1.pool = Object.assign({}, LO.L1.pool, { warm: ["pas_expr", "pas_expr"], gen: ["pas_expr"] }); }
if (LO.L2) { LO.L2.pool = Object.assign({}, LO.L2.pool, { warm: ["pas_str"], gen: ["pas_str"] }); }

// ---------- PLANUL DE DIMINEAȚĂ: ordinea și orele ----------
window.MORNING = [
  { id: "B1", at: "~20 min", title: "Informația", note: "Ia o foaie: „Foaia mea”. Uită-te întâi la schema din lecție, apoi citește.", lessons: ["L8", "L9"] },
  { id: "P1", at: "1 min", title: "Foaia mea", note: "Din memorie: 2<sup>m</sup> ≥ N · nefolosite = 2<sup>m</sup> − N · I = (3·) m<sub>x</sub>·m<sub>y</sub>·log<sub>2</sub>n · V = T·f·I · bit ×8 B ×1024 KB.", lessons: [] },
  { id: "B2", at: "~22 min", title: "Sisteme de numerație", note: "Calculele pe foaie.", lessons: ["L5", "L6", "L7"] },
  { id: "B3", at: "~5 min", title: "BAC · itemii 1–2", note: "Citește doar tabelul cu tiparele și fă 2–3 exerciții.", lessons: ["LB"] },
  { id: "B4", at: "~27 min", title: "Pascal (Subiectul II, ≈33 p)", note: "Tipuri și expresii, șiruri, fișiere + programul pe foaie o dată.", lessons: ["L1", "L2", "L3"] },
  { id: "P3", at: "1 min", title: "Foaia mea", note: "Din memorie: tipurile (Integer/Real/Boolean/Char/String/Text) și programul: var F: Text; Assign; Rewrite; WriteLn(F, …); Close.", lessons: [] },
  { id: "B5", at: "~9 min", title: "Tablouri + asocieri + schema", note: "Tablouri: doar caseta de sus. Asocieri: schema de transmisie + definițiile.", lessons: ["L4", "L10"] },
  { id: "B6", at: "rest", title: "Dacă îți mai rămâne timp", note: "Mini-simularea (15 min) sau „Doar greșelile”. La final citești „Foaia mea”, și pe drum.", lessons: [] },
];
const MIN = { L8: 10, L9: 10, L5: 9, L6: 8, L7: 5, LB: 5, L1: 7, L2: 8, L3: 12, L4: 3, L10: 6 };
for (const id in MIN) { const l = (window.LESSONS || []).find(x => x.id === id); if (l) l.min = MIN[id]; if (LO[id]) LO[id].min = MIN[id]; }
window.CUT_ORDER = "Ai ~90 min. Dacă ești în urmă: BAC doar tabelul → Tablouri doar caseta → Numerație 3 scurt. NU tăia: Informația 1–2, Numerație 1–2, Pascal 1–3.";
window.READ_CHECK = ["E <b>color/RGB</b> sau monocrom? (× 3)", "Durata e în <b>minute</b>? (× 60)", "Ce <b>unitate</b> se cere? (biți / B / KB / Mbiți / MB / Gbiți)", "<b>Crescător</b> sau descrescător? Cu &lt; sau &gt;?", "„cele mai <b>mari</b> două” sau „cele mai <b>mici</b>”?", "Se cere <b>tipul</b> sau <b>valoarea</b> expresiei?", "La „câte încap”: <b>partea întreagă</b>.", "Scrie <b>formula → calculele → răspunsul cu unitatea</b>."];
(function () {
  const order = window.MORNING.flatMap(b => b.lessons);
  const all = window.LESSONS;
  const byId = Object.fromEntries(all.map(l => [l.id, l]));
  window.LESSONS = [...order.map(id => byId[id]), ...all.filter(l => !order.includes(l.id))].filter(Boolean);
  for (const b of window.MORNING) for (const id of b.lessons) if (byId[id]) byId[id].when = b.id;
  for (const l of window.LESSONS) if (!order.includes(l.id)) l.when = "extra";
})();


// ---------- SCHEME VIZUALE (sus în fiecare lecție) ----------
(function () {
  const strip = (top, bot, hl = [], cap = "") => `<table class="strip">${cap ? `<caption>${cap}</caption>` : ""}<tr>${top.map((t, i) => `<th class="${hl.includes(i) ? "hl" : ""}">${t}</th>`).join("")}</tr><tr>${bot.map((t, i) => `<td class="${hl.includes(i) ? "hl" : ""}">${t}</td>`).join("")}</tr></table>`;
  const flow = (items) => `<div class="flow">${items.map(x => typeof x === "string" ? `<span class="a">${x}</span>` : `<span class="b${x.hl ? " hl" : ""}">${x.t}${x.s ? `<small>${x.s}</small>` : ""}</span>`).join("")}</div>`;
  const vis = (title, body) => `<div class="vis"><div class="cap">${title}</div>${body}</div>`;
  const V = {
    L8: vis("Schema lecției: fiecare bit în plus dublează numărul de coduri",
      strip(["m = 1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], ["2", "4", "8", "16", "32", "64", "128", "256", "512", "1024"], [4], "biți (m) → câte coduri (2<sup>m</sup>)")
      + `<p class="small" style="margin:8px 0">Exemplu, <b>N = 17</b> lucruri: 16 &lt; 17 ≤ <b>32</b> ⇒ <b>m = 5 biți</b>, nefolosite 32 − 17 = 15.</p>`
      + flow([{ t: "bit" }, "×8 →", { t: "octet (B)" }, "×1024 →", { t: "KB" }, "×1024 →", { t: "MB" }, "×1024 →", { t: "GB" }])
      + `<p class="small mut" style="margin:6px 0 0">Spre dreapta: împarți. Spre stânga: înmulțești. 1 Kbit = 1024 biți.</p>`),
    L9: vis("Schema lecției: imaginea e o grilă de pixeli",
      `<div class="pix">${Array.from({ length: 12 }, () => "<i></i>").join("")}</div>`
      + `<p class="small" style="margin:8px 0">m<sub>x</sub> = 4 pixeli pe orizontală, m<sub>y</sub> = 3 pe verticală ⇒ 12 pixeli. Fiecare pixel: <b>log<sub>2</sub>n</b> biți (n = niveluri de luminanță).</p>`
      + flow([{ t: "monocrom", s: "1 canal" }, "→", { t: "I = m<sub>x</sub>·m<sub>y</sub>·log<sub>2</sub>n", hl: 1 }])
      + flow([{ t: "color RGB", s: "R + G + B = 3 canale" }, "→", { t: "I = 3·m<sub>x</sub>·m<sub>y</sub>·log<sub>2</sub>n", hl: 1 }])
      + flow([{ t: "video", s: "T secunde · f cadre/s" }, "→", { t: "V = T · f · I", hl: 1 }, "(I = un cadru; minute × 60!)"])),
    L5: vis("Schema lecției: fiecare cifră × baza la puterea poziției",
      strip(["3", "0", "5", ",", "6"], ["8<sup>2</sup> = 64", "8<sup>1</sup> = 8", "8<sup>0</sup> = 1", "", "8<sup>−1</sup> = 0,125"], [], "(305,6)<sub>8</sub>: pozițiile 2, 1, 0 | −1 (după virgulă)")
      + `<p class="small" style="margin:8px 0 0">3·64 + 0·8 + 5·1 + 6·0,125 = 192 + 0 + 5 + 0,75 = <b>197,75<sub>10</sub></b>. Apoi compari în baza 10.</p>`),
    L6: vis("Schema lecției: baza 2 e podul dintre 8 și 16",
      strip(["0", "1", "2", "3", "4", "5", "6", "7"], ["000", "001", "010", "011", "100", "101", "110", "111"], [], "octal: 1 cifră = 3 biți")
      + strip(["8", "9", "A", "B", "C", "D", "E", "F"], ["1000", "1001", "1010", "1011", "1100", "1101", "1110", "1111"], [], "hexa: 1 cifră = 4 biți (0–7 ca la octal, cu un 0 în față)")
      + `<p class="small" style="margin:8px 0">Din 10 în 2, partea întreagă: împarți la 2 și citești resturile <b>de jos în sus</b>:</p>`
      + strip(["13 : 2", "6 : 2", "3 : 2", "1 : 2"], ["rest 1", "rest 0", "rest 1", "rest 1"], [], "13 → citești ↑ 1101")
      + `<p class="small mut" style="margin:6px 0 0">Partea fracționară: înmulțești cu 2 și iei partea întreagă <b>de sus în jos</b> (0,75 → 1,5 → 1,0 ⇒ 0,11).</p>`),
    L7: vis("Schema lecției: în baza b cifrele sunt 0 … b−1",
      strip(["0", "1", "2", "3", "4"], ["par", "impar", "par", "impar", "par"], [1, 3], "baza 5: cifre 0–4, cifrele impare: 1, 3 → 5 div 2 = 2")
      + `<p class="small" style="margin:8px 0 0">Cea mai mare cifră din număr = c ⇒ baza minimă = <b>c + 1</b>. Ex.: (2 7 4) are cifra 7 ⇒ baza minimă 8.</p>`),
    L1: vis("Schema lecției: tipurile de date",
      flow([{ t: "SIMPLE", s: "o singură valoare", hl: 1 }, "→", { t: "Integer" }, { t: "Real" }, { t: "Boolean" }, { t: "Char" }])
      + flow([{ t: "STRUCTURATE", s: "mai multe componente", hl: 1 }, "→", { t: "String" }, { t: "array" }, { t: "Text (fișier)" }, { t: "record" }, { t: "set" }])
      + `<p class="small mut" style="margin:6px 0 0">Expresia: <b>/</b> → Real · div, mod, Length, Pos → Integer · Copy, + între șiruri → String · comparații (=, &lt;, &gt;) → Boolean.</p>`),
    L2: vis("Schema lecției: șirul e un rând de căsuțe numerotate de la 1",
      strip(["1", "2", "3", "4", "5", "6"], ["D", "i", "a", "l", "o", "g"], [1, 2, 3], "s = 'Dialog' · Length(s) = 6")
      + `<p class="small" style="margin:8px 0 0"><b>Copy(s, 2, 3)</b> = de la poziția 2, 3 caractere = <b>'ial'</b> (verde). <b>Pos('log', s)</b> = 4 (unde începe). <b>Pos('x', s)</b> = 0 (nu există).</p>`),
    L3: vis("Schema lecției: drumul unui fișier text",
      flow([{ t: "var F : Text;", s: "fișierul logic" }, "→", { t: "Assign(F, 'ORASE.TXT');", s: "îl legi de fișierul extern" }, "→", { t: "Rewrite(F) / Reset(F)", s: "deschizi: scriere / citire", hl: 1 }, "→", { t: "WriteLn(F, …) / ReadLn(F, …)", s: "scrii / citești" }, "→", { t: "Close(F);", s: "închizi" }])
      + `<p class="small mut" style="margin:6px 0 0">Rewrite = creează/golește fișierul pentru <b>scriere</b>. Reset = deschide pentru <b>citire</b>. Fără F în ReadLn/WriteLn = tastatura/ecranul.</p>`),
    L4: vis("Schema lecției: tabloul A : array[3..7] of Integer",
      strip(["A[3]", "A[4]", "A[5]", "A[6]", "A[7]"], ["12", "5", "9", "0", "7"], [], "indicii încep unde spune declarația")
      + `<p class="small" style="margin:8px 0 0">Componente = sus − jos + 1 = 7 − 3 + 1 = <b>5</b>. Toate de același tip. A[1] nu există aici.</p>`),
    L10: vis("Schema sistemului de transmisie (în oglindă: Co-Mo … De-De)",
      flow([{ t: "Sursă" }, "→", { t: "Codificator", s: "mesaj → binar", hl: 1 }, "→", { t: "Modulator", s: "discret → continuu", hl: 1 }, "→", { t: "Mediul fizic", s: "+ perturbații" }, "→", { t: "Demodulator", s: "continuu → discret", hl: 1 }, "→", { t: "Decodificator", s: "binar → mesaj", hl: 1 }, "→", { t: "Destinatar" }])),
  };
  for (const id in V) if (LO[id]) LO[id].html = V[id] + LO[id].html;
})();

// ---------- MODEL DE REDACTARE (exact ca la teză, după barem) ----------
(function () {
  const paper = (title, given, rows, note = "") => `<div class="paper"><div class="cap">Model de redactare la teză · ${title}</div>
    ${given ? `<div class="pgiven">${given}</div>` : ""}
    <table>${rows.map(([lab, txt, p]) => `<tr><th>${lab}</th><td>${txt}</td><td class="pp">${p || ""}</td></tr>`).join("")}</table>
    ${note ? `<p class="small mut" style="margin:8px 0 0">${note}</p>` : ""}</div>`;
  const M = {
    L8: paper("problema de la Pasul 5",
      "<b>Se dă:</b> alfabet N = 17 simboluri; un cod = 12 simboluri; memorie 15 KB. <b>Se cere:</b> câte coduri încap?",
      [["Formula", "m = log<sub>2</sub>N &nbsp;(2<sup>m</sup> ≥ N) ; &nbsp; V = N · I", "1 p"],
       ["Calcule", "2<sup>4</sup> = 16 &lt; 17 ≤ 2<sup>5</sup> = 32 ⇒ m = 5 biți (un simbol)<br>Un cod: V = 12 · 5 = 60 biți", "1 p"],
       ["Transformare", "15 KB = 15 · 1024 B = 15360 B = 15360 · 8 biți = 122880 biți", "1 p"],
       ["Calcul final", "122880 : 60 = 2048", ""],
       ["Răspuns", "<b>2048 coduri</b>", "1 p"]],
      "Fiecare rând e un punct separat. Dacă greșești calculul, dar ai scris formula, primești totuși punctul pentru formulă.")
      + paper("lungimea minimă și cuvintele neutilizate (din teza-model)",
      "<b>Se dă:</b> N = 100 imagini, cuvinte binare de lungime minimă egală. <b>Se cere:</b> m − ? ; cuvinte neutilizate − ?",
      [["Formula", "m = log<sub>2</sub>N &nbsp;(sau N = 2<sup>m</sup>) ; neutilizate = 2<sup>m</sup> − N", "1 p"],
       ["Calcule", "2<sup>6</sup> = 64 &lt; 100 ≤ 2<sup>7</sup> = 128 ⇒ m = 7 ; 128 − 100 = 28", "1 p"],
       ["Răspuns", "lungimea <b>7</b> ; cuvinte neutilizate <b>28</b>", "1 p × 2"]]),
    L9: paper("imagine monocromă (exact din teza-model, 3 p)",
      "<b>Se dă:</b> m<sub>x</sub> = 128, m<sub>y</sub> = 64 pixeli, n = 64 niveluri de luminanță. <b>Se cere:</b> I − ? (KB)",
      [["Formula", "I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n", "1 p"],
       ["Calcule", "I = 128 · 64 · log<sub>2</sub>64 = 128 · 64 · 6 = 2<sup>7</sup> · 2<sup>6</sup> · 6 biți", "1 p"],
       ["Biți → B", "2<sup>7</sup> · 2<sup>6</sup> · 6 biți : 8 = 2<sup>10</sup> · 6 B", ""],
       ["B → KB", "2<sup>10</sup> · 6 B : 2<sup>10</sup> = 6 KB", "1 p"],
       ["Răspuns", "<b>6 KB</b>", ""]],
      "Truc din barem: scrie numerele ca puteri ale lui 2 (128 = 2<sup>7</sup>, 64 = 2<sup>6</sup>, 8 = 2<sup>3</sup>, 1024 = 2<sup>10</sup>); împărțirile devin simple.")
      + paper("imagine color + video",
      "<b>Se dă:</b> film T = 10 s, f = 24 cadre/s; un cadru color 1024 × 512 pixeli, n = 256 niveluri. <b>Se cere:</b> V − ? (MB)",
      [["Formule", "I = 3 · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n ; &nbsp; V = T · f · I", "1 p"],
       ["Calcul I", "I = 3 · 1024 · 512 · log<sub>2</sub>256 = 3 · 2<sup>10</sup> · 2<sup>9</sup> · 8 biți = 3 · 2<sup>19</sup> B = 3 · 2<sup>9</sup> KB = 1,5 MB", "1 p"],
       ["Calcul V", "V = 10 · 24 · 1,5 MB = 360 MB", "1 p"],
       ["Răspuns", "<b>360 MB</b>", "1 p"]],
      "Dacă durata e în minute, întâi T în secunde: 2 min = 120 s. Dacă se cer Mbiți, nu mai împarți la 8."),
    L5: paper("conversia în baza 10 (Subiectul numerație)",
      "<b>Se cere:</b> scrieți valoarea numărului (305,6)<sub>8</sub> în baza 10.",
      [["Forma dezvoltată", "(305,6)<sub>8</sub> = 3·8<sup>2</sup> + 0·8<sup>1</sup> + 5·8<sup>0</sup> + 6·8<sup>−1</sup>", ""],
       ["Partea întreagă", "3·64 + 0·8 + 5·1 = 192 + 0 + 5 = 197", "1 p"],
       ["Partea fracționară", "6 · 1/8 = 6 · 0,125 = 0,75", "1 p"],
       ["Răspuns", "(305,6)<sub>8</sub> = <b>(197,75)<sub>10</sub></b>", "1 p"]],
      "La ordonare: transformi fiecare număr așa, apoi scrii literele cu semnul cerut: de ex. <b>B &lt; D &lt; A &lt; C</b>."),
    L6: paper("din baza 10 în 2, apoi în 8 și 16",
      "<b>Se cere:</b> (53,75)<sub>10</sub> în bazele 2, 8 și 16.",
      [["Partea întreagă", "53 : 2 = 26 r <b>1</b> · 26 : 2 = 13 r <b>0</b> · 13 : 2 = 6 r <b>1</b> · 6 : 2 = 3 r <b>0</b> · 3 : 2 = 1 r <b>1</b> · 1 : 2 = 0 r <b>1</b><br>citești resturile de jos în sus: 110101", "1 p"],
       ["Partea fracționară", "0,75 · 2 = <b>1</b>,5 · 0,5 · 2 = <b>1</b>,0 → stop; citești de sus în jos: 11", "1 p"],
       ["În baza 2", "(53,75)<sub>10</sub> = <b>(110101,11)<sub>2</sub></b>", "1 p"],
       ["În baza 8", "grupe de 3 de la virgulă: 110 | 101 , 110 → <b>(65,6)<sub>8</sub></b>", "1 p"],
       ["În baza 16", "grupe de 4 de la virgulă: 0011 | 0101 , 1100 → <b>(35,C)<sub>16</sub></b>", "1 p"]],
      "La gruparea după virgulă completezi cu zerouri la DREAPTA (11 → 110 sau 1100); înainte de virgulă, la STÂNGA."),
  };
  for (const id in M) if (LO[id]) LO[id].html += M[id];
})();
