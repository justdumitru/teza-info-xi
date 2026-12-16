window.CORRECTIONS = (window.CORRECTIONS || []).concat(
[
 {
  "id": "pbank-071-D",
  "patch": {
   "source": "Banca de itemi teză (Pascal), item 71 D",
   "type": "numeric",
   "prompt": "Se citește un caracter c. Programul afișează poziția caracterului în tabelul ASCII și precizează cărei mulțimi îi aparține: M1 = {A..Z}, M2 = {a..z}, M3 = {0..9}. Se cunosc: 'A' = 65, 'a' = 97, '0' = 48. Ce număr se completează în spațiul D din <code>writeln(chr(ord('A') + (D.____)));</code>? (răspunsul din baremul oficial)",
   "answer": [
    "4"
   ],
   "explanation": "Baremul oficial: D = 4 (A. ord(c); B. (k >= 97) and (k <= 122); C. 32; D. 4). Cu D = 4 se afișează chr(65 + 4) = chr(69) = 'E'.<br>Enunțul nu spune ce trebuie afișat pe acea linie, deci singurul răspuns punctat este cel din barem: <b>4</b>. Memorează-l așa.<br>Răspuns: 4."
  },
  "why": "Reformularea (ce afișează → E) nu antrenează ce se cere la teză; baremul cere în spațiul D numărul 4."
 },
 {
  "id": "pbank-072-B",
  "patch": {
   "caseSensitive": true
  },
  "why": "chr(98) este 'b' mic; fără caseSensitive se accepta și 'B' (greșit)."
 },
 {
  "id": "pbank-071-B",
  "patch": {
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
    "kin[97..122];",
    "(97<=k) and (k<=122)",
    "(k>96) and (k<123)",
    "(k>=ord('a')) and (k<=ord('z'))"
   ]
  },
  "why": "Baremul acceptă orice formă echivalentă; adăugate variante echivalente corecte."
 },
 {
  "id": "pbank-058-A",
  "patch": {
   "answer": [
    "5 6 7 8 9",
    "5,6,7,8,9",
    "5, 6, 7, 8, 9",
    "5; 6; 7; 8; 9",
    "5;6;7;8;9",
    "[5..9]",
    "[5,6,7,8,9]",
    "[5, 6, 7, 8, 9]",
    "5..9"
   ]
  },
  "why": "Elevul poate scrie elementele ca mulțime Pascal ([5..9]); trebuie acceptat."
 },
 {
  "id": "pbank-058-C",
  "patch": {
   "answer": [
    "2 3 4",
    "2,3,4",
    "2, 3, 4",
    "2; 3; 4",
    "2;3;4",
    "[2..4]",
    "[2,3,4]",
    "[2, 3, 4]",
    "2..4"
   ]
  },
  "why": "Elevul poate scrie elementele ca mulțime Pascal ([2..4]); trebuie acceptat."
 },
 {
  "id": "pbank-076-B",
  "patch": {
   "answer": [
    "k+1",
    "k+1;",
    "1+k",
    "1+k;",
    "succ(k)",
    "succ(k);",
    "k:=k+1",
    "k := k+1",
    "k:=k+1;"
   ]
  },
  "why": "Elevul poate rescrie toată atribuirea k:=k+1 în spațiul (B)."
 },
 {
  "id": "pbank-061-C",
  "patch": {
   "answer": [
    "writeln(f,x)",
    "writeln(f,x);",
    "writeln(f, x)",
    "writeln(f, x);",
    "write(f,x);writeln(f)",
    "write(f,x); writeln(f);"
   ]
  },
  "why": "Baremul acceptă orice formă echivalentă; write(f,x); writeln(f); este echivalentă."
 },
 {
  "id": "pbank-077-A",
  "patch": {
   "explanation": "s = 7+4+10+3+8 = 32; 32/5 = 6.40.<br>Răspuns: 6.40.<br><i>Notă: itemul 77 din bancă nu are exemplu; datele 7 4 10 3 8 sunt inventate pentru exersare (calculul a fost verificat).</i>"
  },
  "why": "Exemplul nu provine din barem; marcat ca exemplu de exersare (valorile sunt corecte)."
 },
 {
  "id": "pbank-077-B",
  "patch": {
   "explanation": "Notele 4 și 3.<br>Răspuns: 2.<br><i>Notă: itemul 77 din bancă nu are exemplu; datele 7 4 10 3 8 sunt inventate pentru exersare (calculul a fost verificat).</i>"
  },
  "why": "Exemplul nu provine din barem; marcat ca exemplu de exersare (valorile sunt corecte)."
 },
 {
  "id": "pbank-077-C",
  "patch": {
   "explanation": "Răspuns: 10.<br><i>Notă: itemul 77 din bancă nu are exemplu; datele 7 4 10 3 8 sunt inventate pentru exersare (calculul a fost verificat).</i>"
  },
  "why": "Exemplul nu provine din barem; marcat ca exemplu de exersare (valorile sunt corecte)."
 }
]
);
