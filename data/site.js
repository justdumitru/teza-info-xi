window.QUESTIONS = (window.QUESTIONS || []).concat([
 {
  "id": "site-cod-01",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Numărul minim de biți pentru 17 mesaje distincte?",
  "answer": [
   "5"
  ],
  "explanation": "Formula: m = cel mai mic întreg cu 2<sup>m</sup> ≥ N.<br>2<sup>4</sup> = 16 &lt; 17 ≤ 32 = 2<sup>5</sup> (2<sup>4</sup> = 16 este insuficient).<br>Răspuns: m = 5 biți.",
  "hint": "Compară 17 cu două puteri consecutive ale lui 2. Care este prima care ajunge la 17?",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-cod-02",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Câte coduri distincte putem genera cu 7 biți?",
  "answer": [
   "128"
  ],
  "explanation": "Cu m biți există 2<sup>m</sup> coduri: 2<sup>7</sup> = 128.<br>Răspuns: 128.",
  "hint": "Fiecare dintre cele 7 poziții are două opțiuni. Cum combini opțiunile?",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-cod-03",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Câți biți au 24 de octeți?",
  "answer": [
   "192"
  ],
  "explanation": "1 octet = 8 biți → 24 × 8 = 192 biți.<br>Răspuns: 192.",
  "hint": "Câți biți conține un octet? Înmulțește cu numărul de octeți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-cod-04",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Un text conține 200 de simboluri dintr-un alfabet de 30. Câți biți ocupă la codificare binară de lungime minimă egală?",
  "answer": [
   "1000"
  ],
  "explanation": "m: 2<sup>4</sup> = 16 &lt; 30 ≤ 32 = 2<sup>5</sup> → m = 5 biți pe simbol.<br>I = k · m = 200 × 5 = 1000 biți.<br>Răspuns: 1000.",
  "hint": "Află mai întâi câți biți cere alfabetul de 30 de simboluri.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-cod-05",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_teorie",
  "type": "mcq",
  "prompt": "Cum se numește reconstituirea mesajului din cod?",
  "options": [
   "a) Codificare",
   "b) Decodificare",
   "c) Cuantizare"
  ],
  "answer": [
   "b"
  ],
  "explanation": "Reconstituirea mesajului din cod este <b>decodificarea</b> (codificarea face operația inversă).",
  "hint": "Urmărește direcția operației: pornești de la cod și recuperezi mesajul inițial.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-cod-06",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_codificare",
  "type": "multi",
  "prompt": "Bifează toate afirmațiile adevărate.",
  "options": [
   "Un octet are 8 biți",
   "3 biți oferă 8 coduri",
   "16 mesaje cer minimum 5 biți"
  ],
  "answer": [
   "0,1"
  ],
  "explanation": "Un octet are 8 biți (A); 3 biți oferă 2<sup>3</sup> = 8 coduri (A); 16 mesaje cer doar 4 biți, pentru că 2<sup>4</sup> = 16 (F).",
  "hint": "Verifică separat relația dintre octet și bit, apoi numără combinațiile cu puteri ale lui 2.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-cod-07",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Câte coduri de 32 biți încap în 1 KB?",
  "answer": [
   "256"
  ],
  "explanation": "1 KB = 1024 × 8 = 8192 biți.<br>8192 ÷ 32 = 256.<br>Răspuns: 256.",
  "hint": "Exprimă mai întâi cei 1024 de octeți în biți. Împarte apoi la 32.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-cod-08",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Câte coduri rămân libere dacă folosim 53 dintre cele 64 disponibile?",
  "answer": [
   "11"
  ],
  "explanation": "64 − 53 = 11 coduri libere.",
  "hint": "Separă toate codurile disponibile în două grupe: ocupate și libere.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-cod-09",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Câți KB ocupă 4096 de coduri a câte 6 biți?",
  "answer": [
   "3"
  ],
  "explanation": "I = 4096 × 6 = 24576 biți = 24576 ÷ 8 = 3072 B = 3072 ÷ 1024 = 3 KB.<br>Răspuns: 3.",
  "hint": "Calculează mai întâi 4096 × 6 în biți. Pentru KB, împarte succesiv la 8 și la 1024.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-cod-10",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Câți biți conțin 2,5 Kbiți?",
  "answer": [
   "2560"
  ],
  "explanation": "1 Kbit = 1024 biți → 2,5 × 1024 = 2560 biți.",
  "hint": "Înmulțește numărul de Kbiți cu numărul de biți dintr-un Kbit.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-cod-11",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_notiuni",
  "type": "match",
  "prompt": "Asociază fiecare noțiune cu descrierea ei.",
  "fields": [
   "Bit",
   "Octet",
   "Decodificare"
  ],
  "options": [
   "8 biți",
   "Unitate elementară",
   "Reconstituirea mesajului"
  ],
  "answer": [
   "1,0,2"
  ],
  "explanation": "Bit → unitatea elementară; Octet → 8 biți; Decodificare → reconstituirea mesajului.",
  "hint": "Unitatea elementară și grupul de opt biți sunt noțiuni diferite. A treia descriere indică o operație.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-cod-12",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_cantitate",
  "type": "match",
  "prompt": "Ordonează etapele pentru a găsi câți KB ocupă o listă de coduri.",
  "fields": [
   "Pasul 1",
   "Pasul 2",
   "Pasul 3"
  ],
  "options": [
   "Transformă rezultatul în KB",
   "Înmulțește biții per cod cu numărul de coduri",
   "Determină numărul minim de biți per cod"
  ],
  "answer": [
   "2,1,0"
  ],
  "explanation": "Calculează mai întâi lungimea unui cod (numărul minim de biți), apoi volumul total (biți per cod × număr de coduri), apoi transformă în KB.",
  "hint": "Poți converti volumul total abia după ce știi câți biți ocupă toate codurile.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-cod-13",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_codificare",
  "type": "match",
  "prompt": "Completează calculul pentru 21 de simboluri distincte codificate cu lungime fixă.",
  "fields": [
   "Biți per simbol",
   "Coduri disponibile cu această lungime"
  ],
  "options": [
   "4",
   "5",
   "16",
   "32"
  ],
  "answer": [
   "1,3"
  ],
  "explanation": "2<sup>4</sup> = 16 &lt; 21 ≤ 32 = 2<sup>5</sup> → 5 biți per simbol și 2<sup>5</sup> = 32 de coduri posibile.",
  "hint": "Codurile trebuie să acopere 21 de simboluri. Compară 21 cu 2<sup>4</sup> și 2<sup>5</sup>.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-cod-14",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_codificare",
  "type": "tf",
  "prompt": "Pentru 33 de mesaje distincte sunt suficienți 5 biți pentru fiecare cod.",
  "answer": [
   "F"
  ],
  "explanation": "Cu 5 biți există doar 2<sup>5</sup> = 32 de coduri &lt; 33. Sunt necesari 6 biți. Fals.",
  "hint": "Calculează câte combinații distincte există cu 5 poziții binare.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-cod-15",
  "source": "Site profesoară · Informația și codificarea",
  "topic": "info_codificare",
  "type": "multi",
  "prompt": "Care mulțimi necesită exact 4 biți pentru fiecare cod minimal de lungime fixă?",
  "options": [
   "8 mesaje",
   "9 mesaje",
   "12 mesaje",
   "17 mesaje"
  ],
  "answer": [
   "1,2"
  ],
  "explanation": "Exact 4 biți: 2<sup>3</sup> = 8 &lt; N ≤ 16 = 2<sup>4</sup>, adică 9–16 mesaje → 9 și 12. (8 mesaje cer 3 biți, 17 cer 5 biți.)",
  "hint": "Pentru a fi necesari exact 4 biți, 3 biți trebuie să fie insuficienți, iar 4 suficienți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-cod-ex",
  "source": "Site profesoară · Informația și codificarea (exemplu rezolvat)",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Câte coduri de 12 simboluri dintr-un alfabet de 17 simboluri încap în 15 KB?",
  "answer": [
   "2048"
  ],
  "explanation": "2<sup>4</sup> &lt; 17 ≤ 2<sup>5</sup> → 5 biți/simbol. Un cod ocupă 12 × 5 = 60 biți.<br>15 × 1024 × 8 = 122880 biți; 122880 ÷ 60 = 2048 coduri.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-img-01",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Câți biți pe canal sunt necesari pentru 64 de niveluri?",
  "answer": [
   "6"
  ],
  "explanation": "m = log<sub>2</sub>64 = 6 biți.",
  "hint": "Scrie 64 ca putere a lui 2. Exponentul indică numărul de biți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-img-02",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Câți biți pe pixel are o imagine RGB cu 16 niveluri pe canal?",
  "answer": [
   "12"
  ],
  "explanation": "m = log<sub>2</sub>16 = 4 biți pe canal; RGB are 3 canale → 3 × 4 = 12 biți/pixel.",
  "hint": "Află biții pentru 16 niveluri pe un canal, apoi ține cont de cele trei canale.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-img-03",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Câți pixeli are o imagine de 320 × 240?",
  "answer": [
   "76800"
  ],
  "explanation": "320 × 240 = 76800 pixeli.",
  "hint": "Fiecare dintre cele 240 de rânduri conține 320 de pixeli.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-img-04",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Câți KB ocupă un cadru monocrom de 128 × 128 și 256 niveluri?",
  "answer": [
   "16"
  ],
  "explanation": "m = log<sub>2</sub>256 = 8 biți = 1 octet pe pixel.<br>128 × 128 = 16384 B = 16384 ÷ 1024 = 16 KB.",
  "hint": "Pentru 256 de niveluri, un pixel monocrom ocupă exact un octet. Calculează aria cadrului.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-img-05",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "Câte cadre se înregistrează în 12 secunde la 24 cadre/s?",
  "answer": [
   "288"
  ],
  "explanation": "12 × 24 = 288 cadre.",
  "hint": "Frecvența spune câte cadre se înregistrează într-o secundă. Înmulțește cu durata.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-img-06",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "Un clip are 80 cadre a câte 128 KB. Câți MB ocupă?",
  "answer": [
   "10"
  ],
  "explanation": "80 × 128 = 10240 KB = 10240 ÷ 1024 = 10 MB.",
  "hint": "Află mai întâi totalul în KB, apoi împarte la 1024.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-img-07",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_sunet",
  "type": "multi",
  "prompt": "Ce modificări dublează separat volumul unui clip necomprimat?",
  "options": [
   "Dublarea duratei",
   "Dublarea frecvenței",
   "Dublarea ambelor dimensiuni ale cadrului"
  ],
  "answer": [
   "0,1"
  ],
  "explanation": "Dublarea duratei sau a frecvenței dublează numărul de cadre, deci volumul. Dublarea lățimii și a înălțimii multiplică aria cu patru.",
  "hint": "La dimensiunile cadrului, lățimea și înălțimea se înmulțesc. La durată și frecvență, verifică efectul asupra numărului de cadre.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-img-08",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Un cadru RGB folosește 15 biți/pixel. Câte niveluri are fiecare canal, dacă toate codurile sunt folosite?",
  "answer": [
   "32"
  ],
  "explanation": "15 ÷ 3 = 5 biți pe canal → 2<sup>5</sup> = 32 niveluri.",
  "hint": "Împarte cei 15 biți între canalele R, G și B, apoi află câte coduri are fiecare canal.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-img-09",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Câți KB ocupă un cadru RGB de 256 × 128 cu 16 niveluri pe canal?",
  "answer": [
   "48"
  ],
  "explanation": "m = log<sub>2</sub>16 = 4 biți/canal → 12 biți/pixel.<br>I = 256 × 128 × 12 = 393216 biți = 49152 B = 48 KB.",
  "hint": "Calculează numărul de pixeli și numărul de biți pe pixel RGB înainte de conversie.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-img-10",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "Un cadru ocupă 2 Mbiți. Câți MB ocupă 40 de cadre?",
  "answer": [
   "10"
  ],
  "explanation": "2 × 40 = 80 Mbiți; 80 ÷ 8 = 10 MB.",
  "hint": "Înmulțește cu 40 pentru a afla totalul în Mbiți. Apoi treci de la biți la octeți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-img-11",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_sunet",
  "type": "match",
  "prompt": "Asociază datele unei secvențe video cu unitatea lor.",
  "fields": [
   "Lățimea cadrului",
   "Frecvența",
   "Durata"
  ],
  "options": [
   "secunde",
   "pixeli",
   "cadre pe secundă"
  ],
  "answer": [
   "1,2,0"
  ],
  "explanation": "Lățimea se măsoară în pixeli, frecvența în cadre/s, iar durata în secunde.",
  "hint": "Separă o dimensiune a imaginii, o rată de redare și un interval de timp.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-img-12",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_sunet",
  "type": "match",
  "prompt": "Pune în ordine pașii pentru calculul dimensiunii unui clip RGB necomprimat.",
  "fields": [
   "Pasul 1",
   "Pasul 2",
   "Pasul 3"
  ],
  "options": [
   "Transformă volumul total în MB",
   "Înmulțește volumul unui cadru cu numărul total de cadre",
   "Calculează volumul unui cadru în biți"
  ],
  "answer": [
   "2,1,0"
  ],
  "explanation": "Calculează cadrul, apoi clipul, apoi convertește unitatea.",
  "hint": "Începe cu un singur cadru. Conversia în MB se face după ce ai volumul întregului clip.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-img-13",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_imagine",
  "type": "match",
  "prompt": "Un cadru are 32 niveluri pe canal. Completează valorile.",
  "fields": [
   "Biți per pixel monocrom",
   "Biți per pixel RGB"
  ],
  "options": [
   "3",
   "5",
   "8",
   "15"
  ],
  "answer": [
   "1,3"
  ],
  "explanation": "32 = 2<sup>5</sup> → 5 biți per pixel monocrom. Un cadru RGB are trei canale → 3 × 5 = 15 biți per pixel.",
  "hint": "Scrie 32 ca putere a lui 2 pentru un canal. La RGB, fiecare pixel are trei asemenea canale.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-img-14",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_sunet",
  "type": "tf",
  "prompt": "La aceeași frecvență și cu aceleași cadre, un clip de 20 de secunde ocupă de două ori cât unul de 10 secunde.",
  "answer": [
   "A"
  ],
  "explanation": "Durata dublă dublează numărul de cadre, deci și volumul. Adevărat.",
  "hint": "Dacă apar tot atâtea cadre în fiecare secundă, ce se întâmplă cu numărul total de cadre când durata se dublează?",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-img-15",
  "source": "Site profesoară · Imagini și secvențe video",
  "topic": "info_sunet",
  "type": "multi",
  "prompt": "Alege modificările care înjumătățesc separat volumul unui clip, dacă restul datelor rămân identice.",
  "options": [
   "Înjumătățirea duratei",
   "Înjumătățirea frecvenței",
   "Înjumătățirea ambelor dimensiuni ale cadrului",
   "Dublarea numărului de cadre"
  ],
  "answer": [
   "0,1"
  ],
  "explanation": "Înjumătățirea duratei sau a frecvenței înjumătățește numărul de cadre. Înjumătățirea ambelor dimensiuni reduce volumul la un sfert, iar dublarea numărului de cadre îl dublează.",
  "hint": "Testează câte un factor pe rând în relația: volum = lățime × înălțime × biți/pixel × frecvență × durată.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-img-ex",
  "source": "Site profesoară · Imagini și secvențe video (exemplu rezolvat)",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "Calculează volumul, în MB, al unui clip RGB de 4 secunde, 16 cadre/s, 256 × 256 px și 256 niveluri pe canal.",
  "answer": [
   "12"
  ],
  "explanation": "Un cadru: 256 × 256 × 3 × 8 = 1572864 biți = 192 KB.<br>Clipul are 4 × 16 = 64 cadre → 64 × 192 = 12288 KB = 12 MB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-num-01",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "numeric",
  "prompt": "Care este cea mai mare cifră din baza 8?",
  "answer": [
   "7"
  ],
  "explanation": "În baza b cifrele sunt 0 … b−1 → în baza 8 cea mai mare cifră este 7.",
  "hint": "Începe lista cifrelor de la 0. Cifra cu valoarea egală cu baza nu mai încape în listă.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-num-02",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "numeric",
  "prompt": "Transformă (101,011)<sub>2</sub> în baza 10.",
  "answer": [
   "5.375"
  ],
  "explanation": "(101,011)<sub>2</sub> = 1·2<sup>2</sup> + 0·2<sup>1</sup> + 1·2<sup>0</sup> + 0·2<sup>−1</sup> + 1·2<sup>−2</sup> + 1·2<sup>−3</sup> = 4 + 1 + 1/4 + 1/8 = 5,375.",
  "hint": "Folosește greutățile 4, 2, 1 la stânga virgulei și 1/2, 1/4, 1/8 la dreapta.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-num-03",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "numeric",
  "prompt": "Transformă (3D,8)<sub>16</sub> în baza 10.",
  "answer": [
   "61.5"
  ],
  "explanation": "(3D,8)<sub>16</sub> = 3·16 + 13·1 + 8·16<sup>−1</sup> = 48 + 13 + 0,5 = 61,5.",
  "hint": "În hexazecimal, D valorează 13. Pozițiile sunt 16, 1 și 1/16.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-num-04",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "numeric",
  "prompt": "Transformă (47,6)<sub>8</sub> în baza 10.",
  "answer": [
   "39.75"
  ],
  "explanation": "(47,6)<sub>8</sub> = 4·8 + 7 + 6/8 = 32 + 7 + 0,75 = 39,75.",
  "hint": "Înmulțește 4 cu 8, apoi adună cifra unităților și fracția 6/8.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-num-05",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "multi",
  "prompt": "Alege bazele care admit exact trei cifre impare.",
  "options": [
   "5",
   "6",
   "7",
   "8"
  ],
  "answer": [
   "1,2"
  ],
  "explanation": "Baza 5: 1, 3 (două). Baza 6: 1, 3, 5 (trei). Baza 7: 1, 3, 5 (trei). Baza 8: 1, 3, 5, 7 (patru). Răspuns: 6 și 7.",
  "hint": "Scrie cifrele impare admise în fiecare bază, începând cu 1.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-num-06",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Este (236,4)<sub>6</sub> o scriere validă?",
  "options": [
   "a) Da",
   "b) Nu"
  ],
  "answer": [
   "b"
  ],
  "explanation": "În baza 6 cifrele sunt 0–5. Cifra 6 este inadmisibilă în baza 6 → Nu.",
  "hint": "Compară fiecare cifră din număr cu cea mai mare cifră admisă în baza 6.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-num-07",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "numeric",
  "prompt": "Scrie (17,4)<sub>8</sub> în binar, fără zerouri inutile.",
  "answer": [
   "1111.1"
  ],
  "explanation": "Fiecare cifră octală → 3 biți: 1 → 001, 7 → 111, 4 → 100 după virgulă.<br>(001 111,100)<sub>2</sub> = (1111,1)<sub>2</sub>.",
  "hint": "Înlocuiește fiecare cifră octală cu trei biți. Păstrează poziția virgulei.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-num-08",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "numeric",
  "prompt": "Transformă (110101,101)<sub>2</sub> în hexazecimal. Scrie doar cifrele și virgula.",
  "answer": [
   "35.A"
  ],
  "explanation": "Grupăm câte 4 biți de la virgulă: 0011 0101 , 1010 → 3 5 , A.<br>Răspuns: (35,A)<sub>16</sub>.",
  "hint": "Grupează biții câte patru, pornind de la virgulă spre fiecare capăt. Completează cu zerouri la capete.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-num-09",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Alege numărul cel mai mare.",
  "options": [
   "a) (27,2)<sub>8</sub>",
   "b) (10111,1)<sub>2</sub>",
   "c) (17,6)<sub>16</sub>"
  ],
  "answer": [
   "b"
  ],
  "explanation": "(27,2)<sub>8</sub> = 23,25; (10111,1)<sub>2</sub> = 23,5; (17,6)<sub>16</sub> = 23,375. Cel mai mare: (10111,1)<sub>2</sub>.",
  "hint": "Adu toate scrierile în baza 10. Părțile fracționare fac diferența.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-num-10",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "match",
  "prompt": "Ordonează crescător A = (12,4)<sub>8</sub>, B = (A,4)<sub>16</sub>, C = (1010,11)<sub>2</sub>. Alege litera de pe fiecare loc.",
  "fields": [
   "Locul 1 (cel mai mic)",
   "Locul 2",
   "Locul 3 (cel mai mare)"
  ],
  "options": [
   "A",
   "B",
   "C"
  ],
  "answer": [
   "1,0,2"
  ],
  "explanation": "A = 8 + 2 + 4/8 = 10,5; B = 10 + 4/16 = 10,25; C = 10 + 1/2 + 1/4 = 10,75.<br>Ordinea crescătoare: B &lt; A &lt; C.",
  "hint": "Toate cele trei părți întregi valorează 10. Compară doar fracțiile.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-num-11",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "match",
  "prompt": "Asociază fiecare bază cu cifra ei maximă.",
  "fields": [
   "Baza 2",
   "Baza 8",
   "Baza 16"
  ],
  "options": [
   "F",
   "1",
   "7"
  ],
  "answer": [
   "1,2,0"
  ],
  "explanation": "Cifra maximă este b−1: baza 2 → 1; baza 8 → 7; baza 16 → 15, notată F.",
  "hint": "Valoarea cifrei maxime este baza minus 1. Cum notezi valoarea 15 în hexazecimal?",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-num-12",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "match",
  "prompt": "Ordonează crescător valorile scrise în baze diferite.",
  "fields": [
   "Pasul 1",
   "Pasul 2",
   "Pasul 3"
  ],
  "options": [
   "(10,1)<sub>8</sub>",
   "(111,1)<sub>2</sub>",
   "(8,4)<sub>16</sub>"
  ],
  "answer": [
   "1,0,2"
  ],
  "explanation": "(10,1)<sub>8</sub> = 8,125; (111,1)<sub>2</sub> = 7,5; (8,4)<sub>16</sub> = 8,25. Ordinea: (111,1)<sub>2</sub> &lt; (10,1)<sub>8</sub> &lt; (8,4)<sub>16</sub>.",
  "hint": "Transformă mai întâi partea întreagă. Pentru numerele cu aceeași parte întreagă, compară fracțiile în baza 10.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-num-13",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "match",
  "prompt": "Completează (101,01)<sub>2</sub> folosind dezvoltarea pozițională în baza 2.",
  "fields": [
   "Valoarea părții întregi",
   "Valoarea părții fracționare"
  ],
  "options": [
   "4",
   "5",
   "0,25",
   "0,5"
  ],
  "answer": [
   "1,2"
  ],
  "explanation": "101<sub>2</sub> = 4 + 1 = 5, iar 0,01<sub>2</sub> = 2<sup>−2</sup> = 1/4 = 0,25.",
  "hint": "Al doilea loc din dreapta virgulei are greutatea 2<sup>−2</sup>.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-num-14",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "tf",
  "prompt": "În orice bază pozițională b, cifra cu valoarea b este admisă.",
  "answer": [
   "F"
  ],
  "explanation": "Cifrele admise au valori de la 0 la b−1. Fals.",
  "hint": "Verifică regula pe baza 2: ce cifre ai la dispoziție?",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-num-15",
  "source": "Site profesoară · Sisteme de numerație",
  "topic": "numeratie",
  "type": "multi",
  "prompt": "Bifează toate scrierile corecte în baza indicată.",
  "options": [
   "(1201,2)<sub>3</sub>",
   "(245,7)<sub>8</sub>",
   "(1A,4)<sub>10</sub>",
   "(F0,2)<sub>16</sub>"
  ],
  "answer": [
   "0,1,3"
  ],
  "explanation": "(1201,2)<sub>3</sub>: cifre ≤ 2 ✓; (245,7)<sub>8</sub>: cifre ≤ 7 ✓; (1A,4)<sub>10</sub>: litera A nu este o cifră în baza 10 ✗; (F0,2)<sub>16</sub> ✓.",
  "hint": "Pentru fiecare opțiune, verifică dacă toate cifrele au valori mai mici decât baza indicată.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-num-ex",
  "source": "Site profesoară · Sisteme de numerație (exemplu rezolvat)",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Compară (72,4)<sub>8</sub> și (3A,C)<sub>16</sub>. Care număr este mai mare?",
  "options": [
   "a) (72,4)<sub>8</sub>",
   "b) (3A,C)<sub>16</sub>",
   "c) Sunt egale"
  ],
  "answer": [
   "b"
  ],
  "explanation": "(72,4)<sub>8</sub> = 56 + 2 + 4/8 = 58,5. (3A,C)<sub>16</sub> = 48 + 10 + 12/16 = 58,75. Al doilea număr este mai mare.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-01",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_tablou",
  "type": "numeric",
  "prompt": "Câte elemente are <code>array[3..9] of Integer</code>?",
  "answer": [
   "7"
  ],
  "explanation": "Număr de elemente = ultimul indice − primul indice + 1 = 9 − 3 + 1 = 7.",
  "hint": "Numără ambii indici de la capetele intervalului: ultimul minus primul, plus unu.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-02",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_string",
  "type": "short",
  "prompt": "Ce valoare are <code>Copy('Programare', 2, 3)</code>?",
  "answer": [
   "rog",
   "'rog'"
  ],
  "explanation": "Copy(S, poz, nr) extrage nr caractere începând cu poziția poz (numerotare de la 1): P-<b>r-o-g</b>-r… → 'rog'.",
  "hint": "Numerotează caracterele de la 1. Al doilea argument este poziția de pornire, iar al treilea este lungimea fragmentului.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-03",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_string",
  "type": "numeric",
  "prompt": "Ce valoare are <code>Pos('ra', 'programare')</code>?",
  "answer": [
   "5"
  ],
  "explanation": "p1 r2 o3 g4 <b>r5 a6</b> m7 a8 r9 e10 → prima apariție a lui 'ra' începe la poziția 5.",
  "hint": "Începe căutarea din stânga. Un „r” izolat nu este suficient: trebuie urmat de „a”.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-04",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_string",
  "type": "numeric",
  "prompt": "Ce valoare are <code>Length('Pascal') + 2</code>?",
  "answer": [
   "8"
  ],
  "explanation": "Length('Pascal') = 6 → 6 + 2 = 8.",
  "hint": "Numără caracterele șirului, apoi aplică adunarea.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-05",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_tipuri",
  "type": "mcq",
  "prompt": "Ce tip are expresia <code>'ABC' = 'abc'</code>?",
  "options": [
   "a) Integer",
   "b) String",
   "c) Boolean"
  ],
  "answer": [
   "c"
  ],
  "explanation": "Operatorul de comparare produce o valoare logică: tipul Boolean. Comparația are valoarea False (literele mari diferă de cele mici).",
  "hint": "Operatorul de egalitate produce una dintre valorile de adevăr, indiferent de tipul operanzilor.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-06",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_fisiere",
  "type": "multi",
  "prompt": "Selectează instrucțiunile care operează asupra unui fișier text.",
  "options": [
   "Reset(F)",
   "Close(F)",
   "Length(S)",
   "Rewrite(F)"
  ],
  "answer": [
   "0,1,3"
  ],
  "explanation": "Reset(F), Close(F) și Rewrite(F) lucrează cu fișierul F. Length(S) întoarce lungimea șirului.",
  "hint": "Caută operațiile în care argumentul este fișierul F. Operația cu S prelucrează șirul.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-07",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_fisiere",
  "type": "short",
  "prompt": "Scrie apelul Pascal care deschide F pentru scriere și golește fișierul.",
  "answer": [
   "Rewrite(F)",
   "Rewrite(F);",
   "rewrite(f)",
   "rewrite(f);"
  ],
  "explanation": "Rewrite(F) deschide fișierul pentru scriere (îl creează sau îi șterge conținutul).",
  "hint": "Alege procedura folosită când vrei să creezi fișierul sau să suprascrii conținutul lui.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-08",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_string",
  "type": "short",
  "prompt": "Ce se scrie în F după operația <code>WriteLn(F, Copy('Moldova', 4, 2))</code>?",
  "answer": [
   "do",
   "'do'"
  ],
  "explanation": "M1 o2 l3 <b>d4 o5</b> v6 a7 → Copy('Moldova', 4, 2) = 'do'. În fișier se scrie do.",
  "hint": "Identifică al patrulea caracter din șir, apoi ia un fragment de două caractere.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-09",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_string",
  "type": "numeric",
  "prompt": "Ce valoare are k după executarea secvenței?",
  "code": "S := 'aBaa'; k := 0;\nfor i := 1 to Length(S) do\n  if S[i] = 'a' then k := k + 1;",
  "answer": [
   "3"
  ],
  "explanation": "S = 'aBaa': pozițiile 1, 3 și 4 conțin 'a'; 'B' (majusculă) nu respectă condiția → k = 3.",
  "hint": "Parcurge șirul caracter cu caracter. Litera mare nu îndeplinește condiția pentru litera mică.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-10",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_fisiere",
  "type": "mcq",
  "prompt": "Alege tipul adecvat pentru variabila F asociată unui fișier text.",
  "options": [
   "a) String",
   "b) Integer",
   "c) Text"
  ],
  "answer": [
   "c"
  ],
  "explanation": "Variabila F se declară de tip Text: <code>var F: Text;</code>",
  "hint": "Caută tipul care permite accesul la un fișier organizat pe linii de text.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-11",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_string",
  "type": "match",
  "prompt": "Asociază fiecare operație cu funcția Pascal potrivită.",
  "fields": [
   "Lungimea șirului",
   "Extragerea unui fragment",
   "Poziția primei apariții"
  ],
  "options": [
   "Pos",
   "Copy",
   "Length"
  ],
  "answer": [
   "2,1,0"
  ],
  "explanation": "Length măsoară lungimea, Copy extrage un fragment, iar Pos caută prima apariție.",
  "hint": "Separă cele trei rezultate: număr de caractere, fragment de șir și indice.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-pas-12",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_fisiere",
  "type": "match",
  "prompt": "Ordonează operațiile pentru crearea și scrierea unui fișier text.",
  "fields": [
   "Pasul 1",
   "Pasul 2",
   "Pasul 3",
   "Pasul 4"
  ],
  "options": [
   "Close(F)",
   "WriteLn(F, S)",
   "Assign(F, 'date.txt')",
   "Rewrite(F)"
  ],
  "answer": [
   "2,3,1,0"
  ],
  "explanation": "Asociază numele (Assign), deschide (Rewrite), scrie (WriteLn), închide (Close).",
  "hint": "Fișierul trebuie asociat cu un nume înainte de deschidere și închis după ultima scriere.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-pas-13",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_string",
  "type": "match",
  "prompt": "Completează codul care parcurge toate caracterele șirului și numără cifrele (cele două spații libere ___).",
  "code": "for i := 1 to ___ do\n  if (S[i] >= '0') and (S[i] <= '9') then ___;",
  "fields": [
   "Limita buclei",
   "Instrucțiunea de numărare"
  ],
  "options": [
   "Length(S)",
   "Length(S) - 1",
   "k := k + 1",
   "k := 0"
  ],
  "answer": [
   "0,2"
  ],
  "explanation": "Ultimul caracter are indicele Length(S), iar contorul crește la fiecare cifră: k := k + 1.",
  "hint": "Parcurge inclusiv ultimul caracter. Când găsești o cifră, contorul trebuie să păstreze totalul acumulat.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-pas-14",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_tablou",
  "type": "tf",
  "prompt": "Pentru <code>A: array[2..6] of Integer</code>, A[1] este un acces valid.",
  "answer": [
   "F"
  ],
  "explanation": "Primul indice valid este 2, deci A[1] este în afara domeniului. Fals.",
  "hint": "Verifică limita inferioară scrisă în declarația tabloului.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-15",
  "source": "Site profesoară · Date structurate în Pascal",
  "topic": "pas_tablou",
  "type": "numeric",
  "prompt": "Urmărește secvența și scrie valoarea afișată.",
  "code": "A[1] := 4; A[2] := 7; A[3] := 2;\nk := 0;\nfor i := 1 to 3 do\n  if A[i] mod 2 = 0 then k := k + A[i];\nWriteLn(k);",
  "answer": [
   "6"
  ],
  "explanation": "Se adună elementele pare: A[1] = 4 și A[3] = 2 (7 este impar) → k = 4 + 2 = 6.",
  "hint": "Testează restul împărțirii la 2 pentru fiecare element. În sumă intră numai valorile cu restul 0.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-ex",
  "source": "Site profesoară · Date structurate în Pascal (exemplu rezolvat)",
  "topic": "pas_fisiere",
  "type": "numeric",
  "prompt": "Ce scrie în fișierul F secvența de mai jos?",
  "code": "S := 'Sala 14';\nk := 0;\nfor i := 1 to Length(S) do\n  if (S[i] >= '0') and (S[i] <= '9') then k := k + 1;\nWriteLn(F, k);",
  "answer": [
   "2"
  ],
  "explanation": "Șirul 'Sala 14' conține cifrele 1 și 4 → k = 2, iar WriteLn(F, k) scrie 2 în fișier.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-pas-16",
  "source": "Site profesoară · Date structurate în Pascal · Problemă propusă",
  "topic": "pas_fisiere",
  "type": "open",
  "prompt": "Scrie un program care citește n denumiri de cluburi, apoi salvează în CLUBURI.TXT numărul n și câte o denumire pe linie.",
  "answer": [
   "program Cluburi;\nvar F: Text; n, i: Integer; S: String;\nbegin\n  ReadLn(n);\n  Assign(F, 'CLUBURI.TXT');\n  Rewrite(F);\n  WriteLn(F, n);\n  for i := 1 to n do\n  begin\n    ReadLn(S);\n    WriteLn(F, S);\n  end;\n  Close(F);\nend."
  ],
  "explanation": "Pașii: citește n → Assign → Rewrite → WriteLn(F, n) → în buclă ReadLn(S) și WriteLn(F, S) → Close(F). Testează programul în OnlineGDB.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-b01-01",
  "source": "Site profesoară · Coduri de produs și sisteme de numerație",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Un cod de produs are 20 de caractere dintr-un alfabet cu 26 de litere, 10 cifre și 6 semne. Câți biți sunt necesari pentru un caracter?",
  "answer": [
   "6"
  ],
  "explanation": "N = 26 + 10 + 6 = 42 caractere. 2<sup>5</sup> = 32 &lt; 42 ≤ 64 = 2<sup>6</sup> → 6 biți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b01-02",
  "source": "Site profesoară · Coduri de produs și sisteme de numerație",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Pentru 5120 de produse din exercițiul anterior, calculează volumul total al codurilor în KB.",
  "answer": [
   "75"
  ],
  "explanation": "Un cod: 20 × 6 = 120 biți. Total: 5120 × 120 = 614400 biți = 76800 B = 76800 ÷ 1024 = 75 KB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b01-03",
  "source": "Site profesoară · Coduri de produs și sisteme de numerație",
  "topic": "info_transmitere",
  "type": "short",
  "prompt": "Completează schema: Sursă → Codificator → ___ → Mediu fizic → Demodulator → Decodificator → Destinatar.",
  "answer": [
   "Modulator",
   "modulatorul"
  ],
  "explanation": "Modulatorul transformă cuvintele binare în semnale (modulate) transmise prin mediul fizic.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b01-04",
  "source": "Site profesoară · Coduri de produs și sisteme de numerație",
  "topic": "info_transmitere",
  "type": "short",
  "prompt": "Completează schema: Sursă → Codificator → Modulator → Mediu fizic → Demodulator → ___ → Destinatar.",
  "answer": [
   "Decodificator",
   "decodificatorul"
  ],
  "explanation": "După demodulare urmează decodificarea: decodificatorul transformă cuvintele binare în mesaje.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b01-05",
  "source": "Site profesoară · Coduri de produs și sisteme de numerație",
  "topic": "numeratie",
  "type": "multi",
  "prompt": "Alege numerele mai mari decât (674,5)<sub>8</sub>.",
  "options": [
   "(101101000,11)<sub>2</sub>",
   "(1BC,D)<sub>16</sub>",
   "(454,62)<sub>10</sub>"
  ],
  "answer": [
   "1,2"
  ],
  "explanation": "(674,5)<sub>8</sub> = 6·64 + 7·8 + 4 + 5/8 = 444,625.<br>(101101000,11)<sub>2</sub> = 360,75; (1BC,D)<sub>16</sub> = 444,8125; (454,62)<sub>10</sub>. Mai mari: ultimele două.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b01-06",
  "source": "Site profesoară · Coduri de produs și sisteme de numerație",
  "topic": "numeratie",
  "type": "short",
  "prompt": "Scrie în ordine descrescătoare cele mai mari două baze în care cifra 7 nu este admisă. Separă prin virgulă.",
  "answer": [
   "7,6",
   "7, 6",
   "7 6",
   "7;6"
  ],
  "explanation": "Cifra 7 e admisă doar în bazele b ≥ 8. Bazele în care nu e admisă sunt b ≤ 7; cele mai mari două: 7 și 6.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b01-07",
  "source": "Site profesoară · Coduri de produs și sisteme de numerație",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "O telecomandă are 52 de butoane codificate minimal cu lungime fixă. Câte apăsări reprezintă 3 Kbiți?",
  "answer": [
   "512"
  ],
  "explanation": "2<sup>5</sup> = 32 &lt; 52 ≤ 64 → 6 biți pe apăsare. 3 Kbiți = 3 × 1024 = 3072 biți → 3072 ÷ 6 = 512 apăsări.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b01-08",
  "source": "Site profesoară · Coduri de produs și sisteme de numerație",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Un buton este reprezentat printr-o imagine RGB de 384 × 384 pixeli cu 16 niveluri pe canal. Calculează dimensiunea în KB.",
  "answer": [
   "216"
  ],
  "explanation": "m = log<sub>2</sub>16 = 4 biți/canal → 12 biți/pixel.<br>I = 384 × 384 × 12 = 1769472 biți = 221184 B = 216 KB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b01-09",
  "source": "Site profesoară · Coduri de produs și sisteme de numerație",
  "topic": "numeratie",
  "type": "multi",
  "prompt": "Alege bazele care admit exact patru cifre impare.",
  "options": [
   "7",
   "8",
   "9",
   "10"
  ],
  "answer": [
   "1,2"
  ],
  "explanation": "Baza 7: 1, 3, 5 (trei). Baza 8: 1, 3, 5, 7 (patru). Baza 9: 1, 3, 5, 7 (patru). Baza 10: 1, 3, 5, 7, 9 (cinci). Răspuns: 8 și 9.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b01-10",
  "source": "Site profesoară · Coduri de produs și sisteme de numerație",
  "topic": "numeratie",
  "type": "match",
  "prompt": "Notează A = (5E,F)<sub>16</sub>, B = (123,625)<sub>10</sub>, C = (153,7)<sub>8</sub>. Ordonează descrescător: alege litera de pe fiecare loc.",
  "fields": [
   "Locul 1 (cel mai mare)",
   "Locul 2",
   "Locul 3 (cel mai mic)"
  ],
  "options": [
   "A",
   "B",
   "C"
  ],
  "answer": [
   "1,2,0"
  ],
  "explanation": "A = 5·16 + 14 + 15/16 = 94,9375; B = 123,625; C = 64 + 40 + 3 + 7/8 = 107,875.<br>Ordinea descrescătoare: B &gt; C &gt; A.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b02-01",
  "source": "Site profesoară · Aplicații Office și secvență video",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Cele 10 aplicații Office se codifică prin cuvinte binare distincte de lungime fixă. Care este lungimea minimă în biți?",
  "answer": [
   "4"
  ],
  "explanation": "2<sup>3</sup> = 8 &lt; 10 ≤ 16 = 2<sup>4</sup> → 4 biți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b02-02",
  "source": "Site profesoară · Aplicații Office și secvență video",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "Un clip RGB are 32 secunde, 24 cadre/s, 2048 × 2048 pixeli pe cadru și 256 niveluri pe fiecare canal. Câți GB ocupă fără compresie?",
  "answer": [
   "9"
  ],
  "explanation": "Un cadru: 2048 × 2048 × 3 × 8 biți = 12582912 B = 12 MB.<br>Clipul are 32 × 24 = 768 cadre → 768 × 12 = 9216 MB = 9 GB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b03-01",
  "source": "Site profesoară · Pictograme și coduri binare",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Șase pictograme distincte sunt codificate binar la lungime fixă. Câți biți sunt necesari cel puțin pentru una?",
  "answer": [
   "3"
  ],
  "explanation": "2<sup>2</sup> = 4 &lt; 6 ≤ 8 = 2<sup>3</sup> → 3 biți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b03-02",
  "source": "Site profesoară · Pictograme și coduri binare",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "O pictogramă RGB pătrată, cu 128 niveluri pe fiecare canal, ocupă 1701 biți. Câți pixeli are latura?",
  "answer": [
   "9"
  ],
  "explanation": "m = log<sub>2</sub>128 = 7 biți/canal → 21 biți/pixel. Aria = 1701 ÷ 21 = 81 pixeli → latura = √81 = 9 pixeli.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b03-03",
  "source": "Site profesoară · Pictograme și coduri binare",
  "topic": "info_codificare",
  "type": "mcq",
  "prompt": "Asociază cifrele romane I, V, X, L, D, C, M cu lungimea minimă a codului binar.",
  "options": [
   "a) 1",
   "b) 2",
   "c) 3",
   "d) 4"
  ],
  "answer": [
   "c"
  ],
  "explanation": "N = 7 simboluri. Alege cel mai mic m pentru care 2<sup>m</sup> ≥ 7 → m = 3.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b03-04",
  "source": "Site profesoară · Pictograme și coduri binare",
  "topic": "info_codificare",
  "type": "mcq",
  "prompt": "Asociază mulțimea {0, 1} cu lungimea minimă a codului binar.",
  "options": [
   "a) 1",
   "b) 2",
   "c) 3",
   "d) 4"
  ],
  "answer": [
   "a"
  ],
  "explanation": "N = 2 simboluri. Alege cel mai mic m pentru care 2<sup>m</sup> ≥ 2 → m = 1.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b03-05",
  "source": "Site profesoară · Pictograme și coduri binare",
  "topic": "info_codificare",
  "type": "mcq",
  "prompt": "Asociază cifrele hexazecimale cu lungimea minimă a codului binar.",
  "options": [
   "a) 1",
   "b) 2",
   "c) 3",
   "d) 4"
  ],
  "answer": [
   "d"
  ],
  "explanation": "N = 16 simboluri. Alege cel mai mic m pentru care 2<sup>m</sup> ≥ 16 → m = 4.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b03-06",
  "source": "Site profesoară · Pictograme și coduri binare",
  "topic": "info_codificare",
  "type": "tf",
  "prompt": "Codul ASCII standard are 8 poziții binare.",
  "answer": [
   "F"
  ],
  "explanation": "ASCII standard folosește 7 biți; în exercițiile BAC, ASCII extins este reprezentat pe 8 biți. Fals.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b04-01",
  "source": "Site profesoară · Panou de protecție și conversii",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Un panou are 26 de litere, 10 cifre și 4 taste funcționale. Câți biți ocupă 30 de mesaje dacă fiecare tastă are un cod binar distinct de lungime minimă egală?",
  "answer": [
   "180"
  ],
  "explanation": "26 + 10 + 4 = 40 de mesaje posibile → 2<sup>5</sup> &lt; 40 ≤ 2<sup>6</sup> → 6 biți pe apăsare. 30 × 6 = 180 biți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b04-02",
  "source": "Site profesoară · Panou de protecție și conversii",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "O siglă RGB de 512 × 512 pixeli ocupă 480 KB. Câte niveluri are fiecare canal dacă toate codurile sunt utilizate?",
  "answer": [
   "32"
  ],
  "explanation": "480 × 1024 × 8 = 3932160 biți; ÷ (512 × 512 × 3) = 5 biți pe canal → 2<sup>5</sup> = 32 niveluri.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b04-03",
  "source": "Site profesoară · Panou de protecție și conversii",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Asociază (567,3)<sub>8</sub> cu valoarea egală.",
  "options": [
   "a) (236,7)<sub>8</sub>",
   "b) (101011,11)<sub>2</sub>",
   "c) (375,375)<sub>10</sub>"
  ],
  "answer": [
   "c"
  ],
  "explanation": "5 × 64 + 6 × 8 + 7 + 3/8 = 375,375.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b04-04",
  "source": "Site profesoară · Panou de protecție și conversii",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Asociază (43,75)<sub>10</sub> cu valoarea egală.",
  "options": [
   "a) (236,7)<sub>8</sub>",
   "b) (101011,11)<sub>2</sub>",
   "c) (375,375)<sub>10</sub>"
  ],
  "answer": [
   "b"
  ],
  "explanation": "43 = 32 + 8 + 2 + 1 → 101011; 0,75 = 1/2 + 1/4 → ,11. Deci (101011,11)<sub>2</sub>.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b04-05",
  "source": "Site profesoară · Panou de protecție și conversii",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Asociază (10011110,111)<sub>2</sub> cu valoarea egală.",
  "options": [
   "a) (236,7)<sub>8</sub>",
   "b) (101011,11)<sub>2</sub>",
   "c) (375,375)<sub>10</sub>"
  ],
  "answer": [
   "a"
  ],
  "explanation": "Gruparea 010 011 110 , 111 dă (236,7)<sub>8</sub>.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b04-06",
  "source": "Site profesoară · Panou de protecție și conversii",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Asociază (2B,C)<sub>16</sub> cu valoarea egală.",
  "options": [
   "a) (236,7)<sub>8</sub>",
   "b) (101011,11)<sub>2</sub>",
   "c) (375,375)<sub>10</sub>"
  ],
  "answer": [
   "b"
  ],
  "explanation": "2B în binar este 0010 1011, iar C este 1100 → (101011,11)<sub>2</sub>.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b05-01",
  "source": "Site profesoară · Iris, stocare și codificare",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "O imagine monocromă a irisului are 512 × 512 pixeli și 128 niveluri de luminanță. Câți KB ocupă?",
  "answer": [
   "224"
  ],
  "explanation": "m = log<sub>2</sub>128 = 7 biți/pixel. I = 512 × 512 × 7 = 1835008 biți = 229376 B = 224 KB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b05-02",
  "source": "Site profesoară · Iris, stocare și codificare",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "24 GB sunt repartizați în mod egal pentru 3072 utilizatori. Câți MB revin unui utilizator?",
  "answer": [
   "8"
  ],
  "explanation": "24 GB = 24 × 1024 = 24576 MB; 24576 ÷ 3072 = 8 MB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b05-03",
  "source": "Site profesoară · Iris, stocare și codificare",
  "topic": "info_codificare",
  "type": "mcq",
  "prompt": "Alege codul alfanumeric.",
  "options": [
   "a) Aiken",
   "b) ASCII"
  ],
  "answer": [
   "b"
  ],
  "explanation": "ASCII include litere, cifre și alte simboluri (alfanumeric). Codul Aiken este numeric (cifre zecimale).",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b05-04",
  "source": "Site profesoară · Iris, stocare și codificare",
  "topic": "info_transmitere",
  "type": "mcq",
  "prompt": "Ce componentă transformă mesajele în cuvinte binare?",
  "options": [
   "a) Codificator",
   "b) Decodificator"
  ],
  "answer": [
   "a"
  ],
  "explanation": "Codificatorul transformă mesajele în cuvinte binare; decodificatorul efectuează operația inversă.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b06-01",
  "source": "Site profesoară · BAC 2026 · Sesiunea de bază",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Un cod are 16 simboluri dintr-un alfabet de 32 de semne, codificat binar la lungime minimă egală. Câte coduri complete încap în 12 KB?",
  "answer": [
   "1228"
  ],
  "explanation": "log<sub>2</sub>32 = 5 biți/simbol → un cod ocupă 16 × 5 = 80 biți.<br>12 KB = 12 × 1024 × 8 = 98304 biți; 98304 ÷ 80 = 1228,8 → 1228 coduri complete (partea întreagă).",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b06-02",
  "source": "Site profesoară · BAC 2026 · Sesiunea de bază",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "Un tutorial de 32 minute rulează la 25 cadre/s, cu aproximativ 8 Mbiți pe cadru. Câți Gbiți conține?",
  "answer": [
   "375"
  ],
  "explanation": "Cadre: 32 × 60 × 25 = 48000. Volum: 48000 × 8 = 384000 Mbiți ÷ 1024 = 375 Gbiți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b06-03",
  "source": "Site profesoară · BAC 2026 · Sesiunea de bază",
  "topic": "info_codificare",
  "type": "tf",
  "prompt": "Codurile ASCII extinse sunt 10-poziționale.",
  "answer": [
   "F"
  ],
  "explanation": "Codurile ASCII extinse folosesc 8 biți (8-poziționale). Fals.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b06-04",
  "source": "Site profesoară · BAC 2026 · Sesiunea de bază",
  "topic": "numeratie",
  "type": "match",
  "prompt": "Ordonează descrescător A = (43,5)<sub>16</sub>, B = (1100100,011)<sub>2</sub>, C = (38,125)<sub>10</sub> și D = (47,25)<sub>8</sub>. Alege litera de pe fiecare loc.",
  "fields": [
   "Locul 1 (cel mai mare)",
   "Locul 2",
   "Locul 3",
   "Locul 4 (cel mai mic)"
  ],
  "options": [
   "A",
   "B",
   "C",
   "D"
  ],
  "answer": [
   "1,0,3,2"
  ],
  "explanation": "A = 4·16 + 3 + 5/16 = 67,3125; B = 64 + 32 + 4 + 0,375 = 100,375; C = 38,125; D = 4·8 + 7 + 2/8 + 5/64 = 39,328125.<br>Ordinea descrescătoare: B &gt; A &gt; D &gt; C.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b07-01",
  "source": "Site profesoară · Terminalul de la ghișeu",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Un număr de ordine se memorează pe 8 biți. Numerotarea bonurilor începe la 1. Care este numărul maxim de bonuri pe zi la un ghișeu?",
  "answer": [
   "255"
  ],
  "explanation": "Pe 8 biți se reprezintă 2<sup>8</sup> = 256 valori: 0–255. Cu numerotare de la 1 sunt emise cel mult 255 de bonuri.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b07-02",
  "source": "Site profesoară · Terminalul de la ghișeu",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Se păstrează câte un octet pentru fiecare bon. La 255 de bonuri pe zi per ghișeu, cât ocupă datele pentru 16 ghișee în 256 de zile, în KB?",
  "answer": [
   "1020"
  ],
  "explanation": "255 × 16 × 256 = 1044480 B; ÷ 1024 = 1020 KB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b07-03",
  "source": "Site profesoară · Terminalul de la ghișeu",
  "topic": "info_imagine",
  "type": "mcq",
  "prompt": "O fotografie ocupă inițial 45 MB și după schimbarea modului de culoare ocupă 15 MB. Dimensiunile și biții pe canal rămân aceiași. În ce mod era inițial?",
  "options": [
   "a) Color",
   "b) Monocrom"
  ],
  "answer": [
   "a"
  ],
  "explanation": "45 ÷ 15 = 3 → inițial erau 3 canale: imaginea era color (RGB), apoi a devenit monocromă.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b07-04",
  "source": "Site profesoară · Terminalul de la ghișeu",
  "topic": "info_transmitere",
  "type": "mcq",
  "prompt": "Alege rolul decodificatorului.",
  "options": [
   "a) Transformă cuvintele binare în mesaje",
   "b) Transformă mesajele în cuvinte binare",
   "c) Transformă cuvintele binare în semnale continue"
  ],
  "answer": [
   "a"
  ],
  "explanation": "Decodificarea reconstituie mesajul: decodificatorul transformă cuvintele binare în mesaje.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b07-05",
  "source": "Site profesoară · Terminalul de la ghișeu",
  "topic": "info_transmitere",
  "type": "mcq",
  "prompt": "Alege rolul modulatorului.",
  "options": [
   "a) Transformă cuvintele binare în mesaje",
   "b) Transformă cuvintele binare în semnale continue"
  ],
  "answer": [
   "b"
  ],
  "explanation": "Modulatorul transformă cuvintele binare în semnale continue, transmise prin mediul fizic.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b08-01",
  "source": "Site profesoară · Cartea cu povești și coperta RGB",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "O carte are 20 pagini, câte 32 rânduri de 56 de caractere. Fiecare caracter ocupă un octet. Câți KB ocupă textul?",
  "answer": [
   "35"
  ],
  "explanation": "20 × 32 × 56 = 35840 caractere = 35840 B; ÷ 1024 = 35 KB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b08-02",
  "source": "Site profesoară · Cartea cu povești și coperta RGB",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Coperta RGB are 3072 × 2048 pixeli și 32 niveluri pe canal. Câți Mbiți ocupă?",
  "answer": [
   "90"
  ],
  "explanation": "log<sub>2</sub>32 = 5 biți/canal → 15 biți/pixel. 3072 × 2048 × 15 = 94371840 biți ÷ 2<sup>20</sup> = 90 Mbiți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b08-03",
  "source": "Site profesoară · Cartea cu povești și coperta RGB",
  "topic": "numeratie",
  "type": "multi",
  "prompt": "Bifează cele două numere scrise corect.",
  "options": [
   "(F5,2G)<sub>16</sub>",
   "(953,47)<sub>10</sub>",
   "(296,75)<sub>8</sub>",
   "(2012,21)<sub>3</sub>"
  ],
  "answer": [
   "1,3"
  ],
  "explanation": "G nu este cifră în baza 16, iar 9 nu este cifră în baza 8. Corecte: (953,47)<sub>10</sub> și (2012,21)<sub>3</sub>.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b08-04",
  "source": "Site profesoară · Cartea cu povești și coperta RGB",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Compară (5EB,7)<sub>16</sub> și (10111101011,101)<sub>2</sub>. Alege semnul dintre ele.",
  "options": [
   "a) &lt;",
   "b) =",
   "c) &gt;"
  ],
  "answer": [
   "a"
  ],
  "explanation": "Părțile întregi coincid: 5EB<sub>16</sub> = 1515 = 10111101011<sub>2</sub>. Fracțiile: 7/16 = 0,4375 &lt; 0,101<sub>2</sub> = 5/8 = 0,625. Semnul: &lt;.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b08-05",
  "source": "Site profesoară · Cartea cu povești și coperta RGB",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Compară (634,65)<sub>8</sub> și (19C,D4)<sub>16</sub>. Alege semnul dintre ele.",
  "options": [
   "a) &lt;",
   "b) =",
   "c) &gt;"
  ],
  "answer": [
   "b"
  ],
  "explanation": "Ambele valori sunt 412,828125 în baza 10: 6·64 + 3·8 + 4 + 6/8 + 5/64 și 256 + 9·16 + 12 + 13/16 + 4/256.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b08-06",
  "source": "Site profesoară · Cartea cu povești și coperta RGB",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Compară (185,25)<sub>10</sub> și (253,6)<sub>8</sub>. Alege semnul dintre ele.",
  "options": [
   "a) &lt;",
   "b) =",
   "c) &gt;"
  ],
  "answer": [
   "c"
  ],
  "explanation": "(253,6)<sub>8</sub> = 2·64 + 5·8 + 3 + 6/8 = 171,75 &lt; 185,25. Semnul: &gt;.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b09-01",
  "source": "Site profesoară · Satelitul meteorologic",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "O imagine monocromă măsoară 32 × 16 cm, cu 128 pixeli/cm pe fiecare axă și 64 niveluri de luminanță. Câți MB ocupă?",
  "answer": [
   "6"
  ],
  "explanation": "Raster: 32 × 128 = 4096 și 16 × 128 = 2048 pixeli. m = log<sub>2</sub>64 = 6 biți.<br>I = 4096 × 2048 × 6 = 50331648 biți = 6291456 B = 6 MB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b09-02",
  "source": "Site profesoară · Satelitul meteorologic",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "Un clip RGB de 32 s are 16 cadre/s, 2048 × 1024 pixeli pe cadru și 256 niveluri pe canal. Câți GB ocupă?",
  "answer": [
   "3"
  ],
  "explanation": "Un cadru: 2048 × 1024 × 24 biți = 6 MB. 32 × 16 = 512 cadre × 6 MB = 3072 MB ÷ 1024 = 3 GB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b09-03",
  "source": "Site profesoară · Satelitul meteorologic",
  "topic": "info_codificare",
  "type": "mcq",
  "prompt": "Câte mesaje distincte pot fi codificate cu 6 poziții binare?",
  "options": [
   "a) 64",
   "b) 65",
   "c) 66"
  ],
  "answer": [
   "a"
  ],
  "explanation": "2<sup>6</sup> = 64.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b10-01",
  "source": "Site profesoară · Alfabetul Braille și codul Gray",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Alfabetul Braille oferă 63 de combinații codificate distinct cu lungime binară minimă egală. Câți KB ocupă 4096 de combinații?",
  "answer": [
   "3"
  ],
  "explanation": "2<sup>5</sup> &lt; 63 ≤ 2<sup>6</sup> → 6 biți pe combinație. 4096 × 6 = 24576 biți = 3072 B = 3 KB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b10-02",
  "source": "Site profesoară · Alfabetul Braille și codul Gray",
  "topic": "info_codificare",
  "type": "mcq",
  "prompt": "Cele 28 de poziții binare codifică o secvență de cifre zecimale în ASCII extins sau Gray pe 4 biți. Care cod a fost folosit?",
  "options": [
   "a) ASCII extins",
   "b) Gray"
  ],
  "answer": [
   "b"
  ],
  "explanation": "28 este multiplu de 4 (28 = 7 × 4), dar nu de 8 → codul Gray pe 4 biți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b10-03",
  "source": "Site profesoară · Alfabetul Braille și codul Gray",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "În condițiile exercițiului precedent, câte cifre zecimale au fost codificate?",
  "answer": [
   "7"
  ],
  "explanation": "28 ÷ 4 = 7 cifre.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b10-04",
  "source": "Site profesoară · Alfabetul Braille și codul Gray",
  "topic": "numeratie",
  "type": "short",
  "prompt": "Scrie cele mai mici două baze care admit cifra 8, în ordine crescătoare și separate prin virgulă.",
  "answer": [
   "9,10",
   "9, 10",
   "9 10",
   "9;10"
  ],
  "explanation": "În baza b sunt admise cifre de la 0 la b−1. Cifra 8 cere b − 1 ≥ 8, adică b ≥ 9 → 9 și 10.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b10-05",
  "source": "Site profesoară · Alfabetul Braille și codul Gray",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Compară (5604,73)<sub>8</sub> și (B84,FC)<sub>16</sub>. Alege semnul dintre ele.",
  "options": [
   "a) &lt;",
   "b) =",
   "c) &gt;"
  ],
  "answer": [
   "a"
  ],
  "explanation": "Partea întreagă este 2948 în ambele cazuri. Fracțiile: 7/8 + 3/64 = 0,921875 &lt; 15/16 + 12/256 = 0,984375.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b10-06",
  "source": "Site profesoară · Alfabetul Braille și codul Gray",
  "topic": "numeratie",
  "type": "numeric",
  "prompt": "Transformă (567,4)<sub>8</sub> în baza 10.",
  "answer": [
   "375.5"
  ],
  "explanation": "5 × 64 + 6 × 8 + 7 + 4/8 = 320 + 48 + 7 + 0,5 = 375,5.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b11-01",
  "source": "Site profesoară · Echipa sportivă și conferința",
  "topic": "info_codificare",
  "type": "multi",
  "prompt": "Numele elevilor unei echipe necesită coduri binare de lungime minimă egală cu 4 biți. Bifează cele două mărimi posibile ale echipei.",
  "options": [
   "4",
   "8",
   "10",
   "14",
   "20"
  ],
  "answer": [
   "2,3"
  ],
  "explanation": "Exact 4 biți: 2<sup>3</sup> = 8 &lt; N ≤ 16 → echipa are între 9 și 16 elevi: 10 și 14.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b11-02",
  "source": "Site profesoară · Echipa sportivă și conferința",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "Fiecare clasă a prezentat un film monocrom de 2 minute, cu 25 cadre/s, 512 × 512 pixeli pe cadru și 256 niveluri de luminanță. Toate filmele ocupă 7500 MB. Câte clase au participat?",
  "answer": [
   "10"
  ],
  "explanation": "Un cadru: 512 × 512 × 8 biți = 262144 B = 0,25 MB. Un film: 2 × 60 × 25 = 3000 cadre × 0,25 = 750 MB. 7500 ÷ 750 = 10 clase.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b11-03",
  "source": "Site profesoară · Echipa sportivă și conferința",
  "topic": "info_imagine",
  "type": "mcq",
  "prompt": "Descompunerea imaginii în pixeli este o discretizare în…",
  "options": [
   "a) timp",
   "b) valoare",
   "c) spațiu"
  ],
  "answer": [
   "c"
  ],
  "explanation": "Fiecare pixel corespunde unei regiuni din imagine → discretizare în spațiu.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b11-04",
  "source": "Site profesoară · Echipa sportivă și conferința",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "În ce bază dintre cele propuse numărul (321) este valid și reprezintă o valoare pară?",
  "options": [
   "a) 2",
   "b) 3",
   "c) 4",
   "d) 5",
   "e) 8"
  ],
  "answer": [
   "d"
  ],
  "explanation": "Cifra 3 cere baza ≥ 4. Baza 4: 3·16 + 2·4 + 1 = 57 (impar). Baza 5: 3·25 + 2·5 + 1 = 86 (par). Baza 8: 209 (impar). Răspuns: 5.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b11-05",
  "source": "Site profesoară · Echipa sportivă și conferința",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Compară (5F8,D)<sub>16</sub> și (10111111000,11)<sub>2</sub>. Alege semnul dintre ele.",
  "options": [
   "a) &lt;",
   "b) =",
   "c) &gt;"
  ],
  "answer": [
   "c"
  ],
  "explanation": "Părțile întregi sunt egale (1528). D/16 = 0,8125 &gt; 0,11<sub>2</sub> = 0,75.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b11-06",
  "source": "Site profesoară · Echipa sportivă și conferința",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Compară (110111010001,1)<sub>2</sub> și (6723,4)<sub>8</sub>. Alege semnul dintre ele.",
  "options": [
   "a) &lt;",
   "b) =",
   "c) &gt;"
  ],
  "answer": [
   "a"
  ],
  "explanation": "Valorile sunt 3537,5 și 3539,5.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b11-07",
  "source": "Site profesoară · Echipa sportivă și conferința",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Compară (47,25)<sub>10</sub> și (101111,01)<sub>2</sub>. Alege semnul dintre ele.",
  "options": [
   "a) &lt;",
   "b) =",
   "c) &gt;"
  ],
  "answer": [
   "b"
  ],
  "explanation": "Ambele valori sunt 47,25 (32 + 8 + 4 + 2 + 1 + 1/4).",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b12-01",
  "source": "Site profesoară · Simboluri matematice și coduri uzuale",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Un editor folosește 18 simboluri matematice distincte. Care este lungimea minimă, în biți, a codurilor binare de lungime egală?",
  "answer": [
   "5"
  ],
  "explanation": "2<sup>4</sup> = 16 &lt; 18 ≤ 32 = 2<sup>5</sup> → 5 biți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b12-02",
  "source": "Site profesoară · Simboluri matematice și coduri uzuale",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Fiecare dintre cele 18 simboluri este o imagine monocromă de 48 × 64 pixeli cu 256 niveluri de luminanță. Câți KB ocupă toate imaginile?",
  "answer": [
   "54"
  ],
  "explanation": "log<sub>2</sub>256 = 8 biți = 1 B pe pixel. 18 × 48 × 64 = 55296 B ÷ 1024 = 54 KB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b12-03",
  "source": "Site profesoară · Simboluri matematice și coduri uzuale",
  "topic": "info_codificare",
  "type": "mcq",
  "prompt": "Asociază codul numeric direct al unei cifre zecimale cu numărul de biți corespunzător.",
  "options": [
   "a) 4",
   "b) 7",
   "c) 8"
  ],
  "answer": [
   "a"
  ],
  "explanation": "O cifră zecimală se reprezintă pe 4 biți în codul numeric direct.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b12-04",
  "source": "Site profesoară · Simboluri matematice și coduri uzuale",
  "topic": "info_codificare",
  "type": "mcq",
  "prompt": "Asociază codul ASCII extins cu numărul de biți pentru un caracter.",
  "options": [
   "a) 4",
   "b) 7",
   "c) 8"
  ],
  "answer": [
   "c"
  ],
  "explanation": "În ASCII extins un caracter ocupă un octet = 8 biți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b13-01",
  "source": "Site profesoară · Enciclopedia munților și coduri meteo",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "O enciclopedie are 14 imagini distincte. Câți biți trebuie să aibă minimal fiecare cod binar de lungime fixă?",
  "answer": [
   "4"
  ],
  "explanation": "2<sup>3</sup> = 8 &lt; 14 ≤ 16 = 2<sup>4</sup> → 4 biți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b13-02",
  "source": "Site profesoară · Enciclopedia munților și coduri meteo",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "Un clip RGB de 128 secunde are 32 cadre/s, 2048 × 1024 pixeli pe cadru și 256 de niveluri pe canal. Câți GB ocupă fără compresie?",
  "answer": [
   "24"
  ],
  "explanation": "Un cadru: 2048 × 1024 × 3 × 8 biți = 6 MB. 128 × 32 = 4096 cadre × 6 MB = 24576 MB ÷ 1024 = 24 GB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b13-03",
  "source": "Site profesoară · Enciclopedia munților și coduri meteo",
  "topic": "info_codificare",
  "type": "open",
  "prompt": "Atribuie câte un cod de 4 biți, în ordine, simbolurilor: soare cu nori, ninsoare, soare, vânt cu ninsoare. Scrie patru coduri distincte separate prin spații.",
  "answer": [
   "0000 0001 0010 0011"
  ],
  "explanation": "Orice patru coduri binare distincte, fiecare de exact 4 biți, sunt corecte (de exemplu 0000, 0001, 0010, 0011). Verifică: fiecare cod are 4 cifre 0/1 și niciun cod nu se repetă.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-b14-01",
  "source": "Site profesoară · Covoare tradiționale și comparații",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "La o expoziție sunt 80 de covoare. Fiecare primește un cod binar distinct de lungime minimă egală. Câți octeți ocupă toate codurile, memorate consecutiv?",
  "answer": [
   "70"
  ],
  "explanation": "2<sup>6</sup> = 64 &lt; 80 ≤ 128 = 2<sup>7</sup> → 7 biți pe cod. 80 × 7 = 560 biți ÷ 8 = 70 B.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b14-02",
  "source": "Site profesoară · Covoare tradiționale și comparații",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Fotografia monocromă a unui covor are 2048 × 768 pixeli și 64 de niveluri. Câți Mbiți ocupă?",
  "answer": [
   "9"
  ],
  "explanation": "log<sub>2</sub>64 = 6 biți. 2048 × 768 × 6 = 9437184 biți ÷ 2<sup>20</sup> = 9 Mbiți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b14-03",
  "source": "Site profesoară · Covoare tradiționale și comparații",
  "topic": "numeratie",
  "type": "tf",
  "prompt": "Adevărat sau fals: (237,64)<sub>8</sub> &gt; (9F,D7)<sub>16</sub>.",
  "answer": [
   "F"
  ],
  "explanation": "(237,64)<sub>8</sub> = 159,8125; (9F,D7)<sub>16</sub> = 159,83984375. 159,8125 &lt; 159,83984375 → Fals.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b14-04",
  "source": "Site profesoară · Covoare tradiționale și comparații",
  "topic": "numeratie",
  "type": "tf",
  "prompt": "Adevărat sau fals: (71,25)<sub>10</sub> &lt; (1000111,01)<sub>2</sub>.",
  "answer": [
   "F"
  ],
  "explanation": "Ambele valori sunt 71,25 (sunt egale), deci „&lt;” este fals.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b15-01",
  "source": "Site profesoară · Proiectul STEM și figurile geometrice",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Un proiect folosește 6 tipuri de figuri geometrice. Câți biți sunt necesari minimal pentru a le codifica distinct la lungime egală?",
  "answer": [
   "3"
  ],
  "explanation": "2<sup>2</sup> = 4 &lt; 6 ≤ 8 = 2<sup>3</sup> → 3 biți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b15-02",
  "source": "Site profesoară · Proiectul STEM și figurile geometrice",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "Un proiect conține 2048 de figuri, fiecare stocată pe 8 biți. Câți KB ocupă?",
  "answer": [
   "2"
  ],
  "explanation": "2048 × 8 biți = 2048 B ÷ 1024 = 2 KB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b15-03",
  "source": "Site profesoară · Proiectul STEM și figurile geometrice",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "O imagine monocromă de 20 × 10 pixeli ocupă 100 B. Câte niveluri de luminanță pot fi reprezentate dacă se utilizează toate codurile?",
  "answer": [
   "16"
  ],
  "explanation": "100 × 8 = 800 biți ÷ (20 × 10) = 4 biți/pixel → 2<sup>4</sup> = 16 niveluri.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b16-01",
  "source": "Site profesoară · Modele de tricotat și numere echivalente",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Pentru 53 de modele se folosesc coduri distincte de 6 biți. Câte coduri rămân libere?",
  "answer": [
   "11"
  ],
  "explanation": "2<sup>6</sup> − 53 = 64 − 53 = 11.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b16-02",
  "source": "Site profesoară · Modele de tricotat și numere echivalente",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "O fotografie RGB are 128 × 128 pixeli și 32 niveluri de luminanță pe fiecare canal. Câți KB ocupă?",
  "answer": [
   "30"
  ],
  "explanation": "log<sub>2</sub>32 = 5 biți/canal → 15 biți/pixel. 128 × 128 × 15 = 245760 biți = 30720 B = 30 KB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b16-03",
  "source": "Site profesoară · Modele de tricotat și numere echivalente",
  "topic": "info_codificare",
  "type": "mcq",
  "prompt": "Alege codul alfanumeric care reprezintă un caracter pe 8 biți.",
  "options": [
   "a) Cod numeric direct",
   "b) ASCII extins",
   "c) Cod Gray pe 4 biți"
  ],
  "answer": [
   "b"
  ],
  "explanation": "ASCII extins: un caracter pe 8 biți. Codurile numerice direct și Gray ale unei cifre folosesc 4 biți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b16-04",
  "source": "Site profesoară · Modele de tricotat și numere echivalente",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Asociază (153,2)<sub>8</sub> cu valoarea egală.",
  "options": [
   "a) (174,6)<sub>8</sub>",
   "b) (1011010,101)<sub>2</sub>",
   "c) (107,25)<sub>10</sub>",
   "d) (1011010,11)<sub>2</sub>"
  ],
  "answer": [
   "c"
  ],
  "explanation": "64 + 40 + 3 + 2/8 = 107,25.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b16-05",
  "source": "Site profesoară · Modele de tricotat și numere echivalente",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Asociază (124,75)<sub>10</sub> cu valoarea egală.",
  "options": [
   "a) (174,6)<sub>8</sub>",
   "b) (1011010,101)<sub>2</sub>",
   "c) (107,25)<sub>10</sub>",
   "d) (1011010,11)<sub>2</sub>"
  ],
  "answer": [
   "a"
  ],
  "explanation": "(174,6)<sub>8</sub> = 64 + 56 + 4 + 6/8 = 124,75.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b16-06",
  "source": "Site profesoară · Modele de tricotat și numere echivalente",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Asociază (5A,C)<sub>16</sub> cu valoarea egală.",
  "options": [
   "a) (174,6)<sub>8</sub>",
   "b) (1011010,101)<sub>2</sub>",
   "c) (107,25)<sub>10</sub>",
   "d) (1011010,11)<sub>2</sub>"
  ],
  "answer": [
   "d"
  ],
  "explanation": "5A în binar este 0101 1010, iar C este 1100 → (1011010,11)<sub>2</sub>. Atenție la capcana (1011010,101)<sub>2</sub> = 90,625 ≠ 90,75.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b17-01",
  "source": "Site profesoară · Instrumente muzicale și codul Gray",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "20 de cartonașe distincte primesc coduri binare de lungime fixă. Care este lungimea minimă în biți?",
  "answer": [
   "5"
  ],
  "explanation": "2<sup>4</sup> = 16 &lt; 20 ≤ 32 = 2<sup>5</sup> → 5 biți.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b17-02",
  "source": "Site profesoară · Instrumente muzicale și codul Gray",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "O secvență RGB durează 64 secunde și rulează la 24 cadre/s. Un cadru are 2048 × 1024 pixeli și 256 niveluri pe canal. Câți GB ocupă secvența?",
  "answer": [
   "9"
  ],
  "explanation": "Un cadru: 2048 × 1024 × 24 biți = 6 MB. 64 × 24 = 1536 cadre × 6 MB = 9216 MB ÷ 1024 = 9 GB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b17-03",
  "source": "Site profesoară · Instrumente muzicale și codul Gray",
  "topic": "info_codificare",
  "type": "short",
  "prompt": "Codifică 1991 în codul Gray (tabelul de mai jos). Poți separa grupurile prin spații.",
  "code": "Cifra:  0     1     2     3     4     5     6     7     8     9\nGray:  0000  0001  0011  0010  0110  0111  0101  0100  1100  1101",
  "answer": [
   "0001 1101 1101 0001",
   "0001110111010001",
   "0001,1101,1101,0001",
   "0001, 1101, 1101, 0001"
  ],
  "explanation": "Fiecare cifră zecimală se înlocuiește cu grupul de 4 biți din tabel: 1 → 0001, 9 → 1101, 9 → 1101, 1 → 0001.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-b17-04",
  "source": "Site profesoară · Instrumente muzicale și codul Gray",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Decodifică mesajul Gray 0011 0000 0011 0111 (tabelul de mai jos).",
  "code": "Cifra:  0     1     2     3     4     5     6     7     8     9\nGray:  0000  0001  0011  0010  0110  0111  0101  0100  1100  1101",
  "answer": [
   "2025"
  ],
  "explanation": "Grupurile corespund cifrelor: 0011 → 2, 0000 → 0, 0011 → 2, 0111 → 5. Răspuns: 2025.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-b18-01",
  "source": "Site profesoară · Expoziția de pictură și baza necunoscută",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Numele elevilor sunt codificate distinct pe 7 biți. Dacă rămân 30 de coduri libere, câți elevi participă?",
  "answer": [
   "98"
  ],
  "explanation": "2<sup>7</sup> − 30 = 128 − 30 = 98 elevi.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b18-02",
  "source": "Site profesoară · Expoziția de pictură și baza necunoscută",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "O imagine RGB de 128 × 256 pixeli ocupă 60 KB. Câte niveluri au fost folosite pe fiecare canal, dacă se utilizează toate codurile?",
  "answer": [
   "32"
  ],
  "explanation": "60 × 1024 × 8 = 491520 biți ÷ (128 × 256 × 3) = 5 biți/canal → 2<sup>5</sup> = 32 niveluri.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b18-03",
  "source": "Site profesoară · Expoziția de pictură și baza necunoscută",
  "topic": "numeratie",
  "type": "numeric",
  "prompt": "Transformă (53,25)<sub>10</sub> în baza 2. Scrie numai cifrele și virgula.",
  "answer": [
   "110101.01"
  ],
  "explanation": "53 = 32 + 16 + 4 + 1 → 110101; 0,25 = 2<sup>−2</sup> → ,01. Răspuns: (110101,01)<sub>2</sub>.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b18-04",
  "source": "Site profesoară · Expoziția de pictură și baza necunoscută",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "În ce bază x este adevărată egalitatea (532,3)<sub>x</sub> = (15A,6)<sub>16</sub>?",
  "options": [
   "a) 2",
   "b) 3",
   "c) 8",
   "d) 16"
  ],
  "answer": [
   "c"
  ],
  "explanation": "(15A,6)<sub>16</sub> = 256 + 80 + 10 + 6/16 = 346,375. Pentru x = 8: 5·64 + 3·8 + 2 + 3/8 = 346,375. Răspuns: 8.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b19-01",
  "source": "Site profesoară · Avatarul și codul numeric direct",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Un avatar RGB are 64 × 64 pixeli și 256 niveluri de luminanță pe fiecare canal. Câți KB ocupă?",
  "answer": [
   "12"
  ],
  "explanation": "8 biți/canal → 24 biți/pixel. 64 × 64 × 24 = 98304 biți = 12288 B = 12 KB.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b19-02",
  "source": "Site profesoară · Avatarul și codul numeric direct",
  "topic": "info_cantitate",
  "type": "numeric",
  "prompt": "O sursă emite în total 4096 biți, iar fiecare mesaj ocupă 128 biți. Câte mesaje a emis?",
  "answer": [
   "32"
  ],
  "explanation": "4096 ÷ 128 = 32 mesaje.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b19-03",
  "source": "Site profesoară · Avatarul și codul numeric direct",
  "topic": "info_codificare",
  "type": "short",
  "prompt": "Codifică 1457 în codul numeric direct (tabelul de mai jos). Poți separa grupurile prin spații.",
  "code": "Cifra:   0     1     2     3     4     5     6     7     8     9\nDirect: 0000  0001  0010  0011  0100  0101  0110  0111  1000  1001",
  "answer": [
   "0001 0100 0101 0111",
   "0001010001010111",
   "0001,0100,0101,0111",
   "0001, 0100, 0101, 0111"
  ],
  "explanation": "Înlocuiește fiecare cifră cu reprezentarea ei binară pe patru biți: 1 → 0001, 4 → 0100, 5 → 0101, 7 → 0111.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-b19-04",
  "source": "Site profesoară · Avatarul și codul numeric direct",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Decodifică mesajul numeric direct 0001 0101 0000 0100 (tabelul de mai jos).",
  "code": "Cifra:   0     1     2     3     4     5     6     7     8     9\nDirect: 0000  0001  0010  0011  0100  0101  0110  0111  1000  1001",
  "answer": [
   "1504"
  ],
  "explanation": "Grupurile corespund cifrelor 1, 5, 0 și 4. Răspuns: 1504.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-b19-05",
  "source": "Site profesoară · Avatarul și codul numeric direct",
  "topic": "info_notiuni",
  "type": "mcq",
  "prompt": "Asociază noțiunea „Alfabet” cu definiția ei.",
  "options": [
   "a) Un șir finit de semne",
   "b) O mulțime de semne ordonate liniar",
   "c) Regula de transformare a mesajelor în cuvinte",
   "d) O știre sau o comunicare verbală ori scrisă"
  ],
  "answer": [
   "b"
  ],
  "explanation": "Alfabet: o mulțime de semne ordonate liniar. („Un șir finit de semne” este definiția cuvântului.)",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b19-06",
  "source": "Site profesoară · Avatarul și codul numeric direct",
  "topic": "info_notiuni",
  "type": "mcq",
  "prompt": "Asociază noțiunea „Informație” cu definiția ei.",
  "options": [
   "a) Un șir finit de semne",
   "b) O mulțime de semne ordonate liniar",
   "c) Regula de transformare a mesajelor în cuvinte",
   "d) O știre sau o comunicare verbală ori scrisă"
  ],
  "answer": [
   "d"
  ],
  "explanation": "Informație: o știre sau o comunicare verbală ori scrisă. („Un șir finit de semne” este definiția cuvântului.)",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-b19-07",
  "source": "Site profesoară · Avatarul și codul numeric direct",
  "topic": "info_notiuni",
  "type": "mcq",
  "prompt": "Asociază noțiunea „Cod” cu definiția ei.",
  "options": [
   "a) Un șir finit de semne",
   "b) O mulțime de semne ordonate liniar",
   "c) Regula de transformare a mesajelor în cuvinte",
   "d) O știre sau o comunicare verbală ori scrisă"
  ],
  "answer": [
   "c"
  ],
  "explanation": "Cod: regula de transformare a mesajelor în cuvinte. („Un șir finit de semne” este definiția cuvântului.)",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-fis-01",
  "source": "Site profesoară · Probleme cu fișiere text",
  "topic": "pas_fisiere",
  "type": "open",
  "prompt": "<b>Bilete la cinema.</b> La fiecare dintre cele n proiecții se vând bilete pentru adulți la x lei și bilete pentru copii la y lei. Determinați suma totală încasată și numărul total de spectatori.<br><b>Intrare.</b> Prima linie din <code>cinema.txt</code> conține trei întregi separați prin spațiu, <code>n x y</code>, cu 1 ≤ n ≤ 100. Pe fiecare dintre următoarele n linii se află numărul de adulți și numărul de copii de la o proiecție, ca două numere întregi separate prin spațiu.<br><b>Ieșire (pe ecran).</b> Încasarea totală, apoi numărul total de spectatori, pe linii separate.<br>Rezolvă în Pascal, fără funcții proprii.",
  "code": "cinema.txt:\n3 80 50\n12 8\n10 15\n6 9\n\nEcran:\n3840\n60",
  "answer": [
   "program BileteCinema;\nvar\n  f: Text;\n  n, i: Integer;\n  x, y, adulti, copii: Int64;\n  totalIncasari, totalSpectatori: Int64;\nbegin\n  Assign(f, 'cinema.txt');\n  Reset(f);\n  ReadLn(f, n, x, y);\n  totalIncasari := 0;\n  totalSpectatori := 0;\n\n  for i := 1 to n do\n  begin\n    ReadLn(f, adulti, copii);\n    totalIncasari := totalIncasari + adulti * x + copii * y;\n    totalSpectatori := totalSpectatori + adulti + copii;\n  end;\n\n  Close(f);\n  WriteLn(totalIncasari);\n  WriteLn(totalSpectatori);\nend."
  ],
  "explanation": "La fiecare proiecție, adunăm încasarea adulți × x + copii × y și numărăm ambele categorii de spectatori. În exemplu, 28 × 80 + 32 × 50 = 3840 lei, iar 28 + 32 = 60 de spectatori.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-fis-02",
  "source": "Site profesoară · Probleme cu fișiere text",
  "topic": "pas_fisiere",
  "type": "open",
  "prompt": "<b>Livrări de colete.</b> O firmă efectuează n curse. Livrarea unui colet mic costă x lei, iar livrarea unui colet mare costă y lei. Determinați suma totală încasată și numărul total de colete mari.<br><b>Intrare.</b> Prima linie din <code>colete.txt</code> conține trei întregi separați prin spațiu, <code>n x y</code>, cu 1 ≤ n ≤ 100. Pe fiecare dintre următoarele n linii se află numărul de colete mici și numărul de colete mari dintr-o cursă, ca două numere întregi separate prin spațiu.<br><b>Ieșire (pe ecran).</b> Încasarea totală, apoi numărul de colete mari, pe linii separate.<br>Rezolvă în Pascal, fără funcții proprii.",
  "code": "colete.txt:\n3 25 40\n6 3\n4 5\n2 1\n\nEcran:\n660\n9",
  "answer": [
   "program LivrariColete;\nvar\n  f: Text;\n  n, i: Integer;\n  x, y, coleteMici, coleteMari: Int64;\n  totalIncasari, totalColeteMari: Int64;\nbegin\n  Assign(f, 'colete.txt');\n  Reset(f);\n  ReadLn(f, n, x, y);\n  totalIncasari := 0;\n  totalColeteMari := 0;\n\n  for i := 1 to n do\n  begin\n    ReadLn(f, coleteMici, coleteMari);\n    totalIncasari := totalIncasari + coleteMici * x + coleteMari * y;\n    totalColeteMari := totalColeteMari + coleteMari;\n  end;\n\n  Close(f);\n  WriteLn(totalIncasari);\n  WriteLn(totalColeteMari);\nend."
  ],
  "explanation": "Încasarea include ambele tipuri de colete. Pentru al doilea rezultat, adunăm doar coletele mari. În exemplu, 12 × 25 + 9 × 40 = 660 lei și s-au livrat 9 colete mari.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-fis-03",
  "source": "Site profesoară · Probleme cu fișiere text",
  "topic": "pas_fisiere",
  "type": "open",
  "prompt": "<b>Târgul școlar.</b> La târg participă n clase. Fiecare clasă vinde felicitări la x lei bucata și semne de carte la y lei bucata. Determinați suma totală încasată și numărul claselor care au încasat cel puțin 200 de lei.<br><b>Intrare.</b> Prima linie din <code>targ.txt</code> conține trei întregi separați prin spațiu, <code>n x y</code>, cu 1 ≤ n ≤ 100. Pe fiecare dintre următoarele n linii se află numărul de felicitări și numărul de semne de carte vândute de o clasă, ca două numere întregi separate prin spațiu.<br><b>Ieșire (pe ecran).</b> Încasarea totală, apoi numărul claselor care au atins pragul de 200 de lei, pe linii separate.<br>Rezolvă în Pascal, fără funcții proprii.",
  "code": "targ.txt:\n4 15 10\n8 5\n10 8\n4 6\n12 2\n\nEcran:\n720\n2",
  "answer": [
   "program TargulScolar;\nvar\n  f: Text;\n  n, i, nrClase: Integer;\n  x, y, felicitari, semneCarte: Int64;\n  incasareClasa, totalIncasari: Int64;\nbegin\n  Assign(f, 'targ.txt');\n  Reset(f);\n  ReadLn(f, n, x, y);\n  totalIncasari := 0;\n  nrClase := 0;\n\n  for i := 1 to n do\n  begin\n    ReadLn(f, felicitari, semneCarte);\n    incasareClasa := felicitari * x + semneCarte * y;\n    totalIncasari := totalIncasari + incasareClasa;\n    if incasareClasa >= 200 then\n      nrClase := nrClase + 1;\n  end;\n\n  Close(f);\n  WriteLn(totalIncasari);\n  WriteLn(nrClase);\nend."
  ],
  "explanation": "Calculăm încasarea fiecărei clase, o adunăm la total și incrementăm contorul dacă încasarea este cel puțin 200. În exemplu, încasările sunt 170, 230, 120 și 200 lei. Două clase ating pragul, inclusiv clasa cu exact 200 de lei.",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-tab-01",
  "source": "Site profesoară · Tablouri unidimensionale · Probleme propuse",
  "topic": "pas_tablou",
  "type": "open",
  "prompt": "<b>Zile mai calde decât ziua precedentă.</b> Citești de la tastatură numărul n (1 ≤ n ≤ 100), apoi cele n elemente întregi ale tabloului A. Pozițiile se numerotează de la 1.<br>Tabloul conține temperaturile din n zile consecutive. Afișează numărul zilelor în care temperatura a fost strict mai mare decât în ziua precedentă. Dacă n = 1, afișează 0.<br>Scrie programul în Pascal, cu tablouri și instrucțiuni for, fără funcții proprii.",
  "code": "Intrare:\n6\n12 15 15 11 14 16\n\nIeșire:\n3",
  "answer": [
   "program ZileCalde;\nvar\n  A: array[1..100] of Integer;\n  n, i, k: Integer;\nbegin\n  ReadLn(n);\n  for i := 1 to n do\n    Read(A[i]);\n  k := 0;\n  for i := 2 to n do\n    if A[i] > A[i - 1] then\n      k := k + 1;\n  WriteLn(k);\nend."
  ],
  "explanation": "Comparăm fiecare element, începând de la indicele 2, cu cel precedent. Pentru n = 1 bucla nu se execută și se afișează 0. În exemplu: 15 &gt; 12, 14 &gt; 11, 16 &gt; 14 → 3. (Soluția model nu apare pe site; este scrisă în stilul din lecție.)",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-tab-02",
  "source": "Site profesoară · Tablouri unidimensionale · Probleme propuse",
  "topic": "pas_tablou",
  "type": "open",
  "prompt": "<b>Ultima apariție a minimului.</b> Citești de la tastatură numărul n (1 ≤ n ≤ 100), apoi cele n elemente întregi ale tabloului A. Pozițiile se numerotează de la 1.<br>Afișează pe prima linie valoarea minimă, iar pe a doua linie poziția ultimei ei apariții.<br>Scrie programul în Pascal, cu tablouri și instrucțiuni for, fără funcții proprii.",
  "code": "Intrare:\n7\n5 -2 8 -2 0 -2 4\n\nIeșire:\n-2\n6",
  "answer": [
   "program UltimulMinim;\nvar\n  A: array[1..100] of Integer;\n  n, i, minim, pozitie: Integer;\nbegin\n  ReadLn(n);\n  for i := 1 to n do\n    Read(A[i]);\n  minim := A[1];\n  pozitie := 1;\n  for i := 2 to n do\n    if A[i] <= minim then\n    begin\n      minim := A[i];\n      pozitie := i;\n    end;\n  WriteLn(minim);\n  WriteLn(pozitie);\nend."
  ],
  "explanation": "Inițializăm minimul cu A[1]. Condiția &lt;= actualizează poziția și la egalitate, deci rămâne ultima apariție (pentru prima apariție s-ar folosi &lt;). În exemplu: −2, poziția 6. (Soluția model nu apare pe site; este scrisă în stilul din lecție.)",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-tab-03",
  "source": "Site profesoară · Tablouri unidimensionale · Probleme propuse",
  "topic": "pas_tablou",
  "type": "open",
  "prompt": "<b>Elemente la distanță egală de capete.</b> Citești de la tastatură numărul n (1 ≤ n ≤ 100), apoi cele n elemente întregi ale tabloului A. Pozițiile se numerotează de la 1.<br>Verifică dacă tabloul se citește la fel în ambele sensuri, comparând elementele de pe pozițiile i și n − i + 1. Afișează DA sau NU.<br>Scrie programul în Pascal, cu tablouri și instrucțiuni for, fără funcții proprii.",
  "code": "Intrare:\n5\n3 8 4 8 3\n\nIeșire:\nDA",
  "answer": [
   "program Simetric;\nvar\n  A: array[1..100] of Integer;\n  n, i: Integer;\n  ok: Boolean;\nbegin\n  ReadLn(n);\n  for i := 1 to n do\n    Read(A[i]);\n  ok := True;\n  for i := 1 to n div 2 do\n    if A[i] <> A[n - i + 1] then\n      ok := False;\n  if ok then\n    WriteLn('DA')\n  else\n    WriteLn('NU');\nend."
  ],
  "explanation": "Este suficient să comparăm prima jumătate (i = 1 … n div 2) cu elementele simetrice A[n − i + 1]. O singură diferență face răspunsul NU. În exemplu: 3 = 3, 8 = 8 → DA. (Soluția model nu apare pe site; este scrisă în stilul din lecție.)",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-tab-04",
  "source": "Site profesoară · Tablouri unidimensionale · Probleme propuse",
  "topic": "pas_tablou",
  "type": "open",
  "prompt": "<b>Două grupe, aceeași ordine.</b> Citești de la tastatură numărul n (1 ≤ n ≤ 100), apoi cele n elemente întregi ale tabloului A. Pozițiile se numerotează de la 1.<br>Afișează elementele pare pe prima linie și elementele impare pe a doua. Păstrează ordinea inițială în fiecare grupă. Dacă o grupă este goală, afișează Nu exista pe linia ei.<br>Scrie programul în Pascal, cu tablouri și instrucțiuni for, fără funcții proprii.",
  "code": "Intrare:\n6\n7 4 0 5 -2 9\n\nIeșire:\n4 0 -2\n7 5 9",
  "answer": [
   "program PareImpare;\nvar\n  A: array[1..100] of Integer;\n  n, i, nr: Integer;\nbegin\n  ReadLn(n);\n  for i := 1 to n do\n    Read(A[i]);\n  nr := 0;\n  for i := 1 to n do\n    if A[i] mod 2 = 0 then\n    begin\n      if nr > 0 then Write(' ');\n      Write(A[i]);\n      nr := nr + 1;\n    end;\n  if nr = 0 then Write('Nu exista');\n  WriteLn;\n  nr := 0;\n  for i := 1 to n do\n    if A[i] mod 2 <> 0 then\n    begin\n      if nr > 0 then Write(' ');\n      Write(A[i]);\n      nr := nr + 1;\n    end;\n  if nr = 0 then Write('Nu exista');\n  WriteLn;\nend."
  ],
  "explanation": "Două parcurgeri: prima afișează valorile pare, a doua pe cele impare, deci ordinea inițială se păstrează. Pentru impare folosim A[i] mod 2 &lt;&gt; 0, pentru că la numere negative restul poate fi −1. 0 și −2 sunt pare. (Soluția model nu apare pe site; este scrisă în stilul din lecție.)",
  "points": 1,
  "weight": 2
 },
 {
  "id": "site-exam-01",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_notiuni",
  "type": "mcq",
  "prompt": "Asociază descrierea: <b>Unitate elementară de măsură</b>",
  "options": [
   "a) Bit",
   "b) Octet",
   "c) Codificare",
   "d) Decodificare",
   "e) Cantitate de informație",
   "f) Putere de rezoluție"
  ],
  "answer": [
   "a"
  ],
  "explanation": "Unitate elementară de măsură → Bit.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-02",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_notiuni",
  "type": "mcq",
  "prompt": "Asociază descrierea: <b>Grup de opt biți</b>",
  "options": [
   "a) Bit",
   "b) Octet",
   "c) Codificare",
   "d) Decodificare",
   "e) Cantitate de informație",
   "f) Putere de rezoluție"
  ],
  "answer": [
   "b"
  ],
  "explanation": "Grup de opt biți → Octet.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-03",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_notiuni",
  "type": "mcq",
  "prompt": "Asociază descrierea: <b>Transformarea mesajului în cod</b>",
  "options": [
   "a) Bit",
   "b) Octet",
   "c) Codificare",
   "d) Decodificare",
   "e) Cantitate de informație",
   "f) Putere de rezoluție"
  ],
  "answer": [
   "c"
  ],
  "explanation": "Transformarea mesajului în cod → Codificare.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-04",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_notiuni",
  "type": "mcq",
  "prompt": "Asociază descrierea: <b>Reconstituirea mesajului din cod</b>",
  "options": [
   "a) Bit",
   "b) Octet",
   "c) Codificare",
   "d) Decodificare",
   "e) Cantitate de informație",
   "f) Putere de rezoluție"
  ],
  "answer": [
   "d"
  ],
  "explanation": "Reconstituirea mesajului din cod → Decodificare.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-05",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_notiuni",
  "type": "mcq",
  "prompt": "Asociază descrierea: <b>Numărul de biți ai reprezentării</b>",
  "options": [
   "a) Bit",
   "b) Octet",
   "c) Codificare",
   "d) Decodificare",
   "e) Cantitate de informație",
   "f) Putere de rezoluție"
  ],
  "answer": [
   "e"
  ],
  "explanation": "Numărul de biți ai reprezentării → Cantitate de informație.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-06",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_notiuni",
  "type": "mcq",
  "prompt": "Asociază descrierea: <b>Numărul de puncte pe unitatea de lungime</b>",
  "options": [
   "a) Bit",
   "b) Octet",
   "c) Codificare",
   "d) Decodificare",
   "e) Cantitate de informație",
   "f) Putere de rezoluție"
  ],
  "answer": [
   "f"
  ],
  "explanation": "Numărul de puncte pe unitatea de lungime → Putere de rezoluție.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-07",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Câți biți pe cod sunt necesari minimal pentru 5 mesaje distincte?",
  "answer": [
   "3"
  ],
  "explanation": "m = cel mai mic întreg cu 2<sup>m</sup> ≥ 5: 2<sup>2</sup> = 4 &lt; 5 ≤ 8 = 2<sup>3</sup> → m = 3.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-08",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Câți biți pe cod sunt necesari minimal pentru 9 mesaje distincte?",
  "answer": [
   "4"
  ],
  "explanation": "m = cel mai mic întreg cu 2<sup>m</sup> ≥ 9: 2<sup>3</sup> = 8 &lt; 9 ≤ 16 = 2<sup>4</sup> → m = 4.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-09",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Câți biți pe cod sunt necesari minimal pentru 32 mesaje distincte?",
  "answer": [
   "5"
  ],
  "explanation": "m = cel mai mic întreg cu 2<sup>m</sup> ≥ 32: 2<sup>4</sup> = 16 &lt; 32 ≤ 32 = 2<sup>5</sup> → m = 5.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-10",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Câți biți pe cod sunt necesari minimal pentru 65 mesaje distincte?",
  "answer": [
   "7"
  ],
  "explanation": "m = cel mai mic întreg cu 2<sup>m</sup> ≥ 65: 2<sup>6</sup> = 64 &lt; 65 ≤ 128 = 2<sup>7</sup> → m = 7.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-11",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Scrie baza puterii care exprimă numărul de coduri binare.",
  "answer": [
   "2"
  ],
  "explanation": "Cu m biți există 2<sup>m</sup> coduri binare → baza puterii este 2.",
  "points": 2,
  "weight": 3
 },
 {
  "id": "site-exam-12",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_codificare",
  "type": "numeric",
  "prompt": "Câte coduri distincte de 10 biți există?",
  "answer": [
   "1024"
  ],
  "explanation": "2<sup>10</sup> = 1024.",
  "points": 2,
  "weight": 3
 },
 {
  "id": "site-exam-13",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Un cadru de 512 × 256 pixeli are 64 niveluri de luminanță. Câți biți sunt necesari pentru un pixel monocrom?",
  "answer": [
   "6"
  ],
  "explanation": "m = log<sub>2</sub>64 = 6 biți.",
  "points": 2,
  "weight": 3
 },
 {
  "id": "site-exam-14",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Pentru același cadru (512 × 256 pixeli, 64 niveluri), calculează cantitatea de informație monocromă în Mbiți.",
  "answer": [
   "0.75"
  ],
  "explanation": "I = 512 × 256 × 6 = 786432 biți; 786432 ÷ 2<sup>20</sup> = 0,75 Mbiți.",
  "points": 2,
  "weight": 3
 },
 {
  "id": "site-exam-15",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_imagine",
  "type": "numeric",
  "prompt": "Cât ocupă un cadru RGB (512 × 256 pixeli) cu aceleași niveluri (64) pe fiecare canal, în Mbiți?",
  "answer": [
   "2.25"
  ],
  "explanation": "RGB = 3 canale: 3 × 0,75 = 2,25 Mbiți (512 × 256 × 18 biți).",
  "points": 2,
  "weight": 3
 },
 {
  "id": "site-exam-16",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "Un video de 16 secunde are 20 cadre/s. Câte cadre conține?",
  "answer": [
   "320"
  ],
  "explanation": "16 × 20 = 320 cadre.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-17",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "info_sunet",
  "type": "numeric",
  "prompt": "Câți MB ocupă secvența RGB descrisă (320 de cadre), la 2,25 Mbiți/cadru?",
  "answer": [
   "90"
  ],
  "explanation": "320 × 2,25 = 720 Mbiți; 720 ÷ 8 = 90 MB.",
  "points": 2,
  "weight": 3
 },
 {
  "id": "site-exam-18",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Sistemul zecimal este pozițional?",
  "options": [
   "a) Da",
   "b) Nu"
  ],
  "answer": [
   "a"
  ],
  "explanation": "Da: valoarea unei cifre depinde de poziția ei (puteri ale lui 10).",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-19",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "numeratie",
  "type": "mcq",
  "prompt": "Sistemul roman este pozițional?",
  "options": [
   "a) Da",
   "b) Nu"
  ],
  "answer": [
   "b"
  ],
  "explanation": "Nu: în sistemul roman valoarea unei cifre (I, V, X…) nu depinde de poziție → sistem nepozițional.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-20",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "numeratie",
  "type": "multi",
  "prompt": "Alege bazele care admit exact cinci cifre impare.",
  "options": [
   "9",
   "10",
   "11",
   "12"
  ],
  "answer": [
   "1,2"
  ],
  "explanation": "Baza 9: 1, 3, 5, 7 (patru). Baza 10: 1, 3, 5, 7, 9 (cinci). Baza 11: 1, 3, 5, 7, 9 (cinci). Baza 12: 1, 3, 5, 7, 9, 11 (șase). Răspuns: 10 și 11.",
  "points": 2,
  "weight": 3
 },
 {
  "id": "site-exam-21",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "numeratie",
  "type": "numeric",
  "prompt": "A = (4C,8)<sub>16</sub>. Scrie valoarea în baza 10.",
  "answer": [
   "76.5"
  ],
  "explanation": "4·16 + 12 + 8/16 = 64 + 12 + 0,5 = 76,5.",
  "points": 2,
  "weight": 3
 },
 {
  "id": "site-exam-22",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "numeratie",
  "type": "numeric",
  "prompt": "B = (114,6)<sub>8</sub>. Scrie valoarea în baza 10.",
  "answer": [
   "76.75"
  ],
  "explanation": "1·64 + 1·8 + 4 + 6/8 = 76,75.",
  "points": 2,
  "weight": 3
 },
 {
  "id": "site-exam-23",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "numeratie",
  "type": "numeric",
  "prompt": "C = (1001100,001)<sub>2</sub>. Scrie valoarea în baza 10.",
  "answer": [
   "76.125"
  ],
  "explanation": "64 + 8 + 4 + 1/8 = 76,125.",
  "points": 2,
  "weight": 3
 },
 {
  "id": "site-exam-24",
  "source": "Site profesoară · Simulare teză, Subiectul I",
  "topic": "numeratie",
  "type": "match",
  "prompt": "A = (4C,8)<sub>16</sub>, B = (114,6)<sub>8</sub>, C = (1001100,001)<sub>2</sub>, D = (76,25)<sub>10</sub>. Ordonează crescător A, B, C, D: alege litera de pe fiecare loc.",
  "fields": [
   "Locul 1 (cel mai mic)",
   "Locul 2",
   "Locul 3",
   "Locul 4 (cel mai mare)"
  ],
  "options": [
   "A",
   "B",
   "C",
   "D"
  ],
  "answer": [
   "2,3,0,1"
  ],
  "explanation": "A = 76,5; B = 76,75; C = 76,125; D = 76,25.<br>Ordinea crescătoare: C &lt; D &lt; A &lt; B.",
  "points": 3,
  "weight": 3
 },
 {
  "id": "site-exam-25",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_tablou",
  "type": "tf",
  "prompt": "Un tablou poate avea indici care încep de la 3.",
  "answer": [
   "A"
  ],
  "explanation": "Adevărat: de exemplu array[3..9] of Integer.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-26",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_string",
  "type": "tf",
  "prompt": "Length întoarce un șir.",
  "answer": [
   "F"
  ],
  "explanation": "Fals: Length întoarce un număr întreg (lungimea șirului).",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-27",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_string",
  "type": "tf",
  "prompt": "În Pascal, Copy extrage un fragment al șirului.",
  "answer": [
   "A"
  ],
  "explanation": "Adevărat: Copy(S, poz, nr) întoarce un fragment al lui S.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-28",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_tablou",
  "type": "tf",
  "prompt": "Elementele unui array of Integer pot fi Real.",
  "answer": [
   "F"
  ],
  "explanation": "Fals: toate elementele unui tablou au tipul declarat (aici Integer).",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-29",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_fisiere",
  "type": "tf",
  "prompt": "Reset(F) deschide un fișier text existent pentru citire.",
  "answer": [
   "A"
  ],
  "explanation": "Adevărat: Reset deschide fișierul pentru citire.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-30",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_tipuri",
  "type": "mcq",
  "prompt": "Tipul expresiei <code>Copy('Dialog', 2, 3)</code>",
  "options": [
   "a) Integer",
   "b) Boolean",
   "c) String"
  ],
  "answer": [
   "c"
  ],
  "explanation": "D1 <b>i2 a3 l4</b> o5 g6 → 'ial'. Copy întoarce un String.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-31",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_string",
  "type": "short",
  "prompt": "Valoarea expresiei <code>Copy('Dialog', 2, 3)</code>",
  "answer": [
   "ial",
   "'ial'"
  ],
  "explanation": "D1 <b>i2 a3 l4</b> o5 g6 → 'ial'. Copy întoarce un String.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-32",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_tipuri",
  "type": "mcq",
  "prompt": "Tipul expresiei <code>'Real' = 'real'</code>",
  "options": [
   "a) Integer",
   "b) Boolean",
   "c) String"
  ],
  "answer": [
   "b"
  ],
  "explanation": "Comparația dă o valoare logică (Boolean). 'R' ≠ 'r' → False.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-33",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_string",
  "type": "short",
  "prompt": "Valoarea expresiei <code>'Real' = 'real'</code>",
  "answer": [
   "False",
   "Fals"
  ],
  "explanation": "Comparația dă o valoare logică (Boolean). 'R' ≠ 'r' → False.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-34",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_tipuri",
  "type": "mcq",
  "prompt": "Tipul expresiei <code>'Algo' + 'ritm'</code>",
  "options": [
   "a) Integer",
   "b) Boolean",
   "c) String"
  ],
  "answer": [
   "c"
  ],
  "explanation": "Operatorul + concatenează șirurile → 'Algoritm' (String).",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-35",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_string",
  "type": "short",
  "prompt": "Valoarea expresiei <code>'Algo' + 'ritm'</code>",
  "answer": [
   "Algoritm",
   "'Algoritm'"
  ],
  "explanation": "Operatorul + concatenează șirurile → 'Algoritm' (String).",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-36",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_tipuri",
  "type": "mcq",
  "prompt": "Tipul expresiei <code>Length('Dosar') + 3</code>",
  "options": [
   "a) Integer",
   "b) Boolean",
   "c) String"
  ],
  "answer": [
   "a"
  ],
  "explanation": "Length('Dosar') = 5 → 5 + 3 = 8 (Integer).",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-37",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_string",
  "type": "numeric",
  "prompt": "Valoarea expresiei <code>Length('Dosar') + 3</code>",
  "answer": [
   "8"
  ],
  "explanation": "Length('Dosar') = 5 → 5 + 3 = 8 (Integer).",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-38",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_tipuri",
  "type": "mcq",
  "prompt": "Tipul expresiei <code>Pos('ca', 'educatie')</code>",
  "options": [
   "a) Integer",
   "b) Boolean",
   "c) String"
  ],
  "answer": [
   "a"
  ],
  "explanation": "e1 d2 u3 <b>c4 a5</b> t6 i7 e8 → 'ca' începe la poziția 4 (Integer).",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-39",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_string",
  "type": "numeric",
  "prompt": "Valoarea expresiei <code>Pos('ca', 'educatie')</code>",
  "answer": [
   "4"
  ],
  "explanation": "e1 d2 u3 <b>c4 a5</b> t6 i7 e8 → 'ca' începe la poziția 4 (Integer).",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-40",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_tipuri",
  "type": "short",
  "prompt": "Tipul lui S în secvența de mai jos:",
  "code": "Assign(F, 'stat.txt'); Rewrite(F);\nS := 'Aa1ae'; k := 0;\nfor i := 1 to Length(S) do\n  if S[i] = 'a' then k := k + 1;\nWriteLn(F, k); Close(F);",
  "answer": [
   "String",
   "string"
  ],
  "explanation": "S primește valoarea 'Aa1ae' → tipul String.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-41",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_fisiere",
  "type": "short",
  "prompt": "Tipul lui F în secvență?",
  "code": "Assign(F, 'stat.txt'); Rewrite(F);\nS := 'Aa1ae'; k := 0;\nfor i := 1 to Length(S) do\n  if S[i] = 'a' then k := k + 1;\nWriteLn(F, k); Close(F);",
  "answer": [
   "Text"
  ],
  "explanation": "F este asociat unui fișier text (Assign, Rewrite, WriteLn) → tipul Text.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-42",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_tipuri",
  "type": "short",
  "prompt": "Tipul variabilelor i și k?",
  "code": "Assign(F, 'stat.txt'); Rewrite(F);\nS := 'Aa1ae'; k := 0;\nfor i := 1 to Length(S) do\n  if S[i] = 'a' then k := k + 1;\nWriteLn(F, k); Close(F);",
  "answer": [
   "Integer"
  ],
  "explanation": "i este contorul buclei for, k numără caractere → Integer.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-43",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_tipuri",
  "type": "multi",
  "prompt": "Variabile de tip structurat în această secvență.",
  "code": "Assign(F, 'stat.txt'); Rewrite(F);\nS := 'Aa1ae'; k := 0;\nfor i := 1 to Length(S) do\n  if S[i] = 'a' then k := k + 1;\nWriteLn(F, k); Close(F);",
  "options": [
   "S",
   "F",
   "i",
   "k"
  ],
  "answer": [
   "0,1"
  ],
  "explanation": "S (String) și F (Text) sunt de tip structurat; i și k (Integer) sunt simple.",
  "points": 2,
  "weight": 3
 },
 {
  "id": "site-exam-44",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_tipuri",
  "type": "multi",
  "prompt": "Variabile de tip simplu în această secvență.",
  "code": "Assign(F, 'stat.txt'); Rewrite(F);\nS := 'Aa1ae'; k := 0;\nfor i := 1 to Length(S) do\n  if S[i] = 'a' then k := k + 1;\nWriteLn(F, k); Close(F);",
  "options": [
   "S",
   "F",
   "i",
   "k"
  ],
  "answer": [
   "2,3"
  ],
  "explanation": "i și k sunt Integer (tip simplu).",
  "points": 2,
  "weight": 3
 },
 {
  "id": "site-exam-45",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_fisiere",
  "type": "short",
  "prompt": "Scrie apelul care deschide fișierul pentru scriere.",
  "code": "Assign(F, 'stat.txt'); Rewrite(F);\nS := 'Aa1ae'; k := 0;\nfor i := 1 to Length(S) do\n  if S[i] = 'a' then k := k + 1;\nWriteLn(F, k); Close(F);",
  "answer": [
   "Rewrite(F)",
   "Rewrite(F);",
   "rewrite(f)",
   "rewrite(f);"
  ],
  "explanation": "Rewrite(F) deschide fișierul pentru scriere.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-46",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_fisiere",
  "type": "short",
  "prompt": "Scrie apelul care închide fișierul.",
  "code": "Assign(F, 'stat.txt'); Rewrite(F);\nS := 'Aa1ae'; k := 0;\nfor i := 1 to Length(S) do\n  if S[i] = 'a' then k := k + 1;\nWriteLn(F, k); Close(F);",
  "answer": [
   "Close(F)",
   "Close(F);",
   "close(f)",
   "close(f);"
  ],
  "explanation": "Close(F) închide fișierul.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-47",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_string",
  "type": "numeric",
  "prompt": "Ce număr se scrie în stat.txt?",
  "code": "Assign(F, 'stat.txt'); Rewrite(F);\nS := 'Aa1ae'; k := 0;\nfor i := 1 to Length(S) do\n  if S[i] = 'a' then k := k + 1;\nWriteLn(F, k); Close(F);",
  "answer": [
   "2"
  ],
  "explanation": "S = 'Aa1ae': 'a' apare pe pozițiile 2 și 4 ('A' majusculă nu se numără) → k = 2.",
  "points": 2,
  "weight": 3
 },
 {
  "id": "site-exam-48",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_fisiere",
  "type": "short",
  "prompt": "Program Pascal · Orașe (programul citește n denumiri de orașe și le salvează în ORASE.TXT: n pe prima linie, apoi câte o denumire pe linie). Scrie instrucțiunea care: Asociază F cu fișierul ORASE.TXT.",
  "answer": [
   "Assign(F,'ORASE.TXT')",
   "ASSIGN(F, 'ORASE.TXT')",
   "ASSIGN(F, 'ORASE.TXT');",
   "ASSIGN(F, 'Orase.txt')",
   "ASSIGN(F, 'Orase.txt');",
   "ASSIGN(F, 'orase.txt')",
   "ASSIGN(F, 'orase.txt');",
   "ASSIGN(F,'ORASE.TXT')",
   "ASSIGN(F,'ORASE.TXT');",
   "ASSIGN(F,'Orase.txt')",
   "ASSIGN(F,'Orase.txt');",
   "ASSIGN(F,'orase.txt')",
   "ASSIGN(F,'orase.txt');",
   "ASSIGN(f, 'ORASE.TXT')",
   "ASSIGN(f, 'ORASE.TXT');",
   "ASSIGN(f, 'Orase.txt')",
   "ASSIGN(f, 'Orase.txt');",
   "ASSIGN(f, 'orase.txt')",
   "ASSIGN(f, 'orase.txt');",
   "ASSIGN(f,'ORASE.TXT')",
   "ASSIGN(f,'ORASE.TXT');",
   "ASSIGN(f,'Orase.txt')",
   "ASSIGN(f,'Orase.txt');",
   "ASSIGN(f,'orase.txt')",
   "ASSIGN(f,'orase.txt');",
   "Assign(F, 'ORASE.TXT')",
   "Assign(F, 'ORASE.TXT');",
   "Assign(F, 'Orase.txt')",
   "Assign(F, 'Orase.txt');",
   "Assign(F, 'orase.txt')",
   "Assign(F, 'orase.txt');",
   "Assign(F,'ORASE.TXT');",
   "Assign(F,'Orase.txt')",
   "Assign(F,'Orase.txt');",
   "Assign(F,'orase.txt')",
   "Assign(F,'orase.txt');",
   "Assign(f, 'ORASE.TXT')",
   "Assign(f, 'ORASE.TXT');",
   "Assign(f, 'Orase.txt')",
   "Assign(f, 'Orase.txt');",
   "Assign(f, 'orase.txt')",
   "Assign(f, 'orase.txt');",
   "Assign(f,'ORASE.TXT')",
   "Assign(f,'ORASE.TXT');",
   "Assign(f,'Orase.txt')",
   "Assign(f,'Orase.txt');",
   "Assign(f,'orase.txt')",
   "Assign(f,'orase.txt');",
   "assign(F, 'ORASE.TXT')",
   "assign(F, 'ORASE.TXT');",
   "assign(F, 'Orase.txt')",
   "assign(F, 'Orase.txt');",
   "assign(F, 'orase.txt')",
   "assign(F, 'orase.txt');",
   "assign(F,'ORASE.TXT')",
   "assign(F,'ORASE.TXT');",
   "assign(F,'Orase.txt')",
   "assign(F,'Orase.txt');",
   "assign(F,'orase.txt')",
   "assign(F,'orase.txt');",
   "assign(f, 'ORASE.TXT')",
   "assign(f, 'ORASE.TXT');",
   "assign(f, 'Orase.txt')",
   "assign(f, 'Orase.txt');",
   "assign(f, 'orase.txt')",
   "assign(f, 'orase.txt');",
   "assign(f,'ORASE.TXT')",
   "assign(f,'ORASE.TXT');",
   "assign(f,'Orase.txt')",
   "assign(f,'Orase.txt');",
   "assign(f,'orase.txt')",
   "assign(f,'orase.txt');"
  ],
  "explanation": "Assign(F, 'ORASE.TXT') leagă variabila F de numele fișierului de pe disc. Pascal nu face diferență între majuscule și minuscule.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-49",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_fisiere",
  "type": "short",
  "prompt": "Program Pascal · Orașe (programul citește n denumiri de orașe și le salvează în ORASE.TXT: n pe prima linie, apoi câte o denumire pe linie). Scrie instrucțiunea care: Deschide F pentru scriere.",
  "answer": [
   "Rewrite(F)",
   "Rewrite(F);",
   "rewrite(f)",
   "rewrite(f);"
  ],
  "explanation": "Rewrite(F) creează/golește fișierul și îl deschide pentru scriere. Pascal nu face diferență între majuscule și minuscule.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-50",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_fisiere",
  "type": "short",
  "prompt": "Program Pascal · Orașe (programul citește n denumiri de orașe și le salvează în ORASE.TXT: n pe prima linie, apoi câte o denumire pe linie). Scrie instrucțiunea care: Citește numărul n.",
  "answer": [
   "ReadLn(n)",
   "ReadLn(n);",
   "Readln(n)",
   "Readln(n);",
   "readln(n)",
   "readln(n);",
   "Read(n)",
   "Read(n);",
   "read(n)",
   "read(n);"
  ],
  "explanation": "ReadLn(n) citește n de la tastatură. Pascal nu face diferență între majuscule și minuscule.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-51",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_fisiere",
  "type": "short",
  "prompt": "Program Pascal · Orașe (programul citește n denumiri de orașe și le salvează în ORASE.TXT: n pe prima linie, apoi câte o denumire pe linie). Scrie instrucțiunea care: Scrie n pe prima linie din F.",
  "answer": [
   "WriteLn(F,n)",
   "WriteLn(F, n)",
   "WriteLn(F, n);",
   "WriteLn(F,n);",
   "Writeln(F, n)",
   "Writeln(F, n);",
   "Writeln(F,n)",
   "Writeln(F,n);",
   "writeln(f, n)",
   "writeln(f, n);",
   "writeln(f,n)",
   "writeln(f,n);"
  ],
  "explanation": "WriteLn(F, n) scrie n în fișier și trece pe linia următoare. Pascal nu face diferență între majuscule și minuscule.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-52",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_fisiere",
  "type": "short",
  "prompt": "Program Pascal · Orașe (programul citește n denumiri de orașe și le salvează în ORASE.TXT: n pe prima linie, apoi câte o denumire pe linie). Scrie instrucțiunea care: În corpul buclei, citește denumirea în variabila S: String.",
  "answer": [
   "ReadLn(S)",
   "ReadLn(S);",
   "Readln(S)",
   "Readln(S);",
   "readln(s)",
   "readln(s);"
  ],
  "explanation": "ReadLn(S) citește întreaga linie (denumirea poate conține spații). Pascal nu face diferență între majuscule și minuscule.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-53",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_fisiere",
  "type": "short",
  "prompt": "Program Pascal · Orașe (programul citește n denumiri de orașe și le salvează în ORASE.TXT: n pe prima linie, apoi câte o denumire pe linie). Scrie instrucțiunea care: În corpul buclei, scrie o denumire pe o linie în F.",
  "answer": [
   "WriteLn(F,S)",
   "WriteLn(F, S)",
   "WriteLn(F, S);",
   "WriteLn(F,S);",
   "Writeln(F, S)",
   "Writeln(F, S);",
   "Writeln(F,S)",
   "Writeln(F,S);",
   "writeln(f, s)",
   "writeln(f, s);",
   "writeln(f,s)",
   "writeln(f,s);"
  ],
  "explanation": "WriteLn(F, S) scrie denumirea pe o linie nouă în fișier. Pascal nu face diferență între majuscule și minuscule.",
  "points": 1,
  "weight": 3
 },
 {
  "id": "site-exam-54",
  "source": "Site profesoară · Simulare teză, Subiectul II",
  "topic": "pas_fisiere",
  "type": "short",
  "prompt": "Program Pascal · Orașe (programul citește n denumiri de orașe și le salvează în ORASE.TXT: n pe prima linie, apoi câte o denumire pe linie). Scrie instrucțiunea care: Închide fișierul.",
  "answer": [
   "Close(F)",
   "Close(F);",
   "close(f)",
   "close(f);"
  ],
  "explanation": "Close(F) închide fișierul (altfel datele pot să nu fie salvate). Pascal nu face diferență între majuscule și minuscule.",
  "points": 1,
  "weight": 3
 }
]);
