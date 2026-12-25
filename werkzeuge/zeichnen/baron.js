// Baron Jeton, der Gastgeber der Abendshow: ein Jeton mit Augen, Monokel und Hut, mehr nicht. Bewusst ohne Gesichtsscheibe, Nase, Mund, Arme und Beine
// Getuscht: Der Strich ist unten rechts dicker als oben links, der Schatten hat eine harte Kante
const TI = '#26080f', f1 = v => +v.toFixed(1);
const C = { rot: ['#cc2132', '#96112a'], hut: ['#43192a', '#24091a'] };
let nr = 0;
// Fläche mit Tuschestrich und hartem Schatten. sch = Versatz des Schattens
const fl = (c, d, { w = 5, sch = 4, dick = 1.3 } = {}) => { const id = 'b' + ++nr, [h, s] = C[c]; return `${w ? `<path d="${d}" fill="${TI}" stroke="${TI}" stroke-width="${w}" stroke-linejoin="round"/><path d="${d}" fill="${TI}" stroke="${TI}" stroke-width="${w}" stroke-linejoin="round" transform="translate(${dick} ${dick * 1.35})"/>` : ''}<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path d="${d}" fill="${s}"/><path d="${d}" fill="${h}" transform="translate(${-sch * .8} ${-sch})"/></g>`; };
const tu = (d, f = TI) => `<path d="${d}" fill="${f}"/>`, st = (d, w, f = TI, x = '') => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const ei = (x, y, a, b, dr = 0) => { const w = dr * Math.PI / 180, p = t => { const u = a * Math.cos(t), v = b * Math.sin(t); return `${f1(x + u * Math.cos(w) - v * Math.sin(w))} ${f1(y + u * Math.sin(w) + v * Math.cos(w))}`; }; return `M${p(0)}A${a} ${b} ${dr} 0 1 ${p(Math.PI)}A${a} ${b} ${dr} 0 1 ${p(0)}z`; };
// Der Jeton schräg von der Seite: Vorderfläche als Ellipse, dahinter die Dicke
const MX = 116, MY = 130, RX = 67, RY = 72, DR = -7 * Math.PI / 180, DX = 15, DY = 5;
const pt = (g, r, dx = 0, dy = 0) => { const t = g * Math.PI / 180, u = RX * r * Math.cos(t), v = RY * r * Math.sin(t); return [f1(MX + u * Math.cos(DR) - v * Math.sin(DR) + dx), f1(MY + u * Math.sin(DR) + v * Math.cos(DR) + dy)]; };
const bogen = (a, b, r, dx, dy) => Array.from({ length: Math.ceil(Math.abs(b - a) / 4) + 1 }, (_, i, n = Math.ceil(Math.abs(b - a) / 4)) => pt(a + (b - a) * i / n, r, dx, dy).join(' ')), rund = (r, dx = 0, dy = 0) => 'M' + Array.from({ length: 120 }, (_, i) => pt(i * 3, r, dx, dy).join(' ')).join('L') + 'z';
const FELD = [18, 78, 138, 198, 258, 318], HALB = 12.5;
function jeton() {
  // Körper = Vorderfläche und Rückseite zusammen, der Rand liegt rechts
  const huelle = 'M' + [...bogen(-66, 114, 1, DX, DY), ...bogen(114, 294, 1, 0, 0)].join('L') + 'z';
  let s = fl('rot', huelle, { w: 6, sch: 0, dick: 1.6 }) + tu(huelle, '#7d0c20');
  for (const g of FELD) if (Math.cos((g - 5) * Math.PI / 180) > -.1) s += tu(`M${bogen(g - HALB, g + HALB, 1).join('L')}L${bogen(g + HALB, g - HALB, 1, DX, DY).join('L')}z`, '#d9bd92');
  s += st('M' + bogen(-66, 114, 1).join('L'), 2.6) + fl('rot', rund(1), { w: 0, sch: 6 });
  for (const g of FELD) s += tu(`M${bogen(g - HALB, g + HALB, 1).join('L')}L${bogen(g + HALB, g - HALB, .8).join('L')}z`, g > 0 && g < 100 ? '#ecd2a6' : '#fff6e2') + st(`M${pt(g - HALB, 1).join(' ')}L${pt(g - HALB, .8).join(' ')}M${pt(g + HALB, 1).join(' ')}L${pt(g + HALB, .8).join(' ')}`, 1.6);
  for (const g of FELD.map(g => g + 30)) { const [x, y] = pt(g, .9); s += `<path transform="translate(${x} ${y}) rotate(${g - 7})" d="M-5 0L0 -3.600L5 0L0 3.600z" fill="#f6d9a4"/>`; }
  s += st(rund(1), 2.2) + st('M' + bogen(150, 200, .945).join('L'), 2.6, '#fff', 'opacity=".75"');
  return s + mitte();
}
// Die Mitte: Messingring und ein Kranz aus feinen Strichen wie auf echten Casino-Jetons
function mitte() {
  let s = tu(rund(.79)) + tu(rund(.775), '#e8a935') + st('M' + bogen(150, 285, .768).join('L'), 1.6, '#fff0bf') + tu(rund(.725)) + fl('rot', rund(.705), { w: 0, sch: 7 });
  s += st(Array.from({ length: 48 }, (_, i) => `M${pt(i * 7.5, .655).join(' ')}L${pt(i * 7.5, i % 4 ? .615 : .58).join(' ')}`).join(''), 1.7, '#f6d9a4', 'opacity=".75"') + st(rund(.53), 1.5, '#f6d9a4', 'opacity=".55"');
  return s;
}
const LID = ['#a9172b', '#7d0c20'];
// Auge links: halb zu, der Blick geht zu euch. Es sitzt direkt auf dem Jeton
function auge() {
  return tu(ei(90, 126, 17, 22, -6)) + tu(ei(91.200, 128, 17, 22, -6)) + tu(ei(90, 126, 14, 19, -6), '#fffdf4') + tu(ei(95, 131, 7.400, 10.800, -6)) + tu('M92.500 126.500L102 120.500L100.500 129z', '#fffdf4')
    + tu('M74 128C72 109 81 103 90 103S106 111 106.500 125Q91 116 74 128z', LID[0]) + tu('M74 128C73 121 74 116 75.500 113C82 108 96 108 105 118Q106.300 121 106.500 125Q91 116 74 128z', LID[1]) + st('M73.500 128.500Q91 115.500 107 125.500', 3.2);
}
// Das Monokel: Dahinter wirkt das Auge gross. Dicker Messingring, zwei scharfe Spiegelungen, die Kette hängt bis zum Rand
function monokel() {
  const x = 141, y = 117, g = -7, id = 'glas' + ++nr, r = q => ei(x, y, 27 + q, 28 + q, g); let s = st('M166 129C185 145 189 166 178 185', 4.8) + st('M166 129C185 145 189 166 178 185', 2.6, '#ffd873', 'stroke-dasharray=".1 5.200"') + tu(ei(177, 188, 5.400, 5.400)) + tu(ei(176.500, 187.500, 3.200, 3.200), '#f2b73c');
  s += `<clipPath id="${id}"><path d="${r(-1)}"/></clipPath><g clip-path="url(#${id})"><path d="${r(0)}" fill="#fffdf4"/>${tu(ei(145, 122, 10.500, 14.500, -6))}${tu('M141.500 116L154.500 107.500L152.500 119z', '#fffdf4')}${tu('M108 104C112 80 168 78 172 104Q140 96 108 112z', LID[0])}${tu('M108 104C112 96 160 88 172 98V104Q140 96 108 112z', LID[1])}${st('M108 111.500Q140 95.500 173 104.500', 3.2)}<path d="M112 150L142 84H156L126 150z" fill="#fff" opacity=".3"/><path d="M133 150L163 84H168L138 150z" fill="#fff" opacity=".24"/><path d="${r(-1)}" fill="none" stroke="${TI}" stroke-width="7" opacity=".2" transform="translate(2 3)"/></g>`;
  return s + `<path d="${r(0)}" fill="none" stroke="${TI}" stroke-width="13.500"/><path d="${r(0)}" fill="none" stroke="${TI}" stroke-width="13.500" transform="translate(1.200 1.700)"/>` + st(r(0), 8.6, '#b8701c') + `<g transform="translate(-.900 -1.200)">${st(r(0), 6.2, '#f2b73c')}</g>` + st('M114.500 106A28 29 0 0 1 135 89', 2.8, '#fff3c8') + st('M166.500 131A28 29 0 0 1 156 142', 2, '#ffe3a0');
}
function hut() {
  const K = 'M-34 3C-33 -18 -38 -37 -45 -54C-20 -68 22 -69 46 -57C38 -39 33 -18 35 3Q0 15 -34 3z', R = 'M-60 -4C-52 1 -42 1 -34 -1Q0 11 35 -2C44 -2 54 -4 61 -10C68 -4 60 12 40 17C16 23 -18 23 -40 16C-58 11 -68 2 -60 -4z';
  return `<g transform="translate(93 58) rotate(-17)">${fl('hut', K, { sch: 7 })}${tu('M-45 -54C-20 -68 22 -69 46 -57C22 -47 -20 -45 -45 -54z', '#5a2639')}${st('M-45 -54C-20 -45 22 -47 46 -57', 2.4)}${tu('M-34.500 3C-34.300 -5 -35 -12 -36 -19Q0 -7 36.500 -19C35 -12 34.600 -5 35 3Q0 15 -34.500 3z', '#1f7a5c')}${tu('M8 9.500C18 8.500 27 6 35 3C34.600 -5 35 -12 36.500 -19Q24 -14 12 -12.500z', '#0f4c3a')}${st('M-36 -19Q0 -7 36.500 -19', 2.4)}${tu('M-33 -44C-30 -34 -27 -29 -26.500 -19C-24 -20 -21 -20 -19.500 -19.500C-21 -31 -24 -39 -26 -47z', '#8a5166')}${st('M20 -50C16 -42 20 -36 15 -29', 2.2)}${fl('hut', R, { sch: 5 })}${tu('M-54 1C-46 7 -34 9.500 -22 11C-34 12 -50 9 -54 1z', '#8a5166')}</g>`;
}
// x, y: linke obere Ecke, k: Massstab. Die Figur liegt zwischen 33 und 203 waagrecht, -15 und 213 senkrecht
const baron = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${jeton()}${auge()}${monokel()}${hut()}</g>`;
module.exports = { baron };
