// Schätzt, wie viel jedes Spiel zählt: node tests/balance.js [Teams]
// Spielt jedes Spiel in normaler Länge viele Male mit unterschiedlich starken Teams nach.
// Das ist ein vereinfachtes Modell der Punkteregeln, nicht das Spiel selbst. Wer Punkte im Spiel ändert, ändert sie auch hier
const T = +process.argv[2] || 4, LAEUFE = 4000, r = Math.random, alle = [...Array(T).keys()];
const k = alle.map(i => T < 2 ? .5 : .35 + .3 * i / (T - 1)); // so oft weiss ein Team die Antwort
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const preise = T < 3 ? [300, 100] : T < 4 ? [300, 200] : T < 7 ? [300, 200, 100] : [300, 250, 200, 150, 100, 50];
const platz = (p, F = 1) => alle.map(i => ({ i, v: k[i] + r() * 1.2 })).sort((a, b) => b.v - a.v).forEach((x, j) => p[x.i] += Math.round((preise[j] || 0) * F / 10) * 10);
// Eine Buzzerfrage. wert() liefert die Punkte im Moment des Buzzerns, l = wie leicht die Frage ist
// Wer falsch liegt, verliert die Hälfte und ist raus. Die anderen dürfen weiterraten
const buzz = (p, wert, l = 1, malus = .5, raus = -1) => {
  const w = wert(), da = alle.filter(i => i !== raus).map(i => ({ i, ok: r() < k[i] * l, t: r() - k[i] * .5 })).filter(x => x.ok || r() < .1).sort((a, b) => a.t - b.t);
  for (const x of da) { if (x.ok) { p[x.i] += w; return x.i; } p[x.i] -= w * malus; } return -1;
};
const stufen = (a, b, s) => () => Math.max(b, a - (r() * 5 | 0) * s), mal = (n, f) => p => { for (let i = 0; i < n; i++) f(p, i); };
const jeder = f => p => alle.forEach(i => p[i] += f(k[i], i));
const faellt = () => 300 - 10 * (r() * 16 | 0);
const bild = n => mal(n, p => buzz(p, stufen(250, 50, 50), 1.5));
const SPIELE = {
  // Zuerst schätzen, dann setzen: Wer sich auskennt, setzt mehr
  bust: mal(4, p => { const z = alle.map(i => { const nah = r() - k[i] * .4; return { i, nah, e: [50, 100, 150][Math.max(0, Math.min(2, Math.round(2 - nah * 2 + (r() - .5) * 2)))] }; }).sort((a, b) => a.nah - b.nah); let j = 0; z.forEach(x => { if (r() < .55 * Math.max(0, x.nah + .1)) p[x.i] -= x.e; else { p[x.i] += j === 0 ? 2 * x.e : j === 1 && T > 3 ? x.e : 0; j++; } }); }),
  // 12 Züge auf einem Brett mit sechs mal fünf Feldern, ein Zug zählt doppelt. Jedes zweite Mal greift jemand nach dem teuersten Feld, sonst irgendeins
  wand: p => { const frei = [1, 2, 3, 4, 5].map(() => 6), dj = 1 + (r() * 11 | 0); for (let z = 0; z < 12; z++) { let h = 4; while (!frei[h]) h--; if (r() < .5) { let x = r() * frei.reduce((a, b) => a + b, 0); h = 0; while ((x -= frei[h]) >= 0) h++; } frei[h]--; buzz(p, () => 40 * (h + 1) * (z === dj ? 2 : 1), 1.3 - .15 * h); } },
  blitz: mal(10, p => buzz(p, () => 150, 1.2)),
  echt: p => alle.forEach(i => { let s = 0; for (let q = 0; q < 7; q++) if (r() < .4 + k[i] * .5) p[i] += 100 + (++s > 2 ? 50 : 0); else s = 0; }),
  // Je Paar einmal würfeln, 50 weniger pro vertauschtes Paar
  reihe: mal(3, p => alle.forEach(i => { let f = 0; for (let q = 0; q < 10; q++) f += r() > .62 + k[i] * .5; p[i] += Math.max(0, 300 - 50 * f); })),
  wer: mal(4, p => buzz(p, () => [400, 300, 200, 150, 100][r() * 5 | 0], 1.6)),
  emoji: mal(7, p => buzz(p, () => r() < .6 ? 200 : 100, 1.3)),
  raus: mal(6, p => buzz(p, () => 200, 1.3)),
  umriss: mal(5, p => { buzz(p, stufen(250, 50, 50), 1.2); if (r() < .5) p[r() * T | 0] += 100; }),
  ohr: mal(5, p => buzz(p, () => [300, 200, 100][r() * 3 | 0], 1.4)),
  hoelle: mal(5, p => platz(p, 2 / 3)), arena: mal(3, p => platz(p)),
  verbot: jeder(x => Math.max(0, Math.round(3 + x * 6 + (r() - .5) * 5)) * 80),
  // Der Wert fällt in Zehnerschritten von 300 auf 150, wer vorspielt oder zeichnet, bekommt 60 Prozent davon
  buehne: p => alle.forEach(t => { const w = faellt(); if (buzz(p, () => w, 1.6, 0, t) >= 0) p[t] += Math.round(w * .06) * 10; }),
  euch: p => { for (let q = 0; q < 5; q++) { alle.forEach(i => p[i] += (r() < .5 ? 75 : 0) + (r() < .5 ? 75 : 0)); if (r() < .6) p[r() * T | 0] += 100; } },
  tempo: p => alle.forEach(i => { let s = 0; for (let q = 0; q < 9; q++) if (r() < .2 + k[i] * .9) p[i] += (50 + (r() * 6 | 0) * 10 + (++s > 2 ? 50 : 0)) * (q > 7 ? 2 : 1); else s = 0; }),
  // 20 Punkte pro Jeton und Runde. Wer sich sicher ist, setzt alles auf eine Tür und liegt damit öfter richtig, sonst liegen sechs von zehn auf der besten
  fall: jeder(x => { let j = 10, s = 0; [2, 2, 2, 3, 3].forEach(t => { const sicher = r() < x, v = sicher ? j : Math.ceil(j * .6), g = r() < (sicher ? (t < 3 ? .7 : .62) + x * .3 : (t < 3 ? .2 : .12) + x * .5) ? v : r() < .5 ? j - v : 0; s += g * 20; j = g || 2; }); return s; }),
  flunker: mal(4, p => { const n = Math.max(4, T + 1); alle.forEach(i => { if (r() < .15 + k[i] * .5) p[i] += 200; else { const z = r() * (n - 1) | 0; if (z < T && z !== i) p[z] += T > 6 ? 50 : 100; } }); }),
  krakel: p => alle.forEach(t => { if (r() < .85) { const z = mix(alle.filter(i => i !== t)).sort((a, b) => k[b] + r() - k[a] - r())[0]; const w = faellt(); p[z] += w; p[t] += Math.round(w * .06) * 10; } }),
  post: p => alle.forEach(i => { let z; do z = r() * T | 0; while (z === i); p[z] += 150; }),
  bombe: mal(7, p => { const d = alle.map(i => ({ i, v: r() * (1.3 - k[i]) })).sort((a, b) => b.v - a.v)[0].i; alle.forEach(i => p[i] += i === d ? -100 : 100); }),
  // Alle gleichzeitig, 60 Sekunden: gemeinsam gefunden 50, allein gefunden 100, drei Fehler sind das Ende
  top: mal(2, p => { const hat = alle.map(i => { const l = Array(10).fill(false); let leb = 3; for (let q = 0; q < 9 && leb; q++) { const j = Math.min(9, Math.abs(r() + r() - 1) * 11 | 0); if (r() < .3 + k[i] * .9) l[j] = true; else if (r() < .5) leb--; } return l; }); for (let j = 0; j < 10; j++) { const w = alle.filter(i => hat[i][j]); w.forEach(i => p[i] += w.length < 2 ? 100 : 50); } }),
  flagge: bild(6), logo: bild(7), pixel: bild(7), misch: bild(7),
  pferde: mal(3, p => { const q = [2, 3, 4, 5, 6, 6], sum = q.reduce((a, x) => a + 1 / x, 0); let z = r() * sum, s = 0; while ((z -= 1 / q[s]) > 0) s++; const zw = r() * 6 | 0; alle.forEach(i => { const w = r() * 6 | 0, e = (T > 5 ? [25, 50, 100] : [50, 100, 150])[r() * 3 | 0]; if (w === s) p[i] += e * (.83 * q[s] * sum - 1); else if (w !== zw) p[i] -= e; }); }),
  // Der Erste ist der Boss, und das ist oft das stärkste Team. Leben und Schaden wie in show/gegenregeln.js
  boss: p => { const e = r() < .5 ? T - 1 : r() * T | 0, st = [1, 1, 1, 2, 2, 3, 3]; let hp = 13 * (T < 3 ? 22 : 21); for (const h of st) { if (hp <= 0) break; const w = alle.map(i => r() < .2 + k[i] * .9); w.forEach((ok, i) => { if (ok) p[i] += h * 50; }); if (!w[e]) hp -= h * 100 * w.filter((ok, i) => ok && i !== e).length / Math.max(1, T - 1); } if (hp > 0) p[e] += 200; else alle.forEach(i => { if (i !== e) p[i] += T < 3 ? 200 : 150; }); },
  // Fünf Minispiele, in denen der Erste gegen alle antritt, wie gegenPunkte() in show/gegenregeln.js
  gegen: mal(5, p => { const e = r() < .5 ? T - 1 : r() * T | 0, F = 2 / 3, sieg = r() < .45; if (T < 3) { p[e] += (sieg ? 300 : 100) * F; p[1 - e] += (sieg ? 100 : 300) * F; return; } if (sieg) p[e] += 250 * F; else alle.forEach(i => { if (i !== e) p[i] += 150 * F; }); const b = alle.filter(i => i !== e).sort((x, y) => k[y] + r() * 1.2 - k[x] - r() * 1.2)[0]; p[b] += 100 * F; }),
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
