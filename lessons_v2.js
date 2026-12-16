// Lecții rescrise ca explicații pentru cineva care învață tema ACUM: idee → exemplu rezolvat pas cu pas → încearcă tu.
// Exercițiile fiecărei lecții sunt strict pe ce se predă în ea (pool: warm = încălzire generată, gen = generator, include/exclude = filtru pe bancă).
window.LESSON_OVERRIDES = window.LESSON_OVERRIDES || {};

LESSON_OVERRIDES.L8 = {
  title: "Informația 1 · Câți biți îmi trebuie? (coduri binare)",
  pool: {
    warm: ["pow2", "pow2", "code_len", "code_len"],
    gen: ["pow2", "code_len", "info_msg", "text_size"],
    topics: ["info_cantitate", "info_codificare"],
    include: "biți|bit|cod|cuvinte binare|mesaj|octe|KB|Kbi",
    exclude: "imagin|pixel|cadr|video|film|sunet|audio|eșantion|esantion|cuant|ASCII|Gray|Aiken|Exces|Braille|RGB|luminan|culoare|\\)\\s*(2|8|16)\\b|baz[aăe]|sistem|modul|semnal|transmi|canal|EBCDIC|Unicode|frecven|parol|alfanumeric|decodific|cifre zecimale|Regula de transformare",
  },
  html: `
<p>Calculatorul știe doar două „litere”: <b>0</b> și <b>1</b>. O cifră 0/1 se numește <b>bit</b>. Ca să reprezinte ceva (o literă, o culoare, un buton), calculatorul îi dă un <b>cod</b> format din mai mulți biți, de exemplu <code>101</code>.</p>
<p>Toată lecția răspunde la o singură întrebare: <b>dacă am N lucruri diferite, câți biți trebuie să aibă fiecare cod ca să nu se repete niciunul?</b></p>

<h3>Pasul 1 · Câte coduri diferite pot face cu m biți?</h3>
<table class="t">
<tr><th>Biți (m)</th><th>Toate codurile posibile</th><th>Câte sunt</th></tr>
<tr><td>1</td><td>0, 1</td><td>2</td></tr>
<tr><td>2</td><td>00, 01, 10, 11</td><td>4</td></tr>
<tr><td>3</td><td>000, 001, 010, 011, 100, 101, 110, 111</td><td>8</td></tr>
<tr><td>4</td><td>…</td><td>16</td></tr>
</table>
<p>Vezi regula? <b>Fiecare bit în plus dublează numărul de coduri</b>, pentru că fiecare cod vechi poate continua cu 0 sau cu 1.</p>
<div class="key"><b>Regula 1:</b> cu <b>m</b> biți ai <b>2<sup>m</sup></b> coduri diferite.  (formula: <b>n = 2<sup>m</sup></b>)</div>
<p>Puterile lui 2 pe care le folosești mereu: 2<sup>1</sup>=2 · 2<sup>2</sup>=4 · 2<sup>3</sup>=8 · 2<sup>4</sup>=16 · 2<sup>5</sup>=32 · 2<sup>6</sup>=64 · 2<sup>7</sup>=128 · 2<sup>8</sup>=256 · 2<sup>9</sup>=512 · 2<sup>10</sup>=1024.</p>
<details class="try"><summary>Încearcă: câte coduri diferite poți face cu 6 biți?</summary>2<sup>6</sup> = <b>64</b>.</details>

<h3>Pasul 2 · Am N lucruri: câți biți minim?</h3>
<p>Acum invers. Ai, de exemplu, <b>17 culori</b> și vrei câte un cod diferit pentru fiecare, toate codurile de aceeași lungime. Cauți <b>cea mai mică putere a lui 2 care ajunge (≥ 17)</b>:</p>
<div class="step"><div class="n">1</div><div>4 biți → 2<sup>4</sup> = 16 coduri. <b>Nu ajung</b> (16 &lt; 17, o culoare rămâne fără cod).</div></div>
<div class="step"><div class="n">2</div><div>5 biți → 2<sup>5</sup> = 32 coduri. <b>Ajung</b> (32 ≥ 17).</div></div>
<div class="step"><div class="n">3</div><div>Răspuns: <b>5 biți</b>. Codurile nefolosite: 32 − 17 = <b>15</b>.</div></div>
<div class="key"><b>Regula 2:</b> lungimea minimă <b>m</b> = cel mai mic m cu <b>2<sup>m</sup> ≥ N</b>. Cuvinte (coduri) <b>neutilizate = 2<sup>m</sup> − N</b>.<br>La teză scrii formula: <b>m = log<sub>2</sub>N</b> (rotunjit în sus), apoi calculul cu puteri: „2<sup>4</sup> = 16 &lt; 17 ≤ 2<sup>5</sup> = 32 ⇒ m = 5”.</div>
<details class="try"><summary>Încearcă: 100 de imagini, câți biți minim? câte coduri rămân libere?</summary>2<sup>6</sup> = 64 &lt; 100 ≤ 128 = 2<sup>7</sup> ⇒ <b>7 biți</b>; libere: 128 − 100 = <b>28</b>. (Exact așa e în teza-model!)</details>
<details class="try"><summary>Capcană: 32 de mesaje, câți biți?</summary>2<sup>5</sup> = 32 ≥ 32 ⇒ <b>5 biți</b> (nu 6!). Dacă N e fix o putere a lui 2, ajunge exact.</details>

<h3>Pasul 3 · Cantitatea de informație: I = log<sub>2</sub>n</h3>
<p>Dacă o sursă poate trimite <b>n</b> mesaje diferite, la fel de probabile, un mesaj „conține” <b>I = log<sub>2</sub>n</b> biți de informație. log<sub>2</sub>n înseamnă doar: <b>„2 la ce putere dă n?”</b></p>
<p>log<sub>2</sub>8 = 3 (pentru că 2<sup>3</sup> = 8) · log<sub>2</sub>64 = 6 · log<sub>2</sub>2 = 1. De aici: <b>1 bit</b> = informația unui mesaj dintr-o sursă cu <b>doar 2</b> mesaje posibile.</p>
<details class="try"><summary>Încearcă: o sursă are 256 de mesaje posibile. Câți biți are un mesaj?</summary>2<sup>8</sup> = 256 ⇒ I = <b>8 biți</b>.</details>

<h3>Pasul 4 · Unitățile: din biți în octeți și KB</h3>
<div class="key">1 <b>octet</b> (B) = <b>8 biți</b> · 1 KB = <b>1024 B</b> · 1 MB = 1024 KB · 1 GB = 1024 MB · 1 Kbit = 1024 biți</div>
<p>Biți → B: <b>împarți la 8</b>. B → KB: <b>împarți la 1024</b>. Invers: înmulțești. Exemplu: 3 KB = 3 · 1024 = 3072 B = 3072 · 8 = 24576 biți.</p>

<h3>Pasul 5 · Problema completă (tipul de la BAC și teză)</h3>
<p><i>„Coduri de 12 simboluri dintr-un alfabet de 17 simboluri, fiecare simbol codificat binar cu lungime minimă egală. Câte coduri încap în 15 KB?”</i></p>
<div class="step"><div class="n">1</div><div>Biți pe simbol (Pasul 2): 17 simboluri → <b>5 biți</b>.</div></div>
<div class="step"><div class="n">2</div><div>Un cod are 12 simboluri: 12 · 5 = <b>60 biți</b>. (Asta e <b>V = N · I</b>: N simboluri × biții fiecăruia.)</div></div>
<div class="step"><div class="n">3</div><div>Spațiul în biți: 15 KB = 15 · 1024 · 8 = <b>122880 biți</b>.</div></div>
<div class="step"><div class="n">4</div><div>Câte încap: 122880 : 60 = <b>2048 coduri</b>. Dacă iese cu virgulă, iei <b>partea întreagă</b> (un cod pe jumătate nu se poate păstra).</div></div>
<p class="mut small">La teză: formula → calculele → răspunsul cu unitatea. Fiecare primește punct separat.</p>`,
};
