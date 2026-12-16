// Fișa de teorie. Formulele și definițiile sunt luate din banca oficială de itemi pentru teză
// (Informatica_Itemi_Teza_11_1-100) și din teza-model a ministerului, nu inventate.
window.FISA = [
  {
    id: "structura", title: "0. Cum arată teza (după simularea profesoarei: 90 min, 69 p)",
    html: `
<table class="t">
<tr><th>Subiect</th><th>Ce vine</th><th>≈ Puncte</th></tr>
<tr><td rowspan="4">I · Informația și numerația (≈36 p)</td><td>Asociere noțiune ↔ definiție (o definiție în plus, capcană)</td><td>6</td></tr>
<tr><td>Biți minimi pentru N mesaje, câte coduri cu m biți</td><td>6</td></tr>
<tr><td>Imagine monocromă / RGB (biți pe pixel, Mbiți), video (cadre, MB)</td><td>11</td></tr>
<tr><td>Numerație: pozițional/nepozițional, baze cu cifre impare, conversii în baza 10, <b>ordonare / cel mai mare–mic</b></td><td>13</td></tr>
<tr><td rowspan="3">II · Date structurate în Pascal (≈33 p)</td><td>A/F: tablouri, Length, Copy, Reset…</td><td>5</td></tr>
<tr><td>Tipul și valoarea unor expresii (Copy, Pos, Length, +, =); tipul variabilelor dintr-o secvență cu fișier; simple vs structurate</td><td>≈19</td></tr>
<tr><td>Program cu fișier text: Assign, Rewrite/Reset, ReadLn, WriteLn(F, …), Close</td><td>≈9</td></tr>
</table>
<p class="warn"><b>Citește foarte atent condiția</b> (a spus-o profesoara): ce bază, ce unitate (biți / KB / Mbiți / MB), crescător sau descrescător, ce fișier, ce se scrie pe fiecare linie. <b>Matricele NU intră.</b></p>
<p>Formulele <b>nu</b> sunt în anexă: le știi pe de rost și le <b>scrii</b> înainte de calcule. La fiecare calcul primești puncte separat pentru formulă, calcule și răspuns.</p>`
  },
  {
    id: "formule", title: "1. Formulele (de știut pe de rost)",
    html: `
<table class="t">
<tr><th>Ce calculezi</th><th>Formula (ca în barem)</th></tr>
<tr><td>Informația unui mesaj, sursă cu n mesaje egal probabile</td><td><b>I = log<sub>2</sub>n</b> (biți)</td></tr>
<tr><td>Câte mesaje se pot coda cu cuvinte binare de lungime m</td><td><b>n = 2<sup>m</sup></b></td></tr>
<tr><td>Lungimea minimă a cuvintelor binare pentru n mesaje</td><td><b>m = log<sub>2</sub>n</b>, rotunjit în sus (cel mai mic m cu 2<sup>m</sup> ≥ n)</td></tr>
<tr><td>Cuvinte binare neutilizate</td><td><b>2<sup>m</sup> − n</b></td></tr>
<tr><td>Imagine <b>monocromă</b> (m<sub>x</sub> × m<sub>y</sub> microzone, n niveluri de luminanță)</td><td><b>I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n</b></td></tr>
<tr><td>Imagine <b>color</b> (3 culori de bază)</td><td><b>I = 3 · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n</b></td></tr>
<tr><td>Numărul de cuante (mesaj continuu)</td><td><b>n = |s<sub>max</sub> − s<sub>min</sub>| / Δs + 1</b></td></tr>
<tr><td>Numărul de eșantioane</td><td><b>m = T / Δt + 1</b></td></tr>
<tr><td>Informația unui eșantion / a întregului mesaj continuu</td><td><b>I = log<sub>2</sub>n</b>; <b>V = m · I</b></td></tr>
<tr><td>Numărul cuantei în care se rotunjește eșantionul x</td><td><b>k = round((x − s<sub>min</sub>) / Δs) + 1</b></td></tr>
<tr><td>Informația a N mesaje (manual, p. 94)</td><td><b>V = N · I</b></td></tr>
<tr><td>Secvență video (manual, p. 107): T = durata, f = cadre/s, I = informația unui cadru</td><td><b>V = T · f · I</b></td></tr>
<tr><td>Text cu k caractere dintr-un alfabet cu n simboluri</td><td>fiecare caracter: log<sub>2</sub>n biți (cod de lungime minimă: m biți) → total = k · m biți</td></tr>
</table>
<p><b>Unități (în anexă):</b> 1 B = 8 biți · 1 KB = 2<sup>10</sup> B = 1024 B · 1 MB = 1024 KB · 1 GB = 1024 MB · 1 TB = 1024 GB. 1 Kbit = 1024 biți · 1 Mbit = 1024 Kbiți · 1 Gbit = 1024 Mbiți.</p>
<p><b>Cum treci din biți în KB:</b> împarți la 8 (→ B), apoi la 1024 (→ KB). Lucrează cu puteri ale lui 2: 128 · 64 · 6 = 2<sup>7</sup> · 2<sup>6</sup> · 6 biți; : 2<sup>3</sup> → 2<sup>10</sup> · 6 B; : 2<sup>10</sup> → 6 KB.</p>
<details><summary>Exemplul din teza-model (9 puncte), rezolvat ca în barem</summary>
<p>a) 100 de imagini, cuvinte binare de lungime egală. <i>Formula:</i> m = log<sub>2</sub>n (sau n = 2<sup>m</sup>). <i>Calcule:</i> 2<sup>6</sup> = 64 &lt; 100 ≤ 2<sup>7</sup> = 128 ⇒ m = 7; 128 − 100 = 28. <i>Răspuns:</i> lungimea 7, cuvinte neutilizate 28.</p>
<p>b) Imagine monocromă 128 × 64 pixeli, 64 niveluri de luminanță. <i>Formula:</i> I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n. <i>Calcule:</i> I = 128 · 64 · log<sub>2</sub>64 = 128 · 64 · 6 = 2<sup>7</sup> · 2<sup>6</sup> · 6 biți; : 8 = 2<sup>10</sup> · 6 B; : 2<sup>10</sup> = 6 KB. <i>Răspuns:</i> 6 KB.</p></details>`
  },
  {
    id: "info", title: "2. Informația: noțiuni (A/F și completări)",
    html: `
<ul>
<li><b>Mulțimea mesajelor posibile</b>: mulțimea valorilor pe care le poate lua o sursă de informație.</li>
<li>Mesajele merg de la sursă la destinatar printr-un mediu fizic, numit <b>canal de transmisie</b>. <b>Perturbațiile</b> (zgomotele) pot <b>altera</b> (deforma, modifica) mesajele. Canalul <b>poate</b> fi afectat de perturbații.</li>
<li><b>1 bit</b> = cantitatea de informație dintr-un mesaj al unei surse cu numai <b>două</b> mesaje posibile.</li>
<li><b>Semn</b>: un element al unei mulțimi finite de obiecte care se pot distinge. <b>Alfabet binar</b>: alfabet format din numai două semne. Cifrele 0–9 formează un alfabet <b>zecimal</b>, nu binar.</li>
<li>Mulțimea cuvintelor binare m-poziționale are <b>2<sup>m</sup></b> cuvinte. Un cod 3-pozițional codifică cel mult 2<sup>3</sup> = 8 mesaje.</li>
<li><b>Cod</b>: regula de transformare a mesajelor în cuvinte. <b>Decodificare</b>: operația inversă codificării.</li>
<li><b>ASCII</b>: cod <b>7-pozițional</b>, 2<sup>7</sup> = 128 de simboluri. 'A' = 65, 'a' = 97, '0' = 48, codurile literelor și cifrelor sunt consecutive. Literele mici au coduri <b>mai mari</b> decât literele mari. '9' = 48 + 9 = 57. Codul ASCII extins are 8 poziții (256 de simboluri).</li>
<li><b>Mesaj continuu</b>: variabila S ia orice valoare dintr-un interval [s<sub>min</sub>, s<sub>max</sub>].</li>
<li><b>Eșantionare</b> (discretizare în timp): transformarea mesajului continuu în eșantioane; Δt = <b>perioada de eșantionare</b>.</li>
<li><b>Cuantificare</b>: rotunjirea eșantioanelor la valori prestabilite s<sub>1</sub>, …, s<sub>n</sub>, numite <b>cuante</b>; Δs = <b>pasul (intervalul) de cuantificare</b>.</li>
<li>Imaginea se împarte în <b>microzone</b> (puncte, pixeli) cu ajutorul <b>rastrului</b>. Aceasta este o <b>discretizare în spațiu</b>, nu în timp. Imaginile pot fi digitizate cu <b>scanerul</b>.</li>
<li><b>Semnale discrete</b>: parametrul informațional ia un număr finit de valori. Tipuri: niveluri de tensiune; prezență/absență de impuls (1 = impuls, 0 = lipsa impulsului); impuls pozitiv/negativ (1 = +, 0 = −).</li>
</ul>
<p><b>Schema sistemului de transmitere</b> (o vei completa cu A, B, C, D):</p>
<p class="flow">Sursă → <b>Codificator</b> (mesaje → cuvinte binare) → <b>Modulator</b> (semnale discrete → semnale continue) → <b>Mediul fizic</b> (canal; + perturbații) → <b>Demodulator</b> (semnale continue → discrete) → <b>Decodificator</b> (cuvinte binare → mesaje) → Destinatar</p>`
  },
  {
    id: "numeratie", title: "3. Sisteme de numerație: metode",
    html: `
<ul>
<li><b>Pozițional</b>: valoarea cifrei depinde de poziția ei (binar, octal, zecimal, hexazecimal). <b>Nepozițional</b>: sistemul roman.</li>
<li>Baza b folosește cifrele 0 … b−1. Hexazecimal: 0–9, A=10, B=11, C=12, D=13, E=14, F=15. <b>Cea mai mică bază</b> în care un număr e corect = cea mai mare cifră + 1. Exemplu: 280,3 nu e corect în binar (are 2 și 8) și nici în octal (are 8); e corect în zecimal și hexazecimal.</li>
<li><b>Din 10 în b</b>: partea întreagă prin împărțiri succesive la b, resturile citite <b>de jos în sus</b>; partea fracționară prin înmulțiri succesive cu b, părțile întregi citite <b>de sus în jos</b>.</li>
<li><b>Din b în 10</b>: forma dezvoltată: (305,625)<sub>8</sub> = 3·8<sup>2</sup> + 0·8<sup>1</sup> + 5·8<sup>0</sup> + 6·8<sup>−1</sup> + 2·8<sup>−2</sup> + 5·8<sup>−3</sup>.</li>
<li><b>8 ↔ 2</b>: fiecare cifră octală = 3 biți (triadă). <b>16 ↔ 2</b>: fiecare cifră hexa = 4 biți (tetradă). <b>8 ↔ 16</b>: treci prin binar și regrupezi de la virgulă: spre stânga pentru partea întreagă, spre dreapta pentru partea fracționară, completând cu zerouri.</li>
<li><b>Exemplu din teza-model:</b> (305,625)<sub>8</sub> = (011 000 101 , 110 010 101)<sub>2</sub> = (1100 0101 , 1100 1010 1000)<sub>2</sub> = <b>(C5,CA8)<sub>16</sub></b>. În zecimal: 192 + 0 + 5 + 0,75 + 0,03125 + 0,009765625 = <b>(197,791015625)<sub>10</sub></b>.</li>
<li><b>Adunare binară</b>: 0+0=0, 0+1=1, 1+1=10 (scrii 0, transport 1), 1+1+1=11. <b>Scădere binară</b>: 0−1 = 1 cu împrumut de la rangul următor. Verifică mereu în zecimal.</li>
</ul>
<p class="warn">În textul extras din PDF-ul tezei-model, răspunsul la conversia în zecimal apare ca „197,5”. Calculul corect dă 197,791015625 (0,625<sub>8</sub> = 6/8 + 2/64 + 5/512). Partea întreagă, 197, e sigură.</p>`
  },
];
