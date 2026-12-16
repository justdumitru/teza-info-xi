// Generator de exerciții nelimitate, cu răspuns calculat exact (fără erori de rotunjire).
// Numerele au parte fracționară de forma k/2^j (j ≤ 3), deci conversiile între 2, 8, 10, 16 sunt finite.
(function () {
  const DIG = "0123456789ABCDEF";
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const sub = (b) => `<sub>${b}</sub>`;
  const fmt = (s, b) => `(${s.replace(".", ",")})${sub(b)}`;

  // Număr rațional exact: valoare = num / 2^j
  function randValue(withFrac) {
    const ip = rnd(9, 700);
    if (!withFrac) return { ip, fn: 0, j: 0 };
    const j = rnd(1, 3);
    let fn = rnd(1, (1 << j) - 1);
    if (fn % 2 === 0) fn += 1;
    if (fn >= 1 << j) fn = (1 << j) - 1;
    return { ip, fn, j };
  }
  function intToBase(n, b) { return n.toString(b).toUpperCase(); }
  function fracToBase(fn, j, b) {
    // fn/2^j în baza b (b ∈ 2,8,16); rezultatul e finit
    let s = "", num = fn, den = 1 << j, steps = [];
    let guard = 0;
    while (num !== 0 && guard++ < 20) {
      const before = num / den;
      num *= b;
      const d = Math.floor(num / den);
      steps.push(`${fmtDec(before)} · ${b} = ${fmtDec(num / den)} → cifra ${DIG[d]}`);
      s += DIG[d];
      num -= d * den;
    }
    return { s, steps };
  }
  function fmtDec(x) { return String(+x.toFixed(10)).replace(".", ","); }
  function fracToDec(fn, j) {
    if (fn === 0) return "";
    // fn/2^j = fn*5^j / 10^j
    let v = String(fn * Math.pow(5, j)).padStart(j, "0");
    return v.replace(/0+$/, "");
  }
  function valToBase(v, b) {
    if (b === 10) { const f = fracToDec(v.fn, v.j); return String(v.ip) + (f ? "." + f : ""); }
    const f = fracToBase(v.fn, v.j, b).s;
    return intToBase(v.ip, b) + (f ? "." + f : "");
  }
  function intDivSteps(n, b) {
    const st = []; let x = n;
    if (x === 0) return ["0"];
    while (x > 0) { st.push(`${x} : ${b} = ${Math.floor(x / b)} rest ${DIG[x % b]}`); x = Math.floor(x / b); }
    return st;
  }
  function expandSteps(str, b) {
    const [ip, fp = ""] = str.split(".");
    const terms = [];
    for (let i = 0; i < ip.length; i++) terms.push(`${DIG.indexOf(ip[i])}·${b}<sup>${ip.length - 1 - i}</sup>`);
    for (let i = 0; i < fp.length; i++) terms.push(`${DIG.indexOf(fp[i])}·${b}<sup>-${i + 1}</sup>`);
    return terms.join(" + ");
  }
  function groupSteps(str, b) {
    // b = 8 (triade) sau 16 (tetrade): fiecare cifră → grup binar
    const w = b === 8 ? 3 : 4;
    const [ip, fp = ""] = str.split(".");
    const g = (c) => DIG.indexOf(c).toString(2).padStart(w, "0");
    return [...ip].map(g).join(" ") + (fp ? " , " + [...fp].map(g).join(" ") : "");
  }

  const generators = {
    pas_expr(onlyStr) {
      const W = ["Dialog", "Informatica", "Moldova", "Program", "Orhei", "Calculator", "Fisier", "Tablou", "Educatie", "Variabila", "Teza", "Scoala"];
      const w = pick(W), L = w.length, q = s => `'${s}'`;
      const T = [];
      { const k = rnd(1, 5), op = pick(["+", "-"]); T.push([`Length(${q(w)}) ${op} ${k}`, "Integer", String(op === "+" ? L + k : L - k), `Length numără caracterele: '${w}' are ${L}.`]); }
      { const p = rnd(1, L - 2), n = rnd(2, Math.min(4, L - p + 1)), r = w.substr(p - 1, n); T.push([`Copy(${q(w)}, ${p}, ${n})`, "String", r, `Copy(s, p, n) ia n caractere începând cu poziția p: de la ${p}, ${n} caractere → '${r}'.`]); }
      { const present = Math.random() < 0.65; let sub;
        if (present) { const p = rnd(1, L - 2); sub = w.substr(p - 1, 2); } else sub = pick(["xy", "Ab", "zz", "qa"]);
        const r = w.indexOf(sub) + 1; T.push([`Pos(${q(sub)}, ${q(w)})`, "Integer", String(r), r ? `Pos dă poziția PRIMEI apariții: '${sub}' începe la poziția ${r}.` : `'${sub}' nu apare în '${w}' (atenție la literele mari/mici) → Pos dă 0.`]); }
      { const a = w.slice(0, rnd(2, 4)), b = pick(["ritm", "ic", "an", "ul", "ia"]); T.push([`${q(a)} + ${q(b)}`, "String", a + b, `+ între șiruri le lipește (concatenare) → '${a + b}'.`]); }
      { const v = pick([[w, w.toLowerCase()], [w, w], [w, w + " "], [w.toUpperCase(), w.toUpperCase()]]); const r = v[0] === v[1];
        T.push([`${q(v[0])} = ${q(v[1])}`, "Boolean", r ? "True" : "False", r ? "Șirurile sunt identice caracter cu caracter → True." : "Șirurile diferă (literă mare ≠ literă mică; spațiul contează) → False."]); }
      { const k = rnd(4, 9), op = pick([">", "<", "="]); const r = op === ">" ? L > k : op === "<" ? L < k : L === k;
        T.push([`Length(${q(w)}) ${op} ${k}`, "Boolean", r ? "True" : "False", `Length('${w}') = ${L}; ${L} ${op} ${k} este ${r ? "adevărat" : "fals"}. O comparație dă mereu Boolean.`]); }
      if (!onlyStr) {
        const a = rnd(7, 40), b = rnd(2, 6);
        T.push([`${a} div ${b}`, "Integer", String(Math.floor(a / b)), `div = câtul întreg: ${a} : ${b} = ${Math.floor(a / b)} rest ${a % b}.`]);
        T.push([`${a} mod ${b}`, "Integer", String(a % b), `mod = restul: ${a} = ${b}·${Math.floor(a / b)} + ${a % b}.`]);
        const c = b * rnd(2, 6) + pick([0, b / 2 === Math.floor(b / 2) ? b / 2 : 0]);
        const val = c / b; T.push([`${c} / ${b}`, "Real", String(val), `/ dă MEREU Real, chiar dacă împărțirea e exactă: ${c} / ${b} = ${val}${Number.isInteger(val) ? " (scris ca " + val + ".0)" : ""}.`]);
      }
      const [e, ty, val, why] = pick(T);
      const TY = ["Integer", "Real", "Boolean", "String", "Char"];
      if (Math.random() < 0.5) return { topic: "pas_string", type: "mcq", prompt: `Care este <b>tipul</b> rezultatului expresiei <code>${e}</code>?`, options: TY.map((t, i) => "abcde"[i] + ") " + t), answer: ["abcde"[TY.indexOf(ty)]], explanation: `${why}<br>Tipul: <b>${ty}</b>.`, points: 1 };
      let ans;
      if (ty === "String") ans = [`'${val}'`, val];
      else if (ty === "Boolean") ans = [val, val.toLowerCase(), val.toUpperCase()];
      else if (ty === "Real") { const v = Number(val); ans = [val, val.replace(".", ","), ...(Number.isInteger(v) ? [v + ".0", v + ",0"] : [])]; }
      else ans = [val];
      return { topic: "pas_string", type: "short", prompt: `Care este <b>valoarea</b> expresiei <code>${e}</code>?${ty === "String" ? " (scrie șirul între apostrofuri)" : ""}`, answer: ans, explanation: `${why}<br>Valoarea: <b>${ty === "String" ? `'${val}'` : val}</b>.`, points: 1 };
    },
    pas_str() { return generators.pas_expr(true); },
    pow2() {
      const m = rnd(1, 10), n = 1 << m;
      const thing = pick(["coduri binare diferite", "cuvinte binare distincte"]);
      return { topic: "info_codificare", type: "numeric", prompt: `Câte ${thing} de lungime ${m} biți există? (ex: cu 2 biți: 00, 01, 10, 11)`, answer: [String(n)],
        explanation: `Formula: n = 2<sup>m</sup>. Fiecare bit dublează numărul de coduri.<br>n = 2<sup>${m}</sup> = <b>${n}</b>`, points: 1 };
    },

    order4() {
      // patru numere în baze diferite, valori distincte; elevul alege ordinea corectă
      const bases = [2, 8, 10, 16];
      let vals, tries = 0;
      do { vals = bases.map(() => { const v = randValue(Math.random() < 0.8); v.ip = rnd(30, 140); return v; }); tries++; }
      while (new Set(vals.map(v => v.ip + v.fn / (1 << v.j))).size < 4 && tries < 50);
      const L = ["A", "B", "C", "D"];
      const sh = bases.slice().sort(() => Math.random() - 0.5);
      const items = L.map((l, i) => ({ l, b: sh[i], v: vals[i], dec: vals[i].ip + vals[i].fn / (1 << vals[i].j) }));
      const desc = Math.random() < 0.5;
      const sorted = items.slice().sort((x, y) => desc ? y.dec - x.dec : x.dec - y.dec);
      const sign = desc ? " > " : " < ";
      const right = sorted.map(x => x.l).join(sign);
      const opts = new Set([right]);
      while (opts.size < 4) opts.add(items.slice().sort(() => Math.random() - 0.5).map(x => x.l).join(sign));
      const arr = [...opts].sort(() => Math.random() - 0.5);
      const letters = "abcd";
      const prompt = `Ordonează ${desc ? "descrescător" : "crescător"}: ` + items.map(x => `${x.l} = ${fmt(valToBase(x.v, x.b), x.b)}`).join(", ") + ".";
      const ex = `Truc: treci TOATE numerele în baza 10, apoi compari.<br>` + items.map(x => `${x.l} = ${fmt(valToBase(x.v, x.b), x.b)} = ${x.b === 10 ? "" : expandSteps(valToBase(x.v, x.b), x.b) + " = "}<b>${fmtDec(x.dec)}</b>`).join("<br>") + `<br><b>Răspuns: ${right}</b>`;
      return { topic: "numeratie", type: "mcq", prompt, options: arr.map((o, i) => `${letters[i]}) ${o}`), answer: [letters[arr.indexOf(right)]], explanation: ex, points: 3 };
    },
    compare2() {
      const [b1, b2] = pick([[2, 8], [8, 16], [2, 16], [16, 10], [8, 10], [2, 10]]);
      const v1 = randValue(Math.random() < 0.7); v1.ip = rnd(20, 200);
      let v2;
      if (Math.random() < 0.25) v2 = { ...v1 }; else { v2 = randValue(Math.random() < 0.7); v2.ip = v1.ip + pick([-1, 0, 1]); }
      const d1 = v1.ip + v1.fn / (1 << v1.j), d2 = v2.ip + v2.fn / (1 << v2.j);
      const sg = d1 < d2 ? "<" : d1 > d2 ? ">" : "=";
      const s1 = valToBase(v1, b1), s2 = valToBase(v2, b2);
      const opts = ["a) <", "b) =", "c) >"];
      return { topic: "numeratie", type: "mcq", prompt: `Ce semn se pune între ${fmt(s1, b1)} și ${fmt(s2, b2)}?`, options: opts, answer: [{ "<": "a", "=": "b", ">": "c" }[sg]],
        explanation: `Le treci în baza 10: ${fmt(s1, b1)} = ${fmtDec(d1)}; ${fmt(s2, b2)} = ${fmtDec(d2)}.<br><b>Răspuns: ${fmt(s1, b1)} ${sg} ${fmt(s2, b2)}</b>`, points: 1 };
    },
    valid_bases() {
      const cand = [2, 3, 5, 7, 8, 9, 10, 16];
      const show = cand.slice().sort(() => Math.random() - 0.5).slice(0, 4).sort((a, b) => a - b);
      let num = ""; const maxd = rnd(1, 12);
      for (let i = 0; i < rnd(3, 4); i++) num += DIG[rnd(0, maxd)];
      if (num[0] === "0") num = "1" + num.slice(1);
      num += "," + DIG[rnd(0, maxd)];
      const m = Math.max(...[...num.replace(",", "")].map(c => DIG.indexOf(c)));
      const ok = show.map((b, i) => b > m ? i : -1).filter(i => i >= 0);
      return { topic: "numeratie", type: "multi", prompt: `Bifează bazele în care numărul ${num} este scris corect.`, options: show.map(b => "baza " + b), answer: [ok.join(",")],
        explanation: `Cea mai mare cifră din număr este ${DIG[m]} (valoare ${m}). Un număr e corect în baza b doar dacă toate cifrele sunt mai mici decât b, deci b ≥ ${m + 1}.<br><b>Corecte: ${ok.map(i => show[i]).join(", ") || "niciuna"}</b>`, points: 2 };
    },
    odd_digits() {
      const k = rnd(2, 7);
      const all = [];
      for (let b = 2; b <= 16; b++) all.push(b);
      const good = all.filter(b => Math.floor(b / 2) === k);
      const show = [...new Set([...good, ...all.filter(b => Math.abs(Math.floor(b / 2) - k) === 1)])].sort((a, b) => a - b).slice(0, 5);
      const ok = show.map((b, i) => Math.floor(b / 2) === k ? i : -1).filter(i => i >= 0);
      return { topic: "numeratie", type: "multi", prompt: `Bifează bazele care admit exact ${k} cifre impare.`, options: show.map(b => "baza " + b), answer: [ok.join(",")],
        explanation: `Baza b are cifrele 0, 1, …, b−1. Cifrele impare sunt 1, 3, 5, … mai mici decât b, deci sunt ⌊b/2⌋ (b împărțit la 2, fără rest).<br>` + show.map(b => `baza ${b}: ${Math.floor(b / 2)} cifre impare`).join("; ") + `<br><b>Corecte: ${ok.map(i => show[i]).join(", ")}</b>`, points: 2 };
    },
    unknown_base() {
      const x = pick([3, 4, 5, 6, 7, 8, 9]);
      let s = ""; for (let i = 0; i < 3; i++) s += DIG[rnd(i ? 0 : 1, x - 1)];
      const val = parseInt(s, x);
      return { topic: "numeratie", type: "numeric", prompt: `Determină baza x pentru care (${s})<sub>x</sub> = (${val})<sub>10</sub>.`, answer: [String(x)],
        explanation: `Forma dezvoltată: ${DIG.indexOf(s[0])}·x² + ${DIG.indexOf(s[1])}·x + ${DIG.indexOf(s[2])} = ${val}. Încerci baze mai mari decât cea mai mare cifră (${Math.max(...[...s].map(c => DIG.indexOf(c)))}): pentru x = ${x}: ${DIG.indexOf(s[0])}·${x * x} + ${DIG.indexOf(s[1])}·${x} + ${DIG.indexOf(s[2])} = ${val} ✓<br><b>x = ${x}</b>`, points: 2 };
    },
    video() {
      const w = 1 << rnd(8, 11), h = 1 << rnd(7, 10), k = pick([4, 8, 6]), n = 1 << k;
      const rgb = Math.random() < 0.6, c = rgb ? 3 : 1;
      const fps = pick([16, 20, 24, 25, 32]), sec = pick([8, 16, 32, 64]);
      const bitsFrame = c * w * h * k, frames = fps * sec;
      const totalMB = bitsFrame * frames / 8 / 1024 / 1024;
      const which = Math.random() < 0.5 && Number.isInteger(totalMB) ? "total" : "frame";
      const frameMbit = bitsFrame / 1024 / 1024;
      const ex = `Formula: un cadru ${rgb ? "RGB" : "monocrom"}: I = ${rgb ? "3 · " : ""}m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n; numărul de cadre = frecvența · durata.<br>Un cadru: ${rgb ? "3 · " : ""}${w} · ${h} · log<sub>2</sub>${n} = ${rgb ? "3 · " : ""}${w} · ${h} · ${k} = ${bitsFrame} biți = ${fmtDec(frameMbit)} Mbiți<br>Cadre: ${fps} · ${sec} = ${frames}<br>Total: ${bitsFrame} · ${frames} biți : 8 : 1024 : 1024 = ${fmtDec(totalMB)} MB`;
      return which === "total"
        ? { topic: "info_imagine", type: "numeric", prompt: `O secvență video ${rgb ? "RGB" : "monocromă"} durează ${sec} s, la ${fps} cadre/s. Un cadru are ${w} × ${h} pixeli și ${n} niveluri ${rgb ? "pe fiecare canal" : "de luminanță"}. Câți MB ocupă secvența fără compresie?`, answer: [String(+totalMB.toFixed(6))], explanation: ex, points: 3 }
        : { topic: "info_imagine", type: "numeric", prompt: `Un cadru ${rgb ? "RGB" : "monocrom"} are ${w} × ${h} pixeli și ${n} niveluri ${rgb ? "pe fiecare canal" : "de luminanță"}. Câți Mbiți ocupă un cadru?`, answer: [String(+frameMbit.toFixed(6))], explanation: ex, points: 2 };
    },
    text_size() {
      const n = rnd(10, 70); let m = 0; while ((1 << m) < n) m++;
      const len = pick([8, 10, 12, 16, 20, 32]);
      const kb = pick([1, 2, 3, 5, 6, 12, 15]);
      const total = kb * 1024 * 8, per = len * m, cnt = Math.floor(total / per);
      return { topic: "info_cantitate", type: "numeric", prompt: `Coduri de ${len} simboluri dintr-un alfabet de ${n} simboluri, fiecare simbol codificat binar cu lungime minimă egală. Câte coduri complete încap în ${kb} KB?`, answer: [String(cnt)],
        explanation: `Biți pe simbol: 2<sup>${m - 1}</sup> = ${1 << (m - 1)} &lt; ${n} ≤ 2<sup>${m}</sup> = ${1 << m} ⇒ m = ${m}.<br>Un cod: ${len} · ${m} = ${per} biți.<br>${kb} KB = ${kb} · 1024 · 8 = ${total} biți.<br>${total} : ${per} = ${fmtDec(total / per)} ⇒ <b>${cnt}</b> coduri complete (se ia partea întreagă).`, points: 2 };
    },
    dec_to_base() {
      const b = pick([2, 8, 16]);
      const v = randValue(Math.random() < 0.7);
      if (b === 2) v.ip = rnd(9, 200);
      const src = valToBase(v, 10), ans = valToBase(v, b);
      const fr = fracToBase(v.fn, v.j, b);
      let ex = `<b>Partea întreagă</b> – împărțiri succesive la ${b}, resturile citite de jos în sus:<br>` +
        intDivSteps(v.ip, b).join("<br>") + `<br>→ ${intToBase(v.ip, b)}`;
      if (v.fn) ex += `<br><br><b>Partea fracționară</b> – înmulțiri succesive cu ${b}, părțile întregi citite de sus în jos:<br>` +
        fr.steps.join("<br>") + `<br>→ 0,${fr.s}`;
      ex += `<br><br><b>Răspuns:</b> ${fmt(src, 10)} = ${fmt(ans, b)}`;
      return { topic: "numeratie", type: "numeric", prompt: `Convertește ${fmt(src, 10)} în baza ${b}.`, answer: [ans], explanation: ex, points: 2 };
    },
    base_to_dec() {
      const b = pick([2, 8, 16]);
      const v = randValue(Math.random() < 0.7);
      if (b === 2) v.ip = rnd(9, 130);
      const src = valToBase(v, b), ans = valToBase(v, 10);
      const ex = `Se scrie forma dezvoltată (fiecare cifră înmulțită cu puterea bazei):<br>${fmt(src, b)} = ${expandSteps(src, b)} = <b>${ans.replace(".", ",")}</b>`;
      return { topic: "numeratie", type: "numeric", prompt: `Convertește ${fmt(src, b)} în baza 10.`, answer: [ans], explanation: ex, points: 2 };
    },
    base_to_base() {
      const [from, to] = pick([[8, 16], [16, 8], [2, 8], [2, 16], [8, 2], [16, 2]]);
      const v = randValue(Math.random() < 0.7);
      const src = valToBase(v, from), ans = valToBase(v, to);
      const bin = valToBase(v, 2);
      let ex = "";
      if (from !== 2) ex += `Fiecare cifră în baza ${from} → grup de ${from === 8 ? 3 : 4} cifre binare:<br>${fmt(src, from)} = (${groupSteps(src, from)})${sub(2)}<br>`;
      if (to !== 2) ex += `Se grupează cifrele binare câte ${to === 8 ? 3 : 4} pornind de la virgulă (spre stânga pentru partea întreagă, spre dreapta pentru partea fracționară, completând cu zerouri):<br>(${bin.replace(".", ",")})${sub(2)} = (${groupSteps(ans, to)})${sub(2)} = ${fmt(ans, to)}`;
      else ex += `→ ${fmt(ans, 2)} (zerourile din stânga părții întregi și din dreapta părții fracționare se omit).`;
      return { topic: "numeratie", type: "numeric", prompt: `Convertește ${fmt(src, from)} în baza ${to}.`, answer: [ans], explanation: ex, points: 2 };
    },
    bin_arith() {
      const op = pick(["+", "-"]);
      let a = rnd(20, 120), c = rnd(5, 90);
      if (op === "-" && c > a) [a, c] = [c, a];
      if (a === c) a += 7;
      const r = op === "+" ? a + c : a - c;
      const A = a.toString(2), C = c.toString(2), R = r.toString(2);
      const ex = op === "+"
        ? `Reguli: 0+0=0, 0+1=1, 1+0=1, 1+1=10 (scriem 0, transport 1), 1+1+1=11 (scriem 1, transport 1).<br>${A} + ${C} = <b>${R}</b><br>Verificare în zecimal: ${a} + ${c} = ${r}.`
        : `Reguli: 0−0=0, 1−0=1, 1−1=0, 0−1=1 cu împrumut de la rangul următor (10−1=1).<br>${A} − ${C} = <b>${R}</b><br>Verificare în zecimal: ${a} − ${c} = ${r}.`;
      return { topic: "numeratie", type: "numeric", prompt: `Calculează în binar: (${A})${sub(2)} ${op === "+" ? "+" : "−"} (${C})${sub(2)}`, answer: [R], explanation: ex, points: 1 };
    },
    min_base() {
      const digs = rnd(3, 5); let maxd = rnd(1, 15); let s = "";
      for (let i = 0; i < digs; i++) s += DIG[rnd(0, maxd)];
      if (s[0] === "0") s = "1" + s.slice(1);
      const m = Math.max(...[...s].map((c) => DIG.indexOf(c)));
      const ans = String(Math.max(2, m + 1));
      return { topic: "numeratie", type: "numeric", prompt: `Care este cea mai mică bază x pentru care numărul (${s})<sub>x</sub> este scris corect?`, answer: [ans],
        explanation: `Cea mai mare cifră din număr este ${DIG[m]} (= ${m}). Baza trebuie să fie mai mare decât orice cifră folosită, deci x = ${m} + 1 = <b>${ans}</b>${m + 1 < 2 ? " (baza minimă posibilă este 2)" : ""}.`, points: 1 };
    },
    code_len() {
      const n = rnd(5, 1000);
      let m = 0; while ((1 << m) < n) m++;
      const unused = (1 << m) - n;
      const which = pick(["m", "unused"]);
      const base = `Formula: m = log<sub>2</sub>n, rotunjit în sus (adică cea mai mică valoare m pentru care 2<sup>m</sup> ≥ n). Cuvinte neutilizate = 2<sup>m</sup> − n.<br>Calcule: 2<sup>${m - 1}</sup> = ${1 << (m - 1)} &lt; ${n} ≤ 2<sup>${m}</sup> = ${1 << m}, deci m = ${m}; neutilizate = ${1 << m} − ${n} = ${unused}.`;
      return which === "m"
        ? { topic: "info_codificare", type: "numeric", prompt: `Trebuie codificate ${n} mesaje distincte cu cuvinte binare de lungime egală. Care este lungimea minimă m a cuvintelor?`, answer: [String(m)], explanation: base + `<br><b>Răspuns: m = ${m}</b>`, points: 1 }
        : { topic: "info_codificare", type: "numeric", prompt: `${n} mesaje sunt codificate cu cuvinte binare de lungime minimă egală. Câte cuvinte binare de acea lungime rămân neutilizate?`, answer: [String(unused)], explanation: base + `<br><b>Răspuns: ${unused} cuvinte neutilizate</b>`, points: 1 };
    },
    info_msg() {
      const k = rnd(1, 10), n = 1 << k;
      return { topic: "info_cantitate", type: "numeric", prompt: `O sursă de informație are ${n} mesaje posibile, egal probabile. Câtă informație (în biți) conține un mesaj?`, answer: [String(k)],
        explanation: `Formula: I = log<sub>2</sub>n.<br>Calcule: I = log<sub>2</sub>${n} = ${k}, pentru că 2<sup>${k}</sup> = ${n}.<br><b>Răspuns: ${k} biți</b>`, points: 1 };
    },
    image_kb() {
      const color = Math.random() < 0.35;
      // aleg valori care dau un număr întreg de KB
      const mx = 1 << rnd(5, 10), my = 1 << rnd(5, 9), k = rnd(1, 8), n = 1 << k;
      const c = color ? 3 : 1;
      const bits = c * mx * my * k;
      if (bits % (8 * 1024) !== 0) return generators.image_kb();
      const kb = bits / 8 / 1024;
      const f = color ? "I = 3 · m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n" : "I = m<sub>x</sub> · m<sub>y</sub> · log<sub>2</sub>n";
      return { topic: "info_imagine", type: "numeric",
        prompt: `O imagine ${color ? "color" : "monocromă"} are ${mx} × ${my} microzone (pixeli) și ${n} ${color ? "niveluri (cuante) pentru fiecare culoare de bază" : "niveluri de luminanță"}. Determină cantitatea de informație din imagine în KB.`,
        answer: [String(kb)],
        explanation: `Formula: ${f}.<br>Calcule: I = ${c > 1 ? "3 · " : ""}${mx} · ${my} · log<sub>2</sub>${n} = ${c > 1 ? "3 · " : ""}${mx} · ${my} · ${k} = ${bits} biți<br>${bits} : 8 = ${bits / 8} B<br>${bits / 8} : 1024 = <b>${kb} KB</b>`, points: 3 };
    },
    sound() {
      const T = rnd(2, 20), dt = pick([0.5, 0.25, 0.1, 1, 2]);
      const smin = rnd(0, 10), ds = pick([0.5, 1, 2]);
      const nq = 1 << rnd(2, 6); // n de cuante putere a lui 2
      const smax = smin + (nq - 1) * ds;
      const m = Math.round(T / dt) + 1, I = Math.log2(nq), V = m * I;
      const which = pick(["n", "m", "V"]);
      const intro = `Un mesaj continuu ia valori în intervalul [${smin}; ${smax}], pasul de cuantificare Δs = ${String(ds).replace(".", ",")}, durata mesajului T = ${T} s, perioada de eșantionare Δt = ${String(dt).replace(".", ",")} s.`;
      const ex = `Relații: n = |s<sub>max</sub> − s<sub>min</sub>| / Δs + 1; m = T / Δt + 1; I = log<sub>2</sub>n; V = m · I.<br>n = (${smax} − ${smin}) / ${String(ds).replace(".", ",")} + 1 = ${nq}<br>m = ${T} / ${String(dt).replace(".", ",")} + 1 = ${m}<br>I = log<sub>2</sub>${nq} = ${I} biți<br>V = ${m} · ${I} = ${V} biți`;
      const map = { n: ["Câte cuante n sunt?", nq], m: ["Câte eșantioane m sunt?", m], V: ["Ce cantitate de informație V (în biți) conține mesajul?", V] };
      return { topic: "info_sunet", type: "numeric", prompt: intro + " " + map[which][0], answer: [String(map[which][1])], explanation: ex, points: 2 };
    },
    ascii() {
      const kind = pick(["upper", "lower", "digit"]);
      const base = { upper: 65, lower: 97, digit: 48 }[kind];
      const span = kind === "digit" ? 9 : 25, off = rnd(0, span);
      const ch = String.fromCharCode(base + off);
      const ref = { upper: "'A' = 65", lower: "'a' = 97", digit: "'0' = 48" }[kind];
      const dir = Math.random() < 0.5;
      return dir
        ? { topic: "info_codificare", type: "numeric", prompt: `Se știe că în ASCII ${ref}, iar literele/cifrele au coduri consecutive. Cât este Ord('${ch}')?`, answer: [String(base + off)], explanation: `${ref}; '${ch}' este la distanța ${off} → ${base} + ${off} = <b>${base + off}</b>`, points: 1 }
        : { topic: "info_codificare", type: "short", prompt: `Se știe că în ASCII ${ref}, iar literele/cifrele au coduri consecutive. Ce caracter întoarce Chr(${base + off})?`, answer: [ch], caseSensitive: true, explanation: `${base + off} − ${base} = ${off} → al ${off}-lea caracter după ${ref.split(" ")[0]} → <b>${ch}</b>`, points: 1 };
    },
  };

  window.GEN = {
    kinds: {
      pow2: "Câte coduri cu m biți (2^m)",
      pas_expr: "Pascal: tipul / valoarea unei expresii",
      pas_str: "Pascal: expresii cu șiruri (Length, Copy, Pos, +, =)",
      order4: "Ordonează 4 numere din baze diferite",
      compare2: "Semnul dintre două numere (<, =, >)",
      valid_bases: "În ce baze e scris corect numărul",
      odd_digits: "Câte cifre impare admite o bază",
      unknown_base: "Baza necunoscută x",
      video: "Imagini RGB și video (Mbiți, MB)",
      text_size: "Câte coduri încap în n KB",
      dec_to_base: "Zecimal → binar / octal / hexa",
      base_to_dec: "Binar / octal / hexa → zecimal",
      base_to_base: "Între 2, 8, 16 (prin grupare)",
      bin_arith: "Adunare / scădere în binar",
      min_base: "Baza minimă a unui număr",
      code_len: "Lungimea minimă a codului, cuvinte neutilizate",
      info_msg: "I = log₂n",
      image_kb: "Cantitatea de informație dintr-o imagine (KB)",
      sound: "Mesaje continue: cuante, eșantioane, V",
      ascii: "Coduri ASCII",
    },
    make(kind) {
      const k = kind === "mix" ? pick(Object.keys(generators)) : kind;
      const q = generators[k]();
      q.id = "gen-" + k; q.source = "Generator (" + this.kinds[k] + ")"; q.generated = true;
      return q;
    },
  };
})();
