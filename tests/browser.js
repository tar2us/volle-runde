// Spielt die ganze Show in einem echten Browser durch: node tests/browser.js
// Braucht Node 22 oder neuer, Python und Chrome, Edge oder Chromium. Keine Zusatzpakete.
//   --handys 0,4         mit wie vielen virtuellen Handys (Vorgabe 0,2,4)
//   --teams 4            wie viele Teams, zwei bis zehn (Vorgabe 4)
//   --edition normal     normal, games (nur Fragen über Games), heiss oder alle (Vorgabe alle)
//   --look schnitt       studio, pixel oder schnitt (Vorgabe studio, bei games pixel). 18+ hat seinen eigenen
//   --spiele tempo,pferde   nur diese Spiele, «finale» geht auch
//   --alles              bei Games und 18+ auch die Spiele, die es in jeder Edition gibt
//   --pro 2              so viele Handys pro Team (Vorgabe 1)
//   --regeln [a,b]       prüft Regeln und Punkte aus tests/regeln.js
//   --ton                nimmt auf, was der Browser wirklich ausgibt, und klickt dabei wie ein Mensch
//   --tempo              misst Bilder pro Sekunde, statt zu spielen
//   --lesbar             ist alles gross genug, und deckt oder kürzt sich nichts? Spielt alles durch und misst Schriften und Lage (tests/lesbar.js).
//                        Dazu --bild 1366x768 (Vorgabe 1920x1080), --teams 10, --lang für lange Namen, --fotos ORDNER für Bilder jeder Szene, --streng für Code 1 bei Funden.
//                        Mit --handyseite nur die Handyansichten
//   --port 8092          Port der Show, der übernächste gehört den Testdateien. So laufen mehrere Tests gleichzeitig
// Läuft auch bei jedem Pull Request auf GitHub
const { spawn } = require('child_process'), fs = require('fs'), http = require('http'), os = require('os'), path = require('path');
const wurzel = path.join(__dirname, '..'), warte = ms => new Promise(r => setTimeout(r, ms));
const arg = (n, vor) => { const i = process.argv.indexOf('--' + n); return i < 0 ? vor : process.argv[i + 1]; };
const PORT = +arg('port', 8092), DATEIEN = PORT + 2;
const nurTempo = process.argv.includes('--tempo'), nurTon = process.argv.includes('--ton'), nurRegeln = process.argv.includes('--regeln'), nurLesbar = process.argv.includes('--lesbar');

/* Browser suchen: Umgebungsvariable CHROME oder die üblichen Orte */
function browserPfad() {
  const pf = [process.env['ProgramFiles'], process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA].filter(Boolean);
  if (process.argv.includes('--edge')) return pf.map(p => path.join(p, 'Microsoft/Edge/Application/msedge.exe')).find(p => fs.existsSync(p));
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
    const r = await this.ruf('Runtime.evaluate', { expression: code, awaitPromise: true, returnByValue: true, userGesture: !nurTon || /getDisplayMedia/.test(code) });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  }
}

/* Läuft auf der Seite: bedient den PC für alle Teams ohne Handy */
function pcBot(handys) {
  const R = n => Math.random() * n | 0, taste = i => document.dispatchEvent(new KeyboardEvent('keydown', { key: G.teams[i].k, bubbles: true }));
  setInterval(() => {
    for (let i = handys; i < G.teams.length; i++) {
      const o = [...document.querySelectorAll(`#ein .vote:last-of-type [data-t="${i}"][data-o]`)];
      if (o.length && !o.some(x => x.getAttribute('aria-pressed') === 'true')) o[R(o.length)].click();
      const e = document.querySelector(['e', 'h', 'w', 's'].map(x => `#ein .est #${x}${i}`).join());
      if (e && !e.value) { e.focus(); e.value = String(1 + R(9)); e.dispatchEvent(new Event('input', { bubbles: true })); e.blur(); }
      // Reihenfolge: Buchstaben in zufälliger Folge
      const q = document.querySelector('#q' + i);
      if (q && !q.value) { q.value = [...'ABCDE'].sort(() => Math.random() - .5).join(''); q.dispatchEvent(new Event('input', { bubbles: true })); q.dispatchEvent(new FocusEvent('focusout', { bubbles: true })); }
      const v = [...document.querySelectorAll(`.fvt [data-i="${i}"][data-d="1"]`)];
      if (v.length && document.querySelector('#fr' + i)?.textContent !== 'fertig') v[R(v.length)].click();
      if (document.querySelector('.pads') && R(3) === 0) taste(i);
      if (buzzLive && R(50) === 0) taste(i);
    }
    const te = document.querySelector('#te');
    if (te && R(5) === 0) { te.value = 'xyz'; te.onkeydown?.(new KeyboardEvent('keydown', { key: 'Enter' })); }
    const w = document.querySelector('.wahl18 button,.wand button:enabled,.kisten button:enabled');
    if (w && R(10) === 0) w.click();
  }, 60);
}

const VORBEREITEN = `await new Promise(r=>{const s=document.createElement('script');s.src='http://localhost:${DATEIEN}/alles.js';s.onload=r;document.head.append(s)});
  while(!window.TESTDA)await new Promise(r=>setTimeout(r,100));`;

async function durchspielen(oeffne) {
  let schlecht = 0;
  const editionen = arg('edition', 'alle') === 'alle' ? ['normal', 'games', 'heiss'] : [arg('edition')], nur = arg('spiele')?.split(',');
  for (const ed of editionen) for (const n of arg('handys', '0,2,4').split(',').map(Number)) {
    const s = await oeffne(), start = Date.now();
    const ids = await s.js(`(async()=>{${VORBEREITEN}
      store.set('fx','spar');sparen();if('${ed}'==='heiss')setzeModus('heiss');else setzeLook('${arg('look', ed === 'games' ? 'pixel' : 'studio')}');if('${ed}'==='games')BOT.opt={...BOT.opt,mix:'games',themaus:ohneGames()};Ton.init();speed=12;teams(${+arg('teams', 4)},'kurz');BOT.ohneItems=1;if(${n})bots(${n},{pro:${+arg('pro', 1)}});await wt(1500);(${pcBot})(${n});regie();
      return SPIELE.filter(s=>('${ed}'==='normal'?!s.nur:'${ed}'==='games'?['boss','loot'].includes(s.id)||${process.argv.includes('--alles')}&&!s.nur&&!s.mini:s.nur==='${ed}'||${process.argv.includes('--alles')}&&!s.nur&&!s.mini)&&s.id!=='eure'&&!/^ar_/.test(s.id)&&gehtJetzt(s.id)).map(s=>s.id)})()`);
    const liste = nur ? ids.filter(i => nur.includes(i)) : ids;
    for (const id of liste) {
      let r;
      // Virtuelle Handys verhaspeln sich selten. Erst zweimal hintereinander zählt als Fehler
      for (let v = 0; v < 2; v++) { r = await s.js(`(async()=>(await test(['${id}'],100000))['${id}'])()`); if (r.startsWith('ok')) break; if (!v) console.log(`  zweiter Versuch ${ed}, ${n} Handys, «${id}»: ${r.slice(0, 260)}`); }
      if (!r.startsWith('ok')) { schlecht++; console.error(`  FEHLER ${ed}, ${n} Handys, «${id}»: ${r.slice(0, 300)}`); }
    }
    if ((!nur || nur.includes('finale')) && ed === 'normal') {
      const e = await s.js(`(async()=>{teams(${+arg('teams', 4)},'kurz');G.teams.forEach((t,i)=>t.p=i*300);let f='';finale().catch(e=>f=String(e));const bis=Date.now()+100000;while(G.phase!=='ende'&&!f&&Date.now()<bis)await wt(300);return f||G.phase})()`);
      if (e !== 'ende') { schlecht++; console.error(`  FEHLER Finale, ${n} Handys: ${e}`); }
    }
    // Einführung: Am PC steht niemand, sie muss von allein bis zum Schluss kommen
    if ((!nur || nur.includes('einfuehrung')) && ed === 'normal') {
      const e = await s.js(`(async()=>{teams(${+arg('teams', 4)},'kurz');BOT.halt=1;const wege=[],knopf=t=>[...document.querySelectorAll('#ctl button')].find(b=>b.textContent.startsWith(t));let f='';const alt=G;einfuehrung().catch(e=>f=String(e.stack||e));await wt(400);knopf('Los gehts').click();
        const bis=Date.now()+170000;while(!knopf('Etwas nochmals')&&!f&&Date.now()<bis){const w=document.querySelector('#where').textContent;if(w!==wege.at(-1))wege.push(w);await wt(100)}
        const da=!!knopf('Etwas nochmals');if(da){knopf('Show starten').click();await wt(900)}BOT.halt=0;return JSON.stringify({f,da,wege,phase:G.phase,studio:!!document.querySelector('.hub'),punkte:G.teams.map(t=>t.p),uebung,wo:document.querySelector('#where').textContent})})()`);
      const r = JSON.parse(e);
      if (r.f || !r.da || !r.studio || r.uebung || r.punkte.some(Boolean) || r.wege.length < 8) { schlecht++; console.error(`  FEHLER Einführung, ${n} Handys: ${e}`); } else console.log(`        Einführung mit ${n} Handys: ${r.wege.length} Stationen`);
    }
    const log = [...s.fehler, ...await s.js('BOT.log')];
    if (log.length) { schlecht++; console.error(`  FEHLER in der Konsole (${ed}, ${n} Handys):\n    ${[...new Set(log)].slice(0, 5).join('\n    ')}`); }
    console.log(`${ed.padEnd(7)} ${n} Handys: ${liste.length} Spiele in ${Math.round((Date.now() - start) / 1000)} s`);
    await s.zu();
  }
  return schlecht;
}

/* Jede Regel für sich, in einem eigenen Tab */
async function regeln(oeffne) {
  const wahl = arg('regeln'), nur = wahl && !wahl.startsWith('--') ? wahl.split(',') : null;
  let schlecht = 0;
  const frisch = async () => { const s = await oeffne(); await s.js(`(async()=>{await new Promise(r=>{const s=document.createElement('script');s.src='http://localhost:${DATEIEN}/regeln.js';s.onload=r;document.head.append(s)})})()`); return s; };
  let s = await frisch();
  for (const n of nur || await s.js('Object.keys(REGELN)')) {
    const r = (await s.js(`regelTest(['${n}'])`))[n], gut = r === 'ok';
    if (!gut) schlecht++;
    console.log(`${gut ? 'gut   ' : 'FEHLER'} ${n}${gut ? '' : '\n         ' + r.join('\n         ')}`);
    // Eine hängende Regel läuft im Tab weiter und stört die nächsten
    if (!gut && r.some(x => x.startsWith('hängt'))) { await s.zu(); s = await frisch(); }
  }
  if (s.fehler.length) { schlecht++; console.error([...new Set(s.fehler)].slice(0, 5).join('\n')); }
  await s.zu();
  return schlecht;
}

/* Spielt alles einmal durch, tests/lesbar.js schaut dabei zu. Funde sind Hinweise, keine Fehler im Ablauf: Code 1 gibt es nur mit --streng */
async function lesbar(oeffne) {
  const [B, H] = arg('bild', '1920x1080').split('x').map(Number), T = +arg('teams', 4), ordner = arg('fotos'), alle = new Map(), look = arg('look', 'studio'), nur = arg('spiele')?.split(',');
  const nimm = b => { for (const f of b.funde) { const k = f.art + '|' + f.was, a = alle.get(k); if (!a) alle.set(k, { ...f, orte: new Set([f.wo]) }); else { a.orte.add(f.wo); a.n += f.n; if (f.art === 'klein' ? f.wert < a.wert : f.wert > a.wert) { a.wert = f.wert; a.text = f.text; } } } };
  const laden = "await new Promise(r=>{const s=document.createElement('script');s.src='http://localhost:" + DATEIEN + "/lesbar.js';s.onload=r;document.head.append(s)});";
  if (process.argv.includes('--handyseite')) {
    const s = await oeffne();
    await s.ruf('Emulation.setDeviceMetricsOverride', { width: 1700, height: 1000, deviceScaleFactor: 1, mobile: false });
    await s.ruf('Page.navigate', { url: `http://localhost:${DATEIEN}/tests/ansichten.html?k=1&look=${look}&b=${arg('breite', 390)}&h=${arg('hoehe', 780)}` });
    await warte(8000);
    nimm(JSON.parse(await s.js(`(async()=>{const o={szenen:[],funde:[]};for(const d of document.querySelectorAll('body>div')){const n=d.querySelector('b').textContent,w=d.querySelector('iframe').contentWindow;
      await new Promise(r=>{const s=w.document.createElement('script');s.src='/tests/lesbar.js';s.onload=r;w.document.head.append(s)});await w.LESBAR.bild(n);o.funde.push(...w.LESBAR.bericht().funde)}return JSON.stringify(o)})()`)));
    if (ordner) { fs.mkdirSync(ordner, { recursive: true }); const r = await s.ruf('Page.captureScreenshot', { format: 'jpeg', quality: 70, captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1700, height: await s.js('document.documentElement.scrollHeight'), scale: .5 } }); fs.writeFileSync(path.join(ordner, `handy-${look}.jpg`), Buffer.from(r.data, 'base64')); }
    await s.zu();
  } else for (const ed of arg('edition', look === 'club' ? 'heiss' : 'normal') === 'alle' ? ['normal', 'games', 'heiss'] : [arg('edition', look === 'club' ? 'heiss' : 'normal')]) {
    const n = +arg('handys', 0), s = await oeffne();
    await s.ruf('Emulation.setDeviceMetricsOverride', { width: B, height: H, deviceScaleFactor: 1, mobile: false });
    const ids = await s.js(`(async()=>{${VORBEREITEN}${laden}store.set('fx','spar');sparen();if('${ed}'==='heiss')setzeModus('heiss');else setzeLook('${ed === 'games' ? 'pixel' : look === 'club' ? 'studio' : look}');await wt(1800);
      if('${ed}'==='games')BOT.opt={...BOT.opt,mix:'games',themaus:ohneGames()};Ton.init();speed=5;window.FRISCH=()=>{teams(${T},'kurz');G.teams.forEach((t,i)=>{t.p=[1250,980,12400,-150,300,4350,700,0,2600,1900][i];t.jk={2:2,3:1,5:1}});${process.argv.includes('--lang') ? 'LESBAR.lang();' : ''}};
      return SPIELE.filter(s=>('${ed}'==='normal'?!s.nur:'${ed}'==='games'?s.nur==='games'||['boss','loot'].includes(s.id):s.nur==='${ed}')&&s.id!=='eure'&&!/^ar_/.test(s.id)&&gehtJetzt(s.id)).map(s=>s.id)})()`);
    let nr = 0; const gesehen = new Set();
    const foto = async name => { if (!ordner) return; fs.mkdirSync(ordner, { recursive: true }); const r = await s.ruf('Page.captureScreenshot', { format: 'jpeg', quality: 72 }); fs.writeFileSync(path.join(ordner, `${ed}-${name}.jpg`.replace(/[^\w.-]+/g, '_')), Buffer.from(r.data, 'base64')); };
    // Szenen neben den Spielen, jede für sich gestellt
    const ST = { start: 'start()', studio: "FRISCH();show().catch(()=>{})", jokerwahl: "FRISCH();speed=1;jokerWahl(sp('tempo'),'tempo').catch(()=>{})", vorspann: "FRISCH();G.teams.forEach(t=>t.jk={});spielen('pferde').catch(()=>{})", einrichtung: 'FRISCH();einrichten()',
      rangliste: "FRISCH();const v=G.teams.map(t=>t.p);G.teams.forEach((t,i)=>t.p+=i*200);buehne('<h2>So steht es nach «Tempoquiz»</h2><div style=\"width:min(100%,calc(var(--u)*76))\">'+rangliste(0,v)+'</div>','petrol');$('#hud').hidden=true;rangLauf(v).catch(()=>{})",
      ehrung: "FRISCH();G.teams.forEach((t,i)=>t.s={buzz:i+3,buzzT:9,auge:i,bust:9-i,nein:i%3,arcade:i%4,ok:i*2,luege:i%5});speed=8;ehrung().catch(()=>{})" };
    for (const [name, js] of Object.entries(ST)) if (!nur || nur.includes(name)) {
      await s.js(`(async()=>{abbruch();await wt(300);G.phase='show';document.querySelector('#ctl').innerHTML='';${js};await wt(${name === 'ehrung' ? 5000 : 2200});speed=5;await LESBAR.bild('${name}')})()`);
      await foto('0-' + name);
    }
    await s.js(`(async()=>{abbruch();lauf++;await wt(300);G.phase='show';BOT.ohneItems=1;if(${n})bots(${n});await wt(500);(${pcBot})(${n});regie()})()`);
    for (const id of ids.filter(i => !nur || nur.includes(i)).concat(ed === 'normal' && (!nur || nur.includes('finale')) ? ['finale'] : [])) {
      let fertig = false;
      const lauf = s.js(`(async()=>{FRISCH();G.teams.forEach(t=>t.jk={});LESBAR.an('${id}');let r;if('${id}'==='finale'){let f='';finale().catch(e=>f=String(e));const b=Date.now()+150000;while(G.phase!=='ende'&&!f&&Date.now()<b)await wt(300);r=f||(G.phase==='ende'?'ok':'TIMEOUT')}else r=(await test(['${id}'],150000))['${id}'];LESBAR.aus();return r})()`).finally(() => { fertig = true; });
      nr = 0; gesehen.clear();
      while (!fertig) {
        await warte(350);
        if (!ordner || nr > 11) continue;
        // Eine Szene sieht neu aus, wenn auf der Bühne etwas anderes steht
        const z = await s.js("(offen()?'fenster ':'')+[...document.querySelectorAll('#stage>*')].map(e=>e.className||e.id||e.tagName).join(' ').slice(0,120)+' | '+(document.querySelector('#ein>*')?.className||'')").catch(() => '');
        if (z && !gesehen.has(z)) { gesehen.add(z); await foto(`${id}-${String(nr++).padStart(2, '0')}`).catch(() => {}); }
      }
      const r = await lauf; if (!r.startsWith('ok')) console.log(`  ${id}: ${r.slice(0, 200)}`);
    }
    nimm(await s.js('LESBAR.bericht()'));
    if (s.fehler.length) console.log('  Fehler in der Konsole: ' + [...new Set(s.fehler)].slice(0, 5).join('\n    '));
    await s.zu();
  }
  const l = [...alle.values()], zahl = a => l.filter(f => f.art === a).length;
  for (const art of ['klein', 'gekürzt', 'draussen', 'deckt']) for (const f of l.filter(x => x.art === art).sort((a, b) => art === 'klein' ? a.wert / a.soll - b.wert / b.soll : b.wert - a.wert))
    console.log(`${art.padEnd(9)}${String(f.wert).padStart(5)}${art === 'klein' ? ' statt ' + f.soll : ' Punkte'}  ${f.was}  «${f.text}»  in ${[...f.orte].slice(0, 6).join(', ')}${f.orte.size > 6 ? ' …' : ''}`);
  console.log(`${B} × ${H}, ${T} Teams, ${look}: ${zahl('klein')} zu klein, ${zahl('gekürzt')} gekürzt, ${zahl('draussen')} draussen, ${zahl('deckt')} verdeckt.`);
  return process.argv.includes('--streng') ? l.length : 0;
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
  // Joker-Wahl und Vorspann wegklicken, bis die erste Frage steht
  const bisFrage = `for(let i=0;i<14&&!document.querySelector('.q,#up,[data-t][data-o]:not(.jk *)');i++){document.querySelector('#ctl .p:not(:disabled)')?.click();await wt(500)}await wt(700);`;
  for (const id of ['tempo', 'flagge', 'pferde']) {
    await zeile(sp(id), `abbruch();await wt(500);spielen('${id}').catch(()=>{});await wt(900);${bisFrage}
      if('${id}'==='pferde'){[0,1,2,3].forEach(i=>document.querySelector('[data-t="'+i+'"][data-o="0"]')?.click());await wt(300);document.querySelector('#ctl .p')?.click();await wt(4500)}`);
    if (id === 'tempo') await zeile('Auflösung', `[0,1,2,3].forEach(i=>document.querySelector('[data-t="'+i+'"][data-o="'+i+'"]')?.click());await wt(300);document.querySelector('#ctl .p')?.click()`);
  }
  // Leinwand über den ganzen Bildschirm: Hier zeigt sich zuerst, wenn der PC nicht nachkommt
  for (const [n, f] of [['Turmbau', 'turm'], ['Hindernisrennen', 'rennen'], ['Finale', 'krone']]) await zeile(n, `abbruch();await wt(700);${f}().catch(()=>{});await wt(5500)`);
  function sp(id) { return { tempo: 'Tempoquiz', flagge: 'Flaggen-Alarm', pferde: 'Pferderennen' }[id]; }
  return 0;
}

/* Hört am Tab mit, also hinter allem, was das Spiel macht. Kommt hier Ton an, liegt Stille am Browser, an Windows oder am Gerät */
async function ton(oeffne) {
  const s = await oeffne();
  const spuren = await s.js(`(async()=>{const st=await navigator.mediaDevices.getDisplayMedia({video:true,audio:true,preferCurrentTab:true}),ac=new AudioContext();await ac.resume();
    const a=ac.createAnalyser(),b=new Float32Array(a.fftSize=2048);ac.createMediaStreamSource(new MediaStream(st.getAudioTracks())).connect(a);window.PEG=0;setInterval(()=>{a.getFloatTimeDomainData(b);for(const x of b)PEG=Math.max(PEG,Math.abs(x))},30);return st.getAudioTracks().length})()`);
  // Erst klicken, wenn der Knopf ruhig steht: Beim Mithören blendet der Browser eine Leiste ein, und alles rutscht
  await s.js("window.KLICKS=[];for(const t of['pointerdown','click'])addEventListener(t,e=>KLICKS.push(t+' '+(e.target.id||e.target.className||e.target.tagName)),true)");
  const klick = async wahl => {
    const ort = () => s.js(`(()=>{const e=document.querySelector(${JSON.stringify(wahl)});if(!e)return null;const r=e.getBoundingClientRect();return{x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2)}})()`);
    let p = await ort();
    for (let i = 0; i < 20; i++) { await warte(300); const q = await ort(); if (p && q && p.x === q.x && p.y === q.y) break; p = q; }
    if (!p) throw new Error(`Knopf ${wahl} fehlt. Klicks bisher: ${await s.js('KLICKS.join(", ")')}`);
    await s.ruf('Input.dispatchMouseEvent', { type: 'mouseMoved', ...p });
    for (const type of ['mousePressed', 'mouseReleased']) await s.ruf('Input.dispatchMouseEvent', { type, ...p, button: 'left', clickCount: 1 });
    await warte(200);
    console.log(`Klick auf ${wahl} bei ${p.x}/${p.y}: ${await s.js('KLICKS.splice(0).join(", ")')}, Fenster ${await s.js('innerWidth+" × "+innerHeight')}`);
  };
  let schlecht = 0;
  const hoere = async (name, ms, soll = true) => {
    await s.js('PEG=0'); await warte(ms);
    const p = await s.js('PEG'), gut = soll ? p > .02 : p < .02;
    if (!gut) schlecht++;
    console.log(`${gut ? 'gut   ' : 'FEHLER'} ${name.padEnd(30)} ${Math.round(p * 100)} %   ${await s.js('JSON.stringify(Ton.bericht)')}`);
  };
  console.log(`${await s.js('navigator.userAgent')}\nTonspuren am Tab: ${spuren}`);
  await hoere('Vor dem ersten Klick: still', 1000, false);
  await klick('#neu'); await hoere('Neue Show, Fanfare', 2500);
  // Beim ersten Mal fragt die Show, ob jemand die Einführung braucht
  await klick('#los'); await klick('[data-a=los]'); await hoere('Studio, Musik', 4000);
  await klick('[data-w=rad]'); await hoere('Rad dreht', 5000);
  await s.js('abbruch();Ton.ruhe();selbsttest()'); await klick('[data-a=ton]'); await warte(6000);
  const urteil = await s.js("document.querySelector('#urteil').textContent.trim().slice(0,60)");
  console.log('Urteil des Tontests:', urteil);
  if (!urteil.startsWith('Das Spiel gibt Ton aus')) schlecht++;
  if (s.fehler.length) { schlecht++; console.error(s.fehler.join('\n')); }
  await s.zu();
  return schlecht;
}

(async () => {
  const pfad = browserPfad();
  if (!pfad) { console.error('Kein Chrome, Edge oder Chromium gefunden. Pfad angeben mit der Umgebungsvariable CHROME.'); process.exit(1); }
  if (typeof WebSocket === 'undefined') { console.error('Dieser Test braucht Node 22 oder neuer.'); process.exit(1); }
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), 'vr-test-')), kinder = [];
  const dateien = http.createServer((q, a) => { const u = q.url.split('?')[0], f = /^\/(show|tests)\/[\w./-]+$/.test(u) && !u.includes('..') ? path.join(wurzel, u) : path.join(__dirname, path.basename(u)); fs.readFile(f, (e, d) => { a.writeHead(e ? 404 : 200, { 'Content-Type': { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2' }[path.extname(f)] || 'text/javascript; charset=utf-8' }); a.end(d); }); });
  let code = 1;
  try {
    await new Promise((ja, nein) => { dateien.on('error', nein); dateien.listen(DATEIEN, '127.0.0.1', ja); });
    kinder.push(spawn(process.platform === 'win32' ? 'python' : 'python3', ['server.py', '--still'], { cwd: wurzel, env: { ...process.env, PORT: String(PORT) }, stdio: 'ignore' }));
    kinder.push(spawn(pfad, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profil}`, '--no-first-run', '--window-size=1360,900', '--disable-background-networking', '--disable-component-update', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', ...(nurTon ? ['--auto-accept-this-tab-capture', '--autoplay-policy=document-user-activation-required'] : ['--mute-audio', '--autoplay-policy=no-user-gesture-required']), ...(process.platform === 'linux' ? ['--no-sandbox'] : []), 'about:blank'], { stdio: 'ignore' }));
    for (let i = 0; ; i++) { try { await fetch(`http://127.0.0.1:${PORT}/info`); break; } catch (e) { const c = kinder[0].exitCode; if (c !== null || i > 240) throw new Error(c !== null ? `server.py hat sich beendet, Code ${c}` : 'server.py antwortet nach einer Minute nicht'); await warte(250); } }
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
    const schlecht = await (nurLesbar ? lesbar : nurTempo ? tempo : nurTon ? ton : nurRegeln ? regeln : durchspielen)(oeffne);
    if (!nurTempo && !nurLesbar) console.log(schlecht ? `${schlecht} Fehler.` : 'Alles gut.');
    code = schlecht ? 1 : 0;
  } catch (e) { console.error(e); }
  for (const k of kinder) k.kill();
  dateien.close();
  await warte(500);
  // Windows gibt die Dateien erst frei, wenn alle Teile des Browsers beendet sind. Darum mehrmals versuchen, sonst sammeln sich Profile an
  for (let i = 0; i < 20 && fs.existsSync(profil); i++) { try { fs.rmSync(profil, { recursive: true, force: true }); } catch (e) { await warte(400); } }
  process.exit(code);
})();
