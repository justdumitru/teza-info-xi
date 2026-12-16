// Banca oficială de itemi pentru teză (clasa a XI-a, sesiunea de iarnă), itemii 51–100. Doar C++.
window.QUESTIONS = (window.QUESTIONS || []).concat([
 {
  "id": "bank-051-A",
  "source": "Banca de itemi teză, item 51 (primul număr)",
  "topic": "numeratie",
  "type": "numeric",
  "prompt": "Scrieți valoarea numărului (10010011,11)<sub>2</sub> în baza 8: (10010011,11)<sub>2</sub> = (?)<sub>8</sub>. Scrieți transformările efectuate.",
  "answer": [
   "223.6"
  ],
  "explanation": "Formula: grupăm cifrele binare câte 3 (triade), pornind de la virgulă spre stânga (partea întreagă) și spre dreapta (partea fracționară), completând cu zerouri la capete; fiecare triadă devine o cifră octală.<br>Calcule: (10010011,11)<sub>2</sub> = (010 010 011,110)<sub>2</sub>; 010 = 2, 010 = 2, 011 = 3, 110 = 6.<br>Răspuns: (223,6)<sub>8</sub>. (Barem: 1p răspuns + 2p transformări.)",
  "points": 3
 },
 {
  "id": "bank-051-B",
  "source": "Banca de itemi teză, item 51 (al doilea număr)",
  "topic": "numeratie",
  "type": "numeric",
  "prompt": "Scrieți valoarea numărului (169,125)<sub>10</sub> în baza 8: (169,125)<sub>10</sub> = (?)<sub>8</sub>. Scrieți transformările efectuate.",
  "answer": [
   "251.1"
  ],
  "explanation": "Formula: partea întreagă se împarte repetat la 8 (resturile citite de jos în sus); partea fracționară se înmulțește repetat cu 8 (părțile întregi citite de sus în jos).<br>Calcule: 169 : 8 = 21 rest 1; 21 : 8 = 2 rest 5; 2 : 8 = 0 rest 2 → 251; 0,125 · 8 = 1,0 → 1.<br>Răspuns: (251,1)<sub>8</sub>. (Barem: 1p răspuns + 2p transformări.)",
  "points": 3
 },
 {
  "id": "bank-053-A",
  "source": "Banca de itemi teză, item 53 A",
  "topic": "cpp_multime",
  "type": "numeric",
  "prompt": "Se consideră declarațiile de mai jos (mulțimea N conține cel mult 10 note). Câte elemente poate conține cel mult mulțimea N?",
  "code": "int N[10];\nint nN;",
  "answer": [
   "10"
  ],
  "explanation": "Tabloul N are 10 componente (N[0]..N[9]), deci mulțimea poate avea cel mult 10 elemente.<br>Răspuns: 10.",
  "points": 1
 },
 {
  "id": "bank-053-B",
  "source": "Banca de itemi teză, item 53 B",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Se consideră declarațiile de mai jos. Mulțimea {7, 8, 9, 10} este memorată în N, elementele fiind introduse în această ordine. Scrie valorile N[0], N[1], N[2], N[3] și valoarea lui nN, în această ordine, separate prin spațiu.",
  "code": "int N[10];\nint nN;",
  "answer": [
   "7 8 9 10 4",
   "7, 8, 9, 10, 4",
   "7,8,9,10,4",
   "N[0]=7, N[1]=8, N[2]=9, N[3]=10; nN=4",
   "N[0]=7, N[1]=8, N[2]=9, N[3]=10, nN=4"
  ],
  "explanation": "Elementele se pun pe rând de la indicele 0, iar nN numără elementele.<br>Răspuns: N[0]=7, N[1]=8, N[2]=9, N[3]=10; nN=4.",
  "points": 1
 },
 {
  "id": "bank-053-C",
  "source": "Banca de itemi teză, item 53 C",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Se consideră declarațiile de mai jos. Scrie instrucțiunea care atribuie variabilei N mulțimea vidă.",
  "code": "int N[10];\nint nN;",
  "answer": [
   "nN=0;",
   "nN = 0;",
   "nN=0",
   "nN = 0"
  ],
  "explanation": "Mulțimea este vidă atunci când numărul de elemente nN este 0 (componentele tabloului nu contează).<br>Răspuns: nN=0;",
  "points": 1
 },
 {
  "id": "bank-053-D",
  "source": "Banca de itemi teză, item 53 D",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Aparține elementul 5 mulțimii {1, 2, 3, 4, 6, 7, 8, 9}? Răspunde cu true sau false.",
  "answer": [
   "false",
   "fals",
   "0"
  ],
  "explanation": "5 nu se află printre elementele 1, 2, 3, 4, 6, 7, 8, 9.<br>Răspuns: false.",
  "points": 1
 },
 {
  "id": "bank-054-A",
  "source": "Banca de itemi teză, item 54 A",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Mulțimile M1 = {2,3,4,5,6,10} și M2 = {4,5,6,7,8} sunt reprezentate prin vectori caracteristici cu universul U={1,...,10}. Completează spațiul liber <b>(A)</b>, astfel încât secvența să fie corectă.",
  "code": "int M1[11], M2[11], R1[11], R2[11], R3[11], j;\nfor (j=1; j<=10; j++)\n{\n  R1[j] = M1[j] (A___) M2[j];      // {2,3,4,5,6,7,8,10}\n  R2[j] = M1[j] (B___) M2[j];      // {4,5,6}\n  R3[j] = M1[j] && (C___) M2[j];   // {2,3,10}\n}\nif (M1[4] == (D_)) cout << \"da\";   // 4 aparține lui M1",
  "answer": [
   "||"
  ],
  "explanation": "R1 = {2,3,4,5,6,7,8,10} este reuniunea M1 ∪ M2: j aparține lui R1 dacă aparține lui M1 SAU lui M2.<br>Răspuns: ||",
  "points": 1
 },
 {
  "id": "bank-054-B",
  "source": "Banca de itemi teză, item 54 B",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Mulțimile M1 = {2,3,4,5,6,10} și M2 = {4,5,6,7,8} sunt reprezentate prin vectori caracteristici cu universul U={1,...,10}. Completează spațiul liber <b>(B)</b>, astfel încât secvența să fie corectă.",
  "code": "int M1[11], M2[11], R1[11], R2[11], R3[11], j;\nfor (j=1; j<=10; j++)\n{\n  R1[j] = M1[j] (A___) M2[j];      // {2,3,4,5,6,7,8,10}\n  R2[j] = M1[j] (B___) M2[j];      // {4,5,6}\n  R3[j] = M1[j] && (C___) M2[j];   // {2,3,10}\n}\nif (M1[4] == (D_)) cout << \"da\";   // 4 aparține lui M1",
  "answer": [
   "&&"
  ],
  "explanation": "R2 = {4,5,6} este intersecția M1 ∩ M2: j aparține ambelor mulțimi (ȘI logic).<br>Răspuns: &&",
  "points": 1
 },
 {
  "id": "bank-054-C",
  "source": "Banca de itemi teză, item 54 C",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Mulțimile M1 = {2,3,4,5,6,10} și M2 = {4,5,6,7,8} sunt reprezentate prin vectori caracteristici cu universul U={1,...,10}. Completează spațiul liber <b>(C)</b>, astfel încât secvența să fie corectă.",
  "code": "int M1[11], M2[11], R1[11], R2[11], R3[11], j;\nfor (j=1; j<=10; j++)\n{\n  R1[j] = M1[j] (A___) M2[j];      // {2,3,4,5,6,7,8,10}\n  R2[j] = M1[j] (B___) M2[j];      // {4,5,6}\n  R3[j] = M1[j] && (C___) M2[j];   // {2,3,10}\n}\nif (M1[4] == (D_)) cout << \"da\";   // 4 aparține lui M1",
  "answer": [
   "!"
  ],
  "explanation": "R3 = {2,3,10} este diferența M1 \\ M2: j aparține lui M1 și NU aparține lui M2 → M1[j] && !M2[j].<br>Răspuns: !",
  "points": 1
 },
 {
  "id": "bank-054-D",
  "source": "Banca de itemi teză, item 54 D",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Mulțimile M1 = {2,3,4,5,6,10} și M2 = {4,5,6,7,8} sunt reprezentate prin vectori caracteristici cu universul U={1,...,10}. Completează spațiul liber <b>(D)</b>, astfel încât secvența să fie corectă.",
  "code": "int M1[11], M2[11], R1[11], R2[11], R3[11], j;\nfor (j=1; j<=10; j++)\n{\n  R1[j] = M1[j] (A___) M2[j];      // {2,3,4,5,6,7,8,10}\n  R2[j] = M1[j] (B___) M2[j];      // {4,5,6}\n  R3[j] = M1[j] && (C___) M2[j];   // {2,3,10}\n}\nif (M1[4] == (D_)) cout << \"da\";   // 4 aparține lui M1",
  "answer": [
   "1",
   "true"
  ],
  "explanation": "În vectorul caracteristic M1[4]==1 înseamnă că 4 aparține lui M1.<br>Răspuns: 1",
  "points": 1
 },
 {
  "id": "bank-055-A",
  "source": "Banca de itemi teză, item 55 A",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Mulțimile M1, M2 și C sunt reprezentate prin vectori caracteristici cu universul U={1,...,10}. După instrucțiunea <b>A</b> se afișează, în ordine crescătoare, elementele mulțimii C (valorile j pentru care C[j]==1). Scrie ce se afișează (numerele separate prin spațiu).",
  "code": "int M1[11]={0}, M2[11]={0}, C[11], j;\nfor (j=1; j<=4; j++) M1[j]=1;\nfor (j=3; j<=6; j++) M2[j]=1;\n\nA. for (j=1; j<=10; j++) C[j]=M1[j]||M2[j];\nB. for (j=1; j<=10; j++) C[j]=M1[j]&&M2[j];\nC. for (j=1; j<=10; j++) C[j]=M1[j]&&!M2[j];\nD. for (j=1; j<=10; j++) C[j]=M2[j]&&!M1[j];",
  "answer": [
   "1 2 3 4 5 6",
   "1,2,3,4,5,6",
   "1, 2, 3, 4, 5, 6"
  ],
  "explanation": "M1 = {1,2,3,4}, M2 = {3,4,5,6}. A: reuniunea M1 ∪ M2.<br>Răspuns: 1 2 3 4 5 6",
  "points": 1
 },
 {
  "id": "bank-055-B",
  "source": "Banca de itemi teză, item 55 B",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Mulțimile M1, M2 și C sunt reprezentate prin vectori caracteristici cu universul U={1,...,10}. După instrucțiunea <b>B</b> se afișează, în ordine crescătoare, elementele mulțimii C (valorile j pentru care C[j]==1). Scrie ce se afișează (numerele separate prin spațiu).",
  "code": "int M1[11]={0}, M2[11]={0}, C[11], j;\nfor (j=1; j<=4; j++) M1[j]=1;\nfor (j=3; j<=6; j++) M2[j]=1;\n\nA. for (j=1; j<=10; j++) C[j]=M1[j]||M2[j];\nB. for (j=1; j<=10; j++) C[j]=M1[j]&&M2[j];\nC. for (j=1; j<=10; j++) C[j]=M1[j]&&!M2[j];\nD. for (j=1; j<=10; j++) C[j]=M2[j]&&!M1[j];",
  "answer": [
   "3 4",
   "3,4",
   "3, 4"
  ],
  "explanation": "B: intersecția M1 ∩ M2 = {3,4}.<br>Răspuns: 3 4",
  "points": 1
 },
 {
  "id": "bank-055-C",
  "source": "Banca de itemi teză, item 55 C",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Mulțimile M1, M2 și C sunt reprezentate prin vectori caracteristici cu universul U={1,...,10}. După instrucțiunea <b>C</b> se afișează, în ordine crescătoare, elementele mulțimii C (valorile j pentru care C[j]==1). Scrie ce se afișează (numerele separate prin spațiu).",
  "code": "int M1[11]={0}, M2[11]={0}, C[11], j;\nfor (j=1; j<=4; j++) M1[j]=1;\nfor (j=3; j<=6; j++) M2[j]=1;\n\nA. for (j=1; j<=10; j++) C[j]=M1[j]||M2[j];\nB. for (j=1; j<=10; j++) C[j]=M1[j]&&M2[j];\nC. for (j=1; j<=10; j++) C[j]=M1[j]&&!M2[j];\nD. for (j=1; j<=10; j++) C[j]=M2[j]&&!M1[j];",
  "answer": [
   "1 2",
   "1,2",
   "1, 2"
  ],
  "explanation": "C: diferența M1 \\ M2 = {1,2}.<br>Răspuns: 1 2",
  "points": 1
 },
 {
  "id": "bank-055-D",
  "source": "Banca de itemi teză, item 55 D",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Mulțimile M1, M2 și C sunt reprezentate prin vectori caracteristici cu universul U={1,...,10}. După instrucțiunea <b>D</b> se afișează, în ordine crescătoare, elementele mulțimii C (valorile j pentru care C[j]==1). Scrie ce se afișează (numerele separate prin spațiu).",
  "code": "int M1[11]={0}, M2[11]={0}, C[11], j;\nfor (j=1; j<=4; j++) M1[j]=1;\nfor (j=3; j<=6; j++) M2[j]=1;\n\nA. for (j=1; j<=10; j++) C[j]=M1[j]||M2[j];\nB. for (j=1; j<=10; j++) C[j]=M1[j]&&M2[j];\nC. for (j=1; j<=10; j++) C[j]=M1[j]&&!M2[j];\nD. for (j=1; j<=10; j++) C[j]=M2[j]&&!M1[j];",
  "answer": [
   "5 6",
   "5,6",
   "5, 6"
  ],
  "explanation": "D: diferența M2 \\ M1 = {5,6}.<br>Răspuns: 5 6",
  "points": 1
 },
 {
  "id": "bank-056-A",
  "source": "Banca de itemi teză, item 56 A",
  "topic": "cpp_multime",
  "type": "open",
  "prompt": "Mulțimea M este reprezentată printr-un vector caracteristic cu universul U={1,...,30}: M[j]=1, dacă j aparține mulțimii. Inițial toate componentele vectorului sunt egale cu 0. Scrie instrucțiunile care introduc în mulțimea M elementele 5, 6, 7, 8 și 20.",
  "code": "int M[31], j;",
  "answer": [
   "for (j=5; j<=8; j++) M[j]=1;\nM[20]=1;"
  ],
  "explanation": "Fiecare element x se introduce punând M[x]=1. Se acceptă orice formă echivalentă și corectă sintactic (de ex. M[5]=1; M[6]=1; M[7]=1; M[8]=1; M[20]=1;).",
  "points": 1
 },
 {
  "id": "bank-056-B",
  "source": "Banca de itemi teză, item 56 B",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Mulțimea M este reprezentată printr-un vector caracteristic cu universul U={1,...,30}: M[j]=1, dacă j aparține mulțimii. Inițial toate componentele vectorului sunt egale cu 0. Scrie instrucțiunea care adaugă elementul 12 la mulțimea M.",
  "code": "int M[31], j;",
  "answer": [
   "M[12]=1;",
   "M[12] = 1;",
   "M[12]=1",
   "M[12] = 1",
   "M[12]=true;",
   "M[12] = true;"
  ],
  "explanation": "Adăugarea lui 12: componenta 12 devine 1.<br>Răspuns: M[12]=1;",
  "points": 1
 },
 {
  "id": "bank-056-C",
  "source": "Banca de itemi teză, item 56 C",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Mulțimea M este reprezentată printr-un vector caracteristic cu universul U={1,...,30}: M[j]=1, dacă j aparține mulțimii. Inițial toate componentele vectorului sunt egale cu 0. Scrie instrucțiunea care elimină elementul 6 din mulțimea M.",
  "code": "int M[31], j;",
  "answer": [
   "M[6]=0;",
   "M[6] = 0;",
   "M[6]=0",
   "M[6] = 0",
   "M[6]=false;",
   "M[6] = false;"
  ],
  "explanation": "Eliminarea lui 6: componenta 6 devine 0.<br>Răspuns: M[6]=0;",
  "points": 1
 },
 {
  "id": "bank-056-D",
  "source": "Banca de itemi teză, item 56 D",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Mulțimea M este reprezentată printr-un vector caracteristic cu universul U={1,...,30}: M[j]=1, dacă j aparține mulțimii. Inițial toate componentele vectorului sunt egale cu 0. Scrie condiția care verifică dacă elementul 20 aparține mulțimii M.",
  "code": "int M[31], j;",
  "answer": [
   "M[20]==1",
   "M[20] == 1",
   "(M[20]==1)",
   "(M[20] == 1)",
   "M[20]",
   "M[20]!=0",
   "M[20] != 0"
  ],
  "explanation": "20 aparține lui M dacă M[20] este 1.<br>Răspuns: M[20]==1",
  "points": 1
 },
 {
  "id": "bank-057-A",
  "source": "Banca de itemi teză, item 57 A",
  "topic": "cpp_tablou",
  "type": "tf",
  "prompt": "Scrie litera A, dacă secvența de mai jos este corectă, sau litera F, dacă este greșită sintactic.",
  "code": "int A[20], nA;",
  "answer": [
   "A"
  ],
  "explanation": "Se declară un tablou de 20 de întregi și o variabilă întreagă nA (numărul de elemente) – declarație corectă.<br>Răspuns: A",
  "points": 1
 },
 {
  "id": "bank-057-B",
  "source": "Banca de itemi teză, item 57 B",
  "topic": "cpp_tablou",
  "type": "tf",
  "prompt": "Scrie litera A, dacă secvența de mai jos este corectă, sau litera F, dacă este greșită sintactic.",
  "code": "char B[26];",
  "answer": [
   "A"
  ],
  "explanation": "Tablou de 26 de caractere – declarație corectă.<br>Răspuns: A",
  "points": 1
 },
 {
  "id": "bank-057-C",
  "source": "Banca de itemi teză, item 57 C",
  "topic": "cpp_tablou",
  "type": "tf",
  "prompt": "Scrie litera A, dacă secvența de mai jos este corectă, sau litera F, dacă este greșită sintactic.",
  "code": "int A[20]; A[20]=5;",
  "answer": [
   "F"
  ],
  "explanation": "Indicii valizi ai lui A sunt 0..19, deci A[20] nu există (se iese din tablou).<br>Răspuns (barem): F. Observație: compilatorul C++ nu semnalează eroare de sintaxă aici; greșeala este de folosire a indicilor (depășirea tabloului), dar baremul o consideră secvență greșită.",
  "points": 1
 },
 {
  "id": "bank-057-D",
  "source": "Banca de itemi teză, item 57 D",
  "topic": "cpp_tablou",
  "type": "tf",
  "prompt": "Scrie litera A, dacă secvența de mai jos este corectă, sau litera F, dacă este greșită sintactic.",
  "code": "int A[3]; A={1, 2, 3};",
  "answer": [
   "F"
  ],
  "explanation": "Un tablou nu poate fi inițializat cu acoladele după declarare (atribuirea A={...} nu este permisă); se poate doar la declarare: int A[3]={1,2,3};<br>Răspuns: F",
  "points": 1
 },
 {
  "id": "bank-058-A",
  "source": "Banca de itemi teză, item 58 A",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Mulțimile A și B sunt memorate prin tablouri, în ordine crescătoare: A = {2, 3, 4, 5, 6, 7, 8, 9} și B = {5, 6, 7, 8, 9, 10, 11, 12}. Scrie elementele comune ale mulțimilor A și B (intersecția), separate prin spațiu.",
  "answer": [
   "5 6 7 8 9",
   "5,6,7,8,9",
   "5, 6, 7, 8, 9"
  ],
  "explanation": "A ∩ B = elementele prezente în ambele mulțimi.<br>Răspuns: 5 6 7 8 9",
  "points": 1
 },
 {
  "id": "bank-058-B",
  "source": "Banca de itemi teză, item 58 B",
  "topic": "cpp_multime",
  "type": "numeric",
  "prompt": "Mulțimile A și B sunt memorate prin tablouri, în ordine crescătoare: A = {2, 3, 4, 5, 6, 7, 8, 9} și B = {5, 6, 7, 8, 9, 10, 11, 12}. Scrie numărul de elemente ale mulțimii formate din toate elementele lui A și B (reuniunea).",
  "answer": [
   "11"
  ],
  "explanation": "A ∪ B = {2, 3, ..., 12}. Calcule: 12 − 2 + 1 = 11.<br>Răspuns: 11",
  "points": 1
 },
 {
  "id": "bank-058-C",
  "source": "Banca de itemi teză, item 58 C",
  "topic": "cpp_multime",
  "type": "short",
  "prompt": "Mulțimile A și B sunt memorate prin tablouri, în ordine crescătoare: A = {2, 3, 4, 5, 6, 7, 8, 9} și B = {5, 6, 7, 8, 9, 10, 11, 12}. Scrie elementele mulțimii A care nu aparțin mulțimii B, separate prin spațiu.",
  "answer": [
   "2 3 4",
   "2,3,4",
   "2, 3, 4"
  ],
  "explanation": "A \\ B = {2, 3, 4}.<br>Răspuns: 2 3 4",
  "points": 1
 },
 {
  "id": "bank-058-D",
  "source": "Banca de itemi teză, item 58 D",
  "topic": "cpp_multime",
  "type": "numeric",
  "prompt": "Mulțimile A și B sunt memorate prin tablouri, în ordine crescătoare: A = {2, 3, 4, 5, 6, 7, 8, 9} și B = {5, 6, 7, 8, 9, 10, 11, 12}. Scrie numărul de elemente ale mulțimii B care nu aparțin mulțimii A.",
  "answer": [
   "3"
  ],
  "explanation": "B \\ A = {10, 11, 12}.<br>Răspuns: 3",
  "points": 1
 },
 {
  "id": "bank-059-A",
  "source": "Banca de itemi teză, item 59 A",
  "topic": "cpp_fisiere",
  "type": "short",
  "prompt": "Programul citește două numere întregi din fișierul numere.txt și scrie suma lor în fișierul suma.txt. Completează spațiul liber <b>A (fișier deschis pentru citire)</b>.",
  "code": "________ f(\"numere.txt\");   //A. fișier deschis pentru citire\nofstream g(\"suma.txt\");\nint a, b, S;\nf ___ a ___ b;              //B. citește numerele a și b\nS = a + b;\ng _____ S;                  //C. scrie suma S în fișier\nf.______();                 //D. închide fișierul f\ng.close();",
  "answer": [
   "ifstream"
  ],
  "explanation": "Fluxul de intrare (citire din fișier) se declară cu ifstream.<br>Răspuns: ifstream",
  "points": 1
 },
 {
  "id": "bank-059-B",
  "source": "Banca de itemi teză, item 59 B",
  "topic": "cpp_fisiere",
  "type": "short",
  "prompt": "Programul citește două numere întregi din fișierul numere.txt și scrie suma lor în fișierul suma.txt. Completează spațiul liber <b>B (operatorul care completează ambele spații, pentru citirea lui a și b)</b>.",
  "code": "________ f(\"numere.txt\");   //A. fișier deschis pentru citire\nofstream g(\"suma.txt\");\nint a, b, S;\nf ___ a ___ b;              //B. citește numerele a și b\nS = a + b;\ng _____ S;                  //C. scrie suma S în fișier\nf.______();                 //D. închide fișierul f\ng.close();",
  "answer": [
   ">>"
  ],
  "explanation": "Citirea dintr-un flux se face cu operatorul de extragere >>: f >> a >> b;<br>Răspuns: >>",
  "points": 1
 },
 {
  "id": "bank-059-C",
  "source": "Banca de itemi teză, item 59 C",
  "topic": "cpp_fisiere",
  "type": "short",
  "prompt": "Programul citește două numere întregi din fișierul numere.txt și scrie suma lor în fișierul suma.txt. Completează spațiul liber <b>C (scrie suma S în fișier)</b>.",
  "code": "________ f(\"numere.txt\");   //A. fișier deschis pentru citire\nofstream g(\"suma.txt\");\nint a, b, S;\nf ___ a ___ b;              //B. citește numerele a și b\nS = a + b;\ng _____ S;                  //C. scrie suma S în fișier\nf.______();                 //D. închide fișierul f\ng.close();",
  "answer": [
   "<<"
  ],
  "explanation": "Scrierea într-un flux se face cu operatorul de inserare <<: g << S;<br>Răspuns: <<",
  "points": 1
 },
 {
  "id": "bank-059-D",
  "source": "Banca de itemi teză, item 59 D",
  "topic": "cpp_fisiere",
  "type": "short",
  "prompt": "Programul citește două numere întregi din fișierul numere.txt și scrie suma lor în fișierul suma.txt. Completează spațiul liber <b>D (închide fișierul f)</b>.",
  "code": "________ f(\"numere.txt\");   //A. fișier deschis pentru citire\nofstream g(\"suma.txt\");\nint a, b, S;\nf ___ a ___ b;              //B. citește numerele a și b\nS = a + b;\ng _____ S;                  //C. scrie suma S în fișier\nf.______();                 //D. închide fișierul f\ng.close();",
  "answer": [
   "close"
  ],
  "explanation": "Metoda close() închide fluxul: f.close();<br>Răspuns: close",
  "points": 1
 },
 {
  "id": "bank-060-A",
  "source": "Banca de itemi teză, item 60 (nl)",
  "topic": "cpp_fisiere",
  "type": "numeric",
  "prompt": "Fișierul text text1.txt conține liniile de mai jos (fiecare linie, inclusiv ultima, se încheie cu EOL):<br><b>pom 2 ar</b><br><b>ana 17 b</b><br>Scrie valoarea variabilei <b>nl</b> afișată de program.",
  "code": "ifstream f(\"text1.txt\");\nchar c;\nint nl=0, nc=0, nd=0, ns=0;\nf.get(c);\nwhile (!f.eof())\n{\n  if (c=='\\n') nl++;\n  else\n  {\n    nc++;\n    if (c==' ') ns++;\n    if (c>='0' && c<='9') nd++;\n  }\n  f.get(c);\n}\nf.close();\ncout<<nl<<' '<<nc<<' '<<nd<<' '<<ns;",
  "answer": [
   "2"
  ],
  "explanation": "Programul citește caracter cu caracter: '\\n' crește nl, orice alt caracter crește nc (iar spațiile cresc ns, cifrele cresc nd).<br>Linia 1 „pom 2 ar”: 8 caractere, 2 spații, 1 cifră; linia 2 „ana 17 b”: 8 caractere, 2 spații, 2 cifre.<br>Se afișează: 2 16 3 4. Răspuns: nl = 2",
  "points": 1
 },
 {
  "id": "bank-060-B",
  "source": "Banca de itemi teză, item 60 (nc)",
  "topic": "cpp_fisiere",
  "type": "numeric",
  "prompt": "Fișierul text text1.txt conține liniile de mai jos (fiecare linie, inclusiv ultima, se încheie cu EOL):<br><b>pom 2 ar</b><br><b>ana 17 b</b><br>Scrie valoarea variabilei <b>nc</b> afișată de program.",
  "code": "ifstream f(\"text1.txt\");\nchar c;\nint nl=0, nc=0, nd=0, ns=0;\nf.get(c);\nwhile (!f.eof())\n{\n  if (c=='\\n') nl++;\n  else\n  {\n    nc++;\n    if (c==' ') ns++;\n    if (c>='0' && c<='9') nd++;\n  }\n  f.get(c);\n}\nf.close();\ncout<<nl<<' '<<nc<<' '<<nd<<' '<<ns;",
  "answer": [
   "16"
  ],
  "explanation": "Programul citește caracter cu caracter: '\\n' crește nl, orice alt caracter crește nc (iar spațiile cresc ns, cifrele cresc nd).<br>Linia 1 „pom 2 ar”: 8 caractere, 2 spații, 1 cifră; linia 2 „ana 17 b”: 8 caractere, 2 spații, 2 cifre.<br>Se afișează: 2 16 3 4. Răspuns: nc = 8 + 8 = 16",
  "points": 1
 },
 {
  "id": "bank-060-C",
  "source": "Banca de itemi teză, item 60 (nd)",
  "topic": "cpp_fisiere",
  "type": "numeric",
  "prompt": "Fișierul text text1.txt conține liniile de mai jos (fiecare linie, inclusiv ultima, se încheie cu EOL):<br><b>pom 2 ar</b><br><b>ana 17 b</b><br>Scrie valoarea variabilei <b>nd</b> afișată de program.",
  "code": "ifstream f(\"text1.txt\");\nchar c;\nint nl=0, nc=0, nd=0, ns=0;\nf.get(c);\nwhile (!f.eof())\n{\n  if (c=='\\n') nl++;\n  else\n  {\n    nc++;\n    if (c==' ') ns++;\n    if (c>='0' && c<='9') nd++;\n  }\n  f.get(c);\n}\nf.close();\ncout<<nl<<' '<<nc<<' '<<nd<<' '<<ns;",
  "answer": [
   "3"
  ],
  "explanation": "Programul citește caracter cu caracter: '\\n' crește nl, orice alt caracter crește nc (iar spațiile cresc ns, cifrele cresc nd).<br>Linia 1 „pom 2 ar”: 8 caractere, 2 spații, 1 cifră; linia 2 „ana 17 b”: 8 caractere, 2 spații, 2 cifre.<br>Se afișează: 2 16 3 4. Răspuns: nd = 1 + 2 = 3",
  "points": 1
 },
 {
  "id": "bank-060-D",
  "source": "Banca de itemi teză, item 60 (ns)",
  "topic": "cpp_fisiere",
  "type": "numeric",
  "prompt": "Fișierul text text1.txt conține liniile de mai jos (fiecare linie, inclusiv ultima, se încheie cu EOL):<br><b>pom 2 ar</b><br><b>ana 17 b</b><br>Scrie valoarea variabilei <b>ns</b> afișată de program.",
  "code": "ifstream f(\"text1.txt\");\nchar c;\nint nl=0, nc=0, nd=0, ns=0;\nf.get(c);\nwhile (!f.eof())\n{\n  if (c=='\\n') nl++;\n  else\n  {\n    nc++;\n    if (c==' ') ns++;\n    if (c>='0' && c<='9') nd++;\n  }\n  f.get(c);\n}\nf.close();\ncout<<nl<<' '<<nc<<' '<<nd<<' '<<ns;",
  "answer": [
   "4"
  ],
  "explanation": "Programul citește caracter cu caracter: '\\n' crește nl, orice alt caracter crește nc (iar spațiile cresc ns, cifrele cresc nd).<br>Linia 1 „pom 2 ar”: 8 caractere, 2 spații, 1 cifră; linia 2 „ana 17 b”: 8 caractere, 2 spații, 2 cifre.<br>Se afișează: 2 16 3 4. Răspuns: ns = 2 + 2 = 4",
  "points": 1
 },
 {
  "id": "bank-061-A",
  "source": "Banca de itemi teză, item 61 A",
  "topic": "cpp_fisiere",
  "type": "short",
  "prompt": "Se consideră variabila x de tip int (<code>int x;</code>). Scrie instrucțiunea care include în program biblioteca pentru prelucrarea fișierelor.",
  "answer": [
   "#include <fstream>",
   "#include<fstream>"
  ],
  "explanation": "Fluxurile ifstream/ofstream sunt declarate în biblioteca fstream.<br>Răspuns: #include &lt;fstream&gt;",
  "points": 1
 },
 {
  "id": "bank-061-B",
  "source": "Banca de itemi teză, item 61 B",
  "topic": "cpp_fisiere",
  "type": "short",
  "prompt": "Se consideră variabila x de tip int (<code>int x;</code>). Scrie instrucțiunea care declară fluxul g, asociat fișierului rezultat.txt și deschis pentru scriere.",
  "answer": [
   "ofstream g(\"rezultat.txt\");",
   "ofstream g (\"rezultat.txt\");",
   "ofstream g(\"rezultat.txt\")"
  ],
  "explanation": "Fluxul de ieșire (scriere) se declară cu ofstream, iar numele fișierului se scrie între ghilimele.<br>Răspuns: ofstream g(\"rezultat.txt\");",
  "points": 1
 },
 {
  "id": "bank-061-C",
  "source": "Banca de itemi teză, item 61 C",
  "topic": "cpp_fisiere",
  "type": "short",
  "prompt": "Se consideră variabila x de tip int (<code>int x;</code>). Scrie instrucțiunea care scrie valoarea variabilei x în fișierul g și trece la linia următoare.",
  "answer": [
   "g<<x<<endl;",
   "g << x << endl;",
   "g<<x<<endl",
   "g << x << endl",
   "g<<x<<'\\n';",
   "g << x << '\\n';",
   "g<<x<<\"\\n\";",
   "g << x << \"\\n\";"
  ],
  "explanation": "Se scrie x cu operatorul << și apoi endl (sfârșit de linie).<br>Răspuns: g<<x<<endl;",
  "points": 1
 },
 {
  "id": "bank-061-D",
  "source": "Banca de itemi teză, item 61 D",
  "topic": "cpp_fisiere",
  "type": "short",
  "prompt": "Se consideră variabila x de tip int (<code>int x;</code>). Scrie instrucțiunea care închide fișierul g.",
  "answer": [
   "g.close();",
   "g.close()",
   "g.close ();"
  ],
  "explanation": "Răspuns: g.close();",
  "points": 1
 },
 {
  "id": "bank-062-A",
  "source": "Banca de itemi teză, item 62 A",
  "topic": "cpp_fisiere",
  "type": "tf",
  "prompt": "Scrie litera A, dacă secvența de mai jos este corectă, sau litera F, dacă este greșită.",
  "code": "ifstream f(\"a.txt\");",
  "answer": [
   "A"
  ],
  "explanation": "Declarare corectă a unui flux de citire asociat fișierului a.txt.<br>Răspuns: A",
  "points": 1
 },
 {
  "id": "bank-062-B",
  "source": "Banca de itemi teză, item 62 B",
  "topic": "cpp_fisiere",
  "type": "tf",
  "prompt": "Scrie litera A, dacă secvența de mai jos este corectă, sau litera F, dacă este greșită.",
  "code": "ofstream g(\"b.txt\"); int x;\ng>>x;",
  "answer": [
   "F"
  ],
  "explanation": "Fluxul g este de scriere (ofstream); cu el se folosește <<, nu >>.<br>Răspuns: F",
  "points": 1
 },
 {
  "id": "bank-062-C",
  "source": "Banca de itemi teză, item 62 C",
  "topic": "cpp_fisiere",
  "type": "tf",
  "prompt": "Scrie litera A, dacă secvența de mai jos este corectă, sau litera F, dacă este greșită.",
  "code": "ifstream f(\"c.txt\"); int x;\nf<<x;",
  "answer": [
   "F"
  ],
  "explanation": "Fluxul f este de citire (ifstream); cu el se folosește >>, nu <<.<br>Răspuns: F",
  "points": 1
 },
 {
  "id": "bank-062-D",
  "source": "Banca de itemi teză, item 62 D",
  "topic": "cpp_fisiere",
  "type": "tf",
  "prompt": "Scrie litera A, dacă secvența de mai jos este corectă, sau litera F, dacă este greșită.",
  "code": "ofstream g(\"d.txt\");\ng<<5<<endl; g.close();",
  "answer": [
   "A"
  ],
  "explanation": "Se scrie 5 și sfârșitul de linie în fișierul d.txt, apoi fișierul se închide – corect.<br>Răspuns: A",
  "points": 1
 },
 {
  "id": "bank-063-A",
  "source": "Banca de itemi teză, item 63 A",
  "topic": "cpp_fisiere",
  "type": "numeric",
  "prompt": "Fișierul text in1.txt are conținutul:<br>2 5&lt;EOL&gt;<br>3 4&lt;EOL&gt;<br>10 1&lt;EOL&gt;&lt;EOF&gt;<br>Programul de mai jos citește câte două numere de pe fiecare linie din in1.txt și scrie în out1.txt suma și produsul lor. După execuția programului: câte linii va conține fișierul out1.txt?",
  "code": "ifstream f(\"in1.txt\");\nofstream g(\"out1.txt\");\nint a, b;\nf>>a>>b;\nwhile (!f.eof())\n{\n  g<<a+b<<' '<<a*b<<endl;\n  f>>a>>b;\n}\nf.close(); g.close();",
  "answer": [
   "3"
  ],
  "explanation": "Pentru fiecare linie se scrie a+b, spațiu, a·b: (2,5) → 7 10; (3,4) → 7 12; (10,1) → 11 10. După ultima pereche a mai rămas EOL, deci eof() devine adevărat abia la încercarea următoare de citire – se scriu exact 3 linii. Răspuns: 3",
  "points": 1
 },
 {
  "id": "bank-063-B",
  "source": "Banca de itemi teză, item 63 B",
  "topic": "cpp_fisiere",
  "type": "short",
  "prompt": "Fișierul text in1.txt are conținutul:<br>2 5&lt;EOL&gt;<br>3 4&lt;EOL&gt;<br>10 1&lt;EOL&gt;&lt;EOF&gt;<br>Programul de mai jos citește câte două numere de pe fiecare linie din in1.txt și scrie în out1.txt suma și produsul lor. După execuția programului: ce va conține prima linie a fișierului out1.txt?",
  "code": "ifstream f(\"in1.txt\");\nofstream g(\"out1.txt\");\nint a, b;\nf>>a>>b;\nwhile (!f.eof())\n{\n  g<<a+b<<' '<<a*b<<endl;\n  f>>a>>b;\n}\nf.close(); g.close();",
  "answer": [
   "7 10"
  ],
  "explanation": "Pentru fiecare linie se scrie a+b, spațiu, a·b: (2,5) → 7 10; (3,4) → 7 12; (10,1) → 11 10. După ultima pereche a mai rămas EOL, deci eof() devine adevărat abia la încercarea următoare de citire – se scriu exact 3 linii. Răspuns: 7 10",
  "points": 1
 },
 {
  "id": "bank-063-C",
  "source": "Banca de itemi teză, item 63 C",
  "topic": "cpp_fisiere",
  "type": "short",
  "prompt": "Fișierul text in1.txt are conținutul:<br>2 5&lt;EOL&gt;<br>3 4&lt;EOL&gt;<br>10 1&lt;EOL&gt;&lt;EOF&gt;<br>Programul de mai jos citește câte două numere de pe fiecare linie din in1.txt și scrie în out1.txt suma și produsul lor. După execuția programului: ce va conține a doua linie a fișierului out1.txt?",
  "code": "ifstream f(\"in1.txt\");\nofstream g(\"out1.txt\");\nint a, b;\nf>>a>>b;\nwhile (!f.eof())\n{\n  g<<a+b<<' '<<a*b<<endl;\n  f>>a>>b;\n}\nf.close(); g.close();",
  "answer": [
   "7 12"
  ],
  "explanation": "Pentru fiecare linie se scrie a+b, spațiu, a·b: (2,5) → 7 10; (3,4) → 7 12; (10,1) → 11 10. După ultima pereche a mai rămas EOL, deci eof() devine adevărat abia la încercarea următoare de citire – se scriu exact 3 linii. Răspuns: 7 12",
  "points": 1
 },
 {
  "id": "bank-063-D",
  "source": "Banca de itemi teză, item 63 D",
  "topic": "cpp_fisiere",
  "type": "short",
  "prompt": "Fișierul text in1.txt are conținutul:<br>2 5&lt;EOL&gt;<br>3 4&lt;EOL&gt;<br>10 1&lt;EOL&gt;&lt;EOF&gt;<br>Programul de mai jos citește câte două numere de pe fiecare linie din in1.txt și scrie în out1.txt suma și produsul lor. După execuția programului: ce va conține a treia linie a fișierului out1.txt?",
  "code": "ifstream f(\"in1.txt\");\nofstream g(\"out1.txt\");\nint a, b;\nf>>a>>b;\nwhile (!f.eof())\n{\n  g<<a+b<<' '<<a*b<<endl;\n  f>>a>>b;\n}\nf.close(); g.close();",
  "answer": [
   "11 10"
  ],
  "explanation": "Pentru fiecare linie se scrie a+b, spațiu, a·b: (2,5) → 7 10; (3,4) → 7 12; (10,1) → 11 10. După ultima pereche a mai rămas EOL, deci eof() devine adevărat abia la încercarea următoare de citire – se scriu exact 3 linii. Răspuns: 11 10",
  "points": 1
 },
 {
  "id": "bank-064-A",
  "source": "Banca de itemi teză, item 64 A",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Determină cantitatea de informație (în biți) dintr-un mesaj al unei surse cu n mesaje posibile, pentru <b>n = 2</b>. Se cunoaște că log<sub>2</sub>3 ≈ 1,585.",
  "answer": [
   "1"
  ],
  "explanation": "Formula: I = log<sub>2</sub>n.<br>Calcule: I = log<sub>2</sub>2 = 1.<br>Răspuns: 1 bit",
  "points": 1
 },
 {
  "id": "bank-064-B",
  "source": "Banca de itemi teză, item 64 B",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Determină cantitatea de informație (în biți) dintr-un mesaj al unei surse cu n mesaje posibile, pentru <b>n = 16</b>. Se cunoaște că log<sub>2</sub>3 ≈ 1,585.",
  "answer": [
   "4"
  ],
  "explanation": "Formula: I = log<sub>2</sub>n.<br>Calcule: I = log<sub>2</sub>16 = log<sub>2</sub>2<sup>4</sup> = 4.<br>Răspuns: 4 biți",
  "points": 1
 },
 {
  "id": "bank-064-C",
  "source": "Banca de itemi teză, item 64 C",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Determină cantitatea de informație (în biți) dintr-un mesaj al unei surse cu n mesaje posibile, pentru <b>n = 256</b>. Se cunoaște că log<sub>2</sub>3 ≈ 1,585.",
  "answer": [
   "8"
  ],
  "explanation": "Formula: I = log<sub>2</sub>n.<br>Calcule: I = log<sub>2</sub>256 = log<sub>2</sub>2<sup>8</sup> = 8.<br>Răspuns: 8 biți",
  "points": 1
 },
 {
  "id": "bank-064-D",
  "source": "Banca de itemi teză, item 64 D",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Determină cantitatea de informație (în biți) dintr-un mesaj al unei surse cu n mesaje posibile, pentru <b>n = 3</b>. Se cunoaște că log<sub>2</sub>3 ≈ 1,585.",
  "answer": [
   "1.585"
  ],
  "explanation": "Formula: I = log<sub>2</sub>n.<br>Calcule: I = log<sub>2</sub>3 ≈ 1,585.<br>Răspuns: ≈ 1,585 biți",
  "points": 1
 },
 {
  "id": "bank-065-A",
  "source": "Banca de itemi teză, item 65 A",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "O sursă de informație cu 8 mesaje posibile emite 1 024 de mesaje. Determină cantitatea de informație dintr-un mesaj, în biți.",
  "answer": [
   "3"
  ],
  "explanation": "Formula: I = log<sub>2</sub>n.<br>Calcule: I = log<sub>2</sub>8 = log<sub>2</sub>2<sup>3</sup> = 3.<br>Răspuns: 3 biți",
  "points": 1
 },
 {
  "id": "bank-065-B",
  "source": "Banca de itemi teză, item 65 B",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "O sursă de informație cu 8 mesaje posibile emite 1 024 de mesaje. Determină cantitatea totală de informație emisă de sursă, în biți.",
  "answer": [
   "3072"
  ],
  "explanation": "Formula: V = N · I.<br>Calcule: V = 1 024 · 3 = 3 072.<br>Răspuns: 3 072 biți",
  "points": 1
 },
 {
  "id": "bank-065-C",
  "source": "Banca de itemi teză, item 65 C",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "O sursă de informație cu 8 mesaje posibile emite 1 024 de mesaje. Determină cantitatea totală de informație emisă de sursă, în Kbit (1 Kbit = 1 024 biți).",
  "answer": [
   "3"
  ],
  "explanation": "Calcule: 3 072 : 1 024 = 3.<br>Răspuns: 3 Kbit",
  "points": 1
 },
 {
  "id": "bank-065-D",
  "source": "Banca de itemi teză, item 65 D",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "O sursă de informație cu 8 mesaje posibile emite 1 024 de mesaje. Determină cantitatea totală de informație emisă de sursă, în octeți (1 octet = 8 biți).",
  "answer": [
   "384"
  ],
  "explanation": "Calcule: 3 072 : 8 = 384.<br>Răspuns: 384 de octeți",
  "points": 1
 },
 {
  "id": "bank-066-a",
  "source": "Banca de itemi teză, item 66 a",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "O galerie conține imaginile a 75 de tablouri. Tablourile au fost codificate cu ajutorul cuvintelor binare de lungime minimă egală, fiecare tablou primind un cuvânt binar distinct. a) Determinați lungimea minimă a cuvintelor binare utilizate pentru codificare (formula, calculele, răspunsul).",
  "answer": [
   "7"
  ],
  "explanation": "Formula: se alege cel mai mic m pentru care 2<sup>m</sup> ≥ n.<br>Calcule: 2<sup>6</sup> = 64 &lt; 75; 2<sup>7</sup> = 128 ≥ 75.<br>Răspuns: m = 7",
  "points": 3
 },
 {
  "id": "bank-066-b",
  "source": "Banca de itemi teză, item 66 b",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "O galerie conține imaginile a 75 de tablouri. Tablourile au fost codificate cu ajutorul cuvintelor binare de lungime minimă egală, fiecare tablou primind un cuvânt binar distinct. b) Determinați numărul de cuvinte binare care nu au fost utilizate pentru codificare (formula, calculele, răspunsul).",
  "answer": [
   "53"
  ],
  "explanation": "Formula: numărul de cuvinte neutilizate = 2<sup>m</sup> − n.<br>Calcule: 2<sup>7</sup> − 75 = 128 − 75 = 53.<br>Răspuns: 53 de cuvinte",
  "points": 3
 },
 {
  "id": "bank-067-A",
  "source": "Banca de itemi teză, item 67 A",
  "topic": "info_cantitate",
  "type": "short",
  "prompt": "Completează spațiile libere, astfel încât programul să calculeze cantitatea de informație I dintr-un mesaj al unei surse cu m mesaje posibile și cantitatea totală V pentru nr mesaje. Scrie ce se pune în locul lui <b>A – funcția care calculează logaritmul natural (același răspuns în ambele spații A)</b>.",
  "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main()\n{\n  int m=8, nr=500;\n  double I, V;\n  I = (A.___)(m)/(A.___)(2);\n  V = nr*(B.___);\n  cout<<I<<' '<<(C.___)<<endl;\n  if (V>(D.___)) cout<<\"mai mult de 1 Kbit\";\n  return 0;\n}",
  "answer": [
   "log"
  ],
  "explanation": "log<sub>2</sub>m = ln m / ln 2; în C++ logaritmul natural este funcția log din &lt;cmath&gt;.<br>Răspuns: log",
  "points": 1
 },
 {
  "id": "bank-067-B",
  "source": "Banca de itemi teză, item 67 B",
  "topic": "info_cantitate",
  "type": "short",
  "prompt": "Completează spațiile libere, astfel încât programul să calculeze cantitatea de informație I dintr-un mesaj al unei surse cu m mesaje posibile și cantitatea totală V pentru nr mesaje. Scrie ce se pune în locul lui <b>B – variabila care memorează cantitatea de informație dintr-un mesaj</b>.",
  "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main()\n{\n  int m=8, nr=500;\n  double I, V;\n  I = (A.___)(m)/(A.___)(2);\n  V = nr*(B.___);\n  cout<<I<<' '<<(C.___)<<endl;\n  if (V>(D.___)) cout<<\"mai mult de 1 Kbit\";\n  return 0;\n}",
  "answer": [
   "I"
  ],
  "explanation": "Formula: V = nr · I.<br>Răspuns: I",
  "points": 1
 },
 {
  "id": "bank-067-C",
  "source": "Banca de itemi teză, item 67 C",
  "topic": "info_cantitate",
  "type": "short",
  "prompt": "Completează spațiile libere, astfel încât programul să calculeze cantitatea de informație I dintr-un mesaj al unei surse cu m mesaje posibile și cantitatea totală V pentru nr mesaje. Scrie ce se pune în locul lui <b>C – variabila care memorează cantitatea totală de informație emisă</b>.",
  "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main()\n{\n  int m=8, nr=500;\n  double I, V;\n  I = (A.___)(m)/(A.___)(2);\n  V = nr*(B.___);\n  cout<<I<<' '<<(C.___)<<endl;\n  if (V>(D.___)) cout<<\"mai mult de 1 Kbit\";\n  return 0;\n}",
  "answer": [
   "V"
  ],
  "explanation": "Se afișează I și apoi cantitatea totală V.<br>Răspuns: V",
  "points": 1
 },
 {
  "id": "bank-067-D",
  "source": "Banca de itemi teză, item 67 D",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Completează spațiile libere, astfel încât programul să calculeze cantitatea de informație I dintr-un mesaj al unei surse cu m mesaje posibile și cantitatea totală V pentru nr mesaje. Scrie ce se pune în locul lui <b>D – numărul de biți dintr-un Kbit</b>.",
  "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main()\n{\n  int m=8, nr=500;\n  double I, V;\n  I = (A.___)(m)/(A.___)(2);\n  V = nr*(B.___);\n  cout<<I<<' '<<(C.___)<<endl;\n  if (V>(D.___)) cout<<\"mai mult de 1 Kbit\";\n  return 0;\n}",
  "answer": [
   "1024"
  ],
  "explanation": "1 Kbit = 2<sup>10</sup> biți = 1 024 biți.<br>Răspuns: 1024",
  "points": 1
 },
 {
  "id": "bank-068-a",
  "source": "Banca de itemi teză, item 68 a",
  "topic": "numeratie",
  "type": "short",
  "prompt": "Calculați în binar (scrieți rezultatul ca număr binar):",
  "code": "   1 0 1 1 0 1\n+    1 0 0 1 1\n-------------\n  ? ? ? ? ? ? ?",
  "answer": [
   "1000000",
   "01000000",
   "1000000(2)"
  ],
  "explanation": "Verificare în zecimal: 101101<sub>2</sub> = 45, 10011<sub>2</sub> = 19; 45 + 19 = 64 = 2<sup>6</sup>.<br>Răspuns: 1000000<sub>2</sub>",
  "points": 1
 },
 {
  "id": "bank-068-b",
  "source": "Banca de itemi teză, item 68 b",
  "topic": "numeratie",
  "type": "short",
  "prompt": "Calculați în binar (scrieți rezultatul ca număr binar):",
  "code": "   1 0 1 1 0 1\n-    1 0 0 1 1\n-------------\n   ? ? ? ? ? ?",
  "answer": [
   "11010",
   "011010",
   "11010(2)"
  ],
  "explanation": "Verificare în zecimal: 45 − 19 = 26 = 11010<sub>2</sub>.<br>Răspuns: 11010<sub>2</sub>",
  "points": 1
 },
 {
  "id": "bank-068-c",
  "source": "Banca de itemi teză, item 68 c",
  "topic": "numeratie",
  "type": "short",
  "prompt": "Calculați în binar (scrieți rezultatul ca număr binar):",
  "code": "   1 0 1 1 1 1\n-    1 1 0 0 1\n-------------\n   ? ? ? ? ? ?",
  "answer": [
   "10110",
   "010110",
   "10110(2)"
  ],
  "explanation": "Verificare în zecimal: 101111<sub>2</sub> = 47, 11001<sub>2</sub> = 25; 47 − 25 = 22 = 10110<sub>2</sub>.<br>Răspuns: 10110<sub>2</sub>",
  "points": 1
 },
 {
  "id": "bank-068-d",
  "source": "Banca de itemi teză, item 68 d",
  "topic": "numeratie",
  "type": "short",
  "prompt": "Calculați în binar (scrieți rezultatul ca număr binar):",
  "code": "   1 0 1 1 0 1\n+      1 0 1 1\n-------------\n   ? ? ? ? ? ?",
  "answer": [
   "111000",
   "0111000",
   "111000(2)"
  ],
  "explanation": "Verificare în zecimal: 101101<sub>2</sub> = 45, 1011<sub>2</sub> = 11; 45 + 11 = 56 = 111000<sub>2</sub>.<br>Răspuns: 111000<sub>2</sub>",
  "points": 1
 },
 {
  "id": "bank-069-A",
  "source": "Banca de itemi teză, item 69 A",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Câte cuvinte binare distincte conține mulțimea cuvintelor 3-poziționale?",
  "answer": [
   "8"
  ],
  "explanation": "Formula: N = 2<sup>m</sup>.<br>Calcule: 2<sup>3</sup> = 8.<br>Răspuns: 8",
  "points": 1
 },
 {
  "id": "bank-069-B",
  "source": "Banca de itemi teză, item 69 B",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Câte cuvinte binare distincte conține mulțimea cuvintelor 5-poziționale?",
  "answer": [
   "32"
  ],
  "explanation": "Formula: N = 2<sup>m</sup>.<br>Calcule: 2<sup>5</sup> = 32.<br>Răspuns: 32",
  "points": 1
 },
 {
  "id": "bank-069-C",
  "source": "Banca de itemi teză, item 69 C",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Câte cuvinte binare distincte conține mulțimea cuvintelor 8-poziționale?",
  "answer": [
   "256"
  ],
  "explanation": "Formula: N = 2<sup>m</sup>.<br>Calcule: 2<sup>8</sup> = 256.<br>Răspuns: 256",
  "points": 1
 },
 {
  "id": "bank-069-D",
  "source": "Banca de itemi teză, item 69 D",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Care este lungimea minimă a cuvintelor unui cod pozițional (binar), cu care pot fi codificate 100 de mesaje distincte?",
  "answer": [
   "7"
  ],
  "explanation": "Formula: cel mai mic m pentru care 2<sup>m</sup> ≥ n.<br>Calcule: 2<sup>6</sup> = 64 &lt; 100 ≤ 2<sup>7</sup> = 128.<br>Răspuns: m = 7",
  "points": 1
 },
 {
  "id": "bank-070-A",
  "source": "Banca de itemi teză, item 70 A",
  "topic": "info_codificare",
  "type": "short",
  "prompt": "Mesajele a, b, c, d și e ale unei surse sunt codificate cu ajutorul codului 3-pozițional: <b>a – 101, b – 010, c – 111, d – 001, e – 100</b>. Codificați mesajul <b>bad</b> (cuvintele binare se scriu unul după altul, fără spații).",
  "answer": [
   "010101001"
  ],
  "explanation": "b = 010, a = 101, d = 001.<br>Răspuns: 010101001",
  "points": 1
 },
 {
  "id": "bank-070-B",
  "source": "Banca de itemi teză, item 70 B",
  "topic": "info_codificare",
  "type": "short",
  "prompt": "Mesajele a, b, c, d și e ale unei surse sunt codificate cu ajutorul codului 3-pozițional: <b>a – 101, b – 010, c – 111, d – 001, e – 100</b>. Decodificați șirul binar <b>111100010</b>.",
  "answer": [
   "ceb"
  ],
  "explanation": "Se împarte în grupe de câte 3: 111 | 100 | 010 → c, e, b.<br>Răspuns: ceb",
  "points": 1
 },
 {
  "id": "bank-070-C",
  "source": "Banca de itemi teză, item 70 C",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Mesajele a, b, c, d și e ale unei surse sunt codificate cu ajutorul codului 3-pozițional: <b>a – 101, b – 010, c – 111, d – 001, e – 100</b>. Câte cuvinte binare 3-poziționale nu sunt utilizate în acest cod?",
  "answer": [
   "3"
  ],
  "explanation": "Formula: 2<sup>m</sup> − n.<br>Calcule: 2<sup>3</sup> − 5 = 8 − 5 = 3.<br>Răspuns: 3 cuvinte",
  "points": 1
 },
 {
  "id": "bank-070-D",
  "source": "Banca de itemi teză, item 70 D",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Mesajele a, b, c, d și e ale unei surse sunt codificate cu ajutorul codului 3-pozițional: <b>a – 101, b – 010, c – 111, d – 001, e – 100</b>. Câți biți conține mesajul <b>decade</b>, după codificare?",
  "answer": [
   "18"
  ],
  "explanation": "Mesajul are 6 litere, fiecare codificată cu 3 biți.<br>Calcule: 6 · 3 = 18.<br>Răspuns: 18 biți",
  "points": 1
 },
 {
  "id": "bank-071-A",
  "source": "Banca de itemi teză, item 71 A",
  "topic": "info_codificare",
  "type": "short",
  "prompt": "Se citește un caracter c. Programul afișează poziția caracterului în tabelul ASCII și precizează cărei mulțimi îi aparține: M1 = {A, …, Z}, M2 = {a, …, z}, M3 = {0, …, 9}. Se cunosc: 'A' are poziția 65, 'a' are poziția 97, '0' are poziția 48; literele și cifrele au poziții consecutive. Scrie ce se pune în spațiul liber <b>A</b>.",
  "code": "#include <iostream>\nusing namespace std;\nint main()\n{ char c;  int k;\n  cin >> c;\n  k = (A.______);\n  cout << \"Pozitia: \" << k << endl;\n  if (k >= 65 && k <= 90) cout << \"M1\";\n  else if ((B._____)) cout << \"M2\";\n  else if (k >= 48 && k <= 57) cout << \"M3\";\n  else cout << \"Alt simbol\";\n  if (k >= 97 && k <= 122)\n    {\n    cout << endl << char(k - (C.____));\n    cout << endl << char('A' + (D.___));\n    }\n  return 0;\n}",
  "answer": [
   "int(c)",
   "(int)c",
   "(int) c",
   "int (c)",
   "c"
  ],
  "explanation": "Poziția în tabelul ASCII se obține prin conversia caracterului la int.<br>Răspuns: int(c) (se acceptă orice formă echivalentă, de ex. (int)c).",
  "points": 1
 },
 {
  "id": "bank-071-B",
  "source": "Banca de itemi teză, item 71 B",
  "topic": "info_codificare",
  "type": "short",
  "prompt": "Se citește un caracter c. Programul afișează poziția caracterului în tabelul ASCII și precizează cărei mulțimi îi aparține: M1 = {A, …, Z}, M2 = {a, …, z}, M3 = {0, …, 9}. Se cunosc: 'A' are poziția 65, 'a' are poziția 97, '0' are poziția 48; literele și cifrele au poziții consecutive. Scrie ce se pune în spațiul liber <b>B</b>.",
  "code": "#include <iostream>\nusing namespace std;\nint main()\n{ char c;  int k;\n  cin >> c;\n  k = (A.______);\n  cout << \"Pozitia: \" << k << endl;\n  if (k >= 65 && k <= 90) cout << \"M1\";\n  else if ((B._____)) cout << \"M2\";\n  else if (k >= 48 && k <= 57) cout << \"M3\";\n  else cout << \"Alt simbol\";\n  if (k >= 97 && k <= 122)\n    {\n    cout << endl << char(k - (C.____));\n    cout << endl << char('A' + (D.___));\n    }\n  return 0;\n}",
  "answer": [
   "k >= 97 && k <= 122",
   "k>=97 && k<=122",
   "k>=97&&k<=122",
   "(k >= 97) && (k <= 122)",
   "(k>=97)&&(k<=122)",
   "(k>=97) && (k<=122)",
   "k >= 'a' && k <= 'z'",
   "k>='a' && k<='z'"
  ],
  "explanation": "Literele mici au pozițiile de la 'a' = 97 până la 'z' = 97 + 25 = 122.<br>Răspuns: k >= 97 && k <= 122",
  "points": 1
 },
 {
  "id": "bank-071-C",
  "source": "Banca de itemi teză, item 71 C",
  "topic": "info_codificare",
  "type": "short",
  "prompt": "Se citește un caracter c. Programul afișează poziția caracterului în tabelul ASCII și precizează cărei mulțimi îi aparține: M1 = {A, …, Z}, M2 = {a, …, z}, M3 = {0, …, 9}. Se cunosc: 'A' are poziția 65, 'a' are poziția 97, '0' are poziția 48; literele și cifrele au poziții consecutive. Scrie ce se pune în spațiul liber <b>C (pentru ca litera mică să fie afișată ca literă mare)</b>.",
  "code": "#include <iostream>\nusing namespace std;\nint main()\n{ char c;  int k;\n  cin >> c;\n  k = (A.______);\n  cout << \"Pozitia: \" << k << endl;\n  if (k >= 65 && k <= 90) cout << \"M1\";\n  else if ((B._____)) cout << \"M2\";\n  else if (k >= 48 && k <= 57) cout << \"M3\";\n  else cout << \"Alt simbol\";\n  if (k >= 97 && k <= 122)\n    {\n    cout << endl << char(k - (C.____));\n    cout << endl << char('A' + (D.___));\n    }\n  return 0;\n}",
  "answer": [
   "32",
   "'a'-'A'",
   "97-65"
  ],
  "explanation": "Diferența dintre o literă mică și litera mare corespunzătoare: 97 − 65 = 32.<br>Răspuns: 32",
  "points": 1
 },
 {
  "id": "bank-071-D",
  "source": "Banca de itemi teză, item 71 D",
  "topic": "info_codificare",
  "type": "short",
  "prompt": "Se citește un caracter c. Programul afișează poziția caracterului în tabelul ASCII și precizează cărei mulțimi îi aparține: M1 = {A, …, Z}, M2 = {a, …, z}, M3 = {0, …, 9}. Se cunosc: 'A' are poziția 65, 'a' are poziția 97, '0' are poziția 48; literele și cifrele au poziții consecutive. Scrie ce se pune în spațiul liber <b>D</b>.",
  "code": "#include <iostream>\nusing namespace std;\nint main()\n{ char c;  int k;\n  cin >> c;\n  k = (A.______);\n  cout << \"Pozitia: \" << k << endl;\n  if (k >= 65 && k <= 90) cout << \"M1\";\n  else if ((B._____)) cout << \"M2\";\n  else if (k >= 48 && k <= 57) cout << \"M3\";\n  else cout << \"Alt simbol\";\n  if (k >= 97 && k <= 122)\n    {\n    cout << endl << char(k - (C.____));\n    cout << endl << char('A' + (D.___));\n    }\n  return 0;\n}",
  "answer": [
   "4"
  ],
  "explanation": "Răspunsul din barem: 4 (se afișează caracterul 'A' + 4 = 'E', poziția 69).<br>Atenție: enunțul nu precizează ce trebuie să afișeze această instrucțiune, așa că orice număr întreg ar fi corect sintactic; baremul oficial acceptă 4.",
  "points": 1
 },
 {
  "id": "bank-072-A",
  "source": "Banca de itemi teză, item 72 A",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Se cunosc: 'A' are poziția 65, 'a' are poziția 97; literele au poziții consecutive. Scrie ce se va afișa pe ecran în urma instrucțiunii de afișare marcate cu <b>A</b>.",
  "code": "char c;  int k;\nc = 'B';\nk = int(c);\ncout << k << endl;                  // A. ______\nc = char(k + 32);\ncout << c << endl;                  // B. ______\ncout << int(c) - int('a') << endl;  // C. ______\nk = 0;\nfor (c = 'a'; c <= 'e'; c++)\n  k = k + int(c) - 96;\ncout << k;                          // D. ______",
  "answer": [
   "66"
  ],
  "explanation": "'B' = 'A' + 1 = 65 + 1 = 66.<br>Răspuns: 66",
  "points": 1
 },
 {
  "id": "bank-072-B",
  "source": "Banca de itemi teză, item 72 B",
  "topic": "info_codificare",
  "type": "short",
  "prompt": "Se cunosc: 'A' are poziția 65, 'a' are poziția 97; literele au poziții consecutive. Scrie ce se va afișa pe ecran în urma instrucțiunii de afișare marcate cu <b>B</b>.",
  "code": "char c;  int k;\nc = 'B';\nk = int(c);\ncout << k << endl;                  // A. ______\nc = char(k + 32);\ncout << c << endl;                  // B. ______\ncout << int(c) - int('a') << endl;  // C. ______\nk = 0;\nfor (c = 'a'; c <= 'e'; c++)\n  k = k + int(c) - 96;\ncout << k;                          // D. ______",
  "answer": [
   "b"
  ],
  "explanation": "66 + 32 = 98 = 'b'.<br>Răspuns: b",
  "points": 1
 },
 {
  "id": "bank-072-C",
  "source": "Banca de itemi teză, item 72 C",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Se cunosc: 'A' are poziția 65, 'a' are poziția 97; literele au poziții consecutive. Scrie ce se va afișa pe ecran în urma instrucțiunii de afișare marcate cu <b>C</b>.",
  "code": "char c;  int k;\nc = 'B';\nk = int(c);\ncout << k << endl;                  // A. ______\nc = char(k + 32);\ncout << c << endl;                  // B. ______\ncout << int(c) - int('a') << endl;  // C. ______\nk = 0;\nfor (c = 'a'; c <= 'e'; c++)\n  k = k + int(c) - 96;\ncout << k;                          // D. ______",
  "answer": [
   "1"
  ],
  "explanation": "98 − 97 = 1.<br>Răspuns: 1",
  "points": 1
 },
 {
  "id": "bank-072-D",
  "source": "Banca de itemi teză, item 72 D",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Se cunosc: 'A' are poziția 65, 'a' are poziția 97; literele au poziții consecutive. Scrie ce se va afișa pe ecran în urma instrucțiunii de afișare marcate cu <b>D</b>.",
  "code": "char c;  int k;\nc = 'B';\nk = int(c);\ncout << k << endl;                  // A. ______\nc = char(k + 32);\ncout << c << endl;                  // B. ______\ncout << int(c) - int('a') << endl;  // C. ______\nk = 0;\nfor (c = 'a'; c <= 'e'; c++)\n  k = k + int(c) - 96;\ncout << k;                          // D. ______",
  "answer": [
   "15"
  ],
  "explanation": "Pentru 'a'..'e' se adună 97−96, 98−96, …, 101−96 = 1+2+3+4+5 = 15.<br>Răspuns: 15",
  "points": 1
 },
 {
  "id": "bank-073-a",
  "source": "Banca de itemi teză, item 73 a",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Un mesaj text conține 8 192 de caractere. Mesajul este scris cu un alfabet de 32 de simboluri și se codifică cu ajutorul cuvintelor binare de lungime constantă minimă, fiecare simbol primind un cuvânt binar distinct. a) Determinați lungimea minimă m a cuvintelor binare (formula, calculele, răspunsul).",
  "answer": [
   "5"
  ],
  "explanation": "Formula: 2<sup>m</sup> ≥ n (m ≥ log<sub>2</sub>n).<br>Calcule: m ≥ log<sub>2</sub>32 = log<sub>2</sub>2<sup>5</sup> = 5.<br>Răspuns: m = 5",
  "points": 3
 },
 {
  "id": "bank-073-b",
  "source": "Banca de itemi teză, item 73 b",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Un mesaj text conține 8 192 de caractere. Mesajul este scris cu un alfabet de 32 de simboluri și se codifică cu ajutorul cuvintelor binare de lungime constantă minimă, fiecare simbol primind un cuvânt binar distinct. b) Determinați cantitatea de informație a mesajului codificat, în biți (formula, calculele, răspunsul).",
  "answer": [
   "40960"
  ],
  "explanation": "Formula: V = N · m (N – numărul de caractere).<br>Calcule: V = 2<sup>13</sup> · 5 = 5 · 2<sup>13</sup>.<br>Răspuns: 5 · 2<sup>13</sup> biți = 40 960 biți",
  "points": 3
 },
 {
  "id": "bank-073-c",
  "source": "Banca de itemi teză, item 73 c",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Un mesaj text conține 8 192 de caractere. Mesajul este scris cu un alfabet de 32 de simboluri și se codifică cu ajutorul cuvintelor binare de lungime constantă minimă, fiecare simbol primind un cuvânt binar distinct. c) Exprimați cantitatea de informație a mesajului în KiloOcteți (KB).",
  "answer": [
   "5"
  ],
  "explanation": "Formula: biți : 2<sup>3</sup> = octeți; octeți : 2<sup>10</sup> = KB.<br>Calcule: 5 · 2<sup>13</sup> : 2<sup>3</sup> = 5 · 2<sup>10</sup> octeți; 5 · 2<sup>10</sup> : 2<sup>10</sup> = 5.<br>Răspuns: 5 KB",
  "points": 2
 },
 {
  "id": "bank-074-A",
  "source": "Banca de itemi teză, item 74 A",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "O imagine color este definită prin numărul mx de microzone pe orizontală, numărul my de microzone pe verticală și numărul n de cuante (niveluri de luminanță). Programul determină cantitatea de informație I dintr-o imagine (în KB) și cantitatea de informație V dintr-un film color cu durata T secunde și frecvența f de cadre pe secundă (în Mbiți). Se cunosc relațiile: I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n (imagine monocromă); I = 3 · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n (imagine color); V = T · f · I (film); log<sub>2</sub>x = ln x / ln 2. Pentru datele de intrare 128 128 32 și 2 25 programul afișează: 30.00 11.72. Scrie ce se pune în locul lui <b>(A)</b>.",
  "code": "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\nint main()\n{ int mx, my, n;\n  double T, f, Ib, V;\n  cin >> mx >> my >> n;\n  cin >> T >> f;\n  Ib = (A) * mx * my * log(n) / log((B));\n  V = (C) * f * Ib;\n  cout << fixed << setprecision(2) << Ib / (D) << ' ' << V / 1048576;\n  return 0;\n}",
  "answer": [
   "3"
  ],
  "explanation": "Verificare: I = 3 · 128 · 128 · 5 = 245 760 biți = 245 760 : 8 192 = 30 KB; V = 2 · 25 · 245 760 = 12 288 000 biți ≈ 11,72 Mbiți. Imaginea este color → factorul 3.<br>Răspuns: 3",
  "points": 1
 },
 {
  "id": "bank-074-B",
  "source": "Banca de itemi teză, item 74 B",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "O imagine color este definită prin numărul mx de microzone pe orizontală, numărul my de microzone pe verticală și numărul n de cuante (niveluri de luminanță). Programul determină cantitatea de informație I dintr-o imagine (în KB) și cantitatea de informație V dintr-un film color cu durata T secunde și frecvența f de cadre pe secundă (în Mbiți). Se cunosc relațiile: I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n (imagine monocromă); I = 3 · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n (imagine color); V = T · f · I (film); log<sub>2</sub>x = ln x / ln 2. Pentru datele de intrare 128 128 32 și 2 25 programul afișează: 30.00 11.72. Scrie ce se pune în locul lui <b>(B)</b>.",
  "code": "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\nint main()\n{ int mx, my, n;\n  double T, f, Ib, V;\n  cin >> mx >> my >> n;\n  cin >> T >> f;\n  Ib = (A) * mx * my * log(n) / log((B));\n  V = (C) * f * Ib;\n  cout << fixed << setprecision(2) << Ib / (D) << ' ' << V / 1048576;\n  return 0;\n}",
  "answer": [
   "2"
  ],
  "explanation": "Verificare: I = 3 · 128 · 128 · 5 = 245 760 biți = 245 760 : 8 192 = 30 KB; V = 2 · 25 · 245 760 = 12 288 000 biți ≈ 11,72 Mbiți. log<sub>2</sub>n = log(n) / log(2).<br>Răspuns: 2",
  "points": 1
 },
 {
  "id": "bank-074-C",
  "source": "Banca de itemi teză, item 74 C",
  "topic": "info_imagine",
  "type": "short",
  "prompt": "O imagine color este definită prin numărul mx de microzone pe orizontală, numărul my de microzone pe verticală și numărul n de cuante (niveluri de luminanță). Programul determină cantitatea de informație I dintr-o imagine (în KB) și cantitatea de informație V dintr-un film color cu durata T secunde și frecvența f de cadre pe secundă (în Mbiți). Se cunosc relațiile: I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n (imagine monocromă); I = 3 · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n (imagine color); V = T · f · I (film); log<sub>2</sub>x = ln x / ln 2. Pentru datele de intrare 128 128 32 și 2 25 programul afișează: 30.00 11.72. Scrie ce se pune în locul lui <b>(C)</b>.",
  "code": "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\nint main()\n{ int mx, my, n;\n  double T, f, Ib, V;\n  cin >> mx >> my >> n;\n  cin >> T >> f;\n  Ib = (A) * mx * my * log(n) / log((B));\n  V = (C) * f * Ib;\n  cout << fixed << setprecision(2) << Ib / (D) << ' ' << V / 1048576;\n  return 0;\n}",
  "answer": [
   "T"
  ],
  "explanation": "Verificare: I = 3 · 128 · 128 · 5 = 245 760 biți = 245 760 : 8 192 = 30 KB; V = 2 · 25 · 245 760 = 12 288 000 biți ≈ 11,72 Mbiți. V = T · f · I.<br>Răspuns: T",
  "points": 1
 },
 {
  "id": "bank-074-D",
  "source": "Banca de itemi teză, item 74 D",
  "topic": "info_imagine",
  "type": "short",
  "prompt": "O imagine color este definită prin numărul mx de microzone pe orizontală, numărul my de microzone pe verticală și numărul n de cuante (niveluri de luminanță). Programul determină cantitatea de informație I dintr-o imagine (în KB) și cantitatea de informație V dintr-un film color cu durata T secunde și frecvența f de cadre pe secundă (în Mbiți). Se cunosc relațiile: I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n (imagine monocromă); I = 3 · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n (imagine color); V = T · f · I (film); log<sub>2</sub>x = ln x / ln 2. Pentru datele de intrare 128 128 32 și 2 25 programul afișează: 30.00 11.72. Scrie ce se pune în locul lui <b>(D)</b>.",
  "code": "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\nint main()\n{ int mx, my, n;\n  double T, f, Ib, V;\n  cin >> mx >> my >> n;\n  cin >> T >> f;\n  Ib = (A) * mx * my * log(n) / log((B));\n  V = (C) * f * Ib;\n  cout << fixed << setprecision(2) << Ib / (D) << ' ' << V / 1048576;\n  return 0;\n}",
  "answer": [
   "8192",
   "8*1024",
   "1024*8",
   "8 * 1024",
   "1024 * 8"
  ],
  "explanation": "Verificare: I = 3 · 128 · 128 · 5 = 245 760 biți = 245 760 : 8 192 = 30 KB; V = 2 · 25 · 245 760 = 12 288 000 biți ≈ 11,72 Mbiți. 1 KB = 1 024 octeți = 1 024 · 8 = 8 192 biți.<br>Răspuns: 8192 (se acceptă și 8*1024)",
  "points": 1
 },
 {
  "id": "bank-075-A",
  "source": "Banca de itemi teză, item 75 A",
  "topic": "info_sunet",
  "type": "short",
  "prompt": "Pentru un termometru se cunosc: smin, smax – limitele intervalului de valori, Δs – pasul de cuantificare, T – durata mesajului și Δt – perioada de eșantionare. Programul determină numărul n de cuante, cantitatea de informație I dintr-un eșantion și cantitatea de informație V dintr-un mesaj continuu. Relații: m = T/Δt + 1; n = |s<sub>max</sub> − s<sub>min</sub>|/Δs + 1; I = log<sub>2</sub>n; V = m · I. Pentru datele de intrare 34 42 0.1 și 10 2 programul afișează: 6.34 38.04. Scrie ce se pune în locul lui <b>(A)</b>.",
  "code": "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\nint main()\n{ double smin, smax, ds, T, dt, Inf, V;\n  int m, n;\n  cin >> smin >> smax >> ds;\n  cin >> T >> dt;\n  n = round(fabs((A) - smin) / ds) + 1;\n  m = round(T / (B)) + 1;\n  Inf = log(n) / log((C));\n  V = (D) * Inf;\n  cout << fixed << setprecision(2) << Inf << ' ' << V;\n  return 0;\n}",
  "answer": [
   "smax"
  ],
  "explanation": "Verificare: n = |42 − 34| / 0,1 + 1 = 81; m = 10 / 2 + 1 = 6; I = log<sub>2</sub>81 ≈ 6,34 biți; V = 6 · 6,34 ≈ 38,04 biți. n = |smax − smin|/Δs + 1.<br>Răspuns: smax",
  "points": 1
 },
 {
  "id": "bank-075-B",
  "source": "Banca de itemi teză, item 75 B",
  "topic": "info_sunet",
  "type": "short",
  "prompt": "Pentru un termometru se cunosc: smin, smax – limitele intervalului de valori, Δs – pasul de cuantificare, T – durata mesajului și Δt – perioada de eșantionare. Programul determină numărul n de cuante, cantitatea de informație I dintr-un eșantion și cantitatea de informație V dintr-un mesaj continuu. Relații: m = T/Δt + 1; n = |s<sub>max</sub> − s<sub>min</sub>|/Δs + 1; I = log<sub>2</sub>n; V = m · I. Pentru datele de intrare 34 42 0.1 și 10 2 programul afișează: 6.34 38.04. Scrie ce se pune în locul lui <b>(B)</b>.",
  "code": "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\nint main()\n{ double smin, smax, ds, T, dt, Inf, V;\n  int m, n;\n  cin >> smin >> smax >> ds;\n  cin >> T >> dt;\n  n = round(fabs((A) - smin) / ds) + 1;\n  m = round(T / (B)) + 1;\n  Inf = log(n) / log((C));\n  V = (D) * Inf;\n  cout << fixed << setprecision(2) << Inf << ' ' << V;\n  return 0;\n}",
  "answer": [
   "dt"
  ],
  "explanation": "Verificare: n = |42 − 34| / 0,1 + 1 = 81; m = 10 / 2 + 1 = 6; I = log<sub>2</sub>81 ≈ 6,34 biți; V = 6 · 6,34 ≈ 38,04 biți. m = T/Δt + 1.<br>Răspuns: dt",
  "points": 1
 },
 {
  "id": "bank-075-C",
  "source": "Banca de itemi teză, item 75 C",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "Pentru un termometru se cunosc: smin, smax – limitele intervalului de valori, Δs – pasul de cuantificare, T – durata mesajului și Δt – perioada de eșantionare. Programul determină numărul n de cuante, cantitatea de informație I dintr-un eșantion și cantitatea de informație V dintr-un mesaj continuu. Relații: m = T/Δt + 1; n = |s<sub>max</sub> − s<sub>min</sub>|/Δs + 1; I = log<sub>2</sub>n; V = m · I. Pentru datele de intrare 34 42 0.1 și 10 2 programul afișează: 6.34 38.04. Scrie ce se pune în locul lui <b>(C)</b>.",
  "code": "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\nint main()\n{ double smin, smax, ds, T, dt, Inf, V;\n  int m, n;\n  cin >> smin >> smax >> ds;\n  cin >> T >> dt;\n  n = round(fabs((A) - smin) / ds) + 1;\n  m = round(T / (B)) + 1;\n  Inf = log(n) / log((C));\n  V = (D) * Inf;\n  cout << fixed << setprecision(2) << Inf << ' ' << V;\n  return 0;\n}",
  "answer": [
   "2"
  ],
  "explanation": "Verificare: n = |42 − 34| / 0,1 + 1 = 81; m = 10 / 2 + 1 = 6; I = log<sub>2</sub>81 ≈ 6,34 biți; V = 6 · 6,34 ≈ 38,04 biți. log<sub>2</sub>n = ln n / ln 2.<br>Răspuns: 2",
  "points": 1
 },
 {
  "id": "bank-075-D",
  "source": "Banca de itemi teză, item 75 D",
  "topic": "info_sunet",
  "type": "short",
  "prompt": "Pentru un termometru se cunosc: smin, smax – limitele intervalului de valori, Δs – pasul de cuantificare, T – durata mesajului și Δt – perioada de eșantionare. Programul determină numărul n de cuante, cantitatea de informație I dintr-un eșantion și cantitatea de informație V dintr-un mesaj continuu. Relații: m = T/Δt + 1; n = |s<sub>max</sub> − s<sub>min</sub>|/Δs + 1; I = log<sub>2</sub>n; V = m · I. Pentru datele de intrare 34 42 0.1 și 10 2 programul afișează: 6.34 38.04. Scrie ce se pune în locul lui <b>(D)</b>.",
  "code": "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\nint main()\n{ double smin, smax, ds, T, dt, Inf, V;\n  int m, n;\n  cin >> smin >> smax >> ds;\n  cin >> T >> dt;\n  n = round(fabs((A) - smin) / ds) + 1;\n  m = round(T / (B)) + 1;\n  Inf = log(n) / log((C));\n  V = (D) * Inf;\n  cout << fixed << setprecision(2) << Inf << ' ' << V;\n  return 0;\n}",
  "answer": [
   "m"
  ],
  "explanation": "Verificare: n = |42 − 34| / 0,1 + 1 = 81; m = 10 / 2 + 1 = 6; I = log<sub>2</sub>81 ≈ 6,34 biți; V = 6 · 6,34 ≈ 38,04 biți. V = m · I.<br>Răspuns: m",
  "points": 1
 },
 {
  "id": "bank-076-A",
  "source": "Banca de itemi teză, item 76 A",
  "topic": "info_transmitere",
  "type": "short",
  "prompt": "Se citește un cuvânt binar format din n cifre (n ≤ 30), introduse fără spații. Programul afișează semnalul „prezență și absență de impuls” (cifra 1 – impuls, notat I; cifra 0 – absență de impuls, notată _), numărul de impulsuri și numărul de absențe, apoi semnalul „impuls pozitiv și negativ” (cifra 1 – impuls pozitiv, notat +; cifra 0 – impuls negativ, notat -). Pentru n = 9 și cuvântul 100110101 se afișează: I__II_I_I, apoi Impulsuri: 5  Absente: 4, apoi +--++-+-+. Scrie ce se pune în locul lui <b>(A)</b>.",
  "code": "#include <iostream>\nusing namespace std;\nint main()\n{ char a[31];\n  int n, i, k = 0;\n  cin >> n;\n  for (i = 1; i <= n; i++) cin >> a[i];\n  for (i = 1; i <= n; i++)\n    if (a[i] == (A))\n    {\n      cout << 'I';\n      k = (B);\n    }\n    else cout << '_';\n  cout << endl;\n  cout << \"Impulsuri: \" << k;\n  cout << \"  Absente: \" << (C) << endl;\n  for (i = 1; i <= n; i++)\n    if (a[i] == '1') cout << '+'; else cout << (D);\n  return 0;\n}",
  "answer": [
   "'1'"
  ],
  "explanation": "a[i] este un caracter, deci se compară cu caracterul '1' (cu apostrofuri).<br>Răspuns: '1'",
  "points": 1
 },
 {
  "id": "bank-076-B",
  "source": "Banca de itemi teză, item 76 B",
  "topic": "info_transmitere",
  "type": "short",
  "prompt": "Se citește un cuvânt binar format din n cifre (n ≤ 30), introduse fără spații. Programul afișează semnalul „prezență și absență de impuls” (cifra 1 – impuls, notat I; cifra 0 – absență de impuls, notată _), numărul de impulsuri și numărul de absențe, apoi semnalul „impuls pozitiv și negativ” (cifra 1 – impuls pozitiv, notat +; cifra 0 – impuls negativ, notat -). Pentru n = 9 și cuvântul 100110101 se afișează: I__II_I_I, apoi Impulsuri: 5  Absente: 4, apoi +--++-+-+. Scrie ce se pune în locul lui <b>(B)</b>.",
  "code": "#include <iostream>\nusing namespace std;\nint main()\n{ char a[31];\n  int n, i, k = 0;\n  cin >> n;\n  for (i = 1; i <= n; i++) cin >> a[i];\n  for (i = 1; i <= n; i++)\n    if (a[i] == (A))\n    {\n      cout << 'I';\n      k = (B);\n    }\n    else cout << '_';\n  cout << endl;\n  cout << \"Impulsuri: \" << k;\n  cout << \"  Absente: \" << (C) << endl;\n  for (i = 1; i <= n; i++)\n    if (a[i] == '1') cout << '+'; else cout << (D);\n  return 0;\n}",
  "answer": [
   "k + 1",
   "k+1",
   "1 + k",
   "1+k"
  ],
  "explanation": "La fiecare impuls contorul k crește cu 1.<br>Răspuns: k + 1",
  "points": 1
 },
 {
  "id": "bank-076-C",
  "source": "Banca de itemi teză, item 76 C",
  "topic": "info_transmitere",
  "type": "short",
  "prompt": "Se citește un cuvânt binar format din n cifre (n ≤ 30), introduse fără spații. Programul afișează semnalul „prezență și absență de impuls” (cifra 1 – impuls, notat I; cifra 0 – absență de impuls, notată _), numărul de impulsuri și numărul de absențe, apoi semnalul „impuls pozitiv și negativ” (cifra 1 – impuls pozitiv, notat +; cifra 0 – impuls negativ, notat -). Pentru n = 9 și cuvântul 100110101 se afișează: I__II_I_I, apoi Impulsuri: 5  Absente: 4, apoi +--++-+-+. Scrie ce se pune în locul lui <b>(C)</b>.",
  "code": "#include <iostream>\nusing namespace std;\nint main()\n{ char a[31];\n  int n, i, k = 0;\n  cin >> n;\n  for (i = 1; i <= n; i++) cin >> a[i];\n  for (i = 1; i <= n; i++)\n    if (a[i] == (A))\n    {\n      cout << 'I';\n      k = (B);\n    }\n    else cout << '_';\n  cout << endl;\n  cout << \"Impulsuri: \" << k;\n  cout << \"  Absente: \" << (C) << endl;\n  for (i = 1; i <= n; i++)\n    if (a[i] == '1') cout << '+'; else cout << (D);\n  return 0;\n}",
  "answer": [
   "n - k",
   "n-k"
  ],
  "explanation": "Absențele sunt cifrele care nu sunt 1: n − k (pentru exemplu 9 − 5 = 4).<br>Răspuns: n - k",
  "points": 1
 },
 {
  "id": "bank-076-D",
  "source": "Banca de itemi teză, item 76 D",
  "topic": "info_transmitere",
  "type": "short",
  "prompt": "Se citește un cuvânt binar format din n cifre (n ≤ 30), introduse fără spații. Programul afișează semnalul „prezență și absență de impuls” (cifra 1 – impuls, notat I; cifra 0 – absență de impuls, notată _), numărul de impulsuri și numărul de absențe, apoi semnalul „impuls pozitiv și negativ” (cifra 1 – impuls pozitiv, notat +; cifra 0 – impuls negativ, notat -). Pentru n = 9 și cuvântul 100110101 se afișează: I__II_I_I, apoi Impulsuri: 5  Absente: 4, apoi +--++-+-+. Scrie ce se pune în locul lui <b>(D)</b>.",
  "code": "#include <iostream>\nusing namespace std;\nint main()\n{ char a[31];\n  int n, i, k = 0;\n  cin >> n;\n  for (i = 1; i <= n; i++) cin >> a[i];\n  for (i = 1; i <= n; i++)\n    if (a[i] == (A))\n    {\n      cout << 'I';\n      k = (B);\n    }\n    else cout << '_';\n  cout << endl;\n  cout << \"Impulsuri: \" << k;\n  cout << \"  Absente: \" << (C) << endl;\n  for (i = 1; i <= n; i++)\n    if (a[i] == '1') cout << '+'; else cout << (D);\n  return 0;\n}",
  "answer": [
   "'-'"
  ],
  "explanation": "Cifra 0 înseamnă impuls negativ, notat cu caracterul '-'.<br>Răspuns: '-'",
  "points": 1
 },
 {
  "id": "bank-077",
  "source": "Banca de itemi teză, item 77",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Notele (numere întregi de la 1 la 10) obținute de n elevi (n ≤ 100) la o lucrare se memorează într-un tablou unidimensional. Elaborează un program care citește de la tastatură valoarea n și notele elevilor și afișează pe ecran:<br>a) media aritmetică a notelor;<br>b) numărul de note mai mici decât 5;<br>c) cea mai mare notă.",
  "answer": [
   "#include <iostream>\nusing namespace std;\nint main()\n{\n    int a[100], n, i, k = 0, mx;\n    double s = 0;\n    cout << \"n=\";\n    cin >> n;\n    for (i = 0; i < n; i++) cin >> a[i];\n    mx = a[0];\n    for (i = 0; i < n; i++)\n    {\n        s = s + a[i];\n        if (a[i] < 5) k++;\n        if (a[i] > mx) mx = a[i];\n    }\n    cout << \"Media = \" << s / n << endl;\n    cout << \"Note mai mici decat 5: \" << k << endl;\n    cout << \"Nota maxima: \" << mx << endl;\n    return 0;\n}"
  ],
  "explanation": "Barem (6p): declararea corectă a tabloului și a variabilelor – 1p; citirea corectă a datelor – 1p; calcularea mediei aritmetice – 1p; numărul de note &lt; 5 – 1p; cea mai mare notă – 1p; afișarea rezultatelor și structura corectă a programului – 1p.<br>Atenție: suma s se declară double (sau se împarte la n ca număr real), altfel media ar fi rotunjită în jos.",
  "points": 6
 },
 {
  "id": "bank-078",
  "source": "Banca de itemi teză, item 78",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Numărul de unități de produs vândute de 3 filiale ale unei companii, timp de 5 zile, se memorează într-un tablou bidimensional cu 3 linii (filialele) și 5 coloane (zilele). Elaborează un program care citește de la tastatură componentele tabloului (numere întregi) și afișează pe ecran:<br>a) suma componentelor fiecărei linii (vânzările totale ale fiecărei filiale);<br>b) numărul de componente mai mici decât 10;<br>c) cea mai mare valoare din tablou.",
  "answer": [
   "#include <iostream>\nusing namespace std;\nint main()\n{\n    int A[3][5], i, j, s, k = 0, mx;\n    for (i = 0; i < 3; i++)\n        for (j = 0; j < 5; j++) cin >> A[i][j];\n    mx = A[0][0];\n    for (i = 0; i < 3; i++)\n    {\n        s = 0;\n        for (j = 0; j < 5; j++)\n        {\n            s = s + A[i][j];\n            if (A[i][j] < 10) k++;\n            if (A[i][j] > mx) mx = A[i][j];\n        }\n        cout << \"Filiala \" << i + 1 << \": \" << s << endl;\n    }\n    cout << \"Componente < 10: \" << k << endl;\n    cout << \"Maximul: \" << mx << endl;\n    return 0;\n}"
  ],
  "explanation": "Barem (6p): declararea tabloului și a variabilelor – 1p; citirea datelor – 1p; suma fiecărei linii – 1p; numărul de componente &lt; 10 – 1p; cea mai mare valoare – 1p; afișarea și structura programului – 1p.<br>Atenție: s se reinițializează cu 0 la începutul fiecărei linii.",
  "points": 6
 },
 {
  "id": "bank-079",
  "source": "Banca de itemi teză, item 79",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Concursul școlar „Cupa Informaticii” este organizat pentru n echipe, numerotate de la 1 la n. Fiecare echipă a susținut câte m probe, iar pentru fiecare probă juriul a acordat un punctaj întreg de la 0 la 100. Punctajele au fost stocate în fișierul text puncte.in.<br><b>Sarcină:</b> Scrieți un program care citește datele din puncte.in, calculează punctajul total al fiecărei echipe (suma celor m punctaje) și determină cel mai mare punctaj total și indicele echipei care l-a obținut. Rezultatele se scriu în fișierul puncte.out.<br><b>Intrare:</b> pe prima linie n și m (1≤n≤10, 1≤m≤5); următoarele n linii conțin câte m numere întregi; numărul de pe poziția j din linia i+1 este punctajul echipei i la proba j.<br><b>Ieșire:</b> două linii: cel mai mare punctaj total; indicele echipei care l-a obținut.<br><b>Notă:</b> nu există două echipe cu același punctaj total.<br><b>Exemplu:</b> puncte.in: 3 4 / 15 20 18 12 / 10 25 30 20 / 22 14 16 19 → puncte.out: 85 / 2<br>Se apreciază: declararea tabloului bidimensional și a variabilelor; operarea cu fișierele text; citirea și scrierea datelor; organizarea algoritmului.",
  "answer": [
   "#include <fstream>\nusing namespace std;\nint main()\n{\n    ifstream f(\"puncte.in\");\n    ofstream g(\"puncte.out\");\n    int A[11][6], n, m, i, j, s, smax = -1, imax = 0;\n    f >> n >> m;\n    for (i = 1; i <= n; i++)\n        for (j = 1; j <= m; j++) f >> A[i][j];\n    for (i = 1; i <= n; i++)\n    {\n        s = 0;\n        for (j = 1; j <= m; j++) s = s + A[i][j];\n        if (s > smax)\n        {\n            smax = s;\n            imax = i;\n        }\n    }\n    g << smax << endl << imax << endl;\n    f.close();\n    g.close();\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea tabloului și a variabilelor – 1p; deschiderea și închiderea fișierelor – 1p; citirea datelor din fișier – 2p; punctajul total al fiecărei echipe – 2p; punctajul maxim și indicele echipei – 2p; scrierea rezultatelor în fișier – 1p; corectitudinea algoritmului și structura programului – 1p.<br>Verificare pe exemplu: totaluri 65, 85, 71 → 85, echipa 2.",
  "points": 10
 },
 {
  "id": "bank-080",
  "source": "Banca de itemi teză, item 80",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Stația meteorologică din orașul Cahul măsoară zilnic, la ora 12:00, temperatura aerului. Pentru n zile consecutive, numerotate de la 1 la n, valorile (în grade Celsius) au fost stocate în fișierul text temp.in.<br><b>Sarcină:</b> Scrieți un program care citește datele din temp.in și determină: cea mai mare temperatură; numărul de zile în care temperatura a fost strict mai mare decât o valoare dată p; numărul de ordine al zilei cu cea mai mică temperatură. Rezultatele se scriu în fișierul temp.out.<br><b>Intrare:</b> pe prima linie n și p (1≤n≤31, −30≤p≤45); pe a doua linie n numere întregi între −30 și 45 – temperaturile din zilele 1, 2, …, n.<br><b>Ieșire:</b> trei linii: cea mai mare temperatură; numărul de zile cu temperatura &gt; p; numărul de ordine al zilei cu cea mai mică temperatură.<br><b>Notă:</b> cea mai mică temperatură a fost înregistrată într-o singură zi.<br><b>Exemplu:</b> temp.in: 7 18 / 15 22 19 25 12 18 20 → temp.out: 25 / 4 / 5",
  "answer": [
   "#include <fstream>\nusing namespace std;\nint main()\n{\n    ifstream f(\"temp.in\");\n    ofstream g(\"temp.out\");\n    int T[32], n, p, i, k = 0, mx, imin;\n    f >> n >> p;\n    for (i = 1; i <= n; i++) f >> T[i];\n    mx = T[1];\n    imin = 1;\n    for (i = 1; i <= n; i++)\n    {\n        if (T[i] > mx) mx = T[i];\n        if (T[i] < T[imin]) imin = i;\n        if (T[i] > p) k++;\n    }\n    g << mx << endl << k << endl << imin << endl;\n    f.close();\n    g.close();\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea tabloului și a variabilelor – 1p; deschiderea și închiderea fișierelor – 1p; citirea datelor – 2p; temperatura maximă și ziua cu temperatura minimă – 2p; numărarea zilelor cu temperatura &gt; p – 2p; scrierea rezultatelor – 1p; corectitudinea algoritmului și structura – 1p.<br>Verificare pe exemplu: maxim 25; peste 18: 22, 19, 25, 20 → 4; minimul 12 este în ziua 5.",
  "points": 10
 },
 {
  "id": "bank-081",
  "source": "Banca de itemi teză, item 81",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Pe panoul electronic al unui liceu apare zilnic câte un mesaj: o propoziție formată din cuvinte scrise cu litere mici, separate prin câte un spațiu. Mesajul a fost stocat în fișierul text mesaj.in.<br><b>Sarcină:</b> Scrieți un program care citește mesajul din mesaj.in și determină: numărul de cuvinte; numărul de apariții ale literei a; șirul obținut prin înlocuirea fiecărui spațiu cu caracterul _. Rezultatele se scriu în fișierul mesaj.out.<br><b>Intrare:</b> o singură linie, cel mult 200 de caractere (litere mici și spații).<br><b>Ieșire:</b> trei linii: numărul de cuvinte; numărul de apariții ale literei a; șirul după înlocuirea spațiilor.<br><b>Notă:</b> mesajul nu începe și nu se termină cu spațiu și nu conține spații consecutive.<br><b>Exemplu:</b> mesaj.in: ana are mere dulci → mesaj.out: 4 / 3 / ana_are_mere_dulci",
  "answer": [
   "#include <fstream>\n#include <string>\nusing namespace std;\nint main()\n{\n    ifstream f(\"mesaj.in\");\n    ofstream g(\"mesaj.out\");\n    string S;\n    int i, cuv = 1, na = 0;\n    getline(f, S);\n    for (i = 0; i < S.length(); i++)\n        if (S[i] == ' ')\n        {\n            cuv++;\n            S[i] = '_';\n        }\n        else if (S[i] == 'a') na++;\n    g << cuv << endl << na << endl << S << endl;\n    f.close();\n    g.close();\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea variabilelor – 1p; deschiderea și închiderea fișierelor – 1p; citirea datelor (getline, mesajul conține spații) – 2p; numărul de cuvinte și numărul de litere a – 2p; înlocuirea spațiilor cu _ – 2p; scrierea rezultatelor – 1p; corectitudinea algoritmului și structura – 1p.<br>Idee: fără spații la capete și fără spații duble, numărul de cuvinte = numărul de spații + 1.",
  "points": 10
 },
 {
  "id": "bank-082",
  "source": "Banca de itemi teză, item 82",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "La concursul „Meșterul Manole” s-au înscris n participanți, numerotați de la 1 la n. Numele fiecărui participant (cel mult 30 de litere mici, fără spații) a fost înregistrat în fișierul text nume.in.<br><b>Sarcină:</b> Scrieți un program care citește numele din nume.in, le memorează într-un tablou unidimensional și determină: lungimea celui mai lung nume; numărul de ordine al participantului cu cel mai lung nume; numărul de nume care încep și se termină cu aceeași literă. Rezultatele se scriu în fișierul nume.out.<br><b>Intrare:</b> pe prima linie n (1≤n≤20); următoarele n linii conțin câte un nume (linia i+1 – participantul i).<br><b>Ieșire:</b> trei linii, câte un număr întreg: lungimea maximă; numărul de ordine al participantului cu cel mai lung nume; numărul de nume care încep și se termină cu aceeași literă.<br><b>Notă:</b> există un singur nume de lungime maximă.<br><b>Exemplu:</b> nume.in: 4 / ana / victor / elena / radar → nume.out: 6 / 2 / 2",
  "answer": [
   "#include <fstream>\n#include <string>\nusing namespace std;\nint main()\n{\n    ifstream f(\"nume.in\");\n    ofstream g(\"nume.out\");\n    string N[21];\n    int n, i, L, lmax = 0, imax = 0, k = 0;\n    f >> n;\n    for (i = 1; i <= n; i++) f >> N[i];\n    for (i = 1; i <= n; i++)\n    {\n        L = N[i].length();\n        if (L > lmax)\n        {\n            lmax = L;\n            imax = i;\n        }\n        if (N[i][0] == N[i][L - 1]) k++;\n    }\n    g << lmax << endl << imax << endl << k << endl;\n    f.close();\n    g.close();\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea variabilelor (tablou de șiruri) – 1p; deschiderea și închiderea fișierelor – 1p; citirea datelor – 2p; lungimea maximă și numărul de ordine – 2p; numărarea numelor care încep și se termină cu aceeași literă – 2p; scrierea rezultatelor – 1p; corectitudinea algoritmului și structura – 1p.<br>Verificare pe exemplu: victor are 6 litere (participantul 2); ana și radar încep și se termină cu aceeași literă → 2.",
  "points": 10
 },
 {
  "id": "bank-083",
  "source": "Banca de itemi teză, item 83",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Librăria „Pagina” are în stoc n cărți. Pentru fiecare carte se cunosc: titlul (cel mult 40 de caractere, poate conține spații), anul apariției și prețul (număr întreg, în lei). Datele au fost stocate în fișierul text carti.in.<br><b>Sarcină:</b> Scrieți un program care memorează datele într-un tablou unidimensional ale cărui componente sunt articole și determină: titlul cărții cu cel mai mare preț; numărul de cărți apărute după anul 2010; lista cărților în ordinea crescătoare a anului apariției. Rezultatele se scriu în fișierul carti.out.<br><b>Intrare:</b> pe prima linie n (1≤n≤30); următoarele 2·n linii: pentru cartea i, linia 2·i conține titlul, iar linia 2·i+1 conține anul și prețul.<br><b>Ieșire:</b> n+2 linii: titlul cărții cu cel mai mare preț; numărul de cărți apărute după 2010; apoi n linii – titlul și anul fiecărei cărți (separate printr-un spațiu), în ordinea crescătoare a anului.<br><b>Notă:</b> nu există două cărți cu același preț și nici două cărți apărute în același an.<br><b>Exemplu:</b> carti.in: 3 / Poarta soarelui / 1998 45 / Drum spre izvor / 2012 60 / Cantecul toamnei / 2005 38 → carti.out: Drum spre izvor / 1 / Poarta soarelui 1998 / Cantecul toamnei 2005 / Drum spre izvor 2012",
  "answer": [
   "#include <fstream>\n#include <string>\nusing namespace std;\nstruct Carte\n{\n    string titlu;\n    int an, pret;\n};\nint main()\n{\n    ifstream f(\"carti.in\");\n    ofstream g(\"carti.out\");\n    Carte C[31], X;\n    int n, i, j, k = 0, imax = 1;\n    f >> n;\n    for (i = 1; i <= n; i++)\n    {\n        f >> ws;                  // sare peste sfarsitul de linie ramas\n        getline(f, C[i].titlu);   // titlul poate contine spatii\n        f >> C[i].an >> C[i].pret;\n    }\n    for (i = 1; i <= n; i++)\n    {\n        if (C[i].pret > C[imax].pret) imax = i;\n        if (C[i].an > 2010) k++;\n    }\n    g << C[imax].titlu << endl << k << endl;\n    for (i = 1; i < n; i++)\n        for (j = i + 1; j <= n; j++)\n            if (C[i].an > C[j].an)\n            {\n                X = C[i];\n                C[i] = C[j];\n                C[j] = X;\n            }\n    for (i = 1; i <= n; i++)\n        g << C[i].titlu << ' ' << C[i].an << endl;\n    f.close();\n    g.close();\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): definirea tipului articol (struct), declararea tabloului de articole și a variabilelor – 1p; deschiderea și închiderea fișierelor – 1p; citirea datelor – 2p; cartea cu prețul maxim și numărul de cărți apărute după 2010 – 2p; ordonarea după an (interschimbarea articolelor întregi) – 2p; scrierea rezultatelor – 1p; corectitudinea algoritmului și structura – 1p.<br>Atenție: după f &gt;&gt; n (sau f &gt;&gt; pret) rămâne în flux sfârșitul de linie; f &gt;&gt; ws îl sare, altfel getline ar citi un titlu gol.",
  "points": 10
 },
 {
  "id": "bank-085",
  "source": "Banca de itemi teză, item 85",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "La concursul școlar „Ziua științei” participă n clase (1≤n≤10). Probele sunt numerotate de la 1 la 12, iar fiecare clasă a participat la câteva dintre ele. Datele au fost stocate în fișierul text clase.in.<br><b>Sarcină:</b> Scrieți un program care citește datele din clase.in și determină: probele la care au participat toate clasele; numărul de probe la care a participat cel puțin o clasă; numărul de probe la care nu a participat nicio clasă. Rezultatele se scriu în fișierul clase.out.<br>În C++ mulțimile se reprezintă prin vectori caracteristici cu universul U={1, 2, …, 12}: componenta j este 1 dacă proba j aparține mulțimii și 0 în caz contrar.<br><b>Intrare:</b> pe prima linie n; următoarele n linii: fiecare începe cu k – numărul de probe ale clasei, urmat de k numere distincte între 1 și 12.<br><b>Ieșire:</b> trei linii: probele la care au participat toate clasele, în ordine crescătoare, separate prin spațiu; numărul de probe cu cel puțin o clasă; numărul de probe fără nicio clasă.<br><b>Notă:</b> există cel puțin o probă la care au participat toate clasele.<br><b>Exemplu:</b> clase.in: 3 / 4 1 2 3 5 / 3 2 3 7 / 5 2 3 7 9 11 → clase.out: 2 3 / 7 / 5",
  "answer": [
   "#include <fstream>\nusing namespace std;\nint main()\n{\n    ifstream f(\"clase.in\");\n    ofstream g(\"clase.out\");\n    int Toate[13], Oricare[13], Cls[13];\n    int n, i, j, k, x, cnt = 0;\n    f >> n;\n    for (j = 1; j <= 12; j++)\n    {\n        Toate[j] = 1;      // intersectia porneste de la universul U\n        Oricare[j] = 0;    // reuniunea porneste de la multimea vida\n    }\n    for (i = 1; i <= n; i++)\n    {\n        for (j = 1; j <= 12; j++) Cls[j] = 0;\n        f >> k;\n        for (j = 1; j <= k; j++)\n        {\n            f >> x;\n            Cls[x] = 1;\n        }\n        for (j = 1; j <= 12; j++)\n        {\n            Toate[j] = Toate[j] && Cls[j];\n            Oricare[j] = Oricare[j] || Cls[j];\n        }\n    }\n    for (j = 1; j <= 12; j++)\n        if (Toate[j] == 1) g << j << ' ';\n    g << endl;\n    for (j = 1; j <= 12; j++)\n        if (Oricare[j] == 1) cnt++;\n    g << cnt << endl << 12 - cnt << endl;\n    f.close();\n    g.close();\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): descrierea tipurilor de date și declararea variabilelor – 1p; deschiderea și închiderea fișierelor – 1p; citirea datelor – 2p; probele la care au participat toate clasele (intersecția) – 2p; numărul de probe din reuniune și al celor fără nicio clasă – 2p; scrierea rezultatelor – 1p; corectitudinea algoritmului și structura – 1p.<br>Verificare pe exemplu: intersecția = {2, 3}; reuniunea = {1, 2, 3, 5, 7, 9, 11} → 7; 12 − 7 = 5.",
  "points": 10
 },
 {
  "id": "bank-086",
  "source": "Banca de itemi teză, item 86",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Fișierul text cuvinte.in conține două cuvinte, scrise cu litere mici ale alfabetului latin, fiecare pe câte o linie (cel mult 50 de litere fiecare).<br><b>Sarcină:</b> Scrieți un program care citește cele două cuvinte și determină: literele care apar în ambele cuvinte; numărul de litere distincte care apar în cel puțin unul dintre cuvinte; literele care apar în primul cuvânt și nu apar în al doilea. Rezultatele se scriu în fișierul cuvinte.out.<br>În C++ mulțimile de litere se reprezintă prin vectori caracteristici cu 26 de componente: indicele 0 – litera „a”, indicele 1 – „b” ș.a.m.d.; componenta este 1 dacă litera apare în cuvânt, 0 în caz contrar.<br><b>Ieșire:</b> trei linii: literele comune, în ordine alfabetică, fără spații; numărul de litere distincte din cel puțin un cuvânt; literele din primul cuvânt care nu apar în al doilea, în ordine alfabetică, fără spații.<br><b>Exemplu:</b> cuvinte.in: ciocarlie / razboinic → cuvinte.out: acior / 10 / el",
  "answer": [
   "#include <fstream>\n#include <string>\nusing namespace std;\nint main()\n{\n    ifstream f(\"cuvinte.in\");\n    ofstream g(\"cuvinte.out\");\n    string S1, S2;\n    int V1[26] = {0}, V2[26] = {0};   // vectori caracteristici\n    int i, j, cnt = 0;\n    char ch;\n    f >> S1 >> S2;\n    for (i = 0; i < S1.length(); i++) V1[S1[i] - 'a'] = 1;\n    for (i = 0; i < S2.length(); i++) V2[S2[i] - 'a'] = 1;\n    for (j = 0; j < 26; j++)\n        if (V1[j] && V2[j])\n        {\n            ch = 'a' + j;\n            g << ch;\n        }\n    g << endl;\n    for (j = 0; j < 26; j++)\n        if (V1[j] || V2[j]) cnt++;\n    g << cnt << endl;\n    for (j = 0; j < 26; j++)\n        if (V1[j] && !V2[j])\n        {\n            ch = 'a' + j;\n            g << ch;\n        }\n    g << endl;\n    f.close();\n    g.close();\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): descrierea tipurilor de date și declararea variabilelor – 1p; deschiderea și închiderea fișierelor – 1p; citirea datelor – 2p; construirea mulțimilor de litere și determinarea literelor comune – 2p; numărul de litere distincte și literele din primul cuvânt care nu apar în al doilea – 2p; scrierea rezultatelor – 1p; corectitudinea algoritmului și structura – 1p.<br>Verificare pe exemplu: {c,i,o,a,r,l,e} ∩ {r,a,z,b,o,i,n,c} = {a,c,i,o,r}; reuniunea are 10 litere; diferența = {e,l}.",
  "points": 10
 },
 {
  "id": "bank-087",
  "source": "Banca de itemi teză, item 87",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Redacția unui ziar școlar păstrează în fișierul text articol.in textul unui articol, scris pe mai multe linii (cel mult 50), fiecare linie având cel mult 80 de caractere (litere mici și spații).<br><b>Sarcină:</b> Scrieți un program care citește textul din articol.in, linie cu linie, și determină: numărul de linii; numărul total de caractere ale textului; numărul de ordine al celei mai lungi linii. Programul scrie în articol.out rezultatele, urmate de textul articolului, fiecare linie fiind precedată de numărul ei de ordine și de un spațiu.<br><b>Intrare:</b> fiecare linie, inclusiv ultima, se încheie cu sfârșit de linie.<br><b>Ieșire:</b> primele trei linii – numărul de linii; numărul total de caractere; numărul de ordine al celei mai lungi linii; apoi liniile textului, numerotate.<br><b>Notă:</b> nu există două linii de aceeași lungime maximă.<br><b>Exemplu:</b> articol.in: vine primavara / pomii infloresc / si pasarile canta → articol.out: 3 / 46 / 3 / 1 vine primavara / 2 pomii infloresc / 3 si pasarile canta",
  "answer": [
   "#include <fstream>\n#include <string>\nusing namespace std;\nint main()\n{\n    ifstream f(\"articol.in\");\n    ofstream g(\"articol.out\");\n    string Lin[51], S;\n    int n = 0, i, tot = 0, lmax = 0, imax = 0;\n    while (getline(f, S))\n    {\n        n++;\n        Lin[n] = S;\n        tot = tot + S.length();\n        if (S.length() > lmax)\n        {\n            lmax = S.length();\n            imax = n;\n        }\n    }\n    g << n << endl << tot << endl << imax << endl;\n    for (i = 1; i <= n; i++)\n        g << i << ' ' << Lin[i] << endl;\n    f.close();\n    g.close();\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea variabilelor (fișiere, tablou de șiruri, contoare) – 1p; deschiderea și închiderea fișierelor – 1p; citirea datelor linie cu linie – 2p; numărul de linii, numărul de caractere și linia cea mai lungă – 2p; scrierea liniilor precedate de numărul de ordine – 2p; scrierea rezultatelor – 1p; corectitudinea algoritmului și structura – 1p.<br>Verificare pe exemplu: lungimile liniilor sunt 14, 15, 17 → total 46, cea mai lungă este linia 3.",
  "points": 10
 },
 {
  "id": "bank-088",
  "source": "Banca de itemi teză, item 88",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Pe un panou electronic sunt afișate mesaje care conțin litere mici, cifre și spații, scrise pe mai multe linii (cel mult 20), fiecare linie având cel mult 60 de caractere. Mesajele sunt stocate în fișierul text placa.in. Din motive de securitate, cifrele trebuie ascunse.<br><b>Sarcină:</b> Scrieți un program care prelucrează fișierul placa.in la nivel de caractere și determină numărul de cifre și numărul de spații din text. Programul scrie în placa.out cele două numere, urmate de textul inițial, în care fiecare cifră este înlocuită cu caracterul #.<br><b>Intrare:</b> mai multe linii; fiecare linie, inclusiv ultima, se încheie cu sfârșit de linie.<br><b>Ieșire:</b> prima linie – numărul de cifre; a doua – numărul de spații; apoi liniile textului cu cifrele înlocuite cu #.<br><b>Exemplu:</b> placa.in: bloc 4 / scara 2 / apt 15 / etaj 3 → placa.out: 5 / 4 (în banca oficială apare 6, vezi explicația) / bloc # / scara # / apt ## / etaj #",
  "answer": [
   "#include <fstream>\n#include <string>\nusing namespace std;\nint main()\n{\n    ifstream f(\"placa.in\");\n    ofstream g(\"placa.out\");\n    char c;\n    string text = \"\";          // textul modificat, cu tot cu '\\n'\n    int nc = 0, ns = 0;\n    while (f.get(c))           // citire caracter cu caracter\n    {\n        if (c >= '0' && c <= '9')\n        {\n            nc++;\n            c = '#';\n        }\n        else if (c == ' ') ns++;\n        text = text + c;       // '\\n' se pastreaza, deci si liniile\n    }\n    g << nc << endl << ns << endl;\n    g << text;\n    f.close();\n    g.close();\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea variabilelor – 1p; deschiderea și închiderea fișierelor – 1p; citirea datelor (la nivel de caractere) – 2p; numărarea cifrelor și a spațiilor – 2p; înlocuirea cifrelor cu # și păstrarea structurii pe linii – 2p; scrierea rezultatelor – 1p; corectitudinea algoritmului și structura – 1p. (Soluția din barem parcurge fișierul de două ori; aici textul modificat se păstrează într-un string, ca să fie scris după cele două numere.)<br>Atenție: baremul oficial indică în exemplu 6 spații; textul afișat (4 linii, fiecare cu câte un singur spațiu: „bloc 4”, „scara 2”, „apt 15”, „etaj 3”) conține de fapt 4 spații, deci programul corect scrie 4.",
  "points": 10
 },
 {
  "id": "bank-088-ex",
  "source": "Banca de itemi teză, item 88 (verificare pe exemplu)",
  "topic": "cpp_fisiere",
  "type": "numeric",
  "prompt": "Item 88, exemplul din enunț: fișierul placa.in conține 4 linii: „bloc 4”, „scara 2”, „apt 15”, „etaj 3” (fiecare cu câte un spațiu între cuvânt și număr). Câte spații numără programul corect?",
  "answer": [
   "4"
  ],
  "explanation": "Fiecare linie are un singur spațiu: 1 + 1 + 1 + 1 = 4 (cifre: 4, 2, 1, 5, 3 → 5).<br>Atenție: baremul oficial indică 6 în exemplul de ieșire; pentru textul afișat răspunsul corect este 4.",
  "points": 1
 },
 {
  "id": "bank-089-a",
  "source": "Banca de itemi teză, item 89 a",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Un aparat foto digital produce imagini monocrome cu dimensiunea de 256×128 pixeli și 16 niveluri de luminanță. a) Determinați cantitatea de informație dintr-o imagine, în biți (formula, calculele, răspunsul).",
  "answer": [
   "131072"
  ],
  "explanation": "Formula: I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n (numărul de pixeli · log<sub>2</sub>(numărul de niveluri)).<br>Calcule: I = 256 · 128 · log<sub>2</sub>16 = 2<sup>8</sup> · 2<sup>7</sup> · 2<sup>2</sup> = 2<sup>17</sup>.<br>Răspuns: 2<sup>17</sup> biți = 131 072 biți",
  "points": 3
 },
 {
  "id": "bank-089-b",
  "source": "Banca de itemi teză, item 89 b",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Un aparat foto digital produce imagini monocrome cu dimensiunea de 256×128 pixeli și 16 niveluri de luminanță. b) Exprimați cantitatea de informație dintr-o imagine în KiloOcteți (KB) (formula, calculele, răspunsul).",
  "answer": [
   "16"
  ],
  "explanation": "Formula: biți : 8 = octeți; octeți : 1 024 = KB.<br>Calcule: 2<sup>17</sup> : 2<sup>3</sup> = 2<sup>14</sup> octeți; 2<sup>14</sup> : 2<sup>10</sup> = 2<sup>4</sup>.<br>Răspuns: 16 KB",
  "points": 3
 },
 {
  "id": "bank-089-c",
  "source": "Banca de itemi teză, item 89 c",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Un aparat foto digital produce imagini monocrome cu dimensiunea de 256×128 pixeli și 16 niveluri de luminanță. c) Determinați câte astfel de imagini încap pe o cartelă de memorie cu capacitatea de 1 MB (formula, calculele, răspunsul).",
  "answer": [
   "64"
  ],
  "explanation": "Formula: capacitatea cartelei : dimensiunea unei imagini.<br>Calcule: 1 MB = 1 024 KB = 2<sup>10</sup> KB; 2<sup>10</sup> : 2<sup>4</sup> = 2<sup>6</sup>.<br>Răspuns: 64 de imagini (barem: formula 1p, calculele 2p, răspunsul 1p)",
  "points": 4
 },
 {
  "id": "bank-090",
  "source": "Banca de itemi teză, item 90",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Un centru de date monitorizează n surse de informație (1≤n≤20), numerotate de la 1 la n. Pentru fiecare sursă se cunosc numărul de mesaje posibile și numărul de mesaje emise într-o zi. Datele au fost stocate în fișierul text mesaje.in.<br><b>Sarcină:</b> Scrieți un program care determină cantitatea totală de informație emisă de toate sursele (în biți), indicele sursei care a emis cea mai mare cantitate de informație și numărul de surse al căror mesaj conține cel puțin 4 biți de informație. Se recomandă relația log<sub>2</sub>m = ln(m)/ln(2). Rezultatele se scriu în fișierul mesaje.out.<br><b>Intrare:</b> pe prima linie n; următoarele n linii conțin câte două numere întregi: m – numărul de mesaje posibile și N – numărul de mesaje emise (2≤m≤1000, 1≤N≤1000); linia i+1 descrie sursa i.<br><b>Ieșire:</b> trei linii: cantitatea totală de informație (număr real, cu două zecimale); indicele sursei cu cantitatea maximă; numărul de surse cu cel puțin 4 biți pe mesaj.<br><b>Notă:</b> nu există două surse care au emis aceeași cantitate de informație.<br><b>Exemplu:</b> mesaje.in: 3 / 8 100 / 16 50 / 2 400 → mesaje.out: 900.00 / 3 / 1",
  "answer": [
   "#include <fstream>\n#include <iomanip>\n#include <cmath>\nusing namespace std;\nint main()\n{\n    ifstream f(\"mesaje.in\");\n    ofstream g(\"mesaje.out\");\n    int n, i, m, nr, imax = 0, cnt = 0;\n    double I, V, Vt = 0, Vmax = 0;\n    f >> n;\n    for (i = 1; i <= n; i++)\n    {\n        f >> m >> nr;\n        I = log(m) / log(2);      // informatia dintr-un mesaj\n        V = nr * I;               // informatia emisa de sursa i\n        Vt = Vt + V;\n        if (V > Vmax)\n        {\n            Vmax = V;\n            imax = i;\n        }\n        if (m >= 16) cnt++;       // log2 m >= 4  <=>  m >= 16\n    }\n    g << fixed << setprecision(2) << Vt << endl;\n    g << imax << endl << cnt << endl;\n    f.close();\n    g.close();\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea variabilelor – 1p; deschiderea și închiderea fișierelor – 1p; citirea datelor – 2p; cantitatea de informație a fiecărei surse și totalul – 2p; indicele sursei cu cantitatea maximă și numărul de surse cu cel puțin 4 biți – 2p; scrierea rezultatelor – 1p; corectitudinea algoritmului și structura – 1p.<br>Formule: I = log<sub>2</sub>m; V = N · I.",
  "points": 10
 },
 {
  "id": "bank-090-ex",
  "source": "Banca de itemi teză, item 90 (verificare pe exemplu)",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Item 90, exemplul din enunț: surse (m, N) = (8, 100), (16, 50), (2, 400). Calculați cantitatea totală de informație emisă de toate sursele, în biți.",
  "answer": [
   "900"
  ],
  "explanation": "Formula: I = log<sub>2</sub>m; V = N · I.<br>Calcule: 100 · log<sub>2</sub>8 = 100 · 3 = 300; 50 · log<sub>2</sub>16 = 50 · 4 = 200; 400 · log<sub>2</sub>2 = 400 · 1 = 400; total 300 + 200 + 400 = 900.<br>Răspuns: 900 biți (maximul îl are sursa 3; doar sursa 2 are cel puțin 4 biți pe mesaj).",
  "points": 1
 },
 {
  "id": "bank-091-a",
  "source": "Banca de itemi teză, item 91 a",
  "topic": "info_cantitate",
  "type": "short",
  "prompt": "Două panouri electronice afișează mesaje, câte unul la un interval de timp, timp de 4 096 de secunde (2<sup>12</sup> secunde). Se cunoaște: 1 octet = 8 biți = 2<sup>3</sup> biți; 1 KB = 1 024 de octeți = 2<sup>10</sup> octeți. Calculele se efectuează folosind puterile lui 2.<br>– panoul 1 poate afișa 4 mesaje posibile și afișează un mesaj la fiecare 2 secunde;<br>– panoul 2 poate afișa 16 mesaje posibile și afișează un mesaj la fiecare secundă.<br>a) Determinați cantitatea de informație dintr-un mesaj al fiecărui panou, în biți (scrieți cele două valori: panoul 1, apoi panoul 2).",
  "answer": [
   "2 și 4",
   "2 si 4",
   "2, 4",
   "2,4",
   "2 4",
   "2; 4",
   "2;4"
  ],
  "explanation": "Formula: I = log<sub>2</sub>m.<br>Calcule: I<sub>1</sub> = log<sub>2</sub>4 = log<sub>2</sub>2<sup>2</sup> = 2; I<sub>2</sub> = log<sub>2</sub>16 = log<sub>2</sub>2<sup>4</sup> = 4.<br>Răspuns: 2 biți și 4 biți",
  "points": 2
 },
 {
  "id": "bank-091-b",
  "source": "Banca de itemi teză, item 91 b",
  "topic": "info_cantitate",
  "type": "short",
  "prompt": "Două panouri electronice afișează mesaje, câte unul la un interval de timp, timp de 4 096 de secunde (2<sup>12</sup> secunde). Se cunoaște: 1 octet = 8 biți = 2<sup>3</sup> biți; 1 KB = 1 024 de octeți = 2<sup>10</sup> octeți. Calculele se efectuează folosind puterile lui 2.<br>– panoul 1 poate afișa 4 mesaje posibile și afișează un mesaj la fiecare 2 secunde;<br>– panoul 2 poate afișa 16 mesaje posibile și afișează un mesaj la fiecare secundă.<br>b) Determinați numărul de mesaje afișate de fiecare panou în timp de 4 096 de secunde (panoul 1, apoi panoul 2).",
  "answer": [
   "2048 și 4096",
   "2048 si 4096",
   "2048, 4096",
   "2048,4096",
   "2048 4096",
   "2048; 4096",
   "2048;4096"
  ],
  "explanation": "Formula: nr = timpul total : intervalul dintre mesaje.<br>Calcule: nr<sub>1</sub> = 2<sup>12</sup> : 2<sup>1</sup> = 2<sup>11</sup>; nr<sub>2</sub> = 2<sup>12</sup> : 2<sup>0</sup> = 2<sup>12</sup>.<br>Răspuns: 2 048 și 4 096 de mesaje",
  "points": 2
 },
 {
  "id": "bank-091-c",
  "source": "Banca de itemi teză, item 91 c",
  "topic": "info_cantitate",
  "type": "short",
  "prompt": "Două panouri electronice afișează mesaje, câte unul la un interval de timp, timp de 4 096 de secunde (2<sup>12</sup> secunde). Se cunoaște: 1 octet = 8 biți = 2<sup>3</sup> biți; 1 KB = 1 024 de octeți = 2<sup>10</sup> octeți. Calculele se efectuează folosind puterile lui 2.<br>– panoul 1 poate afișa 4 mesaje posibile și afișează un mesaj la fiecare 2 secunde;<br>– panoul 2 poate afișa 16 mesaje posibile și afișează un mesaj la fiecare secundă.<br>c) Determinați cantitatea totală de informație afișată de fiecare panou în timp de 4 096 de secunde, în biți (panoul 1, apoi panoul 2).",
  "answer": [
   "4096 și 16384",
   "4096 si 16384",
   "4096, 16384",
   "4096,16384",
   "4096 16384",
   "4096; 16384",
   "4096;16384"
  ],
  "explanation": "Formula: V = nr · I.<br>Calcule: V<sub>1</sub> = 2<sup>11</sup> · 2<sup>1</sup> = 2<sup>12</sup>; V<sub>2</sub> = 2<sup>12</sup> · 2<sup>2</sup> = 2<sup>14</sup>.<br>Răspuns: 4 096 biți și 16 384 biți",
  "points": 2
 },
 {
  "id": "bank-091-d1",
  "source": "Banca de itemi teză, item 91 d (comparația)",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Două panouri electronice afișează mesaje, câte unul la un interval de timp, timp de 4 096 de secunde (2<sup>12</sup> secunde). Se cunoaște: 1 octet = 8 biți = 2<sup>3</sup> biți; 1 KB = 1 024 de octeți = 2<sup>10</sup> octeți. Calculele se efectuează folosind puterile lui 2.<br>– panoul 1 poate afișa 4 mesaje posibile și afișează un mesaj la fiecare 2 secunde;<br>– panoul 2 poate afișa 16 mesaje posibile și afișează un mesaj la fiecare secundă.<br>d) Panoul 2 a afișat mai multă informație. De câte ori mai multă informație a afișat panoul 2 decât panoul 1?",
  "answer": [
   "4"
  ],
  "explanation": "Calcule: V<sub>2</sub> : V<sub>1</sub> = 2<sup>14</sup> : 2<sup>12</sup> = 2<sup>2</sup> = 4.<br>Răspuns: panoul 2, de 4 ori mai multă informație",
  "points": 1
 },
 {
  "id": "bank-091-d2",
  "source": "Banca de itemi teză, item 91 d (conversia în KB)",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Două panouri electronice afișează mesaje, câte unul la un interval de timp, timp de 4 096 de secunde (2<sup>12</sup> secunde). Se cunoaște: 1 octet = 8 biți = 2<sup>3</sup> biți; 1 KB = 1 024 de octeți = 2<sup>10</sup> octeți. Calculele se efectuează folosind puterile lui 2.<br>– panoul 1 poate afișa 4 mesaje posibile și afișează un mesaj la fiecare 2 secunde;<br>– panoul 2 poate afișa 16 mesaje posibile și afișează un mesaj la fiecare secundă.<br>d) Exprimați cantitatea totală de informație a panoului 2 în KiloOcteți (KB).",
  "answer": [
   "2"
  ],
  "explanation": "Formula: biți : 2<sup>3</sup> = octeți; octeți : 2<sup>10</sup> = KB.<br>Calcule: 2<sup>14</sup> : 2<sup>3</sup> = 2<sup>11</sup> octeți; 2<sup>11</sup> : 2<sup>10</sup> = 2.<br>Răspuns: 2 KB",
  "points": 1
 },
 {
  "id": "bank-091-e",
  "source": "Banca de itemi teză, item 91 e",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Două panouri electronice afișează mesaje, câte unul la un interval de timp, timp de 4 096 de secunde (2<sup>12</sup> secunde). Se cunoaște: 1 octet = 8 biți = 2<sup>3</sup> biți; 1 KB = 1 024 de octeți = 2<sup>10</sup> octeți. Calculele se efectuează folosind puterile lui 2.<br>– panoul 1 poate afișa 4 mesaje posibile și afișează un mesaj la fiecare 2 secunde;<br>– panoul 2 poate afișa 16 mesaje posibile și afișează un mesaj la fiecare secundă.<br>e) Scrieți un program în C++ care citește de la tastatură numărul m de mesaje posibile și numărul nr de mesaje afișate și afișează pe ecran, cu trei zecimale, cantitatea de informație dintr-un mesaj și cantitatea totală de informație.",
  "answer": [
   "#include <iostream>\n#include <iomanip>\n#include <cmath>\nusing namespace std;\nint main()\n{\n    int m, nr;\n    double I, V;\n    cin >> m >> nr;\n    I = log(m) / log(2);\n    V = nr * I;\n    cout << fixed << setprecision(3) << I << endl << V << endl;\n    return 0;\n}"
  ],
  "explanation": "Barem (2p): citirea datelor și calcularea lui I și V – 1p; afișarea corectă cu trei zecimale – 1p.<br>Formule: I = log<sub>2</sub>m = ln m / ln 2; V = nr · I. Pentru m = 16 și nr = 4096 se afișează 4.000 și 16384.000.",
  "points": 2
 },
 {
  "id": "bank-092",
  "source": "Banca de itemi teză, item 92",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Un mesaj text, format numai din litere mici ale alfabetului latin, trebuie transmis printr-un canal de comunicație în formă binară. Fiecare literă se codifică printr-un cuvânt binar 5-pozițional, egal cu numărul de ordine al literei în alfabet (a – 0, b – 1, …, z – 25), scris în baza 2. Mesajul a fost stocat în fișierul text text.in.<br><b>Sarcină:</b> Scrieți un program care citește mesajul din text.in, îl codifică și determină cantitatea de informație a mesajului codificat. Rezultatele se scriu în fișierul cod.out. Se recomandă determinarea cifrelor cuvântului binar prin împărțiri la 16, 8, 4, 2 și 1.<br><b>Intrare:</b> o singură linie – un șir de cel mult 50 de litere mici.<br><b>Ieșire:</b> trei linii: numărul de litere; cantitatea de informație a mesajului codificat, în biți; șirul de cifre 0 și 1 obținut prin codificare (fără spații).<br><b>Notă:</b> fiecare literă ocupă 5 biți în mesajul codificat.<br><b>Exemplu:</b> text.in: cod → cod.out: 3 / 15 / 000100111000011",
  "answer": [
   "#include <fstream>\n#include <string>\nusing namespace std;\nint main()\n{\n    ifstream f(\"text.in\");\n    ofstream g(\"cod.out\");\n    string S;\n    int i, j, v, p, L;\n    getline(f, S);\n    L = S.length();\n    g << L << endl << 5 * L << endl;\n    for (i = 0; i < L; i++)\n    {\n        v = S[i] - 'a';            // numarul de ordine al literei\n        p = 16;\n        for (j = 1; j <= 5; j++)   // cifrele binare: impartiri la 16, 8, 4, 2, 1\n        {\n            g << v / p;\n            v = v % p;\n            p = p / 2;\n        }\n    }\n    g << endl;\n    f.close();\n    g.close();\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea variabilelor – 1p; deschiderea și închiderea fișierelor – 1p; citirea datelor – 2p; codificarea fiecărei litere în cuvânt binar 5-pozițional – 2p; numărul de litere și cantitatea de informație (V = 5 · L) – 2p; scrierea rezultatelor – 1p; corectitudinea algoritmului și structura – 1p.",
  "points": 10
 },
 {
  "id": "bank-092-ex",
  "source": "Banca de itemi teză, item 92 (verificare pe exemplu)",
  "topic": "info_codificare",
  "type": "short",
  "prompt": "Item 92: fiecare literă se codifică prin cuvântul binar 5-pozițional egal cu numărul ei de ordine (a – 0, b – 1, …, z – 25). Scrieți codificarea mesajului <b>cod</b> (cifrele una după alta, fără spații).",
  "answer": [
   "000100111000011"
  ],
  "explanation": "c = 2 = 00010; o = 14 = 01110; d = 3 = 00011.<br>Cantitatea de informație: V = N · m = 3 · 5 = 15 biți.<br>Răspuns: 000100111000011",
  "points": 1
 },
 {
  "id": "bank-093",
  "source": "Banca de itemi teză, item 93",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Un mesaj text, format numai din litere mici ale alfabetului latin, a fost codificat astfel: fiecare literă a fost înlocuită cu cuvântul binar 5-pozițional egal cu numărul ei de ordine în alfabet (a – 0, b – 1, …, z – 25). Mesajul codificat a fost stocat în fișierul text cod.in.<br><b>Sarcină:</b> Scrieți un program care citește mesajul codificat din cod.in și îl decodifică. Programul determină numărul de litere ale mesajului, textul decodificat și numărul de apariții ale literei a. Rezultatele se scriu în fișierul decod.out. Valoarea unui cuvânt binar c<sub>1</sub>c<sub>2</sub>c<sub>3</sub>c<sub>4</sub>c<sub>5</sub> este v = 16·c<sub>1</sub> + 8·c<sub>2</sub> + 4·c<sub>3</sub> + 2·c<sub>4</sub> + c<sub>5</sub>.<br><b>Intrare:</b> o singură linie – un șir de cel mult 250 de caractere 0 și 1, a cărui lungime se împarte exact la 5.<br><b>Ieșire:</b> trei linii: numărul de litere; textul decodificat; numărul de apariții ale literei a.<br><b>Exemplu:</b> cod.in: 00010000001001000000 → decod.out: 4 / casa / 2",
  "answer": [
   "#include <fstream>\n#include <string>\nusing namespace std;\nint main()\n{\n    ifstream f(\"cod.in\");\n    ofstream g(\"decod.out\");\n    string S;\n    int i, j, v, L, na = 0;\n    char ch;\n    getline(f, S);\n    L = S.length() / 5;\n    g << L << endl;\n    for (i = 0; i < L; i++)\n    {\n        v = 0;\n        for (j = 0; j < 5; j++)\n            v = v * 2 + (S[5 * i + j] - '0');   // schema lui Horner\n        ch = 'a' + v;\n        g << ch;\n        if (ch == 'a') na++;\n    }\n    g << endl << na << endl;\n    f.close();\n    g.close();\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea variabilelor – 1p; deschiderea și închiderea fișierelor – 1p; citirea datelor – 2p; decodificarea grupelor de 5 cifre în litere – 2p; numărul de litere și numărul de litere a – 2p; scrierea rezultatelor – 1p; corectitudinea algoritmului și structura – 1p.<br>v = v · 2 + cifră este echivalent cu v = 16·c<sub>1</sub> + 8·c<sub>2</sub> + 4·c<sub>3</sub> + 2·c<sub>4</sub> + c<sub>5</sub>.",
  "points": 10
 },
 {
  "id": "bank-093-ex",
  "source": "Banca de itemi teză, item 93 (verificare pe exemplu)",
  "topic": "info_codificare",
  "type": "short",
  "prompt": "Item 93: decodificați șirul <b>00010000001001000000</b> (grupe de câte 5 cifre; a – 0, b – 1, …, z – 25).",
  "answer": [
   "casa"
  ],
  "explanation": "Grupe: 00010 = 2 → c; 00000 = 0 → a; 10010 = 16 + 2 = 18 → s; 00000 = 0 → a.<br>Răspuns: casa (4 litere, 2 apariții ale lui a)",
  "points": 1
 },
 {
  "id": "bank-094",
  "source": "Banca de itemi teză, item 94",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Se citesc de la tastatură un număr întreg n (1 ≤ n ≤ 30) și n caractere, introduse fără spații, pe o singură linie.<br><b>Sarcină:</b> Scrie un program care memorează caracterele într-un tablou unidimensional și determină: câte litere mari {A, …, Z}, câte litere mici {a, …, z} și câte cifre {0, …, 9} se află printre caracterele citite; lista caracterelor în ordinea crescătoare a pozițiilor lor în tabelul ASCII; caracterul de pe cea mai mare poziție. Pentru interschimbare se folosește o variabilă auxiliară de tip char. Se cunosc: 'A' are poziția 65, 'a' – 97, '0' – 48; literele și cifrele au poziții consecutive.<br><b>Ieșire:</b> n linii – caracterul și poziția lui în tabelul ASCII, în ordinea crescătoare a pozițiilor; apoi o linie cu numărul de litere mari, de litere mici și de cifre; apoi o linie cu caracterul de pe cea mai mare poziție și poziția lui.<br><b>Exemplu:</b> intrare: 6 / bA7za3 → ieșire: 3 51 / 7 55 / A 65 / a 97 / b 98 / z 122 / 1 3 2 / z 122",
  "answer": [
   "#include <iostream>\nusing namespace std;\nint main()\n{\n    char a[31], aux;\n    int n, i, j, k, nm = 0, nj = 0, nc = 0;\n    cin >> n;\n    for (i = 1; i <= n; i++) cin >> a[i];\n    for (i = 1; i <= n; i++)\n    {\n        k = int(a[i]);\n        if (k >= 65 && k <= 90) nm++;          // litera mare\n        else if (k >= 97 && k <= 122) nj++;    // litera mica\n        else if (k >= 48 && k <= 57) nc++;     // cifra\n    }\n    for (i = 1; i < n; i++)\n        for (j = i + 1; j <= n; j++)\n            if (int(a[i]) > int(a[j]))\n            {\n                aux = a[i];\n                a[i] = a[j];\n                a[j] = aux;\n            }\n    for (i = 1; i <= n; i++)\n        cout << a[i] << ' ' << int(a[i]) << endl;\n    cout << nm << ' ' << nj << ' ' << nc << endl;\n    cout << a[n] << ' ' << int(a[n]);\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea tabloului și a variabilelor, citirea datelor – 2p; numărul de elemente ale celor trei mulțimi (litere mari, mici, cifre) – 2p; ordonarea după poziția ASCII cu interschimbare prin variabila auxiliară – 3p; afișarea caracterelor cu pozițiile lor – 1p; caracterul de pe cea mai mare poziție – 1p; corectitudinea algoritmului și structura – 1p.<br>După ordonare crescătoare, caracterul de pe cea mai mare poziție este ultimul, a[n].",
  "points": 10
 },
 {
  "id": "bank-095",
  "source": "Banca de itemi teză, item 95",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "O sursă de informație cu mesaje continue ia valori în intervalul [s<sub>min</sub>, s<sub>max</sub>]. Valorile eșantioanelor se rotunjesc la cea mai apropiată cuantă. Cuantele sunt numerotate de la 1 la n, unde s<sub>1</sub> = s<sub>min</sub>, iar pasul de cuantificare este Δs. Relații: n = |s<sub>max</sub> − s<sub>min</sub>|/Δs + 1; I = log<sub>2</sub>n (log<sub>2</sub>x = ln x / ln 2). Numărul cuantei în care se rotunjește eșantionul x este k = round((x − s<sub>min</sub>)/Δs) + 1.<br><b>Sarcină:</b> Scrie un program care memorează valorile eșantioanelor într-un tablou unidimensional și determină: numărul de cuante n și cantitatea de informație I dintr-un eșantion; numărul cuantei fiecărui eșantion; numerele cuantelor în ordine crescătoare. Valorile nu se află exact la jumătatea distanței dintre două cuante.<br><b>Intrare:</b> de la tastatură: smin, smax, Δs (reale); m (1 ≤ m ≤ 50) – numărul de eșantioane; cele m valori.<br><b>Ieșire:</b> trei linii: n și I (cu două zecimale); numerele cuantelor în ordinea citirii; aceleași numere în ordine crescătoare.<br><b>Exemplu:</b> intrare: 0 10 2 / 5 / 3.1 9.7 0.4 5.2 6.9 → ieșire: 6 2.58 / 3 6 1 4 4 / 1 3 4 4 6",
  "answer": [
   "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\nint main()\n{\n    double smin, smax, ds, Inf, x[51];\n    int K[51], m, n, i, j, aux;\n    cin >> smin >> smax >> ds;\n    cin >> m;\n    for (i = 1; i <= m; i++) cin >> x[i];\n    n = round(fabs(smax - smin) / ds) + 1;\n    Inf = log(n) / log(2);\n    cout << n << ' ' << fixed << setprecision(2) << Inf << endl;\n    for (i = 1; i <= m; i++)\n    {\n        K[i] = round((x[i] - smin) / ds) + 1;\n        cout << K[i] << ' ';\n    }\n    cout << endl;\n    for (i = 1; i < m; i++)\n        for (j = i + 1; j <= m; j++)\n            if (K[i] > K[j])\n            {\n                aux = K[i];\n                K[i] = K[j];\n                K[j] = aux;\n            }\n    for (i = 1; i <= m; i++) cout << K[i] << ' ';\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea variabilelor și a tablourilor, citirea datelor – 2p; calcularea lui n și I, afișate cu două zecimale – 2p; numărul cuantei pentru fiecare eșantion – 2p; ordonarea crescătoare cu variabilă auxiliară și afișarea – 3p; corectitudinea algoritmului și structura – 1p.",
  "points": 10
 },
 {
  "id": "bank-095-ex",
  "source": "Banca de itemi teză, item 95 (verificare pe exemplu)",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "Item 95, exemplul din enunț: s<sub>min</sub> = 0, s<sub>max</sub> = 10, Δs = 2. Calculați cantitatea de informație I dintr-un eșantion (cu două zecimale).",
  "answer": [
   "2.58"
  ],
  "explanation": "Formula: n = |s<sub>max</sub> − s<sub>min</sub>|/Δs + 1; I = log<sub>2</sub>n.<br>Calcule: n = 10/2 + 1 = 6; I = log<sub>2</sub>6 ≈ 2,585 → afișat cu două zecimale 2.58.<br>Răspuns: 2,58 biți (cuantele: 3.1 → 3, 9.7 → 6, 0.4 → 1, 5.2 → 4, 6.9 → 4)",
  "points": 1
 },
 {
  "id": "bank-096",
  "source": "Banca de itemi teză, item 96",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "O colecție conține n imagini (n ≤ 30). Pentru fiecare imagine se cunosc: numărul de microzone pe orizontală mx, pe verticală my, numărul de cuante nv (o putere a lui 2) și tipul imaginii c (c = 1 – monocromă, c = 3 – color). Cantitatea de informație (în biți) este I = c · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>nv.<br><b>Sarcină:</b> Scrie un program care memorează datele în tablouri unidimensionale și determină: numărul imaginii cu cea mai mare cantitate de informație și această cantitate; numărul de elemente ale mulțimii imaginilor cu cantitatea de informație cel puțin egală cu un prag P dat.<br><b>Intrare:</b> de la tastatură: n; apoi n linii cu mx, my, nv, c; pe ultima linie pragul P (în biți).<br><b>Ieșire:</b> două linii: numărul imaginii cu cea mai mare cantitate de informație și cantitatea (în biți); numărul de imagini cu I ≥ P.<br><b>Exemplu:</b> intrare: 3 / 100 100 16 1 / 128 128 32 3 / 64 64 256 1 / 40000 → ieșire: 2 245760 / 2",
  "answer": [
   "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main()\n{\n    int mx[31], my[31], nv[31], c[31], Inf[31];\n    int n, i, imax = 1, k = 0, b, P;\n    cin >> n;\n    for (i = 1; i <= n; i++) cin >> mx[i] >> my[i] >> nv[i] >> c[i];\n    cin >> P;\n    for (i = 1; i <= n; i++)\n    {\n        b = int(round(log(nv[i]) / log(2)));   // log2 nv (nv e putere a lui 2)\n        Inf[i] = c[i] * mx[i] * my[i] * b;\n        if (Inf[i] > Inf[imax]) imax = i;\n        if (Inf[i] >= P) k++;\n    }\n    cout << imax << ' ' << Inf[imax] << endl;\n    cout << k;\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea tablourilor și a variabilelor, citirea datelor – 2p; cantitatea de informație pentru fiecare imagine – 3p; imaginea cu cea mai mare cantitate – 2p; numărul de imagini cu I ≥ P – 2p; afișarea și structura programului – 1p.<br>round este necesar ca log(nv)/log(2) (de ex. 4.9999999) să nu fie trunchiat greșit la conversia în int.",
  "points": 10
 },
 {
  "id": "bank-096-ex",
  "source": "Banca de itemi teză, item 96 (verificare pe exemplu)",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Item 96: o imagine color (c = 3) are 128 × 128 microzone și 32 de cuante. Calculați cantitatea de informație din imagine, în biți.",
  "answer": [
   "245760"
  ],
  "explanation": "Formula: I = c · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>nv.<br>Calcule: I = 3 · 128 · 128 · log<sub>2</sub>32 = 3 · 16 384 · 5 = 245 760.<br>Răspuns: 245 760 biți",
  "points": 1
 },
 {
  "id": "bank-097",
  "source": "Banca de itemi teză, item 97",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Un studio de film color are k filme (k ≤ 20). Cadrele tuturor filmelor au același număr de microzone pe orizontală mx și pe verticală my și același număr de cuante nv. Pentru fiecare film se cunosc durata T (în secunde) și frecvența f a cadrelor (cadre pe secundă). Cantitatea de informație dintr-un cadru color este I = 3 · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>nv, iar dintr-un film V = T · f · I (log<sub>2</sub>x = ln x / ln 2).<br><b>Sarcină:</b> Scrie un program care determină cantitatea de informație V a fiecărui film (în Mbiți; 1 Mbit = 1 048 576 biți) și afișează filmele în ordinea descrescătoare a lui V. Pentru interschimbare se folosesc variabile auxiliare.<br><b>Intrare:</b> de la tastatură: mx, my, nv; k; apoi k linii cu T și f (reale).<br><b>Ieșire:</b> k linii – numărul filmului (în ordinea citirii) și V în Mbiți (cu două zecimale), în ordinea descrescătoare a lui V.<br><b>Exemplu:</b> intrare: 64 64 16 / 3 / 10 24 / 20 25 / 6 24 → ieșire: 2 23.44 / 1 11.25 / 3 6.75",
  "answer": [
   "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\nint main()\n{\n    double mx, my, nv, Ic, T, f, auxV, V[21];\n    int idx[21], k, i, j, aux;\n    cin >> mx >> my >> nv;\n    cin >> k;\n    Ic = 3 * mx * my * log(nv) / log(2);     // informatia dintr-un cadru\n    for (i = 1; i <= k; i++)\n    {\n        cin >> T >> f;\n        V[i] = T * f * Ic / 1048576;         // in Mbiti\n        idx[i] = i;\n    }\n    for (i = 1; i < k; i++)\n        for (j = i + 1; j <= k; j++)\n            if (V[i] < V[j])\n            {\n                auxV = V[i]; V[i] = V[j]; V[j] = auxV;\n                aux = idx[i]; idx[i] = idx[j]; idx[j] = aux;\n            }\n    for (i = 1; i <= k; i++)\n        cout << idx[i] << ' ' << fixed << setprecision(2) << V[i] << endl;\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea variabilelor și a tablourilor, citirea datelor – 2p; cantitatea de informație dintr-un cadru – 1p; V pentru fiecare film (în Mbiți) – 2p; ordonarea descrescătoare cu interschimbarea simultană a lui V și a numerelor filmelor – 3p; afișarea corectă – 1p; corectitudinea algoritmului și structura – 1p.",
  "points": 10
 },
 {
  "id": "bank-097-ex",
  "source": "Banca de itemi teză, item 97 (verificare pe exemplu)",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Item 97: cadre color cu 64 × 64 microzone și 16 cuante; filmul durează T = 20 s cu f = 25 cadre/s. Calculați cantitatea de informație a filmului în Mbiți (1 Mbit = 1 048 576 biți), cu două zecimale.",
  "answer": [
   "23.44"
  ],
  "explanation": "Formula: I = 3 · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>nv; V = T · f · I.<br>Calcule: I = 3 · 64 · 64 · 4 = 49 152 biți; V = 20 · 25 · 49 152 = 24 576 000 biți; 24 576 000 : 1 048 576 = 23,4375 ≈ 23,44.<br>Răspuns: 23,44 Mbiți",
  "points": 1
 },
 {
  "id": "bank-098",
  "source": "Banca de itemi teză, item 98",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Un mesaj text este transmis printr-un sistem de transmitere a informației cu capacitatea de transmisie Cap (în biți pe secundă). Figura 3 din enunț (schema sistemului): Sursă → (mesaje) → Codificator → (semnale discrete) → Modulator → (semnale continue) → Mediul fizic (asupra căruia acționează perturbațiile) → (semnale continue) → Demodulator → (semnale discrete) → Decodificator → (mesaje) → Destinatar.<br>Programul simulează lucrul codificatorului: fiecare caracter este transformat într-un cuvânt binar de 7 cifre – codul său ASCII scris în binar (cifrele cele mai semnificative primele).<br><b>Sarcină:</b> Scrie un program care memorează caracterele mesajului într-un tablou unidimensional și determină: cuvântul binar al fiecărui caracter; numărul total de biți transmiși și numărul total de cifre 1 (impulsuri); timpul de transmitere a mesajului, în secunde.<br><b>Intrare:</b> de la tastatură: n (n ≤ 20); cele n caractere (litere latine), fără spații; capacitatea Cap (real, biți/s).<br><b>Ieșire:</b> n linii – caracterul și cuvântul lui binar; o linie cu numărul total de biți și numărul de cifre 1; o linie cu timpul de transmitere (două zecimale).<br><b>Exemplu:</b> intrare: 2 / Hi / 7 → ieșire: H 1001000 / i 1101001 / 14 6 / 2.00",
  "answer": [
   "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main()\n{\n    char a[21];\n    int bit[8], n, i, j, k, uni = 0;\n    double Cap;\n    cin >> n;\n    for (i = 1; i <= n; i++) cin >> a[i];\n    cin >> Cap;\n    for (i = 1; i <= n; i++)\n    {\n        k = int(a[i]);\n        for (j = 7; j >= 1; j--)     // cifrele binare, de la dreapta la stanga\n        {\n            bit[j] = k % 2;\n            k = k / 2;\n        }\n        cout << a[i] << ' ';\n        for (j = 1; j <= 7; j++)\n        {\n            cout << bit[j];\n            if (bit[j] == 1) uni++;\n        }\n        cout << endl;\n    }\n    cout << 7 * n << ' ' << uni << endl;\n    cout << fixed << setprecision(2) << 7 * n / Cap;\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea variabilelor și a tabloului, citirea datelor – 2p; cuvântul binar de 7 cifre pentru fiecare caracter – 3p; afișarea caracterului și a cuvântului binar – 1p; numărul total de biți și numărul de cifre 1 – 2p; timpul de transmitere – 1p; corectitudinea algoritmului și structura – 1p.<br>Formula: t = V / Cap, unde V = 7 · n biți.",
  "points": 10
 },
 {
  "id": "bank-098-ex",
  "source": "Banca de itemi teză, item 98 (verificare pe exemplu)",
  "topic": "info_transmitere",
  "type": "short",
  "prompt": "Item 98: scrieți cuvântul binar de 7 cifre al caracterului <b>H</b> (codul ASCII al lui 'H' este 72).",
  "answer": [
   "1001000"
  ],
  "explanation": "72 = 64 + 8 = 2<sup>6</sup> + 2<sup>3</sup> → 1001000. (Pentru „Hi”: 'i' = 105 = 1101001; 14 biți, 6 cifre 1; t = 14 / 7 = 2,00 s.)<br>Răspuns: 1001000",
  "points": 1
 },
 {
  "id": "bank-099",
  "source": "Banca de itemi teză, item 99",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Un mesaj de V biți trebuie transmis printr-unul din k canale de comunicație (k ≤ 20). Capacitatea fiecărui canal este dată printr-un număr real cv și un cod u al unității de măsură: u = 1 – Kbit/s, u = 2 – Mbit/s, u = 3 – Gbit/s, u = 4 – Tbit/s (1 Kbit/s = 1000 bit/s, 1 Mbit/s = 1000 Kbit/s etc.). Timpul de transmitere este t = V / Cap, unde Cap este capacitatea în biți pe secundă.<br><b>Sarcină:</b> Scrie un program care determină timpul de transmitere prin fiecare canal, afișează canalele în ordinea crescătoare a timpului și numărul de elemente ale mulțimii canalelor prin care mesajul se transmite în cel mult o secundă.<br><b>Intrare:</b> de la tastatură: V (real); k; apoi k linii cu cv (real) și u (întreg).<br><b>Ieșire:</b> k linii – numărul canalului (în ordinea citirii) și t în secunde (două zecimale), în ordinea crescătoare a lui t; apoi numărul de canale cu t ≤ 1.<br><b>Exemplu:</b> intrare: 400000000 / 4 / 34 1 / 1 3 / 100 2 / 1 4 → ieșire: 4 0.00 / 2 0.40 / 3 4.00 / 1 11764.71 / 2",
  "answer": [
   "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main()\n{\n    double V, cv, Cap, auxt, t[21];\n    int idx[21], u, k, i, j, aux, card = 0;\n    cin >> V;\n    cin >> k;\n    for (i = 1; i <= k; i++)\n    {\n        cin >> cv >> u;\n        Cap = cv;\n        for (j = 1; j <= u; j++) Cap = Cap * 1000;   // in bit/s\n        t[i] = V / Cap;\n        idx[i] = i;\n        if (t[i] <= 1) card++;\n    }\n    for (i = 1; i < k; i++)\n        for (j = i + 1; j <= k; j++)\n            if (t[i] > t[j])\n            {\n                auxt = t[i]; t[i] = t[j]; t[j] = auxt;\n                aux = idx[i]; idx[i] = idx[j]; idx[j] = aux;\n            }\n    for (i = 1; i <= k; i++)\n        cout << idx[i] << ' ' << fixed << setprecision(2) << t[i] << endl;\n    cout << card;\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea variabilelor și a tablourilor, citirea datelor – 2p; transformarea capacității în biți pe secundă și calcularea lui t – 2p; numărul de canale cu t ≤ 1 – 1p; ordonarea crescătoare cu interschimbarea simultană a timpilor și a numerelor canalelor – 3p; afișarea corectă – 1p; corectitudinea algoritmului și structura – 1p.",
  "points": 10
 },
 {
  "id": "bank-099-ex",
  "source": "Banca de itemi teză, item 99 (verificare pe exemplu)",
  "topic": "info_transmitere",
  "type": "numeric",
  "prompt": "Item 99: un mesaj de V = 400 000 000 biți se transmite printr-un canal cu capacitatea 34 Kbit/s (1 Kbit/s = 1000 bit/s). Calculați timpul de transmitere, în secunde, cu două zecimale.",
  "answer": [
   "11764.71"
  ],
  "explanation": "Formula: t = V / Cap.<br>Calcule: Cap = 34 · 1000 = 34 000 bit/s; t = 400 000 000 / 34 000 ≈ 11 764,705 ≈ 11 764,71.<br>Răspuns: 11 764,71 s",
  "points": 1
 },
 {
  "id": "bank-100",
  "source": "Banca de itemi teză, item 100",
  "topic": "cpp_program",
  "type": "open",
  "prompt": "Un magazin alimentar ține evidența vânzărilor dintr-o lună într-un tablou bidimensional cu m linii și n coloane (m ≤ 20, n ≤ 31): elementul din linia i și coloana j este numărul de bucăți vândute din produsul i în ziua j (0 ≤ element ≤ 1000).<br><b>Sarcină:</b> Scrie un program care memorează datele într-un tablou bidimensional și determină: numărul total de bucăți vândute din fiecare produs; numărul primei zile cu cele mai multe bucăți vândute (toate produsele împreună) și numărul acestor bucăți; numărul de produse care nu s-au vândut deloc; numărul de produse care s-au vândut în fiecare zi (cel puțin o bucată).<br><b>Intrare:</b> de la tastatură: m și n; apoi m linii cu câte n numere întregi.<br><b>Ieșire:</b> m linii – totalul vândut din fiecare produs; apoi o linie cu patru numere: prima zi cu vânzări maxime, numărul acestor bucăți, numărul de produse nevândute deloc, numărul de produse vândute în fiecare zi.<br><b>Exemplu:</b> intrare: 5 5 / 28 8 0 15 10 / 0 4 2 0 6 / 5 9 7 1 6 / 3 3 4 20 8 / 0 0 0 0 0 → ieșire: 61 / 12 / 28 / 38 / 0 / 1 36 1 2",
  "answer": [
   "#include <iostream>\nusing namespace std;\nint main()\n{\n    int a[21][32], m, n, i, j, k, s, smax = -1, zmax = 1, nev = 0, zil = 0;\n    cin >> m >> n;\n    for (i = 1; i <= m; i++)\n        for (j = 1; j <= n; j++) cin >> a[i][j];\n    for (i = 1; i <= m; i++)            // parcurgere pe linii (produse)\n    {\n        s = 0;\n        k = 0;\n        for (j = 1; j <= n; j++)\n        {\n            s = s + a[i][j];\n            if (a[i][j] > 0) k++;\n        }\n        cout << s << endl;\n        if (s == 0) nev++;\n        if (k == n) zil++;\n    }\n    for (j = 1; j <= n; j++)            // parcurgere pe coloane (zile)\n    {\n        s = 0;\n        for (i = 1; i <= m; i++) s = s + a[i][j];\n        if (s > smax)                   // > (nu >=) pastreaza prima zi\n        {\n            smax = s;\n            zmax = j;\n        }\n    }\n    cout << zmax << ' ' << smax << ' ' << nev << ' ' << zil;\n    return 0;\n}"
  ],
  "explanation": "Barem (10p): declararea tabloului bidimensional și a variabilelor, citirea datelor – 2p; totalul vândut din fiecare produs (parcurgere pe linii) – 2p; prima zi cu cele mai multe bucăți și numărul lor (parcurgere pe coloane) – 3p; numărul de produse nevândute – 1p; numărul de produse vândute în fiecare zi – 1p; corectitudinea algoritmului și structura – 1p.<br>Verificare pe exemplu: sumele pe coloane 36, 24, 13, 36, 30 → prima zi cu maxim este 1 (36); produsul 5 nu s-a vândut; produsele 3 și 4 s-au vândut în fiecare zi.",
  "points": 10
 }
]);
