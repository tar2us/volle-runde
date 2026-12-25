// Die Arena im normalen Look: Hügel in Streifen, Regenbogen und runde Bäume wie im Kinderprogramm von 1974. Alles flach, hinten ruhig, vorne klar
// Gerechnet auf 1280 × 720. Himmel steht still, die anderen drei Ebenen wandern und müssen waagrecht nahtlos sein
const { T, C, fl, tu, st, li, kr, el, rr } = require('./stil');
const W = 1280, H = 720, PI = Math.PI, n1 = v => +v.toFixed(1);
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
// Was über den Rand ragt, auf der anderen Seite nochmals zeichnen
const naht = f => f(0) + f(-W) + f(W);
// Farben der Landschaft, von hinten nach vorne
const F = {
  himmel: ['#0f7079', '#15797f', '#1d8386', '#288e8c'], wolke: '#3c9b96', sonne: ['#ffc93c', '#ff9440'],
  bogen: ['#c9484a', '#d97a3e', '#dba54a', '#3c9b96'], huegel: [['#8d2f52', '#a03c58', '#b24c5c'], ['#7a2649', '#8d2f52', '#a03c58']],
  vorne: ['#0b4d55', '#0e5c63', '#126a6f'], baum: [['#c9603a', '#a84a30'], ['#d99a3c', '#b87a2c'], ['#1d8386', '#136b70']], stamm: '#08363d', turm: ['#8d2f52', '#d97a3e'],
  boden: ['#e4264f', '#b0143a', '#ff9fb8']
};
// Hügel aus Bögen, die ineinanderliegen wie ein halber Regenbogen
const bogenHuegel = (x, y, a, b, f) => f.map((c, i) => { const k = 1 - i * .24; return P(`M${n1(x - a * k)} ${y}A${n1(a * k)} ${n1(b * k)} 0 0 1 ${n1(x + a * k)} ${y}z`, c); }).join('');
const regenbogen = (x, y, r, b, f) => f.map((c, i) => `<path d="M${x - r + i * b} ${y}A${r - i * b} ${r - i * b} 0 0 1 ${x + r - i * b} ${y}" fill="none" stroke="${c}" stroke-width="${b + 1}"/>`).join('');
// Wolke aus drei gestapelten runden Balken
const wolke = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${k})">${P(rr(34, 0, 92, 40, 20) + rr(0, 30, 176, 40, 20) + rr(40, 60, 104, 34, 17), f)}</g>`;
// Runde Bäume: Kugel, Tropfen und Doppelkugel, jeder mit hartem Schatten rechts unten
let nr = 0;
const krone = (d, [h, s], v) => { const id = 'ar' + ++nr; return `<clipPath id="${id}">${P(d)}</clipPath><g clip-path="url(#${id})">${P(d, s)}<g transform="translate(${-v} ${-v * .8})">${P(d, h)}</g></g>`; };
const BAUM = {
  kugel: (h, f) => P(`M-5 0V${-h * .55}h10V0z`, F.stamm) + krone(kr(0, -h * .68, h * .32), f, h * .1),
  tropfen: (h, f) => P(`M-5 0V${-h * .4}h10V0z`, F.stamm) + krone(`M0 ${-h}C${h * .1} ${-h * .82} ${h * .3} ${-h * .62} ${h * .3} ${-h * .42}A${h * .3} ${h * .28} 0 0 1 ${-h * .3} ${-h * .42}C${-h * .3} ${-h * .62} ${-h * .1} ${-h * .82} 0 ${-h}z`, f, h * .1),
  doppel: (h, f) => P(`M-5 0V${-h * .5}h10V0z`, F.stamm) + krone(kr(0, -h * .5, h * .27) , f, h * .09) + krone(kr(0, -h * .82, h * .19), f, h * .07)
};
const baum = (x, y, h, art, f) => `<g transform="translate(${x} ${y})">${BAUM[art](h, F.baum[f])}</g>`;
const welle = (b, l, x) => b + l.reduce((s, [a, k, p]) => s + a * Math.sin(2 * PI * k * x / W + p), 0);
const flaeche = (b, l, f) => { let d = `M-40 ${H + 40}`; for (let x = -40; x <= W + 40; x += 16) d += `L${x} ${n1(welle(b, l, x))}`; return P(d + `L${W + 40} ${H + 40}z`, f); };
const LM = [[26, 2, 1.2], [10, 3, .4]];
const himmel = () => P(`M0 0H${W}V${H}H0z`, F.himmel[0]) + [[560, 1], [430, 2], [310, 3]].map(([r, i]) => P(kr(930, 420, r), F.himmel[i])).join('') + P(kr(930, 420, 196), F.sonne[1]) + P(kr(930, 420, 140), F.sonne[0])
  + wolke(120, 96, 1.05, F.wolke) + wolke(560, 210, .74, F.wolke) + wolke(1040, 120, .8, F.wolke);
const fern = () => naht(q => `<g transform="translate(${q} 0)">${regenbogen(420, 560, 250, 34, F.bogen)}${bogenHuegel(120, 640, 250, 190, F.huegel[1])}${bogenHuegel(690, 640, 300, 170, F.huegel[1])}${turm(1130, 420, 1, F.turm)}${bogenHuegel(1130, 640, 240, 240, F.huegel[0])}${bogenHuegel(400, 660, 230, 130, F.huegel[0])}${bogenHuegel(900, 660, 170, 120, F.huegel[0])}</g>`) + P(`M-40 630H${W + 40}V${H + 40}H-40z`, F.huegel[0][0]);
const mittel = () => { const y = x => welle(596, LM, x) + 6; return naht(q => `<g transform="translate(${q} 0)">${[[90, 118, 'kugel', 0], [300, 150, 'tropfen', 2], [372, 96, 'kugel', 1], [690, 140, 'doppel', 1], [930, 112, 'kugel', 0], [1120, 156, 'tropfen', 2], [1194, 92, 'doppel', 0]].map(([x, h, a, f]) => baum(x, y(x), h, a, f)).join('')}</g>`) + F.vorne.map((c, i) => flaeche(596 + i * 24, LM.map(([a, k, p]) => [a, k, p + i * .5]), c)).join(''); };
// Boden: ab 672 steht man. Runde Büschel geben das Tempo vor
const boden = () => { let d = ''; for (let i = 0; i < 16; i++) d += `M${i * 80} 700a40 20 0 0 1 80 0z`; return P(`M-20 672H${W + 20}V${H + 20}H-20z`, F.boden[0]) + P(`M-20 672H${W + 20}v5H-20z`, T) + P(`M-20 677H${W + 20}v8H-20z`, F.boden[2]) + P(d + `M-20 699H${W + 20}V${H + 20}H-20z`, F.boden[1]); };
// Pfosten 120 × 480: Schaft von 22 bis 98, das Ende mit dem Knauf zeigt zur Lücke
const zaun = () => { const id = 'ar' + ++nr; return P(rr(18, 20, 84, 520, 12), T) + `<clipPath id="${id}">${P(rr(24, 26, 72, 520, 6))}</clipPath><g clip-path="url(#${id})">${P('M24 0h72v520H24z', C.creme[0])}${Array.from({ length: 7 }, (_, i) => P(`M20 ${54 + i * 78}h80v39H20z`, C.rot[0])).join('')}${P('M78 0h18v520H78z', T, 'opacity=".22"')}</g>` + P(rr(4, 1, 112, 46, 20), T) + fl('gelb', rr(10, 6, 100, 33, 15), 6) + li('M26 17h22', 6); };
// Fernsehturm auf dem fernen Hügel, die Kanzel wie eine fliegende Untertasse
const turm = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${k})">${P('M-9 0L-5-150H5L9 0zM-2-150V-206H2V-150z', f[0]) + P('M-44-150C-44-166-22-170 0-170S44-166 44-150C30-138 16-134 0-134S-30-138-44-150z', f[0]) + P('M-40-150H40C28-141 14-138 0-138S-28-141-40-150z', f[1])}</g>`;
/* Figuren, alle auf 120 × 120. Den Umriss setzt der Filter rand-studio */
// Huhn: art 0 Flügel unten, 1 Flügel oben, 2 erschrocken
const huhn = ([c, d], art) => {
  C.huhn = [c, d];
  const aug = art === 2 ? tu(el(85, 47, 14, 16), '#fff') + tu(kr(88, 49, 4)) + tu(el(68, 44, 8, 11), '#fff') + tu(kr(70, 46, 3.4)) : tu(el(84, 49, 12, 14), '#fff') + tu(kr(88, 51, 6.4)) + tu(kr(90, 48.500, 2), '#fff');
  const schnabel = art === 2 ? fl('orange', 'M98 52L121 40L112 60z', 3) + fl('orange', 'M100 64L116 80L98 80z', 3) + tu('M98 54L111 60L100 70z') : fl('orange', 'M99 51Q113 53 121 61Q112 70 99 71z', 5) + st('M101 61H113', 3);
  const fluegel = art ? 'M33 66C16 52 14 24 27 6C33 14 38 15 43 22C48 21 54 28 55 35C62 38 68 50 66 62C62 78 44 80 33 66z' : 'M29 62C42 48 71 53 71 72C70 92 52 101 38 100C40 97 39 95 37 93C32 95 26 93 23 90C27 88 28 86 27 83C24 83 21 80 20 77C25 75 27 69 29 62z';
  return st(art === 2 ? 'M52 100l-4 15M72 101l7 13' : 'M50 100l-13 10M66 103l-10 12', 6, C.orange[1])
    + fl(d, 'M36 70C22 68 8 58 4 44C12 42 18 44 22 47C17 38 17 28 22 19C34 26 44 40 46 54z', 5)
    + fl('rot', 'M60 32C50 18 60 8 69 15C70 3 86 2 89 14C99 9 107 19 98 34z', 5) + fl('huhn', 'M24 67C23 42 42 25 66 25C91 25 106 42 106 66C106 91 89 105 65 105C41 105 25 91 24 67z', 9)
    + fl('rot', 'M96 72C105 73 107 87 99 89C91 88 90 76 96 72z', 3) + schnabel + aug + `<path d="${fluegel}" fill="none" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>` + fl(d, fluegel, 6) + li('M41 43Q47 36 55 33', 5.500);
};
const ball = () => fl('weiss', kr(60, 60, 50), 13) + tu(el(80, 48, 7, 5), C.weiss[1]) + tu(el(56, 86, 9, 5), C.weiss[1]) + tu(el(34, 62, 5, 4), C.weiss[1]);
// Drohne 140 × 120: ein Auge, zwei Rotoren, Kufen
const drohne = () => st('M34 40L52 54M106 40L88 54', 8) + fl('himmel', rr(4, 26, 58, 12, 6), 4) + fl('himmel', rr(78, 26, 58, 12, 6), 4) + tu(rr(28, 30, 12, 14, 4)) + tu(rr(100, 30, 12, 14, 4)) + st('M52 92L45 105M88 92L95 105', 6) + st('M34 107H54M86 107H106', 6, C.himmel[1])
  + fl('blau', 'M36 70C36 50 50 44 70 44S104 50 104 70S92 98 70 98S36 90 36 70z', 8) + tu(kr(66, 70, 18)) + tu(kr(66, 70, 14), '#fff') + tu(kr(61, 71, 7.500)) + tu(kr(59, 68, 2.400), '#fff') + tu(kr(94, 62, 4.500), C.rot[0]) + li('M49 56q5-5 11-6', 4.500);
module.exports = { himmel, fern, mittel, boden, zaun, huhn, ball, drohne, F };
