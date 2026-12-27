// Schätzt, wie viele Punkte ein Item bringt: node tests/items.js [Teams]
// Nimmt das Modell der Spiele aus balance.js und schreibt bei jedem Spiel mit, wer wann wie viel holt. Eingesetzt wird zu einem zufälligen Zeitpunkt
// Das ist eine Schätzung, kein Durchlauf der Show. Angriffe am Handy rechnet es als eine verlorene Frage, also als Obergrenze
const fs = require('fs'), path = require('path');
const quelle = fs.readFileSync(path.join(__dirname, 'balance.js'), 'utf8').split('const zeilen')[0];
const { SPIELE, k, T, alle } = new Function('process', quelle + ';return{SPIELE,k,T,alle}')(process);
const LAEUFE = 1500, r = Math.random, schnitt = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
// Fragen pro Spiel in normaler Länge, wie in balance.js
const FRAGEN = { bust: 4, wand: 16, blitz: 10, echt: 7, reihe: 3, wer: 4, emoji: 7, raus: 6, umriss: 5, ohr: 5, hoelle: 5, arena: 3, verbot: 1, buehne: T, euch: 5, tempo: 9, fall: 5, flunker: 4, krakel: T, post: 1, bombe: 7, top: 2, flagge: 6, logo: 7, pixel: 7, misch: 7, pferde: 3, boss: 7, loot: 1, nie: 5, karten: 2, spruch: 2 };
const lauf = f => { const log = [], p = new Proxy(alle.map(() => 0), { set(o, i, v) { if (/^\d+$/.test(i) && v !== o[i]) log.push([+i, v - o[i]]); o[i] = v; return true; } }); f(p); return { log, p: [...p] }; };
// Was ein Team aus der Reihe seiner Gewinne macht. ab = ab hier ist das Item da
const turbo = (l, min = 0) => { const x = l.find(v => v > 0 && v >= min); return x ? Math.min(x, 300) : 0; };
const dieb = l => { const x = l.find(v => v >= 100); return x ? Math.round(Math.min(x / 2, 200) / 10) * 10 : 0; };
const spalten = ['Turbo', 'Turbo ab 100', 'Taschendieb', 'Wette', 'Handschlag', 'eine Frage'], zeilen = [];
for (const [n, f] of Object.entries(SPIELE)) {
  const s = spalten.map(() => []);
  for (let q = 0; q < LAEUFE; q++) {
    const { log, p } = lauf(f), i = r() * T | 0, j = (i + 1 + (r() * (T - 1) | 0)) % T, ab = r() * log.length * .8 | 0, von = x => log.slice(ab).filter(e => e[0] === x).map(e => e[1]);
    s[0].push(turbo(von(i))); s[1].push(turbo(von(i), 100)); s[2].push(dieb(von(j)));
    s[3].push(p.filter(x => x > p[i]).length < Math.ceil(T / 2) ? 200 : -50);
    s[4].push(T < 3 ? 0 : Math.min(150, Math.max(0, von(j).reduce((a, b) => a + b, 0) * .25)));
    s[5].push(Math.max(0, p[i]) / FRAGEN[n]);
  }
  zeilen.push([n, ...s.map(schnitt)]);
}
console.log(`${T} Teams, durchschnittlicher Gewinn in Punkten\n` + 'Spiel'.padEnd(10) + spalten.map(x => x.padStart(14)).join(''));
for (const z of [...zeilen, ['Schnitt', ...spalten.map((_, i) => schnitt(zeilen.map(z => z[i + 1])))]]) console.log(z[0].padEnd(10) + z.slice(1).map(x => String(Math.round(x)).padStart(14)).join(''));
console.log(`Glückslos: ${.3 * 0 + .36 * 100 + .24 * 200 + .1 * 400} Punkte im Schnitt, bei jedem Spiel gleich.`);
// Wer sich auskennt, wettet besser: Gewinn der Wette für das schwächste, das mittlere und das stärkste Team
const w = [0, T >> 1, T - 1].map(i => schnitt(Object.values(SPIELE).map(f => schnitt(Array.from({ length: 300 }, () => { const { p } = lauf(f); return p.filter(x => x > p[i]).length < Math.ceil(T / 2) ? 200 : -50; })))));
console.log(`Wette nach Können: schwächstes Team ${w.map(Math.round).join(', mittleres ').replace(/, mittleres (-?\d+)$/, ', stärkstes $1')}`);
