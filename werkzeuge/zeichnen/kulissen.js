// Hintergründe der Looks: node kulissen.js [look …]. Ergebnis: show/looks/<look>-kulisse.webp
// Alles aus Schwarz und Weiss mit Durchsicht, die Farbe kommt von --g. So passt eine Kulisse zu allen sechs Farbwelten. Nur Gold und Neon sind fest
const path = require('path'), fs = require('fs'), schuss = require('./schuss'), { DEFS, WACKEL, KORN } = require('./material'), { S } = require('./symbole'), { kreis, rr } = require('./formen');
const ZIEL = path.join(__dirname, '../../show/looks'), W = 1920, H = 1080, PI = Math.PI;
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`, sw = a => `rgb(20 4 14/${a})`, ws = a => `rgb(255 250 235/${a})`;
const huegel = (b, l) => { let d = `M-40 ${H + 40}`; for (let x = -40; x <= W + 40; x += 10) d += `L${x} ${hoehe(b, l, x).toFixed(1)}`; return d + `L${W + 40} ${H + 40}z`; };
const hoehe = (b, l, x) => b + l.reduce((s, [a, k, p]) => s + a * Math.sin(2 * PI * k * x / W + p), 0);
const strahlen = (x, y, n, f, r = 2300, dreh = 0) => Array.from({ length: n }, (_, i) => { const a = dreh + i * 2 * PI / n, b = a + PI / n; return `M${x} ${y}L${(x + r * Math.cos(a)).toFixed(0)} ${(y + r * Math.sin(a)).toFixed(0)}L${(x + r * Math.cos(b)).toFixed(0)} ${(y + r * Math.sin(b)).toFixed(0)}z`; }).map(d => P(d, f)).join('');
// Samtvorhang: Falten als weiche Streifen, unten geschwungen. sp = gespiegelt
const vorhang = (b, tief, n, k, sp) => { const fw = b / n; let s = `<g ${sp ? `transform="translate(${W} 0) scale(-1 1)"` : ''}>${P(`M-20 -20H${b}C${b * .92} ${tief * .4} ${b * .62} ${tief * .72} ${b * .34} ${tief}C${b * .2} ${tief + 40} ${-20} ${tief + 60} -20 ${tief + 60}z`, sw(.34 * k), 'filter="url(#weich)"')}<g clip-path="url(#vh${sp ? 'r' : 'l'}${b})">`; for (let i = 0; i < n; i++) s += `<path d="M${i * fw} -20C${i * fw * .95} ${tief * .4} ${i * fw * .66} ${tief * .75} ${i * fw * .34} ${tief + 80}h${fw * .42}C${i * fw * .66 + fw * .5} ${tief * .75} ${i * fw * .95 + fw * .6} ${tief * .4} ${i * fw + fw * .56} -20z" fill="${i % 2 ? sw(.3 * k) : ws(.12)}" filter="url(#weich)"/>`; return `<clipPath id="vh${sp ? 'r' : 'l'}${b}"><path d="M-20 -20H${b}C${b * .92} ${tief * .4} ${b * .62} ${tief * .72} ${b * .34} ${tief}C${b * .2} ${tief + 40} ${-20} ${tief + 60} -20 ${tief + 60}z"/></clipPath>` + s + '</g></g>'; };
const birne = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="url(#glut)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff6d2" stroke="#c9871d" stroke-width="2"/>`;
const tanne = (x, y, h) => { const w = h * .46, k = h / 100; let d = `M${x} ${y - h}`; for (let i = 1; i <= 5; i++) d += `L${x + w * .5 * (i / 5) * 1.05} ${y - h + h * .17 * i}L${x + w * .5 * (i / 5) * .55} ${y - h + h * .17 * i - 2 * k}`; d += `L${x + 5 * k} ${y - 12 * k}V${y + 6}H${x - 5 * k}V${y - 12 * k}`; for (let i = 5; i >= 1; i--) d += `L${x - w * .5 * (i / 5) * .55} ${y - h + h * .17 * i - 2 * k}L${x - w * .5 * (i / 5) * 1.05} ${y - h + h * .17 * i}`; d += 'z'; for (let i = 2; i <= 5; i++) { const yy = y - h + h * .17 * i - 9 * k; d += `M${x} ${yy - 5 * k}l${3 * k} ${5 * k}l${-3 * k} ${5 * k}l${-3 * k} ${-5 * k}z`; } return d; };
const steinbock = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 0V-15C-4-17-4-25 3-28H25C31-29 33-34 36-39C31-47 21-53 9-50C21-59 37-55 42-43L48-40L55-35C55-31 49-30 44-31C42-24 39-18 35-15V0H31V-12H8V0z"/>`;
const FILTER = `<svg width="0" height="0" style="position:absolute"><defs><filter id="handg" filterUnits="userSpaceOnUse" x="-40" y="-40" width="2000" height="1160" color-interpolation-filters="sRGB">${WACKEL(2.4, .02)}<feDisplacementMap in="SourceGraphic" in2="w" scale="7" xChannelSelector="R" yChannelSelector="G" result="v"/>${KORN('v')}</filter><filter id="weich" x="-10%" y="-5%" width="120%" height="110%"><feGaussianBlur stdDeviation="7"/></filter><filter id="leucht" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="11"/></filter><radialGradient id="glut"><stop offset="0" stop-color="#ffdf8c" stop-opacity=".75"/><stop offset="1" stop-color="#ffb938" stop-opacity="0"/></radialGradient><linearGradient id="goldw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffeaa8"/><stop offset=".45" stop-color="#eeb23c"/><stop offset="1" stop-color="#b8741a"/></linearGradient><radialGradient id="kegel" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff6dc" stop-opacity=".5"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></radialGradient><linearGradient id="nachunten" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14040e" stop-opacity="0"/><stop offset="1" stop-color="#14040e" stop-opacity=".5"/></linearGradient></defs></svg>`;
const teil = (n, x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s / 120}) translate(-60 -60)">${S[n].filter(([c]) => c !== 'weiss' && c !== 'grau').map(([, d]) => P(d, f)).join('')}</g>`;

const KULISSE = {
  // Showbühne wie von Hand gedruckt: Tapete mit Kartenfarben, flacher Vorhang, Bretterboden, Lampen ohne Schein. Nichts leuchtet oder bewegt sich hinter dem Text
  abend() {
    const TI = '#3a1a20', ROT = '#9c2c2a', ROTD = '#7f2025', GELB = '#dba03a', st = (d, w = 5, f = 'none') => `<path d="${d}" fill="${f}" stroke="${TI}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
    let s = '', t = ''; for (let y = 0; y < 7; y++) for (let x = 0; x < 11; x++) t += teil(['pik', 'herz', 'kreuz', 'karo'][(x + y * 3) % 4], x * 190 + (y % 2) * 95, y * 165 + 60, 50, (x + y) % 2 ? sw(.1) : sw(.055));
    s += `<g filter="url(#handg)">${t}</g>`;
    // Bretter
    let b = P('M-20 1032Q960 990 1940 1032V1100H-20z', '#7d4a2c'); for (let i = 0; i <= 14; i++) b += `<path d="M${960 + (i - 7) * 165} 1012L${960 + (i - 7) * 236} 1130" stroke="#55301f" stroke-width="5"/>`;
    b += `<g fill="none" stroke="#653a23" stroke-width="3">${[70, 300, 520, 860, 1130, 1420, 1700].map((x, i) => `<path d="M${x} ${1052 + i % 3 * 8}q60 -8 120 0"/>`).join('')}</g>`;
    b += st('M-20 1018Q960 976 1940 1018V1042Q960 1000 -20 1042z', 5, GELB); for (let i = 0; i <= 20; i++) { const x = i * 96, y = 1030 - 21 * (1 - ((x - 960) / 960) ** 2); b += `<circle cx="${x}" cy="${y}" r="9.500" fill="${i % 2 ? '#fbeccb' : ROT}" stroke="${TI}" stroke-width="4"/>`; }
    // Vorhang: jede Falte eine Fläche mit Strich, dazwischen dunklere
    const vh = sp => { const n = 5, B = 176, fw = B / n; let v = ''; for (let i = n - 1; i >= 0; i--) { const x = i * fw, u = 930 - i * 52, xu = x * .52; v += st(`M${x - 4} -20C${x} ${u * .45} ${xu + 6} ${u * .72} ${xu - 6} ${u}q${fw * .36} 30 ${fw * .74} 4C${xu + fw * .9} ${u * .72} ${x + fw * 1.1} ${u * .45} ${x + fw + 6} -20z`, 5, i % 2 ? ROT : ROTD); } v += st('M-20 700Q46 730 100 692L107 718Q50 762 -20 734z', 5, ROTD) + '<path d="M-20 717Q48 746 103 706" fill="none" stroke="#dba03a" stroke-width="4"/>'; return `<g ${sp ? `transform="translate(${W} 0) scale(-1 1)"` : ''}>${v}</g>`; };
    // Volant oben, er rahmt die Kopfzeile
    let o = ''; for (let i = -1; i < 14; i++) { const x = i * 148; o += st(`M${x} -30H${x + 148}V84Q${x + 74} 138 ${x} 84z`, 5, i % 2 ? ROT : ROTD) + `<path d="M${x + 9} 80Q${x + 74} 122 ${x + 139} 80" fill="none" stroke="${GELB}" stroke-width="6" stroke-linecap="round"/>`; }
    return s + `<g filter="url(#handg)">${b}${vh(0)}${vh(1)}${o}</g>`;
  },
  // Scherenschnitt: Sonne, Bergketten, Steinböcke, Tannen, oben eine Spitzenbordüre
  schnitt() {
    const A = [[40, 1, 1], [20, 3, 2]], B = [[34, 1, 4], [18, 2, 1]], C = [[26, 2, 2.4], [12, 3, .3]], D = [[14, 2, 1], [7, 5, 2]], g = 'filter="url(#papg)"';
    // Mond, Wolken und Schnee bleiben schwach: Davor steht heller Text
    let s = P(kreis(1500, 330, 210), ws(.1)) + P(kreis(1500, 330, 262), ws(.05));
    s += [[260, 210, 1.5], [820, 130, 1.1], [1180, 300, .9]].map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 40C-6 18 22 8 36 18C44-4 82-4 88 18C108 10 128 22 122 40z" fill="${ws(.07)}"/>`).join('');
    s += P(`M-40 1120V700L170 470L300 610L470 360L640 600L760 500L980 720L1180 520L1330 660L1560 430L1760 640L1960 520V1120z`, sw(.1), g) + P('M470 360L395 470L440 452L474 492L512 448L556 482zM1560 430L1478 520L1528 506L1560 540L1600 500L1640 512z', ws(.12));
    s += P(huegel(760, A), sw(.16), g) + `<g fill="${sw(.62)}">${[0, 1, 2, 3, 4].map(i => steinbock(250 + i * 118, hoehe(760, A, 275 + i * 118) + 3, 1.45)).join('')}<path transform="translate(862 ${hoehe(760, A, 875) + 3}) scale(1.35)" d="M0 0L3-20L-1-34Q4-46 12-46Q8-58 18-58T26-46Q34-44 32-32L27-20L30 0H22L16-16L10 0zM34-62h4V2h-4z"/></g>`;
    s += P(huegel(870, B), sw(.24), g) + `<path d="${[[1120, 150], [1210, 200], [1330, 130], [1700, 180]].map(([x, h]) => tanne(x, hoehe(870, B, x) + 12, h)).join('')}" fill="${sw(.5)}" fill-rule="evenodd" filter="url(#pap)"/>`;
    s += P(huegel(960, C), sw(.36), g) + P(huegel(1024, D), sw(.6), g);
    s += `<path d="${tanne(70, 1050, 520)}${tanne(196, 1062, 330)}${tanne(1850, 1050, 600)}${tanne(1722, 1064, 350)}" fill="${sw(.72)}" fill-rule="evenodd" ${g}/>`;
    s += `<g filter="url(#pap)"><path fill="${sw(.55)}" fill-rule="evenodd" d="M-10 -10H1930V22${'a30 32 0 0 1 -60 0'.repeat(33)}z${Array.from({ length: 33 }, (_, i) => `M${1900 - i * 60} 18l8 13l-8 13l-8 -13zM${1870 - i * 60} 2l5 7l-5 7l-5 -7z`).join('')}"/></g>`;
    return s;
  },
  // Nachtclub: schwerer Samt, Goldstangen, Neonherzen und Lippen
  club() {
    let s = `<path d="M560 -40L760 1100H1160L1360 -40z" fill="url(#kegel)" opacity=".4"/><path d="M-60 -40L560 1100H900L260 -40zM1980 -40L1360 1100H1020L1660 -40z" fill="url(#kegel)" opacity=".2"/>`;
    s += P('M0 0H1920V1080H0z', 'url(#nachunten)') + vorhang(430, 990, 9, 1.5, 0) + vorhang(430, 990, 9, 1.5, 1);
    s += Array.from({ length: 6 }, (_, i) => P(`M${i * 320 - 10} -30H${i * 320 + 330}V80Q${i * 320 + 160} 140 ${i * 320 - 10} 80z`, sw(.6)) + `<path d="M${i * 320} 78Q${i * 320 + 160} 138 ${i * 320 + 320} 78" stroke="url(#goldw)" stroke-width="6" fill="none"/>`).join('');
    const HZ = 'M60 104S10 72 10 40q0-24 24-26 17 0 26 17 9-17 26-17 24 2 24 26 0 32-50 64z', LP = 'M4 56Q34 22 60 40Q86 22 116 56Q90 98 60 98T4 56zM12 58Q42 50 60 60Q78 50 108 58';
    const neon = (d, x, y, k, f, dr = 0) => `<g transform="translate(${x} ${y}) rotate(${dr}) scale(${k})" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${f}" stroke-width="13" opacity=".75" filter="url(#leucht)"/><path d="${d}" stroke="${f}" stroke-width="6"/><path d="${d}" stroke="#fff3f0" stroke-width="2.4"/></g>`;
    s += `<g opacity=".5">${neon(HZ, 24, 330, 1.4, '#ff2f62', -9) + neon(LP, 1758, 640, 1.15, '#ff2f62', 8) + neon(HZ, 1770, 250, .9, '#ffb347', 12) + neon(HZ, 60, 700, .8, '#ffb347', -14)}</g>`;
    s += P('M-20 1016Q960 960 1940 1016V1100H-20z', sw(.6)) + `<path d="M-20 1016Q960 960 1940 1016" stroke="url(#goldw)" stroke-width="10" fill="none"/>`;
    return s;
  }
};
// Pixelhalle: wird Punkt für Punkt auf 320 × 180 gemalt und dann ohne Glättung vergrössert
function pixelhalle() {
  const c = document.querySelector('#k'), x = c.getContext('2d'), k = document.createElement('canvas'); k.width = 320; k.height = 180; const p = k.getContext('2d'); let z = 11; const r = () => (z = z * 16807 % 2147483647) / 2147483647;
  const R = (f, a, b, w, h) => { p.fillStyle = f; p.fillRect(a | 0, b | 0, w | 0, h | 0); };
  for (let i = 0; i < 60; i++) R(`rgb(255 255 255/${.1 + r() * .22})`, r() * 320, r() * 110, 1, 1);
  for (let i = 0; i < 7; i++) { const a = r() * 310, b = r() * 80; R('rgb(255 255 255/.22)', a, b, 1, 3); R('rgb(255 255 255/.22)', a - 1, b + 1, 3, 1); }
  // Sonne mit Streifen, gedämpft: Davor steht oft weisser Text
  for (let y = 0; y < 60; y++) { if (y > 26 && y % 7 < (y - 22) / 9) continue; const w = Math.sqrt(900 - (y - 30) ** 2); R(y < 26 ? 'rgb(255 176 92/.36)' : 'rgb(255 110 170/.32)', 250 - w, 62 + y, 2 * w, 1); }
  // Zwei Reihen Hochhäuser, hinten heller
  for (const [a, h0, h1, y0] of [[.2, 20, 52, 132], [.42, 12, 40, 140]]) for (let q = -4; q < 320;) { const w = 9 + r() * 16 | 0, h = h0 + r() * (h1 - h0) | 0; R(`rgb(5 5 30/${a})`, q, y0 - h, w, h + 10); if (r() > .6) R(`rgb(5 5 30/${a})`, q + w / 2, y0 - h - 7, 1, 7); for (let b = y0 - h + 3; b < y0 - 2; b += 4) for (let e = q + 2; e < q + w - 2; e += 3) if (r() > .62) R(r() > .5 ? 'rgb(182 255 46/.36)' : 'rgb(54 224 255/.34)', e, b, 1, 2); q += w + 1 + r() * 3; }
  // Boden als Gitter mit Fluchtpunkt
  R('rgb(5 5 30/.62)', 0, 140, 320, 40); R('rgb(227 18 95/.95)', 0, 140, 320, 1); for (let y = 143, d = 3; y < 180; y += d, d += 2) R('rgb(227 18 95/.6)', 0, y, 320, 1);
  p.fillStyle = 'rgb(227 18 95/.5)'; for (let i = -16; i <= 16; i++) for (let y = 141; y < 180; y++) p.fillRect(Math.round(160 + i * (6 + (y - 140) * .95)), y, 1, 1);
  x.imageSmoothingEnabled = false; x.drawImage(k, 0, 0, 1920, 1080);
}
(async () => {
  fs.mkdirSync(ZIEL, { recursive: true }); const w = process.argv.slice(2);
  for (const m of w.length ? w : ['abend', 'schnitt', 'club', 'pixel']) {
    const out = path.join(ZIEL, m + '-kulisse.webp'), a = [{ out, x: 0, y: 0, w: W, h: H, quality: m === 'pixel' ? 100 : 78 }], kopf = `<!doctype html><meta charset="utf-8"><body style="margin:0;width:${W}px;height:${H}px">`;
    if (m === 'pixel') await schuss(`${kopf}<canvas id="k" width="${W}" height="${H}"></canvas>`, a, `(${pixelhalle})()`);
    // Die Körnung für Karten und Knöpfe: ein kleines, nahtloses Muster
    if (m === 'abend') await schuss(`${kopf}<svg style="position:absolute;left:0;top:0" width="256" height="256"><filter id="f" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2" seed="9" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 .3 0 0 0 0 .1 0 0 0 0 .08 0 4.4 0 0 -2.5"/><feComponentTransfer><feFuncA type="linear" slope=".17"/></feComponentTransfer></filter><rect width="256" height="256" filter="url(#f)"/></svg>`, [{ out: path.join(ZIEL, 'abend-korn.webp'), x: 0, y: 0, w: 256, h: 256, quality: 70 }]);
    if (m !== 'pixel') await schuss(`${kopf}${DEFS}${FILTER}<svg style="position:absolute;left:0;top:0" width="${W}" height="${H}">${KULISSE[m]()}</svg>`, a);
  }
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
