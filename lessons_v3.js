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

// L10: schema de transmisie (4 puncte aproape garantate) — o punem sus, foarte vizibil
if (LO.L10) LO.L10.html = `
<div class="key"><b>Schema sistemului de transmitere (4 p, aproape sigur):</b><br>
Sursă → <b>Codificator</b> (mesaje → cuvinte binare) → <b>Modulator</b> (semnale discrete → continue) → <b>Mediul fizic</b> (+ perturbații) → <b>Demodulator</b> (continue → discrete) → <b>Decodificator</b> (cuvinte binare → mesaje) → Destinatar<br>
<span class="small">Truc de memorare: <b>Co-Mo-[mediu]-De-De</b>: „codific, modulez, … demodulez, decodific” (în oglindă).</span></div>` + (LO.L10.html || "");

// ---------- PLANUL DE DIMINEAȚĂ: ordinea și orele ----------
window.MORNING = [
  { id: "B1", at: "05:00", title: "Trezire + Informația", note: "5 min: scrie din memorie formulele pe care le știi (chiar dacă puține). Apoi lecțiile.", lessons: ["L8", "L9"] },
  { id: "B2", at: "05:35", title: "Sisteme de numerație", note: "Mecanic, sigur, multe puncte. Scrie calculele pe foaie.", lessons: ["L5", "L6", "L7"] },
  { id: "B3", at: "06:20", title: "BAC 2024–2026 · itemii 1–2", note: "Profesoara ia 2 exerciții din BAC: aici le exersezi exact.", lessons: ["LB"] },
  { id: "P",  at: "06:45", title: "Pauză 5 min", note: "Apă, mișcă-te, fără telefon.", lessons: [] },
  { id: "B4", at: "06:50", title: "Pascal (Subiectul II)", note: "Tipuri și expresii, șiruri, fișiere + programul, tablouri, record/set.", lessons: ["L1", "L2", "L3", "L4", "L12"] },
  { id: "B5", at: "08:00", title: "Asocieri + schema de transmitere", note: "Definițiile din manual; definiția-capcană.", lessons: ["L10"] },
  { id: "B6", at: "08:10", title: "Final", note: "Doar greșelile (10 min) → formulele o dată → pleci. Fără material nou.", lessons: [] },
];
(function () {
  const order = window.MORNING.flatMap(b => b.lessons);
  const all = window.LESSONS;
  const byId = Object.fromEntries(all.map(l => [l.id, l]));
  window.LESSONS = [...order.map(id => byId[id]), ...all.filter(l => !order.includes(l.id))].filter(Boolean);
  for (const b of window.MORNING) for (const id of b.lessons) if (byId[id]) byId[id].when = b.id;
  for (const l of window.LESSONS) if (!order.includes(l.id)) l.when = "extra";
})();
