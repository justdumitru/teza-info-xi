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
  { id: "B1", at: "05:00", title: "Trezire + Informația", note: "Apă, lumină aprinsă. Pregătește o foaie: „Foaia mea”. Începe direct cu lecția.", lessons: ["L8", "L9"] },
  { id: "P1", at: "05:35", title: "Pauză + Foaia mea (2 min)", note: "Fără să te uiți: scrie pe „Foaia mea” 2<sup>m</sup> ≥ N · nefolosite = 2<sup>m</sup> − N · I = log<sub>2</sub>n · I = (3·) m<sub>x</sub>·m<sub>y</sub>·log<sub>2</sub>n · V = T·f·I · scara unităților. Apoi verifică în „Teorie” și corectează cu altă culoare.", lessons: [] },
  { id: "B2", at: "05:38", title: "Sisteme de numerație", note: "Mecanic, sigur, multe puncte. Calculele pe foaie.", lessons: ["L5", "L6", "L7"] },
  { id: "B3", at: "06:18", title: "BAC 2024–2026 · itemii 1–2", note: "Profesoara ia 2 exerciții din BAC. Dacă ești în urmă: doar 10 min aici.", lessons: ["LB"] },
  { id: "P2", at: "06:38", title: "Mic dejun + Foaia mea (2 min)", note: "Pe „Foaia mea”, din memorie: forma dezvoltată (cifră · baza<sup>poziție</sup>) · grupe de 3 biți (8) / 4 biți (16) · cifra maximă = b − 1 · cifre impare = b div 2. Verifică, corectează, apoi mănâncă. Fără telefon.", lessons: [] },
  { id: "B4", at: "06:45", title: "Pascal (Subiectul II, ≈33 p)", note: "Tipuri și expresii, șiruri, fișiere + programul pe foaie de 2 ori.", lessons: ["L1", "L2", "L3"] },
  { id: "P3", at: "07:37", title: "Pauză + Foaia mea (2 min)", note: "Din memorie: tabelul tipurilor (Integer/Real/Boolean/String/Char/Text) și programul cu fișier (var F: Text; Assign; Rewrite; WriteLn(F, …); Close). Verifică.", lessons: [] },
  { id: "B5", at: "07:40", title: "Tablouri + asocieri + schema", note: "Tablouri: doar esențialul. Asocieri: definițiile din manual și definiția-capcană.", lessons: ["L4", "L10"] },
  { id: "B6", at: "07:58", title: "Final: mini-simulare pe foaie (15 min) + greșeli (10 min)", note: "Un item din fiecare tip, cronometrat, scris pe foaie, apoi răspunzi în aplicație. Apoi „Doar greșelile”. La 08:25: citești „Foaia mea” (și pe drum), apoi pleci.", lessons: [] },
];
window.CUT_ORDER = "Dacă ești în urmă, taie în ordinea asta: Opțional record/set → Tablouri (doar caseta) → BAC la 10 min. NU tăia niciodată: Informația 1–2, Numerație 1, Pascal 1–3.";
window.READ_CHECK = ["E <b>color/RGB</b> sau monocrom? (× 3)", "Durata e în <b>minute</b>? (× 60)", "Ce <b>unitate</b> se cere? (biți / B / KB / Mbiți / MB / Gbiți)", "<b>Crescător</b> sau descrescător? Cu &lt; sau &gt;?", "„cele mai <b>mari</b> două” sau „cele mai <b>mici</b>”?", "Se cere <b>tipul</b> sau <b>valoarea</b> expresiei?", "La „câte încap”: <b>partea întreagă</b>.", "Scrie <b>formula → calculele → răspunsul cu unitatea</b>."];
(function () {
  const order = window.MORNING.flatMap(b => b.lessons);
  const all = window.LESSONS;
  const byId = Object.fromEntries(all.map(l => [l.id, l]));
  window.LESSONS = [...order.map(id => byId[id]), ...all.filter(l => !order.includes(l.id))].filter(Boolean);
  for (const b of window.MORNING) for (const id of b.lessons) if (byId[id]) byId[id].when = b.id;
  for (const l of window.LESSONS) if (!order.includes(l.id)) l.when = "extra";
})();
