// Bilder für die Arena: node arenabilder.js [look …]. Ergebnis je Look: <look>-himmel, -fern, -mittel, -boden (960 × 540, waagrecht nahtlos) und <look>-arena mit den Figuren
// Aufteilung von -arena: zwei Reihen Hühner (Flügel unten, Flügel oben) in den zehn Teamfarben, darunter Pfosten, Schneeball und Drohne. Die Masse stehen auch in show/arena.js
const path = require('path'), schuss = require('./schuss'), { DEFS, KORN, male } = require('./material'), { HUHN, kreis, ell, rr } = require('./formen');
const ZIEL = path.join(__dirname, '../../show/looks'), W = 1280, H = 720, PI = Math.PI;
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`, R = (x, y, w, h, r, f, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
const TEAM = [['#ef3e42', '#b8232f'], ['#3b82f6', '#1f56b8'], ['#35b36b', '#1f7d47'], ['#ffd23f', '#d99a12'], ['#a86be0', '#7a43ad'], ['#ff8fb1', '#cf5c82'], ['#ff8a1f', '#c4610a'], ['#2ed3dc', '#1494a0'], ['#9a5b2e', '#6e3d1b'], ['#dfe4ee', '#a4adc0']];
const TON = { abend: [['#cc3a30', '#93261f'], ['#2f6c9c', '#1f4a6e'], ['#3b8350', '#275c37'], ['#e9b13a', '#b9801f'], ['#7f5596', '#5a3a6d'], ['#e5958b', '#bb6a60'], ['#dd7630', '#a85218'], ['#45a39e', '#2c7470'], ['#8a5433', '#5f3820'], ['#eadbbb', '#bda988']], schnitt: [['#d23c47', '#9c2440'], ['#2f6f9f', '#1e4d78'], ['#3a8a5e', '#276042'], ['#f2b635', '#d28e22'], ['#7f4f9a', '#59356e'], ['#f2a08f', '#c97563'], ['#ee7b3e', '#bb5822'], ['#4aa5a3', '#2f7674'], ['#7d4531', '#552c1f'], ['#eadfca', '#bfae92']] };
const hoehe = (b, l, x) => b + l.reduce((s, [a, k, p]) => s + a * Math.sin(2 * PI * k * x / W + p), 0);
const huegel = (b, l) => { let d = `M-40 ${H + 40}`; for (let x = -40; x <= W + 40; x += 10) d += `L${x} ${hoehe(b, l, x).toFixed(1)}`; return d + `L${W + 40} ${H + 40}z`; };
// Alles, was über den rechten Rand ragt, links nochmals: sonst sieht man die Naht
const naht = f => f(0) + f(-W) + f(W);
const tanne = (x, y, h) => { const w = h * .46, k = h / 100; let d = `M${x} ${y - h}`; for (let i = 1; i <= 5; i++) d += `L${x + w * .5 * (i / 5) * 1.05} ${y - h + h * .17 * i}L${x + w * .5 * (i / 5) * .55} ${y - h + h * .17 * i - 2 * k}`; d += `L${x + 5 * k} ${y - 12 * k}V${y + 6}H${x - 5 * k}V${y - 12 * k}`; for (let i = 5; i >= 1; i--) d += `L${x - w * .5 * (i / 5) * .55} ${y - h + h * .17 * i - 2 * k}L${x - w * .5 * (i / 5) * 1.05} ${y - h + h * .17 * i}`; d += 'z'; for (let i = 2; i <= 5; i++) { const yy = y - h + h * .17 * i - 9 * k; d += `M${x} ${yy - 5 * k}l${3 * k} ${5 * k}l${-3 * k} ${5 * k}l${-3 * k} ${-5 * k}z`; } return d; };
const steinbock = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 0V-15C-4-17-4-25 3-28H25C31-29 33-34 36-39C31-47 21-53 9-50C21-59 37-55 42-43L48-40L55-35C55-31 49-30 44-31C42-24 39-18 35-15V0H31V-12H8V0z"/>`;
const L1 = [[60, 1, 0], [26, 2, 1]], L2 = [[30, 2, 1.5], [12, 3, 0]];
// Abendland mit Sonne, Chalets und Bäumen. Dieselben Formen in den Farben von Abendshow, Nachtclub und Pixel
const land = (f, filter = 'filter="url(#lack)"') => ({
  matt: f.matt,
  himmel: () => R(0, 0, W, H, 0, f.h[0]) + f.h.slice(1).map((c, i) => P(kreis(860, 560, [760, 640, 520, 400, 285, 180][i]), c)).join('') + Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 197) % W}" cy="${(i * 89) % 260}" r="${1.4 + i % 3 * .8}" fill="#fff" opacity="${.35 + i % 4 * .12}"/>`).join(''),
  fern: () => P(huegel(470, L1), f.f[0]) + P(huegel(484, L1), f.f[1]) + naht(q => [180, 820].map(x => `<g transform="translate(${x + q} ${hoehe(470, L1, x) - 74})">${P('M0 80V22L46-8L92 22V80z', f.haus[0])}${P('M-12 28L46-14L104 28L96 36L46 0L-4 36z', f.haus[1])}${R(18, 42, 18, 18, 3, f.licht)}${R(56, 42, 18, 18, 3, f.licht)}</g>`).join('')),
  mittel: () => P(huegel(556, L2), f.m) + naht(q => [70, 330, 560, 830, 1090].map((x, i) => { const y = hoehe(556, L2, x) + 8, h = [120, 90, 140, 100, 130][i]; return `<g transform="translate(${q} 0)">${R(x - 4, y - h * .24, 8, h * .3, 3, f.stamm)}${P(`M${x} ${y - h}c${h * .3} ${h * .2} ${h * .34} ${h * .6} 0 ${h * .78}c${-h * .34} ${-h * .18} ${-h * .3} ${-h * .58} 0 ${-h * .78}z`, f.baum[i % 2], filter)}</g>`; }).join('')),
  boden: () => R(-20, 672, 1320, 80, 0, f.b[0]) + R(-20, 672, 1320, 11, 0, f.b[1]) + R(-20, 682, 1320, 6, 0, f.b[2]) + Array.from({ length: 32 }, (_, i) => `<circle cx="${20 + i * 40}" cy="703" r="9" fill="#ffe9a8" opacity="${f.matt ? 0 : .3}"/><circle cx="${20 + i * 40}" cy="703" r="4.5" fill="#fffbe6"/>`).join(''),
  zaun: () => `${P(rr(22, 6, 76, 520, 10), '#2b0f1e')}<g filter="url(#lack)">${P(rr(22, 2, 76, 520, 10), f.z[0])}</g>${Array.from({ length: 9 }, (_, i) => P(`M22 ${50 + i * 60}l76 -34v26l-76 34z`, f.z[1])).join('')}<g filter="url(#lack)">${P(rr(8, 2, 104, 36, 14), f.z[2])}</g>`
});
const BILD = {
  abend: land({ matt: 1, h: ['#33203a', '#5a2644', '#8f3346', '#c4453a', '#e27a38', '#ecb23f', '#f8e8c8'], f: ['#6b2a45', '#57233c'], haus: ['#46203a', '#8f3346'], licht: '#ecb23f', m: '#3a1a2c', stamm: '#8f5634', baum: ['#2d6350', '#417a55'], b: ['#9c2c2a', '#ecb23f', '#3a1a20'], z: ['#f8e8c8', '#cf3f31', '#ecb23f'] }),
  club: land({ h: ['#16020a', '#2e0616', '#4d0a22', '#7a0f2c', '#a8152f', '#e0405a', '#ffc2b3'], f: ['#2a0311', '#1f020d'], haus: ['#12010a', '#4d0a22'], licht: '#ff5c80', m: '#12010a', stamm: '#c17f1e', baum: ['#5c0030', '#7a0f3a'], b: ['#16020a', '#ffdf8c', '#c17f1e'], z: ['#2a0311', '#e0113f', '#f0b642'] }),
  pixel: land({ h: ['#0b0b22', '#14143c', '#1e1a5a', '#3a1f7a', '#7a1f8a', '#e3125f', '#ffd23f'], f: ['#1c1c5e', '#14144a'], haus: ['#0b0b22', '#8a4dff'], licht: '#b6ff2e', m: '#0b0b30', stamm: '#5b2e10', baum: ['#00796f', '#5fae00'], b: ['#2230d6', '#36e0ff', '#1c3fae'], z: ['#eef0ff', '#e3125f', '#ffd23f'] }, ''),
  schnitt: {
    himmel: () => R(0, 0, W, H, 0, '#ffd59a') + P(kreis(960, 210, 120), '#fff0cb', 'filter="url(#papg)"') + [[180, 130, 1], [620, 90, .8], [1060, 400, .7]].map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 40C-6 18 22 8 36 18C44-4 82-4 88 18C108 10 128 22 122 40z" fill="#fff3d8" filter="url(#pap)"/>`).join(''),
    fern: () => { const L = [[52, 1, 1], [22, 3, 2]]; return P(huegel(430, L), '#f4a56c', 'filter="url(#papg)"') + `<g fill="#d9774f">${[120, 420, 980].map(x => steinbock(x, hoehe(430, L, x + 20) + 4, 1.1)).join('')}</g>`; },
    mittel: () => { const L = [[34, 2, 1.5], [14, 3, 0]]; return P(huegel(545, L), '#c04663', 'filter="url(#papg)"') + `<path d="${[90, 170, 520, 860, 930, 1160].map((x, i) => tanne(x, hoehe(545, L, x) + 10, [130, 90, 150, 120, 80, 140][i])).join('')}" fill="#7d2352" fill-rule="evenodd" filter="url(#pap)"/>`; },
    boden: () => P(huegel(676, [[4, 4, 0], [2, 9, 1]]), '#2b0f2e', 'filter="url(#papg)"') + `<path d="${Array.from({ length: 64 }, (_, i) => `M${i * 20} 684l5 -${14 + (i * 7) % 11}l5 ${14 + (i * 7) % 11}z`).join('')}" fill="#2b0f2e"/>`,
    zaun: () => `<g filter="url(#papg)">${P('M30 6h60v500h-60z', '#5f1d4e')}${P('M14 4h92v32h-92z', '#7d2352')}</g><path d="${[80, 170, 260, 350, 440].map(y => `M60 ${y - 26}l18 26l-18 26l-18 -26z`).join('')}" fill="#f4a56c"/>`
  }
};
const DROHNE = [['grau', 'M20 34H60M100 34H60', 'l5'], ['blauH', ell(22, 28, 20, 6)], ['blauH', ell(98, 28, 20, 6)], ['blau', rr(28, 36, 64, 46, 20)], ['weiss', kreis(46, 58, 10)], ['weiss', kreis(74, 58, 10)], ['dunkel', kreis(44, 59, 4.6), 'd'], ['dunkel', kreis(72, 59, 4.6), 'd'], ['dunkel', 'M36 88v10M84 88v10', 'l5'], ['rot', kreis(60, 30, 7)]];
const BALL = [['weiss', kreis(60, 60, 50)], ['blauH', ell(74, 80, 15, 9), 'd'], ['blauH', ell(34, 70, 7, 5), 'd'], ['blauH', ell(66, 30, 9, 5), 'd']];
const Z = 132;
(async () => {
  const w = process.argv.slice(2);
  for (const m of w.length ? w : ['abend', 'schnitt', 'club', 'pixel']) {
    const B = BILD[m], EB = ['himmel', 'fern', 'mittel', 'boden'], px = m === 'pixel', figuren = [];
    (TON[m] || TEAM).forEach(([c, d], i) => [false, true].forEach((hoch, r) => figuren.push([i * Z, r * Z, Z, male(m, HUHN(c, d, hoch), 8, 6, 114)])));
    const teile = [[0, 2 * Z, 120, 480, `<svg width="120" height="480" viewBox="0 0 120 480">${B.zaun()}</svg>`], [140, 2 * Z, 100, 100, male(m, BALL, 6, 4, 88)], [260, 2 * Z, 140, 120, male(m, DROHNE, 12, 0, 116)]];
    let h = '', js = '', y = 0; const auf = [];
    if (px) {
      // Ebenen auf 240 × 135 zusammenrechnen, danach ohne Glättung vergrössern
      EB.forEach((n, i) => { h += `<canvas id="e${i}" width="960" height="540" style="position:absolute;left:0;top:${i * 560}px"></canvas>`; auf.push({ out: path.join(ZIEL, `${m}-${n}.webp`), x: 0, y: i * 560, w: 960, h: 540, quality: 100 }); });
      y = 4 * 560; h += `<canvas id="fig" width="1320" height="744" style="position:absolute;left:0;top:${y}px"></canvas>`;
      js = `(${async (l, fig) => {
        const lade = async (s, a, b, v) => { const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${b}" viewBox="${v}" shape-rendering="crispEdges">${s}</svg>`); await i.decode(); return i; };
        const grob = (bild, a, b, ziel, zx, zy, zw, zh) => { const c = document.createElement('canvas'); c.width = a; c.height = b; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(bild, 0, 0, a, b); const d = x.getImageData(0, 0, a, b); for (let i = 3; i < d.data.length; i += 4) if (d.data[i] < 255) d.data[i] = d.data[i] > 110 ? 255 : d.data[i] > 20 && ziel.canvas.id === 'e0' ? 255 : 0; x.putImageData(d, 0, 0); ziel.imageSmoothingEnabled = false; ziel.drawImage(c, zx, zy, zw, zh); };
        for (let i = 0; i < l.length; i++) grob(await lade(l[i], 240, 135, '0 0 1280 720'), 240, 135, document.querySelector('#e' + i).getContext('2d'), 0, 0, 960, 540);
        const f = document.querySelector('#fig').getContext('2d'); for (const [x, y, w, h, s] of fig) grob(await lade(s, w / 4, h / 4, `0 0 ${w} ${h}`), w / 4, h / 4, f, x, y, w, h);
      }})(${JSON.stringify(EB.map(n => B[n]()))},${JSON.stringify([...figuren.map(([a, b, z, s]) => [a, b, z, z, s]), ...teile].map(x => [...x.slice(0, 4), x[4].replace(/<g filter="url\(#lack\)">/g, '<g>')]))})`;
    } else {
      EB.forEach((n, i) => { h += `<svg style="position:absolute;left:0;top:${i * 560}px" width="960" height="540" viewBox="0 0 1280 720">${B.matt ? `<filter id="kornf" filterUnits="userSpaceOnUse" x="0" y="0" width="1280" height="720" color-interpolation-filters="sRGB">${KORN('SourceGraphic')}</filter><g filter="url(#kornf)">${B[n]()}</g>` : B[n]()}</svg>`; auf.push({ out: path.join(ZIEL, `${m}-${n}.webp`), x: 0, y: i * 560, w: 960, h: 540, quality: 80 }); });
      y = 4 * 560; h += `<svg style="position:absolute;left:0;top:${y}px" width="1320" height="744">${figuren.map(([a, b, , s]) => `<svg x="${a}" y="${b}" width="${Z}" height="${Z}">${s}</svg>`).join('')}${teile.map(([a, b, c, d, s]) => `<svg x="${a}" y="${b}" width="${c}" height="${d}">${s}</svg>`).join('')}</svg>`;
    }
    auf.push({ out: path.join(ZIEL, `${m}-arena.webp`), x: 0, y, w: 1320, h: 744, quality: px ? 100 : 84 });
    await schuss(`<!doctype html><meta charset="utf-8"><body style="margin:0;width:1340px;height:${y + 760}px">${DEFS}${h}`, auf, js);
  }
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
