// Zeichnet je Look den Bogen mit allen Symbolen und den mit allen Spielbildern: node bogen.js [look …] [--nur symbole|spiele]
// Braucht Chrome. Ergebnis: show/looks/<look>-symbole.webp und <look>-spiele.webp, dazu show/plaetze.js mit den Plätzen
const fs = require('fs'), path = require('path'), { S } = require('./symbole'), { DEFS, male } = require('./material'), schuss = require('./schuss'), B = require('./spielbilder'), { MASK } = require('./maskottchen'), { baron } = require('./baron');
// Ausschnitt des Kopfs für das Symbol «held»: x, y, Seite
const KOPF = { pixel: [47, -14, 152], schnitt: [27, -24, 194], club: [34, -8, 172] };
const SHOW = path.join(__dirname, '../../show'), args = process.argv.slice(2), nur = args.includes('--nur') ? args[args.indexOf('--nur') + 1] : '', looks = args.filter(a => ['abend', 'schnitt', 'pixel', 'club'].includes(a));
const SP = 10, Z = 160, namen = Object.keys(S), reihen = Math.ceil(namen.length / SP), RAND = 11;
const SPB = 7, ZB = 240;
// Die Spielbilder sind in den Farben der Abendshow gezeichnet, andere Looks tauschen sie aus
const TAUSCH = {
  abend: { '#e4264f': '#cc2132', '#ffc93c': '#f2b73c', '#fff7ea': '#fff6e2', '#2b0f1e': '#3a1622', '#0b5c63': '#17695a', '#ff9fb8': '#f2a196', '#35b36b': '#2b8a57', '#1c8a4e': '#22794a', '#f4772e': '#ea7528', '#ff9440': '#f08a35', '#8d3fc4': '#7a4aa6' },
  pixel: { '#e4264f': '#e3125f', '#ffc93c': '#ffd23f', '#fff7ea': '#eef0ff', '#2b0f1e': '#0b0b22', '#0b5c63': '#2230d6', '#ff9fb8': '#ff7ab0', '#35b36b': '#5fae00', '#1c8a4e': '#5fae00', '#f4772e': '#ff8a1f', '#ff9440': '#ff8a1f', '#8d3fc4': '#8a4dff' },
  schnitt: { '#e4264f': '#d23c47', '#ffc93c': '#f2b635', '#fff7ea': '#fff6e3', '#2b0f1e': '#2b0f2e', '#0b5c63': '#2f6f9f', '#ff9fb8': '#f2a08f', '#35b36b': '#3c8f62', '#1c8a4e': '#3c8f62', '#f4772e': '#ee7b3e', '#ff9440': '#ee7b3e', '#8d3fc4': '#7a4b94' }
};
// Dieselben Filter mit festem Bereich: Senkrechte Striche haben keine Breite und fielen sonst weg
const FEST = ['lack', 'glanz', 'pap', 'juwel'].map(id => DEFS.match(new RegExp(`<filter id="${id}"[\\s\\S]*?</filter>`))[0].replace(/id="(\w+)"[^>]*color/, 'id="$1F" filterUnits="userSpaceOnUse" x="-80" y="-80" width="320" height="320" color')).join('');
const feld = (n, sp, z) => [n % sp * z, (n / sp | 0) * z];
(async () => {
  const ids = [...new Set([...Object.keys(B.ico), ...Object.keys(B.ico18)])], platz = l => '{' + l.map((n, i) => n + ':' + i).join(',') + '}';
  fs.writeFileSync(path.join(SHOW, 'plaetze.js'), `// Von werkzeuge/zeichnen/bogen.js geschrieben, nicht von Hand ändern: Plätze der Symbole und Spielbilder in den Bögen unter looks/\nconst SYM=${platz(namen)};\nconst SPB=${platz(ids)};\n`);
  for (const m of looks.length ? looks : ['abend', 'schnitt', 'club', 'pixel']) {
    const ziel = path.join(SHOW, 'looks'); fs.mkdirSync(ziel, { recursive: true });
    const W = SP * Z, H = reihen * Z, auf = []; let h = '', y = 0, js = '';
    if (nur !== 'spiele') {
      const inhalt = (i, a = RAND, g = Z - 2 * RAND) => { if (namen[i] !== 'held') return male(m, S[namen[i]], a, a - 3, g); if (m === 'abend') return baron(a + g / 2 - 118 * g / 230, a - 1 + 15 * g / 230, g / 230); const [x, y, b] = KOPF[m], k = g / b; return male(m, MASK[m].kopf, a - x * k, a - 3 - y * k, 120 * k); };
      if (m === 'pixel') { h += `<canvas id="px" width="${W}" height="${H}" style="position:absolute;left:0;top:0"></canvas>`; js = `(${pixeln})(${JSON.stringify(namen.map((_, i) => inhalt(i, 6, 108)))},${SP},${Z},32,'#px')`; }
      else h += `<svg style="position:absolute;left:0;top:0" width="${W}" height="${H}">${namen.map((_, i) => { const [a, b] = feld(i, SP, Z); return `<svg x="${a}" y="${b}" width="${Z}" height="${Z}" viewBox="0 0 ${Z} ${Z}">${inhalt(i)}</svg>`; }).join('')}</svg>`;
      auf.push({ out: path.join(ziel, m + '-symbole.webp'), x: 0, y: 0, w: W, h: H, quality: m === 'pixel' ? 100 : 84 }, { out: path.join(ziel, m + '-klein.webp'), x: 0, y: 0, w: W, h: H, scale: .4, quality: m === 'pixel' ? 100 : 88 }); y = H + 40;
    }
    if (nur !== 'symbole') {
      const w = SPB * ZB, hh = Math.ceil(ids.length / SPB) * ZB, q = m === 'club' ? { ...B.ico, ...B.ico18 } : B.ico, bild = id => (q[id] || '').replace(/#[0-9a-f]{6}/g, f => TAUSCH[m]?.[f] || f);
      if (m === 'pixel') { h += `<canvas id="pb" width="${w}" height="${hh}" style="position:absolute;left:0;top:${y}px"></canvas>`; js += `${js ? ';await ' : ''}(${pixeln})(${JSON.stringify(ids.map(id => `<filter id="u" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="3"/><feComposite operator="over" in="SourceGraphic"/></filter><g transform="translate(5 5) scale(.917)" filter="url(#u)">${bild(id)}</g>`))},${SPB},${ZB},48,'#pb')`; }
      else h += `<style>.b-${m}>*{filter:url(#${{ abend: 'lackF', schnitt: 'papF', club: 'juwelF' }[m]})}</style><svg style="position:absolute;left:0;top:${y}px" width="${w}" height="${hh}">${ids.map((id, i) => { const [a, b] = feld(i, SPB, ZB); return q[id] ? `<svg x="${a}" y="${b}" width="${ZB}" height="${ZB}" viewBox="-7 -6 134 134"><g ${m === 'schnitt' ? '' : `filter="url(#rand-${m})"`}><g class="b-${m}">${bild(id)}</g></g></svg>` : ''; }).join('')}</svg>`;
      if (m === 'abend') js += `${js ? ';await ' : ''}(${glaenzen})()`;
      auf.push({ out: path.join(ziel, m + '-spiele.webp'), x: 0, y, w, h: hh, quality: m === 'pixel' ? 100 : 82 }); y += hh;
    }
    await schuss(`<!doctype html><meta charset="utf-8"><body style="margin:0;height:${y}px;width:1800px">${DEFS}<svg width="0" height="0" style="position:absolute">${FEST}</svg>${h}`, auf, js);
  }
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
// Läuft im Browser: legt über jedes lackierte Teil seine Lichtkante
function glaenzen() {
  for (const e of [...document.querySelectorAll('.b-abend>*')]) {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), k = e.cloneNode(true); g.setAttribute('mask', 'url(#gm)'); g.style.filter = 'none'; g.setAttribute('opacity', '.85'); k.style.filter = 'url(#glanzF)'; g.append(k); e.after(g);
  }
}
// Läuft im Browser: verkleinert jede Zeichnung auf 32 × 32 Punkte, je Punkt gewinnt die häufigste Farbe
async function pixeln(l, sp, z, N, wo) {
  const G = 8, aus = document.querySelector(wo).getContext('2d'), c = document.createElement('canvas'); c.width = c.height = N * G; const x = c.getContext('2d', { willReadFrequently: true });
  for (let i = 0; i < l.length; i++) {
    const b = new Image(); b.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${N * G}" height="${N * G}" viewBox="0 0 120 120" shape-rendering="crispEdges">${l[i]}</svg>`); await b.decode();
    x.clearRect(0, 0, N * G, N * G); x.drawImage(b, 0, 0); const d = x.getImageData(0, 0, N * G, N * G).data, u = z / N;
    for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) {
      const h = {}; let leer = 0; for (let a = 0; a < G; a++) for (let q = 0; q < G; q++) { const k = ((py * G + a) * N * G + px * G + q) * 4; if (d[k + 3] < 128) leer++; else { const f = d[k] << 16 | d[k + 1] << 8 | d[k + 2]; h[f] = (h[f] || 0) + (f === 0x0b0b22 ? .8 : 1); } }
      if (leer > G * G * .5) continue; const f = +Object.entries(h).sort((a, b) => b[1] - a[1])[0][0]; aus.fillStyle = '#' + f.toString(16).padStart(6, '0'); aus.fillRect((i % sp) * z + px * u, (i / sp | 0) * z + py * u, u, u);
    }
  }
}
