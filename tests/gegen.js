// Gewinnt der Erste in 40 bis 50 von 100 Spielen? node tests/gegen.js
// Spielt die Regeln aus show/gegenregeln.js mit nachgebauten Menschen durch: Sie zielen ungenau, reagieren nach rund einer Viertelsekunde und schlafen manchmal.
// Beim Hütchenspiel und beim Bosskampf entscheidet, was Menschen sehen und wissen. Dort sind die Trefferquoten Annahmen, sie stehen unten
const vm = require('vm'), fs = require('fs'), path = require('path');
const R = vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'show', 'gegenregeln.js'), 'utf8') + ';({GEGM,rieseWelt,seilWelt,ochsWelt,torRunden,torZiel,huetTempo,huetSieg,bossLeben,bossSchaden,gegenPunkte})', { Math });
const r = Math.random, norm = (m, s) => m + s * Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()), zu = (a, b, x) => Math.max(a, Math.min(b, x));

const SPIELE = {
  riese(T) {
    const B = 620, w = R.rieseWelt(T, 0, B), z = w.L.map(() => ({ an: -1 })); let bereit = 20;
    for (;;) {
      if (w.schritt()) return w.sieg;
      const g = w.r, vorher = l => { let x = l.x + l.d * w.v * 28; return x < 8 ? 16 - x : x > B - 8 ? 2 * (B - 8) - x : x; };
      if (g.ph === 'schwebt') {
        if (g.n === 1) bereit = w.t + 6 + r() * 34;
        // Der Riese hält dorthin vor, wo gleich jemand ist. Er schaut nur ab und zu ganz genau hin
        if (w.t >= bereit && r() < .16 && w.L.some(l => l && !l.platt && w.t + 28 >= l.un && Math.abs(vorher(l) + norm(0, 15) - g.x) < 22)) { w.druck(0); z.forEach(q => q.an = r() < .82 ? w.t + zu(9, 40, norm(18, 4.5)) : -1); }
      }
      w.L.forEach((l, i) => {
        if (!l) return;
        if (z[i].an === w.t && (g.ph === 'zielt' || g.ph === 'faellt')) {
          const rest = (g.ph === 'zielt' ? 28 : 13) - g.n, so = Math.abs(l.x + l.d * w.v * rest - g.x), um = Math.abs(l.x - l.d * w.v * rest - g.x);
          if (so < 46 && um > so) w.druck(i);
        } else if (r() < .004) w.druck(i);
      });
    }
  },
  seil(T) {
    const w = R.seilWelt(T, 0), k = w.G.map(() => zu(.03, .2, norm(.085, .025)));
    const plan = w.S.map(s => w.G.map((_, i) => r() < .04 ? 99 : s + norm(.015, k[i])));
    for (let t = 0; ; t += .016) { if (w.bis(t)) return w.sieg; plan.forEach(p => p.forEach((x, i) => { if (x > t - .016 && x <= t) w.druck(i, x); })); }
  },
  ochs(T) {
    const w = R.ochsWelt(T, 0), z = w.L.map(() => ({ takt: 62.5 / zu(3.5, 7.5, norm(5.4, .7)), n: 0, halt: 0, los: 0 })); let bereit = 40;
    for (;;) {
      if (w.schritt()) return w.sieg;
      if (w.o.ph === 'weg' && w.o.n === 1) bereit = w.t + w.ruhe + r() * 40;
      if (w.t >= bereit && w.druck(0)) z.forEach(q => { q.halt = w.t + zu(9, 60, norm(17, 4) + (r() < .07 ? 16 : 0)); q.los = 1e9; });
      if (w.neu.includes('weg')) z.forEach(q => q.los = w.t + zu(5, 30, norm(14, 4)));
      w.L.forEach((l, i) => { const q = z[i]; if (!l || w.t < q.n || (w.t >= q.halt && w.t < q.los)) return; q.n = w.t + q.takt; if (w.t >= q.los) q.halt = 1e9; w.druck(i); });
    }
  },
  torwart(T) { let g = 0; const n = R.torRunden(T); for (let k = 0; k < n; k++) { const e = r() * 3 | 0; for (let i = 1; i < T; i++) if ((r() * 3 | 0) === e) g += k === n - 1 ? 2 : 1; } return g >= R.torZiel(T); },
  // Annahme: Bei Tempo 1 finden 62 von 100 die Münze, pro Zehntel schneller sechs weniger. Alle sehen dasselbe, darum irren sie sich oft gemeinsam
  huetchen(T) { let q = null, f = 0, n = 0, ok; for (let k = 0; k < R.GEGM.huetchen.runden; k++) { const p = zu(.25, .95, norm(.62, .12) - (1 - R.huetTempo(k, q)) * .6); ok = 0; for (let i = 1; i < T; i++) ok += r() < p; f += T - 1 - ok; n += T - 1; q = ok / (T - 1); } return R.huetSieg(f, n, T - 1 - ok, T - 1); },
  // Alle Teams gleich stark. Der Abend selbst ist mal stärker, mal schwächer besetzt
  boss(T, l = 'normal', stark = null) {
    const n = { kurz: 5, normal: 7, omega: 9 }[l], st = Array.from({ length: n }, (_, i) => i < n / 3 ? 1 : i < n * 2 / 3 ? 2 : 3); let hp = R.bossLeben(T, st); const s = stark ?? norm(0, .1);
    for (const h of st) { const p = zu(.25, .97, .82 - .14 * h + s), b = r() < p; let t = 0; for (let i = 1; i < T; i++) t += r() < p; hp -= R.bossSchaden(T, h, t, b); if (hp <= 0) return false; } return true;
  }
};
module.exports = { SPIELE, R };
if (require.main === module) {
  const LAEUFE = +process.argv[2] || 4000, TS = [2, 3, 4, 5, 6, 7, 8, 9, 10]; let schlecht = 0;
  const zeile = (n, f, streng = 1) => { const q = TS.map(T => { let s = 0; for (let k = 0; k < LAEUFE; k++) s += f(T); return s / LAEUFE * 100; }); const aus = q.map(x => { const ok = x >= 38 && x <= 52; if (!ok && streng) schlecht++; return (x.toFixed(0) + (ok ? ' ' : '!')).padStart(5); }); console.log(n.padEnd(22) + aus.join('')); };
  console.log('Siege des Ersten in Prozent\nTeams'.padEnd(50) + TS.map(t => String(t).padStart(4) + ' ').join(''));
  for (const [n, f] of Object.entries(SPIELE)) if (n !== 'boss') zeile(n, f);
  for (const l of ['kurz', 'normal', 'omega']) zeile('boss ' + l, T => SPIELE.boss(T, l));
  zeile('boss, schwache Runde', T => SPIELE.boss(T, 'normal', -.15), 0); zeile('boss, starke Runde', T => SPIELE.boss(T, 'normal', .15), 0);
  if (schlecht) { console.error(`${schlecht} Werte ausserhalb von 40 bis 50 Prozent (Spielraum 2)`); process.exit(1); }
}
