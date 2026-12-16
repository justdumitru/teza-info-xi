// Roadmap: lecții scurte (≈5 min teorie) + exerciții pe exact acea temă (≈5–7 min).
// Ordinea urmează punctajul din simularea profesoarei: Subiectul II Pascal (33 p), Subiectul I informație + numerație (36 p).
// pool: topics = topicuri din banca de exerciții; gen = tipuri din generator; ids = prefixe de id (opțional).
window.LESSONS = [
  {
    id: "L1", when: "seara", min: 12, pts: "≈ 10 p", title: "Pascal 1 · Tipuri de date și tipul unei expresii",
    pool: { topics: ["pas_tipuri"] },
    html: `
<p><b>Tip de date</b> (manual, p. 6): o mulțime de valori și o mulțime de operații care pot fi efectuate cu valorile respective.</p>
<p><b>Date simple</b> (o singură valoare): <code>Integer</code>, <code>Real</code>, <code>Boolean</code>, <code>Char</code>.<br>
<b>Date structurate</b> (manual, p. 8): datele formate prin <b>agregarea (unirea într-un tot) a unor date simple</b>: <code>array</code> (tablou), <code>String</code> (șir de caractere), <code>record</code> (articol), <code>set</code> (mulțime), <code>Text</code> (fișier text).</p>
<table class="t">
<tr><th>Expresia</th><th>Tipul</th><th>Valoarea</th></tr>
<tr><td><code>Length('Dosar') + 3</code></td><td>Integer</td><td>8</td></tr>
<tr><td><code>Copy('Dialog', 2, 3)</code></td><td>String</td><td>'ial'</td></tr>
<tr><td><code>Pos('ca', 'educatie')</code></td><td>Integer</td><td>4</td></tr>
<tr><td><code>'Algo' + 'ritm'</code></td><td>String</td><td>'Algoritm'</td></tr>
<tr><td><code>'Real' = 'real'</code></td><td>Boolean</td><td>False (literele mari ≠ mici)</td></tr>
<tr><td><code>7 div 2</code> / <code>7 mod 2</code> / <code>7 / 2</code></td><td>Integer / Integer / <b>Real</b></td><td>3 / 1 / 3.5</td></tr>
<tr><td><code>S[2]</code> (S: String)</td><td>Char</td><td>al doilea caracter</td></tr>
<tr><td><code>Ord('A')</code> / <code>Chr(66)</code></td><td>Integer / Char</td><td>65 / 'B'</td></tr>
</table>
<p><b>Regula de aur:</b> orice comparație (<code>=, &lt;, &gt;, &lt;&gt;</code>) dă <b>Boolean</b>. <code>/</code> dă mereu <b>Real</b>. Funcțiile care numără sau caută (Length, Pos, Ord) dau <b>Integer</b>.</p>
<p><b>În secvențe de cod:</b> variabila declarată <code>F: Text</code> este fișier (structurat); <code>S: String</code> structurat; <code>i, k: Integer</code> simple.</p>`
  },
  {
    id: "L2", when: "seara", min: 15, pts: "≈ 8–10 p", title: "Pascal 2 · Șiruri de caractere (String)",
    pool: { topics: ["pas_string"] },
    html: `
<p>Caracterele sunt numerotate <b>de la 1</b>: pentru <code>S := 'Pascal'</code>, <code>S[1] = 'P'</code>, <code>S[6] = 'l'</code>, <code>Length(S) = 6</code>.</p>
<table class="t">
<tr><th>Funcție / procedură</th><th>Ce face</th><th>Exemplu</th></tr>
<tr><td><code>Length(S)</code></td><td>lungimea (Integer)</td><td><code>Length('Pascal')</code> = 6</td></tr>
<tr><td><code>Copy(S, poz, nr)</code></td><td>extrage <b>nr</b> caractere începând de la <b>poz</b></td><td><code>Copy('Pascal', 2, 3)</code> = 'asc'</td></tr>
<tr><td><code>Pos(sub, S)</code></td><td>poziția primei apariții, <b>0</b> dacă lipsește</td><td><code>Pos('ca', 'Pascal')</code> = 4</td></tr>
<tr><td><code>Delete(S, poz, nr)</code></td><td><b>modifică</b> S: șterge nr caractere de la poz</td><td>'Pascal' → <code>Delete(S,2,3)</code> → 'Pal'</td></tr>
<tr><td><code>Insert(sub, S, poz)</code></td><td><b>modifică</b> S: inserează sub la poz</td><td>'Pacal' → <code>Insert('s',S,3)</code> → 'Pascal'</td></tr>
<tr><td><code>S1 + S2</code></td><td>concatenare</td><td>'sala' + 'ta' = 'salata'</td></tr>
<tr><td><code>UpCase(c)</code></td><td>litera mare</td><td><code>UpCase('a')</code> = 'A'</td></tr>
</table>
<p><b>Parcurgerea tipică</b> (numără cifrele):</p>
<pre class="code">k := 0;
for i := 1 to Length(S) do
  if (S[i] &gt;= '0') and (S[i] &lt;= '9') then k := k + 1;</pre>
<p><b>Compararea șirurilor</b> (manual, p. 28): componentă cu componentă, de la stânga la dreapta: <code>'AC' &lt; 'BA'</code> e True; <code>'AAAAC' &lt; 'AAAAB'</code> e False. <code>String</code> fără lungime are maximum <b>255</b> caractere; <code>String[30]</code> are cel mult 30.</p>
<p class="mut small">Copy, Pos, Delete, Insert nu sunt în manual, dar sunt pe site-ul profesoarei și în simularea ei, deci le înveți.</p>
<p><b>Capcane:</b> Copy/Pos/Length sunt <b>funcții</b> (dau o valoare); Delete/Insert sunt <b>proceduri</b> (schimbă șirul). Literele mari și mici sunt diferite la comparare. Spațiul e și el un caracter.</p>`
  },
  {
    id: "L3", when: "seara", min: 20, pts: "≈ 10–14 p", title: "Pascal 3 · Fișiere text (Assign, Reset, Rewrite, Close) + programul",
    pool: { topics: ["pas_fisiere", "pas_program"] },
    html: `
<p>Un fișier text se declară <code>var F: Text;</code>. Pașii sunt mereu în aceeași ordine:</p>
<ol>
<li><code>Assign(F, 'date.txt');</code> <b>asociază</b> fișierul <b>logic</b> F (variabila din program, „fișierul PASCAL”, intern) cu fișierul <b>extern</b> de pe disc (manual, p. 63–64).</li>
<li>Deschiderea: <code>Reset(F);</code> pentru <b>citire</b> (fișierul trebuie să existe) · <code>Rewrite(F);</code> pentru <b>scriere</b> (îl creează sau îl <b>golește</b>) · <code>Append(F);</code> pentru adăugare la sfârșit (există în Turbo Pascal, dar nu e în manual).</li>
<li>Lucrul: <code>ReadLn(F, x);</code> / <code>Read(F, x);</code> citește din fișier · <code>WriteLn(F, x);</code> / <code>Write(F, x);</code> scrie în fișier · <code>Eof(F)</code> e True la sfârșitul fișierului.</li>
<li><code>Close(F);</code> <b>închide</b> fișierul (fără Close, datele scrise se pot pierde).</li>
</ol>
<p class="warn">Fără F în paranteză, ReadLn citește de la <b>tastatură</b> și WriteLn scrie pe <b>ecran</b>. Cu F, lucrează cu <b>fișierul</b>.</p>
<p><b>Șablon 1. Scriere în fișier</b> (ca în simularea profesoarei):</p>
<pre class="code">program Orase;
var F: Text; n, i: Integer; S: String;
begin
  Assign(F, 'ORASE.TXT');   { asociere }
  Rewrite(F);               { deschidere pentru scriere }
  ReadLn(n);                { citește n de la tastatură }
  WriteLn(F, n);            { scrie n pe prima linie din fișier }
  for i := 1 to n do
  begin
    ReadLn(S);              { citește o denumire }
    WriteLn(F, S);          { o scrie pe o linie în fișier }
  end;
  Close(F);                 { închidere }
end.</pre>
<p><b>Șablon 2. Citire din fișier</b> + prelucrare (sumă, maxim, numărare):</p>
<pre class="code">program Citire;
var F: Text; n, i, x, s, max, k: Integer;
begin
  Assign(F, 'date.txt');
  Reset(F);                 { deschidere pentru citire }
  ReadLn(F, n);             { prima linie: n }
  s := 0; k := 0; max := -32768;
  for i := 1 to n do
  begin
    Read(F, x);             { următorul număr }
    s := s + x;
    if x &gt; max then max := x;
    if x mod 2 = 0 then k := k + 1;
  end;
  Close(F);
  WriteLn('Suma = ', s, ' Max = ', max, ' Pare = ', k);
end.</pre>
<p><b>Definiții</b> (manual, p. 62, 78): <b>fișier</b> = secvență de componente al căror număr nu e fixat, terminată cu EOF; <b>fișier text</b> = secvență de caractere divizată în linii, fiecare terminată cu EOL, cu acces secvențial. <code>Eoln(F)</code> e True la sfârșitul liniei; <code>ReadLn(F)</code> trece la linia următoare; <code>WriteLn(F)</code> scrie EOL. Atribuirea între fișiere (<code>F := G</code>) e <b>interzisă</b>.</p>
<p><b>Citire până la sfârșitul fișierului</b> (când nu știi n): <code>while not Eof(F) do begin ReadLn(F, S); ... end;</code></p>
<p><b>Cum iei punctele la program:</b> declarații corecte (var … : Text) · Assign · Reset/Rewrite corect ales · citire/scriere cu F · prelucrarea cerută · Close. Fiecare bucată primește punctul ei. <b>Citește condiția de 2 ori</b>: ce fișier, ce se scrie pe fiecare linie.</p>`
  },
  {
    id: "L4", when: "seara", min: 12, pts: "≈ 4–8 p", title: "Pascal 4 · Tablouri unidimensionale",
    pool: { topics: ["pas_tablou"] },
    html: `
<pre class="code">var A: array[1..100] of Integer;   { indici de la 1 la 100 }
    B: array[3..7] of Real;        { indici 3,4,5,6,7: 5 elemente }</pre>
<ul>
<li>Toate elementele au <b>același tip</b> (tipul de bază). Tipul indicelui trebuie să fie <b>ordinal</b> (manual, p. 10), iar numărul de componente e fixat. Indicele poate începe de la orice valoare: <code>array[3..7]</code> are 7 − 3 + 1 = <b>5</b> elemente; <code>B[1]</code> nu există.</li>
<li>Elementul se scrie <b>numele + indicele în paranteze pătrate</b>: <code>A[i]</code>.</li>
</ul>
<pre class="code">for i := 1 to n do ReadLn(A[i]);          { citire }
s := 0;
for i := 1 to n do s := s + A[i];         { sumă }
max := A[1]; p := 1;
for i := 2 to n do
  if A[i] &gt; max then begin max := A[i]; p := i; end;   { maxim + poziția }
k := 0;
for i := 1 to n do
  if A[i] mod 2 = 0 then k := k + 1;      { numărare (pare) }</pre>
<p><b>Sortarea prin metoda bulelor</b> (manual, p. 12), crescător:</p>
<pre class="code">repeat
  ok := true;
  for i := 1 to n - 1 do
    if A[i] &gt; A[i+1] then
    begin aux := A[i]; A[i] := A[i+1]; A[i+1] := aux; ok := false; end;
until ok;</pre>
<p><b>Trasează cu creionul:</b> la „ce se afișează” scrie un tabel cu i și variabilele după fiecare pas. Așa nu greșești.</p>`
  },
  {
    id: "L5", when: "seara", min: 15, pts: "≈ 9–12 p", title: "Numerație 1 · Orice bază → baza 10, apoi ordonare / comparare",
    pool: { gen: ["base_to_dec", "order4", "compare2"], topics: ["numeratie"] },
    html: `
<p><b>Trucul pentru „cel mai mare / cel mai mic / ordonează”:</b> treci TOATE numerele în baza 10 și abia apoi le compari.</p>
<p><b>Forma dezvoltată</b>: fiecare cifră × baza la puterea poziției. Pozițiile: … 2, 1, 0 la stânga virgulei; −1, −2, −3 la dreapta.</p>
<ul>
<li>(4C,8)<sub>16</sub> = 4·16 + 12·1 + 8·16<sup>−1</sup> = 64 + 12 + 0,5 = <b>76,5</b></li>
<li>(114,6)<sub>8</sub> = 1·64 + 1·8 + 4 + 6/8 = <b>76,75</b></li>
<li>(1001100,001)<sub>2</sub> = 64 + 8 + 4 + 1/8 = <b>76,125</b></li>
<li>Ordonare crescătoare cu D = 76,25: <b>C &lt; D &lt; A &lt; B</b></li>
</ul>
<p><b>Valori de știut:</b> 2<sup>−1</sup> = 0,5 · 2<sup>−2</sup> = 0,25 · 2<sup>−3</sup> = 0,125 · 8<sup>−1</sup> = 0,125 · 8<sup>−2</sup> = 0,015625 · 16<sup>−1</sup> = 0,0625. A=10, B=11, C=12, D=13, E=14, F=15.</p>
<p><b>Scrie calculele</b> pentru fiecare număr: la teză se punctează și ele, nu doar ordinea.</p>`
  },
  {
    id: "L6", when: "seara", min: 15, pts: "≈ 6 p", title: "Numerație 2 · Din 10 în 2/8/16 și între 2, 8, 16",
    pool: { gen: ["dec_to_base", "base_to_base", "bin_arith"] },
    html: `
<p><b>Din 10 în b:</b> partea întreagă prin împărțiri la b (resturile <b>de jos în sus</b>); partea fracționară prin înmulțiri cu b (părțile întregi <b>de sus în jos</b>).</p>
<p>(53,25)<sub>10</sub> → 53 = 110101 (resturi: 1,0,1,0,1,1 citite invers); 0,25·2 = 0,5 → 0; 0,5·2 = 1,0 → 1 ⇒ <b>(110101,01)<sub>2</sub></b>.</p>
<p><b>8 ↔ 2:</b> fiecare cifră octală = 3 biți. <b>16 ↔ 2:</b> fiecare cifră hexa = 4 biți. Grupezi <b>de la virgulă</b> spre stânga și spre dreapta, completând cu zerouri.</p>
<p>(10011110,111)<sub>2</sub> = 010 011 110 , 111 = <b>(236,7)<sub>8</sub></b> · (2B,C)<sub>16</sub> = 0010 1011 , 1100 = <b>(101011,11)<sub>2</sub></b></p>
<p><b>Adunare binară:</b> 1+1 = 10 (scrii 0, transport 1). <b>Scădere:</b> 0−1 = 1 cu împrumut. Verifică în zecimal.</p>`
  },
  {
    id: "L7", when: "dimineata", min: 10, pts: "≈ 4–6 p", title: "Numerație 3 · Baze, cifre admise, baza necunoscută",
    pool: { gen: ["valid_bases", "odd_digits", "unknown_base", "min_base"] },
    html: `
<ul>
<li>Baza b are cifrele <b>0 … b−1</b>. În baza 8 cifra 8 nu există; cifra maximă e 7. Cifra 7 nu e admisă în bazele 7, 6, 5 …</li>
<li>Un număr e scris corect în baza b dacă <b>toate</b> cifrele lui sunt &lt; b ⇒ baza minimă = cifra maximă + 1. Exemplu: 280,3 e corect în bazele 10 și 16, greșit în 2 și 8.</li>
<li><b>Cifre impare</b> într-o bază b: 1, 3, 5, … &lt; b, adică ⌊b/2⌋. Baza 10 și baza 11 au câte 5 (1,3,5,7,9).</li>
<li><b>Baza necunoscută:</b> scrii forma dezvoltată cu x și încerci valori mai mari decât cifra maximă: (124)<sub>x</sub> = 39 ⇒ x² + 2x + 4 = 39 ⇒ x = 5.</li>
<li><b>Pozițional</b> (valoarea cifrei depinde de poziție): binar, octal, zecimal, hexazecimal. <b>Nepozițional</b>: roman.</li>
</ul>`
  },
  {
    id: "L8", when: "dimineata", min: 15, pts: "≈ 8–10 p", title: "Informația 1 · Biți minimi, coduri, text în KB",
    pool: { gen: ["code_len", "info_msg", "text_size"], topics: ["info_cantitate", "info_codificare"] },
    html: `
<p><b>Formulele</b> (le scrii la teză în spațiul „formula utilizată”):</p>
<ul>
<li><b>I = log<sub>2</sub>n</b>: informația unui mesaj dintr-o sursă cu n mesaje egal probabile.</li>
<li><b>n = 2<sup>m</sup></b>: cu m biți ai 2<sup>m</sup> coduri distincte (7 biți → 128).</li>
<li><b>m minim</b>: cel mai mic m cu <b>2<sup>m</sup> ≥ N</b>. 17 mesaje: 2<sup>4</sup> = 16 &lt; 17 ≤ 32 = 2<sup>5</sup> ⇒ <b>5 biți</b>.</li>
<li>Cuvinte <b>neutilizate</b> = 2<sup>m</sup> − N. Dacă rămân 30 de coduri libere din 7 biți: 128 − 30 = 98 elevi.</li>
<li><b>V = N · I</b> (manual, p. 94): informația a N mesaje = N × informația unui mesaj.</li>
<li>Lungimea cuvintelor unui cod trebuie să fie <b>mai mare sau egală</b> cu cantitatea de informație a unui mesaj (p. 96).</li>
<li><b>Text</b>: k simboluri × m biți. Câte coduri încap în V: împarți volumul (în biți) la biții unui cod, iei <b>partea întreagă</b>.</li>
</ul>
<p><b>Unități:</b> 1 B = 8 biți · 1 KB = 1024 B · 1 MB = 1024 KB · 1 GB = 1024 MB · 1 Kbit = 1024 biți · 1 Mbit = 1024 Kbiți.</p>
<p>Exemplu: 12 simboluri dintr-un alfabet de 17 → 5 biți/simbol → 60 biți/cod. 15 KB = 15·1024·8 = 122880 biți; 122880 : 60 = <b>2048</b> coduri.</p>`
  },
  {
    id: "L9", when: "dimineata", min: 15, pts: "≈ 8–11 p", title: "Informația 2 · Imagini monocrome, RGB și video",
    pool: { gen: ["image_kb", "video"], topics: ["info_imagine"] },
    html: `
<ul>
<li><b>Monocrom:</b> I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n (n = niveluri de luminanță).</li>
<li><b>RGB / color</b> (n niveluri <b>pe fiecare canal</b>): I = <b>3</b> · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n.</li>
<li><b>Video: V = T · f · I</b> (manual, p. 107): T = durata (s), f = frecvența cadrelor (cadre/s; 24 la cinema, 25 la TV), I = informația unui cadru.</li>
</ul>
<p>Exemplu (din simularea profesoarei): cadru 512 × 256, 64 niveluri: un pixel monocrom = log<sub>2</sub>64 = <b>6 biți</b>; cadru monocrom = 512·256·6 = 786432 biți = <b>0,75 Mbiți</b>; RGB = 3 · 0,75 = <b>2,25 Mbiți</b>. Video 16 s × 20 cadre/s = <b>320 cadre</b>; 320 · 2,25 = 720 Mbiți = 720 : 8 = <b>90 MB</b>.</p>
<p><b>Invers</b> (aflii nivelurile): biți pe canal = volum în biți : (3 · m<sub>x</sub> · m<sub>y</sub>); nivelurile = 2<sup>biți</sup>. Ex.: 480 KB, 512×512 RGB ⇒ 480·1024·8 : (512²·3) = 5 biți ⇒ 2<sup>5</sup> = <b>32</b> niveluri.</p>
<p><b>Truc de calcul:</b> scrie totul ca puteri ale lui 2 (512 = 2<sup>9</sup>, 1024 = 2<sup>10</sup>) și simplifică.</p>`
  },
  {
    id: "L10", when: "dimineata", min: 10, pts: "≈ 6 p", title: "Informația 3 · Noțiuni ↔ definiții (asocierea cu capcană)",
    pool: { topics: ["info_notiuni", "info_teorie", "info_transmitere"] },
    html: `
<p>La teză ai două coloane și <b>o definiție în plus</b>. Tehnica: rezolvi întâi perechile <b>sigure</b>, tai definiția folosită, la final rămâne capcana.</p>
<table class="t">
<tr><th>Noțiunea</th><th>Definiția / descrierea</th></tr>
<tr><td>Bit</td><td>cantitatea de informație din mesajul unei surse cu numai două mesaje posibile (p. 93); unitatea elementară</td></tr>
<tr><td>Octet (byte)</td><td>grup de 8 biți</td></tr>
<tr><td>Codificare</td><td>operația de transformare a mesajelor în cuvinte (p. 96)</td></tr>
<tr><td>Decodificare</td><td>reconstituirea mesajului din cod (operația inversă codificării)</td></tr>
<tr><td>Cod</td><td>regula de transformare a mesajelor în cuvinte</td></tr>
<tr><td>Semn</td><td>element al unei mulțimi finite de obiecte care se pot distinge</td></tr>
<tr><td>Alfabet</td><td>mulțime de semne <b>ordonate liniar</b> (p. 95); alfabet <b>binar</b> = format din numai două semne</td></tr>
<tr><td>Cuvânt</td><td>succesiune finită de semne ale unui alfabet; cuvintele binare m-poziționale au m semne</td></tr>
<tr><td>Cantitate de informație</td><td>I = log<sub>2</sub>n, n = numărul de mesaje posibile (p. 93); la profesoară: numărul de biți ai reprezentării</td></tr>
<tr><td>Putere de rezoluție</td><td>caracterizată de densitatea liniilor și a punctelor (puncte pe unitatea de lungime) (p. 107)</td></tr>
<tr><td>Rastru</td><td>suprafață plană, în general dreptunghiulară, pe care sunt trasate două seturi de linii paralele, perpendiculare între ele; împarte imaginea în microzone (p. 106)</td></tr>
<tr><td>Cuantizarea imaginii</td><td>transformarea imaginii într-un set de cuvinte binare; rezultatul = imagine numerică (p. 108)</td></tr>
<tr><td>Eșantionare</td><td>transformarea mesajelor continue în eșantioane = discretizare în timp (p. 104); Δt = perioada de eșantionare</td></tr>
<tr><td>Cuantificare</td><td>transformarea valorilor curente ale mesajelor continue în cuante = discretizare în valoare (p. 104); Δs = pasul</td></tr>
<tr><td>Semnal</td><td>purtător de informație dinamic; parametrul informațional poartă informația; semnal discret / continuu (p. 109–111)</td></tr>
<tr><td>Modulare / demodulare</td><td>semnale discrete → continue / continue → discrete (p. 111)</td></tr>
<tr><td>Canal de transmisie / mediul fizic</td><td>prin el merg semnalele; perturbațiile le pot altera; capacitatea de transmisie se măsoară în biți pe secundă (p. 112)</td></tr>
<tr><td>Codificator / Modulator / Demodulator / Decodificator</td><td>mesaje → cuvinte binare / semnale discrete → continue / continue → discrete / cuvinte binare → mesaje</td></tr>
<tr><td>ASCII</td><td>cod alfanumeric de 7 biți (128 simboluri); ASCII extins: 8 biți (256). Coduri <b>numerice</b>: Direct, Gray, Aiken, Exces 3 (p. 97–102)</td></tr>
<tr><td>Sistem de numerație</td><td>totalitatea regulilor de reprezentare a numerelor, împreună cu mulțimea cifrelor; numărul cifrelor definește baza (p. 114)</td></tr>
</table>
<p>Lista completă, cu toate definițiile din manual, e în <b>Formule și teorie → Definiții din manual</b>.</p>`
  },
  {
    id: "L11", when: "dimineata", min: 10, pts: "restul", title: "Recapitulare amestecată (tot ce ai învățat)",
    pool: { topics: ["pas_tipuri", "pas_string", "pas_fisiere", "pas_tablou", "numeratie", "info_cantitate", "info_codificare", "info_imagine", "info_notiuni"], gen: ["order4", "base_to_dec", "image_kb", "video", "code_len"] },
    html: `<p>Amestecul de teme te pregătește pentru teză, unde nu știi ce urmează. Dacă greșești un tip, întoarce-te la lecția lui pentru 2 minute, apoi revino.</p>`
  },
  {
    id: "L12", when: "dimineata", min: 10, pts: "posibil", title: "Opțional · Articole (record) și mulțimi (set), dacă rămâne timp",
    pool: { topics: ["pas_articol", "pas_multime"] },
    html: `
<pre class="code">type Elev = record
       Nume: String;
       Nota: Real;
     end;
var E: Elev; C: array[1..30] of Elev;
...
E.Nume := 'Ion'; C[i].Nota := 9.5;
with E do begin Nume := 'Ana'; Nota := 10; end;   { with = nu mai scrii E. }</pre>
<p><b>Articol</b> (record) = dată structurată cu componente (<b>câmpuri</b>) de tipuri diferite; câmpul se scrie <code>variabila.câmp</code>.</p>
<pre class="code">var A, B: set of 1..10;
A := [1, 3, 5]; B := [3, 4];
A + B = [1, 3, 4, 5]   { reuniune }
A * B = [3]            { intersecție }
A - B = [1, 5]         { diferență }
3 in A  → True</pre>
<p><b>Mulțime</b> (set): fără ordine și fără repetări; tipul de bază ordinal; o mulțime cu n elemente posibile are 2<sup>n</sup> valori.</p>`
  },
];

// ---- Ordinea finală (după discuție): seara informația + bazele + BAC recent, apoi Pascal; dimineața restul + simulare ----
window.LESSONS.push({
  id: "LB", when: "seara", min: 25, pts: "2 itemi siguri (profesoara ia 2 exerciții din BAC)", title: "BAC 2024–2026 · itemii 1 și 2 (cei mai apropiați de teză)",
  pool: { ids: ["bac-2026-", "bac-2025-", "bac-2024-"] },
  html: `
<p>Profesoara a spus că ia <b>2 exerciții din BAC</b>. Itemii 1–2 recenți combină exact ce ai învățat până acum: <b>coduri binare de lungime minimă</b>, <b>cantitatea de informație</b>, <b>imagini monocrome / color</b>, <b>filme (cadre/s)</b>, <b>conversii și ordonare între baze</b>, ASCII.</p>
<p><b>Cum lucrezi un item BAC:</b> 1) subliniezi datele și <b>unitatea cerută</b> (biți / KB / Mbiți / Gbiți); 2) scrii <b>formula</b>; 3) calculele cu puteri ale lui 2; 4) răspunsul cu unitatea. La „câte încap” iei <b>partea întreagă</b>.</p>
<p class="mut small">Itemii de aici sunt rezolvați și verificați de noi (ANCE nu publică baremul în fișierul tău), cu formulele din manual.</p>`
});
const ORDER = [["L8","seara"],["L9","seara"],["L5","seara"],["L6","seara"],["LB","seara"],["L1","seara"],["L2","seara"],
               ["L3","dimineata"],["L4","dimineata"],["L7","dimineata"],["L10","dimineata"],["L11","dimineata"],["L12","dimineata"]];
window.LESSONS = ORDER.map(([id, w]) => Object.assign(window.LESSONS.find(l => l.id === id), { when: w }));
