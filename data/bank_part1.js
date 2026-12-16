window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "bank-001-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_tipuri",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Tipurile de date integer, real, boolean și char sunt tipuri de date ______.",
    "answer": [
      "simple",
      "simplu",
      "de date simple"
    ],
    "explanation": "Tipurile integer, real, boolean și char au valori care nu pot fi descompuse în componente, deci sunt tipuri de date <b>simple</b>.<br>Răspuns: simple.",
    "points": 1
  },
  {
    "id": "bank-001-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_tipuri",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Un cuvânt sau o propoziție se reprezintă pe calculator printr-o dată structurată de tipul ______.",
    "answer": [
      "șir de caractere",
      "sir de caractere",
      "șir",
      "string"
    ],
    "explanation": "Un cuvânt sau o propoziție este o succesiune de caractere, deci o dată de tip <b>șir de caractere</b> (string).<br>Răspuns: șir de caractere.",
    "points": 1
  },
  {
    "id": "bank-001-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_tipuri",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Pentru reprezentarea unui tablou bidimensional sunt necesari ______ indici.",
    "answer": [
      "doi",
      "2",
      "2 indici",
      "doi indici"
    ],
    "explanation": "Componenta unui tablou bidimensional se identifică prin linie și coloană, deci prin <b>doi</b> indici (de ex. M[i][j]).<br>Răspuns: doi (2).",
    "points": 1
  },
  {
    "id": "bank-002-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_tipuri",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Tipul de date care permite prelucrarea unui singur simbol (literă, cifră, semn) se numește ______.",
    "answer": [
      "char",
      "caracter",
      "caractere"
    ],
    "explanation": "Un singur simbol se memorează într-o variabilă de tip <b>char</b> (caracter).<br>Răspuns: char / caracter.",
    "points": 1
  },
  {
    "id": "bank-002-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_tipuri",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>O dată formată din mai multe date simple, reunite sub o singură denumire, se numește dată ______.",
    "answer": [
      "structurată",
      "structurat",
      "structurata"
    ],
    "explanation": "Mai multe date simple reunite sub un singur nume formează o dată <b>structurată</b>.<br>Răspuns: structurată.",
    "points": 1
  },
  {
    "id": "bank-002-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Tabloul ale cărui elemente sunt aranjate pe un singur rând se numește ______.",
    "answer": [
      "unidimensional",
      "tablou unidimensional",
      "vector"
    ],
    "explanation": "Elementele pe un singur rând se identifică printr-un singur indice: tablou <b>unidimensional</b>.<br>Răspuns: unidimensional.",
    "points": 1
  },
  {
    "id": "bank-002-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Poziția unui element în cadrul unui tablou este indicată prin ______.",
    "answer": [
      "indice",
      "indici",
      "indicele",
      "indicii"
    ],
    "explanation": "Poziția unei componente în tablou este dată de <b>indice</b> (indici).<br>Răspuns: indice / indici.",
    "points": 1
  },
  {
    "id": "bank-003-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_tipuri",
    "type": "mcq",
    "prompt": "Sunt date valorile unor variabile în celule de memorie. Stabilește dacă data este simplă sau structurată și tipul valorilor.<br><b>A.</b> O singură celulă care conține valoarea <code>true</code>.",
    "options": [
      "a) simplu; tipul valorilor: logic (bool / boolean)",
      "b) structurat; șir de caractere (string)",
      "c) structurat; tablou unidimensional cu elemente real (float)",
      "d) structurat; tablou bidimensional cu elemente char",
      "e) simplu; tipul valorilor: char"
    ],
    "answer": [
      "a"
    ],
    "explanation": "true este o singură valoare logică, nedecompozabilă → dată <b>simplă</b>, de tip logic (bool).<br>Răspuns: a) simplu; logic / boolean.",
    "points": 2
  },
  {
    "id": "bank-003-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_tipuri",
    "type": "mcq",
    "prompt": "Sunt date valorile unor variabile în celule de memorie. Stabilește dacă data este simplă sau structurată și tipul valorilor.<br><b>B.</b> O singură celulă care conține textul <code>Chișinău</code>.",
    "options": [
      "a) simplu; tipul valorilor: logic (bool / boolean)",
      "b) structurat; șir de caractere (string)",
      "c) structurat; tablou unidimensional cu elemente real (float)",
      "d) structurat; tablou bidimensional cu elemente char",
      "e) simplu; tipul valorilor: char"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Chișinău este o succesiune de caractere → dată <b>structurată</b>, șir de caractere (string).<br>Răspuns: b) structurat; șir de caractere.",
    "points": 2
  },
  {
    "id": "bank-003-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_tablou",
    "type": "mcq",
    "prompt": "Sunt date valorile unor variabile în celule de memorie. Stabilește dacă data este simplă sau structurată și tipul valorilor.<br><b>C.</b> Un rând de 4 celule alăturate cu valorile: 21.5 | 19.0 | 23.8 | 18.2.",
    "options": [
      "a) simplu; tipul valorilor: logic (bool / boolean)",
      "b) structurat; șir de caractere (string)",
      "c) structurat; tablou unidimensional cu elemente real (float)",
      "d) structurat; tablou bidimensional cu elemente char",
      "e) simplu; tipul valorilor: char"
    ],
    "answer": [
      "c"
    ],
    "explanation": "4 valori reale de același tip, pe un singur rând → dată <b>structurată</b>, tablou unidimensional cu elemente real / float.<br>Răspuns: c).",
    "points": 2
  },
  {
    "id": "bank-003-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_tablou",
    "type": "mcq",
    "prompt": "Sunt date valorile unor variabile în celule de memorie. Stabilește dacă data este simplă sau structurată și tipul valorilor.<br><b>D.</b> Un tabel cu 2 rânduri și 3 coloane de celule: rândul 1: a | k | z; rândul 2: B | m | X.",
    "options": [
      "a) simplu; tipul valorilor: logic (bool / boolean)",
      "b) structurat; șir de caractere (string)",
      "c) structurat; tablou unidimensional cu elemente real (float)",
      "d) structurat; tablou bidimensional cu elemente char",
      "e) simplu; tipul valorilor: char"
    ],
    "answer": [
      "d"
    ],
    "explanation": "Caractere aranjate pe linii și coloane → dată <b>structurată</b>, tablou bidimensional cu elemente char.<br>Răspuns: d).",
    "points": 2
  },
  {
    "id": "bank-004-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Completează spațiul liber:<br>Numărul de componente ale tabloului se scrie între paranteze ______.",
    "answer": [
      "pătrate",
      "patrate",
      "[ ]",
      "[]",
      "drepte"
    ],
    "explanation": "În C++ dimensiunea se scrie între paranteze <b>pătrate</b>: <code>int a[10];</code><br>Răspuns: pătrate.<br><i>Notă: în baremul oficial, la varianta C++ sub-punctele apar etichetate A, C, D (lipsește B); răspunsurile sunt, în ordine: pătrate, 0, bidimensional.</i>",
    "points": 1
  },
  {
    "id": "bank-004-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_tablou",
    "type": "numeric",
    "prompt": "Completează spațiul liber:<br>În limbajul C++, primul element al tabloului unidimensional are indicele ______.",
    "answer": [
      "0"
    ],
    "explanation": "În C++ indicii încep de la 0: primul element este <code>a[0]</code>.<br>Răspuns: 0 (zero).<br><i>Notă: în baremul oficial, la varianta C++ sub-punctele apar etichetate A, C, D (lipsește B); răspunsurile sunt, în ordine: pătrate, 0, bidimensional.</i>",
    "points": 1
  },
  {
    "id": "bank-004-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Completează spațiul liber:<br>Tabloul declarat prin <code>double T[2][5];</code> este un tablou ______.",
    "answer": [
      "bidimensional",
      "bidimensional (2 linii, 5 coloane)"
    ],
    "explanation": "Două perechi de paranteze pătrate → doi indici → tablou <b>bidimensional</b>.<br>Răspuns: bidimensional.<br><i>Notă: în baremul oficial, la varianta C++ sub-punctele apar etichetate A, C, D (lipsește B); răspunsurile sunt, în ordine: pătrate, 0, bidimensional.</i>",
    "points": 1
  },
  {
    "id": "bank-005-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_tablou",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Toate componentele unui tablou C++ au același tip.",
    "answer": [
      "A"
    ],
    "explanation": "Tabloul este o structură omogenă: toate componentele au același tip (tipul de bază).<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-005-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_tablou",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>În C++, indicii unui tablou pot fi valori de tip float.",
    "answer": [
      "F"
    ],
    "explanation": "Indicii sunt numere întregi (0, 1, 2, …); valori float nu pot fi indici.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-005-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_tablou",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Tabloul declarat prin <code>int a[10];</code> are ultimul indice egal cu 9.",
    "answer": [
      "A"
    ],
    "explanation": "Indicii sunt 0, 1, …, 9 (10 componente), deci ultimul indice = 10 − 1 = 9.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-005-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_tablou",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Tabloul declarat prin <code>double T[2][5];</code> are 7 componente.",
    "answer": [
      "F"
    ],
    "explanation": "Formula: nr. componente = linii · coloane.<br>Calcule: 2 · 5 = 10 componente (nu 2 + 5 = 7).<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-006-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_tablou",
    "type": "mcq",
    "prompt": "Tabloul declarat prin <code>int a[12];</code> are indicii:",
    "options": [
      "a) de la 1 la 12",
      "b) de la 0 la 11",
      "c) de la 0 la 12"
    ],
    "answer": [
      "b"
    ],
    "explanation": "În C++ indicii merg de la 0 la n − 1 = 12 − 1 = 11.<br>Răspuns: b) de la 0 la 11.",
    "points": 1
  },
  {
    "id": "bank-006-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_tablou",
    "type": "mcq",
    "prompt": "Care dintre declarații definește corect un tip tablou cu 5 componente de tip int?",
    "options": [
      "a) typedef int V[5];",
      "b) typedef V int[5];",
      "c) typedef int V(5);"
    ],
    "answer": [
      "a"
    ],
    "explanation": "Sintaxa: <code>typedef tip_de_bază Nume[dimensiune];</code> → <code>typedef int V[5];</code><br>Răspuns: a).",
    "points": 1
  },
  {
    "id": "bank-006-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_tablou",
    "type": "mcq",
    "prompt": "Câte componente are tabloul declarat prin <code>int T[4][6];</code>?",
    "options": [
      "a) 10",
      "b) 24",
      "c) 46"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Formula: nr. componente = linii · coloane.<br>Calcule: 4 · 6 = 24.<br>Răspuns: b) 24.",
    "points": 1
  },
  {
    "id": "bank-006-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_tablou",
    "type": "mcq",
    "prompt": "O componentă a unui tablou C++ se specifică prin:",
    "options": [
      "a) numele variabilei urmat de indicele (indicii) încadrați de paranteze pătrate",
      "b) numele tipului de bază urmat de indice",
      "c) numai numele variabilei de tip tablou"
    ],
    "answer": [
      "a"
    ],
    "explanation": "Componenta se scrie: numele variabilei + indicele (indicii) între paranteze pătrate, de ex. <code>a[3]</code>, <code>T[1][2]</code>.<br>Răspuns: a).",
    "points": 1
  },
  {
    "id": "bank-007-1",
    "source": "Banca de itemi teză, item 1",
    "topic": "cpp_tablou",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>1. tip de bază</b>",
    "options": [
      "a) tablou ale cărui componente se specifică prin doi indici",
      "b) tipul comun al componentelor unui tablou",
      "c) tablou ale cărui componente se specifică printr-un singur indice",
      "d) mărime care determină poziția unei componente în tablou",
      "e) tip de date cu componente de tipuri diferite"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Tipul de bază = tipul comun al tuturor componentelor tabloului.<br>Răspuns: 1–b (răspuns complet: 1–b; 2–d; 3–c; 4–a).",
    "points": 1
  },
  {
    "id": "bank-007-2",
    "source": "Banca de itemi teză, item 2",
    "topic": "cpp_tablou",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>2. indice</b>",
    "options": [
      "a) tablou ale cărui componente se specifică prin doi indici",
      "b) tipul comun al componentelor unui tablou",
      "c) tablou ale cărui componente se specifică printr-un singur indice",
      "d) mărime care determină poziția unei componente în tablou",
      "e) tip de date cu componente de tipuri diferite"
    ],
    "answer": [
      "d"
    ],
    "explanation": "Indicele determină poziția unei componente în tablou.<br>Răspuns: 2–d (răspuns complet: 1–b; 2–d; 3–c; 4–a).",
    "points": 1
  },
  {
    "id": "bank-007-3",
    "source": "Banca de itemi teză, item 3",
    "topic": "cpp_tablou",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>3. <code>float a[20];</code></b>",
    "options": [
      "a) tablou ale cărui componente se specifică prin doi indici",
      "b) tipul comun al componentelor unui tablou",
      "c) tablou ale cărui componente se specifică printr-un singur indice",
      "d) mărime care determină poziția unei componente în tablou",
      "e) tip de date cu componente de tipuri diferite"
    ],
    "answer": [
      "c"
    ],
    "explanation": "O singură pereche de paranteze → componentele se specifică printr-un singur indice (tablou unidimensional).<br>Răspuns: 3–c (răspuns complet: 1–b; 2–d; 3–c; 4–a).",
    "points": 1
  },
  {
    "id": "bank-007-4",
    "source": "Banca de itemi teză, item 4",
    "topic": "cpp_tablou",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>4. <code>float m[4][5];</code></b>",
    "options": [
      "a) tablou ale cărui componente se specifică prin doi indici",
      "b) tipul comun al componentelor unui tablou",
      "c) tablou ale cărui componente se specifică printr-un singur indice",
      "d) mărime care determină poziția unei componente în tablou",
      "e) tip de date cu componente de tipuri diferite"
    ],
    "answer": [
      "a"
    ],
    "explanation": "Două perechi de paranteze → componentele se specifică prin doi indici (tablou bidimensional).<br>Răspuns: 4–a (răspuns complet: 1–b; 2–d; 3–c; 4–a).",
    "points": 1
  },
  {
    "id": "bank-008-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Pentru a utiliza funcțiile strcpy, strcat și strlen, în program se include biblioteca ______.",
    "answer": [
      "cstring",
      "<cstring>",
      "#include <cstring>",
      "#include<cstring>"
    ],
    "explanation": "Funcțiile pentru șiruri de tip char[] (strcpy, strcat, strlen) sunt în biblioteca <b>cstring</b>.<br>Răspuns: cstring.",
    "points": 1
  },
  {
    "id": "bank-008-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Funcția ______ returnează lungimea unui șir de caractere memorat într-un tablou char.",
    "answer": [
      "strlen",
      "strlen()"
    ],
    "explanation": "Pentru tablouri char se folosește <code>strlen(s)</code>.<br>Răspuns: strlen.",
    "points": 1
  },
  {
    "id": "bank-008-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Lungimea unui șir S de tip string se determină prin apelul <code>S.______()</code>.",
    "answer": [
      "length",
      "size",
      "length()",
      "size()"
    ],
    "explanation": "Pentru tipul string: <code>S.length()</code> (se acceptă și <code>S.size()</code>).<br>Răspuns: length (sau size).",
    "points": 1
  },
  {
    "id": "bank-009-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_string",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Șirul \"Ion\" memorat într-un tablou <code>char P[10]</code> ocupă 4 componente, inclusiv caracterul '\\0'.",
    "answer": [
      "A"
    ],
    "explanation": "Calcule: 3 caractere ('I','o','n') + 1 terminator '\\0' = 4 componente.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-009-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_string",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Tabloul <code>char C[8]</code> poate memora un șir cu 8 caractere semnificative.",
    "answer": [
      "F"
    ],
    "explanation": "O componentă e rezervată pentru '\\0', deci cel mult 8 − 1 = 7 caractere semnificative.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-009-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_string",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Pentru utilizarea tipului string în program se include biblioteca &lt;string&gt;.",
    "answer": [
      "A"
    ],
    "explanation": "Tipul string este definit în biblioteca <code>&lt;string&gt;</code>.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-009-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_string",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Primul caracter al unui șir S de tip string se specifică prin S[1].",
    "answer": [
      "F"
    ],
    "explanation": "Caracterele unui string se numerotează de la 0, deci primul este S[0].<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-010-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_string",
    "type": "mcq",
    "prompt": "Câte caractere semnificative poate conține șirul memorat în declarația <code>char T[12];</code>?",
    "options": [
      "a) 11",
      "b) 12",
      "c) 13"
    ],
    "answer": [
      "a"
    ],
    "explanation": "Calcule: 12 − 1 = 11 (o componentă pentru '\\0').<br>Răspuns: a) 11.",
    "points": 1
  },
  {
    "id": "bank-010-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_string",
    "type": "mcq",
    "prompt": "Care instrucțiune citește un șir cu spații într-un tablou NP cu 30 de componente?",
    "options": [
      "a) cin>>NP;",
      "b) cin.getline(NP,30);",
      "c) getline(NP,30);"
    ],
    "answer": [
      "b"
    ],
    "explanation": "<code>cin&gt;&gt;</code> se oprește la primul spațiu; pentru tablou char cu spații se folosește <code>cin.getline(NP,30);</code><br>Răspuns: b).",
    "points": 1
  },
  {
    "id": "bank-010-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_string",
    "type": "mcq",
    "prompt": "Care apel returnează lungimea unui șir S de tip string?",
    "options": [
      "a) strlen(S);",
      "b) S.length();",
      "c) length(S);"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Pentru string: metoda <code>S.length()</code> (strlen e pentru char[]).<br>Răspuns: b).",
    "points": 1
  },
  {
    "id": "bank-010-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_string",
    "type": "mcq",
    "prompt": "Care este rezultatul expresiei <code>\"casa\" &lt; \"cast\"</code>, dacă ambele șiruri sunt de tip string?",
    "options": [
      "a) true",
      "b) false",
      "c) eroare"
    ],
    "answer": [
      "a"
    ],
    "explanation": "Comparare lexicografică: c=c, a=a, s=s, apoi 'a' (97) &lt; 't' (116) → adevărat.<br>Răspuns: a) true.",
    "points": 1
  },
  {
    "id": "bank-011-1",
    "source": "Banca de itemi teză, item 1",
    "topic": "cpp_string",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B (o explicație e în plus).<br>Elementul din coloana A: <b>1. string</b>",
    "options": [
      "a) tablou care poate memora cel mult 5 caractere semnificative",
      "b) tip predefinit pentru șiruri, fără indicarea lungimii maxime",
      "c) alipește șirul S2 la sfârșitul șirului S1",
      "d) returnează lungimea șirului S",
      "e) copiază șirul S2 în S1"
    ],
    "answer": [
      "b"
    ],
    "explanation": "string este tipul predefinit pentru șiruri, fără lungime maximă indicată.<br>Răspuns: 1–b (răspuns complet: 1–b; 2–a; 3–c; 4–d).",
    "points": 1
  },
  {
    "id": "bank-011-2",
    "source": "Banca de itemi teză, item 2",
    "topic": "cpp_string",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B (o explicație e în plus).<br>Elementul din coloana A: <b>2. <code>char T[6];</code></b>",
    "options": [
      "a) tablou care poate memora cel mult 5 caractere semnificative",
      "b) tip predefinit pentru șiruri, fără indicarea lungimii maxime",
      "c) alipește șirul S2 la sfârșitul șirului S1",
      "d) returnează lungimea șirului S",
      "e) copiază șirul S2 în S1"
    ],
    "answer": [
      "a"
    ],
    "explanation": "6 componente − 1 pentru '\\0' = cel mult 5 caractere semnificative.<br>Răspuns: 2–a (răspuns complet: 1–b; 2–a; 3–c; 4–d).",
    "points": 1
  },
  {
    "id": "bank-011-3",
    "source": "Banca de itemi teză, item 3",
    "topic": "cpp_string",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B (o explicație e în plus).<br>Elementul din coloana A: <b>3. <code>strcat(S1,S2)</code></b>",
    "options": [
      "a) tablou care poate memora cel mult 5 caractere semnificative",
      "b) tip predefinit pentru șiruri, fără indicarea lungimii maxime",
      "c) alipește șirul S2 la sfârșitul șirului S1",
      "d) returnează lungimea șirului S",
      "e) copiază șirul S2 în S1"
    ],
    "answer": [
      "c"
    ],
    "explanation": "strcat concatenează: alipește S2 la sfârșitul lui S1 (strcpy ar copia).<br>Răspuns: 3–c (răspuns complet: 1–b; 2–a; 3–c; 4–d).",
    "points": 1
  },
  {
    "id": "bank-011-4",
    "source": "Banca de itemi teză, item 4",
    "topic": "cpp_string",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B (o explicație e în plus).<br>Elementul din coloana A: <b>4. <code>strlen(S)</code></b>",
    "options": [
      "a) tablou care poate memora cel mult 5 caractere semnificative",
      "b) tip predefinit pentru șiruri, fără indicarea lungimii maxime",
      "c) alipește șirul S2 la sfârșitul șirului S1",
      "d) returnează lungimea șirului S",
      "e) copiază șirul S2 în S1"
    ],
    "answer": [
      "d"
    ],
    "explanation": "strlen returnează lungimea șirului S.<br>Răspuns: 4–d (răspuns complet: 1–b; 2–a; 3–c; 4–d).",
    "points": 1
  },
  {
    "id": "bank-012-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Tipul de date articol (înregistrare) se definește în limbajul C++ cu ajutorul cuvântului-cheie ______.",
    "answer": [
      "struct"
    ],
    "explanation": "În C++ articolul se definește cu <b>struct</b>.<br>Răspuns: struct.",
    "points": 1
  },
  {
    "id": "bank-012-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Spre deosebire de componentele unui tablou, câmpurile unui articol pot fi de tipuri ______.",
    "answer": [
      "diferite",
      "variate"
    ],
    "explanation": "Tabloul e omogen; câmpurile unui articol pot avea tipuri <b>diferite</b>.<br>Răspuns: diferite.",
    "points": 1
  },
  {
    "id": "bank-012-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Câmpul Pret al variabilei P de tip articol se specifică prin P___Pret (completează cu semnul potrivit).",
    "answer": [
      ".",
      "punct",
      "(punct)",
      ". (punct)"
    ],
    "explanation": "Referirea la câmp: variabilă + <b>punct</b> + câmp → <code>P.Pret</code>.<br>Răspuns: . (punct).",
    "points": 1
  },
  {
    "id": "bank-012-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>După acolada care încheie definiția unei structuri se scrie semnul ______.",
    "answer": [
      ";",
      "};",
      "punct și virgulă",
      "punct si virgula",
      "punct-și-virgulă"
    ],
    "explanation": "Definiția se încheie cu <code>};</code> – după acoladă urmează <b>punct și virgulă</b>.<br>Răspuns: ; (baremul: „}; – acoladă și punct și virgulă”).",
    "points": 1
  },
  {
    "id": "bank-013-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_articol",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Un câmp al unei structuri de tip struct poate avea tipul string.",
    "answer": [
      "A"
    ],
    "explanation": "Câmpurile pot fi de orice tip, inclusiv string.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-013-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_articol",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Toate câmpurile unei structuri de tip struct trebuie să aibă același tip.",
    "answer": [
      "F"
    ],
    "explanation": "Câmpurile pot avea tipuri diferite (aceasta e diferența față de tablou).<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-013-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_articol",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Dacă variabilele X și Y sunt de același tip struct, atribuirea <code>X=Y;</code> este corectă.",
    "answer": [
      "A"
    ],
    "explanation": "Variabilele de același tip struct se pot atribui direct; se copiază toate câmpurile.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-013-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_articol",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Referirea la un câmp se face prin numele câmpului urmat de numele variabilei, separate printr-un punct.",
    "answer": [
      "F"
    ],
    "explanation": "Ordinea este inversă: numele variabilei se scrie înaintea numelui câmpului, de ex. <code>P.Pret</code>.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-014-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_articol",
    "type": "mcq",
    "prompt": "Care dintre declarații definește corect o structură?",
    "options": [
      "a) struct Produs ( string Den; float Pret; );",
      "b) struct Produs = { string Den; float Pret; };",
      "c) struct Produs { string Den; float Pret; };"
    ],
    "answer": [
      "c"
    ],
    "explanation": "Sintaxa: <code>struct Nume { câmpuri; };</code> – fără „=” și cu acolade.<br>Răspuns: c).",
    "points": 1
  },
  {
    "id": "bank-014-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_articol",
    "type": "mcq",
    "prompt": "Cum se specifică câmpul Pret al variabilei P de tip Produs?",
    "options": [
      "a) Pret.P;",
      "b) P.Pret;",
      "c) P[Pret];"
    ],
    "answer": [
      "b"
    ],
    "explanation": "variabilă.câmp → <code>P.Pret</code>.<br>Răspuns: b).",
    "points": 1
  },
  {
    "id": "bank-014-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_articol",
    "type": "mcq",
    "prompt": "Pentru <code>Produs L[30];</code> prețul produsului al cincilea se specifică prin:",
    "options": [
      "a) L[5].Pret;",
      "b) L[4].Pret;",
      "c) L.Pret[4];"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Al cincilea element are indicele 5 − 1 = 4 → <code>L[4].Pret</code>.<br>Răspuns: b).",
    "points": 1
  },
  {
    "id": "bank-014-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_articol",
    "type": "mcq",
    "prompt": "Câte câmpuri are structura <code>struct Pct { double x, y; int z; };</code>?",
    "options": [
      "a) 2",
      "b) 3",
      "c) 1"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Câmpuri: x, y, z → 3.<br>Răspuns: b) 3.",
    "points": 1
  },
  {
    "id": "bank-015-1",
    "source": "Banca de itemi teză, item 1",
    "topic": "cpp_articol",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>1. record / struct</b>",
    "options": [
      "a) componentă a unui articol",
      "b) tip de date structurat, format din câmpuri de tipuri arbitrare",
      "c) permite referirea la câmpurile unui articol fără repetarea numelui variabilei",
      "d) referirea la câmpul Preț al variabilei P",
      "e) tip de date format din componente de același tip"
    ],
    "answer": [
      "b"
    ],
    "explanation": "struct definește un tip structurat format din câmpuri de tipuri arbitrare.<br>Răspuns: 1–b (elementul 3, instrucțiunea with, există doar în Pascal și se omite la C++).",
    "points": 1
  },
  {
    "id": "bank-015-2",
    "source": "Banca de itemi teză, item 2",
    "topic": "cpp_articol",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>2. câmp</b>",
    "options": [
      "a) componentă a unui articol",
      "b) tip de date structurat, format din câmpuri de tipuri arbitrare",
      "c) permite referirea la câmpurile unui articol fără repetarea numelui variabilei",
      "d) referirea la câmpul Preț al variabilei P",
      "e) tip de date format din componente de același tip"
    ],
    "answer": [
      "a"
    ],
    "explanation": "Câmpul este o componentă a unui articol.<br>Răspuns: 2–a (elementul 3, instrucțiunea with, există doar în Pascal și se omite la C++).",
    "points": 1
  },
  {
    "id": "bank-015-4",
    "source": "Banca de itemi teză, item 4",
    "topic": "cpp_articol",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>4. P.Pret</b>",
    "options": [
      "a) componentă a unui articol",
      "b) tip de date structurat, format din câmpuri de tipuri arbitrare",
      "c) permite referirea la câmpurile unui articol fără repetarea numelui variabilei",
      "d) referirea la câmpul Preț al variabilei P",
      "e) tip de date format din componente de același tip"
    ],
    "answer": [
      "d"
    ],
    "explanation": "P.Pret = referirea la câmpul Pret al variabilei P.<br>Răspuns: 4–d (elementul 3, instrucțiunea with, există doar în Pascal și se omite la C++).",
    "points": 1
  },
  {
    "id": "bank-016-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_multime",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>În limbajul C++, mulțimile pot fi reprezentate prin tablouri ______.",
    "answer": [
      "unidimensionale",
      "unidimensional"
    ],
    "explanation": "Elementele mulțimii se memorează într-un tablou <b>unidimensional</b> (vector).<br>Răspuns: unidimensionale.",
    "points": 1
  },
  {
    "id": "bank-016-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_multime",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Pe lângă tabloul în care sunt memorate elementele mulțimii, se declară o variabilă întreagă care memorează ______ curent de elemente.",
    "answer": [
      "numărul",
      "numarul",
      "număr",
      "numar"
    ],
    "explanation": "Ex.: <code>int A[30], nA;</code> – nA = <b>numărul</b> curent de elemente.<br>Răspuns: numărul.",
    "points": 1
  },
  {
    "id": "bank-016-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_multime",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>O altă metodă de reprezentare a mulțimilor se bazează pe utilizarea vectorilor ______.",
    "answer": [
      "caracteristici",
      "caracteristic"
    ],
    "explanation": "A doua metodă: <b>vectorii caracteristici</b> (componente 0/1).<br>Răspuns: caracteristici.",
    "points": 1
  },
  {
    "id": "bank-016-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_multime",
    "type": "numeric",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Componenta i a vectorului caracteristic are valoarea ______, dacă elementul respectiv al mulțimii universale aparține mulțimii.",
    "answer": [
      "1"
    ],
    "explanation": "Vectorul caracteristic: 1 = elementul aparține mulțimii, 0 = nu aparține.<br>Răspuns: 1.",
    "points": 1
  },
  {
    "id": "bank-017-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_multime",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Elementele unei mulțimi sunt distincte, iar ordinea lor nu are importanță.",
    "answer": [
      "A"
    ],
    "explanation": "Aceasta este chiar definiția mulțimii.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-017-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_multime",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Tabloul <code>int A[20];</code> poate memora o mulțime cu cel mult 20 de elemente.",
    "answer": [
      "A"
    ],
    "explanation": "Tabloul are 20 de componente, deci cel mult 20 de elemente.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-017-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_multime",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Pentru U={1,2,3,4,5} și A={2,4}, vectorul caracteristic al mulțimii A este (1,0,1,0,1).",
    "answer": [
      "F"
    ],
    "explanation": "Pentru fiecare element din U: 1∉A→0, 2∈A→1, 3∉A→0, 4∈A→1, 5∉A→0. Vectorul este (0,1,0,1,0).<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-017-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_multime",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Numărul de componente ale vectorului caracteristic este egal cu numărul de elemente ale mulțimii universale.",
    "answer": [
      "A"
    ],
    "explanation": "Vectorul caracteristic are câte o componentă pentru fiecare element al lui U.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-018-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_multime",
    "type": "mcq",
    "prompt": "Cum se declară o mulțime de cel mult 30 de numere întregi, reprezentată prin tablou?",
    "options": [
      "a) int A[30], nA;",
      "b) set A[30];",
      "c) int A(30);"
    ],
    "answer": [
      "a"
    ],
    "explanation": "Tablou de 30 de componente + variabila nA pentru numărul de elemente.<br>Răspuns: a).",
    "points": 1
  },
  {
    "id": "bank-018-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_multime",
    "type": "mcq",
    "prompt": "Care este vectorul caracteristic al mulțimii A={1,3} față de universul U={1,2,3,4}?",
    "options": [
      "a) (1,0,1,0)",
      "b) (0,1,0,1)",
      "c) (1,1,1,0)"
    ],
    "answer": [
      "a"
    ],
    "explanation": "1∈A→1, 2∉A→0, 3∈A→1, 4∉A→0 → (1,0,1,0).<br>Răspuns: a).",
    "points": 1
  },
  {
    "id": "bank-018-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_multime",
    "type": "mcq",
    "prompt": "Care este intersecția mulțimilor A={1,3,5} și B={3,4,5}?",
    "options": [
      "a) {1,3,4,5}",
      "b) {3,5}",
      "c) {1}"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Elementele comune: 3 și 5.<br>Răspuns: b) {3,5}.",
    "points": 1
  },
  {
    "id": "bank-018-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_multime",
    "type": "mcq",
    "prompt": "Câte componente are vectorul caracteristic pentru universul U={0,1,2,...,99}?",
    "options": [
      "a) 99",
      "b) 100",
      "c) 101"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Calcule: de la 0 la 99 sunt 99 − 0 + 1 = 100 de elemente → 100 de componente.<br>Răspuns: b) 100.",
    "points": 1
  },
  {
    "id": "bank-019-1",
    "source": "Banca de itemi teză, item 1",
    "topic": "cpp_multime",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>1. nA</b>",
    "options": [
      "a) numărul curent de elemente ale mulțimii A",
      "b) tablou ale cărui componente sunt 0 sau 1, în funcție de apartenența elementelor universului la mulțime",
      "c) mulțimea care conține toate elementele din care pot fi formate mulțimile prelucrate",
      "d) tablou care poate memora cel mult 20 de elemente ale unei mulțimi",
      "e) variabilă care contorizează iterațiile unui ciclu"
    ],
    "answer": [
      "a"
    ],
    "explanation": "nA memorează numărul curent de elemente ale mulțimii A.<br>Răspuns: 1–a (răspuns complet: 1–a; 2–b; 3–c; 4–d).",
    "points": 1
  },
  {
    "id": "bank-019-2",
    "source": "Banca de itemi teză, item 2",
    "topic": "cpp_multime",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>2. vector caracteristic</b>",
    "options": [
      "a) numărul curent de elemente ale mulțimii A",
      "b) tablou ale cărui componente sunt 0 sau 1, în funcție de apartenența elementelor universului la mulțime",
      "c) mulțimea care conține toate elementele din care pot fi formate mulțimile prelucrate",
      "d) tablou care poate memora cel mult 20 de elemente ale unei mulțimi",
      "e) variabilă care contorizează iterațiile unui ciclu"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Vectorul caracteristic are componente 0/1 după apartenența elementelor lui U la mulțime.<br>Răspuns: 2–b (răspuns complet: 1–a; 2–b; 3–c; 4–d).",
    "points": 1
  },
  {
    "id": "bank-019-3",
    "source": "Banca de itemi teză, item 3",
    "topic": "cpp_multime",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>3. mulțime universală</b>",
    "options": [
      "a) numărul curent de elemente ale mulțimii A",
      "b) tablou ale cărui componente sunt 0 sau 1, în funcție de apartenența elementelor universului la mulțime",
      "c) mulțimea care conține toate elementele din care pot fi formate mulțimile prelucrate",
      "d) tablou care poate memora cel mult 20 de elemente ale unei mulțimi",
      "e) variabilă care contorizează iterațiile unui ciclu"
    ],
    "answer": [
      "c"
    ],
    "explanation": "Mulțimea universală conține toate elementele din care se formează mulțimile.<br>Răspuns: 3–c (răspuns complet: 1–a; 2–b; 3–c; 4–d).",
    "points": 1
  },
  {
    "id": "bank-019-4",
    "source": "Banca de itemi teză, item 4",
    "topic": "cpp_multime",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>4. <code>int A[20];</code></b>",
    "options": [
      "a) numărul curent de elemente ale mulțimii A",
      "b) tablou ale cărui componente sunt 0 sau 1, în funcție de apartenența elementelor universului la mulțime",
      "c) mulțimea care conține toate elementele din care pot fi formate mulțimile prelucrate",
      "d) tablou care poate memora cel mult 20 de elemente ale unei mulțimi",
      "e) variabilă care contorizează iterațiile unui ciclu"
    ],
    "answer": [
      "d"
    ],
    "explanation": "Tablou cu 20 de componente → cel mult 20 de elemente ale mulțimii.<br>Răspuns: 4–d (răspuns complet: 1–a; 2–b; 3–c; 4–d).",
    "points": 1
  },
  {
    "id": "bank-020-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_fisiere",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Pentru prelucrarea fișierelor în limbajul C++, în program se include biblioteca ______.",
    "answer": [
      "fstream",
      "<fstream>",
      "#include <fstream>",
      "#include<fstream>"
    ],
    "explanation": "Fluxurile pentru fișiere (ifstream, ofstream) sunt în <b>fstream</b>.<br>Răspuns: fstream.",
    "points": 1
  },
  {
    "id": "bank-020-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_fisiere",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Un fișier text deschis pentru citire se declară printr-o instrucțiune de forma <code>______ f(\"date.txt\");</code>",
    "answer": [
      "ifstream"
    ],
    "explanation": "Citire = input file stream → <b>ifstream</b>.<br>Răspuns: ifstream.",
    "points": 1
  },
  {
    "id": "bank-020-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_fisiere",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Sfârșitul unui fișier este semnalat de funcția ______().",
    "answer": [
      "eof",
      "f.eof",
      "eof()",
      "f.eof()"
    ],
    "explanation": "End Of File → <code>f.eof()</code>.<br>Răspuns: eof.",
    "points": 1
  },
  {
    "id": "bank-020-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_fisiere",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>La terminarea prelucrării, fișierul se închide prin apelul <code>f.______()</code>.",
    "answer": [
      "close",
      "close()"
    ],
    "explanation": "Închiderea: <code>f.close();</code><br>Răspuns: close.",
    "points": 1
  },
  {
    "id": "bank-021-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_fisiere",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Accesul la componentele unui fișier text este secvențial.",
    "answer": [
      "A"
    ],
    "explanation": "Fișierul text se citește/scrie de la început spre sfârșit, componentă după componentă.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-021-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_fisiere",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Operatorul &gt;&gt; citește și caracterele albe (spațiu, sfârșit de linie).",
    "answer": [
      "F"
    ],
    "explanation": "Operatorul &gt;&gt; ignoră (sare peste) caracterele albe; ele se citesc cu get().<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-021-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_fisiere",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Elementul EOL (sfârșit de linie) se reprezintă în C++ prin caracterul escape '\\n'.",
    "answer": [
      "A"
    ],
    "explanation": "Sfârșitul de linie este '\\n'.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-021-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_fisiere",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Lungimea liniilor unui fișier text este fixă.",
    "answer": [
      "F"
    ],
    "explanation": "Liniile unui fișier text au lungime variabilă.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-022-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_fisiere",
    "type": "mcq",
    "prompt": "Care instrucțiune deschide fișierul date.txt pentru scriere?",
    "options": [
      "a) ifstream f(\"date.txt\");",
      "b) ofstream f(\"date.txt\");",
      "c) fstream f(date.txt);"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Scriere = output → <code>ofstream</code>; numele fișierului între ghilimele.<br>Răspuns: b).",
    "points": 1
  },
  {
    "id": "bank-022-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_fisiere",
    "type": "mcq",
    "prompt": "Care apel citește o linie întreagă, inclusiv spațiile, într-un tablou s de caractere?",
    "options": [
      "a) f.get(s);",
      "b) f>>s;",
      "c) f.getline(s,80);"
    ],
    "answer": [
      "c"
    ],
    "explanation": "getline citește linia întreagă cu spații; &gt;&gt; se oprește la spațiu.<br>Răspuns: c) f.getline(s,80);",
    "points": 1
  },
  {
    "id": "bank-022-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_fisiere",
    "type": "mcq",
    "prompt": "Funcția <code>f.eof()</code> întoarce o valoare diferită de 0, dacă:",
    "options": [
      "a) poziția curentă indică sfârșitul fișierului",
      "b) fișierul nu există",
      "c) a fost citită o linie"
    ],
    "answer": [
      "a"
    ],
    "explanation": "eof() devine adevărată când s-a ajuns la sfârșitul fișierului.<br>Răspuns: a).",
    "points": 1
  },
  {
    "id": "bank-022-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_fisiere",
    "type": "mcq",
    "prompt": "La ce nivel se prelucrează fișierul, dacă datele se citesc cu operatorul &gt;&gt;?",
    "options": [
      "a) la nivel de lexeme",
      "b) la nivel de linii",
      "c) la nivel de caractere albe"
    ],
    "answer": [
      "a"
    ],
    "explanation": "&gt;&gt; citește lexeme (cuvinte/numere separate de caractere albe).<br>Răspuns: a) la nivel de lexeme.",
    "points": 1
  },
  {
    "id": "bank-023-1",
    "source": "Banca de itemi teză, item 1",
    "topic": "cpp_fisiere",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>1. ifstream</b>",
    "options": [
      "a) flux utilizat pentru citirea dintr-un fișier",
      "b) flux utilizat pentru scrierea într-un fișier",
      "c) funcție care citește un singur caracter, inclusiv cele albe",
      "d) funcție care citește o linie întreagă",
      "e) funcție care închide fișierul"
    ],
    "answer": [
      "a"
    ],
    "explanation": "ifstream = input file stream, pentru citire.<br>Răspuns: 1–a (răspuns complet: 1–a; 2–b; 3–c; 4–d).",
    "points": 1
  },
  {
    "id": "bank-023-2",
    "source": "Banca de itemi teză, item 2",
    "topic": "cpp_fisiere",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>2. ofstream</b>",
    "options": [
      "a) flux utilizat pentru citirea dintr-un fișier",
      "b) flux utilizat pentru scrierea într-un fișier",
      "c) funcție care citește un singur caracter, inclusiv cele albe",
      "d) funcție care citește o linie întreagă",
      "e) funcție care închide fișierul"
    ],
    "answer": [
      "b"
    ],
    "explanation": "ofstream = output file stream, pentru scriere.<br>Răspuns: 2–b (răspuns complet: 1–a; 2–b; 3–c; 4–d).",
    "points": 1
  },
  {
    "id": "bank-023-3",
    "source": "Banca de itemi teză, item 3",
    "topic": "cpp_fisiere",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>3. get()</b>",
    "options": [
      "a) flux utilizat pentru citirea dintr-un fișier",
      "b) flux utilizat pentru scrierea într-un fișier",
      "c) funcție care citește un singur caracter, inclusiv cele albe",
      "d) funcție care citește o linie întreagă",
      "e) funcție care închide fișierul"
    ],
    "answer": [
      "c"
    ],
    "explanation": "get() citește un singur caracter, inclusiv spații și '\\n'.<br>Răspuns: 3–c (răspuns complet: 1–a; 2–b; 3–c; 4–d).",
    "points": 1
  },
  {
    "id": "bank-023-4",
    "source": "Banca de itemi teză, item 4",
    "topic": "cpp_fisiere",
    "type": "mcq",
    "prompt": "Stabilește corespondența dintre elementul din coloana A și explicația din coloana B.<br>Elementul din coloana A: <b>4. getline()</b>",
    "options": [
      "a) flux utilizat pentru citirea dintr-un fișier",
      "b) flux utilizat pentru scrierea într-un fișier",
      "c) funcție care citește un singur caracter, inclusiv cele albe",
      "d) funcție care citește o linie întreagă",
      "e) funcție care închide fișierul"
    ],
    "answer": [
      "d"
    ],
    "explanation": "getline() citește o linie întreagă.<br>Răspuns: 4–d (răspuns complet: 1–a; 2–b; 3–c; 4–d).",
    "points": 1
  },
  {
    "id": "bank-024-A",
    "source": "Banca de itemi teză, item A",
    "topic": "info_teorie",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Mulțimea valorilor pe care le poate lua o sursă de informație se numește mulțimea mesajelor ______.",
    "answer": [
      "posibile"
    ],
    "explanation": "Valorile pe care le poate lua sursa = mulțimea mesajelor <b>posibile</b>.<br>Răspuns: posibile.",
    "points": 1
  },
  {
    "id": "bank-024-B",
    "source": "Banca de itemi teză, item B",
    "topic": "info_teorie",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Mesajele se transmit de la sursă la destinatar printr-un mediu fizic, numit ______ de transmisie.",
    "answer": [
      "canal"
    ],
    "explanation": "Mediul fizic prin care circulă mesajele este <b>canalul</b> de transmisie.<br>Răspuns: canal.",
    "points": 1
  },
  {
    "id": "bank-024-C",
    "source": "Banca de itemi teză, item C",
    "topic": "info_teorie",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Zgomotele din mediul fizic, numite perturbații, pot ______ mesajele transmise.",
    "answer": [
      "altera",
      "deforma",
      "modifica"
    ],
    "explanation": "Perturbațiile pot <b>altera</b> (deforma, modifica) mesajele.<br>Răspuns: altera (deforma, modifica).",
    "points": 1
  },
  {
    "id": "bank-024-D",
    "source": "Banca de itemi teză, item D",
    "topic": "info_cantitate",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Cantitatea de informație a unei surse cu n mesaje posibile echiprobabile se determină prin relația I = ______ (biți).",
    "answer": [
      "log2 n",
      "log2n",
      "log2(n)",
      "log₂ n",
      "log₂n",
      "log₂(n)",
      "log 2 n"
    ],
    "explanation": "Formula: I = log<sub>2</sub>n (biți).<br>Răspuns: log<sub>2</sub>n (scrie „log2 n”).",
    "points": 1
  },
  {
    "id": "bank-025-A",
    "source": "Banca de itemi teză, item A",
    "topic": "info_cantitate",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Un bit este cantitatea de informație din mesajul unei surse cu numai două mesaje posibile.",
    "answer": [
      "A"
    ],
    "explanation": "Formula: I = log<sub>2</sub>n.<br>Calcule: I = log<sub>2</sub>2 = 1 bit.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-025-B",
    "source": "Banca de itemi teză, item B",
    "topic": "info_cantitate",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Cantitatea de informație a unui mesaj al unei surse cu 8 mesaje posibile este egală cu 4 biți.",
    "answer": [
      "F"
    ],
    "explanation": "Formula: I = log<sub>2</sub>n.<br>Calcule: I = log<sub>2</sub>8 = 3 biți (2<sup>3</sup> = 8).<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-025-C",
    "source": "Banca de itemi teză, item C",
    "topic": "info_cantitate",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>1 Kbit este egal cu 1 024 de biți.",
    "answer": [
      "A"
    ],
    "explanation": "1 Kbit = 2<sup>10</sup> biți = 1024 biți.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-025-D",
    "source": "Banca de itemi teză, item D",
    "topic": "info_cantitate",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Canalul de transmisie nu poate fi afectat de perturbații.",
    "answer": [
      "F"
    ],
    "explanation": "Perturbațiile (zgomotele) din mediul fizic pot altera mesajele din canal.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-026-A",
    "source": "Banca de itemi teză, item A",
    "topic": "info_codificare",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Un element al unei mulțimi finite de obiecte care se pot distinge se numește ______.",
    "answer": [
      "semn"
    ],
    "explanation": "Elementul unui alfabet (mulțime finită de obiecte distincte) se numește <b>semn</b>.<br>Răspuns: semn.",
    "points": 1
  },
  {
    "id": "bank-026-B",
    "source": "Banca de itemi teză, item B",
    "topic": "info_codificare",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Un alfabet format din numai două semne se numește alfabet ______.",
    "answer": [
      "binar"
    ],
    "explanation": "Două semne (0 și 1) → alfabet <b>binar</b>.<br>Răspuns: binar.",
    "points": 1
  },
  {
    "id": "bank-026-C",
    "source": "Banca de itemi teză, item C",
    "topic": "info_codificare",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Mulțimea cuvintelor binare m-poziționale conține ______ cuvinte distincte.",
    "answer": [
      "2^m",
      "2**m",
      "2 la puterea m",
      "2m",
      "2ᵐ"
    ],
    "explanation": "Formula: numărul de cuvinte = 2<sup>m</sup> (fiecare din cele m poziții poate fi 0 sau 1).<br>Răspuns: 2<sup>m</sup> (scrie „2^m”).",
    "points": 1
  },
  {
    "id": "bank-026-D",
    "source": "Banca de itemi teză, item D",
    "topic": "info_codificare",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Regula de transformare a mesajelor în cuvinte se numește ______.",
    "answer": [
      "cod"
    ],
    "explanation": "Regula de transformare a mesajelor în cuvinte este <b>codul</b>.<br>Răspuns: cod.",
    "points": 1
  },
  {
    "id": "bank-027-A",
    "source": "Banca de itemi teză, item A",
    "topic": "info_codificare",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Cifrele zecimale 0, 1, 2, …, 9 formează un alfabet binar.",
    "answer": [
      "F"
    ],
    "explanation": "Alfabetul binar are doar 2 semne; cifrele zecimale sunt 10 semne.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-027-B",
    "source": "Banca de itemi teză, item B",
    "topic": "info_codificare",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Operația inversă codificării se numește decodificare.",
    "answer": [
      "A"
    ],
    "explanation": "Decodificarea transformă cuvintele înapoi în mesaje.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-027-C",
    "source": "Banca de itemi teză, item C",
    "topic": "info_codificare",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Cu ajutorul unui cod 3-pozițional pot fi codificate cel mult 8 mesaje distincte.",
    "answer": [
      "A"
    ],
    "explanation": "Formula: 2<sup>m</sup>.<br>Calcule: 2<sup>3</sup> = 8.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-027-D",
    "source": "Banca de itemi teză, item D",
    "topic": "info_codificare",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Pentru codificarea a 20 de mesaje cu un cod pozițional este suficientă lungimea m = 4 a cuvintelor.",
    "answer": [
      "F"
    ],
    "explanation": "Formula: m = log<sub>2</sub>n (rotunjit în sus).<br>Calcule: 2<sup>4</sup> = 16 &lt; 20 ≤ 2<sup>5</sup> = 32, deci m = 5.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-028-A",
    "source": "Banca de itemi teză, item A",
    "topic": "info_codificare",
    "type": "tf",
    "prompt": "Se cunoaște că echivalentul zecimal al caracterului 'A' în codul ASCII este 65, al lui 'a' este 97, al lui '0' este 48; literele și cifrele au echivalente zecimale consecutive.<br>Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Codul ASCII este 7-pozițional și include 2<sup>7</sup> = 128 de simboluri.",
    "answer": [
      "A"
    ],
    "explanation": "Formula: 2<sup>m</sup>.<br>Calcule: 2<sup>7</sup> = 128.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-028-B",
    "source": "Banca de itemi teză, item B",
    "topic": "info_codificare",
    "type": "tf",
    "prompt": "Se cunoaște că echivalentul zecimal al caracterului 'A' în codul ASCII este 65, al lui 'a' este 97, al lui '0' este 48; literele și cifrele au echivalente zecimale consecutive.<br>Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Literele mici au în tabelul ASCII echivalente zecimale mai mici decât literele mari.",
    "answer": [
      "F"
    ],
    "explanation": "'a' = 97 &gt; 'A' = 65: literele mici au echivalente mai mari.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-028-C",
    "source": "Banca de itemi teză, item C",
    "topic": "info_codificare",
    "type": "tf",
    "prompt": "Se cunoaște că echivalentul zecimal al caracterului 'A' în codul ASCII este 65, al lui 'a' este 97, al lui '0' este 48; literele și cifrele au echivalente zecimale consecutive.<br>Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Echivalentul zecimal al caracterului 'D' este 68.",
    "answer": [
      "A"
    ],
    "explanation": "Calcule: 'D' = 'A' + 3 = 65 + 3 = 68.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-028-D",
    "source": "Banca de itemi teză, item D",
    "topic": "info_codificare",
    "type": "tf",
    "prompt": "Se cunoaște că echivalentul zecimal al caracterului 'A' în codul ASCII este 65, al lui 'a' este 97, al lui '0' este 48; literele și cifrele au echivalente zecimale consecutive.<br>Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Echivalentul zecimal al caracterului '9' este 58.",
    "answer": [
      "F"
    ],
    "explanation": "Calcule: '9' = '0' + 9 = 48 + 9 = 57.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-029-A",
    "source": "Banca de itemi teză, item A",
    "topic": "info_codificare",
    "type": "numeric",
    "prompt": "Se cunosc: 'A' = 65, 'a' = 97, '0' = 48 (echivalente zecimale ASCII); literele și cifrele au coduri consecutive. Scrie valoarea expresiei:<br><code>int('E')</code> = ?",
    "answer": [
      "69"
    ],
    "explanation": "Calcule: 'E' = 'A' + 4 = 65 + 4 = 69.<br>Răspuns: 69.",
    "points": 1
  },
  {
    "id": "bank-029-B",
    "source": "Banca de itemi teză, item B",
    "topic": "info_codificare",
    "type": "short",
    "prompt": "Se cunosc: 'A' = 65, 'a' = 97, '0' = 48 (echivalente zecimale ASCII); literele și cifrele au coduri consecutive. Scrie valoarea expresiei:<br><code>char(100)</code> = ?",
    "answer": [
      "d",
      "'d'"
    ],
    "explanation": "Calcule: 100 − 97 = 3 → a treia literă după 'a': a(97), b(98), c(99), d(100).<br>Răspuns: d.",
    "points": 1
  },
  {
    "id": "bank-029-C",
    "source": "Banca de itemi teză, item C",
    "topic": "info_codificare",
    "type": "numeric",
    "prompt": "Se cunosc: 'A' = 65, 'a' = 97, '0' = 48 (echivalente zecimale ASCII); literele și cifrele au coduri consecutive. Scrie valoarea expresiei:<br><code>int('c') - int('a')</code> = ?",
    "answer": [
      "2"
    ],
    "explanation": "Calcule: 99 − 97 = 2.<br>Răspuns: 2.",
    "points": 1
  },
  {
    "id": "bank-029-D",
    "source": "Banca de itemi teză, item D",
    "topic": "info_codificare",
    "type": "short",
    "prompt": "Se cunosc: 'A' = 65, 'a' = 97, '0' = 48 (echivalente zecimale ASCII); literele și cifrele au coduri consecutive. Scrie valoarea expresiei:<br><code>char('A' + 3)</code> = ?",
    "answer": [
      "D",
      "'D'"
    ],
    "explanation": "Calcule: 65 + 3 = 68 → 'D'. (Atenție: majusculă!)<br>Răspuns: D.",
    "points": 1
  },
  {
    "id": "bank-030-A",
    "source": "Banca de itemi teză, item A",
    "topic": "info_sunet",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>O sursă cu mesaje continue este definită printr-o variabilă S care poate lua orice valoare dintr-un anumit interval [s<sub>min</sub>, s<sub>max</sub>].",
    "answer": [
      "A"
    ],
    "explanation": "Aceasta este definiția sursei cu mesaje continue.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-030-B",
    "source": "Banca de itemi teză, item B",
    "topic": "info_sunet",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Operația de transformare a mesajului continuu în eșantioane se numește cuantificare.",
    "answer": [
      "F"
    ],
    "explanation": "Operația se numește <b>eșantionare</b> (discretizare în timp); cuantificarea este rotunjirea valorilor eșantioanelor.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-030-C",
    "source": "Banca de itemi teză, item C",
    "topic": "info_sunet",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Valorile prestabilite s<sub>1</sub>, s<sub>2</sub>, …, s<sub>n</sub>, la care se rotunjesc valorile eșantioanelor, se numesc cuante.",
    "answer": [
      "A"
    ],
    "explanation": "Valorile prestabilite de rotunjire sunt cuantele.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-030-D",
    "source": "Banca de itemi teză, item D",
    "topic": "info_sunet",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Mărimea Δs se numește perioada de eșantionare.",
    "answer": [
      "F"
    ],
    "explanation": "Δs este pasul (intervalul) de cuantificare; perioada de eșantionare este Δt.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-031-A",
    "source": "Banca de itemi teză, item A",
    "topic": "info_imagine",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Imaginea este împărțită în microzone (puncte sau pixeli), descompunerea realizându-se cu ajutorul rastrului.",
    "answer": [
      "A"
    ],
    "explanation": "Rastrul împarte imaginea în microzone (pixeli).<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-031-B",
    "source": "Banca de itemi teză, item B",
    "topic": "info_imagine",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Descompunerea imaginii în microzone reprezintă o procedură de discretizare în timp.",
    "answer": [
      "F"
    ],
    "explanation": "Este o procedură de discretizare <b>în spațiu</b>.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-031-C",
    "source": "Banca de itemi teză, item C",
    "topic": "info_imagine",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Cantitatea de informație dintr-o imagine monocromă se determină cu relația I = 3 · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n.",
    "answer": [
      "F"
    ],
    "explanation": "Formula pentru imagine monocromă: I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n; factorul 3 apare la imaginea color.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-031-D",
    "source": "Banca de itemi teză, item D",
    "topic": "info_imagine",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Imaginile pot fi digitizate (discretizate și cuantizate) cu ajutorul scanerului.",
    "answer": [
      "A"
    ],
    "explanation": "Scanerul discretizează imaginea (microzone) și cuantifică luminanța fiecărei microzone.<br>Răspuns: A.<br><i>Notă: în documentul oficial lipsește începutul enunțului D („… pot fi digitizate …”); subiectul „Imaginile” a fost completat după sens.</i>",
    "points": 1
  },
  {
    "id": "bank-032-a1",
    "source": "Banca de itemi teză, item 32 a (lungimea)",
    "topic": "info_codificare",
    "type": "numeric",
    "prompt": "O galerie conține 100 de imagini. Imaginile au fost codificate cu ajutorul cuvintelor binare de lungime minimă. S-a constatat că dintre aceste cuvinte binare câteva nu au fost utilizate pentru codificare.<br>a) Determină lungimea minimă a cuvintelor binare.",
    "answer": [
      "7"
    ],
    "explanation": "Formula: m = log<sub>2</sub>n; cuvinte neutilizate = 2<sup>m</sup> − n.<br>Calcule: 2<sup>6</sup> = 64 &lt; 100 ≤ 2<sup>7</sup> = 128, deci m = 7; 128 − 100 = 28.<br>Răspuns: lungimea 7.",
    "points": 2
  },
  {
    "id": "bank-032-a2",
    "source": "Banca de itemi teză, item 32 a (cuvinte neutilizate)",
    "topic": "info_codificare",
    "type": "numeric",
    "prompt": "O galerie conține 100 de imagini. Imaginile au fost codificate cu ajutorul cuvintelor binare de lungime minimă. S-a constatat că dintre aceste cuvinte binare câteva nu au fost utilizate pentru codificare.<br>a) Determină numărul total de cuvinte binare care NU au fost utilizate pentru codificare.",
    "answer": [
      "28"
    ],
    "explanation": "Formula: m = log<sub>2</sub>n; cuvinte neutilizate = 2<sup>m</sup> − n.<br>Calcule: 2<sup>6</sup> = 64 &lt; 100 ≤ 2<sup>7</sup> = 128, deci m = 7; 128 − 100 = 28.<br>Răspuns: 28 de cuvinte neutilizate.",
    "points": 2
  },
  {
    "id": "bank-032-b",
    "source": "Banca de itemi teză, item b",
    "topic": "info_imagine",
    "type": "numeric",
    "prompt": "O imagine din galerie este o fotografie digitală monocromă cu dimensiunea de 128 × 64 pixeli și 64 de niveluri de luminanță. Determină cantitatea de informație din imagine în KiloOcteți (KB).",
    "answer": [
      "6"
    ],
    "explanation": "Formula: I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n.<br>Calcule: I = 128 · 64 · log<sub>2</sub>64 = 128 · 64 · 6 = 49 152 biți = 49 152 : 8 = 6 144 octeți = 6 144 : 1 024 = 6 KB.<br>Răspuns: 6 KB.",
    "points": 5
  },
  {
    "id": "bank-033-A",
    "source": "Banca de itemi teză, item A",
    "topic": "info_transmitere",
    "type": "tf",
    "prompt": "Figura 1 reprezintă cuvântul binar <b>100110101</b> prin trei tipuri de semnale:<br>• semnalul a): o linie care stă la nivel <i>sus</i> pe durata fiecărui 1 și la nivel <i>jos</i> pe durata fiecărui 0 (două niveluri de tensiune);<br>• semnalul b): un impuls (dreptunghi în sus) pentru fiecare 1, iar pentru fiecare 0 linia rămâne la zero (fără impuls);<br>• semnalul c): un impuls în sus pentru fiecare 1 și un impuls în jos (negativ) pentru fiecare 0.<br>Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Semnalul a) reprezintă informația prin niveluri de tensiune.",
    "answer": [
      "A"
    ],
    "explanation": "În a) 1 = nivel înalt, 0 = nivel jos: informația e dată de nivelul tensiunii.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-033-B",
    "source": "Banca de itemi teză, item B",
    "topic": "info_transmitere",
    "type": "tf",
    "prompt": "Figura 1 reprezintă cuvântul binar <b>100110101</b> prin trei tipuri de semnale:<br>• semnalul a): o linie care stă la nivel <i>sus</i> pe durata fiecărui 1 și la nivel <i>jos</i> pe durata fiecărui 0 (două niveluri de tensiune);<br>• semnalul b): un impuls (dreptunghi în sus) pentru fiecare 1, iar pentru fiecare 0 linia rămâne la zero (fără impuls);<br>• semnalul c): un impuls în sus pentru fiecare 1 și un impuls în jos (negativ) pentru fiecare 0.<br>Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>În semnalul b) cifra 0 este reprezentată printr-un impuls.",
    "answer": [
      "F"
    ],
    "explanation": "În b) cifra 0 corespunde absenței impulsului; impulsul reprezintă cifra 1.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-033-C",
    "source": "Banca de itemi teză, item C",
    "topic": "info_transmitere",
    "type": "tf",
    "prompt": "Figura 1 reprezintă cuvântul binar <b>100110101</b> prin trei tipuri de semnale:<br>• semnalul a): o linie care stă la nivel <i>sus</i> pe durata fiecărui 1 și la nivel <i>jos</i> pe durata fiecărui 0 (două niveluri de tensiune);<br>• semnalul b): un impuls (dreptunghi în sus) pentru fiecare 1, iar pentru fiecare 0 linia rămâne la zero (fără impuls);<br>• semnalul c): un impuls în sus pentru fiecare 1 și un impuls în jos (negativ) pentru fiecare 0.<br>Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>În semnalul c) cifra 0 este reprezentată printr-un impuls negativ.",
    "answer": [
      "A"
    ],
    "explanation": "În c) 1 = impuls pozitiv, 0 = impuls negativ.<br>Răspuns: A.",
    "points": 1
  },
  {
    "id": "bank-033-D",
    "source": "Banca de itemi teză, item D",
    "topic": "info_transmitere",
    "type": "tf",
    "prompt": "Figura 1 reprezintă cuvântul binar <b>100110101</b> prin trei tipuri de semnale:<br>• semnalul a): o linie care stă la nivel <i>sus</i> pe durata fiecărui 1 și la nivel <i>jos</i> pe durata fiecărui 0 (două niveluri de tensiune);<br>• semnalul b): un impuls (dreptunghi în sus) pentru fiecare 1, iar pentru fiecare 0 linia rămâne la zero (fără impuls);<br>• semnalul c): un impuls în sus pentru fiecare 1 și un impuls în jos (negativ) pentru fiecare 0.<br>Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Semnalele din figura 1 sunt semnale continue.",
    "answer": [
      "F"
    ],
    "explanation": "Parametrul informațional ia un număr finit de valori → semnale <b>discrete</b>.<br>Răspuns: F.",
    "points": 1
  },
  {
    "id": "bank-034-A",
    "source": "Banca de itemi teză, item A",
    "topic": "info_transmitere",
    "type": "short",
    "prompt": "Schema unui sistem de transmitere a informației (descrisă în cuvinte):<br>Sursă →(mesaje)→ <b>[A]</b> →(semnale discrete)→ <b>[B]</b> →(semnale continue)→ Mediul fizic (asupra lui acționează perturbațiile) →(semnale continue)→ <b>[C]</b> →(semnale discrete)→ <b>[D]</b> →(mesaje)→ Destinatar.<br>Scrie denumirea componentei <b>A</b>.",
    "answer": [
      "codificator",
      "codificatorul"
    ],
    "explanation": "Transformă mesajele în cuvinte binare (semnale discrete) → <b>codificator</b>.<br>Răspuns: codificator.<br>Schema completă: Sursă → Codificator → Modulator → Mediul fizic → Demodulator → Decodificator → Destinatar.",
    "points": 1
  },
  {
    "id": "bank-034-B",
    "source": "Banca de itemi teză, item B",
    "topic": "info_transmitere",
    "type": "short",
    "prompt": "Schema unui sistem de transmitere a informației (descrisă în cuvinte):<br>Sursă →(mesaje)→ <b>[A]</b> →(semnale discrete)→ <b>[B]</b> →(semnale continue)→ Mediul fizic (asupra lui acționează perturbațiile) →(semnale continue)→ <b>[C]</b> →(semnale discrete)→ <b>[D]</b> →(mesaje)→ Destinatar.<br>Scrie denumirea componentei <b>B</b>.",
    "answer": [
      "modulator",
      "modulatorul"
    ],
    "explanation": "Transformă semnalele discrete în semnale continue → <b>modulator</b>.<br>Răspuns: modulator.<br>Schema completă: Sursă → Codificator → Modulator → Mediul fizic → Demodulator → Decodificator → Destinatar.",
    "points": 1
  },
  {
    "id": "bank-034-C",
    "source": "Banca de itemi teză, item C",
    "topic": "info_transmitere",
    "type": "short",
    "prompt": "Schema unui sistem de transmitere a informației (descrisă în cuvinte):<br>Sursă →(mesaje)→ <b>[A]</b> →(semnale discrete)→ <b>[B]</b> →(semnale continue)→ Mediul fizic (asupra lui acționează perturbațiile) →(semnale continue)→ <b>[C]</b> →(semnale discrete)→ <b>[D]</b> →(mesaje)→ Destinatar.<br>Scrie denumirea componentei <b>C</b>.",
    "answer": [
      "demodulator",
      "demodulatorul"
    ],
    "explanation": "Transformă semnalele continue în semnale discrete → <b>demodulator</b>.<br>Răspuns: demodulator.<br>Schema completă: Sursă → Codificator → Modulator → Mediul fizic → Demodulator → Decodificator → Destinatar.",
    "points": 1
  },
  {
    "id": "bank-034-D",
    "source": "Banca de itemi teză, item D",
    "topic": "info_transmitere",
    "type": "short",
    "prompt": "Schema unui sistem de transmitere a informației (descrisă în cuvinte):<br>Sursă →(mesaje)→ <b>[A]</b> →(semnale discrete)→ <b>[B]</b> →(semnale continue)→ Mediul fizic (asupra lui acționează perturbațiile) →(semnale continue)→ <b>[C]</b> →(semnale discrete)→ <b>[D]</b> →(mesaje)→ Destinatar.<br>Scrie denumirea componentei <b>D</b>.",
    "answer": [
      "decodificator",
      "decodificatorul"
    ],
    "explanation": "Transformă cuvintele binare înapoi în mesaje → <b>decodificator</b>.<br>Răspuns: decodificator.<br>Schema completă: Sursă → Codificator → Modulator → Mediul fizic → Demodulator → Decodificator → Destinatar.",
    "points": 1
  },
  {
    "id": "bank-035-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_tablou",
    "type": "numeric",
    "prompt": "Câte componente are tabloul declarat prin <code>float a[20];</code>?",
    "answer": [
      "20"
    ],
    "explanation": "Un indice, dimensiunea 20 → 20 de componente.<br>Răspuns: 20.",
    "points": 1
  },
  {
    "id": "bank-035-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_tablou",
    "type": "numeric",
    "prompt": "Câte componente are tabloul declarat prin <code>int b[7];</code>?",
    "answer": [
      "7"
    ],
    "explanation": "Dimensiunea 7 → 7 componente.<br>Răspuns: 7.",
    "points": 1
  },
  {
    "id": "bank-035-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_tablou",
    "type": "numeric",
    "prompt": "Câte componente are tabloul declarat prin <code>bool c[5];</code>?",
    "answer": [
      "5"
    ],
    "explanation": "Dimensiunea 5 → 5 componente.<br>Răspuns: 5.",
    "points": 1
  },
  {
    "id": "bank-035-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_tablou",
    "type": "numeric",
    "prompt": "Câte componente are tabloul declarat prin <code>unsigned char m[4][5];</code>?",
    "answer": [
      "20"
    ],
    "explanation": "Formula: linii · coloane. Calcule: 4 · 5 = 20 de componente.<br>Răspuns: 20.",
    "points": 1
  },
  {
    "id": "bank-036-1",
    "source": "Banca de itemi teză, item 1",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Pentru memorarea celor 25 de note (numere întregi) ale unei clase se declară un tablou unidimensional. Completează spațiile libere astfel ca declarația să corespundă sarcinii:<br>Ce se scrie în spațiul <b>(1)</b> (tipul de bază)?",
    "code": "typedef ___(1)___ Catalog[___(2)___];\nCatalog c;",
    "answer": [
      "int"
    ],
    "explanation": "Notele sunt numere întregi → tipul de bază <b>int</b>.<br>Răspuns: <code>typedef int Catalog[25];</code>",
    "points": 1
  },
  {
    "id": "bank-036-2",
    "source": "Banca de itemi teză, item 2",
    "topic": "cpp_tablou",
    "type": "numeric",
    "prompt": "Pentru memorarea celor 25 de note (numere întregi) ale unei clase se declară un tablou unidimensional. Completează spațiile libere astfel ca declarația să corespundă sarcinii:<br>Ce se scrie în spațiul <b>(2)</b> (dimensiunea)?",
    "code": "typedef ___(1)___ Catalog[___(2)___];\nCatalog c;",
    "answer": [
      "25"
    ],
    "explanation": "25 de note → 25 de componente.<br>Răspuns: <code>typedef int Catalog[25];</code>",
    "points": 1
  },
  {
    "id": "bank-037-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_tablou",
    "type": "numeric",
    "prompt": "Analizează secvența de program. Scrie valoarea expresiei <code>a[1]+a[3]</code>.",
    "code": "int a[5];\na[0]=4; a[1]=7; a[2]=1; a[3]=9; a[4]=2;",
    "answer": [
      "16"
    ],
    "explanation": "Calcule: 7 + 9 = 16.<br>Răspuns: 16.",
    "points": 1
  },
  {
    "id": "bank-037-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_tablou",
    "type": "numeric",
    "prompt": "Analizează secvența de program. Scrie valoarea expresiei <code>a[4]-a[0]</code>.",
    "code": "int a[5];\na[0]=4; a[1]=7; a[2]=1; a[3]=9; a[4]=2;",
    "answer": [
      "-2"
    ],
    "explanation": "Calcule: 2 − 4 = −2.<br>Răspuns: -2.",
    "points": 1
  },
  {
    "id": "bank-037-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_tablou",
    "type": "numeric",
    "prompt": "Analizează secvența de program. Scrie valoarea expresiei <code>a[2]*a[1]</code>.",
    "code": "int a[5];\na[0]=4; a[1]=7; a[2]=1; a[3]=9; a[4]=2;",
    "answer": [
      "7"
    ],
    "explanation": "Calcule: 1 · 7 = 7.<br>Răspuns: 7.",
    "points": 1
  },
  {
    "id": "bank-037-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_tablou",
    "type": "numeric",
    "prompt": "Analizează secvența de program. Scrie valoarea expresiei <code>(a[0]+a[1]+a[2]+a[3]+a[4])/5</code>.",
    "code": "int a[5];\na[0]=4; a[1]=7; a[2]=1; a[3]=9; a[4]=2;",
    "answer": [
      "4"
    ],
    "explanation": "Calcule: (4 + 7 + 1 + 9 + 2) / 5 = 23 / 5 = 4 (împărțire întreagă între int-uri, partea fracționară se pierde).<br>Răspuns: 4.",
    "points": 1
  },
  {
    "id": "bank-038-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Se consideră <code>int v[5], i;</code>. Scrie valorile componentelor v[0], v[1], v[2], v[3], v[4] după execuția secvenței (separate prin spațiu).",
    "code": "for (i=0; i<5; i++)\n    v[i]=(i+1)*(i+1);",
    "answer": [
      "1 4 9 16 25",
      "1,4,9,16,25",
      "1, 4, 9, 16, 25",
      "1;4;9;16;25",
      "1; 4; 9; 16; 25"
    ],
    "explanation": "v[i] = (i+1)<sup>2</sup>: 1·1=1, 2·2=4, 3·3=9, 4·4=16, 5·5=25.<br>Răspuns: 1 4 9 16 25. (1p numai dacă toate cele 5 valori sunt corecte)",
    "points": 1
  },
  {
    "id": "bank-038-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Se consideră <code>int v[5], i;</code>. Scrie valorile componentelor v[0], v[1], v[2], v[3], v[4] după execuția secvenței (separate prin spațiu).",
    "code": "v[0]=1;\nfor (i=1; i<5; i++)\n    v[i]=v[i-1]+i+1;",
    "answer": [
      "1 3 6 10 15",
      "1,3,6,10,15",
      "1, 3, 6, 10, 15",
      "1;3;6;10;15",
      "1; 3; 6; 10; 15"
    ],
    "explanation": "v[0]=1; v[1]=1+2=3; v[2]=3+3=6; v[3]=6+4=10; v[4]=10+5=15.<br>Răspuns: 1 3 6 10 15. (1p numai dacă toate cele 5 valori sunt corecte)",
    "points": 1
  },
  {
    "id": "bank-038-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Se consideră <code>int v[5], i;</code>. Scrie valorile componentelor v[0], v[1], v[2], v[3], v[4] după execuția secvenței (separate prin spațiu).",
    "code": "for (i=0; i<5; i++)\n    if (i%2==1) v[i]=0; else v[i]=i+1;",
    "answer": [
      "1 0 3 0 5",
      "1,0,3,0,5",
      "1, 0, 3, 0, 5",
      "1;0;3;0;5",
      "1; 0; 3; 0; 5"
    ],
    "explanation": "i par → v[i]=i+1; i impar → 0: v[0]=1, v[1]=0, v[2]=3, v[3]=0, v[4]=5.<br>Răspuns: 1 0 3 0 5. (1p numai dacă toate cele 5 valori sunt corecte)",
    "points": 1
  },
  {
    "id": "bank-038-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Se consideră <code>int v[5], i;</code>. Scrie valorile componentelor v[0], v[1], v[2], v[3], v[4] după execuția secvenței (separate prin spațiu).",
    "code": "for (i=0; i<5; i++) v[i]=8-2*i;",
    "answer": [
      "8 6 4 2 0",
      "8,6,4,2,0",
      "8, 6, 4, 2, 0",
      "8;6;4;2;0",
      "8; 6; 4; 2; 0"
    ],
    "explanation": "v[i] = 8 − 2i: 8, 6, 4, 2, 0.<br>Răspuns: 8 6 4 2 0. (1p numai dacă toate cele 5 valori sunt corecte)",
    "points": 1
  },
  {
    "id": "bank-039-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Se consideră declarația tabloului care memorează prețurile a 6 produse: <code>float pret[6];</code><br>Scrie instrucțiunea care atribuie primei componente valoarea 12.5.",
    "answer": [
      "pret[0]=12.5;",
      "pret[0]=12.5",
      "pret[0] = 12.5;",
      "pret[0] = 12.5"
    ],
    "explanation": "Prima componentă are indicele 0.<br>Răspuns: <code>pret[0]=12.5;</code>",
    "points": 1
  },
  {
    "id": "bank-039-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Se consideră declarația tabloului care memorează prețurile a 6 produse: <code>float pret[6];</code><br>Scrie instrucțiunea care dublează valoarea ultimei componente.",
    "answer": [
      "pret[5]=pret[5]*2;",
      "pret[5]=pret[5]*2",
      "pret[5] = pret[5] * 2;",
      "pret[5] = pret[5] * 2",
      "pret[5]*=2;",
      "pret[5]*=2",
      "pret[5] *= 2;",
      "pret[5] *= 2",
      "pret[5]=2*pret[5];",
      "pret[5]=2*pret[5]",
      "pret[5] = 2 * pret[5];",
      "pret[5] = 2 * pret[5]",
      "pret[5]=pret[5]+pret[5];",
      "pret[5]=pret[5]+pret[5]",
      "pret[5] = pret[5] + pret[5];",
      "pret[5] = pret[5] + pret[5]"
    ],
    "explanation": "Ultima componentă: indicele 6 − 1 = 5.<br>Răspuns: <code>pret[5]=pret[5]*2;</code> (sau <code>pret[5]*=2;</code>)",
    "points": 1
  },
  {
    "id": "bank-039-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Se consideră declarația tabloului care memorează prețurile a 6 produse: <code>float pret[6];</code><br>Scrie expresia a cărei valoare este suma primelor două componente.",
    "answer": [
      "pret[0]+pret[1]",
      "pret[0]+pret[1];",
      "pret[0] + pret[1]",
      "pret[0] + pret[1];",
      "pret[1]+pret[0]",
      "pret[1]+pret[0];",
      "pret[1] + pret[0]",
      "pret[1] + pret[0];"
    ],
    "explanation": "Primele două componente: pret[0] și pret[1].<br>Răspuns: <code>pret[0]+pret[1]</code>",
    "points": 1
  },
  {
    "id": "bank-039-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Se consideră declarația tabloului care memorează prețurile a 6 produse: <code>float pret[6];</code><br>Scrie instrucțiunea care citește de la tastatură valoarea componentei a treia.",
    "answer": [
      "cin>>pret[2];",
      "cin>>pret[2]",
      "cin >> pret[2];",
      "cin >> pret[2]"
    ],
    "explanation": "A treia componentă: indicele 3 − 1 = 2.<br>Răspuns: <code>cin>>pret[2];</code>",
    "points": 1
  },
  {
    "id": "bank-040-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_tablou",
    "type": "numeric",
    "prompt": "Fie declarația <code>int S[3][4];</code>. În tabloul S se păstrează valorile:<br>linia 1: 12 5 8 20<br>linia 2: 7 15 3 9<br>linia 3: 10 6 14 1<br>Scrie valoarea componentei din linia 2, coloana 3.",
    "answer": [
      "3"
    ],
    "explanation": "Linia 2: 7 15 <b>3</b> 9 → coloana 3 = 3 (în C++ aceasta este S[1][2]).<br>Răspuns: 3.",
    "points": 1
  },
  {
    "id": "bank-040-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_tablou",
    "type": "numeric",
    "prompt": "Fie declarația <code>int S[3][4];</code>. În tabloul S se păstrează valorile:<br>linia 1: 12 5 8 20<br>linia 2: 7 15 3 9<br>linia 3: 10 6 14 1<br>Scrie valoarea componentei din linia 3, coloana 1.",
    "answer": [
      "10"
    ],
    "explanation": "Linia 3: <b>10</b> 6 14 1 → coloana 1 = 10 (în C++: S[2][0]).<br>Răspuns: 10.",
    "points": 1
  },
  {
    "id": "bank-040-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_tablou",
    "type": "short",
    "prompt": "Fie declarația <code>int S[3][4];</code>. În tabloul S se păstrează valorile:<br>linia 1: 12 5 8 20<br>linia 2: 7 15 3 9<br>linia 3: 10 6 14 1<br>Scrie notația C++ a componentei cu valoarea 20.",
    "answer": [
      "S[0][3]"
    ],
    "explanation": "20 se află în linia 1, coloana 4; în C++ indicii încep de la 0 → linia 1−1=0, coloana 4−1=3.<br>Răspuns: S[0][3].",
    "points": 1
  },
  {
    "id": "bank-040-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_tablou",
    "type": "numeric",
    "prompt": "Fie declarația <code>int S[3][4];</code>. În tabloul S se păstrează valorile:<br>linia 1: 12 5 8 20<br>linia 2: 7 15 3 9<br>linia 3: 10 6 14 1<br>Calculează suma componentelor din linia 1.",
    "answer": [
      "45"
    ],
    "explanation": "Calcule: 12 + 5 + 8 + 20 = 45.<br>Răspuns: 45.",
    "points": 1
  },
  {
    "id": "bank-041-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_string",
    "type": "numeric",
    "prompt": "Se dau declarațiile. Câte caractere semnificative poate conține cel mult un șir de tip Cod?",
    "code": "typedef char Cod[12];\nchar s[31];\nstring t;",
    "answer": [
      "11"
    ],
    "explanation": "Calcule: 12 − 1 = 11 (o componentă pentru '\\0').<br>Răspuns: 11.",
    "points": 1
  },
  {
    "id": "bank-041-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_string",
    "type": "numeric",
    "prompt": "Se dau declarațiile. Câte caractere semnificative poate conține cel mult șirul s?",
    "code": "typedef char Cod[12];\nchar s[31];\nstring t;",
    "answer": [
      "30"
    ],
    "explanation": "Calcule: 31 − 1 = 30.<br>Răspuns: 30.",
    "points": 1
  },
  {
    "id": "bank-041-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_string",
    "type": "numeric",
    "prompt": "Care este valoarea expresiei <code>strlen(\"ora 12:30\")</code>?",
    "answer": [
      "9"
    ],
    "explanation": "Se numără toate caracterele, inclusiv spațiul și ':': o,r,a,␣,1,2,:,3,0 = 9 ('\\0' nu se numără).<br>Răspuns: 9.",
    "points": 1
  },
  {
    "id": "bank-041-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_string",
    "type": "numeric",
    "prompt": "Câte componente ale tabloului <code>char T[10]</code> ocupă șirul \"ora\", inclusiv caracterul de sfârșit de șir?",
    "answer": [
      "4"
    ],
    "explanation": "Calcule: 3 caractere + 1 ('\\0') = 4.<br>Răspuns: 4.",
    "points": 1
  },
  {
    "id": "bank-042-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Completează spațiile libere ale codului astfel încât să corespundă comentariilor. Ce operator se scrie în ambele spații <b>(1)</b>?",
    "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main(){\n  string a=\"mar\", c;\n  int L;\n  c = a _(1)_ \" \" _(1)_ \"copt\";   // c = \"mar copt\"\n  L = c.___(2)___();             // L = 8\n  cout<<\"Primul: \"<<c[__(3)__]<<endl;  // se afișează m\n  cout<<\"Ultimul: \"<<c[__(4)__];       // se afișează t\n  return 0;\n}",
    "answer": [
      "+",
      "plus"
    ],
    "explanation": "Concatenarea șirurilor string se face cu <b>+</b>: <code>c = a + \" \" + \"copt\";</code> → \"mar copt\".<br>Răspuns: +. (2 spații × 1p)",
    "points": 2
  },
  {
    "id": "bank-042-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Completează spațiile libere ale codului astfel încât să corespundă comentariilor. Ce se scrie în spațiul <b>(2)</b>?",
    "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main(){\n  string a=\"mar\", c;\n  int L;\n  c = a _(1)_ \" \" _(1)_ \"copt\";   // c = \"mar copt\"\n  L = c.___(2)___();             // L = 8\n  cout<<\"Primul: \"<<c[__(3)__]<<endl;  // se afișează m\n  cout<<\"Ultimul: \"<<c[__(4)__];       // se afișează t\n  return 0;\n}",
    "answer": [
      "length",
      "size",
      "length()",
      "size()"
    ],
    "explanation": "<code>L = c.length();</code> → \"mar copt\" are 3 + 1 + 4 = 8 caractere.<br>Răspuns: length (se acceptă și size).",
    "points": 1
  },
  {
    "id": "bank-042-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_string",
    "type": "numeric",
    "prompt": "Completează spațiile libere ale codului astfel încât să corespundă comentariilor. Ce indice se scrie în spațiul <b>(3)</b>?",
    "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main(){\n  string a=\"mar\", c;\n  int L;\n  c = a _(1)_ \" \" _(1)_ \"copt\";   // c = \"mar copt\"\n  L = c.___(2)___();             // L = 8\n  cout<<\"Primul: \"<<c[__(3)__]<<endl;  // se afișează m\n  cout<<\"Ultimul: \"<<c[__(4)__];       // se afișează t\n  return 0;\n}",
    "answer": [
      "0"
    ],
    "explanation": "Primul caracter ('m') are indicele 0.<br>Răspuns: 0.",
    "points": 1
  },
  {
    "id": "bank-042-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Completează spațiile libere ale codului astfel încât să corespundă comentariilor. Ce se scrie în spațiul <b>(4)</b>?",
    "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main(){\n  string a=\"mar\", c;\n  int L;\n  c = a _(1)_ \" \" _(1)_ \"copt\";   // c = \"mar copt\"\n  L = c.___(2)___();             // L = 8\n  cout<<\"Primul: \"<<c[__(3)__]<<endl;  // se afișează m\n  cout<<\"Ultimul: \"<<c[__(4)__];       // se afișează t\n  return 0;\n}",
    "answer": [
      "L-1",
      "L - 1",
      "7",
      "c.length()-1",
      "c.length() - 1",
      "c.size()-1"
    ],
    "explanation": "Ultimul caracter are indicele L − 1 = 8 − 1 = 7 → 't'.<br>Răspuns: L-1.",
    "points": 1
  },
  {
    "id": "bank-043-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Fie <code>string s; int i, k;</code>. Scrie ce se va afișa pe ecran în urma executării fragmentului:",
    "code": "s=\"sala\"; s=s+\"ta\";\ncout<<s;",
    "answer": [
      "salata"
    ],
    "explanation": "Concatenare: \"sala\" + \"ta\" = \"salata\".<br>Răspuns: salata.",
    "points": 1
  },
  {
    "id": "bank-043-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Fie <code>string s; int i, k;</code>. Scrie ce se va afișa pe ecran în urma executării fragmentului:",
    "code": "s=\"tabara\";\ncout<<s[0]<<s[2]<<s[s.length()-1];",
    "answer": [
      "tba"
    ],
    "explanation": "s[0]='t', s[2]='b', s[6−1]=s[5]='a' → tba.<br>Răspuns: tba.",
    "points": 1
  },
  {
    "id": "bank-043-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Fie <code>string s; int i, k;</code>. Scrie ce se va afișa pe ecran în urma executării fragmentului:",
    "code": "s=\"abc\";\nfor (i=2; i>=0; i--) cout<<s[i];",
    "answer": [
      "cba"
    ],
    "explanation": "Afișare de la indicele 2 la 0: c, b, a → cba.<br>Răspuns: cba.",
    "points": 1
  },
  {
    "id": "bank-043-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Fie <code>string s; int i, k;</code>. Scrie ce se va afișa pe ecran în urma executării fragmentului:",
    "code": "s=\"ananas\"; k=0;\nfor (i=0; i<s.length(); i++)\n    if (s[i]=='a') k++;\ncout<<k<<endl;",
    "answer": [
      "3"
    ],
    "explanation": "Se numără literele 'a' din \"ananas\": pozițiile 0, 2, 4 → k = 3.<br>Răspuns: 3.",
    "points": 1
  },
  {
    "id": "bank-044-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Se consideră declarația <code>string nume;</code>. Scrie instrucțiunea care atribuie variabilei nume valoarea Stejar.",
    "answer": [
      "nume=\"Stejar\";",
      "nume=\"Stejar\"",
      "nume = \"Stejar\";",
      "nume = \"Stejar\""
    ],
    "explanation": "Răspuns: <code>nume=\"Stejar\";</code>",
    "points": 1
  },
  {
    "id": "bank-044-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Se consideră declarația <code>string nume;</code>. Scrie instrucțiunea care afișează lungimea șirului nume.",
    "answer": [
      "cout<<nume.length();",
      "cout<<nume.length()",
      "cout << nume.length();",
      "cout << nume.length()",
      "cout<<nume.size();",
      "cout<<nume.size()",
      "cout << nume.size();",
      "cout << nume.size()"
    ],
    "explanation": "Răspuns: <code>cout&lt;&lt;nume.length();</code> (sau nume.size())",
    "points": 1
  },
  {
    "id": "bank-044-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Se consideră declarația <code>string nume;</code>. Scrie instrucțiunea care înlocuiește primul caracter al șirului nume cu litera P.",
    "answer": [
      "nume[0]='P';",
      "nume[0]='P'",
      "nume[0] = 'P';",
      "nume[0] = 'P'"
    ],
    "explanation": "Primul caracter are indicele 0; caracterul se scrie între apostrofuri.<br>Răspuns: <code>nume[0]='P';</code>",
    "points": 1
  },
  {
    "id": "bank-044-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Se consideră declarația <code>string nume;</code>. Scrie instrucțiunea care afișează șirul nume urmat de textul \" mare\".",
    "answer": [
      "cout<<nume+\" mare\";",
      "cout<<nume+\" mare\"",
      "cout << nume + \" mare\";",
      "cout << nume + \" mare\"",
      "cout<<nume<<\" mare\";",
      "cout<<nume<<\" mare\"",
      "cout << nume << \" mare\";",
      "cout << nume << \" mare\""
    ],
    "explanation": "Răspuns: <code>cout&lt;&lt;nume+\" mare\";</code> (sau <code>cout&lt;&lt;nume&lt;&lt;\" mare\";</code>)",
    "points": 1
  },
  {
    "id": "bank-045-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Scrie rezultatul expresiei booleene (1 sau 0), considerând operanzii șiruri de tip string:<br><code>\"casa\" &lt; \"cina\"</code>",
    "answer": [
      "1",
      "true"
    ],
    "explanation": "'c' = 'c', apoi 'a' (97) &lt; 'i' (105) → adevărat.<br>Răspuns: 1.<br><i>Notă: în enunțul oficial șirurile sunt scrise cu apostrofuri ('casa'), ca în Pascal. În C++ șirurile se scriu între ghilimele; aici se consideră șiruri de tip string, comparate lexicografic după codurile ASCII.</i>",
    "points": 1
  },
  {
    "id": "bank-045-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Scrie rezultatul expresiei booleene (1 sau 0), considerând operanzii șiruri de tip string:<br><code>\"ZAHAR\" &gt; \"zahar\"</code>",
    "answer": [
      "0",
      "false"
    ],
    "explanation": "'Z' (90) &lt; 'z' (122): majusculele au coduri mai mici → expresia e falsă.<br>Răspuns: 0.<br><i>Notă: în enunțul oficial șirurile sunt scrise cu apostrofuri ('casa'), ca în Pascal. În C++ șirurile se scriu între ghilimele; aici se consideră șiruri de tip string, comparate lexicografic după codurile ASCII.</i>",
    "points": 1
  },
  {
    "id": "bank-045-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Scrie rezultatul expresiei booleene (1 sau 0), considerând operanzii șiruri de tip string:<br><code>\"rar\" == \"rar \"</code> (al doilea șir are un spațiu la final)",
    "answer": [
      "0",
      "false"
    ],
    "explanation": "Șirurile au lungimi diferite (3 și 4), deci nu sunt egale.<br>Răspuns: 0.<br><i>Notă: în enunțul oficial șirurile sunt scrise cu apostrofuri ('casa'), ca în Pascal. În C++ șirurile se scriu între ghilimele; aici se consideră șiruri de tip string, comparate lexicografic după codurile ASCII.</i>",
    "points": 1
  },
  {
    "id": "bank-045-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_string",
    "type": "short",
    "prompt": "Scrie rezultatul expresiei booleene (1 sau 0), considerând operanzii șiruri de tip string:<br><code>\"9\" &lt; \"A\"</code>",
    "answer": [
      "1",
      "true"
    ],
    "explanation": "'9' = 57 &lt; 'A' = 65 → adevărat.<br>Răspuns: 1.<br><i>Notă: în enunțul oficial șirurile sunt scrise cu apostrofuri ('casa'), ca în Pascal. În C++ șirurile se scriu între ghilimele; aici se consideră șiruri de tip string, comparate lexicografic după codurile ASCII.</i>",
    "points": 1
  },
  {
    "id": "bank-046-A",
    "source": "Banca de itemi teză, item A",
    "topic": "numeratie",
    "type": "numeric",
    "prompt": "Scrie valoarea lui x – cea mai mică bază a sistemului de numerație pentru care numărul este scris corect:<br>(2034)<sub>x</sub>",
    "answer": [
      "5"
    ],
    "explanation": "Regula: baza = cifra maximă + 1 (într-o bază b cifrele sunt 0 … b−1).<br>Cifra maximă este 4, deci baza minimă = 4 + 1 = 5.<br>Răspuns: 5.",
    "points": 1
  },
  {
    "id": "bank-046-B",
    "source": "Banca de itemi teză, item B",
    "topic": "numeratie",
    "type": "numeric",
    "prompt": "Scrie valoarea lui x – cea mai mică bază a sistemului de numerație pentru care numărul este scris corect:<br>(1E51)<sub>x</sub>",
    "answer": [
      "15"
    ],
    "explanation": "Regula: baza = cifra maximă + 1 (într-o bază b cifrele sunt 0 … b−1).<br>Cifra maximă este E = 14, deci baza minimă = 14 + 1 = 15.<br>Răspuns: 15.",
    "points": 1
  },
  {
    "id": "bank-046-C",
    "source": "Banca de itemi teză, item C",
    "topic": "numeratie",
    "type": "numeric",
    "prompt": "Scrie valoarea lui x – cea mai mică bază a sistemului de numerație pentru care numărul este scris corect:<br>(305)<sub>x</sub>",
    "answer": [
      "6"
    ],
    "explanation": "Regula: baza = cifra maximă + 1 (într-o bază b cifrele sunt 0 … b−1).<br>Cifra maximă este 5, deci baza minimă = 5 + 1 = 6.<br>Răspuns: 6.",
    "points": 1
  },
  {
    "id": "bank-046-D",
    "source": "Banca de itemi teză, item D",
    "topic": "numeratie",
    "type": "numeric",
    "prompt": "Scrie valoarea lui x – cea mai mică bază a sistemului de numerație pentru care numărul este scris corect:<br>(10101)<sub>x</sub>",
    "answer": [
      "2"
    ],
    "explanation": "Regula: baza = cifra maximă + 1 (într-o bază b cifrele sunt 0 … b−1).<br>Cifra maximă este 1, deci baza minimă = 1 + 1 = 2.<br>Răspuns: 2.",
    "points": 1
  },
  {
    "id": "bank-047-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_articol",
    "type": "numeric",
    "prompt": "Se consideră declarațiile. Câte câmpuri simple are tipul Carte?",
    "code": "struct Autor {\n  string Nume, Prenume;\n};\nstruct Carte {\n  string Titlu;\n  Autor Aut;\n  int An;\n  float Pret;\n};\nCarte C;\nCarte L[20];",
    "answer": [
      "2"
    ],
    "explanation": "Câmpurile lui Carte: Titlu (string – structurat), Aut (Autor – structurat), An (int – simplu), Pret (float – simplu) → 2 câmpuri simple.<br>Răspuns: 2.",
    "points": 1
  },
  {
    "id": "bank-047-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Se consideră declarațiile. Care este tipul câmpului Aut?",
    "code": "struct Autor {\n  string Nume, Prenume;\n};\nstruct Carte {\n  string Titlu;\n  Autor Aut;\n  int An;\n  float Pret;\n};\nCarte C;\nCarte L[20];",
    "answer": [
      "Autor",
      "struct Autor"
    ],
    "explanation": "Aut este declarat <code>Autor Aut;</code><br>Răspuns: Autor.",
    "points": 1
  },
  {
    "id": "bank-047-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Se consideră declarațiile. Cum se specifică numele autorului cărții din variabila C?",
    "code": "struct Autor {\n  string Nume, Prenume;\n};\nstruct Carte {\n  string Titlu;\n  Autor Aut;\n  int An;\n  float Pret;\n};\nCarte C;\nCarte L[20];",
    "answer": [
      "C.Aut.Nume"
    ],
    "explanation": "Variabila C → câmpul Aut → câmpul Nume.<br>Răspuns: C.Aut.Nume.",
    "points": 1
  },
  {
    "id": "bank-047-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Se consideră declarațiile. Cum se specifică prețul celei de-a treia cărți din tabloul L?",
    "code": "struct Autor {\n  string Nume, Prenume;\n};\nstruct Carte {\n  string Titlu;\n  Autor Aut;\n  int An;\n  float Pret;\n};\nCarte C;\nCarte L[20];",
    "answer": [
      "L[2].Pret"
    ],
    "explanation": "A treia carte are indicele 3 − 1 = 2 → <code>L[2].Pret</code>.<br>Răspuns: L[2].Pret.",
    "points": 1
  },
  {
    "id": "bank-048-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Completează spațiul liber astfel încât secvența să fie corectă. <b>A</b>: câmpul în care se memorează cantitatea produsului.",
    "code": "struct Produs {\n  string Den;\n  float Pret;\n  int Cant;\n};\nProdus P, Q; float V;\nint main(){\n  P.Den=\"pix\"; P.Pret=2.5;\n  P._____=12;          //A\n  V=P._____*P.Cant;    //B\n  cout<<P._____;       //C\n  Q=_____;             //D\n}",
    "answer": [
      "Cant"
    ],
    "explanation": "Cantitatea se memorează în câmpul Cant: <code>P.Cant=12;</code><br>Răspuns: Cant.",
    "points": 1
  },
  {
    "id": "bank-048-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Completează spațiul liber astfel încât secvența să fie corectă. <b>B</b>: câmpul prețului, astfel încât valoarea lui V să fie 30.",
    "code": "struct Produs {\n  string Den;\n  float Pret;\n  int Cant;\n};\nProdus P, Q; float V;\nint main(){\n  P.Den=\"pix\"; P.Pret=2.5;\n  P._____=12;          //A\n  V=P._____*P.Cant;    //B\n  cout<<P._____;       //C\n  Q=_____;             //D\n}",
    "answer": [
      "Pret"
    ],
    "explanation": "Calcule: V = P.Pret · P.Cant = 2.5 · 12 = 30.<br>Răspuns: Pret.",
    "points": 1
  },
  {
    "id": "bank-048-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Completează spațiul liber astfel încât secvența să fie corectă. <b>C</b>: câmpul care conține denumirea produsului (se afișează pix).",
    "code": "struct Produs {\n  string Den;\n  float Pret;\n  int Cant;\n};\nProdus P, Q; float V;\nint main(){\n  P.Den=\"pix\"; P.Pret=2.5;\n  P._____=12;          //A\n  V=P._____*P.Cant;    //B\n  cout<<P._____;       //C\n  Q=_____;             //D\n}",
    "answer": [
      "Den"
    ],
    "explanation": "Denumirea \"pix\" este în câmpul Den.<br>Răspuns: Den.",
    "points": 1
  },
  {
    "id": "bank-048-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Completează spațiul liber astfel încât secvența să fie corectă. <b>D</b>: variabila ale cărei valori sunt copiate în Q.",
    "code": "struct Produs {\n  string Den;\n  float Pret;\n  int Cant;\n};\nProdus P, Q; float V;\nint main(){\n  P.Den=\"pix\"; P.Pret=2.5;\n  P._____=12;          //A\n  V=P._____*P.Cant;    //B\n  cout<<P._____;       //C\n  Q=_____;             //D\n}",
    "answer": [
      "P"
    ],
    "explanation": "<code>Q=P;</code> copiază toate câmpurile lui P în Q (același tip Produs).<br>Răspuns: P.",
    "points": 1
  },
  {
    "id": "bank-049-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_articol",
    "type": "numeric",
    "prompt": "Scrie ce se va afișa la instrucțiunea de afișare marcată cu <b>A</b>.",
    "code": "struct Dreptunghi {\n  int Lung, Lat;\n};\nDreptunghi D1, D2;\n...\nD1.Lung=5; D1.Lat=3;\nD2=D1;\nD2.Lat=D2.Lat+4;\ncout<<D1.Lung*D1.Lat<<endl;       // A\ncout<<D2.Lung<<' '<<D2.Lat<<endl; // B\nD1.Lung=D2.Lat-D1.Lat;\ncout<<D1.Lung<<endl;              // C\ncout<<2*(D2.Lung+D2.Lat)<<endl;   // D",
    "answer": [
      "15"
    ],
    "explanation": "Urmărire: D1 = (5, 3); D2 = D1 = (5, 3); D2.Lat = 3 + 4 = 7 → D2 = (5, 7). A: 5 · 3 = 15.<br>Răspuns: 15.",
    "points": 1
  },
  {
    "id": "bank-049-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Scrie ce se va afișa la instrucțiunea de afișare marcată cu <b>B</b>.",
    "code": "struct Dreptunghi {\n  int Lung, Lat;\n};\nDreptunghi D1, D2;\n...\nD1.Lung=5; D1.Lat=3;\nD2=D1;\nD2.Lat=D2.Lat+4;\ncout<<D1.Lung*D1.Lat<<endl;       // A\ncout<<D2.Lung<<' '<<D2.Lat<<endl; // B\nD1.Lung=D2.Lat-D1.Lat;\ncout<<D1.Lung<<endl;              // C\ncout<<2*(D2.Lung+D2.Lat)<<endl;   // D",
    "answer": [
      "5 7",
      "5,7",
      "5, 7"
    ],
    "explanation": "Urmărire: D1 = (5, 3); D2 = D1 = (5, 3); D2.Lat = 3 + 4 = 7 → D2 = (5, 7). B: D2.Lung, spațiu, D2.Lat → 5 7.<br>Răspuns: 5 7.",
    "points": 1
  },
  {
    "id": "bank-049-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_articol",
    "type": "numeric",
    "prompt": "Scrie ce se va afișa la instrucțiunea de afișare marcată cu <b>C</b>.",
    "code": "struct Dreptunghi {\n  int Lung, Lat;\n};\nDreptunghi D1, D2;\n...\nD1.Lung=5; D1.Lat=3;\nD2=D1;\nD2.Lat=D2.Lat+4;\ncout<<D1.Lung*D1.Lat<<endl;       // A\ncout<<D2.Lung<<' '<<D2.Lat<<endl; // B\nD1.Lung=D2.Lat-D1.Lat;\ncout<<D1.Lung<<endl;              // C\ncout<<2*(D2.Lung+D2.Lat)<<endl;   // D",
    "answer": [
      "4"
    ],
    "explanation": "Urmărire: D1 = (5, 3); D2 = D1 = (5, 3); D2.Lat = 3 + 4 = 7 → D2 = (5, 7). D1.Lung = D2.Lat − D1.Lat = 7 − 3 = 4.<br>Răspuns: 4.",
    "points": 1
  },
  {
    "id": "bank-049-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_articol",
    "type": "numeric",
    "prompt": "Scrie ce se va afișa la instrucțiunea de afișare marcată cu <b>D</b>.",
    "code": "struct Dreptunghi {\n  int Lung, Lat;\n};\nDreptunghi D1, D2;\n...\nD1.Lung=5; D1.Lat=3;\nD2=D1;\nD2.Lat=D2.Lat+4;\ncout<<D1.Lung*D1.Lat<<endl;       // A\ncout<<D2.Lung<<' '<<D2.Lat<<endl; // B\nD1.Lung=D2.Lat-D1.Lat;\ncout<<D1.Lung<<endl;              // C\ncout<<2*(D2.Lung+D2.Lat)<<endl;   // D",
    "answer": [
      "24"
    ],
    "explanation": "Urmărire: D1 = (5, 3); D2 = D1 = (5, 3); D2.Lat = 3 + 4 = 7 → D2 = (5, 7). D: 2 · (5 + 7) = 2 · 12 = 24.<br>Răspuns: 24.",
    "points": 1
  },
  {
    "id": "bank-050-A",
    "source": "Banca de itemi teză, item A",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Fie declarațiile date. Scrie instrucțiunea care citește de la tastatură marca telefonului T.",
    "code": "struct Telefon {\n  string Marca;\n  int Pret, Garantie;\n};\nTelefon T, T2;",
    "answer": [
      "cin>>T.Marca;",
      "cin>>T.Marca",
      "cin >> T.Marca;",
      "cin >> T.Marca",
      "getline(cin,T.Marca);",
      "getline(cin,T.Marca)",
      "getline(cin, T.Marca);",
      "getline(cin, T.Marca)"
    ],
    "explanation": "Răspuns: <code>cin&gt;&gt;T.Marca;</code>",
    "points": 1
  },
  {
    "id": "bank-050-B",
    "source": "Banca de itemi teză, item B",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Fie declarațiile date. Scrie instrucțiunea care afișează prețul telefonului T.",
    "code": "struct Telefon {\n  string Marca;\n  int Pret, Garantie;\n};\nTelefon T, T2;",
    "answer": [
      "cout<<T.Pret;",
      "cout<<T.Pret",
      "cout << T.Pret;",
      "cout << T.Pret"
    ],
    "explanation": "Răspuns: <code>cout&lt;&lt;T.Pret;</code>",
    "points": 1
  },
  {
    "id": "bank-050-C",
    "source": "Banca de itemi teză, item C",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Fie declarațiile date. Scrie instrucțiunea care mărește cu 1 durata garanției telefonului T.",
    "code": "struct Telefon {\n  string Marca;\n  int Pret, Garantie;\n};\nTelefon T, T2;",
    "answer": [
      "T.Garantie=T.Garantie+1;",
      "T.Garantie=T.Garantie+1",
      "T.Garantie = T.Garantie + 1;",
      "T.Garantie = T.Garantie + 1",
      "T.Garantie++;",
      "T.Garantie++",
      "T.Garantie+=1;",
      "T.Garantie+=1",
      "T.Garantie += 1;",
      "T.Garantie += 1",
      "++T.Garantie;",
      "++T.Garantie"
    ],
    "explanation": "Răspuns: <code>T.Garantie=T.Garantie+1;</code> (sau <code>T.Garantie++;</code>)",
    "points": 1
  },
  {
    "id": "bank-050-D",
    "source": "Banca de itemi teză, item D",
    "topic": "cpp_articol",
    "type": "short",
    "prompt": "Fie declarațiile date. Scrie instrucțiunea care atribuie variabilei T2 toate valorile variabilei T.",
    "code": "struct Telefon {\n  string Marca;\n  int Pret, Garantie;\n};\nTelefon T, T2;",
    "answer": [
      "T2=T;",
      "T2=T",
      "T2 = T;",
      "T2 = T"
    ],
    "explanation": "Variabilele de același tip struct se atribuie direct (se copiază toate câmpurile).<br>Răspuns: <code>T2=T;</code>",
    "points": 1
  }
]);
