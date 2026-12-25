// Der Strich des normalen Looks: flach, kräftig, wie die Jeton-Figuren in show/figuren.js. Keine Verläufe, kein Weichzeichner, kein Glanzfilter
// Jede Farbe hat genau einen Schattenton. Das Licht kommt von oben links, der Schatten hat eine harte Kante unten rechts
// Den dunklen Umriss mit der dicken Unterkante setzt bogen.js selbst um die ganze Zeichnung. Innen nur trennen, was sonst verschwimmt
const T = '#2b0f1e';
const C = {
  rot: ['#e4264f', '#b0143a'], gelb: ['#ffc93c', '#ef9a1f'], creme: ['#fff7ea', '#ead3b4'], weiss: ['#ffffff', '#dcd3dc'], tinte: ['#472338', T],
  orange: ['#ff8a2f', '#db5e14'], petrol: ['#128089', '#0b5c63'], pink: ['#ff9fb8', '#e96f92'], beere: ['#b12a66', '#8d1b4c'], gruen: ['#35b36b', '#1c8a4e'], blau: ['#4b8df8', '#2a62c9'],
  himmel: ['#a4dcf2', '#69b7da'], lila: ['#a86be0', '#7c45b5'], braun: ['#a5613a', '#7a4022'], grau: ['#cbc3cc', '#998c9b'], haut: ['#ffd9b3', '#f0b382']
};
let nr = 0;
// Fläche mit hartem Schatten. sch = wie weit der Schatten hineinragt, 0 = keiner
const dunkler = f => '#' + [1, 3, 5].map(i => Math.round(parseInt(f.slice(i, i + 2), 16) * .72).toString(16).padStart(2, '0')).join('');
const fl = (c, d, sch = 6, x = '') => { const id = 'q' + ++nr, [h, s] = C[c] || [c, dunkler(c)]; return sch ? `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})" ${x}><path d="${d}" fill="${s}"/><path d="${d}" fill="${h}" transform="translate(${-sch * .7} ${-sch})"/></g>` : `<path d="${d}" fill="${h}" ${x}/>`; };
const tu = (d, f = T, x = '') => `<path d="${d}" fill="${C[f]?.[0] || f}" ${x}/>`;
const st = (d, w = 5, f = T, x = '') => `<path d="${d}" fill="none" stroke="${C[f]?.[0] || f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
// Lichtstrich: kurz, dick, runde Enden. Pro Zeichnung einer, höchstens zwei
const li = (d, w = 5, o = .9) => st(d, w, '#fff', `opacity="${o}"`);
const f1 = v => +v.toFixed(1);
const kr = (x, y, r) => `M${f1(x - r)} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const el = (x, y, a, b) => `M${f1(x - a)} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0z`;
const rr = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${2 * r - w}q${-r} 0 ${-r} ${-r}v${2 * r - h}q0 ${-r} ${r} ${-r}z`;
const stern = (x, y, r, i = .45, n = 5, w0 = -90) => Array.from({ length: n * 2 }, (_, k) => { const a = (w0 + k * 180 / n) * Math.PI / 180, q = k % 2 ? r * i : r; return `${k ? 'L' : 'M'}${f1(x + q * Math.cos(a))} ${f1(y + q * Math.sin(a))}`; }).join('') + 'z';
const dreh = (g, s, x = 60, y = 60) => `<g transform="rotate(${g} ${x} ${y})">${s}</g>`;
// Augen wie bei den Jetons. b = Blick nach rechts und unten
const auge = (x, y, r = 7, bx = 1, by = 1) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.3}" fill="#fff"/><circle cx="${x + bx}" cy="${y + by}" r="${f1(r * .56)}" fill="${T}"/>`;
const grins = (x, y, b = 15) => tu(`M${x - b} ${y}h${2 * b}q${f1(-b * .2)} ${f1(b * 1.07)} ${-b} ${f1(b * 1.07)}T${x - b} ${y}z`) + tu(`M${f1(x - b * .53)} ${f1(y + b * .74)}q${f1(b * .53)} ${f1(-b * .4)} ${f1(b * 1.06)} 0q${f1(-b * .2)} ${f1(b * .33)} ${f1(-b * .53)} ${f1(b * .33)}t${f1(-b * .53)} ${f1(-b * .33)}z`, '#ff6b81');
// Alte Vorlagen aus symbole.js, solange ein Symbol noch keine eigene Zeichnung hat
const ALT = { gelb: 'gelb', gelbD: 'orange', creme: 'creme', cremeD: 'creme', braun: 'braun', rot: 'rot', rotD: 'beere', orange: 'orange', weiss: 'weiss', dunkel: 'tinte', blau: 'blau', blauD: 'blau', blauH: 'himmel', gruen: 'gruen', gruenD: 'gruen', lila: 'lila', lilaH: 'lila', rosa: 'pink', grau: 'grau', grauD: 'grau' };
const alt = teile => teile.map(([f, d, a]) => { if (f[0] === '#') C[f] = [f, dunkler(f)]; const c = ALT[f] || f, w = a && a[0] === 'l' ? +a.slice(1) : 0, t = f === 'dunkel' ? T : /D$/.test(f) ? C[c][1] : C[c][0]; return w ? st(d, w, t) : a === 'd' ? tu(d, t) : fl(c, d, 5); }).join('');
module.exports = { T, C, fl, tu, st, li, kr, el, rr, stern, dreh, auge, grins, alt };
