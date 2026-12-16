const C = "teza11-v4";
const F = ["./", "index.html", "fisa.js", "gen.js", "data/bank_part1.js", "data/bank_part2.js", "data/bac_part1.js", "data/bac_part2.js", "app.js", "lessons.js", "data/site.js", "data/site_theory.js", "data/bank_pascal.js", "data/manual.js", "data/manual_defs.js", "data/corr_bank1.js", "data/corr_bank2.js", "data/corr_bac1.js", "data/corr_bac2.js", "manifest.webmanifest", "icon.svg"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => Promise.all(F.map(f => c.add(f).catch(() => {}))))));
self.addEventListener("fetch", e => e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request))));
