window.LESSON_OVERRIDES = window.LESSON_OVERRIDES || {};
// Lecțiile L9, L5, L6, LB, L7 rescrise pentru cine învață tema ACUM: idee → pași cu exemplu → încearcă → problema completă.
// Exercițiile fiecărei lecții sunt strict pe ce se predă în ea (include/exclude = filtru pe textul întrebărilor din bancă).

window.LESSON_OVERRIDES.L9 = {
  title: "Informația 2 · Imagini (monocrome, color) și video",
  pool: {
    warm: ["info_msg", "image_kb", "image_kb"],
    gen: ["image_kb", "image_kb", "video"],
    topics: ["info_imagine", "info_sunet"],
    include: "imagin|pixel|cadr|film|clip|video|microzon|fotografi|tutorial|sigl|emblem|semn grafic|pictogram|avatar|copert|tablou|roentgen|pavilion|secvență RGB|rastru|nivel",
    exclude: "eșantion|esantion|Δt|Δs|sunet|audio|continuu|cuantific|Program|Intrare|Item 74",
  },
  html: `
<p>O imagine digitală e o <b>grilă de pătrățele</b> (pixeli). Fiecare pixel are un <b>cod binar</b> pentru culoarea lui. Deci informația din imagine = <b>câți pixeli</b> × <b>câți biți are fiecare pixel</b>. Un film e doar o serie de astfel de imagini (cadre).</p>

<h3>Pasul 1 · Câți pixeli are imaginea?</h3>
<p>Imaginea se împarte cu ajutorul <b>rastrului</b> (o grilă de linii) în <b>microzone</b> = puncte = <b>pixeli</b>. Asta e o <b>discretizare în spațiu</b> (nu în timp, nu în valoare). Imaginile pot fi digitizate cu <b>scanerul</b>.</p>
<table class="t">
<tr><th>Dimensiunea (m<sub>x</sub> × m<sub>y</sub>)</th><th>Pixeli</th></tr>
<tr><td>128 × 64</td><td>8192</td></tr>
<tr><td>512 × 256</td><td>131072</td></tr>
</table>
<div class="key"><b>Regula 1:</b> numărul de pixeli = <b>m<sub>x</sub> · m<sub>y</sub></b> (pe orizontală × pe verticală).</div>
<details class="try"><summary>Încearcă: câți pixeli are o imagine de 320 × 240?</summary>320 · 240 = <b>76800</b> pixeli.</details>
<details class="try"><summary>Capcană: imaginea are 6 × 6 cm, cu un rastru de 32 de puncte/cm. Câți pixeli pe latură?</summary>6 · 32 = <b>192</b> pixeli pe fiecare latură, deci 192 × 192. Centimetrii se transformă în pixeli înmulțind cu „puncte/cm”.</details>

<h3>Pasul 2 · Imagine monocromă: câți biți are un pixel?</h3>
<p><b>Monocrom</b> = o singură culoare, în mai multe nuanțe (de exemplu nuanțe de gri). Numărul de nuanțe se numește <b>n = niveluri de luminanță</b>. Fiecare pixel are un cod care alege una din cele n nuanțe, deci are <b>log<sub>2</sub>n</b> biți (exact ca în lecția trecută: n lucruri → log<sub>2</sub>n biți).</p>
<table class="t">
<tr><th>Niveluri n</th><th>2</th><th>16</th><th>32</th><th>64</th><th>128</th><th>256</th></tr>
<tr><td>Biți pe pixel (log<sub>2</sub>n)</td><td>1</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr>
</table>
<p>Exemplu: 128 × 64 pixeli, 64 de niveluri → 128 · 64 · 6 = 49152 biți = 49152 : 8 = 6144 B = 6144 : 1024 = <b>6 KB</b>.</p>
<div class="key"><b>Regula 2 (monocrom):</b> <b>I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n</b> (biți).</div>
<details class="try"><summary>Încearcă (BAC 2025): monocromă 2048 × 768, 64 de niveluri. Câți Mbiți?</summary>I = 2048 · 768 · 6 = 9437184 biți. 1 Mbit = 2<sup>20</sup> = 1048576 biți ⇒ 9437184 : 1048576 = <b>9 Mbiți</b>.</details>

<h3>Pasul 3 · Imagine color (RGB): de 3 ori mai mult</h3>
<p>Un pixel color amestecă <b>3 culori de bază</b>: roșu, verde, albastru (R, G, B). Fiecare culoare are propriile n niveluri, deci un pixel are <b>3 · log<sub>2</sub>n</b> biți.</p>
<p>Exemplu (BAC 2025): color 128 × 128, 32 de niveluri → 3 · 128 · 128 · 5 = 245760 biți = 30720 B = <b>30 KB</b>. Fără 3 ar ieși 10 KB, adică greșit.</p>
<div class="key"><b>Regula 3 (color):</b> <b>I = 3 · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n</b>. Pui 3 doar dacă scrie „color”, „RGB” sau „3 culori de bază”. Altfel imaginea e monocromă.</div>
<details class="try"><summary>Încearcă (BAC 2026): fotografie color 384 × 384, 16 niveluri. Câți KB?</summary>I = 3 · 384 · 384 · 4 = 1769472 biți = 221184 B = <b>216 KB</b>.</details>

<h3>Pasul 4 · Truc: calculează cu puteri ale lui 2</h3>
<p>Unitățile sunt puteri ale lui 2: 1 KB = 2<sup>10</sup> B = 2<sup>13</sup> biți · 1 Mbit = 2<sup>20</sup> biți · 1 MB = 2<sup>23</sup> biți. Scrie și dimensiunile ca puteri: 512 = 2<sup>9</sup>, 1024 = 2<sup>10</sup>, 2048 = 2<sup>11</sup>, 3072 = 3 · 2<sup>10</sup>.</p>
<p>Exemplu (BAC 2026): color 3072 × 2048, 32 de niveluri, în Mbiți: I = 3 · (3 · 2<sup>10</sup>) · 2<sup>11</sup> · 5 = 45 · 2<sup>21</sup> = 90 · 2<sup>20</sup> biți = <b>90 Mbiți</b>.</p>
<div class="key">Biți → B: <b>: 8</b> · B → KB: <b>: 1024</b> · KB → MB: <b>: 1024</b> · biți → Mbiți: <b>: 2<sup>20</sup></b> · Mbiți → Gbiți: <b>: 1024</b>.</div>

<h3>Pasul 5 · Invers: afli nivelurile, latura sau dacă e color</h3>
<p>Uneori știi volumul și lipsește altceva. Mergi invers: <b>biți pe pixel = volumul în biți : numărul de pixeli</b>.</p>
<div class="step"><div class="n">1</div><div>BAC 2026: color 512 × 512, 480 KB. Volumul: 480 · 1024 · 8 = 3932160 biți.</div></div>
<div class="step"><div class="n">2</div><div>Pe pixel: 3932160 : (512 · 512) = 3932160 : 262144 = <b>15 biți</b>.</div></div>
<div class="step"><div class="n">3</div><div>Color ⇒ pe o culoare: 15 : 3 = 5 biți = log<sub>2</sub>n ⇒ n = 2<sup>5</sup> = <b>32 de niveluri</b>.</div></div>
<div class="key"><b>Regula 4:</b> log<sub>2</sub>n = biți pe pixel (: 3 dacă e color) ⇒ <b>n = 2<sup>biți</sup></b>. Dacă se cere color sau monocrom: împarți volumul la m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n. Dacă iese 3, e color, iar dacă iese 1, e monocromă.</div>
<details class="try"><summary>Încearcă (BAC 2025): fotografie color 128 × 256, 60 KB. Câte niveluri?</summary>60 · 8192 = 491520 biți; : (128 · 256 = 32768) = 15 biți/pixel; : 3 = 5 ⇒ n = 2<sup>5</sup> = <b>32</b>.</details>
<details class="try"><summary>Încearcă: imagine monocromă pătrată (m<sub>x</sub> = m<sub>y</sub>), 64 de niveluri, 48 KB. Latura?</summary>48 · 8192 = 393216 biți; : 6 = 65536 pixeli = 256 · 256 ⇒ <b>256 × 256</b> pixeli.</details>
<details class="try"><summary>Încearcă (BAC 2022): 2048 × 2048, 64 de niveluri, 9 MB. Color sau monocromă?</summary>9 MB = 9 · 2<sup>23</sup> = 75497472 biți; : (2048 · 2048 · 6 = 25165824) = <b>3</b> ⇒ <b>color</b>.</details>

<h3>Pasul 6 · Video: V = T · f · I</h3>
<p>Un film = <b>cadre</b> (imagini) care se succed rapid. <b>f</b> = frecvența = câte cadre pe secundă (24 la cinematograf, 25 la TV). <b>T</b> = durata în <b>secunde</b>. Numărul de cadre = T · f, iar fiecare cadru are informația I.</p>
<div class="key"><b>Regula 5 (manual, p. 107):</b> <b>V = T · f · I</b>. Minutele se transformă mai întâi în secunde: <b>T = minute · 60</b>. Invers, ca la imagini: <b>T = V : (f · I)</b>, cu V și I în aceeași unitate.</div>
<p>Exemplu (BAC 2024): un cadru are 320 KB, filmul durează 4 min la 25 de cadre/s. T = 4 · 60 = 240 s; cadre = 240 · 25 = 6000; V = 6000 · 320 KB = 1920000 KB = 1920000 : 1024 = <b>1875 MB</b>.</p>
<details class="try"><summary>Încearcă (BAC 2026): tutorial de 32 min, 25 de cadre/s, 8 Mbiți pe cadru. Câți Gbiți?</summary>T = 32 · 60 = 1920 s; cadre = 1920 · 25 = 48000; V = 48000 · 8 = 384000 Mbiți = 384000 : 1024 = <b>375 Gbiți</b>.</details>

<h3>Pasul 7 · Problema completă (din simularea profesoarei)</h3>
<p><i>„Un cadru are 512 × 256 pixeli și 64 de niveluri de luminanță. a) Câți biți are un pixel monocrom? b) Câți Mbiți are cadrul monocrom? c) Dar cadrul RGB? d) Câți MB are un video RGB de 16 s, la 20 de cadre/s?”</i></p>
<div class="step"><div class="n">1</div><div>a) log<sub>2</sub>64 = <b>6 biți</b> (2<sup>6</sup> = 64).</div></div>
<div class="step"><div class="n">2</div><div>b) I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n = 512 · 256 · 6 = 786432 biți = 786432 : 1048576 = <b>0,75 Mbiți</b>.</div></div>
<div class="step"><div class="n">3</div><div>c) I = 3 · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n = 3 · 0,75 = <b>2,25 Mbiți</b>.</div></div>
<div class="step"><div class="n">4</div><div>d) V = T · f · I = 16 · 20 · 2,25 = 320 · 2,25 = 720 Mbiți = 720 : 8 = <b>90 MB</b> (1 MB = 8 Mbiți).</div></div>
<p class="mut small">La teză scrii, pentru fiecare cerință: <b>formula</b> (I = 3 · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n sau V = T · f · I) → <b>calculele</b> cu unități → <b>răspunsul</b> în unitatea cerută.</p>`,
};

window.LESSON_OVERRIDES.L5 = {
  title: "Numerație 1 · Orice bază → baza 10, apoi compari și ordonezi",
  pool: {
    warm: ["base_to_dec", "base_to_dec", "compare2"],
    gen: ["base_to_dec", "compare2", "order4"],
    topics: ["numeratie"],
    include: "baza 10|zecimal|☐|semn|ordon|compar|mai mar|mai mic|egal|asociază|uniți|&lt;|&gt;|<|>|≤|≠|adevăr|dezvoltarea",
    exclude: "în (baza|sistemul) (2|8|16)\\b|în (sistemul )?(binar|octal|hexazecimal)|în binar|numărul binar|\\(\\?\\)\\s*(2|8|16)|baz[aăe] x|\\)\\s*x\\b|\\(\\d+\\)\\s*(3|5)\\b|cod (invers|direct)|poziți|\\bpar[ăe]?\\b|paritat|divizibil|scris[ea]? corect|valid|cifr|ternar|roman|tabelul",
  },
  html: `
<p>Un număr scris într-o bază e de fapt o <b>sumă ascunsă</b>. Ca să compari numere scrise în baze diferite, le traduci pe toate în limba pe care o știi, <b>baza 10</b>, și abia apoi le compari.</p>

<h3>Pasul 1 · Ce înseamnă poziția unei cifre (în baza 10)</h3>
<p>În 345,25 cifra 3 nu valorează 3, ci 300, pentru că stă pe locul sutelor. Fiecare loc are o putere a lui 10:</p>
<table class="t">
<tr><th>Cifra</th><td>3</td><td>4</td><td>5</td><td>,</td><td>2</td><td>5</td></tr>
<tr><th>Poziția</th><td>2</td><td>1</td><td>0</td><td></td><td>−1</td><td>−2</td></tr>
<tr><th>Valoarea locului</th><td>10<sup>2</sup> = 100</td><td>10<sup>1</sup> = 10</td><td>10<sup>0</sup> = 1</td><td></td><td>10<sup>−1</sup> = 0,1</td><td>10<sup>−2</sup> = 0,01</td></tr>
</table>
<div class="key"><b>Regula 1 (forma dezvoltată):</b> fiecare cifră × <b>baza<sup>poziția</sup></b>, apoi aduni. Pozițiile se numără <b>de la virgulă</b>: 0, 1, 2, … spre stânga și −1, −2, … spre dreapta.</div>

<h3>Pasul 2 · Aceeași regulă în baza 2</h3>
<p>În baza 2 valorile locurilor sunt puteri ale lui 2. Unde e cifra 1 aduni valoarea locului, iar unde e 0 sari peste.</p>
<table class="t">
<tr><th>Poziția</th><td>6</td><td>5</td><td>4</td><td>3</td><td>2</td><td>1</td><td>0</td><td>−1</td><td>−2</td><td>−3</td></tr>
<tr><th>Valoarea în baza 2</th><td>64</td><td>32</td><td>16</td><td>8</td><td>4</td><td>2</td><td>1</td><td>0,5</td><td>0,25</td><td>0,125</td></tr>
</table>
<p>Exemplu: (1011,01)<sub>2</sub> = 1·8 + 0·4 + 1·2 + 1·1 + 0·0,5 + 1·0,25 = <b>11,25</b>.</p>
<details class="try"><summary>Încearcă: (101,011)<sub>2</sub> = ?</summary>4 + 1 + 0,25 + 0,125 = <b>5,375</b>.</details>

<h3>Pasul 3 · Baza 8 și baza 16</h3>
<p>Baza 8 are valorile locurilor 1, 8, 64, 512 la stânga și 1/8 = 0,125, 1/64 = 0,015625 la dreapta. Baza 16 are 1, 16, 256, 4096 la stânga și 1/16 = 0,0625 la dreapta. În baza 16, după cifra 9 urmează literele: <b>A = 10, B = 11, C = 12, D = 13, E = 14, F = 15</b>.</p>
<table class="t">
<tr><th>Număr</th><th>Forma dezvoltată</th><th>Baza 10</th></tr>
<tr><td>(47,6)<sub>8</sub></td><td>4·8 + 7·1 + 6·8<sup>−1</sup> = 32 + 7 + 0,75</td><td><b>39,75</b></td></tr>
<tr><td>(3D,8)<sub>16</sub></td><td>3·16 + 13·1 + 8·16<sup>−1</sup> = 48 + 13 + 0,5</td><td><b>61,5</b></td></tr>
</table>
<div class="key"><b>Regula 2:</b> o singură cifră după virgulă valorează <b>cifra : baza</b> (6 : 8 = 0,75; 8 : 16 = 0,5). Literele hexa le înlocuiești cu valoarea lor înainte să calculezi.</div>
<p>Două cifre după virgulă: (d<sub>1</sub>d<sub>2</sub>) valorează <b>(d<sub>1</sub> · baza + d<sub>2</sub>) : baza<sup>2</sup></b>. De exemplu, (0,65)<sub>8</sub> = (6·8 + 5) : 64 = 53 : 64 = 0,828125.</p>
<details class="try"><summary>Încearcă: (114,6)<sub>8</sub> și (4C,8)<sub>16</sub></summary>(114,6)<sub>8</sub> = 64 + 8 + 4 + 0,75 = <b>76,75</b> · (4C,8)<sub>16</sub> = 4·16 + 12 + 0,5 = <b>76,5</b>.</details>

<h3>Pasul 4 · Compari și ordonezi</h3>
<p>După ce toate sunt în baza 10, compari numere obișnuite. Exemplu (simularea profesoarei): A = (4C,8)<sub>16</sub> = 76,5 · B = (114,6)<sub>8</sub> = 76,75 · C = (1001100,001)<sub>2</sub> = 64 + 8 + 4 + 0,125 = 76,125 · D = (76,25)<sub>10</sub>.</p>
<p>Crescător: <b>C &lt; D &lt; A &lt; B</b>. Cel mai mare: B. Cel mai mic: C.</p>
<div class="key"><b>Regula 3:</b> <b>crescător</b> = de la mic la mare, cu „&lt;”. <b>Descrescător</b> = de la mare la mic, cu „&gt;”. La „uniți numerele egale”, la fel: le treci pe toate în baza 10 și cauți valorile identice.</div>
<details class="try"><summary>Încearcă (BAC 2026): (185,25)<sub>10</sub> ☐ (253,6)<sub>8</sub></summary>(253,6)<sub>8</sub> = 2·64 + 5·8 + 3 + 0,75 = 171,75. 185,25 &gt; 171,75 ⇒ semnul <b>&gt;</b>.</details>
<details class="try"><summary>Încearcă (BAC 2026): (634,65)<sub>8</sub> ☐ (19C,D4)<sub>16</sub></summary>(634)<sub>8</sub> = 384 + 24 + 4 = 412; (0,65)<sub>8</sub> = 53 : 64 = 0,828125. (19C)<sub>16</sub> = 256 + 144 + 12 = 412; (0,D4)<sub>16</sub> = (13·16 + 4) : 256 = 212 : 256 = 0,828125. Semnul: <b>=</b>.</details>
<details class="try"><summary>Capcană: (47,375)<sub>10</sub> ☐ (47,375)<sub>16</sub></summary>Aceleași cifre, dar baze diferite! (47,375)<sub>16</sub> = 4·16 + 7 + … = 71,… ⇒ <b>&lt;</b>. Nu compara cifrele până nu treci totul în aceeași bază.</details>

<h3>Pasul 5 · Problema completă (BAC 2024)</h3>
<p><i>„Ordonați descrescător: A = (1101111,101)<sub>2</sub>; B = (157,7)<sub>8</sub>; C = (110,75)<sub>10</sub>; D = (6F,C)<sub>16</sub>.”</i></p>
<div class="step"><div class="n">1</div><div>A = 64 + 32 + 8 + 4 + 2 + 1 + 0,5 + 0,125 = <b>111,625</b>.</div></div>
<div class="step"><div class="n">2</div><div>B = 1·64 + 5·8 + 7 + 7 : 8 = 64 + 40 + 7 + 0,875 = <b>111,875</b>.</div></div>
<div class="step"><div class="n">3</div><div>C = <b>110,75</b> (e deja în baza 10).</div></div>
<div class="step"><div class="n">4</div><div>D = 6·16 + 15 + 12 : 16 = 96 + 15 + 0,75 = <b>111,75</b>.</div></div>
<div class="step"><div class="n">5</div><div>Descrescător: 111,875 &gt; 111,75 &gt; 111,625 &gt; 110,75 ⇒ <b>B &gt; D &gt; A &gt; C</b>.</div></div>
<p class="mut small">La teză scrii <b>forma dezvoltată</b> a fiecărui număr → <b>valoarea în baza 10</b> → <b>ordinea</b>, cu semnul cerut. Calculele se punctează separat de răspuns.</p>`,
};

window.LESSON_OVERRIDES.L6 = {
  title: "Numerație 2 · Din 10 în 2/8/16, între 2, 8, 16 și calcule în binar",
  pool: {
    warm: ["dec_to_base", "base_to_base", "bin_arith"],
    gen: ["dec_to_base", "base_to_base", "bin_arith"],
    topics: ["numeratie"],
    include: "în (baza|sistemul) (2|8|16)\\b|în (sistemul )?(binar|octal|hexazecimal)|în binar|numărul binar|\\(\\?\\)\\s*(2|8|16)|calculați în binar|efectuați",
    exclude: "cod (invers|direct)|poziții binare|baz[aăe] x|\\)\\s*x\\b|unități|cel mai mare număr natural",
  },
  html: `
<p>Acum drumul invers: din baza 10 în altă bază. Partea întreagă și partea de după virgulă se lucrează <b>separat</b>. Între bazele 2, 8 și 16 nu mai treci prin 10, fiindcă baza 2 e un <b>pod</b> direct (8 = 2<sup>3</sup>, 16 = 2<sup>4</sup>).</p>

<h3>Pasul 1 · Partea întreagă: împarți repetat la bază</h3>
<p>Împarți la bază până câtul devine 0 și notezi resturile. Exemplu: 53 în baza 2.</p>
<table class="t">
<tr><th>Împărțirea</th><th>Cât</th><th>Rest</th></tr>
<tr><td>53 : 2</td><td>26</td><td>1</td></tr>
<tr><td>26 : 2</td><td>13</td><td>0</td></tr>
<tr><td>13 : 2</td><td>6</td><td>1</td></tr>
<tr><td>6 : 2</td><td>3</td><td>0</td></tr>
<tr><td>3 : 2</td><td>1</td><td>1</td></tr>
<tr><td>1 : 2</td><td>0</td><td>1 ↑</td></tr>
</table>
<div class="key"><b>Regula 1:</b> resturile se citesc <b>de jos în sus</b>: 53 = <b>(110101)<sub>2</sub></b>. Verificare: 32 + 16 + 4 + 1 = 53 ✓. La baza 16, un rest de 10…15 se scrie A…F.</div>
<details class="try"><summary>Încearcă: 169 în baza 8 și 234 în baza 16</summary>169 : 8 = 21 r 1; 21 : 8 = 2 r 5; 2 : 8 = 0 r 2 ⇒ <b>(251)<sub>8</sub></b>. · 234 : 16 = 14 r 10 (A); 14 : 16 = 0 r 14 (E) ⇒ <b>(EA)<sub>16</sub></b>.</details>

<h3>Pasul 2 · Partea de după virgulă: înmulțești repetat cu baza</h3>
<p>Înmulțești doar partea fracționară cu baza. Partea întreagă a rezultatului devine cifra următoare, iar cu restul (ce e după virgulă) continui până obții 0.</p>
<div class="step"><div class="n">1</div><div>0,625 · 2 = 1,25 → cifra <b>1</b>, continui cu 0,25</div></div>
<div class="step"><div class="n">2</div><div>0,25 · 2 = 0,5 → cifra <b>0</b>, continui cu 0,5</div></div>
<div class="step"><div class="n">3</div><div>0,5 · 2 = 1,0 → cifra <b>1</b>, stop (a rămas 0)</div></div>
<div class="key"><b>Regula 2:</b> cifrele se citesc <b>de sus în jos</b>: 0,625 = (0,101)<sub>2</sub>. Numărul întreg se scrie <b>partea întreagă , partea fracționară</b>.</div>
<details class="try"><summary>Încearcă (BAC 2025): (53,25)<sub>10</sub> în baza 2</summary>53 = 110101 (Pasul 1). 0,25 · 2 = 0,5 → 0; 0,5 · 2 = 1,0 → 1 ⇒ <b>(110101,01)<sub>2</sub></b>.</details>
<details class="try"><summary>Încearcă: (169,125)<sub>10</sub> în baza 8</summary>169 = 251 (mai sus); 0,125 · 8 = 1,0 → 1 ⇒ <b>(251,1)<sub>8</sub></b>.</details>

<h3>Pasul 3 · Între 8 și 2: o cifră octală = 3 biți</h3>
<table class="t">
<tr><th>Octal</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr>
<tr><th>Binar</th><td>000</td><td>001</td><td>010</td><td>011</td><td>100</td><td>101</td><td>110</td><td>111</td></tr>
</table>
<p><b>8 → 2:</b> înlocuiești fiecare cifră cu 3 biți. (153,7)<sub>8</sub> = 001 101 011 , 111 = <b>(1101011,111)<sub>2</sub></b>.</p>
<p><b>2 → 8:</b> faci grupe de câte 3 <b>pornind de la virgulă</b>: spre stânga pentru partea întreagă, spre dreapta pentru partea de după virgulă. Unde nu ajung cifrele, completezi cu zerouri <b>la capete</b>. (10010011,11)<sub>2</sub> = 010 010 011 , 110 = <b>(223,6)<sub>8</sub></b>.</p>
<div class="key"><b>Regula 3:</b> 8 ↔ 2: grupe de <b>3 biți</b>, de la virgulă spre exterior. Zerourile se adaugă la stânga părții întregi și la dreapta părții fracționare.</div>
<details class="try"><summary>Încearcă (BAC 2026): (10011110,111)<sub>2</sub> în baza 8</summary>010 011 110 , 111 = <b>(236,7)<sub>8</sub></b>.</details>

<h3>Pasul 4 · Între 16 și 2: o cifră hexa = 4 biți</h3>
<table class="t">
<tr><th>Hexa</th><td>8</td><td>9</td><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F</td></tr>
<tr><th>Binar</th><td>1000</td><td>1001</td><td>1010</td><td>1011</td><td>1100</td><td>1101</td><td>1110</td><td>1111</td></tr>
</table>
<p class="mut small">(0–7 sunt ca la octal, cu un 0 în față: 5 = 0101.)</p>
<p>(2B,C)<sub>16</sub> = 0010 1011 , 1100 = <b>(101011,11)<sub>2</sub></b> · (110101,101)<sub>2</sub> = 0011 0101 , 1010 = <b>(35,A)<sub>16</sub></b>.</p>
<div class="key"><b>Regula 4:</b> 16 ↔ 2: grupe de <b>4 biți</b>, tot de la virgulă. <b>8 ↔ 16</b>: treci prin baza 2 (8 → 2 → 16).</div>
<details class="try"><summary>Încearcă: (674,5)<sub>8</sub> în baza 16</summary>8 → 2: 110 111 100 , 101 = 110111100,101. 2 → 16: 0001 1011 1100 , 1010 = <b>(1BC,A)<sub>16</sub></b>.</details>

<h3>Pasul 5 · Adunare și scădere în binar</h3>
<table class="t">
<tr><th>Adunare</th><td>0 + 0 = 0</td><td>0 + 1 = 1</td><td>1 + 1 = <b>10</b> (scrii 0, ții minte 1)</td><td>1 + 1 + 1 = <b>11</b> (scrii 1, ții minte 1)</td></tr>
<tr><th>Scădere</th><td>0 − 0 = 0</td><td>1 − 0 = 1</td><td>1 − 1 = 0</td><td>0 − 1 = <b>1</b>, cu împrumut de la stânga</td></tr>
</table>
<p>Lucrezi pe coloane, de la dreapta la stânga, ca la școală. Exemplu: 101101 + 10011 = <b>1000000</b>. Verificare în baza 10: 45 + 19 = 64 = 2<sup>6</sup> ✓. Iar 101101 − 10011 = <b>11010</b> (45 − 19 = 26 ✓).</p>
<div class="key"><b>Regula 5:</b> la final <b>verifici în baza 10</b>: treci cele două numere și rezultatul în zecimal și vezi dacă socoteala se potrivește.</div>
<details class="try"><summary>Încearcă (BAC 2021): 1001101 + 110101 și 1001101 − 111001</summary>77 + 53 = 130 = <b>10000010</b> · 77 − 57 = 20 = <b>10100</b>.</details>

<h3>Pasul 6 · Problema completă (BAC 2026)</h3>
<p><i>„N = (674,5)<sub>8</sub>. Scrieți N în baza 2, 16 și 10. Care dintre a) (101101000,11)<sub>2</sub>, b) (1BC,D)<sub>16</sub>, c) (454,62)<sub>10</sub> sunt mai mari decât N?”</i></p>
<div class="step"><div class="n">1</div><div>Baza 2 (3 biți pe cifră): 110 111 100 , 101 ⇒ <b>(110111100,101)<sub>2</sub></b>.</div></div>
<div class="step"><div class="n">2</div><div>Baza 16 (grupe de 4): 0001 1011 1100 , 1010 ⇒ <b>(1BC,A)<sub>16</sub></b>.</div></div>
<div class="step"><div class="n">3</div><div>Baza 10: 6·64 + 7·8 + 4 + 5 : 8 = 384 + 56 + 4 + 0,625 = <b>444,625</b>.</div></div>
<div class="step"><div class="n">4</div><div>a) 256 + 64 + 32 + 8 + 0,5 + 0,25 = 360,75 &lt; N. b) (1BC,D) vs (1BC,A): D &gt; A ⇒ mai mare. c) 454,62 &gt; 444,625. Răspuns: <b>b și c</b>.</div></div>
<p class="mut small">La teză scrii <b>toate împărțirile/înmulțirile</b> sau grupele de biți → rezultatul cu baza în indice → la comparare, numerele în aceeași bază. Fiecare conversie primește puncte.</p>`,
};

window.LESSON_OVERRIDES.LB = {
  title: "BAC 2024–2026 · itemii 1 și 2: cum atacii un item",
  pool: {
    warm: ["code_len", "image_kb", "base_to_dec"],
    gen: ["code_len", "text_size", "image_kb", "video", "order4", "compare2", "dec_to_base", "base_to_base"],
    ids: ["bac-2026-", "bac-2025-", "bac-2024-"],
  },
  html: `
<p>Profesoara a spus că ia <b>2 exerciții din BAC</b>. Vestea bună: itemii 1–2 din ultimii ani se repetă în aproximativ <b>8 tipare</b>. Dacă recunoști tiparul, știi deja formula, pentru că ai învățat-o în lecțiile de până acum.</p>

<h3>Pasul 1 · Recunoaște tiparul după cuvintele din enunț</h3>
<table class="t">
<tr><th>Vezi în enunț…</th><th>Faci…</th><th>Lecția</th></tr>
<tr><td>„cuvinte binare de lungime minimă egală”, n butoane/semne</td><td>2<sup>m</sup> ≥ n ⇒ m</td><td>Informația 1</td></tr>
<tr><td>„câte cuvinte nu au fost utilizate”</td><td>2<sup>m</sup> − n</td><td>Informația 1</td></tr>
<tr><td>„N mesaje”, „parole de 16 simboluri”, „câte încap în 12 KB”</td><td>V = N · I; la „câte încap” iei partea întreagă</td><td>Informația 1</td></tr>
<tr><td>„ASCII extins” / „cod Gray”</td><td>ASCII extins = cod alfanumeric <b>8-pozițional</b>: 1 caracter = 8 biți = 1 B; 1 cifră zecimală în Gray = 4 biți</td><td>Informația 1</td></tr>
<tr><td>„completați schema de transmitere”</td><td>Sursă → Codificator → <b>Modulator</b> → Mediul fizic (← perturbații) → Demodulator → <b>Decodificator</b> → Destinatar</td><td>Informația 3</td></tr>
<tr><td>„imagine monocromă / color, niveluri de luminanță”</td><td>I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n (× 3 la color)</td><td>Informația 2</td></tr>
<tr><td>„film / tutorial, cadre pe secundă”</td><td>V = T · f · I (T în secunde)</td><td>Informația 2</td></tr>
<tr><td>„ordonați”, „☐ (&lt;, &gt;, =)”, „uniți numerele egale”, „mai mari decât”</td><td>totul în baza 10, apoi compari</td><td>Numerație 1</td></tr>
<tr><td>„conversiunea în sistemul binar / octal / hexazecimal”</td><td>împărțiri + înmulțiri; grupe de 3 / 4 biți</td><td>Numerație 2</td></tr>
</table>
<p class="mut small">Întrebările despre „baze care conțin cifra 7”, „cifre impare” și „(…)<sub>x</sub>” se învață mâine dimineață (Numerație 3). Dacă îți apar acum, apasă „Nu știu” și citește explicația.</p>

<h3>Pasul 2 · Cei 4 pași pentru orice item</h3>
<div class="step"><div class="n">1</div><div><b>Subliniezi datele</b> și <b>unitatea cerută</b> (biți / B / KB / Mbiți / MB / Gbiți). Verifică dacă scrie „color” și dacă durata e în minute.</div></div>
<div class="step"><div class="n">2</div><div><b>Scrii formula</b>, cu litere. Se punctează chiar dacă greșești un calcul.</div></div>
<div class="step"><div class="n">3</div><div><b>Calculele</b>, cu unitatea după fiecare rezultat. Folosește puteri ale lui 2.</div></div>
<div class="step"><div class="n">4</div><div><b>Răspunsul</b>, cu unitatea cerută.</div></div>
<div class="key">1 B = 8 biți · 1 KB = 1024 B · 1 MB = 1024 KB · 1 GB = 1024 MB · 1 Kbit = 1024 biți · 1 Mbit = 1024 Kbiți = 2<sup>20</sup> biți · 1 Gbit = 1024 Mbiți · 1 min = 60 s</div>
<details class="try"><summary>Încearcă (BAC 2026, item 1a): parole de 16 simboluri dintr-un set de 32; câte parole încap în 12 KB?</summary>I = log<sub>2</sub>32 = 5 biți/simbol; o parolă = 16 · 5 = 80 biți = 10 B; 12 KB = 12288 B; 12288 : 10 = 1228,8 ⇒ <b>1228 parole</b> (a 1229-a nu încape întreagă).</details>

<h3>Pasul 3 · Exemplul 1, rezolvat complet (BAC 2025, item 1b)</h3>
<p><i>„N clase au prezentat câte un film de 2 minute, 25 de cadre pe secundă, cadre de 512 × 512 pixeli și 256 de niveluri de luminanță. Toate filmele au 7500 MB. Determinați N.”</i></p>
<div class="step"><div class="n">1</div><div>Date: T = 2 min = <b>120 s</b>; f = 25 cadre/s; 512 × 512; n = 256; total 7500 MB. Nu scrie „color” ⇒ cadrul e <b>monocrom</b>.</div></div>
<div class="step"><div class="n">2</div><div>Formula: <b>V = T · f · I</b>, cu <b>I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n</b>.</div></div>
<div class="step"><div class="n">3</div><div>Un cadru: I = 512 · 512 · log<sub>2</sub>256 = 512 · 512 · 8 biți = 262144 B = 256 KB = <b>0,25 MB</b>.</div></div>
<div class="step"><div class="n">4</div><div>Un film: V = 120 · 25 · 0,25 MB = 3000 cadre · 0,25 MB = <b>750 MB</b>.</div></div>
<div class="step"><div class="n">5</div><div>N = 7500 : 750 = <b>10 clase</b>.</div></div>

<h3>Pasul 4 · Exemplul 2, rezolvat complet (BAC 2026, item 2b)</h3>
<p><i>„Fie (5E,F)<sub>16</sub>, (123,625)<sub>10</sub>, (153,7)<sub>8</sub>. Scrieți-le în ordine descrescătoare și convertiți toate trei în binar.”</i></p>
<div class="step"><div class="n">1</div><div>(5E,F)<sub>16</sub> → 4 biți pe cifră: 0101 1110 , 1111 = <b>(1011110,1111)<sub>2</sub></b>. În baza 10: 5·16 + 14 + 15 : 16 = <b>94,9375</b>.</div></div>
<div class="step"><div class="n">2</div><div>(123,625)<sub>10</sub>: 123 : 2 → resturile 1,1,0,1,1,1,1 citite de jos în sus = 1111011; 0,625 → 1,0,1 ⇒ <b>(1111011,101)<sub>2</sub></b>.</div></div>
<div class="step"><div class="n">3</div><div>(153,7)<sub>8</sub> → 3 biți pe cifră: 001 101 011 , 111 = <b>(1101011,111)<sub>2</sub></b>. În baza 10: 64 + 40 + 3 + 0,875 = <b>107,875</b>.</div></div>
<div class="step"><div class="n">4</div><div>Descrescător: 123,625 &gt; 107,875 &gt; 94,9375 ⇒ <b>(123,625)<sub>10</sub> &gt; (153,7)<sub>8</sub> &gt; (5E,F)<sub>16</sub></b>.</div></div>
<details class="try"><summary>Încearcă (BAC 2025): (47,25)<sub>10</sub> ☐ (101111,01)<sub>2</sub></summary>(101111,01)<sub>2</sub> = 32 + 8 + 4 + 2 + 1 + 0,25 = 47,25 ⇒ <b>=</b>.</details>
<p class="mut small">La teză: <b>formula</b> → <b>calculele</b> cu unități → <b>răspunsul</b> în unitatea cerută. La numerație: <b>toate conversiile scrise</b>, apoi semnul sau ordinea.</p>`,
};

window.LESSON_OVERRIDES.L7 = {
  title: "Numerație 3 · Bazele: cifre admise, baza minimă, cifre impare, baza x",
  pool: {
    warm: ["min_base", "valid_bases", "odd_digits"],
    gen: ["valid_bases", "odd_digits", "unknown_base", "min_base"],
    topics: ["numeratie"],
    include: "baz[aăe]|cifr|poziți|roman|ternar|scris[ea]? corect|valid|\\bpar[ăe]?\\b|paritat|divizibil|sistem de numerație|\\)\\s*x\\b|admis|\\(\\d+\\)\\s*(3|5)\\b",
    exclude: "☐|&lt;|&gt;|<|>|≤|≠|\\(\\?\\)|ordine (des|cres)|semnul|ordon|compar|convert|transform|realizați conversiunea|egal cu|valoarea egală|mai mar[ie] decât|în binar|în (baza|sistemul) (2|8|10|16)\\b|în (sistemul )?(binar|octal|hexazecimal|zecimal)|cod (invers|direct)|poziții binare|tabelul|calculați|efectuați|dezvoltarea|unități",
  },
  html: `
<p><b>Baza</b> unui sistem de numerație spune <b>câte cifre</b> are acel sistem. Aproape toate întrebările de aici se reduc la o singură regulă: în baza b există doar cifrele <b>0, 1, …, b − 1</b>.</p>

<h3>Pasul 1 · Ce cifre are o bază</h3>
<table class="t">
<tr><th>Baza</th><th>Cifrele</th><th>Cifra maximă</th></tr>
<tr><td>2 (binar)</td><td>0, 1</td><td>1</td></tr>
<tr><td>3 (ternar)</td><td>0, 1, 2</td><td>2</td></tr>
<tr><td>5</td><td>0 … 4</td><td>4</td></tr>
<tr><td>8 (octal)</td><td>0 … 7</td><td>7</td></tr>
<tr><td>10 (zecimal)</td><td>0 … 9</td><td>9</td></tr>
<tr><td>16 (hexazecimal)</td><td>0 … 9, A … F</td><td>F (= 15)</td></tr>
</table>
<div class="key"><b>Regula 1:</b> baza b are exact <b>b cifre</b>: 0 … b − 1. Cifra <b>b nu există</b> în baza b (8 nu e cifră octală). Manualul spune: „sistemul de numerație = <b>totalitatea regulilor de reprezentare a numerelor, împreună cu mulțimea cifrelor</b>”, iar <b>numărul cifrelor definește baza</b>.</div>
<details class="try"><summary>Încearcă: cifra maximă în baza 7? cea mai mare cifră binară? cea mai mică cifră hexa? câte cifre are sistemul ternar?</summary><b>6</b> · <b>1</b> · <b>0</b> · <b>3</b>.</details>

<h3>Pasul 2 · Scris corect? Baza minimă</h3>
<p>Un număr e scris corect în baza b doar dacă <b>toate</b> cifrele lui sunt mai mici decât b. Deci te uiți la <b>cea mai mare cifră</b> din număr.</p>
<p>Exemplu (BAC 2024): (420,12)<sub>x</sub>. Cifra maximă e 4 ⇒ x ≥ 5. Cele mai mici două baze: <b>5 și 6</b>. Iar (F5,2G)<sub>16</sub> e greșit: G nu e cifră hexa.</p>
<div class="key"><b>Regula 2:</b> <b>baza minimă = cifra maximă + 1</b>. Pentru „bazele care conțin cifra c”: toate bazele ≥ c + 1. Pentru „bazele care nu conțin cifra c”: toate bazele ≤ c.</div>
<details class="try"><summary>Încearcă (BAC 2024–2026): cele mai mari două baze fără cifra 7? cele mai mici două baze cu cifra 8?</summary>Fără 7: baza 7 (cifre 0…6) și baza 6 ⇒ <b>7, 6</b>. · Cu 8: <b>9, 10</b>.</details>
<details class="try"><summary>Încearcă (BAC 2021): cea mai mică bază dintre 2, 8, 10, 16 în care (381,04)<sub>x</sub> e corect?</summary>Cifra maximă e 8 ⇒ trebuie x ≥ 9 ⇒ dintre variante: <b>10</b>.</details>

<h3>Pasul 3 · Câte cifre impare are o bază</h3>
<p>Cifrele impare sunt 1, 3, 5, … mai mici decât b. Le numeri:</p>
<table class="t">
<tr><th>Baza</th><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>16</td></tr>
<tr><th>Cifre impare</th><td>1</td><td>1</td><td>2</td><td>2</td><td>3</td><td>3</td><td>4</td><td>4</td><td>5</td><td>5</td><td>8</td></tr>
</table>
<div class="key"><b>Regula 3:</b> cifre impare = <b>b : 2, fără rest</b>. „Exact k cifre impare” ⇒ bazele <b>2k și 2k + 1</b>. „Număr par de cifre” = bază pară; „număr impar de cifre” = bază impară.</div>
<details class="try"><summary>Încearcă (BAC 2026): două baze cu exact 4 cifre impare? (BAC 2023): cea mai mare bază cu doar 2 cifre impare?</summary><b>8 și 9</b> · <b>5</b> (cifrele 1 și 3; baza 6 ar avea și 5).</details>
<details class="try"><summary>Încearcă (BAC 2024): toate bazele cu număr par de cifre, fără cifra 5</summary>Fără cifra 5 ⇒ b ≤ 5; pare ⇒ <b>2 și 4</b>.</details>

<h3>Pasul 4 · Baza necunoscută x</h3>
<p>Scrii forma dezvoltată cu x în loc de bază și cauți x. <b>Întâi</b> verifici că x e mai mare decât cifra maximă.</p>
<div class="step"><div class="n">1</div><div>(124)<sub>x</sub> = 39 ⇒ 1·x² + 2·x + 4 = 39.</div></div>
<div class="step"><div class="n">2</div><div>x &gt; 4 (cifra maximă). Încerci x = 5: 25 + 10 + 4 = 39 ✓ ⇒ <b>x = 5</b>.</div></div>
<div class="key"><b>Regula 4:</b> forma dezvoltată cu x = valoarea în baza 10. Ecuație de gradul I: o rezolvi direct. Altfel <b>încerci valori</b> (sau variantele date), începând de la cifra maximă + 1.</div>
<details class="try"><summary>Încearcă (BAC 2022): (65)<sub>x</sub> = (145)<sub>8</sub></summary>(145)<sub>8</sub> = 64 + 32 + 5 = 101. 6x + 5 = 101 ⇒ 6x = 96 ⇒ <b>x = 16</b>.</details>

<h3>Pasul 5 · Număr par sau impar într-o bază</h3>
<p>Îl treci în baza 10 și te uiți la ultima cifră. Scurtătură: <b>într-o bază pară</b>, paritatea e dată de ultima cifră (ca în baza 10).</p>
<p>Exemplu (BAC 2025): (321)<sub>x</sub>, x ∈ {2, 3, 4, 5, 8}. Cifra 3 ⇒ x ≥ 4. x = 4: 48 + 8 + 1 = 57 (impar); x = 5: 75 + 10 + 1 = <b>86 (par)</b>; x = 8: 192 + 16 + 1 = 209 (impar). Răspuns: <b>5</b>.</p>
<div class="key"><b>Regula 5:</b> „par”, „impar”, „divizibil cu 3” → treci numărul în <b>baza 10</b> (forma dezvoltată) și verifici acolo.</div>
<details class="try"><summary>Încearcă (BAC 2023): în (2_3)<sub>5</sub> lipsește cifra din mijloc. Ce cifră pui ca numărul să fie divizibil cu 3?</summary>2·25 + c·5 + 3 = 53 + 5c, cu c între 0 și 4: 53, 58, <b>63</b>, 68, 73. Doar 63 se împarte la 3 ⇒ c = 2 ⇒ <b>(223)<sub>5</sub></b>.</details>
<details class="try"><summary>Încearcă (BAC 2023): paritatea lui (11011)<sub>8</sub> și (11011)<sub>3</sub></summary>Baza 8 e pară, iar ultima cifră e 1 ⇒ <b>impar</b>. · (11011)<sub>3</sub> = 81 + 27 + 0 + 3 + 1 = 112 ⇒ <b>par</b>.</details>

<h3>Pasul 6 · Pozițional sau nepozițional</h3>
<p><b>Pozițional</b>: valoarea unei cifre depinde de locul ei (în 333 fiecare 3 valorează altceva: 300, 30, 3). Așa sunt bazele 2, 3, 8, 10, 16. <b>Nepozițional</b>: semnul valorează la fel oriunde. Exemplul clasic e sistemul <b>roman</b> (în XX ambii X valorează 10).</p>
<div class="key"><b>Regula 6:</b> roman = <b>nepozițional</b>; binar, ternar, octal, zecimal, hexazecimal = <b>poziționale</b>. „Într-un sistem pozițional aceeași cifră poate avea valori diferite” = <b>adevărat</b>.</div>

<h3>Pasul 7 · Problema completă (BAC 2025)</h3>
<p><i>„(532,3)<sub>x</sub> = (15A,6)<sub>16</sub>. Bifați baza x: a) 2 b) 3 c) 8 d) 16.”</i></p>
<div class="step"><div class="n">1</div><div>Cifra maximă din (532,3)<sub>x</sub> este 5 ⇒ x ≥ 6. Rămân doar <b>8 și 16</b>.</div></div>
<div class="step"><div class="n">2</div><div>Partea dreaptă în baza 10: 1·256 + 5·16 + 10 + 6 : 16 = 256 + 80 + 10 + 0,375 = <b>346,375</b>.</div></div>
<div class="step"><div class="n">3</div><div>Încerci x = 8: 5·64 + 3·8 + 2 + 3 : 8 = 320 + 24 + 2 + 0,375 = <b>346,375</b> ✓.</div></div>
<div class="step"><div class="n">4</div><div>Răspuns: <b>x = 8</b> (varianta c).</div></div>
<p class="mut small">La teză: <b>regula</b> (cifrele bazei b: 0 … b − 1 / forma dezvoltată cu x) → <b>calculele</b> sau verificarea → <b>răspunsul</b>. Când se cer două baze, scrie-le pe amândouă.</p>`,
};
