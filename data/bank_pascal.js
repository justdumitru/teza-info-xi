window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "pbank-001-A",
    "source": "Banca de itemi teză (Pascal), item 01 A",
    "topic": "pas_tipuri",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Tipurile de date integer, real, boolean și char sunt tipuri de date ______.",
    "answer": [
      "simple",
      "simplu",
      "de date simple",
      "predefinite simple"
    ],
    "explanation": "Valorile de tip integer, real, boolean, char nu se descompun în componente, deci sunt tipuri de date <b>simple</b>.<br>Răspuns: simple.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-001-B",
    "source": "Banca de itemi teză (Pascal), item 01 B",
    "topic": "pas_tipuri",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Un cuvânt sau o propoziție se reprezintă pe calculator printr-o dată structurată de tipul ______.",
    "answer": [
      "șir de caractere",
      "sir de caractere",
      "șir",
      "string",
      "sir"
    ],
    "explanation": "Un cuvânt/o propoziție este o succesiune de caractere → tipul <b>șir de caractere</b> (în Pascal: string).<br>Răspuns: șir de caractere.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-002-A",
    "source": "Banca de itemi teză (Pascal), item 02 A",
    "topic": "pas_tipuri",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Tipul de date care permite prelucrarea unui singur simbol (literă, cifră, semn) se numește ______.",
    "answer": [
      "char",
      "caracter"
    ],
    "explanation": "Un singur simbol se memorează într-o variabilă de tip <b>char</b> (caracter).<br>Răspuns: char / caracter.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-002-B",
    "source": "Banca de itemi teză (Pascal), item 02 B",
    "topic": "pas_tipuri",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>O dată formată din mai multe date simple, reunite sub o singură denumire, se numește dată ______.",
    "answer": [
      "structurată",
      "structurat",
      "structurata"
    ],
    "explanation": "Mai multe date simple reunite sub un singur nume formează o dată <b>structurată</b> (tablou, șir, articol, mulțime, fișier).<br>Răspuns: structurată.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-002-C",
    "source": "Banca de itemi teză (Pascal), item 02 C",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Tabloul ale cărui elemente sunt aranjate pe un singur rând se numește ______.",
    "answer": [
      "unidimensional",
      "tablou unidimensional",
      "vector"
    ],
    "explanation": "Elementele pe un singur rând, identificate printr-un singur indice → tablou <b>unidimensional</b> (vector).<br>Răspuns: unidimensional.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-002-D",
    "source": "Banca de itemi teză (Pascal), item 02 D",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Poziția unui element în cadrul unui tablou este indicată prin ______.",
    "answer": [
      "indice",
      "indici",
      "indicele",
      "index"
    ],
    "explanation": "Poziția unei componente se indică prin <b>indice</b>, de ex. a[3].<br>Răspuns: indice / indici.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-003-A",
    "source": "Banca de itemi teză (Pascal), item 03 A",
    "topic": "pas_tipuri",
    "type": "mcq",
    "prompt": "Într-o celulă de memorie se află valoarea <b>true</b>. Alege tipul datei (simplu/structurat) și tipul valorii:",
    "options": [
      "a) simplu; boolean (logic)",
      "b) simplu; integer",
      "c) structurat; șir de caractere (string)",
      "d) structurat; tablou unidimensional cu elemente de tip real",
      "e) structurat; tablou cu elemente de tip char"
    ],
    "answer": [
      "a"
    ],
    "explanation": "true este o valoare logică, nedecompozabilă: dată <b>simplă</b>, de tip <b>boolean</b>.<br>Răspuns: a) simplu; boolean.",
    "points": 2,
    "weight": 2
  },
  {
    "id": "pbank-003-B",
    "source": "Banca de itemi teză (Pascal), item 03 B",
    "topic": "pas_tipuri",
    "type": "mcq",
    "prompt": "Într-o celulă de memorie se află valoarea <b>Chișinău</b>. Alege tipul datei (simplu/structurat) și tipul valorii:",
    "options": [
      "a) simplu; boolean (logic)",
      "b) simplu; integer",
      "c) structurat; șir de caractere (string)",
      "d) structurat; tablou unidimensional cu elemente de tip real",
      "e) structurat; tablou cu elemente de tip char"
    ],
    "answer": [
      "c"
    ],
    "explanation": "Chișinău este o succesiune de caractere: dată <b>structurată</b>, de tip <b>șir de caractere</b> (string).<br>Răspuns: c).",
    "points": 2,
    "weight": 2
  },
  {
    "id": "pbank-003-C",
    "source": "Banca de itemi teză (Pascal), item 03 C",
    "topic": "pas_tipuri",
    "type": "mcq",
    "prompt": "Într-o celulă de memorie se află valorile <b>21.5 19.0 23.8 18.2</b> (aranjate pe un rând). Alege tipul datei și tipul valorilor:",
    "options": [
      "a) simplu; boolean (logic)",
      "b) simplu; integer",
      "c) structurat; șir de caractere (string)",
      "d) structurat; tablou unidimensional cu elemente de tip real",
      "e) structurat; tablou cu elemente de tip char"
    ],
    "answer": [
      "d"
    ],
    "explanation": "Patru numere de același tip, pe un rând: dată <b>structurată</b> – tablou unidimensional cu elemente de tip <b>real</b>.<br>Răspuns: d).",
    "points": 2,
    "weight": 2
  },
  {
    "id": "pbank-004-A",
    "source": "Banca de itemi teză (Pascal), item 04 A",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Tablourile se definesc în limbajul Pascal cu ajutorul cuvântului-cheie ______.",
    "answer": [
      "array"
    ],
    "explanation": "Exemplu: <code>type Vector = array [1..10] of integer;</code><br>Răspuns: array.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-004-B",
    "source": "Banca de itemi teză (Pascal), item 04 B",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Tipul comun al tuturor componentelor unui tablou se numește tip de ______.",
    "answer": [
      "bază",
      "baza",
      "tip de bază",
      "tip de baza"
    ],
    "explanation": "În <code>array [1..10] of real</code>, real este <b>tipul de bază</b>.<br>Răspuns: bază.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-004-C",
    "source": "Banca de itemi teză (Pascal), item 04 C",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Tipul indicilor unui tablou în Pascal trebuie să fie un tip ______.",
    "answer": [
      "ordinal",
      "ordinal (enumerabil)"
    ],
    "explanation": "Indicii pot fi de tip subdomeniu de integer, char, boolean, enumerare – tipuri <b>ordinale</b>; real NU este permis.<br>Răspuns: ordinal.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-005-A",
    "source": "Banca de itemi teză (Pascal), item 05 A",
    "topic": "pas_tablou",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Toate componentele unui tablou Pascal au același tip.",
    "answer": [
      "A"
    ],
    "explanation": "Un tablou are un singur tip de bază, comun tuturor componentelor.<br>Răspuns: A.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-005-B",
    "source": "Banca de itemi teză (Pascal), item 05 B",
    "topic": "pas_tablou",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>În Pascal, tipul indicilor unui tablou poate fi tipul real.",
    "answer": [
      "F"
    ],
    "explanation": "Tipul indicilor trebuie să fie ordinal; real nu este ordinal.<br>Răspuns: F.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-005-C",
    "source": "Banca de itemi teză (Pascal), item 05 C",
    "topic": "pas_tablou",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Tabloul declarat prin <code>array [0..9] of integer</code> are 9 componente.",
    "answer": [
      "F"
    ],
    "explanation": "Numărul de componente = 9 − 0 + 1 = <b>10</b>.<br>Răspuns: F.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-006-A",
    "source": "Banca de itemi teză (Pascal), item 06 A",
    "topic": "pas_tablou",
    "type": "mcq",
    "prompt": "Tabloul declarat prin <code>array [1..12] of real</code> are indicii:",
    "options": [
      "a) de la 0 la 11",
      "b) de la 1 la 12",
      "c) de la 1 la 11"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Indicii sunt chiar limitele din declarație: de la 1 la 12.<br>Răspuns: b).",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-006-B",
    "source": "Banca de itemi teză (Pascal), item 06 B",
    "topic": "pas_tablou",
    "type": "mcq",
    "prompt": "În Pascal, ca tip al indicilor unui tablou NU poate fi utilizat tipul:",
    "options": [
      "a) char",
      "b) boolean",
      "c) real"
    ],
    "answer": [
      "c"
    ],
    "explanation": "char și boolean sunt ordinale; real nu este ordinal.<br>Răspuns: c) real.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-006-D",
    "source": "Banca de itemi teză (Pascal), item 06 D",
    "topic": "pas_tablou",
    "type": "mcq",
    "prompt": "O componentă a unui tablou Pascal se specifică prin:",
    "options": [
      "a) numele variabilei urmat de indicele (indicii) încadrați de paranteze pătrate",
      "b) numele tipului de bază urmat de indice",
      "c) numai numele variabilei de tip tablou"
    ],
    "answer": [
      "a"
    ],
    "explanation": "Exemplu: a[5] – numele variabilei urmat de indice între paranteze pătrate.<br>Răspuns: a).",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-007-A",
    "source": "Banca de itemi teză (Pascal), item 07 A",
    "topic": "pas_tablou",
    "type": "match",
    "prompt": "Stabilește corespondența dintre elementele din coloana A și explicațiile din coloana B (unele explicații sunt în plus).<br><i>Elementul 4 din original (tablou bidimensional) a fost omis.</i>",
    "options": [
      "a) tablou ale cărui componente se specifică prin doi indici",
      "b) tipul comun al componentelor unui tablou",
      "c) tablou ale cărui componente se specifică printr-un singur indice",
      "d) mărime care determină poziția unei componente în tablou",
      "e) tip de date cu componente de tipuri diferite"
    ],
    "fields": [
      "1. tip de bază",
      "2. indice",
      "3. array [1..20] of real"
    ],
    "answer": [
      "1,3,2"
    ],
    "explanation": "tip de bază → b) tipul comun al componentelor; indice → d) mărime care determină poziția; array [1..20] of real → c) tablou cu un singur indice.<br>Răspuns (barem): 1–b; 2–d; 3–c.",
    "points": 3,
    "weight": 3
  },
  {
    "id": "pbank-008-A",
    "source": "Banca de itemi teză (Pascal), item 08 A",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Declarația <code>packed array [1..n] of char</code> definește șiruri de lungime ______ (variabilă / constantă).",
    "answer": [
      "constantă",
      "constanta",
      "constant",
      "fixă",
      "fixa"
    ],
    "explanation": "Un packed array [1..n] of char are mereu exact n caractere → lungime <b>constantă</b>. (string are lungime variabilă.)<br>Răspuns: constantă.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-008-B",
    "source": "Banca de itemi teză (Pascal), item 08 B",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Operația de alipire a două șiruri de caractere în Pascal se notează prin semnul ______.",
    "answer": [
      "+",
      "plus",
      "+ (plus)"
    ],
    "explanation": "Concatenarea: <code>'lu'+'na' = 'luna'</code>.<br>Răspuns: +.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-008-C",
    "source": "Banca de itemi teză (Pascal), item 08 C",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Lungimea curentă a unui șir v de tip string se determină prin apelul ______(v).",
    "answer": [
      "length",
      "length(v)"
    ],
    "explanation": "Funcția <b>length</b> returnează numărul curent de caractere.<br>Răspuns: length.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-009-A",
    "source": "Banca de itemi teză (Pascal), item 09 A",
    "topic": "pas_string",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Variabilei de tip <code>packed array [1..8] of char</code> i se poate atribui un șir de 5 caractere fără a-l completa cu spații.",
    "answer": [
      "F"
    ],
    "explanation": "Lungimea este constantă (8): șirul atribuit trebuie să aibă exact 8 caractere, deci trebuie completat cu spații.<br>Răspuns: F.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-009-B",
    "source": "Banca de itemi teză (Pascal), item 09 B",
    "topic": "pas_string",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Un șir de caractere de tip string poate avea lungimea modificată pe parcursul execuției programului.",
    "answer": [
      "A"
    ],
    "explanation": "Tipul string are lungime <b>variabilă</b> (curentă), de la 0 la lungimea maximă.<br>Răspuns: A.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-009-C",
    "source": "Banca de itemi teză (Pascal), item 09 C",
    "topic": "pas_string",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Expresia <code>'ZA' &lt; 'AZ'</code> are valoarea true.",
    "answer": [
      "F"
    ],
    "explanation": "Comparare lexicografică: primul caracter 'Z' (90) &gt; 'A' (65), deci 'ZA' &gt; 'AZ' → false.<br>Răspuns: F.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-009-D",
    "source": "Banca de itemi teză (Pascal), item 09 D",
    "topic": "pas_string",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Dacă <code>S:='Poarta'</code>, atunci caracterul S[3] este litera a.",
    "answer": [
      "A"
    ],
    "explanation": "Indicii încep de la 1: S[1]='P', S[2]='o', S[3]='a'.<br>Răspuns: A.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-010-A",
    "source": "Banca de itemi teză (Pascal), item 10 A",
    "topic": "pas_string",
    "type": "mcq",
    "prompt": "Care declarație definește șiruri de lungime variabilă, de cel mult 20 de caractere?",
    "options": [
      "a) string[20]",
      "b) packed array [1..20] of char",
      "c) array [20] of string"
    ],
    "answer": [
      "a"
    ],
    "explanation": "string[20] – lungime curentă variabilă, maximum 20. packed array [1..20] of char are lungime fixă.<br>Răspuns: a).",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-010-B",
    "source": "Banca de itemi teză (Pascal), item 10 B",
    "topic": "pas_string",
    "type": "mcq",
    "prompt": "Ce valoare va avea L după instrucțiunea <code>L:=length('cartela');</code>?",
    "options": [
      "a) 6",
      "b) 7",
      "c) 8"
    ],
    "answer": [
      "b"
    ],
    "explanation": "c-a-r-t-e-l-a = 7 caractere.<br>Răspuns: b) 7.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-010-C",
    "source": "Banca de itemi teză (Pascal), item 10 C",
    "topic": "pas_string",
    "type": "mcq",
    "prompt": "Ce se va afișa în urma instrucțiunii <code>writeln('lu'+'na');</code>?",
    "options": [
      "a) lu na",
      "b) luna",
      "c) lu+na"
    ],
    "answer": [
      "b"
    ],
    "explanation": "+ alipește șirurile fără spațiu: 'luna'.<br>Răspuns: b) luna.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-010-D",
    "source": "Banca de itemi teză (Pascal), item 10 D",
    "topic": "pas_string",
    "type": "mcq",
    "prompt": "Care este rezultatul expresiei <code>'masa' &lt; 'mare'</code>?",
    "options": [
      "a) true",
      "b) false",
      "c) eroare"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Primele două caractere coincid ('ma'); apoi 's' (115) &gt; 'r' (114), deci 'masa' &gt; 'mare' → false.<br>Răspuns: b) false.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-011-A",
    "source": "Banca de itemi teză (Pascal), item 11 A",
    "topic": "pas_string",
    "type": "match",
    "prompt": "Stabilește corespondența dintre elementele din coloana A și explicațiile din coloana B (o explicație este în plus):",
    "options": [
      "a) șir de lungime constantă, format din exact 6 caractere",
      "b) tip de date pentru șiruri de lungime variabilă",
      "c) lungimea curentă a șirului S",
      "d) alipirea (concatenarea) a două șiruri",
      "e) compararea a două șiruri"
    ],
    "fields": [
      "1. string",
      "2. packed array [1..6] of char",
      "3. length(S)",
      "4. 'ab'+'cd'"
    ],
    "answer": [
      "1,0,2,3"
    ],
    "explanation": "string → b) tip pentru șiruri de lungime variabilă; packed array [1..6] of char → a) șir de lungime constantă, exact 6 caractere; length(S) → c) lungimea curentă; 'ab'+'cd' → d) concatenarea.<br>Răspuns: 1–b; 2–a; 3–c; 4–d.",
    "points": 4,
    "weight": 3
  },
  {
    "id": "pbank-012-A",
    "source": "Banca de itemi teză (Pascal), item 12 A",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Tipul de date articol se definește în limbajul Pascal cu ajutorul cuvântului-cheie ______.",
    "answer": [
      "record"
    ],
    "explanation": "Exemplu: <code>type Produs = record Den : string; Pret : real; end;</code><br>Răspuns: record.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-012-B",
    "source": "Banca de itemi teză (Pascal), item 12 B",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Spre deosebire de componentele unui tablou, câmpurile unui articol pot fi de tipuri ______.",
    "answer": [
      "diferite",
      "diferite (arbitrare)",
      "arbitrare"
    ],
    "explanation": "Câmpurile pot avea tipuri <b>diferite</b> (string, real, integer...).<br>Răspuns: diferite.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-012-C",
    "source": "Banca de itemi teză (Pascal), item 12 C",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Câmpul Pret al variabilei P de tip articol se specifică prin P____Pret (se completează cu semnul potrivit).",
    "answer": [
      ".",
      "punct",
      ". (punct)",
      "P.Pret"
    ],
    "explanation": "Selectorul de câmp este punctul: <code>P.Pret</code>.<br>Răspuns: . (punct).",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-012-D",
    "source": "Banca de itemi teză (Pascal), item 12 D",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Definiția unui tip de date record se încheie cu cuvântul ______.",
    "answer": [
      "end",
      "end;"
    ],
    "explanation": "<code>record ... end;</code><br>Răspuns: end.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-013-A",
    "source": "Banca de itemi teză (Pascal), item 13 A",
    "topic": "pas_articol",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Câmpurile unui articol de tip record pot avea tipuri diferite.",
    "answer": [
      "A"
    ],
    "explanation": "Da – aceasta e chiar caracteristica articolului.<br>Răspuns: A.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-013-B",
    "source": "Banca de itemi teză (Pascal), item 13 B",
    "topic": "pas_articol",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Un câmp al unui articol de tip record nu poate fi, la rândul lui, de tip record.",
    "answer": [
      "F"
    ],
    "explanation": "Articolele pot fi imbricate (de ex. câmpul Aut : Autor într-un record Carte).<br>Răspuns: F.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-013-C",
    "source": "Banca de itemi teză (Pascal), item 13 C",
    "topic": "pas_articol",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Dacă variabilele X și Y sunt de același tip record, instrucțiunea <code>X:=Y;</code> copiază toate câmpurile lui Y în X.",
    "answer": [
      "A"
    ],
    "explanation": "Atribuirea între articole de același tip copiază toate câmpurile.<br>Răspuns: A.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-013-D",
    "source": "Banca de itemi teză (Pascal), item 13 D",
    "topic": "pas_articol",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Referirea la un câmp se face prin numele câmpului urmat de numele variabilei, separate printr-un punct.",
    "answer": [
      "F"
    ],
    "explanation": "Ordinea e inversă: numele variabilei, punct, numele câmpului – <code>P.Pret</code>.<br>Răspuns: F.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-014-A",
    "source": "Banca de itemi teză (Pascal), item 14 A",
    "topic": "pas_articol",
    "type": "mcq",
    "prompt": "Care dintre declarații definește corect un articol?",
    "options": [
      "a) type Produs = (Den, Pret);",
      "b) type Produs = array [1..2] of string;",
      "c) type Produs = record Den : string; Pret : real; end;"
    ],
    "answer": [
      "c"
    ],
    "explanation": "Articolul se definește cu record ... end, câmpurile având nume și tip.<br>Răspuns: c).",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-014-B",
    "source": "Banca de itemi teză (Pascal), item 14 B",
    "topic": "pas_articol",
    "type": "mcq",
    "prompt": "Cum se specifică câmpul Pret al variabilei P de tip Produs?",
    "options": [
      "a) Pret.P",
      "b) P.Pret",
      "c) P[Pret]"
    ],
    "answer": [
      "b"
    ],
    "explanation": "variabilă.câmp → P.Pret.<br>Răspuns: b).",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-014-C",
    "source": "Banca de itemi teză (Pascal), item 14 C",
    "topic": "pas_articol",
    "type": "mcq",
    "prompt": "Pentru <code>var L : array [1..30] of Produs;</code> prețul produsului al cincilea se specifică prin:",
    "options": [
      "a) L.Pret[5]",
      "b) L[5].Pret",
      "c) L[Pret][5]"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Întâi componenta tabloului L[5] (indici de la 1), apoi câmpul: L[5].Pret.<br>Răspuns: b).",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-014-D",
    "source": "Banca de itemi teză (Pascal), item 14 D",
    "topic": "pas_articol",
    "type": "mcq",
    "prompt": "Câte câmpuri are tipul <code>record x, y : real; z : integer; end</code>?",
    "options": [
      "a) 2",
      "b) 3",
      "c) 1"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Câmpurile sunt x, y și z → 3.<br>Răspuns: b) 3.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-015-A",
    "source": "Banca de itemi teză (Pascal), item 15 A",
    "topic": "pas_articol",
    "type": "match",
    "prompt": "Stabilește corespondența dintre elementele din coloana A și explicațiile din coloana B (o explicație este în plus):",
    "options": [
      "a) componentă a unui articol",
      "b) tip de date structurat, format din câmpuri de tipuri arbitrare",
      "c) permite referirea la câmpurile unui articol fără repetarea numelui variabilei",
      "d) referirea la câmpul Pret al variabilei P",
      "e) tip de date format din componente de același tip"
    ],
    "fields": [
      "1. record",
      "2. câmp",
      "3. instrucțiunea with",
      "4. P.Pret"
    ],
    "answer": [
      "1,0,2,3"
    ],
    "explanation": "record → b) tip structurat format din câmpuri de tipuri arbitrare; câmp → a) componentă a unui articol; with → c) permite referirea la câmpuri fără repetarea numelui variabilei; P.Pret → d) referirea la câmpul Pret al lui P.<br>Răspuns: 1–b; 2–a; 3–c; 4–d.",
    "points": 4,
    "weight": 2
  },
  {
    "id": "pbank-016-A",
    "source": "Banca de itemi teză (Pascal), item 16 A",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>În limbajul Pascal, un tip de date mulțime se definește cu ajutorul cuvintelor-cheie ______ of.",
    "answer": [
      "set",
      "set of"
    ],
    "explanation": "Exemplu: <code>type M = set of 1..50;</code><br>Răspuns: set.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-016-B",
    "source": "Banca de itemi teză (Pascal), item 16 B",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Tipul de bază al unui tip mulțime în Pascal trebuie să fie un tip ______.",
    "answer": [
      "ordinal"
    ],
    "explanation": "Tipul de bază e ordinal (subdomeniu, char, boolean, enumerare); nu real.<br>Răspuns: ordinal.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-016-C",
    "source": "Banca de itemi teză (Pascal), item 16 C",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Mulțimea vidă se notează în Pascal prin ______.",
    "answer": [
      "[]",
      "[ ]"
    ],
    "explanation": "Mulțimea vidă: <code>[]</code>.<br>Răspuns: [ ].",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-016-D",
    "source": "Banca de itemi teză (Pascal), item 16 D",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Dacă tipul de bază are n valori, tipul mulțime are ______ valori.",
    "answer": [
      "2^n",
      "2**n",
      "2 la puterea n",
      "2<sup>n</sup>",
      "2 la n",
      "2^(n)"
    ],
    "explanation": "Fiecare din cele n valori poate fi sau nu în mulțime → 2<sup>n</sup> submulțimi.<br>Răspuns: 2<sup>n</sup>.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-017-A",
    "source": "Banca de itemi teză (Pascal), item 17 A",
    "topic": "pas_multime",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Elementele unei mulțimi sunt distincte, iar ordinea lor nu are importanță.",
    "answer": [
      "A"
    ],
    "explanation": "Definiția mulțimii.<br>Răspuns: A.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-017-B",
    "source": "Banca de itemi teză (Pascal), item 17 B",
    "topic": "pas_multime",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Tipul de bază al unui tip mulțime în Pascal poate fi tipul real.",
    "answer": [
      "F"
    ],
    "explanation": "real nu este ordinal.<br>Răspuns: F.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-017-C",
    "source": "Banca de itemi teză (Pascal), item 17 C",
    "topic": "pas_multime",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Operația + aplicată la două valori de tip mulțime reprezintă reuniunea acestora.",
    "answer": [
      "A"
    ],
    "explanation": "+ reuniune, * intersecție, − diferență.<br>Răspuns: A.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-017-D",
    "source": "Banca de itemi teză (Pascal), item 17 D",
    "topic": "pas_multime",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Elementele unei variabile M de tip mulțime pot fi referite direct, prin indici, de exemplu M[2].",
    "answer": [
      "F"
    ],
    "explanation": "Mulțimile nu au indici; se poate doar testa apartenența (x in M).<br>Răspuns: F.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-018-A",
    "source": "Banca de itemi teză (Pascal), item 18 A",
    "topic": "pas_multime",
    "type": "mcq",
    "prompt": "Care dintre declarații este corectă?",
    "options": [
      "a) type M = set of 1..50;",
      "b) type M = set of real;",
      "c) type M = array of 1..50;"
    ],
    "answer": [
      "a"
    ],
    "explanation": "set of cere tip de bază ordinal: 1..50 e corect; set of real e greșit; array of 1..50 nu are sens.<br>Răspuns: a).",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-018-B",
    "source": "Banca de itemi teză (Pascal), item 18 B",
    "topic": "pas_multime",
    "type": "mcq",
    "prompt": "Câte valori are tipul de date <code>set of 1..4</code>?",
    "options": [
      "a) 4",
      "b) 8",
      "c) 16"
    ],
    "answer": [
      "c"
    ],
    "explanation": "Tipul de bază are n = 4 valori → 2<sup>4</sup> = 16 mulțimi posibile.<br>Răspuns: c) 16.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-018-C",
    "source": "Banca de itemi teză (Pascal), item 18 C",
    "topic": "pas_multime",
    "type": "mcq",
    "prompt": "Care este valoarea expresiei <code>[1, 3, 5] * [3, 4, 5]</code>?",
    "options": [
      "a) [1, 3, 4, 5]",
      "b) [3, 5]",
      "c) [1]"
    ],
    "answer": [
      "b"
    ],
    "explanation": "* = intersecție: elementele comune 3 și 5.<br>Răspuns: b) [3, 5].",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-018-D",
    "source": "Banca de itemi teză (Pascal), item 18 D",
    "topic": "pas_multime",
    "type": "mcq",
    "prompt": "Care este valoarea expresiei <code>4 in [1..3, 6]</code>?",
    "options": [
      "a) true",
      "b) false",
      "c) 4"
    ],
    "answer": [
      "b"
    ],
    "explanation": "[1..3, 6] = {1, 2, 3, 6}; 4 nu aparține.<br>Răspuns: b) false.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-019-A",
    "source": "Banca de itemi teză (Pascal), item 19 A",
    "topic": "pas_multime",
    "type": "match",
    "prompt": "Stabilește corespondența dintre elementele din coloana A și explicațiile din coloana B (o explicație este în plus):",
    "options": [
      "a) mulțimea vidă",
      "b) cuvinte-cheie utilizate la definirea unui tip mulțime",
      "c) operația de reuniune a două mulțimi",
      "d) operația de verificare a apartenenței unui element la o mulțime",
      "e) operația de intersecție a două mulțimi"
    ],
    "fields": [
      "1. set of",
      "2. [ ]",
      "3. +",
      "4. in"
    ],
    "answer": [
      "1,0,2,3"
    ],
    "explanation": "set of → b) cuvinte-cheie pentru tipul mulțime; [ ] → a) mulțimea vidă; + → c) reuniunea; in → d) apartenența.<br>Răspuns: 1–b; 2–a; 3–c; 4–d.",
    "points": 4,
    "weight": 1
  },
  {
    "id": "pbank-020-A",
    "source": "Banca de itemi teză (Pascal), item 20 A",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Un fișier text se declară în limbajul Pascal printr-o declarație de forma <code>var f : ______;</code>",
    "answer": [
      "text"
    ],
    "explanation": "<code>var f : text;</code><br>Răspuns: text.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-020-B",
    "source": "Banca de itemi teză (Pascal), item 20 B",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Asocierea fișierului logic f cu un fișier extern se realizează prin procedura ______.",
    "answer": [
      "assign"
    ],
    "explanation": "<code>assign(f, 'date.txt');</code><br>Răspuns: assign.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-020-C",
    "source": "Banca de itemi teză (Pascal), item 20 C",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Procedura ______(f) deschide fișierul f pentru scriere.",
    "answer": [
      "rewrite"
    ],
    "explanation": "rewrite – scriere (creează/golește fișierul); reset – citire; append – adăugare la sfârșit.<br>Răspuns: rewrite.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-020-D",
    "source": "Banca de itemi teză (Pascal), item 20 D",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Completează spațiul liber cu noțiunea lipsă, astfel încât afirmația să devină adevărată:<br>Sfârșitul unei linii a fișierului este semnalat de funcția booleană ______(f).",
    "answer": [
      "eoln"
    ],
    "explanation": "eoln(f) = true la sfârșitul liniei curente; eof(f) = true la sfârșitul fișierului.<br>Răspuns: eoln.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-021-A",
    "source": "Banca de itemi teză (Pascal), item 21 A",
    "topic": "pas_fisiere",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Accesul la componentele unui fișier text este secvențial.",
    "answer": [
      "A"
    ],
    "explanation": "Componentele se citesc/scriu una după alta, de la început.<br>Răspuns: A.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-021-B",
    "source": "Banca de itemi teză (Pascal), item 21 B",
    "topic": "pas_fisiere",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Tipurile text și file of char sunt identice.",
    "answer": [
      "F"
    ],
    "explanation": "Fișierul text este structurat pe linii (EOL) și permite readln/writeln, eoln; file of char nu.<br>Răspuns: F.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-021-C",
    "source": "Banca de itemi teză (Pascal), item 21 C",
    "topic": "pas_fisiere",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Instrucțiunea <code>writeln(f, a, b);</code> este echivalentă cu secvența <code>write(f, a, b); writeln(f);</code>",
    "answer": [
      "A"
    ],
    "explanation": "writeln scrie valorile și apoi marcajul de sfârșit de linie.<br>Răspuns: A.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-021-D",
    "source": "Banca de itemi teză (Pascal), item 21 D",
    "topic": "pas_fisiere",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Funcția eof(f) devine true după citirea ultimului caracter dintr-o linie.",
    "answer": [
      "F"
    ],
    "explanation": "La sfârșitul unei linii devine true <b>eoln(f)</b>, nu eof(f).<br>Răspuns: F.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-022-A",
    "source": "Banca de itemi teză (Pascal), item 22 A",
    "topic": "pas_fisiere",
    "type": "mcq",
    "prompt": "Care procedură deschide fișierul f pentru citire?",
    "options": [
      "a) rewrite(f);",
      "b) reset(f);",
      "c) close(f);"
    ],
    "answer": [
      "b"
    ],
    "explanation": "reset – citire; rewrite – scriere.<br>Răspuns: b).",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-022-B",
    "source": "Banca de itemi teză (Pascal), item 22 B",
    "topic": "pas_fisiere",
    "type": "mcq",
    "prompt": "Ce efect are apelul <code>readln(f);</code>?",
    "options": [
      "a) citește un număr întreg",
      "b) trece la linia următoare",
      "c) închide fișierul"
    ],
    "answer": [
      "b"
    ],
    "explanation": "readln fără variabile sare restul liniei curente și trece la linia următoare.<br>Răspuns: b).",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-022-C",
    "source": "Banca de itemi teză (Pascal), item 22 C",
    "topic": "pas_fisiere",
    "type": "mcq",
    "prompt": "Care funcție devine true după citirea ultimului caracter din fișier?",
    "options": [
      "a) eoln(f);",
      "b) eof(f);",
      "c) assign(f)."
    ],
    "answer": [
      "b"
    ],
    "explanation": "eof = end of file.<br>Răspuns: b) eof(f).",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-022-D",
    "source": "Banca de itemi teză (Pascal), item 22 D",
    "topic": "pas_fisiere",
    "type": "mcq",
    "prompt": "La ce nivel se prelucrează fișierul, dacă variabilele din care se citește sunt de tip char?",
    "options": [
      "a) la nivel de lexeme",
      "b) la nivel de linii",
      "c) la nivel de caractere"
    ],
    "answer": [
      "c"
    ],
    "explanation": "Citirea în variabile char preia câte un caracter → prelucrare la nivel de caractere.<br>Răspuns: c).",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-023-A",
    "source": "Banca de itemi teză (Pascal), item 23 A",
    "topic": "pas_fisiere",
    "type": "match",
    "prompt": "Stabilește corespondența dintre elementele din coloana A și explicațiile din coloana B (o explicație este în plus):",
    "options": [
      "a) asociază fișierul logic f cu fișierul extern a.txt",
      "b) deschide fișierul f pentru scriere",
      "c) devine true la sfârșitul liniei curente",
      "d) închide fișierul f",
      "e) deschide fișierul f pentru citire"
    ],
    "fields": [
      "1. rewrite(f)",
      "2. assign(f, 'a.txt')",
      "3. close(f)",
      "4. eoln(f)"
    ],
    "answer": [
      "1,0,3,2"
    ],
    "explanation": "rewrite(f) → b) deschide pentru scriere; assign(f,'a.txt') → a) asociază f cu a.txt; close(f) → d) închide; eoln(f) → c) true la sfârșitul liniei.<br>Răspuns: 1–b; 2–a; 3–d; 4–c.",
    "points": 4,
    "weight": 3
  },
  {
    "id": "pbank-035-A",
    "source": "Banca de itemi teză (Pascal), item 35 A",
    "topic": "pas_tablou",
    "type": "numeric",
    "prompt": "Câte componente are tabloul declarat mai jos?",
    "code": "var a : array [1..20] of real;",
    "answer": [
      "20"
    ],
    "explanation": "Nr. componente = indice final − indice inițial + 1 = 20 − 1 + 1 = 20.<br>Răspuns: 20.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-035-B",
    "source": "Banca de itemi teză (Pascal), item 35 B",
    "topic": "pas_tablou",
    "type": "numeric",
    "prompt": "Câte componente are tabloul declarat mai jos?",
    "code": "var b : array [-3..3] of integer;",
    "answer": [
      "7"
    ],
    "explanation": "Nr. componente = indice final − indice inițial + 1 = 3 − (−3) + 1 = 7.<br>Răspuns: 7.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-035-C",
    "source": "Banca de itemi teză (Pascal), item 35 C",
    "topic": "pas_tablou",
    "type": "numeric",
    "prompt": "Câte componente are tabloul declarat mai jos?",
    "code": "var c : array ['a'..'e'] of boolean;",
    "answer": [
      "5"
    ],
    "explanation": "Nr. componente = indice final − indice inițial + 1 = 'a','b','c','d','e' → 5.<br>Răspuns: 5.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-036-A",
    "source": "Banca de itemi teză (Pascal), item 36 A",
    "topic": "pas_tablou",
    "type": "numeric",
    "prompt": "Pentru memorarea celor 25 de note (numere întregi) ale unei clase se declară un tablou unidimensional. Ce se scrie în primul spațiu liber (limita superioară a indicilor)?",
    "code": "type Catalog = array [1..___] of _________;\nvar c : Catalog;",
    "answer": [
      "25"
    ],
    "explanation": "Sunt 25 de note, indicii de la 1 la 25: <code>array [1..25] of integer</code>.<br>Răspuns: 25.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-036-B",
    "source": "Banca de itemi teză (Pascal), item 36 B",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Pentru memorarea celor 25 de note (numere întregi) ale unei clase se declară un tablou unidimensional. Ce tip de bază se scrie în al doilea spațiu liber?",
    "code": "type Catalog = array [1..___] of _________;\nvar c : Catalog;",
    "answer": [
      "integer",
      "byte",
      "shortint",
      "word",
      "longint"
    ],
    "explanation": "Notele sunt numere întregi → <b>integer</b> (se acceptă și alte tipuri întregi, ex. byte).<br>Răspuns: integer.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-037-A",
    "source": "Banca de itemi teză (Pascal), item 37 A",
    "topic": "pas_tablou",
    "type": "numeric",
    "prompt": "Scrie valoarea expresiei <code>a[2]+a[4]</code> după execuția secvenței:",
    "code": "var a : array [1..5] of integer;\na[1]:=4; a[2]:=7; a[3]:=1; a[4]:=9; a[5]:=2;",
    "answer": [
      "16"
    ],
    "explanation": "7 + 9 = 16.<br>Răspuns: 16.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-037-B",
    "source": "Banca de itemi teză (Pascal), item 37 B",
    "topic": "pas_tablou",
    "type": "numeric",
    "prompt": "Scrie valoarea expresiei <code>a[5]-a[1]</code> după execuția secvenței:",
    "code": "var a : array [1..5] of integer;\na[1]:=4; a[2]:=7; a[3]:=1; a[4]:=9; a[5]:=2;",
    "answer": [
      "-2"
    ],
    "explanation": "2 − 4 = −2.<br>Răspuns: -2.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-037-C",
    "source": "Banca de itemi teză (Pascal), item 37 C",
    "topic": "pas_tablou",
    "type": "numeric",
    "prompt": "Scrie valoarea expresiei <code>a[3]*a[2]</code> după execuția secvenței:",
    "code": "var a : array [1..5] of integer;\na[1]:=4; a[2]:=7; a[3]:=1; a[4]:=9; a[5]:=2;",
    "answer": [
      "7"
    ],
    "explanation": "1 · 7 = 7.<br>Răspuns: 7.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-037-D",
    "source": "Banca de itemi teză (Pascal), item 37 D",
    "topic": "pas_tablou",
    "type": "numeric",
    "prompt": "Scrie valoarea expresiei <code>(a[1]+a[2]+a[3]+a[4]+a[5]) div 5</code> după execuția secvenței:",
    "code": "var a : array [1..5] of integer;\na[1]:=4; a[2]:=7; a[3]:=1; a[4]:=9; a[5]:=2;",
    "answer": [
      "4"
    ],
    "explanation": "(4+7+1+9+2) div 5 = 23 div 5 = 4 (div = câtul întreg).<br>Răspuns: 4.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-038-A",
    "source": "Banca de itemi teză (Pascal), item 38 A",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Scrie valorile elementelor v[1], v[2], ..., v[5] după execuția secvenței (separate prin spațiu):",
    "code": "var v : array [1..5] of integer; i : integer;\nfor i:=1 to 5 do v[i]:=i*i;",
    "answer": [
      "1 4 9 16 25",
      "1,4,9,16,25",
      "1, 4, 9, 16, 25",
      "1; 4; 9; 16; 25",
      "1;4;9;16;25"
    ],
    "explanation": "v[i] = i·i: 1, 4, 9, 16, 25.<br>Răspuns: 1 4 9 16 25. (1p doar dacă toate cele 5 valori sunt corecte.)",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-038-B",
    "source": "Banca de itemi teză (Pascal), item 38 B",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Scrie valorile elementelor v[1], v[2], ..., v[5] după execuția secvenței (separate prin spațiu):",
    "code": "var v : array [1..5] of integer; i : integer;\nv[1]:=1;\nfor i:=2 to 5 do\n  v[i]:=v[i-1]+i;",
    "answer": [
      "1 3 6 10 15",
      "1,3,6,10,15",
      "1, 3, 6, 10, 15",
      "1; 3; 6; 10; 15",
      "1;3;6;10;15"
    ],
    "explanation": "v[1]=1; v[2]=1+2=3; v[3]=3+3=6; v[4]=6+4=10; v[5]=10+5=15.<br>Răspuns: 1 3 6 10 15. (1p doar dacă toate cele 5 valori sunt corecte.)",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-038-C",
    "source": "Banca de itemi teză (Pascal), item 38 C",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Scrie valorile elementelor v[1], v[2], ..., v[5] după execuția secvenței (separate prin spațiu):",
    "code": "var v : array [1..5] of integer; i : integer;\nfor i:=1 to 5 do\n  if i mod 2=0 then v[i]:=0\n  else v[i]:=i;",
    "answer": [
      "1 0 3 0 5",
      "1,0,3,0,5",
      "1, 0, 3, 0, 5",
      "1; 0; 3; 0; 5",
      "1;0;3;0;5"
    ],
    "explanation": "i par → 0, i impar → i: 1, 0, 3, 0, 5.<br>Răspuns: 1 0 3 0 5. (1p doar dacă toate cele 5 valori sunt corecte.)",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-038-D",
    "source": "Banca de itemi teză (Pascal), item 38 D",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Scrie valorile elementelor v[1], v[2], ..., v[5] după execuția secvenței (separate prin spațiu):",
    "code": "var v : array [1..5] of integer; i : integer;\nfor i:=1 to 5 do v[i]:=10-2*i;",
    "answer": [
      "8 6 4 2 0",
      "8,6,4,2,0",
      "8, 6, 4, 2, 0",
      "8; 6; 4; 2; 0",
      "8;6;4;2;0"
    ],
    "explanation": "v[i] = 10 − 2i: 8, 6, 4, 2, 0.<br>Răspuns: 8 6 4 2 0. (1p doar dacă toate cele 5 valori sunt corecte.)",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-039-A",
    "source": "Banca de itemi teză (Pascal), item 39 A",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Scrie instrucțiunea care atribuie primei componente a tabloului valoarea 12.5:",
    "code": "var pret : array [1..6] of real;",
    "answer": [
      "pret[1]:=12.5",
      "pret[1]:=12.5;",
      "pret[1] := 12.5",
      "pret[1] := 12.5;"
    ],
    "explanation": "Prima componentă are indicele 1.<br>Răspuns: <code>pret[1]:=12.5;</code>",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-039-B",
    "source": "Banca de itemi teză (Pascal), item 39 B",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Scrie instrucțiunea care dublează valoarea ultimei componente:",
    "code": "var pret : array [1..6] of real;",
    "answer": [
      "pret[6]:=pret[6]*2",
      "pret[6]:=pret[6]*2;",
      "pret[6] := pret[6]*2",
      "pret[6] := pret[6]*2;",
      "pret[6]:=2*pret[6]",
      "pret[6]:=2*pret[6];",
      "pret[6] := 2*pret[6]",
      "pret[6] := 2*pret[6];",
      "pret[6]:=pret[6]+pret[6]",
      "pret[6]:=pret[6]+pret[6];",
      "pret[6] := pret[6]+pret[6]",
      "pret[6] := pret[6]+pret[6];"
    ],
    "explanation": "Ultima componentă are indicele 6.<br>Răspuns: <code>pret[6]:=pret[6]*2;</code>",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-039-C",
    "source": "Banca de itemi teză (Pascal), item 39 C",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Scrie expresia a cărei valoare este suma primelor două componente:",
    "code": "var pret : array [1..6] of real;",
    "answer": [
      "pret[1]+pret[2]",
      "pret[1]+pret[2];",
      "pret[2]+pret[1]",
      "pret[2]+pret[1];"
    ],
    "explanation": "Răspuns: <code>pret[1]+pret[2]</code> (o expresie, fără atribuire).",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-039-D",
    "source": "Banca de itemi teză (Pascal), item 39 D",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Scrie instrucțiunea care citește de la tastatură valoarea componentei a treia:",
    "code": "var pret : array [1..6] of real;",
    "answer": [
      "readln(pret[3])",
      "readln(pret[3]);",
      "read(pret[3])",
      "read(pret[3]);"
    ],
    "explanation": "Răspuns: <code>readln(pret[3]);</code> (sau read(pret[3]);).",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-041-A",
    "source": "Banca de itemi teză (Pascal), item 41 A",
    "topic": "pas_string",
    "type": "numeric",
    "prompt": "Câte caractere conține exact fiecare șir de tip Cod?",
    "code": "type Cod = packed array [1..12] of char;\nvar s : string[30];\n    t : string;",
    "answer": [
      "12"
    ],
    "explanation": "packed array [1..12] of char are lungime constantă: exact 12 caractere.<br>Răspuns: 12.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-041-B",
    "source": "Banca de itemi teză (Pascal), item 41 B",
    "topic": "pas_string",
    "type": "numeric",
    "prompt": "Care este lungimea maximă a șirurilor memorate în variabila s?",
    "code": "type Cod = packed array [1..12] of char;\nvar s : string[30];\n    t : string;",
    "answer": [
      "30"
    ],
    "explanation": "string[30] → lungime maximă 30.<br>Răspuns: 30.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-041-C",
    "source": "Banca de itemi teză (Pascal), item 41 C",
    "topic": "pas_string",
    "type": "numeric",
    "prompt": "Care este lungimea maximă, în mod implicit, a șirurilor de tip string?",
    "code": "type Cod = packed array [1..12] of char;\nvar s : string[30];\n    t : string;",
    "answer": [
      "255"
    ],
    "explanation": "Fără lungime precizată, string are maximum 255 de caractere.<br>Răspuns: 255.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-041-D",
    "source": "Banca de itemi teză (Pascal), item 41 D",
    "topic": "pas_string",
    "type": "numeric",
    "prompt": "Care este valoarea expresiei <code>length('ora 12:30')</code>?",
    "code": "type Cod = packed array [1..12] of char;\nvar s : string[30];\n    t : string;",
    "answer": [
      "9"
    ],
    "explanation": "o,r,a,spațiu,1,2,:,3,0 → 9 caractere (spațiul și ':' se numără).<br>Răspuns: 9.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-042-A",
    "source": "Banca de itemi teză (Pascal), item 42 A",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Cu ce semn se completează ambele spații din <code>c:=a ___ ' ' ___ 'copt';</code> pentru ca c = 'mar copt'?",
    "code": "var a, c : string; L : integer;\nbegin\n  a:='mar';\n  c:=a ___ ' ' ___ 'copt';      { c = 'mar copt' }\n  L:=______(c);                  { L = 8 }\n  writeln('Primul: ', c[____]);  { se afișează m }\n  writeln('Ultimul: ', c[____]); { se afișează t }\nend.",
    "answer": [
      "+",
      "plus"
    ],
    "explanation": "Concatenarea: <code>c:=a + ' ' + 'copt';</code><br>Răspuns: +.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-042-B",
    "source": "Banca de itemi teză (Pascal), item 42 B",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Ce se completează în <code>L:=______(c);</code> pentru ca L = 8?",
    "code": "var a, c : string; L : integer;\nbegin\n  a:='mar';\n  c:=a ___ ' ' ___ 'copt';      { c = 'mar copt' }\n  L:=______(c);                  { L = 8 }\n  writeln('Primul: ', c[____]);  { se afișează m }\n  writeln('Ultimul: ', c[____]); { se afișează t }\nend.",
    "answer": [
      "length"
    ],
    "explanation": "length('mar copt') = 8.<br>Răspuns: length.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-042-C",
    "source": "Banca de itemi teză (Pascal), item 42 C",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Ce indice se scrie în <code>c[____]</code> pentru a afișa primul caracter (m)?",
    "code": "var a, c : string; L : integer;\nbegin\n  a:='mar';\n  c:=a ___ ' ' ___ 'copt';      { c = 'mar copt' }\n  L:=______(c);                  { L = 8 }\n  writeln('Primul: ', c[____]);  { se afișează m }\n  writeln('Ultimul: ', c[____]); { se afișează t }\nend.",
    "answer": [
      "1"
    ],
    "explanation": "În Pascal primul caracter are indicele 1.<br>Răspuns: 1.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-042-D",
    "source": "Banca de itemi teză (Pascal), item 42 D",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Ce indice se scrie în <code>c[____]</code> pentru a afișa ultimul caracter (t)?",
    "code": "var a, c : string; L : integer;\nbegin\n  a:='mar';\n  c:=a ___ ' ' ___ 'copt';      { c = 'mar copt' }\n  L:=______(c);                  { L = 8 }\n  writeln('Primul: ', c[____]);  { se afișează m }\n  writeln('Ultimul: ', c[____]); { se afișează t }\nend.",
    "answer": [
      "L",
      "8",
      "length(c)"
    ],
    "explanation": "Ultimul caracter are indicele egal cu lungimea: c[L] (L = 8).<br>Răspuns: L.<br>Atenție: baremul oficial scrie în comentariu { L = 11 }; corect este L = 8 (length('mar copt') = 8), cum spune și enunțul.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-043-A",
    "source": "Banca de itemi teză (Pascal), item 43 A",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Ce se afișează pe ecran?",
    "code": "var s : string; i, k : integer;\ns:='sala'; s:=s+'ta';\nwriteln(s);",
    "answer": [
      "salata"
    ],
    "explanation": "'sala'+'ta' = 'salata'.<br>Răspuns: salata.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-043-B",
    "source": "Banca de itemi teză (Pascal), item 43 B",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Ce se afișează pe ecran?",
    "code": "var s : string; i, k : integer;\ns:='tabara';\nwriteln(s[1], s[3], s[length(s)]);",
    "answer": [
      "tba"
    ],
    "explanation": "s='tabara': s[1]='t', s[3]='b', s[length(s)]=s[6]='a' → tba.<br>Răspuns: tba.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-043-C",
    "source": "Banca de itemi teză (Pascal), item 43 C",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Ce se afișează pe ecran?",
    "code": "var s : string; i, k : integer;\ns:='abc';\nfor i:=3 downto 1 do write(s[i]);",
    "answer": [
      "cba"
    ],
    "explanation": "Caracterele de la indicele 3 la 1: 'c','b','a'.<br>Răspuns: cba.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-043-D",
    "source": "Banca de itemi teză (Pascal), item 43 D",
    "topic": "pas_string",
    "type": "numeric",
    "prompt": "Ce se afișează pe ecran?",
    "code": "var s : string; i, k : integer;\ns:='ananas'; k:=0;\nfor i:=1 to length(s) do\n  if s[i]='a' then k:=k+1;\nwriteln(k);",
    "answer": [
      "3"
    ],
    "explanation": "Se numără literele 'a' din 'ananas': poziții 1, 3, 5 → 3.<br>Răspuns: 3.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-044-A",
    "source": "Banca de itemi teză (Pascal), item 44 A",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Scrie instrucțiunea care atribuie variabilei nume valoarea Stejar:",
    "code": "var nume : string;",
    "answer": [
      "nume:='Stejar'",
      "nume:='Stejar';",
      "nume := 'Stejar'",
      "nume := 'Stejar';"
    ],
    "explanation": "Constantele șir se scriu între apostrofuri.<br>Răspuns: <code>nume:='Stejar';</code>",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-044-B",
    "source": "Banca de itemi teză (Pascal), item 44 B",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Scrie instrucțiunea care afișează lungimea șirului nume:",
    "code": "var nume : string;",
    "answer": [
      "writeln(length(nume))",
      "writeln(length(nume));",
      "write(length(nume))",
      "write(length(nume));"
    ],
    "explanation": "Răspuns: <code>writeln(length(nume));</code>",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-044-C",
    "source": "Banca de itemi teză (Pascal), item 44 C",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Scrie instrucțiunea care înlocuiește primul caracter al șirului nume cu litera P:",
    "code": "var nume : string;",
    "answer": [
      "nume[1]:='P'",
      "nume[1]:='P';",
      "nume[1] := 'P'",
      "nume[1] := 'P';"
    ],
    "explanation": "Primul caracter are indicele 1.<br>Răspuns: <code>nume[1]:='P';</code>",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-044-D",
    "source": "Banca de itemi teză (Pascal), item 44 D",
    "topic": "pas_string",
    "type": "short",
    "prompt": "Scrie instrucțiunea care afișează șirul nume urmat de textul ' mare':",
    "code": "var nume : string;",
    "answer": [
      "writeln(nume+' mare')",
      "writeln(nume+' mare');",
      "writeln(nume,' mare')",
      "writeln(nume,' mare');",
      "writeln(nume, ' mare')",
      "writeln(nume, ' mare');",
      "write(nume+' mare')",
      "write(nume+' mare');",
      "write(nume,' mare')",
      "write(nume,' mare');",
      "write(nume, ' mare')",
      "write(nume, ' mare');"
    ],
    "explanation": "Răspuns: <code>writeln(nume+' mare');</code> sau <code>writeln(nume,' mare');</code>",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-045-A",
    "source": "Banca de itemi teză (Pascal), item 45 A",
    "topic": "pas_string",
    "type": "mcq",
    "prompt": "Care este rezultatul expresiei <code>'casa' &lt; 'cina'</code>?",
    "options": [
      "a) TRUE",
      "b) FALSE"
    ],
    "answer": [
      "a"
    ],
    "explanation": "'c'='c'; apoi 'a' (97) &lt; 'i' (105) → TRUE.<br>Răspuns: TRUE.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-045-B",
    "source": "Banca de itemi teză (Pascal), item 45 B",
    "topic": "pas_string",
    "type": "mcq",
    "prompt": "Care este rezultatul expresiei <code>'ZAHAR' &gt; 'zahar'</code>?",
    "options": [
      "a) TRUE",
      "b) FALSE"
    ],
    "answer": [
      "b"
    ],
    "explanation": "'Z' (90) &lt; 'z' (122): literele mari sunt înaintea celor mici în ASCII → FALSE.<br>Răspuns: FALSE.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-045-C",
    "source": "Banca de itemi teză (Pascal), item 45 C",
    "topic": "pas_string",
    "type": "mcq",
    "prompt": "Care este rezultatul expresiei <code>'rar' = 'rar '</code>?",
    "options": [
      "a) TRUE",
      "b) FALSE"
    ],
    "answer": [
      "b"
    ],
    "explanation": "Al doilea șir are un spațiu în plus (lungime 4 ≠ 3) → FALSE.<br>Răspuns: FALSE.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-045-D",
    "source": "Banca de itemi teză (Pascal), item 45 D",
    "topic": "pas_string",
    "type": "mcq",
    "prompt": "Care este rezultatul expresiei <code>'9' &lt; 'A'</code>?",
    "options": [
      "a) TRUE",
      "b) FALSE"
    ],
    "answer": [
      "a"
    ],
    "explanation": "Cod ASCII '9' = 57 &lt; 'A' = 65 → TRUE.<br>Răspuns: TRUE.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-047-A",
    "source": "Banca de itemi teză (Pascal), item 47 A",
    "topic": "pas_articol",
    "type": "numeric",
    "prompt": "Câte câmpuri simple are tipul Carte?",
    "code": "type Autor = record\n       Nume, Prenume : string;\n     end;\n     Carte = record\n       Titlu : string;\n       Aut : Autor;\n       An : integer;\n       Pret : real;\n     end;\nvar C : Carte;\n    L : array [1..20] of Carte;",
    "answer": [
      "2"
    ],
    "explanation": "Câmpuri simple: An (integer) și Pret (real). Titlu (string) și Aut (record) sunt structurate.<br>Răspuns: 2.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-047-B",
    "source": "Banca de itemi teză (Pascal), item 47 B",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Care este tipul câmpului Aut?",
    "code": "type Autor = record\n       Nume, Prenume : string;\n     end;\n     Carte = record\n       Titlu : string;\n       Aut : Autor;\n       An : integer;\n       Pret : real;\n     end;\nvar C : Carte;\n    L : array [1..20] of Carte;",
    "answer": [
      "Autor",
      "record Autor",
      "articol Autor"
    ],
    "explanation": "Aut : Autor – un articol imbricat.<br>Răspuns: Autor.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-047-C",
    "source": "Banca de itemi teză (Pascal), item 47 C",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Cum se specifică numele autorului cărții din variabila C?",
    "code": "type Autor = record\n       Nume, Prenume : string;\n     end;\n     Carte = record\n       Titlu : string;\n       Aut : Autor;\n       An : integer;\n       Pret : real;\n     end;\nvar C : Carte;\n    L : array [1..20] of Carte;",
    "answer": [
      "C.Aut.Nume",
      "C.Aut.Nume;"
    ],
    "explanation": "C → câmpul Aut → câmpul Nume.<br>Răspuns: C.Aut.Nume.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-047-D",
    "source": "Banca de itemi teză (Pascal), item 47 D",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Cum se specifică prețul celei de-a treia cărți din tabloul L?",
    "code": "type Autor = record\n       Nume, Prenume : string;\n     end;\n     Carte = record\n       Titlu : string;\n       Aut : Autor;\n       An : integer;\n       Pret : real;\n     end;\nvar C : Carte;\n    L : array [1..20] of Carte;",
    "answer": [
      "L[3].Pret",
      "L[3].Pret;"
    ],
    "explanation": "A treia componentă: L[3] (indici de la 1), apoi câmpul Pret.<br>Răspuns: L[3].Pret.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-048-A",
    "source": "Banca de itemi teză (Pascal), item 48 A",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Completează spațiul {A}: câmpul în care se memorează cantitatea produsului.",
    "code": "type Produs = record\n       Den : string;\n       Pret : real;\n       Cant : integer;\n     end;\nvar P, Q : Produs; V : real;\nbegin\n  P.Den:='pix'; P.Pret:=2.5;\n  P._____:=12;           {A}\n  V:=P._____*P.Cant;     {B}\n  writeln(P._____);      {C}\n  Q:=_____;              {D}\nend.",
    "answer": [
      "Cant",
      "P.Cant"
    ],
    "explanation": "Răspuns: Cant (P.Cant:=12).",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-048-B",
    "source": "Banca de itemi teză (Pascal), item 48 B",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Completează spațiul {B}: câmpul prețului, astfel încât V să fie 30.",
    "code": "type Produs = record\n       Den : string;\n       Pret : real;\n       Cant : integer;\n     end;\nvar P, Q : Produs; V : real;\nbegin\n  P.Den:='pix'; P.Pret:=2.5;\n  P._____:=12;           {A}\n  V:=P._____*P.Cant;     {B}\n  writeln(P._____);      {C}\n  Q:=_____;              {D}\nend.",
    "answer": [
      "Pret",
      "P.Pret"
    ],
    "explanation": "V = P.Pret · P.Cant = 2.5 · 12 = 30.<br>Răspuns: Pret.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-048-C",
    "source": "Banca de itemi teză (Pascal), item 48 C",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Completează spațiul {C}: câmpul care conține denumirea produsului (se afișează pix).",
    "code": "type Produs = record\n       Den : string;\n       Pret : real;\n       Cant : integer;\n     end;\nvar P, Q : Produs; V : real;\nbegin\n  P.Den:='pix'; P.Pret:=2.5;\n  P._____:=12;           {A}\n  V:=P._____*P.Cant;     {B}\n  writeln(P._____);      {C}\n  Q:=_____;              {D}\nend.",
    "answer": [
      "Den",
      "P.Den"
    ],
    "explanation": "Răspuns: Den.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-048-D",
    "source": "Banca de itemi teză (Pascal), item 48 D",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Completează spațiul {D}: variabila ale cărei valori sunt copiate în Q.",
    "code": "type Produs = record\n       Den : string;\n       Pret : real;\n       Cant : integer;\n     end;\nvar P, Q : Produs; V : real;\nbegin\n  P.Den:='pix'; P.Pret:=2.5;\n  P._____:=12;           {A}\n  V:=P._____*P.Cant;     {B}\n  writeln(P._____);      {C}\n  Q:=_____;              {D}\nend.",
    "answer": [
      "P"
    ],
    "explanation": "Q:=P; copiază toate câmpurile (același tip record).<br>Răspuns: P.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-049-A",
    "source": "Banca de itemi teză (Pascal), item 49 A",
    "topic": "pas_articol",
    "type": "numeric",
    "prompt": "Ce afișează instrucțiunea marcată cu { A }?",
    "code": "type Dreptunghi = record\n       Lung, Lat : integer;\n     end;\nvar D1, D2 : Dreptunghi;\n...\nD1.Lung:=5; D1.Lat:=3;\nD2:=D1;\nD2.Lat:=D2.Lat+4;\nwriteln(D1.Lung*D1.Lat);        { A }\nwriteln(D2.Lung, ' ', D2.Lat);  { B }\nD1.Lung:=D2.Lat-D1.Lat;\nwriteln(D1.Lung);               { C }\nwriteln(2*(D2.Lung+D2.Lat));    { D }",
    "answer": [
      "15"
    ],
    "explanation": "D1 = (5, 3); 5 · 3 = 15.<br>Răspuns: 15.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-049-B",
    "source": "Banca de itemi teză (Pascal), item 49 B",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Ce afișează instrucțiunea marcată cu { B }?",
    "code": "type Dreptunghi = record\n       Lung, Lat : integer;\n     end;\nvar D1, D2 : Dreptunghi;\n...\nD1.Lung:=5; D1.Lat:=3;\nD2:=D1;\nD2.Lat:=D2.Lat+4;\nwriteln(D1.Lung*D1.Lat);        { A }\nwriteln(D2.Lung, ' ', D2.Lat);  { B }\nD1.Lung:=D2.Lat-D1.Lat;\nwriteln(D1.Lung);               { C }\nwriteln(2*(D2.Lung+D2.Lat));    { D }",
    "answer": [
      "5 7",
      "5,7",
      "5, 7",
      "5; 7",
      "5;7"
    ],
    "explanation": "D2:=D1 copiază (5, 3); apoi D2.Lat = 3 + 4 = 7. D1 nu se schimbă.<br>Răspuns: 5 7.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-049-C",
    "source": "Banca de itemi teză (Pascal), item 49 C",
    "topic": "pas_articol",
    "type": "numeric",
    "prompt": "Ce afișează instrucțiunea marcată cu { C }?",
    "code": "type Dreptunghi = record\n       Lung, Lat : integer;\n     end;\nvar D1, D2 : Dreptunghi;\n...\nD1.Lung:=5; D1.Lat:=3;\nD2:=D1;\nD2.Lat:=D2.Lat+4;\nwriteln(D1.Lung*D1.Lat);        { A }\nwriteln(D2.Lung, ' ', D2.Lat);  { B }\nD1.Lung:=D2.Lat-D1.Lat;\nwriteln(D1.Lung);               { C }\nwriteln(2*(D2.Lung+D2.Lat));    { D }",
    "answer": [
      "4"
    ],
    "explanation": "D1.Lung = D2.Lat − D1.Lat = 7 − 3 = 4.<br>Răspuns: 4.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-049-D",
    "source": "Banca de itemi teză (Pascal), item 49 D",
    "topic": "pas_articol",
    "type": "numeric",
    "prompt": "Ce afișează instrucțiunea marcată cu { D }?",
    "code": "type Dreptunghi = record\n       Lung, Lat : integer;\n     end;\nvar D1, D2 : Dreptunghi;\n...\nD1.Lung:=5; D1.Lat:=3;\nD2:=D1;\nD2.Lat:=D2.Lat+4;\nwriteln(D1.Lung*D1.Lat);        { A }\nwriteln(D2.Lung, ' ', D2.Lat);  { B }\nD1.Lung:=D2.Lat-D1.Lat;\nwriteln(D1.Lung);               { C }\nwriteln(2*(D2.Lung+D2.Lat));    { D }",
    "answer": [
      "24"
    ],
    "explanation": "2 · (5 + 7) = 24.<br>Răspuns: 24.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-050-A",
    "source": "Banca de itemi teză (Pascal), item 50 A",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Scrie instrucțiunea care citește de la tastatură marca telefonului T:",
    "code": "type Telefon = record\n       Marca : string;\n       Pret, Garantie : integer;\n     end;\nvar T, T2 : Telefon;",
    "answer": [
      "readln(T.Marca)",
      "readln(T.Marca);",
      "read(T.Marca)",
      "read(T.Marca);"
    ],
    "explanation": "Răspuns: <code>readln(T.Marca);</code>",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-050-B",
    "source": "Banca de itemi teză (Pascal), item 50 B",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Scrie instrucțiunea care afișează prețul telefonului T:",
    "code": "type Telefon = record\n       Marca : string;\n       Pret, Garantie : integer;\n     end;\nvar T, T2 : Telefon;",
    "answer": [
      "writeln(T.Pret)",
      "writeln(T.Pret);",
      "write(T.Pret)",
      "write(T.Pret);"
    ],
    "explanation": "Răspuns: <code>writeln(T.Pret);</code>",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-050-C",
    "source": "Banca de itemi teză (Pascal), item 50 C",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Scrie instrucțiunea care mărește cu 1 durata garanției telefonului T:",
    "code": "type Telefon = record\n       Marca : string;\n       Pret, Garantie : integer;\n     end;\nvar T, T2 : Telefon;",
    "answer": [
      "T.Garantie:=T.Garantie+1",
      "T.Garantie:=T.Garantie+1;",
      "T.Garantie := T.Garantie+1",
      "T.Garantie := T.Garantie+1;",
      "T.Garantie:=1+T.Garantie",
      "T.Garantie:=1+T.Garantie;",
      "T.Garantie := 1+T.Garantie",
      "T.Garantie := 1+T.Garantie;",
      "inc(T.Garantie)",
      "inc(T.Garantie);"
    ],
    "explanation": "Răspuns: <code>T.Garantie:=T.Garantie+1;</code>",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-050-D",
    "source": "Banca de itemi teză (Pascal), item 50 D",
    "topic": "pas_articol",
    "type": "short",
    "prompt": "Scrie instrucțiunea care atribuie variabilei T2 toate valorile variabilei T:",
    "code": "type Telefon = record\n       Marca : string;\n       Pret, Garantie : integer;\n     end;\nvar T, T2 : Telefon;",
    "answer": [
      "T2:=T",
      "T2:=T;",
      "T2 := T",
      "T2 := T;"
    ],
    "explanation": "Articolele de același tip se pot atribui direct.<br>Răspuns: <code>T2:=T;</code>",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-052-A",
    "source": "Banca de itemi teză (Pascal), item 52 A",
    "topic": "pas_articol",
    "type": "numeric",
    "prompt": "Ce afișează instrucțiunea marcată cu { A }?",
    "code": "type Punctaj = record\n       a, b : integer;\n     end;\nvar P : Punctaj;\n    a : integer;\nbegin\n  a:=1; P.a:=10; P.b:=20;\n  with P do a:=a+b;\n  writeln(a);        { A }\n  writeln(P.a);      { B }\n  with P do b:=a-5;\n  writeln(P.b);      { C }\n  writeln(P.a+P.b);  { D }\nend.",
    "answer": [
      "1"
    ],
    "explanation": "<code>with P do a:=a+b;</code> înseamnă P.a:=P.a+P.b = 30. Variabila globală a nu se modifică: rămâne 1.<br>Răspuns: 1.",
    "points": 1,
    "weight": 2,
    "hint": "În interiorul instrucțiunii with, un identificator este interpretat mai întâi ca nume de câmp al articolului."
  },
  {
    "id": "pbank-052-B",
    "source": "Banca de itemi teză (Pascal), item 52 B",
    "topic": "pas_articol",
    "type": "numeric",
    "prompt": "Ce afișează instrucțiunea marcată cu { B }?",
    "code": "type Punctaj = record\n       a, b : integer;\n     end;\nvar P : Punctaj;\n    a : integer;\nbegin\n  a:=1; P.a:=10; P.b:=20;\n  with P do a:=a+b;\n  writeln(a);        { A }\n  writeln(P.a);      { B }\n  with P do b:=a-5;\n  writeln(P.b);      { C }\n  writeln(P.a+P.b);  { D }\nend.",
    "answer": [
      "30"
    ],
    "explanation": "P.a = 10 + 20 = 30.<br>Răspuns: 30.",
    "points": 1,
    "weight": 2,
    "hint": "În interiorul instrucțiunii with, un identificator este interpretat mai întâi ca nume de câmp al articolului."
  },
  {
    "id": "pbank-052-C",
    "source": "Banca de itemi teză (Pascal), item 52 C",
    "topic": "pas_articol",
    "type": "numeric",
    "prompt": "Ce afișează instrucțiunea marcată cu { C }?",
    "code": "type Punctaj = record\n       a, b : integer;\n     end;\nvar P : Punctaj;\n    a : integer;\nbegin\n  a:=1; P.a:=10; P.b:=20;\n  with P do a:=a+b;\n  writeln(a);        { A }\n  writeln(P.a);      { B }\n  with P do b:=a-5;\n  writeln(P.b);      { C }\n  writeln(P.a+P.b);  { D }\nend.",
    "answer": [
      "25"
    ],
    "explanation": "<code>with P do b:=a-5;</code> → P.b = P.a − 5 = 30 − 5 = 25.<br>Răspuns: 25.",
    "points": 1,
    "weight": 2,
    "hint": "În interiorul instrucțiunii with, un identificator este interpretat mai întâi ca nume de câmp al articolului."
  },
  {
    "id": "pbank-052-D",
    "source": "Banca de itemi teză (Pascal), item 52 D",
    "topic": "pas_articol",
    "type": "numeric",
    "prompt": "Ce afișează instrucțiunea marcată cu { D }?",
    "code": "type Punctaj = record\n       a, b : integer;\n     end;\nvar P : Punctaj;\n    a : integer;\nbegin\n  a:=1; P.a:=10; P.b:=20;\n  with P do a:=a+b;\n  writeln(a);        { A }\n  writeln(P.a);      { B }\n  with P do b:=a-5;\n  writeln(P.b);      { C }\n  writeln(P.a+P.b);  { D }\nend.",
    "answer": [
      "55"
    ],
    "explanation": "P.a + P.b = 30 + 25 = 55.<br>Răspuns: 55.",
    "points": 1,
    "weight": 2,
    "hint": "În interiorul instrucțiunii with, un identificator este interpretat mai întâi ca nume de câmp al articolului."
  },
  {
    "id": "pbank-053-A",
    "source": "Banca de itemi teză (Pascal), item 53 A",
    "topic": "pas_multime",
    "type": "numeric",
    "prompt": "Câte valori are tipul Note?",
    "code": "type Nota = 1..10;\n     Note = set of Nota;\nvar N : Note;",
    "answer": [
      "1024"
    ],
    "explanation": "Tipul de bază are 10 valori → 2<sup>10</sup> = 1024.<br>Răspuns: 1024.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-053-B",
    "source": "Banca de itemi teză (Pascal), item 53 B",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Scrie constructorul mulțimii formate din notele 7, 8, 9 și 10.",
    "code": "type Nota = 1..10;\n     Note = set of Nota;\nvar N : Note;",
    "answer": [
      "[7..10]",
      "[7..10];",
      "[7,8,9,10]",
      "[7,8,9,10];",
      "[7, 8, 9, 10]",
      "[7, 8, 9, 10];"
    ],
    "explanation": "Răspuns: <code>[7..10]</code> sau <code>[7, 8, 9, 10]</code>.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-053-C",
    "source": "Banca de itemi teză (Pascal), item 53 C",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Scrie instrucțiunea care atribuie variabilei N mulțimea vidă.",
    "code": "type Nota = 1..10;\n     Note = set of Nota;\nvar N : Note;",
    "answer": [
      "N:=[]",
      "N:=[];",
      "N := []",
      "N := [];",
      "N:=[ ]",
      "N:=[ ];"
    ],
    "explanation": "Răspuns: <code>N:=[];</code>",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-053-D",
    "source": "Banca de itemi teză (Pascal), item 53 D",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Care este valoarea expresiei <code>5 in [1..4, 6..9]</code>?",
    "code": "type Nota = 1..10;\n     Note = set of Nota;\nvar N : Note;",
    "answer": [
      "false",
      "fals"
    ],
    "explanation": "[1..4, 6..9] = {1,2,3,4,6,7,8,9}; 5 lipsește.<br>Răspuns: false.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-054-A",
    "source": "Banca de itemi teză (Pascal), item 54 A",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Cu ce operator se completează spațiul (A___)?",
    "code": "type Mult = set of 1..10;\nvar M1, M2, R : Mult;\nbegin\n  M1:=[2..6, 10]; M2:=[4..8];\n  R:=M1 (A___) M2;   { R = [2..8, 10] }\n  R:=M1 (B___) M2;   { R = [4..6] }\n  R:=M1 (C___) M2;   { R = [2, 3, 10] }\n  if 4 (D___) M1 then writeln('da');  { 4 aparține lui M1 }\nend.",
    "answer": [
      "+"
    ],
    "explanation": "Reuniunea: + → [2..8, 10].<br>Răspuns: +.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-054-B",
    "source": "Banca de itemi teză (Pascal), item 54 B",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Cu ce operator se completează spațiul (B___)?",
    "code": "type Mult = set of 1..10;\nvar M1, M2, R : Mult;\nbegin\n  M1:=[2..6, 10]; M2:=[4..8];\n  R:=M1 (A___) M2;   { R = [2..8, 10] }\n  R:=M1 (B___) M2;   { R = [4..6] }\n  R:=M1 (C___) M2;   { R = [2, 3, 10] }\n  if 4 (D___) M1 then writeln('da');  { 4 aparține lui M1 }\nend.",
    "answer": [
      "*"
    ],
    "explanation": "Intersecția: * → [4..6].<br>Răspuns: *.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-054-C",
    "source": "Banca de itemi teză (Pascal), item 54 C",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Cu ce operator se completează spațiul (C___)?",
    "code": "type Mult = set of 1..10;\nvar M1, M2, R : Mult;\nbegin\n  M1:=[2..6, 10]; M2:=[4..8];\n  R:=M1 (A___) M2;   { R = [2..8, 10] }\n  R:=M1 (B___) M2;   { R = [4..6] }\n  R:=M1 (C___) M2;   { R = [2, 3, 10] }\n  if 4 (D___) M1 then writeln('da');  { 4 aparține lui M1 }\nend.",
    "answer": [
      "-"
    ],
    "explanation": "Diferența M1 − M2: elementele din M1 care nu sunt în M2 → [2, 3, 10].<br>Răspuns: -.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-054-D",
    "source": "Banca de itemi teză (Pascal), item 54 D",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Cu ce operator se completează spațiul (D___)?",
    "code": "type Mult = set of 1..10;\nvar M1, M2, R : Mult;\nbegin\n  M1:=[2..6, 10]; M2:=[4..8];\n  R:=M1 (A___) M2;   { R = [2..8, 10] }\n  R:=M1 (B___) M2;   { R = [4..6] }\n  R:=M1 (C___) M2;   { R = [2, 3, 10] }\n  if 4 (D___) M1 then writeln('da');  { 4 aparține lui M1 }\nend.",
    "answer": [
      "in"
    ],
    "explanation": "Apartenența: <code>4 in M1</code>.<br>Răspuns: in.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-055-A",
    "source": "Banca de itemi teză (Pascal), item 55 A",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "M1 = [1..4], M2 = [3..6]. Ce se afișează (elementele în ordine crescătoare) după instrucțiunea <code>C:=M1+M2;</code>?",
    "code": "var M1, M2, C : set of 1..10;\n    i : integer;\nbegin\n  M1:=[1..4];\n  M2:=[3..6];\n  C:= ... ;\n  { afișarea: for i:=1 to 10 do if i in C then write(i,' '); }\nend.",
    "answer": [
      "1 2 3 4 5 6",
      "1,2,3,4,5,6",
      "1, 2, 3, 4, 5, 6",
      "1; 2; 3; 4; 5; 6",
      "1;2;3;4;5;6"
    ],
    "explanation": "M1+M2 = reuniunea: 1 2 3 4 5 6.<br>Răspuns: 1 2 3 4 5 6.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-055-B",
    "source": "Banca de itemi teză (Pascal), item 55 B",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "M1 = [1..4], M2 = [3..6]. Ce se afișează (elementele în ordine crescătoare) după instrucțiunea <code>C:=M1*M2;</code>?",
    "code": "var M1, M2, C : set of 1..10;\n    i : integer;\nbegin\n  M1:=[1..4];\n  M2:=[3..6];\n  C:= ... ;\n  { afișarea: for i:=1 to 10 do if i in C then write(i,' '); }\nend.",
    "answer": [
      "3 4",
      "3,4",
      "3, 4",
      "3; 4",
      "3;4"
    ],
    "explanation": "M1*M2 = intersecția: 3 4.<br>Răspuns: 3 4.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-055-C",
    "source": "Banca de itemi teză (Pascal), item 55 C",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "M1 = [1..4], M2 = [3..6]. Ce se afișează (elementele în ordine crescătoare) după instrucțiunea <code>C:=M1-M2;</code>?",
    "code": "var M1, M2, C : set of 1..10;\n    i : integer;\nbegin\n  M1:=[1..4];\n  M2:=[3..6];\n  C:= ... ;\n  { afișarea: for i:=1 to 10 do if i in C then write(i,' '); }\nend.",
    "answer": [
      "1 2",
      "1,2",
      "1, 2",
      "1; 2",
      "1;2"
    ],
    "explanation": "M1-M2 = elementele din M1 care nu sunt în M2: 1 2.<br>Răspuns: 1 2.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-055-D",
    "source": "Banca de itemi teză (Pascal), item 55 D",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "M1 = [1..4], M2 = [3..6]. Ce se afișează (elementele în ordine crescătoare) după instrucțiunea <code>C:=M2-M1;</code>?",
    "code": "var M1, M2, C : set of 1..10;\n    i : integer;\nbegin\n  M1:=[1..4];\n  M2:=[3..6];\n  C:= ... ;\n  { afișarea: for i:=1 to 10 do if i in C then write(i,' '); }\nend.",
    "answer": [
      "5 6",
      "5,6",
      "5, 6",
      "5; 6",
      "5;6"
    ],
    "explanation": "M2-M1 = elementele din M2 care nu sunt în M1: 5 6.<br>Răspuns: 5 6.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-056-A",
    "source": "Banca de itemi teză (Pascal), item 56 A",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Scrie instrucțiunea care atribuie variabilei M mulțimea elementelor 5, 6, 7, 8 și 20.",
    "code": "type Mult = set of 1..30;\nvar M : Mult;",
    "answer": [
      "M:=[5..8,20]",
      "M:=[5..8,20];",
      "M := [5..8, 20]",
      "M := [5..8, 20];",
      "M:=[5,6,7,8,20]",
      "M:=[5,6,7,8,20];",
      "M := [5, 6, 7, 8, 20]",
      "M := [5, 6, 7, 8, 20];",
      "M:=[20,5..8]",
      "M:=[20,5..8];",
      "M := [20, 5..8]",
      "M := [20, 5..8];"
    ],
    "explanation": "Răspuns: <code>M:=[5..8, 20];</code>",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-056-B",
    "source": "Banca de itemi teză (Pascal), item 56 B",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Scrie instrucțiunea care adaugă elementul 12 la mulțimea M.",
    "code": "type Mult = set of 1..30;\nvar M : Mult;",
    "answer": [
      "M:=M+[12]",
      "M:=M+[12];",
      "M := M+[12]",
      "M := M+[12];",
      "M:=[12]+M",
      "M:=[12]+M;",
      "M := [12]+M",
      "M := [12]+M;",
      "include(M,12)",
      "include(M,12);",
      "include(M, 12)",
      "include(M, 12);"
    ],
    "explanation": "Reuniune cu mulțimea [12].<br>Răspuns: <code>M:=M+[12];</code>",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-056-C",
    "source": "Banca de itemi teză (Pascal), item 56 C",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Scrie instrucțiunea care elimină elementul 6 din mulțimea M.",
    "code": "type Mult = set of 1..30;\nvar M : Mult;",
    "answer": [
      "M:=M-[6]",
      "M:=M-[6];",
      "M := M-[6]",
      "M := M-[6];",
      "exclude(M,6)",
      "exclude(M,6);",
      "exclude(M, 6)",
      "exclude(M, 6);"
    ],
    "explanation": "Diferența cu mulțimea [6].<br>Răspuns: <code>M:=M-[6];</code>",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-056-D",
    "source": "Banca de itemi teză (Pascal), item 56 D",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Scrie condiția care verifică dacă elementul 20 aparține mulțimii M.",
    "code": "type Mult = set of 1..30;\nvar M : Mult;",
    "answer": [
      "20 in M",
      "20 in M;",
      "20inM",
      "20inM;",
      "(20 in M)",
      "(20 in M);",
      "(20inM)",
      "(20inM);"
    ],
    "explanation": "Răspuns: <code>20 in M</code>",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-057-A",
    "source": "Banca de itemi teză (Pascal), item 57 A",
    "topic": "pas_multime",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Secvența este corectă sintactic: <code>var M : set of 100..150;</code>",
    "answer": [
      "A"
    ],
    "explanation": "Tip de bază subdomeniu ordinal, cu 51 de valori (în limitele 0..255).<br>Răspuns: A (corectă).",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-057-B",
    "source": "Banca de itemi teză (Pascal), item 57 B",
    "topic": "pas_multime",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Secvența este corectă sintactic: <code>var M : set of 'a'..'z';</code>",
    "answer": [
      "A"
    ],
    "explanation": "Subdomeniu de char – ordinal.<br>Răspuns: A (corectă).",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-057-C",
    "source": "Banca de itemi teză (Pascal), item 57 C",
    "topic": "pas_multime",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Secvența este corectă sintactic: <code>var M : set of real;</code>",
    "answer": [
      "F"
    ],
    "explanation": "real nu este tip ordinal.<br>Răspuns: F (greșită).",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-057-D",
    "source": "Banca de itemi teză (Pascal), item 57 D",
    "topic": "pas_multime",
    "type": "tf",
    "prompt": "Scrie A, dacă afirmația este adevărată, sau F, dacă este falsă:<br>Secvența este corectă sintactic: <code>M:=[1..5]; writeln(M[2]);</code>",
    "answer": [
      "F"
    ],
    "explanation": "Elementele unei mulțimi nu pot fi referite prin indici (și nici o mulțime nu se poate afișa direct cu writeln).<br>Răspuns: F (greșită).",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-058-A",
    "source": "Banca de itemi teză (Pascal), item 58 A",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Mulțimile A și B sunt de tip <code>set of 1..20</code>, cu valorile <code>A:=[2..9]</code> și <code>B:=[5..12]</code>. Scrie elementele mulțimii <code>A*B</code>.",
    "answer": [
      "5 6 7 8 9",
      "5,6,7,8,9",
      "5, 6, 7, 8, 9",
      "5; 6; 7; 8; 9",
      "5;6;7;8;9"
    ],
    "explanation": "Intersecția: elementele comune 5..9.<br>Răspuns: 5 6 7 8 9.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-058-B",
    "source": "Banca de itemi teză (Pascal), item 58 B",
    "topic": "pas_multime",
    "type": "numeric",
    "prompt": "Mulțimile A și B sunt de tip <code>set of 1..20</code>, cu valorile <code>A:=[2..9]</code> și <code>B:=[5..12]</code>. Scrie numărul de elemente ale mulțimii <code>A+B</code>.",
    "answer": [
      "11"
    ],
    "explanation": "A+B = [2..12] → 12 − 2 + 1 = 11 elemente.<br>Răspuns: 11.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-058-C",
    "source": "Banca de itemi teză (Pascal), item 58 C",
    "topic": "pas_multime",
    "type": "short",
    "prompt": "Mulțimile A și B sunt de tip <code>set of 1..20</code>, cu valorile <code>A:=[2..9]</code> și <code>B:=[5..12]</code>. Scrie elementele mulțimii <code>A-B</code>.",
    "answer": [
      "2 3 4",
      "2,3,4",
      "2, 3, 4",
      "2; 3; 4",
      "2;3;4"
    ],
    "explanation": "Elementele din A care nu sunt în B: 2, 3, 4.<br>Răspuns: 2 3 4.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-058-D",
    "source": "Banca de itemi teză (Pascal), item 58 D",
    "topic": "pas_multime",
    "type": "numeric",
    "prompt": "Mulțimile A și B sunt de tip <code>set of 1..20</code>, cu valorile <code>A:=[2..9]</code> și <code>B:=[5..12]</code>. Scrie numărul de elemente ale mulțimii <code>B-A</code>.",
    "answer": [
      "3"
    ],
    "explanation": "B−A = [10..12] → 3 elemente.<br>Răspuns: 3.",
    "points": 1,
    "weight": 1
  },
  {
    "id": "pbank-059-A",
    "source": "Banca de itemi teză (Pascal), item 59 A",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Programul citește două numere întregi din fișierul numere.txt și scrie suma lor în fișierul suma.txt. Ce se completează în spațiul A (deschide f pentru citire)?",
    "code": "var f : text; a, b, S : integer;\nbegin\n  assign(f,'numere.txt');\n  _______(f);        { A. deschide f pentru citire }\n  readln(f, a, b);\n  S:=a+b;\n  close(___);        { B. închide fișierul }\n  assign(f,'suma.txt');\n  _______(f);        { C. deschide f pentru scriere }\n  writeln(f, ______);{ D. scrie suma S în fișier }\n  close(f);\nend.",
    "answer": [
      "reset"
    ],
    "explanation": "Răspuns: reset.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-059-B",
    "source": "Banca de itemi teză (Pascal), item 59 B",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Programul citește două numere întregi din fișierul numere.txt și scrie suma lor în fișierul suma.txt. Ce se completează în spațiul B (închide fișierul)?",
    "code": "var f : text; a, b, S : integer;\nbegin\n  assign(f,'numere.txt');\n  _______(f);        { A. deschide f pentru citire }\n  readln(f, a, b);\n  S:=a+b;\n  close(___);        { B. închide fișierul }\n  assign(f,'suma.txt');\n  _______(f);        { C. deschide f pentru scriere }\n  writeln(f, ______);{ D. scrie suma S în fișier }\n  close(f);\nend.",
    "answer": [
      "f"
    ],
    "explanation": "close(f).<br>Răspuns: f.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-059-C",
    "source": "Banca de itemi teză (Pascal), item 59 C",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Programul citește două numere întregi din fișierul numere.txt și scrie suma lor în fișierul suma.txt. Ce se completează în spațiul C (deschide f pentru scriere)?",
    "code": "var f : text; a, b, S : integer;\nbegin\n  assign(f,'numere.txt');\n  _______(f);        { A. deschide f pentru citire }\n  readln(f, a, b);\n  S:=a+b;\n  close(___);        { B. închide fișierul }\n  assign(f,'suma.txt');\n  _______(f);        { C. deschide f pentru scriere }\n  writeln(f, ______);{ D. scrie suma S în fișier }\n  close(f);\nend.",
    "answer": [
      "rewrite"
    ],
    "explanation": "Răspuns: rewrite.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-059-D",
    "source": "Banca de itemi teză (Pascal), item 59 D",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Programul citește două numere întregi din fișierul numere.txt și scrie suma lor în fișierul suma.txt. Ce se completează în spațiul D (scrie suma S în fișier)?",
    "code": "var f : text; a, b, S : integer;\nbegin\n  assign(f,'numere.txt');\n  _______(f);        { A. deschide f pentru citire }\n  readln(f, a, b);\n  S:=a+b;\n  close(___);        { B. închide fișierul }\n  assign(f,'suma.txt');\n  _______(f);        { C. deschide f pentru scriere }\n  writeln(f, ______);{ D. scrie suma S în fișier }\n  close(f);\nend.",
    "answer": [
      "S",
      "a+b"
    ],
    "explanation": "writeln(f, S).<br>Răspuns: S.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-060-A",
    "source": "Banca de itemi teză (Pascal), item 60 A",
    "topic": "pas_fisiere",
    "type": "numeric",
    "prompt": "Fișierul text1.txt conține liniile (fiecare încheiată cu EOL):<br><code>pom 2 ar</code><br><code>ana 17 b</code><br>Ce valoare are variabila <b>nl</b> afișată de program?",
    "code": "var f : text; c : char;\n    nl, nc, nd, ns : integer;\nbegin\n  assign(f,'text1.txt'); reset(f);\n  nl:=0; nc:=0; nd:=0; ns:=0;\n  while not eof(f) do\n  begin\n    while not eoln(f) do\n    begin\n      read(f,c); nc:=nc+1;\n      if c=' ' then ns:=ns+1;\n      if (c>='0') and (c<='9') then nd:=nd+1;\n    end;\n    readln(f); nl:=nl+1;\n  end;\n  close(f);\n  writeln(nl,' ',nc,' ',nd,' ',ns);\nend.",
    "answer": [
      "2"
    ],
    "explanation": "nl = câte o incrementare pentru fiecare linie: 2.<br>Răspuns: 2. (Programul afișează 2 16 3 4.)",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-060-B",
    "source": "Banca de itemi teză (Pascal), item 60 B",
    "topic": "pas_fisiere",
    "type": "numeric",
    "prompt": "Fișierul text1.txt conține liniile (fiecare încheiată cu EOL):<br><code>pom 2 ar</code><br><code>ana 17 b</code><br>Ce valoare are variabila <b>nc</b> afișată de program?",
    "code": "var f : text; c : char;\n    nl, nc, nd, ns : integer;\nbegin\n  assign(f,'text1.txt'); reset(f);\n  nl:=0; nc:=0; nd:=0; ns:=0;\n  while not eof(f) do\n  begin\n    while not eoln(f) do\n    begin\n      read(f,c); nc:=nc+1;\n      if c=' ' then ns:=ns+1;\n      if (c>='0') and (c<='9') then nd:=nd+1;\n    end;\n    readln(f); nl:=nl+1;\n  end;\n  close(f);\n  writeln(nl,' ',nc,' ',nd,' ',ns);\nend.",
    "answer": [
      "16"
    ],
    "explanation": "nc = toate caracterele de pe linii (fără EOL): 8 + 8 = 16.<br>Răspuns: 16. (Programul afișează 2 16 3 4.)",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-060-C",
    "source": "Banca de itemi teză (Pascal), item 60 C",
    "topic": "pas_fisiere",
    "type": "numeric",
    "prompt": "Fișierul text1.txt conține liniile (fiecare încheiată cu EOL):<br><code>pom 2 ar</code><br><code>ana 17 b</code><br>Ce valoare are variabila <b>nd</b> afișată de program?",
    "code": "var f : text; c : char;\n    nl, nc, nd, ns : integer;\nbegin\n  assign(f,'text1.txt'); reset(f);\n  nl:=0; nc:=0; nd:=0; ns:=0;\n  while not eof(f) do\n  begin\n    while not eoln(f) do\n    begin\n      read(f,c); nc:=nc+1;\n      if c=' ' then ns:=ns+1;\n      if (c>='0') and (c<='9') then nd:=nd+1;\n    end;\n    readln(f); nl:=nl+1;\n  end;\n  close(f);\n  writeln(nl,' ',nc,' ',nd,' ',ns);\nend.",
    "answer": [
      "3"
    ],
    "explanation": "nd = cifrele 2, 1, 7 → 3.<br>Răspuns: 3. (Programul afișează 2 16 3 4.)",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-060-D",
    "source": "Banca de itemi teză (Pascal), item 60 D",
    "topic": "pas_fisiere",
    "type": "numeric",
    "prompt": "Fișierul text1.txt conține liniile (fiecare încheiată cu EOL):<br><code>pom 2 ar</code><br><code>ana 17 b</code><br>Ce valoare are variabila <b>ns</b> afișată de program?",
    "code": "var f : text; c : char;\n    nl, nc, nd, ns : integer;\nbegin\n  assign(f,'text1.txt'); reset(f);\n  nl:=0; nc:=0; nd:=0; ns:=0;\n  while not eof(f) do\n  begin\n    while not eoln(f) do\n    begin\n      read(f,c); nc:=nc+1;\n      if c=' ' then ns:=ns+1;\n      if (c>='0') and (c<='9') then nd:=nd+1;\n    end;\n    readln(f); nl:=nl+1;\n  end;\n  close(f);\n  writeln(nl,' ',nc,' ',nd,' ',ns);\nend.",
    "answer": [
      "4"
    ],
    "explanation": "ns = câte 2 spații pe fiecare linie → 4.<br>Răspuns: 4. (Programul afișează 2 16 3 4.)",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-061-A",
    "source": "Banca de itemi teză (Pascal), item 61 A",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Scrie instrucțiunea care asociază fișierul logic f cu fișierul extern rezultat.txt:",
    "code": "var f : text; x : integer;",
    "answer": [
      "assign(f,'rezultat.txt')",
      "assign(f,'rezultat.txt');",
      "assign(f, 'rezultat.txt')",
      "assign(f, 'rezultat.txt');"
    ],
    "explanation": "Răspuns: <code>assign(f,'rezultat.txt');</code>",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-061-B",
    "source": "Banca de itemi teză (Pascal), item 61 B",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Scrie instrucțiunea care deschide fișierul f pentru scriere:",
    "code": "var f : text; x : integer;",
    "answer": [
      "rewrite(f)",
      "rewrite(f);"
    ],
    "explanation": "Răspuns: <code>rewrite(f);</code>",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-061-C",
    "source": "Banca de itemi teză (Pascal), item 61 C",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Scrie instrucțiunea care scrie valoarea variabilei x în fișier și trece la linia următoare:",
    "code": "var f : text; x : integer;",
    "answer": [
      "writeln(f,x)",
      "writeln(f,x);",
      "writeln(f, x)",
      "writeln(f, x);"
    ],
    "explanation": "writeln cu primul parametru f scrie în fișier.<br>Răspuns: <code>writeln(f,x);</code>",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-061-D",
    "source": "Banca de itemi teză (Pascal), item 61 D",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Scrie instrucțiunea care închide fișierul f:",
    "code": "var f : text; x : integer;",
    "answer": [
      "close(f)",
      "close(f);"
    ],
    "explanation": "Răspuns: <code>close(f);</code>",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-062-A",
    "source": "Banca de itemi teză (Pascal), item 62 A",
    "topic": "pas_fisiere",
    "type": "tf",
    "prompt": "Secvența de mai jos este corectă (A) sau greșită (F)?",
    "code": "var f : text;\nassign(f,'a.txt'); reset(f);",
    "answer": [
      "A"
    ],
    "explanation": "Fișierul este asociat și apoi deschis pentru citire – corect.<br>Răspuns: A.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-062-B",
    "source": "Banca de itemi teză (Pascal), item 62 B",
    "topic": "pas_fisiere",
    "type": "tf",
    "prompt": "Secvența de mai jos este corectă (A) sau greșită (F)?",
    "code": "var f : text;\nrewrite(f);",
    "answer": [
      "F"
    ],
    "explanation": "Fișierul nu a fost asociat cu un fișier extern (lipsește assign) înainte de rewrite.<br>Răspuns: F.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-062-C",
    "source": "Banca de itemi teză (Pascal), item 62 C",
    "topic": "pas_fisiere",
    "type": "tf",
    "prompt": "Secvența de mai jos este corectă (A) sau greșită (F)?",
    "code": "var f : text;\nassign(f,'b.txt'); reset(f);\nwrite(f, 5);",
    "answer": [
      "F"
    ],
    "explanation": "Fișierul este deschis cu reset (pentru citire), deci nu se poate scrie în el cu write.<br>Răspuns: F.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-062-D",
    "source": "Banca de itemi teză (Pascal), item 62 D",
    "topic": "pas_fisiere",
    "type": "tf",
    "prompt": "Secvența de mai jos este corectă (A) sau greșită (F)?",
    "code": "var f : text; s : string;\nassign(f,'d.txt'); reset(f);\nwhile not eof(f) do readln(f, s);",
    "answer": [
      "A"
    ],
    "explanation": "Citire linie cu linie până la sfârșitul fișierului – corect.<br>Răspuns: A.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-063-A",
    "source": "Banca de itemi teză (Pascal), item 63 A",
    "topic": "pas_fisiere",
    "type": "numeric",
    "prompt": "Fișierul in1.txt are conținutul:<br><code>2 5&lt;EOL&gt;<br>3 4&lt;EOL&gt;<br>10 1&lt;EOL&gt;&lt;EOF&gt;</code><br>Câte linii va conține fișierul out1.txt?",
    "code": "var f, g : text; a, b : integer;\nbegin\n  assign(f,'in1.txt'); reset(f);\n  assign(g,'out1.txt'); rewrite(g);\n  while not eof(f) do\n  begin\n    readln(f, a, b);\n    writeln(g, a+b, ' ', a*b);\n  end;\n  close(f); close(g);\nend.",
    "answer": [
      "3"
    ],
    "explanation": "Câte o linie scrisă pentru fiecare linie citită: 3.<br>Răspuns: 3.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-063-B",
    "source": "Banca de itemi teză (Pascal), item 63 B",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Fișierul in1.txt are conținutul:<br><code>2 5&lt;EOL&gt;<br>3 4&lt;EOL&gt;<br>10 1&lt;EOL&gt;&lt;EOF&gt;</code><br>Ce va conține prima linie a fișierului out1.txt?",
    "code": "var f, g : text; a, b : integer;\nbegin\n  assign(f,'in1.txt'); reset(f);\n  assign(g,'out1.txt'); rewrite(g);\n  while not eof(f) do\n  begin\n    readln(f, a, b);\n    writeln(g, a+b, ' ', a*b);\n  end;\n  close(f); close(g);\nend.",
    "answer": [
      "7 10",
      "7,10",
      "7, 10",
      "7; 10",
      "7;10"
    ],
    "explanation": "Se citesc a=2, b=5; se scrie a+b=7, spațiu, a·b=10.<br>Răspuns: 7 10.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-063-C",
    "source": "Banca de itemi teză (Pascal), item 63 C",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Fișierul in1.txt are conținutul:<br><code>2 5&lt;EOL&gt;<br>3 4&lt;EOL&gt;<br>10 1&lt;EOL&gt;&lt;EOF&gt;</code><br>Ce va conține a doua linie a fișierului out1.txt?",
    "code": "var f, g : text; a, b : integer;\nbegin\n  assign(f,'in1.txt'); reset(f);\n  assign(g,'out1.txt'); rewrite(g);\n  while not eof(f) do\n  begin\n    readln(f, a, b);\n    writeln(g, a+b, ' ', a*b);\n  end;\n  close(f); close(g);\nend.",
    "answer": [
      "7 12",
      "7,12",
      "7, 12",
      "7; 12",
      "7;12"
    ],
    "explanation": "Se citesc a=3, b=4; se scrie a+b=7, spațiu, a·b=12.<br>Răspuns: 7 12.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-063-D",
    "source": "Banca de itemi teză (Pascal), item 63 D",
    "topic": "pas_fisiere",
    "type": "short",
    "prompt": "Fișierul in1.txt are conținutul:<br><code>2 5&lt;EOL&gt;<br>3 4&lt;EOL&gt;<br>10 1&lt;EOL&gt;&lt;EOF&gt;</code><br>Ce va conține a treia linie a fișierului out1.txt?",
    "code": "var f, g : text; a, b : integer;\nbegin\n  assign(f,'in1.txt'); reset(f);\n  assign(g,'out1.txt'); rewrite(g);\n  while not eof(f) do\n  begin\n    readln(f, a, b);\n    writeln(g, a+b, ' ', a*b);\n  end;\n  close(f); close(g);\nend.",
    "answer": [
      "11 10",
      "11,10",
      "11, 10",
      "11; 10",
      "11;10"
    ],
    "explanation": "Se citesc a=10, b=1; se scrie a+b=11, spațiu, a·b=10.<br>Răspuns: 11 10.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-067-A",
    "source": "Banca de itemi teză (Pascal), item 67 A",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul calculează cantitatea de informație I dintr-un mesaj al unei surse cu m mesaje posibile și cantitatea totală V pentru nr mesaje. Spațiul A: denumirea funcției predefinite care calculează logaritmul natural.",
    "code": "var m, nr : integer; I, V : real;\nbegin\n  m:=8; nr:=500;\n  I:=(A.___)(m)/ln(2);\n  V:=nr*(B.___);\n  writeln(I:0:3, ' ', (C.___):0:1);\n  if V>(D.___) then writeln('mai mult de 1 Kbit');\nend.",
    "answer": [
      "ln"
    ],
    "explanation": "log<sub>2</sub>m = ln(m)/ln(2).<br>Răspuns: ln.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-067-B",
    "source": "Banca de itemi teză (Pascal), item 67 B",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul calculează cantitatea de informație I dintr-un mesaj al unei surse cu m mesaje posibile și cantitatea totală V pentru nr mesaje. Spațiul B: variabila care memorează cantitatea de informație dintr-un mesaj.",
    "code": "var m, nr : integer; I, V : real;\nbegin\n  m:=8; nr:=500;\n  I:=(A.___)(m)/ln(2);\n  V:=nr*(B.___);\n  writeln(I:0:3, ' ', (C.___):0:1);\n  if V>(D.___) then writeln('mai mult de 1 Kbit');\nend.",
    "answer": [
      "I"
    ],
    "explanation": "V = nr · I.<br>Răspuns: I.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-067-C",
    "source": "Banca de itemi teză (Pascal), item 67 C",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul calculează cantitatea de informație I dintr-un mesaj al unei surse cu m mesaje posibile și cantitatea totală V pentru nr mesaje. Spațiul C: variabila care memorează cantitatea totală de informație emisă.",
    "code": "var m, nr : integer; I, V : real;\nbegin\n  m:=8; nr:=500;\n  I:=(A.___)(m)/ln(2);\n  V:=nr*(B.___);\n  writeln(I:0:3, ' ', (C.___):0:1);\n  if V>(D.___) then writeln('mai mult de 1 Kbit');\nend.",
    "answer": [
      "V"
    ],
    "explanation": "Răspuns: V.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-067-D",
    "source": "Banca de itemi teză (Pascal), item 67 D",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul calculează cantitatea de informație I dintr-un mesaj al unei surse cu m mesaje posibile și cantitatea totală V pentru nr mesaje. Spațiul D: numărul de biți dintr-un Kbit.",
    "code": "var m, nr : integer; I, V : real;\nbegin\n  m:=8; nr:=500;\n  I:=(A.___)(m)/ln(2);\n  V:=nr*(B.___);\n  writeln(I:0:3, ' ', (C.___):0:1);\n  if V>(D.___) then writeln('mai mult de 1 Kbit');\nend.",
    "answer": [
      "1024"
    ],
    "explanation": "Conform convenției din barem, 1 Kbit = 2<sup>10</sup> biți = 1024 biți.<br>Răspuns: 1024. (Aici I = 3 biți, V = 1500 biți &gt; 1024.)",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-071-A",
    "source": "Banca de itemi teză (Pascal), item 71 A",
    "topic": "pas_tipuri",
    "type": "short",
    "prompt": "Se citește un caracter c. Programul afișează poziția caracterului în tabelul ASCII și precizează cărei mulțimi îi aparține: M1 = {A..Z}, M2 = {a..z}, M3 = {0..9}. Se cunosc: 'A' = 65, 'a' = 97, '0' = 48. Ce se completează în spațiul A (poziția caracterului c în tabelul ASCII)?",
    "code": "var c : char; k : integer;\nbegin\n  readln(c);\n  k := (A.______);\n  writeln('Pozitia: ', k);\n  if (k >= 65) and (k <= 90) then writeln('M1')\n  else if (B.______) then writeln('M2')\n  else if (k >= 48) and (k <= 57) then writeln('M3')\n  else writeln('Alt simbol');\n  if (k >= 97) and (k <= 122) then\n  begin\n    writeln(chr(k - (C.____)));\n    writeln(chr(ord('A') + (D.____)));\n  end;\nend.",
    "answer": [
      "ord(c)",
      "ord(c);"
    ],
    "explanation": "Funcția ord returnează codul (poziția) caracterului.<br>Răspuns: ord(c).",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-071-B",
    "source": "Banca de itemi teză (Pascal), item 71 B",
    "topic": "pas_tipuri",
    "type": "short",
    "prompt": "Se citește un caracter c. Programul afișează poziția caracterului în tabelul ASCII și precizează cărei mulțimi îi aparține: M1 = {A..Z}, M2 = {a..z}, M3 = {0..9}. Se cunosc: 'A' = 65, 'a' = 97, '0' = 48. Ce condiție se completează în spațiul B (caracterul este literă mică)?",
    "code": "var c : char; k : integer;\nbegin\n  readln(c);\n  k := (A.______);\n  writeln('Pozitia: ', k);\n  if (k >= 65) and (k <= 90) then writeln('M1')\n  else if (B.______) then writeln('M2')\n  else if (k >= 48) and (k <= 57) then writeln('M3')\n  else writeln('Alt simbol');\n  if (k >= 97) and (k <= 122) then\n  begin\n    writeln(chr(k - (C.____)));\n    writeln(chr(ord('A') + (D.____)));\n  end;\nend.",
    "answer": [
      "(k>=97) and (k<=122)",
      "(k>=97) and (k<=122);",
      "(k>=97)and(k<=122)",
      "(k>=97)and(k<=122);",
      "(k<=122) and (k>=97)",
      "(k<=122) and (k>=97);",
      "(k<=122)and(k>=97)",
      "(k<=122)and(k>=97);",
      "(c>='a') and (c<='z')",
      "(c>='a') and (c<='z');",
      "(c>='a')and(c<='z')",
      "(c>='a')and(c<='z');",
      "c in ['a'..'z']",
      "c in ['a'..'z'];",
      "cin['a'..'z']",
      "cin['a'..'z'];",
      "k in [97..122]",
      "k in [97..122];",
      "kin[97..122]",
      "kin[97..122];"
    ],
    "explanation": "Literele mici au codurile 97..122.<br>Răspuns: (k &gt;= 97) and (k &lt;= 122).",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-071-C",
    "source": "Banca de itemi teză (Pascal), item 71 C",
    "topic": "pas_tipuri",
    "type": "numeric",
    "prompt": "Se citește un caracter c. Programul afișează poziția caracterului în tabelul ASCII și precizează cărei mulțimi îi aparține: M1 = {A..Z}, M2 = {a..z}, M3 = {0..9}. Se cunosc: 'A' = 65, 'a' = 97, '0' = 48. Ce număr se completează în spațiul C, astfel încât <code>chr(k - (C))</code> să afișeze litera mare corespunzătoare literei mici citite?",
    "code": "var c : char; k : integer;\nbegin\n  readln(c);\n  k := (A.______);\n  writeln('Pozitia: ', k);\n  if (k >= 65) and (k <= 90) then writeln('M1')\n  else if (B.______) then writeln('M2')\n  else if (k >= 48) and (k <= 57) then writeln('M3')\n  else writeln('Alt simbol');\n  if (k >= 97) and (k <= 122) then\n  begin\n    writeln(chr(k - (C.____)));\n    writeln(chr(ord('A') + (D.____)));\n  end;\nend.",
    "answer": [
      "32"
    ],
    "explanation": "Diferența dintre literele mici și cele mari: 97 − 65 = 32 (de ex. 'b' = 98 → 66 = 'B').<br>Răspuns: 32.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-071-D",
    "source": "Banca de itemi teză (Pascal), item 71 D (reformulat)",
    "topic": "pas_tipuri",
    "type": "short",
    "prompt": "Ce caracter afișează instrucțiunea <code>writeln(chr(ord('A') + 4));</code>?",
    "code": "var c : char; k : integer;\nbegin\n  readln(c);\n  k := (A.______);\n  writeln('Pozitia: ', k);\n  if (k >= 65) and (k <= 90) then writeln('M1')\n  else if (B.______) then writeln('M2')\n  else if (k >= 48) and (k <= 57) then writeln('M3')\n  else writeln('Alt simbol');\n  if (k >= 97) and (k <= 122) then\n  begin\n    writeln(chr(k - (C.____)));\n    writeln(chr(ord('A') + (D.____)));\n  end;\nend.",
    "answer": [
      "E"
    ],
    "explanation": "ord('A') = 65; 65 + 4 = 69; chr(69) = 'E'.<br>Răspuns: E.<br>Notă: în original, spațiul D are răspunsul 4 în barem, dar enunțul nu precizează ce trebuie afișat; de aceea întrebarea a fost reformulată.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-072-A",
    "source": "Banca de itemi teză (Pascal), item 72 A",
    "topic": "pas_tipuri",
    "type": "numeric",
    "prompt": "Se cunosc: 'A' are poziția 65, 'a' are poziția 97; literele au poziții consecutive. Ce afișează instrucțiunea { A }?",
    "code": "var c : char; k : integer;\nbegin\n  c := 'B';\n  k := ord(c);\n  writeln(k);                    { A }\n  c := chr(k + 32);\n  writeln(c);                    { B }\n  writeln(ord(c) - ord('a'));    { C }\n  k := 0;\n  for c := 'a' to 'e' do\n    k := k + ord(c) - 96;\n  writeln(k);                    { D }\nend.",
    "answer": [
      "66"
    ],
    "explanation": "ord('B') = 65 + 1 = 66.<br>Răspuns: 66.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-072-B",
    "source": "Banca de itemi teză (Pascal), item 72 B",
    "topic": "pas_tipuri",
    "type": "short",
    "prompt": "Se cunosc: 'A' are poziția 65, 'a' are poziția 97; literele au poziții consecutive. Ce afișează instrucțiunea { B }?",
    "code": "var c : char; k : integer;\nbegin\n  c := 'B';\n  k := ord(c);\n  writeln(k);                    { A }\n  c := chr(k + 32);\n  writeln(c);                    { B }\n  writeln(ord(c) - ord('a'));    { C }\n  k := 0;\n  for c := 'a' to 'e' do\n    k := k + ord(c) - 96;\n  writeln(k);                    { D }\nend.",
    "answer": [
      "b"
    ],
    "explanation": "chr(66 + 32) = chr(98) = 'b'.<br>Răspuns: b.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-072-C",
    "source": "Banca de itemi teză (Pascal), item 72 C",
    "topic": "pas_tipuri",
    "type": "numeric",
    "prompt": "Se cunosc: 'A' are poziția 65, 'a' are poziția 97; literele au poziții consecutive. Ce afișează instrucțiunea { C }?",
    "code": "var c : char; k : integer;\nbegin\n  c := 'B';\n  k := ord(c);\n  writeln(k);                    { A }\n  c := chr(k + 32);\n  writeln(c);                    { B }\n  writeln(ord(c) - ord('a'));    { C }\n  k := 0;\n  for c := 'a' to 'e' do\n    k := k + ord(c) - 96;\n  writeln(k);                    { D }\nend.",
    "answer": [
      "1"
    ],
    "explanation": "ord('b') − ord('a') = 98 − 97 = 1.<br>Răspuns: 1.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-072-D",
    "source": "Banca de itemi teză (Pascal), item 72 D",
    "topic": "pas_tipuri",
    "type": "numeric",
    "prompt": "Se cunosc: 'A' are poziția 65, 'a' are poziția 97; literele au poziții consecutive. Ce afișează instrucțiunea { D }?",
    "code": "var c : char; k : integer;\nbegin\n  c := 'B';\n  k := ord(c);\n  writeln(k);                    { A }\n  c := chr(k + 32);\n  writeln(c);                    { B }\n  writeln(ord(c) - ord('a'));    { C }\n  k := 0;\n  for c := 'a' to 'e' do\n    k := k + ord(c) - 96;\n  writeln(k);                    { D }\nend.",
    "answer": [
      "15"
    ],
    "explanation": "ord(c) − 96 dă 1, 2, 3, 4, 5 pentru 'a'..'e'; suma = 15.<br>Răspuns: 15.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-075-A",
    "source": "Banca de itemi teză (Pascal), item 75 A",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Pentru un termometru: smin, smax – limitele intervalului, ds – pasul de cuantificare, T – durata mesajului, dt – perioada de eșantionare. Relații: m = T/Δt + 1; n = |smax − smin|/Δs + 1; I = log<sub>2</sub>n; V = m · I. Pentru intrarea <code>34 42 0.1</code> și <code>10 2</code> se afișează <code>6.34 38.04</code>. Ce se completează în spațiul (A)?",
    "code": "var smin, smax, ds, T, dt, Inf, V : real;\n    m, n : integer;\nbegin\n  readln(smin, smax, ds);\n  readln(T, dt);\n  n := round(abs((A) - smin) / ds) + 1;\n  m := round(T / (B)) + 1;\n  Inf := ln(n) / ln((C));\n  V := (D) * Inf;\n  writeln(Inf:0:2, ' ', V:0:2);\nend.",
    "answer": [
      "smax"
    ],
    "explanation": "n = |smax − smin|/Δs + 1 → abs(smax − smin).<br>Verificare: n = 81, m = 6, I = log<sub>2</sub>81 ≈ 6,34 biți, V = 6 · 6,34 ≈ 38,04 biți.<br>Răspuns: smax.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-075-B",
    "source": "Banca de itemi teză (Pascal), item 75 B",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Pentru un termometru: smin, smax – limitele intervalului, ds – pasul de cuantificare, T – durata mesajului, dt – perioada de eșantionare. Relații: m = T/Δt + 1; n = |smax − smin|/Δs + 1; I = log<sub>2</sub>n; V = m · I. Pentru intrarea <code>34 42 0.1</code> și <code>10 2</code> se afișează <code>6.34 38.04</code>. Ce se completează în spațiul (B)?",
    "code": "var smin, smax, ds, T, dt, Inf, V : real;\n    m, n : integer;\nbegin\n  readln(smin, smax, ds);\n  readln(T, dt);\n  n := round(abs((A) - smin) / ds) + 1;\n  m := round(T / (B)) + 1;\n  Inf := ln(n) / ln((C));\n  V := (D) * Inf;\n  writeln(Inf:0:2, ' ', V:0:2);\nend.",
    "answer": [
      "dt"
    ],
    "explanation": "m = T/Δt + 1 → T / dt.<br>Verificare: n = 81, m = 6, I = log<sub>2</sub>81 ≈ 6,34 biți, V = 6 · 6,34 ≈ 38,04 biți.<br>Răspuns: dt.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-075-C",
    "source": "Banca de itemi teză (Pascal), item 75 C",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Pentru un termometru: smin, smax – limitele intervalului, ds – pasul de cuantificare, T – durata mesajului, dt – perioada de eșantionare. Relații: m = T/Δt + 1; n = |smax − smin|/Δs + 1; I = log<sub>2</sub>n; V = m · I. Pentru intrarea <code>34 42 0.1</code> și <code>10 2</code> se afișează <code>6.34 38.04</code>. Ce se completează în spațiul (C)?",
    "code": "var smin, smax, ds, T, dt, Inf, V : real;\n    m, n : integer;\nbegin\n  readln(smin, smax, ds);\n  readln(T, dt);\n  n := round(abs((A) - smin) / ds) + 1;\n  m := round(T / (B)) + 1;\n  Inf := ln(n) / ln((C));\n  V := (D) * Inf;\n  writeln(Inf:0:2, ' ', V:0:2);\nend.",
    "answer": [
      "2"
    ],
    "explanation": "log<sub>2</sub>n = ln(n)/ln(2).<br>Verificare: n = 81, m = 6, I = log<sub>2</sub>81 ≈ 6,34 biți, V = 6 · 6,34 ≈ 38,04 biți.<br>Răspuns: 2.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-075-D",
    "source": "Banca de itemi teză (Pascal), item 75 D",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Pentru un termometru: smin, smax – limitele intervalului, ds – pasul de cuantificare, T – durata mesajului, dt – perioada de eșantionare. Relații: m = T/Δt + 1; n = |smax − smin|/Δs + 1; I = log<sub>2</sub>n; V = m · I. Pentru intrarea <code>34 42 0.1</code> și <code>10 2</code> se afișează <code>6.34 38.04</code>. Ce se completează în spațiul (D)?",
    "code": "var smin, smax, ds, T, dt, Inf, V : real;\n    m, n : integer;\nbegin\n  readln(smin, smax, ds);\n  readln(T, dt);\n  n := round(abs((A) - smin) / ds) + 1;\n  m := round(T / (B)) + 1;\n  Inf := ln(n) / ln((C));\n  V := (D) * Inf;\n  writeln(Inf:0:2, ' ', V:0:2);\nend.",
    "answer": [
      "m"
    ],
    "explanation": "V = m · I.<br>Verificare: n = 81, m = 6, I = log<sub>2</sub>81 ≈ 6,34 biți, V = 6 · 6,34 ≈ 38,04 biți.<br>Răspuns: m.",
    "points": 1,
    "weight": 2
  },
  {
    "id": "pbank-076-A",
    "source": "Banca de itemi teză (Pascal), item 76 A",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Se citește un cuvânt binar de n cifre (n ≤ 30). Programul afișează semnalul „prezență/absență de impuls” (1 → I, 0 → _), numărul de impulsuri și de absențe, apoi semnalul „impuls pozitiv/negativ” (1 → +, 0 → -). Pentru 9 și 100110101 se afișează: I__II_I_I, Impulsuri: 5 Absente: 4, +--++-+-+. Ce se completează în spațiul (A)?",
    "code": "var a : array [1..30] of char;\n    n, i, k : integer;\nbegin\n  readln(n);\n  for i := 1 to n do read(a[i]);\n  readln;\n  k := 0;\n  for i := 1 to n do\n    if a[i] = (A) then\n    begin\n      write('I');\n      k := (B);\n    end\n    else write('_');\n  writeln;\n  writeln('Impulsuri: ', k, ' Absente: ', (C));\n  for i := 1 to n do\n    if a[i] = '1' then write('+') else write((D));\nend.",
    "answer": [
      "'1'",
      "'1';"
    ],
    "explanation": "Impuls = cifra '1' (caracter, între apostrofuri).<br>Răspuns: '1'",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-076-B",
    "source": "Banca de itemi teză (Pascal), item 76 B",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Se citește un cuvânt binar de n cifre (n ≤ 30). Programul afișează semnalul „prezență/absență de impuls” (1 → I, 0 → _), numărul de impulsuri și de absențe, apoi semnalul „impuls pozitiv/negativ” (1 → +, 0 → -). Pentru 9 și 100110101 se afișează: I__II_I_I, Impulsuri: 5 Absente: 4, +--++-+-+. Ce se completează în spațiul (B)?",
    "code": "var a : array [1..30] of char;\n    n, i, k : integer;\nbegin\n  readln(n);\n  for i := 1 to n do read(a[i]);\n  readln;\n  k := 0;\n  for i := 1 to n do\n    if a[i] = (A) then\n    begin\n      write('I');\n      k := (B);\n    end\n    else write('_');\n  writeln;\n  writeln('Impulsuri: ', k, ' Absente: ', (C));\n  for i := 1 to n do\n    if a[i] = '1' then write('+') else write((D));\nend.",
    "answer": [
      "k+1",
      "k+1;",
      "1+k",
      "1+k;",
      "succ(k)",
      "succ(k);"
    ],
    "explanation": "k numără impulsurile: k := k + 1.<br>Răspuns: k+1",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-076-C",
    "source": "Banca de itemi teză (Pascal), item 76 C",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Se citește un cuvânt binar de n cifre (n ≤ 30). Programul afișează semnalul „prezență/absență de impuls” (1 → I, 0 → _), numărul de impulsuri și de absențe, apoi semnalul „impuls pozitiv/negativ” (1 → +, 0 → -). Pentru 9 și 100110101 se afișează: I__II_I_I, Impulsuri: 5 Absente: 4, +--++-+-+. Ce se completează în spațiul (C)?",
    "code": "var a : array [1..30] of char;\n    n, i, k : integer;\nbegin\n  readln(n);\n  for i := 1 to n do read(a[i]);\n  readln;\n  k := 0;\n  for i := 1 to n do\n    if a[i] = (A) then\n    begin\n      write('I');\n      k := (B);\n    end\n    else write('_');\n  writeln;\n  writeln('Impulsuri: ', k, ' Absente: ', (C));\n  for i := 1 to n do\n    if a[i] = '1' then write('+') else write((D));\nend.",
    "answer": [
      "n-k",
      "n-k;"
    ],
    "explanation": "Absențe = total − impulsuri = n − k.<br>Răspuns: n-k",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-076-D",
    "source": "Banca de itemi teză (Pascal), item 76 D",
    "topic": "pas_tablou",
    "type": "short",
    "prompt": "Se citește un cuvânt binar de n cifre (n ≤ 30). Programul afișează semnalul „prezență/absență de impuls” (1 → I, 0 → _), numărul de impulsuri și de absențe, apoi semnalul „impuls pozitiv/negativ” (1 → +, 0 → -). Pentru 9 și 100110101 se afișează: I__II_I_I, Impulsuri: 5 Absente: 4, +--++-+-+. Ce se completează în spațiul (D)?",
    "code": "var a : array [1..30] of char;\n    n, i, k : integer;\nbegin\n  readln(n);\n  for i := 1 to n do read(a[i]);\n  readln;\n  k := 0;\n  for i := 1 to n do\n    if a[i] = (A) then\n    begin\n      write('I');\n      k := (B);\n    end\n    else write('_');\n  writeln;\n  writeln('Impulsuri: ', k, ' Absente: ', (C));\n  for i := 1 to n do\n    if a[i] = '1' then write('+') else write((D));\nend.",
    "answer": [
      "'-'",
      "'-';"
    ],
    "explanation": "Cifra 0 → impuls negativ, notat '-'.<br>Răspuns: '-'",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-077-P",
    "source": "Banca de itemi teză (Pascal), item 77 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Notele (numere întregi de la 1 la 10) obținute de n elevi (n ≤ 100) la o lucrare se memorează într-un tablou unidimensional. Elaborează un program Pascal care citește de la tastatură valoarea n și notele elevilor și afișează pe ecran: a) media aritmetică a notelor; b) numărul de note mai mici decât 5; c) cea mai mare notă.",
    "answer": [
      "program P11;\nconst nmax=100;\ntype Note=array [1..nmax] of integer;\nvar a : Note;\n    n, i, k, mx : integer;\n    s : real;\nbegin\n  write('n='); readln(n);\n  for i:=1 to n do read(a[i]);\n  s:=0; k:=0; mx:=a[1];\n  for i:=1 to n do\n  begin\n    s:=s+a[i];\n    if a[i]<5 then k:=k+1;\n    if a[i]>mx then mx:=a[i];\n  end;\n  writeln('Media=', s/n:0:2);\n  writeln('Note sub 5: ', k);\n  writeln('Nota maxima: ', mx);\nend."
    ],
    "explanation": "<b>Barem (6 p):</b><br>Declararea corectă a tipului tablou și a variabilelor – 1p<br>Citirea corectă a datelor – 1p<br>Calcularea corectă a mediei aritmetice – 1p<br>Determinarea numărului de note mai mici decât 5 – 1p<br>Determinarea celei mai mari note – 1p<br>Afișarea rezultatelor și structura corectă a programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 6,
    "weight": 3
  },
  {
    "id": "pbank-077-A",
    "source": "Banca de itemi teză (Pascal), item 77 A (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Pentru programul de la itemul 77 (note), se introduc n = 5 și notele <code>7 4 10 3 8</code>. Ce medie se afișează (cu două zecimale)?",
    "answer": [
      "6.40",
      "6.4"
    ],
    "explanation": "s = 7+4+10+3+8 = 32; 32/5 = 6.40.<br>Răspuns: 6.40.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-077-B",
    "source": "Banca de itemi teză (Pascal), item 77 B (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Pentru programul de la itemul 77 (note), se introduc n = 5 și notele <code>7 4 10 3 8</code>. Câte note mai mici decât 5 se afișează?",
    "answer": [
      "2"
    ],
    "explanation": "Notele 4 și 3.<br>Răspuns: 2.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-077-C",
    "source": "Banca de itemi teză (Pascal), item 77 C (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Pentru programul de la itemul 77 (note), se introduc n = 5 și notele <code>7 4 10 3 8</code>. Ce notă maximă se afișează?",
    "answer": [
      "10"
    ],
    "explanation": "Răspuns: 10.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-080-P",
    "source": "Banca de itemi teză (Pascal), item 80 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Stația meteorologică din Cahul măsoară zilnic, la ora 12:00, temperatura aerului. Pentru n zile consecutive (1 ≤ n ≤ 31), valorile au fost stocate în fișierul text temp.in: prima linie conține n și p (−30 ≤ p ≤ 45), a doua linie – n temperaturi întregi. Scrie un program Pascal care determină: cea mai mare temperatură; numărul de zile cu temperatura strict mai mare decât p; numărul de ordine al zilei cu cea mai mică temperatură (unică). Rezultatele se scriu în fișierul temp.out, câte unul pe linie.<br>Exemplu: temp.in: <code>7 18</code> / <code>15 22 19 25 12 18 20</code> → temp.out: <code>25</code> / <code>4</code> / <code>5</code>.",
    "answer": [
      "program Meteo;\nvar f, g : text;\n    T : array [1..31] of integer;\n    n, p, i, k, mx, imin : integer;\nbegin\n  assign(f,'temp.in'); reset(f);\n  assign(g,'temp.out'); rewrite(g);\n  readln(f,n,p);\n  for i:=1 to n do read(f,T[i]);\n  mx:=T[1]; imin:=1; k:=0;\n  for i:=1 to n do\n  begin\n    if T[i]>mx then mx:=T[i];\n    if T[i]<T[imin] then imin:=i;\n    if T[i]>p then k:=k+1;\n  end;\n  writeln(g,mx);\n  writeln(g,k);\n  writeln(g,imin);\n  close(f); close(g);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Declararea corectă a tabloului și a variabilelor – 1p<br>Deschiderea și închiderea fișierelor text (citire / scriere) – 1p<br>Citirea corectă a datelor din fișier – 2p<br>Determinarea corectă a temperaturii maxime și a zilei cu temperatura minimă – 2p<br>Numărarea corectă a zilelor cu temperatura mai mare decât p – 2p<br>Scrierea corectă a rezultatelor în fișier – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-080-A",
    "source": "Banca de itemi teză (Pascal), item 80 A (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 80 (meteo). Fișierul temp.in conține:<br><code>7 18<br>15 22 19 25 12 18 20</code><br>Ce scrie programul pe prima linie din temp.out (temperatura maximă)?",
    "answer": [
      "25"
    ],
    "explanation": "Maximul dintre valori: 25.<br>Răspuns: 25.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-080-B",
    "source": "Banca de itemi teză (Pascal), item 80 B (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 80 (meteo). Fișierul temp.in conține:<br><code>7 18<br>15 22 19 25 12 18 20</code><br>Ce scrie pe a doua linie (zile cu temperatura &gt; p = 18)?",
    "answer": [
      "4"
    ],
    "explanation": "22, 19, 25, 20 (18 nu e strict mai mare).<br>Răspuns: 4.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-080-C",
    "source": "Banca de itemi teză (Pascal), item 80 C (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 80 (meteo). Fișierul temp.in conține:<br><code>7 18<br>15 22 19 25 12 18 20</code><br>Ce scrie pe a treia linie (ziua cu temperatura minimă)?",
    "answer": [
      "5"
    ],
    "explanation": "Minimul 12 este în ziua 5.<br>Răspuns: 5.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-081-P",
    "source": "Banca de itemi teză (Pascal), item 81 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Mesajul de pe panoul electronic al unui liceu (o propoziție din cuvinte scrise cu litere mici, separate prin câte un spațiu, cel mult 200 de caractere, fără spații la capete și fără spații consecutive) se află pe o singură linie în fișierul text mesaj.in. Scrie un program Pascal care determină: numărul de cuvinte; numărul de apariții ale literei a; șirul obținut prin înlocuirea fiecărui spațiu cu caracterul _. Rezultatele se scriu în mesaj.out, câte unul pe linie.<br>Exemplu: <code>ana are mere dulci</code> → <code>4</code> / <code>3</code> / <code>ana_are_mere_dulci</code>.",
    "answer": [
      "program Mesaj;\nvar f, g : text;\n    S : string;\n    i, L, cuv, na : integer;\nbegin\n  assign(f,'mesaj.in'); reset(f);\n  assign(g,'mesaj.out'); rewrite(g);\n  readln(f,S);\n  L:=length(S); cuv:=1; na:=0;\n  for i:=1 to L do\n    if S[i]=' ' then\n    begin\n      cuv:=cuv+1;\n      S[i]:='_';\n    end\n    else if S[i]='a' then na:=na+1;\n  writeln(g,cuv);\n  writeln(g,na);\n  writeln(g,S);\n  close(f); close(g);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Declararea corectă a variabilelor – 1p<br>Deschiderea și închiderea fișierelor text (citire / scriere) – 1p<br>Citirea corectă a datelor din fișier – 2p<br>Determinarea corectă a numărului de cuvinte și a numărului de apariții ale literei a – 2p<br>Înlocuirea corectă a spațiilor cu caracterul _ – 2p<br>Scrierea corectă a rezultatelor în fișier – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-081-A",
    "source": "Banca de itemi teză (Pascal), item 81 A (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 81. Fișierul mesaj.in conține: <code>ana are mere dulci</code>. Câte cuvinte se scriu pe prima linie din mesaj.out?",
    "answer": [
      "4"
    ],
    "explanation": "Nr. cuvinte = nr. spații + 1 = 3 + 1 = 4.<br>Răspuns: 4.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-081-B",
    "source": "Banca de itemi teză (Pascal), item 81 B (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 81. Fișierul mesaj.in conține: <code>ana are mere dulci</code>. Câte apariții ale literei a se scriu pe linia a doua?",
    "answer": [
      "3"
    ],
    "explanation": "ana (2) + are (1) = 3.<br>Răspuns: 3.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-081-C",
    "source": "Banca de itemi teză (Pascal), item 81 C (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 81. Fișierul mesaj.in conține: <code>ana are mere dulci</code>. Ce șir se scrie pe linia a treia?",
    "answer": [
      "ana_are_mere_dulci"
    ],
    "explanation": "Fiecare spațiu devine _.<br>Răspuns: ana_are_mere_dulci.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-082-P",
    "source": "Banca de itemi teză (Pascal), item 82 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "La concursul „Meșterul Manole” s-au înscris n participanți (1 ≤ n ≤ 20). Fișierul nume.in conține pe prima linie n, apoi câte un nume pe linie (cel mult 30 de litere mici, fără spații). Scrie un program Pascal care memorează numele într-un tablou unidimensional și determină: lungimea celui mai lung nume (unic); numărul de ordine al participantului cu cel mai lung nume; numărul de nume care încep și se termină cu aceeași literă. Rezultatele se scriu în nume.out, câte unul pe linie.<br>Exemplu: <code>4 / ana / victor / elena / radar</code> → <code>6 / 2 / 2</code>.",
    "answer": [
      "program Participanti;\ntype Lista = array [1..20] of string[30];\nvar f, g : text;\n    Nm : Lista;\n    n, i, lmax, imax, k : integer;\nbegin\n  assign(f,'nume.in'); reset(f);\n  assign(g,'nume.out'); rewrite(g);\n  readln(f,n);\n  for i:=1 to n do readln(f,Nm[i]);\n  lmax:=0; imax:=0; k:=0;\n  for i:=1 to n do\n  begin\n    if length(Nm[i])>lmax then\n    begin\n      lmax:=length(Nm[i]); imax:=i;\n    end;\n    if Nm[i][1]=Nm[i][length(Nm[i])] then k:=k+1;\n  end;\n  writeln(g,lmax);\n  writeln(g,imax);\n  writeln(g,k);\n  close(f); close(g);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Declararea corectă a variabilelor (tablou de șiruri) – 1p<br>Deschiderea și închiderea fișierelor text (citire / scriere) – 1p<br>Citirea corectă a datelor din fișier – 2p<br>Determinarea corectă a lungimii maxime și a numărului de ordine al participantului – 2p<br>Numărarea corectă a numelor care încep și se termină cu aceeași literă – 2p<br>Scrierea corectă a rezultatelor în fișier – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-082-A",
    "source": "Banca de itemi teză (Pascal), item 82 A (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 82. Fișierul nume.in conține: <code>4</code>, <code>ana</code>, <code>victor</code>, <code>elena</code>, <code>radar</code> (câte unul pe linie). Ce se scrie pe prima linie (lungimea celui mai lung nume)?",
    "answer": [
      "6"
    ],
    "explanation": "victor are 6 litere.<br>Răspuns: 6.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-082-B",
    "source": "Banca de itemi teză (Pascal), item 82 B (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 82. Fișierul nume.in conține: <code>4</code>, <code>ana</code>, <code>victor</code>, <code>elena</code>, <code>radar</code> (câte unul pe linie). Ce se scrie pe linia a doua (numărul de ordine al celui mai lung nume)?",
    "answer": [
      "2"
    ],
    "explanation": "victor este al 2-lea.<br>Răspuns: 2.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-082-C",
    "source": "Banca de itemi teză (Pascal), item 82 C (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 82. Fișierul nume.in conține: <code>4</code>, <code>ana</code>, <code>victor</code>, <code>elena</code>, <code>radar</code> (câte unul pe linie). Ce se scrie pe linia a treia (nume care încep și se termină cu aceeași literă)?",
    "answer": [
      "2"
    ],
    "explanation": "ana (a…a) și radar (r…r); elena începe cu e și se termină cu a.<br>Răspuns: 2.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-083-P",
    "source": "Banca de itemi teză (Pascal), item 83 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Librăria „Pagina” are n cărți (1 ≤ n ≤ 30). Pentru fiecare carte se cunosc titlul (cel mult 40 de caractere, poate conține spații), anul apariției și prețul (întreg). Fișierul carti.in conține pe prima linie n; pentru fiecare carte – o linie cu titlul și o linie cu anul și prețul. Scrie un program Pascal care memorează datele într-un tablou unidimensional de articole și determină: titlul cărții cu cel mai mare preț; numărul de cărți apărute după anul 2010; lista cărților (titlu și an) în ordinea crescătoare a anului. Rezultatele se scriu în carti.out.<br>Exemplu: <code>3 / Poarta soarelui / 1998 45 / Drum spre izvor / 2012 60 / Cantecul toamnei / 2005 38</code> → <code>Drum spre izvor / 1 / Poarta soarelui 1998 / Cantecul toamnei 2005 / Drum spre izvor 2012</code>.",
    "answer": [
      "program Librarie;\ntype Carte = record\n       Titlu : string;\n       An, Pret : integer;\n     end;\n     Lista = array [1..30] of Carte;\nvar f, g : text;\n    C : Lista;\n    X : Carte;\n    n, i, j, k, imax : integer;\nbegin\n  assign(f,'carti.in'); reset(f);\n  assign(g,'carti.out'); rewrite(g);\n  readln(f,n);\n  for i:=1 to n do\n  begin\n    readln(f,C[i].Titlu);\n    readln(f,C[i].An,C[i].Pret);\n  end;\n  imax:=1; k:=0;\n  for i:=1 to n do\n  begin\n    if C[i].Pret>C[imax].Pret then imax:=i;\n    if C[i].An>2010 then k:=k+1;\n  end;\n  writeln(g,C[imax].Titlu);\n  writeln(g,k);\n  for i:=1 to n-1 do\n    for j:=i+1 to n do\n      if C[i].An>C[j].An then\n      begin\n        X:=C[i]; C[i]:=C[j]; C[j]:=X;\n      end;\n  for i:=1 to n do\n    writeln(g,C[i].Titlu,' ',C[i].An);\n  close(f); close(g);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Descrierea tipului articol și declararea variabilelor – 1p<br>Deschiderea și închiderea fișierelor text (citire / scriere) – 1p<br>Citirea corectă a datelor din fișier – 2p<br>Determinarea cărții cu prețul maxim și a numărului de cărți apărute după 2010 – 2p<br>Ordonarea corectă după anul apariției (interschimbarea articolelor) – 2p<br>Scrierea corectă a rezultatelor în fișier – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-083-A",
    "source": "Banca de itemi teză (Pascal), item 83 A (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 83 (librăria). carti.in: <code>3</code> / <code>Poarta soarelui</code> / <code>1998 45</code> / <code>Drum spre izvor</code> / <code>2012 60</code> / <code>Cantecul toamnei</code> / <code>2005 38</code>. Ce titlu se scrie pe prima linie (cartea cu cel mai mare preț)?",
    "answer": [
      "Drum spre izvor"
    ],
    "explanation": "Prețurile: 45, 60, 38 → maxim 60.<br>Răspuns: Drum spre izvor.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-083-B",
    "source": "Banca de itemi teză (Pascal), item 83 B (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 83 (librăria). carti.in: <code>3</code> / <code>Poarta soarelui</code> / <code>1998 45</code> / <code>Drum spre izvor</code> / <code>2012 60</code> / <code>Cantecul toamnei</code> / <code>2005 38</code>. Ce număr se scrie pe linia a doua (cărți apărute după 2010)?",
    "answer": [
      "1"
    ],
    "explanation": "Doar 2012 &gt; 2010.<br>Răspuns: 1.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-083-C",
    "source": "Banca de itemi teză (Pascal), item 83 C (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 83 (librăria). carti.in: <code>3</code> / <code>Poarta soarelui</code> / <code>1998 45</code> / <code>Drum spre izvor</code> / <code>2012 60</code> / <code>Cantecul toamnei</code> / <code>2005 38</code>. Ce titlu apare pe linia a treia (prima carte după ordonarea crescătoare a anului)? Scrie doar titlul.",
    "answer": [
      "Poarta soarelui",
      "Poarta soarelui 1998"
    ],
    "explanation": "Anii: 1998 &lt; 2005 &lt; 2012.<br>Răspuns: Poarta soarelui (1998).",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-084-P",
    "source": "Banca de itemi teză (Pascal), item 84 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "O firmă agricolă arendează n loturi (1 ≤ n ≤ 20), dreptunghiulare, cu laturile paralele cu axele. Fiecare lot are o denumire și coordonatele colțului stânga-jos A(x, y) și dreapta-sus B(x, y). Fișierul loturi.in conține n pe prima linie; pentru fiecare lot – o linie cu denumirea și o linie cu A.x A.y B.x B.y. Scrie un program Pascal care memorează datele într-un tablou de articole (articolul Teren are câmpul Nume și câmpurile A, B de tip articol Pozitie cu câmpurile x, y) și determină: suprafața totală; denumirea lotului cu cea mai mare suprafață; numărul de loturi pătrate. Se va utiliza instrucțiunea <b>with</b>. Rezultatele se scriu în loturi.out.<br>Exemplu: <code>3 / Livada / 0 0 6 4 / Gradina / 1 1 4 4 / Pasune / 2 0 10 5</code> → <code>73 / Pasune / 1</code>.",
    "answer": [
      "program Loturi;\ntype Pozitie = record\n       x, y : integer;\n     end;\n     Teren = record\n       Nume : string;\n       A, B : Pozitie;\n     end;\n     Lista = array [1..20] of Teren;\nvar f, g : text;\n    T : Lista;\n    n, i, lat, inalt, arie, total, amax, imax, k : integer;\nbegin\n  assign(f,'loturi.in'); reset(f);\n  assign(g,'loturi.out'); rewrite(g);\n  readln(f,n);\n  for i:=1 to n do\n    with T[i] do\n    begin\n      readln(f,Nume);\n      readln(f,A.x,A.y,B.x,B.y);\n    end;\n  total:=0; amax:=0; imax:=0; k:=0;\n  for i:=1 to n do\n    with T[i] do\n    begin\n      lat:=B.x-A.x; inalt:=B.y-A.y;\n      arie:=lat*inalt;\n      total:=total+arie;\n      if arie>amax then\n      begin\n        amax:=arie; imax:=i;\n      end;\n      if lat=inalt then k:=k+1;\n    end;\n  writeln(g,total);\n  writeln(g,T[imax].Nume);\n  writeln(g,k);\n  close(f); close(g);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Descrierea tipurilor articol imbricate și declararea tabloului și a variabilelor – 1p<br>Deschiderea și închiderea fișierelor text (citire / scriere) – 1p<br>Citirea corectă a datelor din fișier – 2p<br>Calcularea corectă a suprafeței totale și determinarea lotului cu suprafața maximă – 2p<br>Numărarea corectă a loturilor pătrate și utilizarea corectă a instrucțiunii with – 2p<br>Scrierea corectă a rezultatelor în fișier – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-084-A",
    "source": "Banca de itemi teză (Pascal), item 84 A (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 84 (loturi, cu with). loturi.in: <code>3</code> / <code>Livada</code> / <code>0 0 6 4</code> / <code>Gradina</code> / <code>1 1 4 4</code> / <code>Pasune</code> / <code>2 0 10 5</code>. Ce suprafață totală se scrie pe prima linie?",
    "answer": [
      "73"
    ],
    "explanation": "Livada 6·4 = 24; Gradina 3·3 = 9; Pasune 8·5 = 40; total 73.<br>Răspuns: 73.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-084-B",
    "source": "Banca de itemi teză (Pascal), item 84 B (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 84 (loturi, cu with). loturi.in: <code>3</code> / <code>Livada</code> / <code>0 0 6 4</code> / <code>Gradina</code> / <code>1 1 4 4</code> / <code>Pasune</code> / <code>2 0 10 5</code>. Ce denumire se scrie pe linia a doua (lotul cu suprafața maximă)?",
    "answer": [
      "Pasune",
      "Pășune"
    ],
    "explanation": "Suprafața maximă 40.<br>Răspuns: Pasune.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-084-C",
    "source": "Banca de itemi teză (Pascal), item 84 C (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 84 (loturi, cu with). loturi.in: <code>3</code> / <code>Livada</code> / <code>0 0 6 4</code> / <code>Gradina</code> / <code>1 1 4 4</code> / <code>Pasune</code> / <code>2 0 10 5</code>. Câte loturi pătrate se scriu pe linia a treia?",
    "answer": [
      "1"
    ],
    "explanation": "Doar Gradina (3 × 3).<br>Răspuns: 1.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-085-P",
    "source": "Banca de itemi teză (Pascal), item 85 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "La concursul „Ziua științei” participă n clase (1 ≤ n ≤ 10); probele sunt numerotate 1..12. Fișierul clase.in conține n pe prima linie, apoi câte o linie pentru fiecare clasă: k urmat de k numere distincte de probe. Scrie un program Pascal care determină: probele la care au participat toate clasele (crescător, separate prin spațiu); numărul de probe la care a participat cel puțin o clasă; numărul de probe la care nu a participat nicio clasă. Mulțimile se reprezintă prin <code>set of 1..12</code>. Rezultatele se scriu în clase.out.<br>Exemplu: <code>3 / 4 1 2 3 5 / 3 2 3 7 / 5 2 3 7 9 11</code> → <code>2 3 / 7 / 5</code>.",
    "answer": [
      "program Probe;\ntype Mult = set of 1..12;\nvar f, g : text;\n    Toate, Oricare, Cls : Mult;\n    n, i, j, k, x, cnt : integer;\nbegin\n  assign(f,'clase.in'); reset(f);\n  assign(g,'clase.out'); rewrite(g);\n  read(f,n);\n  Toate:=[1..12]; Oricare:=[];\n  for i:=1 to n do\n  begin\n    read(f,k);\n    Cls:=[];\n    for j:=1 to k do\n    begin\n      read(f,x);\n      Cls:=Cls+[x];\n    end;\n    Toate:=Toate*Cls;\n    Oricare:=Oricare+Cls;\n  end;\n  for i:=1 to 12 do\n    if i in Toate then write(g,i,' ');\n  writeln(g);\n  cnt:=0;\n  for i:=1 to 12 do\n    if i in Oricare then cnt:=cnt+1;\n  writeln(g,cnt);\n  writeln(g,12-cnt);\n  close(f); close(g);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Descrierea tipurilor de date și declararea variabilelor – 1p<br>Deschiderea și închiderea fișierelor text (citire / scriere) – 1p<br>Citirea corectă a datelor din fișier – 2p<br>Determinarea corectă a probelor la care au participat toate clasele (intersecția) – 2p<br>Determinarea numărului de probe cu cel puțin o clasă (reuniunea) și a celor fără nicio clasă – 2p<br>Scrierea corectă a rezultatelor în fișier – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-085-A",
    "source": "Banca de itemi teză (Pascal), item 85 A (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 85 (mulțimi). clase.in: <code>3</code> / <code>4 1 2 3 5</code> / <code>3 2 3 7</code> / <code>5 2 3 7 9 11</code>. Ce se scrie pe prima linie (probele comune tuturor claselor)?",
    "answer": [
      "2 3",
      "2,3",
      "2, 3",
      "2; 3",
      "2;3"
    ],
    "explanation": "Intersecția {1,2,3,5} ∩ {2,3,7} ∩ {2,3,7,9,11} = {2, 3}.<br>Răspuns: 2 3.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-085-B",
    "source": "Banca de itemi teză (Pascal), item 85 B (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 85 (mulțimi). clase.in: <code>3</code> / <code>4 1 2 3 5</code> / <code>3 2 3 7</code> / <code>5 2 3 7 9 11</code>. Ce număr se scrie pe linia a doua (probe cu cel puțin o clasă)?",
    "answer": [
      "7"
    ],
    "explanation": "Reuniunea = {1,2,3,5,7,9,11} → 7.<br>Răspuns: 7.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-085-C",
    "source": "Banca de itemi teză (Pascal), item 85 C (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 85 (mulțimi). clase.in: <code>3</code> / <code>4 1 2 3 5</code> / <code>3 2 3 7</code> / <code>5 2 3 7 9 11</code>. Ce număr se scrie pe linia a treia (probe fără nicio clasă)?",
    "answer": [
      "5"
    ],
    "explanation": "12 − 7 = 5.<br>Răspuns: 5.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-086-P",
    "source": "Banca de itemi teză (Pascal), item 86 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Fișierul cuvinte.in conține două cuvinte (litere mici, cel mult 50), fiecare pe câte o linie. Scrie un program Pascal care determină: literele care apar în ambele cuvinte (în ordine alfabetică, fără spații); numărul de litere distincte care apar în cel puțin unul dintre cuvinte; literele care apar în primul cuvânt și nu apar în al doilea (alfabetic, fără spații). Mulțimile se reprezintă prin <code>set of 'a'..'z'</code>. Rezultatele se scriu în cuvinte.out.<br>Exemplu: <code>ciocarlie / razboinic</code> → <code>acior / 10 / el</code>.",
    "answer": [
      "program Litere;\ntype Lit = set of 'a'..'z';\nvar f, g : text;\n    S1, S2 : string;\n    M1, M2 : Lit;\n    i, cnt : integer;\n    c : char;\nbegin\n  assign(f,'cuvinte.in'); reset(f);\n  assign(g,'cuvinte.out'); rewrite(g);\n  readln(f,S1);\n  readln(f,S2);\n  M1:=[]; M2:=[];\n  for i:=1 to length(S1) do M1:=M1+[S1[i]];\n  for i:=1 to length(S2) do M2:=M2+[S2[i]];\n  for c:='a' to 'z' do\n    if c in (M1*M2) then write(g,c);\n  writeln(g);\n  cnt:=0;\n  for c:='a' to 'z' do\n    if c in (M1+M2) then cnt:=cnt+1;\n  writeln(g,cnt);\n  for c:='a' to 'z' do\n    if c in (M1-M2) then write(g,c);\n  writeln(g);\n  close(f); close(g);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Descrierea tipurilor de date și declararea variabilelor – 1p<br>Deschiderea și închiderea fișierelor text (citire / scriere) – 1p<br>Citirea corectă a datelor din fișier – 2p<br>Construirea mulțimilor de litere ale celor două cuvinte și determinarea literelor comune – 2p<br>Determinarea numărului de litere distincte și a literelor din primul cuvânt care nu apar în al doilea – 2p<br>Scrierea corectă a rezultatelor în fișier – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-086-A",
    "source": "Banca de itemi teză (Pascal), item 86 A (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 86. cuvinte.in: <code>ciocarlie</code> / <code>razboinic</code>. Ce se scrie pe prima linie (literele comune, alfabetic)?",
    "answer": [
      "acior"
    ],
    "explanation": "{c,i,o,a,r,l,e} ∩ {r,a,z,b,o,i,n,c} = {a,c,i,o,r}.<br>Răspuns: acior.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-086-B",
    "source": "Banca de itemi teză (Pascal), item 86 B (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 86. cuvinte.in: <code>ciocarlie</code> / <code>razboinic</code>. Ce număr se scrie pe linia a doua (litere distincte din reuniune)?",
    "answer": [
      "10"
    ],
    "explanation": "{a,b,c,e,i,l,n,o,r,z} → 10.<br>Răspuns: 10.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-086-C",
    "source": "Banca de itemi teză (Pascal), item 86 C (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 86. cuvinte.in: <code>ciocarlie</code> / <code>razboinic</code>. Ce se scrie pe linia a treia (litere din primul cuvânt care nu apar în al doilea)?",
    "answer": [
      "el"
    ],
    "explanation": "M1 − M2 = {e, l}.<br>Răspuns: el.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-087-P",
    "source": "Banca de itemi teză (Pascal), item 87 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Fișierul articol.in conține textul unui articol, pe cel mult 50 de linii, fiecare de cel mult 80 de caractere (litere mici și spații); fiecare linie se încheie cu EOL. Scrie un program Pascal care citește textul linie cu linie și determină: numărul de linii; numărul total de caractere; numărul de ordine al celei mai lungi linii (unică). În articol.out se scriu cele trei numere (câte unul pe linie), urmate de liniile textului, fiecare precedată de numărul ei de ordine și un spațiu.<br>Exemplu: <code>vine primavara / pomii infloresc / si pasarile canta</code> → <code>3 / 46 / 3 / 1 vine primavara / 2 pomii infloresc / 3 si pasarile canta</code>.",
    "answer": [
      "program Articol;\nvar f, g : text;\n    Lin : array [1..50] of string;\n    n, i, tot, lmax, imax : integer;\nbegin\n  assign(f,'articol.in'); reset(f);\n  assign(g,'articol.out'); rewrite(g);\n  n:=0; tot:=0; lmax:=0; imax:=0;\n  while not eof(f) do\n  begin\n    n:=n+1;\n    readln(f,Lin[n]);\n    tot:=tot+length(Lin[n]);\n    if length(Lin[n])>lmax then\n    begin\n      lmax:=length(Lin[n]); imax:=n;\n    end;\n  end;\n  writeln(g,n);\n  writeln(g,tot);\n  writeln(g,imax);\n  for i:=1 to n do\n    writeln(g,i,' ',Lin[i]);\n  close(f); close(g);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Declararea corectă a variabilelor (tablou de șiruri) – 1p<br>Deschiderea și închiderea fișierelor text (citire / scriere) – 1p<br>Citirea corectă a datelor din fișier – 2p<br>Determinarea numărului de linii, a numărului de caractere și a liniei celei mai lungi – 2p<br>Scrierea corectă a liniilor textului, precedate de numărul de ordine – 2p<br>Scrierea corectă a rezultatelor în fișier – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-087-A",
    "source": "Banca de itemi teză (Pascal), item 87 A (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 87. articol.in conține 3 linii: <code>vine primavara</code> / <code>pomii infloresc</code> / <code>si pasarile canta</code>. Ce număr se scrie pe linia a doua din articol.out (total caractere)?",
    "answer": [
      "46"
    ],
    "explanation": "14 + 15 + 17 = 46 (spațiile se numără, EOL nu).<br>Răspuns: 46.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-087-B",
    "source": "Banca de itemi teză (Pascal), item 87 B (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 87. articol.in conține 3 linii: <code>vine primavara</code> / <code>pomii infloresc</code> / <code>si pasarile canta</code>. Ce număr se scrie pe linia a treia (numărul de ordine al celei mai lungi linii)?",
    "answer": [
      "3"
    ],
    "explanation": "Lungimi: 14, 15, 17 → linia 3.<br>Răspuns: 3.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-088-P",
    "source": "Banca de itemi teză (Pascal), item 88 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Fișierul placa.in conține mesaje (litere mici, cifre și spații) pe mai multe linii (cel mult 20, fiecare de cel mult 60 de caractere), fiecare încheiată cu EOL. Scrie un program Pascal care prelucrează fișierul la nivel de caractere și determină numărul de cifre și numărul de spații. În placa.out se scriu cele două numere (câte unul pe linie), apoi textul inițial în care fiecare cifră este înlocuită cu #.<br>Exemplu: <code>bloc 4 / scara 2 / apt 15 / etaj 3</code> → <code>5 / 4 / bloc # / scara # / apt ## / etaj #</code>.",
    "answer": [
      "program Placa;\nvar f, g : text;\n    c : char;\n    nc, ns : integer;\nbegin\n  assign(f,'placa.in'); reset(f);\n  assign(g,'placa.out'); rewrite(g);\n  nc:=0; ns:=0;\n  while not eof(f) do\n  begin\n    while not eoln(f) do\n    begin\n      read(f,c);\n      if (c>='0') and (c<='9') then nc:=nc+1;\n      if c=' ' then ns:=ns+1;\n    end;\n    readln(f);\n  end;\n  writeln(g,nc);\n  writeln(g,ns);\n  close(f);\n  reset(f);\n  while not eof(f) do\n  begin\n    while not eoln(f) do\n    begin\n      read(f,c);\n      if (c>='0') and (c<='9') then write(g,'#')\n      else write(g,c);\n    end;\n    readln(f);\n    writeln(g);\n  end;\n  close(f); close(g);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Deschiderea și închiderea fișierelor text (citire / scriere) – 1p<br>Citirea corectă a datelor din fișier – 2p<br>Numărarea corectă a cifrelor și a spațiilor (prelucrare la nivel de caractere) – 2p<br>Înlocuirea corectă a cifrelor cu # și păstrarea structurii pe linii – 2p<br>Scrierea corectă a rezultatelor în fișier – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Atenție: în exemplul oficial placa.out are pe linia a doua 6; corect este 4 (textul are 4 spații).<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-088-A",
    "source": "Banca de itemi teză (Pascal), item 88 A (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 88. placa.in conține 4 linii: <code>bloc 4</code> / <code>scara 2</code> / <code>apt 15</code> / <code>etaj 3</code>. Ce număr se scrie pe prima linie din placa.out (numărul de cifre)?",
    "answer": [
      "5"
    ],
    "explanation": "Cifrele: 4, 2, 1, 5, 3 → 5.<br>Răspuns: 5.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-088-B",
    "source": "Banca de itemi teză (Pascal), item 88 B (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 88. placa.in conține 4 linii: <code>bloc 4</code> / <code>scara 2</code> / <code>apt 15</code> / <code>etaj 3</code>. Ce număr se scrie pe linia a doua (numărul de spații)?",
    "answer": [
      "4"
    ],
    "explanation": "Fiecare linie are un singur spațiu → 4.<br>Răspuns: 4.<br>Atenție: baremul oficial indică 6 în exemplul de ieșire; pentru textul dat, programul scrie 4.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-088-C",
    "source": "Banca de itemi teză (Pascal), item 88 C (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 88. placa.in conține 4 linii: <code>bloc 4</code> / <code>scara 2</code> / <code>apt 15</code> / <code>etaj 3</code>. Ce se scrie în placa.out pentru linia <code>apt 15</code>?",
    "answer": [
      "apt ##"
    ],
    "explanation": "Fiecare cifră devine #.<br>Răspuns: apt ##.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-090-P",
    "source": "Banca de itemi teză (Pascal), item 90 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Un centru de date monitorizează n surse de informație (1 ≤ n ≤ 20). Fișierul mesaje.in conține n pe prima linie, apoi pe fiecare linie m (numărul de mesaje posibile, 2 ≤ m ≤ 1000) și N (numărul de mesaje emise, 1 ≤ N ≤ 1000). Scrie un program Pascal care determină: cantitatea totală de informație emisă de toate sursele (biți, cu 2 zecimale); indicele sursei care a emis cea mai mare cantitate de informație; numărul de surse al căror mesaj conține cel puțin 4 biți. Se recomandă log<sub>2</sub>m = ln(m)/ln(2). Rezultatele se scriu în mesaje.out.<br>Exemplu: <code>3 / 8 100 / 16 50 / 2 400</code> → <code>900.00 / 3 / 1</code>.",
    "answer": [
      "program Informatie;\nvar f, g : text;\n    n, i, m, nr, imax, cnt : integer;\n    V, Vt, Vmax : real;\nbegin\n  assign(f,'mesaje.in'); reset(f);\n  assign(g,'mesaje.out'); rewrite(g);\n  readln(f,n);\n  Vt:=0; Vmax:=0; imax:=0; cnt:=0;\n  for i:=1 to n do\n  begin\n    readln(f,m,nr);\n    V:=nr*(ln(m)/ln(2));\n    Vt:=Vt+V;\n    if V>Vmax then\n    begin\n      Vmax:=V; imax:=i;\n    end;\n    if m>=16 then cnt:=cnt+1;   { log2(m) >= 4 }\n  end;\n  writeln(g,Vt:0:2);\n  writeln(g,imax);\n  writeln(g,cnt);\n  close(f); close(g);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Declararea variabilelor – 1p<br>Deschiderea și închiderea fișierelor text (citire / scriere) – 1p<br>Citirea corectă a datelor din fișier – 2p<br>Calcularea corectă a cantității de informație emise de fiecare sursă și a totalului – 2p<br>Determinarea indicelui sursei cu cantitatea maximă și a numărului de surse cu cel puțin 4 biți – 2p<br>Scrierea corectă a rezultatelor în fișier – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-090-A",
    "source": "Banca de itemi teză (Pascal), item 90 A (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 90. mesaje.in: <code>3</code> / <code>8 100</code> / <code>16 50</code> / <code>2 400</code>. Ce cantitate totală de informație (biți) se scrie pe prima linie?",
    "answer": [
      "900",
      "900.00"
    ],
    "explanation": "V<sub>i</sub> = N · log<sub>2</sub>m: 100·3 = 300; 50·4 = 200; 400·1 = 400; total 900.<br>Răspuns: 900.00.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-090-B",
    "source": "Banca de itemi teză (Pascal), item 90 B (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 90. mesaje.in: <code>3</code> / <code>8 100</code> / <code>16 50</code> / <code>2 400</code>. Ce indice se scrie pe linia a doua (sursa cu cea mai mare cantitate)?",
    "answer": [
      "3"
    ],
    "explanation": "400 biți – sursa 3.<br>Răspuns: 3.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-090-C",
    "source": "Banca de itemi teză (Pascal), item 90 C (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 90. mesaje.in: <code>3</code> / <code>8 100</code> / <code>16 50</code> / <code>2 400</code>. Ce număr se scrie pe linia a treia (surse cu cel puțin 4 biți pe mesaj)?",
    "answer": [
      "1"
    ],
    "explanation": "log<sub>2</sub>m ≥ 4 ⇔ m ≥ 16: doar sursa 2.<br>Răspuns: 1.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-092-P",
    "source": "Banca de itemi teză (Pascal), item 92 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Un mesaj din litere mici (cel mult 50), aflat pe o linie în fișierul text.in, se codifică: fiecare literă devine cuvântul binar 5-pozițional egal cu numărul ei de ordine (a – 0, b – 1, ..., z – 25). Scrie un program Pascal care scrie în cod.out: numărul de litere; cantitatea de informație a mesajului codificat (biți); șirul de 0 și 1 obținut (fără spații). Se recomandă determinarea cifrelor prin împărțiri la 16, 8, 4, 2, 1.<br>Exemplu: <code>cod</code> → <code>3 / 15 / 000100111000011</code>.",
    "answer": [
      "program Codificare;\nvar f, g : text;\n    S : string;\n    i, j, v, p, L : integer;\nbegin\n  assign(f,'text.in'); reset(f);\n  assign(g,'cod.out'); rewrite(g);\n  readln(f,S);\n  L:=length(S);\n  writeln(g,L);\n  writeln(g,5*L);\n  for i:=1 to L do\n  begin\n    v:=ord(S[i])-ord('a');\n    p:=16;\n    for j:=1 to 5 do\n    begin\n      write(g,v div p);\n      v:=v mod p;\n      p:=p div 2;\n    end;\n  end;\n  writeln(g);\n  close(f); close(g);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Declararea variabilelor – 1p<br>Deschiderea și închiderea fișierelor text (citire / scriere) – 1p<br>Citirea corectă a datelor din fișier – 2p<br>Codificarea corectă a fiecărei litere în cuvânt binar 5-pozițional – 2p<br>Determinarea numărului de litere și a cantității de informație – 2p<br>Scrierea corectă a rezultatelor în fișier – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-092-A",
    "source": "Banca de itemi teză (Pascal), item 92 A (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 92. text.in conține: <code>cod</code>. Ce cantitate de informație (biți) se scrie pe linia a doua?",
    "answer": [
      "15"
    ],
    "explanation": "3 litere × 5 biți = 15.<br>Răspuns: 15.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-092-B",
    "source": "Banca de itemi teză (Pascal), item 92 B (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 92. text.in conține: <code>cod</code>. Ce șir binar se scrie pe linia a treia?",
    "answer": [
      "000100111000011",
      "00010 01110 00011"
    ],
    "explanation": "c = 2 → 00010; o = 14 → 01110; d = 3 → 00011.<br>Răspuns: 000100111000011.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-092-C",
    "source": "Banca de itemi teză (Pascal), item 92 C (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Cu algoritmul de la itemul 92 (v div p, v mod p, p = 16, 8, 4, 2, 1), ce cuvânt binar corespunde literei <b>z</b>?",
    "answer": [
      "11001"
    ],
    "explanation": "z → 25 = 16 + 8 + 1 → 11001.<br>Răspuns: 11001.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-093-P",
    "source": "Banca de itemi teză (Pascal), item 93 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Fișierul cod.in conține un șir de cel mult 250 de cifre 0/1, cu lungimea multiplu de 5; fiecare grup de 5 cifre este codul binar al unei litere (a – 0, ..., z – 25). Scrie un program Pascal care scrie în decod.out: numărul de litere; textul decodificat; numărul de apariții ale literei a. Valoarea cuvântului binar: v = 16·c<sub>1</sub> + 8·c<sub>2</sub> + 4·c<sub>3</sub> + 2·c<sub>4</sub> + c<sub>5</sub>.<br>Exemplu: <code>00010000001001000000</code> → <code>4 / casa / 2</code>.",
    "answer": [
      "program Decodificare;\nvar f, g : text;\n    S : string;\n    i, j, v, L, na : integer;\n    c : char;\nbegin\n  assign(f,'cod.in'); reset(f);\n  assign(g,'decod.out'); rewrite(g);\n  readln(f,S);\n  L:=length(S) div 5;\n  na:=0;\n  writeln(g,L);\n  for i:=0 to L-1 do\n  begin\n    v:=0;\n    for j:=1 to 5 do\n      v:=v*2+(ord(S[5*i+j])-ord('0'));\n    c:=chr(ord('a')+v);\n    write(g,c);\n    if c='a' then na:=na+1;\n  end;\n  writeln(g);\n  writeln(g,na);\n  close(f); close(g);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Declararea variabilelor – 1p<br>Deschiderea și închiderea fișierelor text (citire / scriere) – 1p<br>Citirea corectă a datelor din fișier – 2p<br>Decodificarea corectă a grupelor de 5 cifre binare în litere – 2p<br>Determinarea numărului de litere și a numărului de apariții ale literei a – 2p<br>Scrierea corectă a rezultatelor în fișier – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-093-A",
    "source": "Banca de itemi teză (Pascal), item 93 A (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 93. cod.in conține: <code>00010000001001000000</code>. Ce text decodificat se scrie pe linia a doua?",
    "answer": [
      "casa"
    ],
    "explanation": "00010 = 2 → c; 00000 = 0 → a; 10010 = 18 → s; 00000 → a.<br>Răspuns: casa.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-093-B",
    "source": "Banca de itemi teză (Pascal), item 93 B (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 93. cod.in conține: <code>00010000001001000000</code>. Ce se scrie pe linia a treia (aparițiile literei a)?",
    "answer": [
      "2"
    ],
    "explanation": "Răspuns: 2.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-094-P",
    "source": "Banca de itemi teză (Pascal), item 94 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Se citesc de la tastatură n (1 ≤ n ≤ 30) și n caractere, fără spații, pe o linie. Scrie un program Pascal care memorează caracterele într-un tablou unidimensional și afișează: n linii – fiecare caracter și poziția lui în tabelul ASCII, în ordinea crescătoare a pozițiilor; o linie cu numărul de litere mari, de litere mici și de cifre; o linie cu caracterul de pe cea mai mare poziție și poziția lui. Pentru interschimbare se folosește o variabilă auxiliară de tip char. ('A' = 65, 'a' = 97, '0' = 48.)<br>Exemplu: <code>6</code> / <code>bA7za3</code> → <code>3 51 / 7 55 / A 65 / a 97 / b 98 / z 122 / 1 3 2 / z 122</code>.",
    "answer": [
      "program Coduri;\nvar a : array [1..30] of char;\n    aux : char;\n    n, i, j, k, nm, nj, nc : integer;\nbegin\n  readln(n);\n  for i := 1 to n do read(a[i]);\n  readln;\n  nm := 0; nj := 0; nc := 0;\n  for i := 1 to n do\n  begin\n    k := ord(a[i]);\n    if (k >= 65) and (k <= 90) then nm := nm + 1\n    else if (k >= 97) and (k <= 122) then nj := nj + 1\n    else if (k >= 48) and (k <= 57) then nc := nc + 1;\n  end;\n  for i := 1 to n - 1 do\n    for j := i + 1 to n do\n      if ord(a[i]) > ord(a[j]) then\n      begin aux := a[i]; a[i] := a[j]; a[j] := aux; end;\n  for i := 1 to n do\n    writeln(a[i], ' ', ord(a[i]));\n  writeln(nm, ' ', nj, ' ', nc);\n  writeln(a[n], ' ', ord(a[n]));\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Declararea tabloului și a variabilelor, citirea corectă a datelor – 2p<br>Numărarea corectă a caracterelor pe categorii (litere mari, mici, cifre) – 2p<br>Ordonarea crescătoare după poziția ASCII, cu variabila auxiliară – 3p<br>Afișarea caracterelor împreună cu pozițiile lor – 1p<br>Determinarea și afișarea caracterului de pe cea mai mare poziție – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-094-A",
    "source": "Banca de itemi teză (Pascal), item 94 A (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 94. Se introduc <code>6</code> și <code>bA7za3</code>. Ce se afișează pe prima linie (primul caracter după ordonare și poziția lui)?",
    "answer": [
      "3 51",
      "3,51",
      "3, 51",
      "3; 51",
      "3;51"
    ],
    "explanation": "Cel mai mic cod: '3' = 48 + 3 = 51.<br>Răspuns: 3 51.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-094-B",
    "source": "Banca de itemi teză (Pascal), item 94 B (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 94. Se introduc <code>6</code> și <code>bA7za3</code>. Ce trei numere se afișează pe linia cu numărul de litere mari, litere mici și cifre?",
    "answer": [
      "1 3 2",
      "1,3,2",
      "1, 3, 2",
      "1; 3; 2",
      "1;3;2"
    ],
    "explanation": "Litere mari: A (1); mici: b, z, a (3); cifre: 7, 3 (2).<br>Răspuns: 1 3 2.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-094-C",
    "source": "Banca de itemi teză (Pascal), item 94 C (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 94. Se introduc <code>6</code> și <code>bA7za3</code>. Ce se afișează pe ultima linie (caracterul de pe cea mai mare poziție și poziția)?",
    "answer": [
      "z 122",
      "z,122",
      "z, 122",
      "z; 122",
      "z;122"
    ],
    "explanation": "'z' = 97 + 25 = 122.<br>Răspuns: z 122.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-095-P",
    "source": "Banca de itemi teză (Pascal), item 95 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "O sursă cu mesaje continue ia valori în [smin, smax]; eșantioanele se rotunjesc la cea mai apropiată cuantă (cuante numerotate 1..n, s<sub>1</sub> = smin, pas Δs). n = |smax − smin|/Δs + 1; I = log<sub>2</sub>n; cuanta eșantionului x: k = round((x − smin)/Δs) + 1. Scrie un program Pascal care memorează eșantioanele într-un tablou unidimensional și afișează: n și I (2 zecimale); numerele cuantelor eșantioanelor, în ordinea citirii; aceleași numere în ordine crescătoare. Intrare: smin smax Δs; m (1 ≤ m ≤ 50); cele m valori.<br>Exemplu: <code>0 10 2 / 5 / 3.1 9.7 0.4 5.2 6.9</code> → <code>6 2.58 / 3 6 1 4 4 / 1 3 4 4 6</code>.",
    "answer": [
      "var smin, smax, ds, Inf : real;\n    x : array [1..50] of real;\n    K : array [1..50] of integer;\n    m, n, i, j, aux : integer;\nbegin\n  readln(smin, smax, ds);\n  readln(m);\n  for i := 1 to m do read(x[i]);\n  readln;\n  n := round(abs(smax - smin) / ds) + 1;\n  Inf := ln(n) / ln(2);\n  writeln(n, ' ', Inf:0:2);\n  for i := 1 to m do\n  begin\n    K[i] := round((x[i] - smin) / ds) + 1;\n    write(K[i], ' ');\n  end;\n  writeln;\n  for i := 1 to m - 1 do\n    for j := i + 1 to m do\n      if K[i] > K[j] then\n      begin aux := K[i]; K[i] := K[j]; K[j] := aux; end;\n  for i := 1 to m do write(K[i], ' ');\n  writeln;\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Declararea variabilelor și a tablourilor, citirea corectă a datelor – 2p<br>Calcularea lui n și I și afișarea cu două zecimale – 2p<br>Determinarea și afișarea numărului cuantei pentru fiecare eșantion – 2p<br>Ordonarea crescătoare cu variabilă auxiliară și afișarea – 3p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-095-A",
    "source": "Banca de itemi teză (Pascal), item 95 A (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 95. Intrare: <code>0 10 2</code> / <code>5</code> / <code>3.1 9.7 0.4 5.2 6.9</code>. Ce se afișează pe prima linie (n și I)?",
    "answer": [
      "6 2.58",
      "6,2.58",
      "6, 2.58",
      "6; 2.58",
      "6;2.58",
      "6 2,58"
    ],
    "explanation": "n = |10 − 0|/2 + 1 = 6; I = log<sub>2</sub>6 ≈ 2.58.<br>Răspuns: 6 2.58.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-095-B",
    "source": "Banca de itemi teză (Pascal), item 95 B (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 95. Intrare: <code>0 10 2</code> / <code>5</code> / <code>3.1 9.7 0.4 5.2 6.9</code>. Ce se afișează pe linia a doua (cuantele în ordinea citirii)?",
    "answer": [
      "3 6 1 4 4",
      "3,6,1,4,4",
      "3, 6, 1, 4, 4",
      "3; 6; 1; 4; 4",
      "3;6;1;4;4"
    ],
    "explanation": "k = round(x/2) + 1: 3.1→round(1.55)=2→3; 9.7→round(4.85)=5→6; 0.4→0→1; 5.2→round(2.6)=3→4; 6.9→round(3.45)=3→4.<br>Răspuns: 3 6 1 4 4.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-095-C",
    "source": "Banca de itemi teză (Pascal), item 95 C (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 95. Intrare: <code>0 10 2</code> / <code>5</code> / <code>3.1 9.7 0.4 5.2 6.9</code>. Ce se afișează pe linia a treia (cuantele în ordine crescătoare)?",
    "answer": [
      "1 3 4 4 6",
      "1,3,4,4,6",
      "1, 3, 4, 4, 6",
      "1; 3; 4; 4; 6",
      "1;3;4;4;6"
    ],
    "explanation": "Răspuns: 1 3 4 4 6.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-096-P",
    "source": "Banca de itemi teză (Pascal), item 96 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "O colecție conține n imagini (n ≤ 30). Pentru fiecare se cunosc mx, my (microzone), nv (număr de cuante, putere a lui 2) și c (1 – monocrom, 3 – color); I = c · mx · my · log<sub>2</sub>nv. Scrie un program Pascal care memorează datele în tablouri unidimensionale și afișează: numărul imaginii cu cea mai mare cantitate de informație și această cantitate; numărul de imagini cu I ≥ P (pragul P se citește pe ultima linie).<br>Exemplu: <code>3 / 100 100 16 1 / 128 128 32 3 / 64 64 256 1 / 40000</code> → <code>2 245760 / 2</code>.",
    "answer": [
      "var mx, my, nv, c, Inf : array [1..30] of longint;\n    n, i, imax, k, b : integer;\n    P : longint;\nbegin\n  readln(n);\n  for i := 1 to n do readln(mx[i], my[i], nv[i], c[i]);\n  readln(P);\n  imax := 1; k := 0;\n  for i := 1 to n do\n  begin\n    b := round(ln(nv[i]) / ln(2));\n    Inf[i] := c[i] * mx[i] * my[i] * b;\n    if Inf[i] > Inf[imax] then imax := i;\n    if Inf[i] >= P then k := k + 1;\n  end;\n  writeln(imax, ' ', Inf[imax]);\n  writeln(k);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Declararea tablourilor și a variabilelor, citirea corectă a datelor – 2p<br>Calcularea cantității de informație pentru fiecare imagine – 3p<br>Determinarea imaginii cu cea mai mare cantitate de informație – 2p<br>Determinarea numărului de imagini cu I ≥ P – 2p<br>Afișarea corectă a rezultatelor și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-096-A",
    "source": "Banca de itemi teză (Pascal), item 96 A (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 96. Intrare: <code>3</code> / <code>100 100 16 1</code> / <code>128 128 32 3</code> / <code>64 64 256 1</code> / <code>40000</code>. Ce cantitate maximă de informație (biți) se afișează?",
    "answer": [
      "245760"
    ],
    "explanation": "I<sub>2</sub> = 3 · 128 · 128 · log<sub>2</sub>32 = 3 · 16384 · 5 = 245760 (I<sub>1</sub> = 40000, I<sub>3</sub> = 32768).<br>Răspuns: 245760 (imaginea 2).",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-096-B",
    "source": "Banca de itemi teză (Pascal), item 96 B (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 96. Intrare: <code>3</code> / <code>100 100 16 1</code> / <code>128 128 32 3</code> / <code>64 64 256 1</code> / <code>40000</code>. Câte imagini au I ≥ 40000?",
    "answer": [
      "2"
    ],
    "explanation": "40000 ≥ 40000 și 245760 ≥ 40000.<br>Răspuns: 2.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-097-P",
    "source": "Banca de itemi teză (Pascal), item 97 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Un studio are k filme color (k ≤ 20); toate cadrele au mx × my microzone și nv cuante. Pentru fiecare film se cunosc durata T (s) și frecvența f (cadre/s). I = 3 · mx · my · log<sub>2</sub>nv; V = T · f · I. Scrie un program Pascal care calculează V pentru fiecare film în Mbiți (1 Mbit = 1 048 576 biți) și afișează filmele (numărul și V cu 2 zecimale) în ordinea descrescătoare a lui V, folosind variabile auxiliare la interschimbare.<br>Exemplu: <code>64 64 16 / 3 / 10 24 / 20 25 / 6 24</code> → <code>2 23.44 / 1 11.25 / 3 6.75</code>.",
    "answer": [
      "var mx, my, nv, Ic, T, f, auxV : real;\n    V : array [1..20] of real;\n    idx : array [1..20] of integer;\n    k, i, j, aux : integer;\nbegin\n  readln(mx, my, nv);\n  readln(k);\n  Ic := 3 * mx * my * ln(nv) / ln(2);\n  for i := 1 to k do\n  begin\n    readln(T, f);\n    V[i] := T * f * Ic / 1048576;\n    idx[i] := i;\n  end;\n  for i := 1 to k - 1 do\n    for j := i + 1 to k do\n      if V[i] < V[j] then\n      begin\n        auxV := V[i]; V[i] := V[j]; V[j] := auxV;\n        aux := idx[i]; idx[i] := idx[j]; idx[j] := aux;\n      end;\n  for i := 1 to k do\n    writeln(idx[i], ' ', V[i]:0:2);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Declararea variabilelor și a tablourilor, citirea corectă a datelor – 2p<br>Calcularea cantității de informație dintr-un cadru – 1p<br>Calcularea cantității de informație V pentru fiecare film (în Mbiți) – 2p<br>Ordonarea descrescătoare, cu interschimbarea simultană a valorilor V și a numerelor filmelor – 3p<br>Afișarea corectă (numărul filmului și V cu două zecimale) – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-097-A",
    "source": "Banca de itemi teză (Pascal), item 97 A (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 97. Intrare: <code>64 64 16</code> / <code>3</code> / <code>10 24</code> / <code>20 25</code> / <code>6 24</code>. Câte Mbiți are filmul 2 (cu două zecimale)?",
    "answer": [
      "23.44"
    ],
    "explanation": "I = 3·64·64·4 = 49152 biți/cadru; V<sub>2</sub> = 20·25·49152 = 24 576 000 biți; /1 048 576 ≈ 23.44 Mbiți.<br>Răspuns: 23.44.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-097-B",
    "source": "Banca de itemi teză (Pascal), item 97 B (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 97. Intrare: <code>64 64 16</code> / <code>3</code> / <code>10 24</code> / <code>20 25</code> / <code>6 24</code>. În ce ordine se afișează numerele filmelor? (scrie numerele separate prin spațiu)",
    "answer": [
      "2 1 3",
      "2,1,3",
      "2, 1, 3",
      "2; 1; 3",
      "2;1;3"
    ],
    "explanation": "V: film1 = 11.25; film2 = 23.44; film3 = 6.75 → descrescător: 2, 1, 3.<br>Răspuns: 2 1 3.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-098-P",
    "source": "Banca de itemi teză (Pascal), item 98 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Un mesaj text se transmite printr-un canal cu capacitatea Cap (biți/s). Fiecare caracter este transformat în cuvântul binar de 7 cifre al codului său ASCII. Scrie un program Pascal care memorează caracterele într-un tablou unidimensional și afișează: pentru fiecare caracter – caracterul și cuvântul binar; numărul total de biți și numărul de cifre 1; timpul de transmitere (s, 2 zecimale). Intrare: n (≤ 20); cele n litere, fără spații; Cap.<br>Exemplu: <code>2 / Hi / 7</code> → <code>H 1001000 / i 1101001 / 14 6 / 2.00</code>.",
    "answer": [
      "var a : array [1..20] of char;\n    bit : array [1..7] of integer;\n    n, i, j, k, uni : integer;\n    Cap : real;\nbegin\n  readln(n);\n  for i := 1 to n do read(a[i]);\n  readln;\n  readln(Cap);\n  uni := 0;\n  for i := 1 to n do\n  begin\n    k := ord(a[i]);\n    for j := 7 downto 1 do\n    begin\n      bit[j] := k mod 2;\n      k := k div 2;\n    end;\n    write(a[i], ' ');\n    for j := 1 to 7 do\n    begin\n      write(bit[j]);\n      if bit[j] = 1 then uni := uni + 1;\n    end;\n    writeln;\n  end;\n  writeln(7 * n, ' ', uni);\n  writeln(7 * n / Cap :0:2);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Declararea variabilelor și a tabloului, citirea corectă a datelor – 2p<br>Determinarea cuvântului binar de 7 cifre pentru fiecare caracter – 3p<br>Afișarea caracterului și a cuvântului binar – 1p<br>Calcularea numărului total de biți și a numărului de cifre 1 – 2p<br>Calcularea și afișarea timpului de transmitere – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-098-A",
    "source": "Banca de itemi teză (Pascal), item 98 A (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 98. Intrare: <code>2</code> / <code>Hi</code> / <code>7</code>. Ce cuvânt binar se afișează pentru caracterul i (cod ASCII 105)?",
    "answer": [
      "1101001"
    ],
    "explanation": "105 = 64 + 32 + 8 + 1 → 1101001.<br>Răspuns: 1101001.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-098-B",
    "source": "Banca de itemi teză (Pascal), item 98 B (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 98. Intrare: <code>2</code> / <code>Hi</code> / <code>7</code>. Ce se afișează pe linia cu numărul total de biți și numărul de cifre 1?",
    "answer": [
      "14 6",
      "14,6",
      "14, 6",
      "14; 6",
      "14;6"
    ],
    "explanation": "2 caractere × 7 = 14 biți; cifre 1: 1001000 (2) + 1101001 (4) = 6.<br>Răspuns: 14 6.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-098-C",
    "source": "Banca de itemi teză (Pascal), item 98 C (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 98. Intrare: <code>2</code> / <code>Hi</code> / <code>7</code>. Ce timp de transmitere (s) se afișează?",
    "answer": [
      "2",
      "2.00"
    ],
    "explanation": "t = 14 / 7 = 2.00 s.<br>Răspuns: 2.00.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-098-D",
    "source": "Banca de itemi teză (Pascal), item 98 D (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Cu algoritmul de la itemul 98, ce cuvânt binar de 7 cifre se afișează pentru caracterul <b>A</b> (cod 65)?",
    "answer": [
      "1000001"
    ],
    "explanation": "65 = 64 + 1 → 1000001.<br>Răspuns: 1000001.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-099-P",
    "source": "Banca de itemi teză (Pascal), item 99 P",
    "topic": "pas_program",
    "type": "open",
    "prompt": "Un mesaj de V biți trebuie transmis prin unul din k canale (k ≤ 20). Capacitatea fiecărui canal: un număr real cv și un cod u (1 – Kbit/s, 2 – Mbit/s, 3 – Gbit/s, 4 – Tbit/s; 1 Kbit/s = 1000 bit/s etc.). t = V / Cap. Scrie un program Pascal care afișează canalele (numărul și t cu 2 zecimale) în ordinea crescătoare a lui t și apoi numărul de canale cu t ≤ 1.<br>Exemplu: <code>400000000 / 4 / 34 1 / 1 3 / 100 2 / 1 4</code> → <code>4 0.00 / 2 0.40 / 3 4.00 / 1 11764.71 / 2</code>.",
    "answer": [
      "var V, cv, Cap, auxt : real;\n    t : array [1..20] of real;\n    idx : array [1..20] of integer;\n    u, k, i, j, aux, card : integer;\nbegin\n  readln(V);\n  readln(k);\n  for i := 1 to k do\n  begin\n    readln(cv, u);\n    Cap := cv;\n    for j := 1 to u do Cap := Cap * 1000;\n    t[i] := V / Cap;\n    idx[i] := i;\n  end;\n  card := 0;\n  for i := 1 to k do\n    if t[i] <= 1 then card := card + 1;\n  for i := 1 to k - 1 do\n    for j := i + 1 to k do\n      if t[i] > t[j] then\n      begin\n        auxt := t[i]; t[i] := t[j]; t[j] := auxt;\n        aux := idx[i]; idx[i] := idx[j]; idx[j] := aux;\n      end;\n  for i := 1 to k do\n    writeln(idx[i], ' ', t[i]:0:2);\n  writeln(card);\nend."
    ],
    "explanation": "<b>Barem (10 p):</b><br>Declararea variabilelor și a tablourilor, citirea corectă a datelor – 2p<br>Transformarea capacității în biți pe secundă și calcularea timpului t pentru fiecare canal – 2p<br>Determinarea numărului de canale cu t ≤ 1 – 1p<br>Ordonarea crescătoare, cu interschimbarea simultană a timpilor și a numerelor canalelor – 3p<br>Afișarea corectă (numărul canalului și t cu două zecimale) – 1p<br>Corectitudinea algoritmului și structura programului – 1p<br>Se acceptă orice soluție corectă.",
    "points": 10,
    "weight": 3
  },
  {
    "id": "pbank-099-A",
    "source": "Banca de itemi teză (Pascal), item 99 A (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 99. Intrare: <code>400000000</code> / <code>4</code> / <code>34 1</code> / <code>1 3</code> / <code>100 2</code> / <code>1 4</code>. Ce timp t (s, două zecimale) are canalul 1?",
    "answer": [
      "11764.71"
    ],
    "explanation": "Cap = 34 · 1000 = 34 000 bit/s; t = 400 000 000 / 34 000 ≈ 11764.71 s.<br>Răspuns: 11764.71.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-099-B",
    "source": "Banca de itemi teză (Pascal), item 99 B (exemplu)",
    "topic": "pas_program",
    "type": "short",
    "prompt": "Programul de la itemul 99. Intrare: <code>400000000</code> / <code>4</code> / <code>34 1</code> / <code>1 3</code> / <code>100 2</code> / <code>1 4</code>. În ce ordine se afișează numerele canalelor?",
    "answer": [
      "4 2 3 1",
      "4,2,3,1",
      "4, 2, 3, 1",
      "4; 2; 3; 1",
      "4;2;3;1"
    ],
    "explanation": "t: canal1 ≈ 11764.71; canal2 (1 Gbit/s) = 0.40; canal3 (100 Mbit/s) = 4.00; canal4 (1 Tbit/s) = 0.0004 → 0.00. Crescător: 4, 2, 3, 1.<br>Răspuns: 4 2 3 1.",
    "points": 1,
    "weight": 3
  },
  {
    "id": "pbank-099-C",
    "source": "Banca de itemi teză (Pascal), item 99 C (exemplu)",
    "topic": "pas_program",
    "type": "numeric",
    "prompt": "Programul de la itemul 99. Intrare: <code>400000000</code> / <code>4</code> / <code>34 1</code> / <code>1 3</code> / <code>100 2</code> / <code>1 4</code>. Ce număr se afișează pe ultima linie (canale cu t ≤ 1)?",
    "answer": [
      "2"
    ],
    "explanation": "Canalele 4 și 2.<br>Răspuns: 2.",
    "points": 1,
    "weight": 3
  }
]);
