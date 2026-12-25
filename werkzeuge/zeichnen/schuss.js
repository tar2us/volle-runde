// Rendert HTML im unsichtbaren Chrome und speichert Ausschnitte: await schuss(html, [{out, x, y, w, h, scale, quality}], js)
const { spawn } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path'), warte = ms => new Promise(r => setTimeout(r, ms));
const pfad = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && fs.existsSync(p));
module.exports = async function schuss(html, auftrag, js = '') {
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), 'vr-zeichnen-')), datei = path.join(profil, 'bogen.html'); fs.writeFileSync(datei, html);
  const p = spawn(pfad, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profil}`, '--no-first-run', '--mute-audio', '--window-size=1400,900', 'about:blank'], { stdio: 'ignore' });
  try {
    const pd = path.join(profil, 'DevToolsActivePort'); for (let i = 0; i < 100 && !fs.existsSync(pd); i++) await warte(100);
    await warte(200); const port = fs.readFileSync(pd, 'utf8').split('\n')[0];
    const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json(), ws = new WebSocket(t.webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r); let nr = 0; const offen = new Map();
    ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { offen.get(m.id)(m); offen.delete(m.id); } };
    const ruf = (method, params = {}) => new Promise((r, n) => { const id = ++nr; offen.set(id, m => m.error ? n(new Error(method + ': ' + m.error.message)) : r(m.result)); ws.send(JSON.stringify({ id, method, params })); });
    await ruf('Page.enable'); await ruf('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
    await ruf('Page.navigate', { url: 'file:///' + datei.replace(/\\/g, '/') }); await warte(500);
    const r = await ruf('Runtime.evaluate', { expression: `(async()=>{await document.fonts.ready;${js ? 'await ' + js + ';' : ''}return 1})()`, awaitPromise: true }); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || 'Fehler im Browser');
    for (const a of auftrag) {
      const r = await ruf('Page.captureScreenshot', { format: a.out.endsWith('.png') ? 'png' : 'webp', quality: a.out.endsWith('.png') ? undefined : a.quality || 86, captureBeyondViewport: true, clip: { x: a.x, y: a.y, width: a.w, height: a.h, scale: a.scale || 1 } });
      fs.writeFileSync(a.out, Buffer.from(r.data, 'base64')); console.log(path.relative(process.cwd(), a.out), Math.round(fs.statSync(a.out).size / 1024) + ' KB');
    }
    ws.close();
  } finally { p.kill(); for (let i = 0; i < 20 && fs.existsSync(profil); i++) { await warte(i ? 400 : 200); try { fs.rmSync(profil, { recursive: true, force: true }); } catch { /* Chrome räumt noch auf */ } } }
};
