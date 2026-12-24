// Schätzt, wie viel jedes Spiel zählt: node tests/balance.js [Teams]
// Spielt jedes Spiel in normaler Länge viele Male mit unterschiedlich starken Teams nach.
// Das ist ein vereinfachtes Modell der Punkteregeln, nicht das Spiel selbst. Wer Punkte im Spiel ändert, ändert sie auch hier
const T = +process.argv[2] || 4, LAEUFE = 4000, r = Math.random, alle = [...Array(T).keys()];
const k = alle.map(i => T < 2 ? .5 : .35 + .3 * i / (T - 1)); // so oft weiss ein Team die Antwort
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const preise = T < 3 ? [300, 100] : T < 4 ? [300, 200] : T < 7 ? [300, 200, 100] : [300, 250, 200, 150, 100, 50];
const platz = (p, F = 1) => alle.map(i => ({ i, v: k[i] + r() * 1.2 })).sort((a, b) => b.v - a.v).forEach((x, j) => p[x.i] += Math.round((preise[j] || 0) * F / 10) * 10);
// Eine Buzzerfrage. wert() liefert die Punkte im Moment des Buzzerns, l = wie leicht die Frage ist
const buzz = (p, wert, l = 1) => {
  const w = wert(), da = alle.map(i => ({ i, ok: r() < k[i] * l, t: r() - k[i] * .5 })).filter(x => x.ok || r() < .1).sort((a, b) => a.t - b.t)[0];
  if (!da) return; if (da.ok) p[da.i] += w; else { p[da.i] -= w / 2; alle.forEach(i => i !== da.i && (p[i] += 50)); }
};
const stufen = (a, b, s) => () => Math.max(b, a - (r() * 5 | 0) * s), mal = (n, f) => p => { for (let i = 0; i < n; i++) f(p, i); };
const jeder = f => p => alle.forEach(i => p[i] += f(k[i], i));
const bild = n => mal(n, p => buzz(p, stufen(250, 50, 50), 1.5));
const SPIELE = {
  bust: mal(4, p => { const z = alle.map(i => ({ i, e: [50, 100, 150, 200][r() * 4 | 0], v: r() - k[i] * .4 })).sort((a, b) => a.v - b.v); z.forEach((x, j) => { if (r() < .4 - k[x.i] * .4) p[x.i] -= x.e; else if (!j) p[x.i] += 2 * x.e; else if (j === 1 && T > 3) p[x.i] += x.e; }); }),
  wand: mal(16, (p, i) => buzz(p, () => 50 * (1 + i % 4), 1.3 - .15 * (i % 4))),
  blitz: mal(10, p => buzz(p, () => 150, 1.2)),
  echt: p => alle.forEach(i => { let s = 0; for (let q = 0; q < 7; q++) if (r() < .4 + k[i] * .5) p[i] += 100 + (++s > 2 ? 50 : 0); else s = 0; }),
  reihe: jeder(x => { let g = 0; for (let q = 0; q < 5; q++) g += r() < .3 + x * .7; return g * 80 + (g > 4 ? 200 : 0); }),
  wer: mal(4, p => buzz(p, () => [400, 300, 200, 150, 100][r() * 5 | 0], 1.6)),
  emoji: mal(7, p => buzz(p, () => r() < .6 ? 200 : 100, 1.3)),
  raus: mal(6, p => buzz(p, () => 200, 1.3)),
  umriss: mal(5, p => { buzz(p, stufen(250, 50, 50), 1.2); if (r() < .5) p[r() * T | 0] += 100; }),
  ohr: mal(5, p => buzz(p, () => [300, 200, 100][r() * 3 | 0], 1.4)),
  hoelle: mal(5, p => platz(p, 2 / 3)), arena: mal(3, p => platz(p)),
  verbot: jeder(x => Math.max(0, Math.round(3 + x * 6 + (r() - .5) * 5)) * 80),
  buehne: jeder(x => r() < .5 + x * .5 ? 200 + (r() * 7 | 0) * 50 : 0),
  euch: p => { for (let q = 0; q < 5; q++) { alle.forEach(i => p[i] += (r() < .5 ? 75 : 0) + (r() < .5 ? 75 : 0)); if (r() < .6) p[r() * T | 0] += 100; } },
  tempo: p => alle.forEach(i => { let s = 0; for (let q = 0; q < 9; q++) if (r() < .2 + k[i] * .9) p[i] += (50 + (r() * 6 | 0) * 10 + (++s > 2 ? 50 : 0)) * (q > 7 ? 2 : 1); else s = 0; }),
  fall: jeder(x => { let j = 10; for (let q = 0; q < 5; q++) { j = Math.round(j * (r() < .25 + x * .8 ? 1 - r() * .3 : r() * .3)); j = j || 1; } return j * 100; }),
  flunker: mal(4, p => { const n = Math.max(4, Math.min(T + 1, 11)); alle.forEach(i => { if (r() < .15 + k[i] * .5) p[i] += 200; else { const z = r() * (n - 1) | 0; if (z < T && z !== i) p[z] += 100; } }); }),
  krakel: p => alle.forEach(t => { if (r() < .85) { const z = mix(alle.filter(i => i !== t)).sort((a, b) => k[b] + r() - k[a] - r())[0]; p[z] += [300, 200, 150][r() * 3 | 0]; p[t] += 150; } }),
  post: p => { alle.forEach(q => { if (r() < .4) for (let s = 0; s < Math.min(4, T); s++) p[(q + s) % T] += 100; }); alle.forEach(i => { let z; do z = r() * T | 0; while (z === i); p[z] += 150; }); },
  bombe: mal(7, p => { const d = alle.map(i => ({ i, v: r() * (1.3 - k[i]) })).sort((a, b) => b.v - a.v)[0].i; alle.forEach(i => p[i] += i === d ? -100 : 100); }),
  top: mal(2, p => { const le = alle.map(() => 2); let d = r() * T | 0, n = 10; while (n && le.some(Boolean)) { if (le[d]) { if (r() < .35 + k[d] * .7) { p[d] += 60 + (10 - n) * 8; n--; } else le[d]--; } d = (d + 1) % T; } }),
  flagge: bild(6), logo: bild(7), pixel: bild(7), misch: bild(7),
  kuh: mal(3, p => { const q = [2, 3, 4, 5, 6, 6], sum = q.reduce((a, x) => a + 1 / x, 0); let z = r() * sum, s = 0; while ((z -= 1 / q[s]) > 0) s++; const zw = r() * 6 | 0; alle.forEach(i => { const w = r() * 6 | 0, e = [50, 100, 150][r() * 3 | 0]; if (w === s) p[i] += e * q[s]; else if (w !== zw) p[i] -= e; }); }),
  boss: p => { [50, 50, 50, 100, 100, 150, 150].forEach(h => alle.forEach(i => { if (r() < .2 + k[i] * .9) p[i] += h; })); alle.forEach(i => p[i] += 150); },
  loot: jeder(() => { const K = mix([50, 50, 50, 100, 100, 100, 150, 200, 0, 0]); let s = 0; const n = 2 + (r() * 3 | 0); for (let q = 0; q < n; q++) { if (!K[q]) return 0; s += K[q]; } return s; }),
  nie: mal(5, p => alle.forEach(i => { if (r() < .4) p[i] += r() < .4 ? 200 : 100; })), karten: p => { for (let q = 0; q < 2; q++) alle.forEach(i => { if (r() < .8) p[i] += 100 * (1 + r() * 3 | 0); }); },
  spruch: mal(2, p => { const s = r() * T | 0; alle.forEach(i => p[i] += i === s ? 400 : 100); })
};
const zeilen = [];
for (const [n, f] of Object.entries(SPIELE)) {
  let m = 0, b = 0, s = 0; for (let l = 0; l < LAEUFE; l++) { const p = alle.map(() => 0); f(p); const x = p.reduce((a, v) => a + v, 0) / T; m += x; b += Math.max(...p); s += Math.max(...p) - x; }
  zeilen.push([n, m / LAEUFE, b / LAEUFE, s / LAEUFE]);
}
const mitte = [...zeilen].sort((a, b) => a[3] - b[3])[zeilen.length >> 1][3];
console.log(`${T} Teams, normale Länge\nSpiel    Schnitt  bestes Team  Vorsprung  verglichen mit der Mitte`);
for (const [n, m, b, s] of zeilen.sort((a, b) => b[3] - a[3])) console.log(n.padEnd(9) + [m, b, s].map(x => String(Math.round(x / 10) * 10).padStart(8)).join('   ') + `   ${(s / mitte).toFixed(2)} ${'#'.repeat(Math.round(s / mitte * 10))}`);
