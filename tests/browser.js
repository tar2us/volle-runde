// Spielt die ganze Show in einem echten Browser durch: node tests/browser.js
// Braucht Node 22 oder neuer, Python und Chrome, Edge oder Chromium. Keine Zusatzpakete.
//   --handys 0,4         mit wie vielen virtuellen Handys (Vorgabe 0,2,4)
//   --edition normal     normal, gaming, heiss oder alle (Vorgabe alle)
//   --spiele tempo,kuh   nur diese Spiele
//   --tempo              misst Bilder pro Sekunde, statt zu spielen
// Läuft auch bei jedem Pull Request auf GitHub
const { spawn } = require('child_process'), fs = require('fs'), http = require('http'), os = require('os'), path = require('path');
const wurzel = path.join(__dirname, '..'), PORT = 8092, warte = ms => new Promise(r => setTimeout(r, ms));
const arg = (n, vor) => { const i = process.argv.indexOf('--' + n); return i < 0 ? vor : process.argv[i + 1]; };
const nurTempo = process.argv.includes('--tempo');

/* Browser suchen: Umgebungsvariable CHROME oder die üblichen Orte */
function browserPfad() {
  const pf = [process.env['ProgramFiles'], process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA].filter(Boolean);
  const orte = [process.env.CHROME, ...pf.flatMap(p => [path.join(p, 'Google/Chrome/Application/chrome.exe'), path.join(p, 'Microsoft/Edge/Application/msedge.exe')]),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
  return orte.find(p => p && fs.existsSync(p));
}

/* Schmale Fernsteuerung über das DevTools-Protokoll */
class Seite {
  constructor(ws) {
    this.ws = ws; this.nr = 0; this.offen = new Map(); this.fehler = [];
    ws.onmessage = e => {
      const m = JSON.parse(e.data);
      if (m.id) { const p = this.offen.get(m.id); this.offen.delete(m.id); m.error ? p.nein(new Error(m.error.message)) : p.ja(m.result); }
      else if (m.method === 'Runtime.exceptionThrown') this.fehler.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
      else if (m.method === 'Page.javascriptDialogOpening') this.ruf('Page.handleJavaScriptDialog', { accept: true });
    };
  }
  ruf(method, params = {}) { return new Promise((ja, nein) => { const id = ++this.nr; this.offen.set(id, { ja, nein }); this.ws.send(JSON.stringify({ id, method, params })); }); }
  async js(code) {
    const r = await this.ruf('Runtime.evaluate', { expression: code, awaitPromise: true, returnByValue: true, userGesture: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  }
}

/* Läuft auf der Seite: bedient den PC für alle Teams ohne Handy */
function pcBot(handys) {
  const R = n => Math.random() * n | 0, taste = i => document.dispatchEvent(new KeyboardEvent('keydown', { key: G.teams[i].k, bubbles: true }));
  setInterval(() => {
    for (let i = handys; i < G.teams.length; i++) {
      const o = [...document.querySelectorAll(`#stage .vote:last-of-type [data-t="${i}"][data-o]`)];
      if (o.length && !o.some(x => x.getAttribute('aria-pressed') === 'true')) o[R(o.length)].click();
      const e = document.querySelector(['e', 'h', 'w', 's'].map(x => `#stage .est #${x}${i}`).join());
      if (e && !e.value) { e.focus(); e.value = String(1 + R(9)); e.dispatchEvent(new Event('input', { bubbles: true })); e.blur(); }
      if (R(5) === 0) document.querySelector(`#stage [data-t="${i}"][data-n="1"]`)?.click();
      const v = document.querySelector(`.fvt [data-i="${i}"][data-d="1"]`);
      if (v && document.querySelector('#fr' + i)?.textContent !== 'fertig') v.click();
      if (document.querySelector('.pads') && R(3) === 0) taste(i);
      if (buzzLive && R(50) === 0) taste(i);
    }
    const te = document.querySelector('#te');
    if (te && R(5) === 0) { te.value = 'xyz'; te.onkeydown?.(new KeyboardEvent('keydown', { key: 'Enter' })); }
    const w = document.querySelector('.wahl18 button,.wand button:enabled,.kisten button:enabled');
    if (w && R(10) === 0) w.click();
  }, 60);
}

const VORBEREITEN = `await new Promise(r=>{const s=document.createElement('script');s.src='http://localhost:8094/alles.js';s.onload=r;document.head.append(s)});
  while(!window.TESTDA)await new Promise(r=>setTimeout(r,100));`;

async function durchspielen(oeffne) {
  let schlecht = 0;
  const editionen = arg('edition', 'alle') === 'alle' ? ['normal', 'gaming', 'heiss'] : [arg('edition')], nur = arg('spiele')?.split(',');
  for (const ed of editionen) for (const n of arg('handys', '0,2,4').split(',').map(Number)) {
    const s = await oeffne(), start = Date.now();
    const ids = await s.js(`(async()=>{${VORBEREITEN}
      store.set('fx','spar');sparen();if('${ed}'!=='normal')setzeModus('${ed}');Ton.init();speed=12;teams(4,'kurz');BOT.ohneItems=1;if(${n})bots(${n});await wt(1500);(${pcBot})(${n});regie();
      return SPIELE.filter(s=>('${ed}'==='normal'?!s.nur:s.nur==='${ed}')&&s.id!=='eure'&&!/^ar_/.test(s.id)&&gehtJetzt(s.id)).map(s=>s.id)})()`);
    const liste = nur ? ids.filter(i => nur.includes(i)) : ids;
    for (const id of liste) {
      let r;
      // Virtuelle Handys verhaspeln sich selten. Erst zweimal hintereinander zählt als Fehler
      for (let v = 0; v < 2; v++) { r = await s.js(`(async()=>(await test(['${id}'],100000))['${id}'])()`); if (r.startsWith('ok')) break; }
      if (!r.startsWith('ok')) { schlecht++; console.error(`  FEHLER ${ed}, ${n} Handys, «${id}»: ${r.slice(0, 300)}`); }
    }
    if (!nur && ed === 'normal') {
      const e = await s.js(`(async()=>{teams(4,'kurz');G.teams.forEach((t,i)=>t.p=i*300);let f='';finale().catch(e=>f=String(e));const bis=Date.now()+100000;while(G.phase!=='ende'&&!f&&Date.now()<bis)await wt(300);return f||G.phase})()`);
      if (e !== 'ende') { schlecht++; console.error(`  FEHLER Finale, ${n} Handys: ${e}`); }
    }
    const log = [...s.fehler, ...await s.js('BOT.log')];
    if (log.length) { schlecht++; console.error(`  FEHLER in der Konsole (${ed}, ${n} Handys):\n    ${[...new Set(log)].slice(0, 5).join('\n    ')}`); }
    console.log(`${ed.padEnd(7)} ${n} Handys: ${liste.length} Spiele in ${Math.round((Date.now() - start) / 1000)} s`);
    await s.zu();
  }
  return schlecht;
}

/* Vor und nach einer Änderung laufen lassen und vergleichen. Ohne Grafikkarte sind die Zahlen tief, es zählt der Unterschied */
async function tempo(oeffne) {
  const s = await oeffne(), MESS = 'new Promise(r=>{let n=0,m=0,l=performance.now();const t0=l,f=t=>{n++;if(n>3)m=Math.max(m,t-l);l=t;t-t0<4000?requestAnimationFrame(f):r([Math.round(n*1000/(t-t0)),Math.round(m)])};requestAnimationFrame(f)})';
  await s.ruf('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
  await s.js(`(async()=>{${VORBEREITEN}store.set('fx','voll');sparen();teams(4,'normal');G.opt.ev=0;G.opt.items=0;G.phase='show';Ton.init();show();await wt(2500)})()`);
  const zeile = async (name, js) => { if (js) await s.js(`(async()=>{${js}})()`); const [fps, max] = await s.js(MESS); console.log(`${name.padEnd(16)}${String(fps).padStart(4)} Bilder/s   längstes Bild ${String(max).padStart(4)} ms`); };
  await zeile('Studio');
  await zeile('Rad dreht', `document.querySelector('[data-w=rad]').click()`);
  await zeile('Szenenwechsel', `abbruch();await wt(500);let k=0;window.IV=setInterval(()=>buehne('<h1>Szene</h1>',['beere','gelb','petrol','orange'][k++%4]),900)`);
  await s.js('clearInterval(IV)');
  for (const id of ['tempo', 'flagge', 'kuh']) await zeile(sp(id), `abbruch();await wt(500);spielen('${id}').catch(()=>{});await wt(1500);document.querySelector('#ctl .p').click();await wt(1500);
    if('${id}'==='kuh'){[0,1,2,3].forEach(i=>document.querySelector('[data-t="'+i+'"][data-o="0"]').click());await wt(300);document.querySelector('#ctl .p').click();await wt(4500)}`);
  function sp(id) { return { tempo: 'Tempoquiz', flagge: 'Flaggen-Alarm', kuh: 'Kuhrennen' }[id]; }
  return 0;
}

(async () => {
  const pfad = browserPfad();
  if (!pfad) { console.error('Kein Chrome, Edge oder Chromium gefunden. Pfad angeben mit der Umgebungsvariable CHROME.'); process.exit(1); }
  if (typeof WebSocket === 'undefined') { console.error('Dieser Test braucht Node 22 oder neuer.'); process.exit(1); }
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), 'vr-test-')), kinder = [];
  const dateien = http.createServer((q, a) => { const f = path.join(__dirname, path.basename(q.url.split('?')[0])); fs.readFile(f, (e, d) => { a.writeHead(e ? 404 : 200, { 'Content-Type': 'text/javascript; charset=utf-8' }); a.end(d); }); });
  let code = 1;
  try {
    await new Promise((ja, nein) => { dateien.on('error', nein); dateien.listen(8094, '127.0.0.1', ja); });
    kinder.push(spawn(process.platform === 'win32' ? 'python' : 'python3', ['server.py', '--still'], { cwd: wurzel, env: { ...process.env, PORT: String(PORT) }, stdio: 'ignore' }));
    kinder.push(spawn(pfad, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profil}`, '--no-first-run', '--disable-background-networking', '--disable-component-update', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--mute-audio', '--autoplay-policy=no-user-gesture-required', ...(process.platform === 'linux' ? ['--no-sandbox'] : []), 'about:blank'], { stdio: 'ignore' }));
    for (let i = 0; ; i++) { try { await fetch(`http://127.0.0.1:${PORT}/info`); break; } catch (e) { if (i > 60) throw new Error('server.py startet nicht'); await warte(250); } }
    const datei = path.join(profil, 'DevToolsActivePort');
    for (let i = 0; i < 100 && !(fs.existsSync(datei) && fs.readFileSync(datei, 'utf8').includes('\n')); i++) await warte(200);
    const dt = fs.readFileSync(datei, 'utf8').split('\n')[0];
    const oeffne = async () => {
      const t = await (await fetch(`http://127.0.0.1:${dt}/json/new?about:blank`, { method: 'PUT' })).json();
      const ws = new WebSocket(t.webSocketDebuggerUrl);
      await new Promise((ja, nein) => { ws.onopen = ja; ws.onerror = nein; });
      const s = new Seite(ws);
      // Tab wirklich schliessen, sonst spielen seine virtuellen Handys in der nächsten Runde mit
      s.zu = async () => { ws.close(); await fetch(`http://127.0.0.1:${dt}/json/close/${t.id}`); await warte(1500); };
      await s.ruf('Runtime.enable'); await s.ruf('Page.enable');
      await s.ruf('Page.navigate', { url: `http://localhost:${PORT}/` });
      for (let i = 0; i < 50 && !await s.js('typeof SPIELE!=="undefined"&&document.readyState==="complete"').catch(() => false); i++) await warte(200);
      if (!await s.js('typeof SPIELE!=="undefined"')) throw new Error('Die Show lädt nicht. Fehler: ' + (s.fehler[0] || 'keiner gemeldet'));
      return s;
    };
    const schlecht = await (nurTempo ? tempo : durchspielen)(oeffne);
    if (!nurTempo) console.log(schlecht ? `${schlecht} Fehler.` : 'Alles gut.');
    code = schlecht ? 1 : 0;
  } catch (e) { console.error(e); }
  for (const k of kinder) k.kill();
  dateien.close();
  await warte(500);
  try { fs.rmSync(profil, { recursive: true, force: true }); } catch (e) { /* der Browser räumt noch auf */ }
  process.exit(code);
})();
