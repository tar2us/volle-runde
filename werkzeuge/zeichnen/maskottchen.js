// Das Maskottchen: je Look ein eigener Spielercharakter, gezeichnet auf 240 × 270. node maskottchen.js [look …] schreibt show/looks/<look>-maskottchen.webp
// MASK[look] = { hinten, kopf, vorne }: Nur der Kopf dient als Symbol «held», siehe bogen.js
const { kreis: K, ell: E, rr: R } = require('./formen'), { stern } = require('./symbole');
const dreh = (x, y, w, h, g) => { const a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), p = (u, v) => `${(x + u * c - v * s).toFixed(1)} ${(y + u * s + v * c).toFixed(1)}`; return `M${p(-w / 2, -h / 2)}L${p(w / 2, -h / 2)}L${p(w / 2, h / 2)}L${p(-w / 2, h / 2)}z`; };
const ring = (x, y, r, i, n, breit) => Array.from({ length: n }, (_, k) => { const a = k * 2 * Math.PI / n + .2, b = a + breit, p = (q, w) => `${(x + q * Math.cos(w)).toFixed(1)} ${(y + q * Math.sin(w)).toFixed(1)}`; return `M${p(r, a)}A${r} ${r} 0 0 1 ${p(r, b)}L${p(i, b)}A${i} ${i} 0 0 0 ${p(i, a)}z`; }).join('');
const herz = (x, y, k) => `M${x} ${y + 9 * k}C${x - 13 * k} ${y - 1 * k} ${x - 9 * k} ${y - 12 * k} ${x} ${y - 4 * k}C${x + 9 * k} ${y - 12 * k} ${x + 13 * k} ${y - 1 * k} ${x} ${y + 9 * k}z`, pik = (x, y, k) => `M${x} ${y - 11 * k}C${x + 3 * k} ${y - 4 * k} ${x + 11 * k} ${y} ${x + 9 * k} ${y + 5 * k}C${x + 7 * k} ${y + 9 * k} ${x + 3 * k} ${y + 8 * k} ${x + 1.5 * k} ${y + 6 * k}L${x + 3.5 * k} ${y + 11 * k}H${x - 3.5 * k}L${x - 1.5 * k} ${y + 6 * k}C${x - 3 * k} ${y + 8 * k} ${x - 7 * k} ${y + 9 * k} ${x - 9 * k} ${y + 5 * k}C${x - 11 * k} ${y} ${x - 3 * k} ${y - 4 * k} ${x} ${y - 11 * k}z`;
const MASK = {
  // Baron Jeton: Pokerchip mit Zylinder, Monokel und gezwirbeltem Schnauz
  abend: {
    hinten: [['dunkel', 'M100 200V238M140 200V238', 'l12'], ['dunkel', 'M74 254Q74 238 94 236H108V254zM132 236H146Q166 238 166 254H132z'], ['weiss', 'M92 234H109V243H90zM131 234H148L150 243H131z'],
      ['braun', 'M212 130V254', 'l7'], ['messing', 'M212 246V255', 'l7.500'], ['messing', K(212, 122, 11)], ['dunkel', 'M182 158Q206 160 210 172', 'l12'], ['weiss', K(211, 170, 12.5)],
      ['dunkel', 'M58 160Q30 166 30 138', 'l12'], ['blau', dreh(14, 96, 36, 52, -34)], ['weiss', dreh(28, 88, 36, 52, -14)], ['weiss', dreh(46, 90, 36, 52, 8)], ['rot', herz(26, 88, 1.1), 'd'], ['dunkel', pik(48, 92, 1.1), 'd'], ['weiss', K(32, 126, 13)]],
    kopf: [['rot', K(120, 138, 76)], ['weiss', ring(120, 138, 75, 58, 8, .4), 'd'], ['messing', K(120, 138, 59)], ['creme', K(120, 138, 54)], ['rosa', E(80, 143, 9.500, 6.500), 'd'], ['rosa', E(167, 146, 7, 6), 'd'],
      ['weiss', E(98, 124, 13, 15)], ['weiss', E(144, 124, 15, 16)], ['dunkel', K(101, 127, 6.5), 'd'], ['dunkel', K(146, 127, 6.5), 'd'], ['weiss', K(103.500, 124, 2.2), 'd'], ['weiss', K(148.500, 124, 2.2), 'd'], ['dunkel', 'M82 108Q96 100 110 109', 'l6.500'], ['dunkel', 'M128 98Q148 86 166 101', 'l6.500'],
      ['dunkel', 'M144 103a21 21 0 1 1 -.1 0', 'l9'], ['messing', 'M144 103a21 21 0 1 1 -.1 0', 'l5.500'], ['weiss', 'M130 117Q134 108 143 107', 'l2.500'], ['messing', 'M164 132Q182 156 170 184', 'l3'], ['rot', 'M104 172Q120 180 138 171Q134 188 121 188T104 172z'],
      ['dunkel', 'M120 154C110 144 92 146 85 156C79 164 68 162 66 152C60 172 80 181 98 172C108 168 116 164 120 159C124 164 132 168 142 172C160 181 180 172 174 152C172 162 161 164 155 156C148 146 130 144 120 154z'],
      ['dunkel', 'M82 74L68 6Q112 -14 158 -4L162 62Q118 52 82 74z'], ['rot', 'M78 55L82 74Q118 52 162 62L161 43Q116 34 78 55z'], ['dunkel', 'M52 84Q116 38 190 66Q200 80 186 84Q122 64 70 98Q52 98 52 84z'], ['weiss', dreh(146, 44, 21, 29, 12)], ['dunkel', pik(146, 44, .75), 'd']],
    vorne: [['rot', 'M120 208L86 190Q78 210 88 226zM120 208L154 190Q162 210 152 226z'], ['messing', R(110, 197, 20, 22, 7)]]
  },
  // Captain Combo: Held aus der Spielhalle mit Laserschwert, Schild und Umhang
  pixel: {
    hinten: [['rot', 'M70 122Q34 190 40 250L88 236L120 250L152 236L200 250Q206 190 170 122z'], ['blauD', R(84, 204, 30, 42, 5)], ['blauD', R(126, 204, 30, 42, 5)], ['gelb', R(72, 238, 44, 20, 5)], ['gelb', R(124, 238, 44, 20, 5)],
      ['blauH', 'M24 104V4L36 -10L48 4V104z'], ['weiss', 'M36 4V98', 'l6'], ['gelb', R(12, 98, 48, 12, 3)], ['braun', R(29, 108, 14, 22, 3)], ['blau', 'M80 152Q46 154 38 128', 'l24'], ['gelb', K(37, 122, 15)],
      ['blau', R(74, 130, 92, 82, 16)], ['gelb', R(72, 190, 96, 15, 3)], ['grau', R(110, 187, 20, 21, 3)], ['gelb', stern(120, 162, 21, .5)]],
    kopf: [['rot', 'M104 34Q98 -2 148 -10Q136 4 164 8Q142 16 154 38z'], ['blau', 'M62 82Q62 22 120 22T178 82V114Q178 136 154 136H86Q62 136 62 114z'], ['grau', 'M82 118H158V136H82z'], ['dunkel', 'M100 122V133M112 122V133M128 122V133M140 122V133', 'l4'], ['dunkel', R(74, 62, 92, 46, 15)], ['blauH', R(90, 72, 20, 25, 3)], ['blauH', R(130, 72, 20, 25, 3)], ['weiss', R(94, 76, 7, 9, 1), 'd'], ['weiss', R(134, 76, 7, 9, 1), 'd'], ['gelb', K(62, 90, 13)], ['gelb', K(178, 90, 13)], ['weiss', 'M80 44Q90 32 106 31', 'l6']],
    vorne: [['blau', 'M162 152Q190 156 194 176', 'l24'], ['grau', 'M200 136L236 150V188Q230 220 200 236Q170 220 164 188V150z'], ['rot', 'M200 148L225 158V186Q220 210 200 222Q180 210 175 186V158z'], ['weiss', herz(200, 186, 1.7)]]
  },
  // Meister Reineke: der Fuchs, der immer noch eine Karte im Ärmel hat
  schnitt: {
    hinten: [['orange', 'M158 222C226 246 254 186 226 128C216 154 188 172 156 184z'], ['creme', 'M226 128C240 158 236 188 222 206C212 194 206 172 212 150Q222 142 226 128z'], ['lila', 'M82 148Q120 134 158 148L196 256H44z'], ['lilaH', 'M82 148L98 256H86L62 256zM158 148L142 256H154L178 256z'], ['creme', 'M102 150L120 256L138 150z'], ['gelb', K(120, 206, 5)], ['gelb', K(120, 228, 5)],
      ['lila', 'M80 164Q36 176 36 140', 'l17'], ['blau', dreh(12, 102, 38, 56, -36)], ['weiss', dreh(28, 92, 38, 56, -14)], ['weiss', dreh(48, 94, 38, 56, 9)], ['rot', herz(26, 92, 1.2), 'd'], ['dunkel', pik(50, 96, 1.2), 'd'], ['orange', K(35, 134, 14)], ['lila', 'M160 164Q196 172 202 150', 'l17'], ['orange', K(203, 142, 14)], ['gelb', K(206, 104, 16)], ['gelbD', stern(206, 104, 10, .5), 'd']],
    kopf: [['orange', 'M120 154C82 154 60 122 54 94L42 26L88 58Q120 48 152 58L198 26L186 94C180 122 158 154 120 154z'], ['dunkel', 'M50 42L78 60L60 78zM190 42L162 60L180 78z'], ['creme', 'M55 96Q92 94 106 126L120 154C88 154 64 126 55 96zM185 96Q148 94 134 126L120 154C152 154 176 126 185 96z'], ['dunkel', 'M80 98Q94 84 110 104Q94 110 80 98zM160 98Q146 84 130 104Q146 110 160 98z'], ['gelb', K(97, 99, 4.6), 'd'], ['gelb', K(143, 99, 4.6), 'd'], ['dunkel', 'M76 88L106 92M164 84L134 92', 'l5'], ['dunkel', E(120, 146, 11, 8.5)], ['dunkel', 'M100 150Q112 164 120 156Q134 166 146 146', 'l4'],
      ['gruen', 'M82 50Q82 2 110 10Q122 -4 138 8Q164 2 160 46Q120 32 82 50z'], ['gelb', 'M81 52Q120 34 161 48L160 36Q120 22 81 40z'], ['gruenD', 'M48 60Q120 22 194 54Q200 70 184 70Q120 46 62 78Q44 76 48 60z'], ['rot', 'M150 38Q160 -14 204 -20Q198 20 162 42z'], ['creme', 'M156 34Q172 4 196 -13', 'l3']],
    vorne: [['rot', 'M120 170L92 156Q86 172 94 186zM120 170L148 156Q154 172 146 186z'], ['gelb', K(120, 170, 9)]]
  },
  // Luzi Fair: Gastgeberin der Nacht mit Hörnern, Sonnenbrille und Drink
  club: {
    hinten: [['rotD', 'M120 128Q46 78 8 146Q34 140 40 172Q64 158 80 192L120 176L160 192Q176 158 200 172Q206 140 232 146Q194 78 120 128z'], ['rot', 'M154 236Q218 252 214 204', 'l7'], ['rot', 'M214 176l17 28h-34z'], ['dunkel', 'M84 154Q120 140 156 154L170 256H70z'], ['weiss', 'M104 150L120 206L136 150z'], ['gelb', 'M96 156Q120 218 144 156', 'l5'], ['gelb', stern(120, 196, 13, .5)], ['dunkel', 'M88 168Q60 196 86 214', 'l15'], ['rot', K(88, 214, 11)], ['dunkel', 'M154 168Q188 180 196 150', 'l15'], ['rosa', 'M172 92H226L203 122V138H195V122z'], ['weiss', 'M186 142H212', 'l4'], ['gruen', K(200, 92, 7)], ['rot', K(197, 146, 12.5)]],
    kopf: [['gelb', 'M80 56Q44 42 50 -4Q66 20 102 34zM160 56Q196 42 190 -4Q174 20 138 34z'], ['rot', 'M120 156C76 156 60 122 60 88C60 48 86 30 120 30S180 48 180 88C180 122 164 156 120 156z'], ['dunkel', 'M60 92C54 34 88 14 124 18C164 16 190 40 180 92Q172 62 146 54Q132 50 120 66Q110 50 92 54Q68 62 60 92z'], ['dunkel', 'M64 84H176L170 110Q152 122 132 106L124 95H116L108 106Q88 122 70 110z'], ['rosa', 'M82 90L94 106M142 90L154 106', 'l5'], ['weiss', 'M86 124Q120 138 156 118Q150 148 122 148T86 124z'], ['dunkel', 'M98 129L100 143M112 132V147M126 131V147M140 127L138 143', 'l2'], ['gelb', K(64, 122, 6)], ['gelb', K(177, 122, 6)]],
    vorne: []
  }
};
const alle = m => [...MASK[m].hinten, ...MASK[m].kopf, ...MASK[m].vorne];
module.exports = { MASK, alle };
if (require.main === module) (async () => {
  const path = require('path'), schuss = require('./schuss'), { DEFS, male } = require('./material'), w = process.argv.slice(2), ZIEL = path.join(__dirname, '../../show/looks'), B = 264, H = 306;
  for (const m of w.length ? w : Object.keys(MASK)) {
    const bild = m === 'abend' ? male(m, alle(m), 22, 32, 113) : male(m, alle(m), 12, 30, 120), out = path.join(ZIEL, m + '-maskottchen.webp');
    if (m === 'pixel') await schuss(`<!doctype html><body style="margin:0"><canvas id="c" width="${B * 2}" height="${H * 2}" style="display:block"></canvas>`, [{ out, x: 0, y: 0, w: B * 2, h: H * 2, quality: 100 }], `(${async (s, b, h) => {
      const G = 4, i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${b * 2}" height="${h * 2}" viewBox="0 0 ${b} ${h}" shape-rendering="crispEdges">${s}</svg>`); await i.decode();
      const c = document.createElement('canvas'); c.width = b * 2; c.height = h * 2; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, b * 2, h * 2).data, z = document.querySelector('#c').getContext('2d'), U = G * 2 - 2;
      for (let py = 0; py * U < h * 2; py++) for (let px = 0; px * U < b * 2; px++) { const n = {}; let leer = 0; for (let q = 0; q < U; q++) for (let w = 0; w < U; w++) { const k = ((py * U + q) * b * 2 + px * U + w) * 4; if (!(d[k + 3] > 127)) leer++; else { const f = d[k] << 16 | d[k + 1] << 8 | d[k + 2]; n[f] = (n[f] || 0) + (f === 0x0b0b22 ? .85 : 1); } } if (leer > U * U / 2) continue; z.fillStyle = '#' + (+Object.entries(n).sort((p, q) => q[1] - p[1])[0][0]).toString(16).padStart(6, '0'); z.fillRect(px * U, py * U, U, U); }
    }})(${JSON.stringify(bild)},${B},${H})`);
    else await schuss(`<!doctype html><body style="margin:0">${DEFS}<svg style="display:block" width="${B}" height="${H}">${bild}</svg>`, [{ out, x: 0, y: 0, w: B, h: H, scale: 2, quality: 88 }]);
  }
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
