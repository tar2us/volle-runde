// Die Bühne der Abendshow: Samt mit echtem Faltenwurf, Messing, Kordeln, poliertes Parkett. Dazu die Rahmen für Karten und Tafeln
// Matt und glänzend bewusst gemischt: Samt, Tapete und Filz schlucken das Licht, Messing, Lampen und Boden werfen es zurück
const { S } = require('./symbole');
const W = 1920, H = 1080, TI = '#26080f';
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rampe = (l, t) => { t = Math.max(0, Math.min(1, t)); let i = 1; while (i < l.length - 1 && l[i][0] < t) i++; const [p, a] = l[i - 1], [q, b] = l[i], k = (t - p) / (q - p), x = hex(a), y = hex(b); return 'rgb(' + x.map((v, j) => Math.round(v + (y[j] - v) * k)).join(' ') + ')'; };
const SAMT = [[0, '#28030d'], [.25, '#520a1a'], [.55, '#8a1426'], [.8, '#b42036'], [.94, '#d84a57'], [1, '#c63345']];
const MS = [[0, '#8a4d12'], [.3, '#d08a24'], [.55, '#f2b73c'], [.8, '#ffe9a8'], [1, '#fff8dc']];
// Eine Falte: links steigt sie steil ins Licht, rechts fällt sie weich in den Schatten
const weich = t => t * t * (3 - 2 * t), falte = p => { p -= Math.floor(p); return p < .36 ? weich(p / .36) : 1 - weich((p - .36) / .64); };
const f1 = v => v.toFixed(1), linie = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const messing = (d, w) => linie(d, TI, w + 5) + linie(d, '#9c5b16', w) + linie(d, '#e3a430', w * .66, `transform="translate(0 ${-w * .1})"`) + linie(d, '#ffe9a8', w * .26, `transform="translate(0 ${-w * .2})"`);
const pip = n => S[n].filter(([c]) => c !== 'weiss' && c !== 'grau').map(([, d]) => `<path d="${d}"/>`).join('');

const DEFS = `<svg width="0" height="0" style="position:absolute"><defs>
<radialGradient id="vlicht" gradientUnits="userSpaceOnUse" cx="960" cy="470" r="1150"><stop offset="0" stop-color="#fff2d8" stop-opacity=".1"/><stop offset=".42" stop-color="#fff2d8" stop-opacity="0"/><stop offset=".62" stop-color="#14020a" stop-opacity=".1"/><stop offset="1" stop-color="#14020a" stop-opacity=".62"/></radialGradient>
<linearGradient id="voben" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14020a" stop-opacity=".72"/><stop offset=".16" stop-color="#14020a" stop-opacity=".3"/><stop offset=".34" stop-color="#14020a" stop-opacity="0"/><stop offset=".62" stop-color="#14020a" stop-opacity=".08"/><stop offset=".68" stop-color="#14020a" stop-opacity=".42"/><stop offset=".78" stop-color="#14020a" stop-opacity=".1"/><stop offset="1" stop-color="#14020a" stop-opacity=".45"/></linearGradient>
<linearGradient id="vholz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#92532c"/><stop offset=".45" stop-color="#6a3519"/><stop offset="1" stop-color="#38170c"/></linearGradient>
<radialGradient id="vglas" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fffef4"/><stop offset=".45" stop-color="#ffe9a4"/><stop offset="1" stop-color="#ee9a2a"/></radialGradient><radialGradient id="vhof"><stop offset="0" stop-color="#ffd987" stop-opacity=".5"/><stop offset="1" stop-color="#ffb040" stop-opacity="0"/></radialGradient>
<linearGradient id="vspiegel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></linearGradient>
<filter id="vweich" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter><filter id="vfein" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
</defs></svg>`;

// Schmal, damit in der Mitte Platz für Text bleibt
const breite = y => y < 640 ? 186 - 104 * Math.pow(Math.max(0, y) / 640, 1.5) : 82 + 46 * Math.sin((y - 640) / 380 * Math.PI / 2);
function vorhang() {
  const N = 84, X = (u, y) => breite(y) * (u + .014 * Math.sin(y / 150 + u * 8)) - 6, ys = Array.from({ length: 30 }, (_, i) => -20 + i * 36.2), kante = ys.map(y => `${f1(X(1, y))} ${y}`).join('L');
  let s = `<path d="M-40 -20L${kante}L-40 1040z" fill="#0c0106" opacity=".6" filter="url(#vweich)" transform="translate(20 10)"/><path d="M-40 -20L${kante}L-40 1040z" fill="${TI}" stroke="${TI}" stroke-width="5"/>`;
  for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N + .004, c = rampe(SAMT, .05 + .95 * falte(Math.pow(a, .92) * 4.4 + .1)); s += `<path d="M${ys.map(y => `${f1(X(a, y))} ${f1(y)}`).join('L')}L${[...ys].reverse().map(y => `${f1(X(b, y))} ${f1(y)}`).join('L')}z" fill="${c}"/>`; }
  s += `<path d="M-40 -20L${kante}L-40 1040z" fill="url(#voben)"/>` + linie('M' + kante, '#e06a72', 2.5, 'opacity=".55" transform="translate(-3 0)"');
  // Kordel mit Quaste
  const w = breite(640), n = 10; let k = ''; for (let i = 0; i < n; i++) { const t = i / (n - 1), x = -14 + t * (w + 22), y = 628 + 22 * Math.sin(t * Math.PI * .8); k += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="13" ry="7.4" transform="rotate(-48 ${f1(x)} ${f1(y)})" fill="${rampe(MS, .42 + .2 * Math.sin(t * 5))}" stroke="${TI}" stroke-width="2.6"/><ellipse cx="${f1(x - 2)}" cy="${f1(y - 3)}" rx="7" ry="2" transform="rotate(-48 ${f1(x)} ${f1(y)})" fill="#fff3c4"/>`; }
  return s + k + quaste(w - 6, 652, .95);
}
function quaste(x, y, k) {
  let s = `<path d="M-15 24Q-20 60 -23 88Q0 97 23 88Q20 60 15 24z" fill="${TI}" stroke="${TI}" stroke-width="5" stroke-linejoin="round"/>`; for (let i = 0; i < 13; i++) { const t = i / 12, a = -14 + t * 28, b = -22 + t * 44; s += linie(`M${f1(a)} 25Q${f1((a + b) / 2)} 58 ${f1(b)} ${f1(88 + 5 * Math.sin(t * Math.PI))}`, rampe(MS, .16 + .6 * falte(t * 3 + .1)), 3.9); }
  s += `<circle cx="0" cy="8" r="14" fill="#d8952a" stroke="${TI}" stroke-width="3"/><path d="M-9 4A11 11 0 0 1 3 -3" stroke="#fff3c4" stroke-width="3.4" fill="none" stroke-linecap="round"/><rect x="-17" y="18" width="34" height="9" rx="4.5" fill="#f2b73c" stroke="${TI}" stroke-width="3"/>`;
  return `<g transform="translate(${f1(x)} ${y}) scale(${k})">${s}</g>`;
}
// Die Raffung endet knapp unter der Menüzeile, sonst hängt sie in den Text darunter
// Raffung: verschachtelte Bögen, jeder ein Stück der Falten. Unten Messingborte mit Fransen
function raffung(x0, b) {
  const bogen = (e, c) => `M${x0} ${f1(e)}Q${x0 + b / 2} ${f1(2 * c - e)} ${x0 + b} ${f1(e)}`, L = 46; let s = '', fr = '';
  const y = t => 62 * (1 - t) ** 2 + 2 * (1 - t) * t * (2 * 85 - 62) + 62 * t * t; for (let i = 0; i <= 34; i++) { const t = i / 34, x = x0 + b * t; fr += linie(`M${f1(x)} ${f1(y(t))}v9`, i % 2 ? '#f2b73c' : '#b87220', 4.4); }
  s += linie(bogen(62, 85) + `v9Q${x0 + b / 2} ${2 * 94 - 71} ${x0} 71z`, TI, 5) + fr;
  for (let i = L; i >= 0; i--) { const t = i / L; s += `<path d="${bogen(-24 + 86 * t, -30 + 115 * t)}V-60H${x0}z" fill="${rampe(SAMT, .08 + .82 * falte(t * 4.3 + .28) * (.55 + .45 * t))}"/>`; }
  return s + messing(bogen(62, 85), 4.5);
}
function buehne() {
  let s = `<rect width="${W}" height="${H}" fill="url(#vlicht)"/>`;
  // Tapete: Rautengitter aus geschwungenen Linien, in jeder Raute eine Kartenfarbe, Ton in Ton
  const TX = 176, TY = 216, namen = ['pik', 'herz', 'kreuz', 'karo']; let gitter = '', zeichen = '';
  for (let r = -1; r < 6; r++) for (let c = -1; c < 12; c++) { const x = c * TX + 72, y = r * TY + 150; for (const sp of [1, -1]) gitter += `M${x} ${y - TY}C${x + sp * 8} ${y - TY * .72} ${x + sp * TX / 2} ${y - TY * .72} ${x + sp * TX / 2} ${y - TY * .5}S${x + sp * 8} ${y - TY * .28} ${x} ${y}`; }
  for (let r = 0; r < 11; r++) for (let c = 0; c < 12; c++) { const x = c * TX + (r & 1 ? TX / 2 : 0) + 72, y = r * TY / 2 + 42; if (y > 990) continue; zeichen += `<g transform="translate(${x} ${y}) scale(.4) translate(-60 -60)">${pip(namen[(c + r * 3) % 4])}</g>`; }
  s += `<g opacity=".05">${linie(gitter, '#fff0d0', 3)}</g><g opacity=".11" fill="#14020a" transform="translate(0 2)">${zeichen}</g><g opacity=".055" fill="#fff0d0">${zeichen}</g>`;
  // Parkett, poliert: Die Lampen spiegeln sich darin
  const y0 = x => 1020 - 20 * (1 - ((x - 960) / 960) ** 2); s += `<path d="M-20 1020Q960 980 1940 1020V1100H-20z" fill="url(#vholz)"/>`;
  for (let i = -9; i <= 9; i++) s += linie(`M${960 + i * 118} 1000L${960 + i * 196} 1110`, '#2c1008', 3, 'opacity=".75"') + linie(`M${963 + i * 118} 1000L${964 + i * 196} 1110`, '#c98350', 1.4, 'opacity=".5"');
  const lampen = Array.from({ length: 21 }, (_, i) => [i * 96, y0(i * 96)]); s += lampen.map(([x, y]) => `<ellipse cx="${x}" cy="${y + 46}" rx="13" ry="34" fill="url(#vspiegel)" filter="url(#vfein)"/>`).join('');
  s += `<path d="M-20 1034Q960 994 1940 1034" stroke="#14020a" stroke-width="16" fill="none" opacity=".55" filter="url(#vfein)"/>`;
  s += `<g>${vorhang()}</g><g transform="translate(${W} 0) scale(-1 1)">${vorhang()}</g>`;
  s += messing('M-20 1020Q960 980 1940 1020', 22) + lampen.map(([x, y]) => `<circle cx="${x}" cy="${f1(y)}" r="30" fill="url(#vhof)"/><circle cx="${x}" cy="${f1(y)}" r="13.500" fill="#b87220" stroke="${TI}" stroke-width="3"/><circle cx="${x}" cy="${f1(y - .5)}" r="9.500" fill="url(#vglas)"/><path d="M${x - 5.500} ${f1(y - 2)}a6 6 0 0 1 4 -4.500" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round"/>`).join('');
  // Oben die Raffung mit Quasten, sie rahmt die Kopfzeile
  const n = 8, b = W / n; s += `<path d="M-20 -40H1940V74${Array.from({ length: n }, (_, i) => `Q${W - i * b - b / 2} 156 ${W - i * b - b} 74`).join('')}z" fill="#0c0106" opacity=".55" filter="url(#vweich)" transform="translate(0 16)"/>`;
  for (let i = 0; i < n; i++) s += raffung(i * b, b); for (let i = 0; i <= n; i++) s += quaste(i * b, 58, .48);
  return s;
}
// Rahmen zum Dehnen (border-image): Messing mit Tinte, innen eine feine Linie mit gekehlten Ecken und einem Karo, wie auf alten Spielkarten
function rahmen(art) {
  const G = 480, tafel = art === 'tafel', r = 62, m = 14, i = 60, k = 34, fein = tafel ? '#e3a430' : '#a3172c', rr = (a, q) => `M${a + q} ${a}H${G - a - q}A${q} ${q} 0 0 1 ${G - a} ${a + q}V${G - a - q}A${q} ${q} 0 0 1 ${G - a - q} ${G - a}H${a + q}A${q} ${q} 0 0 1 ${a} ${G - a - q}V${a + q}A${q} ${q} 0 0 1 ${a + q} ${a}z`;
  const kehle = (a, q) => `M${a + q} ${a}H${G - a - q}A${q} ${q} 0 0 0 ${G - a} ${a + q}V${G - a - q}A${q} ${q} 0 0 0 ${G - a - q} ${G - a}H${a + q}A${q} ${q} 0 0 0 ${a} ${G - a - q}V${a + q}A${q} ${q} 0 0 0 ${a + q} ${a}z`;
  let s = `<defs><linearGradient id="rm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffeeb4"/><stop offset=".22" stop-color="#f2b73c"/><stop offset=".5" stop-color="#d8962a"/><stop offset=".78" stop-color="#b06a17"/><stop offset="1" stop-color="#e8ad3a"/></linearGradient></defs>`;
  const ring = (a, q, c, w) => `<path d="${rr(a, q)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  if (tafel) s += ring(m, r, TI, 28) + ring(m + 4, r - 4, '#5a2414', 24) + ring(m - 1, r + 1, '#8a4226', 6) + ring(m + 20, r - 20, TI, 18) + ring(m + 20, r - 20, 'url(#rm)', 11) + ring(m + 17, r - 17, '#fff3c8', 2.4);
  else s += ring(m + 1, r, TI, 28) + ring(m + 1, r, 'url(#rm)', 17) + ring(m - 3.500, r + 4, '#fff3c8', 3) + ring(m + 15, r - 14, '#c99a55', 4);
  s += `<path d="${kehle(i, k)}" fill="none" stroke="${fein}" stroke-width="${tafel ? 4 : 5}"/>`;
  for (const [x, y] of [[i, i], [G - i, i], [i, G - i], [G - i, G - i]]) { const a = x < 99 ? x + 8 : x - 8, c = y < 99 ? y + 8 : y - 8; s += `<path d="M${a} ${c - 15}L${a + 11} ${c}L${a} ${c + 15}L${a - 11} ${c}z" fill="${fein}"/>`; }
  return s;
}
module.exports = { DEFS, buehne, rahmen, SAMT, MS, rampe, falte };
