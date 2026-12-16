// Lecții rescrise (Pascal + asocieri): idee → pași cu exemplu, regulă și „Încearcă” → exemplu rezolvat pas cu pas.
// Exercițiile fiecărei lecții sunt strict pe ce se predă în ea (doar din bancă: topics/ids + include/exclude).
window.LESSON_OVERRIDES = window.LESSON_OVERRIDES || {};

// ---------------------------------------------------------------- L1
window.LESSON_OVERRIDES.L1 = {
  title: "Pascal 1 · Tipuri de date simple și structurate, tipul unei expresii",
  pool: {
    topics: ["pas_tipuri"],
    exclude: "ord\\(|chr\\(|ASCII|componente|EOL|Reuniunea|scriere|Asociază variabila|Articol|Câmp",
  },
  html: `
<p>Orice valoare dintr-un program are un <b>tip</b>: un număr întreg, un număr cu virgulă, un text, un „adevărat/fals”. Tipul îi spune calculatorului <b>ce valori</b> poate ține o variabilă și <b>ce operații</b> poți face cu ea.</p>
<p>La teză se cere des: „scrie <b>tipul</b> expresiei” sau „ce variabile sunt de tip <b>simplu</b> / <b>structurat</b>”. Lecția te învață să răspunzi sigur la amândouă.</p>

<h3>Pasul 1 · Tipurile simple: o singură valoare</h3>
<p>Definiția din manual: <b>tipul de date</b> este <i>o mulțime de valori și o mulțime de operații care pot fi efectuate cu valorile respective</i>.</p>
<table class="t">
<tr><th>Tipul</th><th>Ce ține</th><th>Exemple de valori</th></tr>
<tr><td><code>Integer</code></td><td>numere întregi</td><td>25, −3, 0</td></tr>
<tr><td><code>Real</code></td><td>numere cu parte zecimală (cu <b>punct</b>)</td><td>3.14, 21.5, 5.0</td></tr>
<tr><td><code>Boolean</code></td><td>valori de adevăr</td><td>True, False</td></tr>
<tr><td><code>Char</code></td><td><b>un singur</b> caracter, între apostrofuri</td><td>'A', '7', ' '</td></tr>
</table>
<p>Tot simple sunt și tipurile <b>enumerare</b> (de exemplu <code>(Luni, Marti, Miercuri)</code>) și <b>subdomeniu</b> (de exemplu <code>1..10</code>).</p>
<div class="key"><b>Regula 1:</b> integer, real, boolean, char (și enumerare, subdomeniu) sunt tipuri <b>simple</b>: o variabilă de acest tip ține <b>o singură valoare</b>.</div>
<details class="try"><summary>Încearcă: ce tip are valoarea True? Dar 'x'?</summary>True → <b>Boolean</b> (simplu). 'x' → <b>Char</b> (simplu, un singur caracter).</details>

<h3>Pasul 2 · Tipurile structurate: mai multe valori unite</h3>
<p>Manualul: <b>datele structurate</b> sunt <i>datele formate prin agregarea (unirea într-un tot) a unor date simple</i>. Adică o singură variabilă care ține <b>mai multe valori</b> deodată.</p>
<table class="t">
<tr><th>Tipul structurat</th><th>Cum îl recunoști</th><th>Exemplu</th></tr>
<tr><td><code>String</code> (șir de caractere)</td><td>un cuvânt sau o propoziție, mai multe caractere</td><td>'Chișinău'</td></tr>
<tr><td><code>array</code> (tablou)</td><td>mai multe valori de același tip, pe un rând</td><td>21.5 19.0 23.8 (tablou de real)</td></tr>
<tr><td><code>record</code> (articol)</td><td>câmpuri cu nume, de tipuri diferite</td><td>nume + vârstă</td></tr>
<tr><td><code>set</code> (mulțime)</td><td>elemente distincte, fără ordine</td><td>[1, 3, 5]</td></tr>
<tr><td><code>Text</code> / <code>file</code> (fișier)</td><td>variabila folosită în <code>Assign(F, …)</code>, <code>Reset(F)</code>, <code>Rewrite(F)</code></td><td>F : Text</td></tr>
</table>
<div class="key"><b>Regula 2:</b> <b>String, tablou (array), articol (record), mulțime (set), fișier (Text)</b> sunt <b>structurate</b>. Atenție: <code>Char</code> e simplu (un caracter), dar <code>String</code> e structurat (mai multe caractere).</div>
<details class="try"><summary>Încearcă: în memorie e valoarea Chișinău. Simplu sau structurat? Ce tip?</summary><b>Structurat</b>, <b>șir de caractere (String)</b>: sunt mai multe caractere.</details>
<details class="try"><summary>Încearcă: valorile 21.5 19.0 23.8 18.2, pe un rând. Ce tip?</summary><b>Structurat</b>: <b>tablou unidimensional cu elemente de tip real</b> (au punct zecimal).</details>

<h3>Pasul 3 · Tipul unei expresii: ce iese din calcul</h3>
<p>Nu te uita la numerele din expresie, ci la <b>operația</b> făcută. Rezultatul ei are mereu același tip:</p>
<table class="t">
<tr><th>Operația</th><th>Rezultatul</th><th>Exemplu → valoare</th></tr>
<tr><td>întregi cu <code>+ − * div mod</code></td><td><b>Integer</b></td><td><code>17 div 5</code> → 3; <code>17 mod 5</code> → 2</td></tr>
<tr><td>împărțirea <code>/</code></td><td><b>Real</b> (mereu!)</td><td><code>17 / 5</code> → 3.4; <code>10 / 2</code> → 5.0</td></tr>
<tr><td>un Real în calcul</td><td><b>Real</b></td><td><code>3 + 2.5</code> → 5.5</td></tr>
<tr><td>comparații <code>= &lt;&gt; &lt; &gt; &lt;= &gt;=</code>, și <code>and or not</code></td><td><b>Boolean</b></td><td><code>5 &gt; 3</code> → True; <code>'Real' = 'real'</code> → False</td></tr>
<tr><td>șir <code>+</code> șir (alipire)</td><td><b>String</b></td><td><code>'Algo' + 'ritm'</code> → 'Algoritm'</td></tr>
<tr><td><code>Length(s)</code>: câte caractere are s</td><td><b>Integer</b></td><td><code>Length('Dosar') + 3</code> → 5 + 3 = 8</td></tr>
<tr><td><code>Pos(sub, s)</code>: <b>poziția</b> unde apare sub</td><td><b>Integer</b></td><td>(valoarea o calculezi în lecția 2)</td></tr>
<tr><td><code>Copy(s, p, n)</code>: o <b>bucată</b> din s</td><td><b>String</b></td><td>(valoarea o calculezi în lecția 2)</td></tr>
</table>
<div class="key"><b>Regula 3:</b> comparație → <b>Boolean</b> · <code>/</code> → <b>Real</b> · numără sau caută (Length, Pos, div, mod) → <b>Integer</b> · lipește sau decupează text (<code>+</code> pe șiruri, Copy) → <b>String</b>.</div>
<p>De ce <code>'Real' = 'real'</code> dă False? Pentru calculator, <b>R mare și r mic sunt caractere diferite</b>. Iar întrebarea „sunt egale?” are mereu ca răspuns da/nu, adică Boolean.</p>
<details class="try"><summary>Încearcă: tipul lui 'ABC' = 'abc'?</summary><b>Boolean</b> (e o comparație). Valoarea: False.</details>
<details class="try"><summary>Încearcă: tipul lui Copy('Dialog', 2, 3)? Dar al lui Pos('ca', 'educatie')?</summary>Copy decupează text → <b>String</b>. Pos dă o poziție (un număr) → <b>Integer</b>.</details>
<details class="try"><summary>Capcană: tipul lui 8 / 4?</summary><b>Real</b> (valoarea 2.0), chiar dacă împărțirea „iese exact”. Cu <code>div</code> ar fi Integer.</details>

<h3>Pasul 4 · Tipul variabilelor dintr-o secvență: fii detectiv</h3>
<p>La teză primești o bucată de cod fără declarații și te întreabă ce tip are fiecare variabilă. Te uiți <b>cum e folosită</b>:</p>
<pre class="code">Assign(G, 'cuvinte.txt'); Reset(G);
ReadLn(G, T);
n := 0;
for j := 1 to Length(T) do
  if T[j] = 'o' then n := n + 1;
WriteLn('Litere o: ', n);
Close(G);</pre>
<div class="step"><div class="n">1</div><div><b>G</b> apare în <code>Assign</code>, <code>Reset</code>, <code>Close</code> → e un fișier text: <b>Text</b>, <b>structurat</b>.</div></div>
<div class="step"><div class="n">2</div><div><b>T</b> apare în <code>Length(T)</code> și are caractere <code>T[j]</code> → <b>String</b>, <b>structurat</b>.</div></div>
<div class="step"><div class="n">3</div><div><b>j</b> e contorul lui <code>for</code> (merge 1, 2, 3, …), iar <b>n</b> numără (<code>n := n + 1</code>) → amândouă <b>Integer</b>, <b>simple</b>.</div></div>
<div class="step"><div class="n">4</div><div>Bonus: <code>T[j]</code> e <b>un singur caracter</b> → tipul <b>Char</b>.</div></div>
<div class="key"><b>Regula 4:</b> în Assign/Reset/Rewrite/Close → <b>Text</b> · are Length sau [i] → <b>String</b> (sau tablou) · contor de for sau numărare → <b>Integer</b> · rezultat cu <code>/</code> → <b>Real</b> · ține True/False → <b>Boolean</b>.</div>

<h3>Pasul 5 · Exemplu complet (exact ca la teză)</h3>
<p><i>„Scrieți tipul și valoarea fiecărei expresii.”</i> Pentru fiecare: întâi te uiți la <b>operație</b>, apoi calculezi.</p>
<div class="step"><div class="n">1</div><div><code>Length('Informatica') - 1</code>: Length numără → <b>Integer</b>. 'Informatica' are 11 caractere, 11 − 1 = <b>10</b>.</div></div>
<div class="step"><div class="n">2</div><div><code>'Pascal' = 'pascal'</code>: comparație → <b>Boolean</b>. P ≠ p, deci <b>False</b>.</div></div>
<div class="step"><div class="n">3</div><div><code>9 / 3</code>: împărțire cu / → <b>Real</b>, valoarea <b>3.0</b>.</div></div>
<div class="step"><div class="n">4</div><div><code>9 div 2</code>: împărțire întreagă → <b>Integer</b>, valoarea <b>4</b> (restul 1 se pierde).</div></div>
<div class="step"><div class="n">5</div><div><code>'Te' + 'za'</code>: alipire de șiruri → <b>String</b>, valoarea <b>'Teza'</b>.</div></div>
<p class="mut small">La teză scrie răspunsul în forma cerută (de obicei: Integer / String / Boolean / Real / Text). Punctul se dă pe fiecare expresie, separat.</p>`,
};

// ---------------------------------------------------------------- L2
window.LESSON_OVERRIDES.L2 = {
  title: "Pascal 2 · Șiruri de caractere: Length, Copy, Pos, Delete, Insert",
  pool: {
    topics: ["pas_string"],
    exclude: "Assign|\\(F,|fișier",
  },
  html: `
<p>Un <b>șir de caractere</b> (String) e un text păstrat ca un rând de căsuțe, câte un caracter în fiecare. Căsuțele sunt numerotate <b>de la 1</b>. Toate funcțiile de mai jos lucrează cu numerele acestor căsuțe.</p>

<h3>Pasul 1 · Declarare și caracterele s[i]</h3>
<pre class="code">var s : string;
...
s := 'Poarta';</pre>
<table class="t">
<tr><th>Poziția</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr>
<tr><th>s[i]</th><td>P</td><td>o</td><td>a</td><td>r</td><td>t</td><td>a</td></tr>
</table>
<p><code>s[1]</code> = 'P' (primul), <code>s[3]</code> = 'a', ultimul e <code>s[Length(s)]</code> = <code>s[6]</code> = 'a'. Poți și schimba un caracter: <code>s[1] := 'p';</code> → s devine 'poarta'.</p>
<p>Lungimea maximă: <code>string</code> simplu ține cel mult <b>255</b> de caractere. <code>string[20]</code> ține cel mult 20. Lungimea unui String se poate <b>schimba</b> în timpul programului (e de <b>lungime variabilă</b>).</p>
<p>Există și <code>packed array [1..n] of char</code>: un șir de <b>lungime constantă</b>, care are mereu <b>exact n</b> caractere (dacă pui mai puține, trebuie completat cu spații).</p>
<div class="key"><b>Regula 1:</b> numerotarea începe de la <b>1</b>. Primul caracter: <code>s[1]</code>; ultimul: <code>s[Length(s)]</code>. <code>string</code> = lungime variabilă, max <b>255</b>; <code>string[n]</code> = max n; <code>packed array [1..n] of char</code> = exact n (lungime constantă).</div>
<details class="try"><summary>Încearcă: s := 'tabara'. Ce afișează writeln(s[1], s[3], s[Length(s)])?</summary>s[1] = 't', s[3] = 'b', s[6] = 'a' → <b>tba</b>.</details>

<h3>Pasul 2 · Length și lipirea cu +</h3>
<p><code>Length(s)</code> dă <b>câte caractere</b> are s (Integer). <b>Spațiile și semnele se numără și ele!</b></p>
<pre class="code">Length('cartela')    { 7 }
Length('ora 12:30')  { 9: o,r,a, spațiu, 1,2, :, 3,0 }
'lu' + 'na'          { 'luna' }
'mar' + ' ' + 'copt' { 'mar copt' }</pre>
<div class="key"><b>Regula 2:</b> <code>Length</code> numără tot (și spațiile). <code>+</code> între șiruri le <b>lipește</b> exact cum sunt, fără spațiu adăugat.</div>
<details class="try"><summary>Încearcă: s := 'sala'; s := s + 'ta'; ce se afișează?</summary><b>salata</b>.</details>

<h3>Pasul 3 · Copy(s, p, n): decupează o bucată</h3>
<p><code>Copy(s, p, n)</code> = <b>n caractere</b> luate din s, <b>începând cu poziția p</b>. Rezultatul e String.</p>
<table class="t">
<tr><th>Poziția</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
<tr><th>'Programare'</th><td>P</td><td><b>r</b></td><td><b>o</b></td><td><b>g</b></td><td>r</td><td>a</td><td>m</td><td>a</td><td>r</td><td>e</td></tr>
</table>
<p><code>Copy('Programare', 2, 3)</code>: pornești de la poziția 2 și iei 3 caractere: r, o, g → <b>'rog'</b>.</p>
<div class="key"><b>Regula 3:</b> al doilea număr = <b>de unde</b> începi; al treilea = <b>câte</b> caractere iei (nu „până unde”!). Copy nu schimbă s.</div>
<details class="try"><summary>Încearcă: Copy('Dialog', 2, 3)?</summary>D-<b>ial</b>-og → <b>'ial'</b>.</details>
<details class="try"><summary>Încearcă: Copy('Moldova', 4, 2)?</summary>Mol-<b>do</b>-va → <b>'do'</b>.</details>

<h3>Pasul 4 · Pos(sub, s): unde apare?</h3>
<p><code>Pos(sub, s)</code> caută bucata <b>sub</b> în <b>s</b> și dă <b>poziția primului ei caracter</b>, la <b>prima apariție</b>. Dacă nu o găsește, dă <b>0</b>. Rezultatul e Integer.</p>
<pre class="code">Pos('ra', 'programare')  { 5: p1 r2 o3 g4 <b>r5 a6</b> }
Pos('a', 'banana')       { 2: prima apariție }
Pos('x', 'banana')       { 0: nu există }
Pos('Ana', 'ana')        { 0: A mare ≠ a mic }</pre>
<div class="key"><b>Regula 4:</b> atenție la ordinea parametrilor: <b>întâi ce cauți, apoi unde cauți</b>. Rezultat = poziția primei apariții, sau <b>0</b> dacă lipsește.</div>
<details class="try"><summary>Încearcă: Pos('ca', 'educatie')?</summary>e1 d2 u3 <b>c4 a5</b> → <b>4</b>.</details>

<h3>Pasul 5 · Delete și Insert: schimbă șirul</h3>
<p>Acestea sunt <b>proceduri</b>: nu dau o valoare, ci <b>modifică variabila</b>. Se scriu singure, ca instrucțiune (nu <code>x := Delete(…)</code>).</p>
<pre class="code">s := 'Moldova';
Delete(s, 5, 3);       { șterge 3 caractere de la poziția 5 → s = 'Mold' }
Insert('ova', s, 5);   { pune 'ova' la poziția 5 → s = 'Moldova' }
t := 'casa';
Insert('r', t, 3);     { 'ca' + 'r' + 'sa' → t = 'carsa' }</pre>
<div class="key"><b>Regula 5:</b> <code>Delete(s, p, n)</code> șterge n caractere de la poziția p. <code>Insert(ce, s, p)</code> pune textul astfel încât el să înceapă la poziția p. Amândouă schimbă <b>s</b>.</div>

<h3>Pasul 6 · Compararea șirurilor</h3>
<p>Șirurile se compară <b>caracter cu caracter, de la stânga la dreapta</b>. La prima pereche diferită se decide: câștigă caracterul cu codul mai mare. Ordinea codurilor:</p>
<div class="key">spațiu &lt; cifrele '0'…'9' &lt; literele MARI 'A'…'Z' &lt; literele mici 'a'…'z'</div>
<div class="step"><div class="n">1</div><div><code>'masa' &lt; 'mare'</code>: m = m, a = a, apoi <b>s</b> vs <b>r</b>: s vine după r, deci 'masa' e mai mare → <b>False</b>.</div></div>
<div class="step"><div class="n">2</div><div><code>'ZAHAR' &gt; 'zahar'</code>: 'Z' (mare) &lt; 'z' (mic) → <b>False</b>.</div></div>
<div class="step"><div class="n">3</div><div><code>'rar' = 'rar '</code>: al doilea are un spațiu în plus → <b>False</b>. Iar <code>'mar' &lt; 'mare'</code> e <b>True</b>: dacă un șir e începutul celuilalt, cel mai scurt e mai mic.</div></div>
<details class="try"><summary>Încearcă: 'AC' &lt; 'BA'? Și '9' &lt; 'A'?</summary>'A' &lt; 'B' din prima pereche → <b>True</b> (restul nu mai contează). '9' e cifră, cifrele sunt înaintea literelor → <b>True</b>.</details>

<h3>Pasul 7 · Parcurgerea: treci prin fiecare caracter</h3>
<pre class="code">k := 0;
for i := 1 to Length(s) do
  if s[i] = 'a' then k := k + 1;          { numără literele a }

if (s[i] &gt;= '0') and (s[i] &lt;= '9') then … { s[i] este cifră }</pre>
<div class="key"><b>Regula 7:</b> bucla merge <b>de la 1 la Length(s)</b>. Contorul pornește de la 0 și crește cu 1 la fiecare caracter potrivit.</div>

<h3>Pasul 8 · Exemplu complet, urmărit pas cu pas</h3>
<pre class="code">s := 'Sala 2B';
k := 0; c := 0;
for i := 1 to Length(s) do
begin
  if s[i] = 'a' then k := k + 1;
  if (s[i] &gt;= '0') and (s[i] &lt;= '9') then c := c + 1;
end;
WriteLn(k, ' ', c);</pre>
<p>Length('Sala 2B') = 7 (cu spațiul). Tabelul variabilelor:</p>
<table class="t">
<tr><th>i</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr>
<tr><th>s[i]</th><td>S</td><td>a</td><td>l</td><td>a</td><td>␣</td><td>2</td><td>B</td></tr>
<tr><th>k</th><td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td>2</td><td>2</td></tr>
<tr><th>c</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
</table>
<div class="step"><div class="n">1</div><div>'S' mare nu e egal cu 'a' mic → k rămâne 0 la i = 1.</div></div>
<div class="step"><div class="n">2</div><div>La i = 2 și i = 4 găsim 'a' → k ajunge la <b>2</b>.</div></div>
<div class="step"><div class="n">3</div><div>Singura cifră e '2' (i = 6) → c = <b>1</b>.</div></div>
<div class="step"><div class="n">4</div><div>Se afișează <b>2 1</b>. Bonus: <code>Copy(s, 1, 4)</code> = 'Sala', <code>Pos('2', s)</code> = 6.</div></div>`,
};

// ---------------------------------------------------------------- L3
window.LESSON_OVERRIDES.L3 = {
  title: "Pascal 3 · Fișiere text: Assign, Reset, Rewrite, Close și cele două programe",
  pool: {
    topics: ["pas_fisiere", "pas_program"],
    ids: ["site-exam-47", "site-pas-08"],
    exclude: "itemul|\\bln\\(|\\blog\\b|log2|log<|Kbit|smin|cuant|e[șş]antion",
  },
  html: `
<p>Un <b>fișier text</b> e un fișier pe disc (de exemplu <code>date.txt</code>) cu rânduri de text. Programul scrie și citește din el <b>exact ca de la tastatură și pe ecran</b>, doar că pune numele fișierului în față: <code>WriteLn(F, …)</code> în loc de <code>WriteLn(…)</code>.</p>

<h3>Pasul 1 · Două nume: fișierul logic și fișierul extern</h3>
<p>Fișierul de pe disc (<code>'date.txt'</code>) se numește <b>fișier extern</b>. În program lucrezi cu o <b>variabilă de tip fișier</b>, numită <b>fișier logic</b> (sau fișier PASCAL). Le legi cu <code>Assign</code>:</p>
<pre class="code">var F : text;               { F = fișierul logic }
...
Assign(F, 'date.txt');      { leg F de fișierul extern date.txt }</pre>
<div class="key"><b>Regula 1:</b> un fișier text se declară <code>var F : text;</code>. <code>Assign(F, 'nume.txt')</code> <b>asociază</b> fișierul logic F cu fișierul extern. Fără Assign nu poți deschide fișierul.</div>
<details class="try"><summary>Încearcă: ce tip alegi pentru variabila F asociată unui fișier text?</summary><b>Text</b> (nu String, nu Integer).</details>

<h3>Pasul 2 · Deschidere și închidere</h3>
<table class="t">
<tr><th>Apelul</th><th>Ce face (cuvintele manualului)</th></tr>
<tr><td><code>Reset(F)</code></td><td>pregătește un fișier <b>existent</b> pentru <b>citire</b></td></tr>
<tr><td><code>Rewrite(F)</code></td><td><b>creează un fișier vid</b> și îl pregătește pentru <b>scriere</b> (dacă exista, conținutul vechi se șterge)</td></tr>
<tr><td><code>Append(F)</code></td><td>deschide pentru scriere <b>la sfârșit</b>, păstrând ce era (Turbo/Free Pascal; nu e în manual)</td></tr>
<tr><td><code>Close(F)</code></td><td><b>închide</b> fișierul; la închidere se înscrie marcajul de sfârșit <b>EOF</b></td></tr>
</table>
<div class="key"><b>Regula 2:</b> ordinea e mereu <b>Assign → Reset/Rewrite → citiri/scrieri → Close</b>. După <code>Reset</code> doar <b>citești</b>; după <code>Rewrite</code> doar <b>scrii</b>.</div>
<details class="try"><summary>Încearcă: e corectă secvența assign(f,'b.txt'); reset(f); write(f, 5); ?</summary><b>Nu</b> (F): fișierul e deschis cu reset, deci pentru <b>citire</b>; nu poți scrie în el.</details>
<details class="try"><summary>Încearcă: e corectă secvența var f : text; rewrite(f); ?</summary><b>Nu</b> (F): lipsește <code>assign</code>, f nu e legat de niciun fișier de pe disc.</details>

<h3>Pasul 3 · Scriere și citire cu F</h3>
<pre class="code">WriteLn(F, x);      { scrie x în fișier, apoi trece la rând nou }
Write(F, a, ' ', b);{ scrie pe același rând }
ReadLn(F, a, b);    { citește a și b din rândul curent, apoi trece la rândul următor }
Read(F, c);         { citește (de exemplu un caracter) și rămâne pe rând }
ReadLn(F);          { doar trece la linia următoare }</pre>
<p>Rândurile din fișier se termină cu un marcaj invizibil, <b>EOL</b> (sfârșit de linie). <code>WriteLn(F)</code> înscrie EOL. De aceea <code>WriteLn(F, a, b)</code> este același lucru cu <code>Write(F, a, b); WriteLn(F)</code>. La fel, <code>ReadLn(F, a, b)</code> = <code>Read(F, a, b); ReadLn(F)</code>.</p>
<div class="key"><b>Regula 3:</b> cu <b>F</b> în paranteză lucrezi cu fișierul; fără F, cu tastatura/ecranul. <code>…Ln</code> = „și trec la linia următoare”.</div>
<details class="try"><summary>Încearcă: scrie instrucțiunea care scrie valoarea lui x în fișierul f și trece la linia următoare.</summary><code>writeln(f, x);</code></details>

<h3>Pasul 4 · Eof și Eoln: când m-am oprit?</h3>
<p>Nu știi dinainte câte rânduri are fișierul. Te ajută două funcții Boolean:</p>
<ul>
<li><code>Eof(F)</code> (end of file) devine <b>True după citirea ultimei componente</b> din fișier.</li>
<li><code>Eoln(F)</code> (end of line) devine <b>True după citirea ultimului caracter din linie</b>.</li>
</ul>
<pre class="code">while not Eof(F) do        { cât timp mai e ceva în fișier }
begin
  ReadLn(F, s);            { citesc un rând întreg }
  ...
end;

while not Eof(F) do        { citire caracter cu caracter }
begin
  while not Eoln(F) do
  begin
    Read(F, c); nc := nc + 1;   { numără caracterele din rând }
  end;
  ReadLn(F); nl := nl + 1;      { trec pe rândul următor, număr rândurile }
end;</pre>
<div class="key"><b>Regula 4:</b> <b>Eof</b> = sfârșitul <b>fișierului</b>; <b>Eoln</b> = sfârșitul <b>liniei</b>. Bucla tipică: <code>while not Eof(F) do</code>.</div>
<details class="try"><summary>Încearcă: fișierul are liniile „pom 2 a” și „rana 17 b”. Câte caractere numără nc în bucla a doua? Câte linii nl?</summary>„pom 2 a” are 7 caractere (cu spațiile), „rana 17 b” are 9 → nc = <b>16</b>; nl = <b>2</b>. EOL nu se numără: Eoln oprește bucla înainte.</details>

<h3>Pasul 5 · Teoria care se cere la A/F</h3>
<ul>
<li><b>Fișier text</b>: o secvență de caractere împărțită în <b>linii</b> de lungime variabilă, fiecare terminată cu <b>EOL</b>. Accesul e <b>secvențial</b>: ca să ajungi la rândul 3, treci prin 1 și 2.</li>
<li><b>Fișier</b> (în PASCAL): o secvență de componente al căror număr <b>nu e fixat</b>; sfârșitul e indicat de <b>EOF</b>. <b>Fișier vid</b>: nu conține nicio componentă.</li>
<li>După operații: fișier de <b>intrare</b> (doar citire), de <b>ieșire</b> (doar scriere), de <b>actualizare</b> (și citire, și scriere).</li>
<li>După acces: <b>secvențial</b> (componenta i după ce ai trecut de i − 1) sau <b>direct</b> (sari direct la componenta i).</li>
<li>Tipurile <code>text</code> și <code>file of char</code> <b>nu sunt identice</b> (file of char nu are EOL).</li>
<li>Atribuirile de fișiere (<code>A := B</code>) sunt <b>interzise</b>.</li>
<li>Prelucrare la nivel de <b>caractere</b> (citești în variabile char), de <b>lexeme</b> (numere și cuvinte despărțite prin spații) sau de <b>linii</b> (citești rânduri întregi în string).</li>
</ul>

<h3>Pasul 6 · Cele două programe-șablon</h3>
<p><b>Șablonul 1: scriere în fișier</b> (de la tastatură în fișier). Exemplu: se citesc n nume și se salvează în ELEVI.TXT, n pe primul rând, apoi câte un nume pe rând.</p>
<pre class="code">program Elevi;
var F : text;
    n, i : integer;
    nume : string;
begin
  Assign(F, 'ELEVI.TXT');   { 1. leg F de fișier }
  Rewrite(F);               { 2. deschid pentru scriere }
  ReadLn(n);                { citesc n de la tastatură }
  WriteLn(F, n);            { n pe primul rând din fișier }
  for i := 1 to n do
  begin
    ReadLn(nume);           { de la tastatură (fără F) }
    WriteLn(F, nume);       { în fișier (cu F), câte unul pe rând }
  end;
  Close(F);                 { 3. închid }
end.</pre>
<p><b>Șablonul 2: citire din fișier</b> (din fișier pe ecran). Exemplu: suma numerelor din NUMERE.TXT, câte unul pe rând.</p>
<pre class="code">program Suma;
var F : text;
    x, s : integer;
begin
  Assign(F, 'NUMERE.TXT');
  Reset(F);                 { deschid pentru citire }
  s := 0;
  while not Eof(F) do
  begin
    ReadLn(F, x);
    s := s + x;
  end;
  Close(F);
  WriteLn('Suma = ', s);    { pe ecran }
end.</pre>
<div class="key"><b>Regula 6:</b> scriere → <b>Rewrite</b> + <b>WriteLn(F, …)</b>; citire → <b>Reset</b> + <b>ReadLn(F, …)</b> în <code>while not Eof(F)</code>. Ambele încep cu <b>Assign</b> și se termină cu <b>Close</b>.</div>

<h3>Pasul 7 · Exemplu complet, urmărit pas cu pas</h3>
<p>Fișierul <code>in.txt</code> conține 3 rânduri: <code>4 6</code> · <code>10 3</code> · <code>7 7</code>. Ce va conține <code>out.txt</code>?</p>
<pre class="code">var f, g : text; a, b : integer;
begin
  Assign(f, 'in.txt');  Reset(f);
  Assign(g, 'out.txt'); Rewrite(g);
  while not Eof(f) do
  begin
    ReadLn(f, a, b);
    WriteLn(g, a + b, ' ', a * b);
  end;
  Close(f); Close(g);
end.</pre>
<table class="t">
<tr><th>Pas</th><th>Rând citit</th><th>a</th><th>b</th><th>Scris în out.txt</th><th>Eof(f) după</th></tr>
<tr><td>1</td><td>4 6</td><td>4</td><td>6</td><td>10 24</td><td>False</td></tr>
<tr><td>2</td><td>10 3</td><td>10</td><td>3</td><td>13 30</td><td>False</td></tr>
<tr><td>3</td><td>7 7</td><td>7</td><td>7</td><td>14 49</td><td><b>True</b> → bucla se oprește</td></tr>
</table>
<div class="step"><div class="n">1</div><div>f e deschis cu <b>Reset</b> (citire), g cu <b>Rewrite</b> (scriere, pornește gol).</div></div>
<div class="step"><div class="n">2</div><div>Fiecare <code>ReadLn(f, a, b)</code> ia un rând; fiecare <code>WriteLn(g, …)</code> scrie <b>un rând</b> nou.</div></div>
<div class="step"><div class="n">3</div><div>Rezultat: out.txt are <b>3 linii</b>: <code>10 24</code>, <code>13 30</code>, <code>14 49</code>.</div></div>`,
};

// ---------------------------------------------------------------- L4
window.LESSON_OVERRIDES.L4 = {
  title: "Pascal 4 · Tablouri unidimensionale: indici, parcurgere, sortare",
  pool: {
    topics: ["pas_tablou"],
  },
  html: `
<p>Un <b>tablou</b> (array) e un rând de căsuțe <b>de același tip</b>, cu un singur nume. Fiecare căsuță are un număr de ordine, numit <b>indice</b>. Ca la șiruri, dar căsuțele pot ține numere, caractere, orice tip.</p>

<h3>Pasul 1 · Declararea și numărul de componente</h3>
<pre class="code">var a : array [1..5] of integer;     { 5 căsuțe: a[1] … a[5] }
    t : array [-3..3] of real;       { indici −3, −2, −1, 0, 1, 2, 3 }
    c : array ['a'..'e'] of boolean; { indici 'a', 'b', 'c', 'd', 'e' }</pre>
<p>În <code>array [T1] of T2</code>: <b>T2</b> e <b>tipul de bază</b> (tipul tuturor componentelor), iar <b>T1</b> e tipul indicelui și trebuie să fie <b>ordinal</b>: integer (sau un interval ca 1..5), char, boolean, enumerare. <b>Real nu poate fi indice.</b> Numărul de componente e <b>fixat</b> la declarare.</p>
<div class="key"><b>Regula 1:</b> număr de componente = <b>sus − jos + 1</b>. Toate componentele au <b>același tip</b> (tipul de bază). Indicele: tip <b>ordinal</b>, niciodată real. Indicii pot începe de la orice valoare (de ex. 3).</div>
<details class="try"><summary>Încearcă: câte componente are array [0..9] of integer? Dar array [-3..3]?</summary>9 − 0 + 1 = <b>10</b> (nu 9!). 3 − (−3) + 1 = <b>7</b>.</details>
<details class="try"><summary>Capcană: A : array [2..6] of integer. Este A[1] valid?</summary><b>Nu</b>: indicii sunt doar 2, 3, 4, 5, 6.</details>

<h3>Pasul 2 · Lucrul cu o componentă: a[i]</h3>
<p>O componentă se scrie: <b>numele variabilei + indicele în paranteze pătrate</b>. Se folosește ca o variabilă obișnuită.</p>
<pre class="code">a[1] := 4; a[2] := 7; a[3] := 1; a[4] := 9; a[5] := 2;
WriteLn(a[2] + a[4]);   { 7 + 9 = 16 }
a[5] := a[5] * 2;       { a[5] devine 4 }
ReadLn(a[3]);           { citește componenta a treia }
for i := 1 to 5 do a[i] := 2 * i;   { a = 2 4 6 8 10 }</pre>
<p>Dacă <code>a</code> și <code>b</code> sunt tablouri <b>de același tip</b>, <code>a := b</code> copiază toate componentele.</p>
<div class="key"><b>Regula 2:</b> <code>a[i]</code> = componenta cu indicele i. În buclă, <code>i</code> ia pe rând fiecare indice, deci <code>a[i]</code> trece prin toate componentele.</div>
<details class="try"><summary>Încearcă: v[1] := 1; for i := 2 to 5 do v[i] := v[i-1] + i; Ce conține v?</summary>v[2] = 1+2 = 3, v[3] = 3+3 = 6, v[4] = 6+4 = 10, v[5] = 10+5 = 15 → <b>1 3 6 10 15</b>.</details>

<h3>Pasul 3 · Parcurgere: sumă, numărare, maxim</h3>
<pre class="code">s := 0;
for i := 1 to n do s := s + a[i];            { suma }

k := 0;
for i := 1 to n do
  if a[i] mod 2 = 0 then k := k + 1;         { câte sunt pare }

max := a[1]; p := 1;
for i := 2 to n do
  if a[i] &gt; max then
  begin max := a[i]; p := i; end;            { maximul și poziția lui }</pre>
<div class="key"><b>Regula 3:</b> suma pornește de la <b>0</b>, contorul de la <b>0</b>, maximul de la <b>a[1]</b> (primul element), nu de la 0.</div>
<details class="try"><summary>Încearcă: A[1] := 4; A[2] := 7; A[3] := 2; k := 0; for i := 1 to 3 do if A[i] mod 2 = 0 then k := k + A[i]; Cât e k?</summary>Pare: 4 și 2 → k = 4 + 2 = <b>6</b> (aici se <b>adună</b> valorile, nu se numără).</details>

<h3>Pasul 4 · Sortarea prin metoda bulelor (crescător)</h3>
<p>Ideea din manual: <b>fiecare componentă, începând cu prima, se compară cu fiecare dintre componentele care urmează după ea; dacă e mai mare, ele se schimbă cu locul</b>. Pentru schimb folosești o variabilă ajutătoare <code>aux</code>.</p>
<pre class="code">for i := 1 to n - 1 do
  for j := i + 1 to n do
    if a[i] &gt; a[j] then
    begin
      aux := a[i]; a[i] := a[j]; a[j] := aux;   { schimbul }
    end;</pre>
<p>Pe tabloul <b>5 2 4 1</b> (doar schimburile):</p>
<div class="step"><div class="n">1</div><div>i = 1: 5 &gt; 2 → <b>2 5 4 1</b>; 2 &gt; 4 nu; 2 &gt; 1 → <b>1 5 4 2</b>. Pe locul 1 a ajuns cel mai mic.</div></div>
<div class="step"><div class="n">2</div><div>i = 2: 5 &gt; 4 → <b>1 4 5 2</b>; 4 &gt; 2 → <b>1 2 5 4</b>.</div></div>
<div class="step"><div class="n">3</div><div>i = 3: 5 &gt; 4 → <b>1 2 4 5</b>. Gata, tabloul e sortat.</div></div>
<div class="key"><b>Regula 4:</b> crescător: schimbi când <code>a[i] &gt; a[j]</code>; descrescător: când <code>a[i] &lt; a[j]</code>. Schimbul se face mereu în 3 atribuiri, cu <code>aux</code>.</div>

<h3>Pasul 5 · Exemplu complet, urmărit pas cu pas</h3>
<p>n = 5, a = <b>3 8 5 8 1</b>. Calculăm suma s, câte sunt pare (k) și maximul cu poziția (max, p), cu codul de la Pasul 3.</p>
<table class="t">
<tr><th>i</th><th>a[i]</th><th>s</th><th>k (pare)</th><th>max</th><th>p</th></tr>
<tr><td>start</td><td></td><td>0</td><td>0</td><td>3 (= a[1])</td><td>1</td></tr>
<tr><td>1</td><td>3</td><td>3</td><td>0</td><td>3</td><td>1</td></tr>
<tr><td>2</td><td>8</td><td>11</td><td>1</td><td>8 (8 &gt; 3)</td><td>2</td></tr>
<tr><td>3</td><td>5</td><td>16</td><td>1</td><td>8</td><td>2</td></tr>
<tr><td>4</td><td>8</td><td>24</td><td>2</td><td>8 (8 &gt; 8? nu)</td><td>2</td></tr>
<tr><td>5</td><td>1</td><td>25</td><td>2</td><td>8</td><td>2</td></tr>
</table>
<div class="step"><div class="n">1</div><div>Suma: <b>25</b>. Pare: 8 și 8 → <b>2</b>.</div></div>
<div class="step"><div class="n">2</div><div>Maximul <b>8</b>, la poziția <b>2</b>: cu <code>&gt;</code> strict se păstrează <b>prima</b> apariție (la i = 4, 8 &gt; 8 e fals).</div></div>
<div class="step"><div class="n">3</div><div>După sortarea prin metoda bulelor: <b>1 3 5 8 8</b>.</div></div>`,
};

// ---------------------------------------------------------------- L10
window.LESSON_OVERRIDES.L10 = {
  title: "Asocieri · Noțiune ↔ definiție (cu definiția-capcană)",
  pool: {
    topics: ["info_notiuni", "info_teorie", "info_transmitere"],
    ids: ["man-match-12", "man-match-15", "man-match-16", "man-match-17", "man-match-18"],
    exclude: "e[șş]antion|esantion|cuant|Δt|Δs|ASCII|7-pozițional|EBCDIC|UNICODE|Internet|adres|#include|Item 9|Kbit",
  },
  html: `
<p>La teză primești 4 noțiuni și 5 definiții: <b>o definiție e în plus</b> (capcana). Nu trebuie să știi definițiile pe de rost cuvânt cu cuvânt, ci să recunoști <b>cuvântul-cheie</b> din fiecare. Lecția îți dă metoda și apoi definițiile din manual, grupate pe teme.</p>

<h3>Pasul 1 · Metoda în 4 mișcări</h3>
<div class="step"><div class="n">1</div><div>Citește întâi <b>noțiunile</b> și spune-ți în minte ce știi despre fiecare.</div></div>
<div class="step"><div class="n">2</div><div>Caută <b>cuvântul-cheie</b>: „<b>operația</b>” → noțiune terminată în <b>-are</b> (codificare, modulare); „<b>dispozitivul</b>” → terminată în <b>-tor</b> (codificator, modulator); „<b>regula</b>” → cod; „<b>mulțime</b> ordonată” → alfabet.</div></div>
<div class="step"><div class="n">3</div><div>Leagă întâi perechile <b>sigure</b>, apoi pe cele rămase.</div></div>
<div class="step"><div class="n">4</div><div>Definiția rămasă e capcana. De obicei e „vecina” unei noțiuni: cod ↔ codificare, modulare ↔ modulator, bit ↔ octet. <b>Nu o folosi</b>.</div></div>
<div class="key"><b>Regula 1:</b> operație → <b>-are</b> · dispozitiv → <b>-tor</b> · regulă → <b>cod</b>. Fiecare noțiune primește o singură definiție, iar una rămâne nefolosită.</div>

<h3>Pasul 2 · Informația și măsurarea ei</h3>
<table class="t">
<tr><th>Noțiunea</th><th>Definiția (manual)</th><th>Cum o poate scrie profesoara</th></tr>
<tr><td><b>Mulțimea mesajelor posibile</b></td><td>mulțimea finită de elemente distincte {s<sub>1</sub>, …, s<sub>n</sub>} din care ia valori variabila S a sursei</td><td></td></tr>
<tr><td><b>Canal de transmisie</b></td><td>mediul fizic prin care se transmit mesajele de la sursă către destinatar</td><td></td></tr>
<tr><td><b>Perturbații (zgomote)</b></td><td>fenomene din mediul fizic care pot <b>altera</b> mesajele transmise</td><td></td></tr>
<tr><td><b>Bit</b></td><td>cantitatea de informație din mesajul unei surse cu <b>numai două</b> mesaje posibile</td><td>„unitate elementară de măsură”</td></tr>
<tr><td><b>Octet</b></td><td>unitate egală cu 2<sup>3</sup> = <b>8 biți</b></td><td>„grup de opt biți”</td></tr>
<tr><td><b>Cantitatea de informație</b></td><td>I = log<sub>2</sub>n, n = numărul de mesaje posibile</td><td>„numărul de biți ai reprezentării”</td></tr>
<tr><td><b>Informație</b></td><td>(sens obișnuit) o știre sau o comunicare verbală ori scrisă</td><td></td></tr>
</table>
<details class="try"><summary>Încearcă: „Unitate elementară de măsură” – bit sau octet?</summary><b>Bit</b>. Octetul e „grup de 8 biți”.</details>

<h3>Pasul 3 · Codificarea</h3>
<table class="t">
<tr><th>Noțiunea</th><th>Definiția (manual)</th><th>Cuvântul-cheie</th></tr>
<tr><td><b>Semn</b></td><td>un element al unei mulțimi finite de obiecte ce se pot distinge</td><td>element</td></tr>
<tr><td><b>Alfabet</b></td><td>o mulțime de semne <b>ordonate liniar</b></td><td>mulțime ordonată</td></tr>
<tr><td><b>Alfabet binar</b></td><td>alfabet format din <b>numai două</b> semne (0 și 1)</td><td>două semne</td></tr>
<tr><td><b>Cuvânt</b></td><td>un <b>șir finit</b> din m semne, dintre care unele se pot repeta</td><td>șir finit</td></tr>
<tr><td><b>Cuvinte binare</b></td><td>cuvintele formate din semne binare</td><td>semne binare</td></tr>
<tr><td><b>Cuvinte m-poziționale</b></td><td>cuvinte binare de lungime constantă m (sunt 2<sup>m</sup>)</td><td>lungime constantă</td></tr>
<tr><td><b>Cod</b></td><td><b>regula</b> de transformare a mesajelor în cuvinte</td><td>regula</td></tr>
<tr><td><b>Codificare</b></td><td><b>operația</b> de transformare a mesajelor în cuvinte</td><td>operația („transformarea mesajului în cod”)</td></tr>
<tr><td><b>Decodificare</b></td><td>operația <b>inversă</b> codificării</td><td>inversă („reconstituirea mesajului din cod”)</td></tr>
<tr><td><b>Codificator / decodificator</b></td><td><b>dispozitivul tehnic</b> care realizează codificarea / decodificarea</td><td>dispozitiv</td></tr>
</table>
<div class="key"><b>Capcana clasică:</b> „regula de transformare” = <b>cod</b>; „operația de transformare” = <b>codificare</b>. Diferă un singur cuvânt.</div>
<details class="try"><summary>Încearcă: „Un șir finit din m semne, dintre care unele se pot repeta”?</summary><b>Cuvânt</b>. (Alfabetul e o <i>mulțime</i> de semne, nu un șir.)</details>

<h3>Pasul 4 · Imaginile</h3>
<table class="t">
<tr><th>Noțiunea</th><th>Definiția (manual)</th></tr>
<tr><td><b>Imagine</b></td><td>reprezentarea unui obiect, executată pe o suprafață prin acțiunea directă a utilizatorului sau prin intermediul unui echipament</td></tr>
<tr><td><b>Rastru</b></td><td>o suprafață plană, în general dreptunghiulară, pe care sunt trasate <b>două seturi de linii paralele, perpendiculare</b> între ele</td></tr>
<tr><td><b>Putere de rezoluție</b></td><td>caracterizată de <b>densitatea liniilor și a punctelor</b> rastrului (profesoara: „numărul de puncte pe unitatea de lungime”)</td></tr>
<tr><td><b>Imagine numerică</b></td><td><b>setul de cuvinte binare</b> care reprezintă informația microzonelor</td></tr>
<tr><td><b>Cuantizarea imaginii</b></td><td><b>operația</b> de transformare a imaginii într-un set de cuvinte binare</td></tr>
</table>
<div class="key"><b>Atenție:</b> imagine numerică = <b>setul</b> de cuvinte (rezultatul); cuantizarea imaginii = <b>operația</b> care îl produce.</div>

<h3>Pasul 5 · Transmiterea informației</h3>
<table class="t">
<tr><th>Noțiunea</th><th>Definiția (manual)</th></tr>
<tr><td><b>Purtător de informație</b></td><td>obiectul material folosit pentru păstrarea, transmiterea sau prelucrarea informației</td></tr>
<tr><td><b>Purtători statici</b></td><td>pentru <b>păstrarea</b> informației (transmitere în timp): hârtia, discurile, pelicula fotosensibilă</td></tr>
<tr><td><b>Purtători dinamici</b></td><td>pentru transmiterea în <b>spațiu</b>: unde acustice, curenți electrici, unde electromagnetice</td></tr>
<tr><td><b>Semnal</b></td><td><b>variația mărimii fizice</b> ce asigură transmiterea mesajelor</td></tr>
<tr><td><b>Parametru informațional</b></td><td>caracteristica semnalului folosită pentru reprezentarea mesajelor</td></tr>
<tr><td><b>Semnal discret</b> / <b>continuu</b></td><td>parametrul informațional ia <b>un număr finit</b> de valori / <b>orice valoare</b> dintr-un interval</td></tr>
<tr><td><b>Modulare</b> / <b>demodulare</b></td><td>operația prin care parametrul semnalului continuu se modifică după semnalul discret / operația de <b>extragere</b> a semnalului discret din cel continuu</td></tr>
<tr><td><b>Mediul fizic</b></td><td>conductorii, fibrele optice, eterul etc. prin care se propagă semnalele continue</td></tr>
<tr><td><b>Capacitate de transmisie</b></td><td>caracteristica principală a unui sistem de transmisie, în <b>biți pe secundă</b></td></tr>
</table>
<p>Semnalele discrete se pot face prin: <b>niveluri de tensiune</b> (sus pentru 1, jos pentru 0), <b>prezență/absență de impuls</b> (impuls pentru 1, nimic pentru 0), <b>impuls pozitiv/negativ</b> (în sus pentru 1, în jos pentru 0).</p>
<p><b>Schema sistemului de transmisie</b> (de știut în ordine):</p>
<div class="key">Sursă → <b>Codificator</b> (mesaje → cuvinte binare) → <b>Modulator</b> (semnale discrete → continue) → <b>Mediul fizic</b> (+ perturbații) → <b>Demodulator</b> (continue → discrete) → <b>Decodificator</b> (cuvinte binare → mesaje) → Destinatar</div>
<details class="try"><summary>Încearcă: ce dispozitiv transformă semnalele discrete în semnale continue? Și unda acustică e purtător static sau dinamic?</summary><b>Modulatorul</b>. Unda acustică: <b>dinamic</b> (transmite în spațiu).</details>

<h3>Pasul 6 · Numerația și Pascal (pentru asocierile din manual)</h3>
<table class="t">
<tr><th>Noțiunea</th><th>Definiția (manual)</th></tr>
<tr><td><b>Cifre</b></td><td>simbolurile elementare prin care se reprezintă numerele</td></tr>
<tr><td><b>Sistem de numerație</b></td><td>totalitatea regulilor de reprezentare a numerelor, împreună cu mulțimea cifrelor</td></tr>
<tr><td><b>Baza</b></td><td>numărul cifrelor sistemului de numerație</td></tr>
<tr><td><b>Pozițional</b> / <b>nepozițional</b></td><td>semnificația cifrei depinde de poziția ei / de exemplu sistemul roman (I, V, X, L, C, D, M)</td></tr>
<tr><td><b>Tip de date</b></td><td>o mulțime de valori și o mulțime de operații care pot fi efectuate cu valorile respective</td></tr>
<tr><td><b>Date structurate</b></td><td>datele formate prin agregarea (unirea într-un tot) a unor date simple</td></tr>
<tr><td><b>Tablou</b> / <b>tip de bază</b> / <b>indice</b></td><td>număr fixat de componente de același tip / tipul componentelor / mărimea prin care se referă componentele</td></tr>
<tr><td><b>Fișier (PASCAL)</b> / <b>fișier vid</b></td><td>secvență de componente al căror număr nu e fixat, terminată cu EOF / fișierul fără nicio componentă</td></tr>
<tr><td><b>Fișier logic</b> / <b>fișier extern</b></td><td>variabila de tip fișier din program / fișierul de pe suport, organizat după cerințele sistemului de operare</td></tr>
<tr><td><b>assign / reset / rewrite / close</b></td><td>asociază f cu fișierul extern / pregătește un fișier existent pentru citire / creează un fișier vid pentru scriere / închide (se înscrie EOF)</td></tr>
<tr><td><b>eof / eoln / writeln(f) / readln(f)</b></td><td>true după ultima componentă / true după ultimul caracter din linie / înscrie EOL / trece la linia următoare</td></tr>
<tr><td><b>Intrare / ieșire / actualizare</b></td><td>numai citire / numai scriere / și citire, și scriere</td></tr>
<tr><td><b>Acces secvențial</b> / <b>direct</b></td><td>la componenta i după ce ai trecut de i − 1 / direct prin numărul de ordine i</td></tr>
</table>

<h3>Pasul 7 · Exemplu complet (ca în teza-model)</h3>
<p>Noțiuni: <b>1. Bit · 2. Codificare · 3. Decodificare · 4. Putere de rezoluție</b>.<br>
Definiții: a) Reconstituirea mesajului din cod · b) Grup de opt biți · c) Unitate elementară de măsură · d) Numărul de puncte pe unitatea de lungime · e) Transformarea mesajului în cod.</p>
<div class="step"><div class="n">1</div><div><b>Bit</b>: cel mai mic → „unitate elementară” → <b>c</b>. Vecina-capcană <b>b</b> (8 biți) e octetul, care nu e în listă.</div></div>
<div class="step"><div class="n">2</div><div><b>Codificare</b>: operația mesaj → cod → <b>e</b>.</div></div>
<div class="step"><div class="n">3</div><div><b>Decodificare</b>: operația inversă, din cod înapoi la mesaj → <b>a</b>.</div></div>
<div class="step"><div class="n">4</div><div><b>Putere de rezoluție</b>: densitatea punctelor → <b>d</b>.</div></div>
<div class="step"><div class="n">5</div><div>Rămâne <b>b</b> = definiția în plus. Răspuns: <b>1–c, 2–e, 3–a, 4–d</b>.</div></div>`,
};

// ---------------------------------------------------------------- L12
window.LESSON_OVERRIDES.L12 = {
  title: "Opțional · Articole (record) și mulțimi (set)",
  pool: {
    topics: ["pas_articol", "pas_multime"],
    ids: ["man-match-13", "man-match-14", "man-match-21", "man-match-22"],
  },
  html: `
<p>Un <b>articol</b> (record) adună sub un singur nume mai multe date <b>de tipuri diferite</b> despre același lucru, de exemplu numele și nota unui elev. O <b>mulțime</b> (set) ține elemente <b>distincte</b>, la care contează doar dacă un element e sau nu e în ea.</p>

<h3>Pasul 1 · Declararea unui articol</h3>
<pre class="code">type Elev = record
       Nume  : string;
       Nota  : integer;
       Media : real;
     end;
var E, X : Elev;</pre>
<p>Componentele unui articol se numesc <b>câmpuri</b>. Fiecare are un nume și poate avea <b>orice tip</b>, chiar și alt record. Definiția începe cu <code>record</code> și se termină cu <code>end;</code>.</p>
<div class="key"><b>Regula 1:</b> tablou = componente de <b>același</b> tip, cu indici; articol = <b>câmpuri</b> de tipuri <b>diferite</b>, cu nume. <code>record … end;</code></div>
<details class="try"><summary>Încearcă: câte câmpuri are record x, y : real; z : integer; end?</summary><b>3</b> (x, y și z).</details>

<h3>Pasul 2 · Câmpul: variabilă.câmp</h3>
<pre class="code">E.Nume := 'Ana';  E.Nota := 9;
X := E;              { copiază TOATE câmpurile lui E în X }
X.Nota := X.Nota + 1;{ X.Nota = 10, E.Nota rămâne 9 }
var L : array [1..30] of Elev;
L[5].Nota := 8;      { nota elevului al cincilea }</pre>
<p>Câmpurile de tip integer, real, char, boolean sunt <b>simple</b>; cele de tip string, tablou sau record sunt <b>structurate</b> (ca în lecția 1).</p>
<p>Dacă un câmp e tot record (de exemplu <code>Aut : Autor</code> cu câmpul <code>Nume</code>), mergi cu puncte din aproape în aproape: <code>C.Aut.Nume</code>.</p>
<div class="key"><b>Regula 2:</b> întâi <b>variabila</b>, apoi <b>punct</b>, apoi <b>câmpul</b>: <code>E.Nota</code> (nu Nota.E). La tablou de articole: <code>L[5].Nota</code>. <code>X := E</code> e permis dacă au același tip.</div>
<details class="try"><summary>Încearcă: D1.Lung := 5; D1.Lat := 3; D2 := D1; D2.Lat := D2.Lat + 4; Ce valori au D2.Lung, D2.Lat și D1.Lat?</summary>D2 copiază 5 și 3, apoi D2.Lat = 7 → <b>5 7</b>. D1.Lat rămâne <b>3</b>.</details>

<h3>Pasul 3 · Instrucțiunea with</h3>
<p><code>with E do …</code> îți permite să scrii doar numele câmpurilor, fără <code>E.</code> în față:</p>
<pre class="code">with E do
begin
  Nume := 'Ion';   { înseamnă E.Nume := 'Ion' }
  Nota := 10;      { înseamnă E.Nota := 10 }
end;</pre>
<div class="key"><b>Regula 3:</b> în interiorul lui <code>with P do</code>, un nume care e <b>câmp al lui P</b> înseamnă câmpul (chiar dacă există și o variabilă obișnuită cu același nume).</div>
<details class="try"><summary>Încearcă: a := 1; P.a := 10; P.b := 20; with P do a := a + b; Cât sunt a și P.a?</summary>În with, <code>a</code> înseamnă P.a: P.a = 10 + 20 = <b>30</b>. Variabila obișnuită a rămâne <b>1</b>.</details>

<h3>Pasul 4 · Mulțimi: declarare și scriere</h3>
<pre class="code">type Cifre = set of 0..9;      { tipul de bază: 0..9 }
var M : Cifre;
M := [1, 3, 5..7];             { M = {1, 3, 5, 6, 7} }
M := [];                       { mulțimea vidă }</pre>
<ul>
<li>Elementele sunt <b>distincte</b>, iar <b>ordinea nu contează</b>.</li>
<li>Tipul de bază trebuie să fie <b>ordinal</b> (de regulă cel mult 256 de valori): <code>set of 1..50</code>, <code>set of 'a'..'z'</code> merg; <code>set of real</code> <b>nu</b>.</li>
<li>Dacă tipul de bază are n valori, tipul mulțime are <b>2<sup>n</sup></b> valori. <code>set of 1..4</code> → 2<sup>4</sup> = 16; <code>set of 1..10</code> → 1024.</li>
<li>Elementele <b>nu au indici</b>: <code>M[2]</code> e greșit. Poți doar verifica dacă un element e în mulțime, cu <code>in</code>.</li>
</ul>
<div class="key"><b>Regula 4:</b> <code>set of</code> + tip ordinal; constructorul se scrie cu <b>paranteze pătrate</b>; <code>[]</code> = mulțimea vidă; număr de valori = <b>2<sup>n</sup></b>.</div>

<h3>Pasul 5 · Operații cu mulțimi</h3>
<p>Fie <code>A := [1..5]</code> și <code>B := [4..8]</code>.</p>
<table class="t">
<tr><th>Operația</th><th>Înseamnă</th><th>Exemplu</th></tr>
<tr><td><code>A + B</code></td><td>reuniunea (tot ce e în A sau în B)</td><td>[1..8]</td></tr>
<tr><td><code>A * B</code></td><td>intersecția (ce e în amândouă)</td><td>[4, 5]</td></tr>
<tr><td><code>A - B</code></td><td>diferența (în A, dar nu în B)</td><td>[1, 2, 3]</td></tr>
<tr><td><code>B - A</code></td><td>în B, dar nu în A</td><td>[6, 7, 8]</td></tr>
<tr><td><code>3 in A</code></td><td>apartenența (Boolean)</td><td>True</td></tr>
<tr><td><code>[4, 5] &lt;= A</code></td><td>incluziunea (Boolean)</td><td>True</td></tr>
<tr><td><code>A = B</code>, <code>A &lt;&gt; B</code></td><td>egalitate / inegalitate (Boolean)</td><td>False / True</td></tr>
</table>
<div class="key"><b>Regula 5:</b> <code>+ * -</code> dau o <b>mulțime</b>; <code>in = &lt;&gt; &lt;= &gt;=</code> dau <b>Boolean</b>. Adaugi un element: <code>M := M + [12]</code>; scoți unul: <code>M := M - [6]</code>.</div>
<details class="try"><summary>Încearcă: [1, 3, 5] * [3, 4, 5]? Și 4 in [1..3, 6]?</summary>Comune: <b>[3, 5]</b>. 4 nu e nici în 1..3, nici 6 → <b>False</b>.</details>

<h3>Pasul 6 · Exemplu complet, urmărit pas cu pas</h3>
<pre class="code">var M : set of 1..10; i, k : integer;
...
M := [];
for i := 1 to 10 do
  if i mod 3 = 0 then M := M + [i];
M := M * [1..7];
k := 0;
for i := 1 to 10 do
  if i in M then k := k + i;
WriteLn(k);</pre>
<div class="step"><div class="n">1</div><div>Prima buclă adaugă multiplii lui 3: i = 3, 6, 9 → M = <b>[3, 6, 9]</b>.</div></div>
<div class="step"><div class="n">2</div><div><code>M * [1..7]</code> păstrează doar ce e și în 1..7: 9 iese → M = <b>[3, 6]</b>.</div></div>
<div class="step"><div class="n">3</div><div>A doua buclă adună elementele din M: k = 0 + 3 + 6 = <b>9</b>.</div></div>
<div class="step"><div class="n">4</div><div>Se afișează <b>9</b>. Observă că elementele se „citesc” doar cu <code>i in M</code>, nu cu M[i].</div></div>`,
};
