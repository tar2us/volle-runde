// Passt alles zusammen? node tests/spiele.js
// Lädt die Show ohne Browser und prüft, ob Spiele, Regeln, Symbole, Items, Ereignisse und Einstellungen vollständig eingetragen sind.
// Wer ein Spiel hinzufügt und eine Stelle vergisst, erfährt es hier
const vm = require('vm'), fs = require('fs'), path = require('path');
const show = path.join(__dirname, '..', 'show'), lies = f => fs.readFileSync(path.join(show, f), 'utf8'), fehler = [];
const muss = (ok, text) => { if (!ok) fehler.push(text); };

/* Ein Platzhalter für alles, was der Browser mitbringt: Jede Eigenschaft und jeder Aufruf liefert wieder den Platzhalter */
const attrappe = () => {
  const p = new Proxy(function () {}, {
    get: (o, k) => k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? function* () {} : k === 'then' ? () => p : k === 'length' ? 0 : k === 'hidden' ? true : k === 'matches' ? false : p,
    set: () => true, has: () => true, apply: () => p, construct: () => p, deleteProperty: () => true
  });
  return p;
};
const seite = html => {
  const a = attrappe(), welt = { console, Math, JSON, Date, Promise, Set, Map, WeakMap, Object, Array, String, Number, RegExp, Error, Symbol, Proxy, Uint8Array, Float32Array, Int8Array, Int16Array, isNaN, parseInt, parseFloat, encodeURIComponent };
  for (const k of ['document', 'navigator', 'location', 'localStorage', 'sessionStorage', 'speechSynthesis', 'performance', 'Image', 'MutationObserver', 'ResizeObserver', 'PerformanceObserver', 'Path2D', 'WebSocket', 'fetch', 'matchMedia', 'getComputedStyle', 'AudioContext', 'CustomEvent', 'qrcode', 'NoSleep']) welt[k] = a;
  for (const k of ['addEventListener', 'removeEventListener', 'dispatchEvent', 'setTimeout', 'setInterval', 'clearTimeout', 'clearInterval', 'requestAnimationFrame', 'cancelAnimationFrame', 'scrollTo']) welt[k] = () => 0;
  welt.performance = { now: () => 0 };
  welt.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
  welt.window = welt.globalThis = welt;
  welt.innerWidth = 1280; welt.innerHeight = 720; welt.devicePixelRatio = 1;
  const skripte = [...lies(html).matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => !/qrcode|nosleep/.test(f));
  const holen = html === 'index.html'
    ? '({SPIELE,SPB,SYM,PICS,WAHL,WAHL18,MIXL,MIXE,HG,H18,mini,miniG,mini18,ITEMS,EREIG,EVW,HANDYI,BEDIEN,BEDART,BEDWER,PROBEN,MINIR,ARENAR,OPTS,OPT0,STILE,AMGERAET,ARENA,DAUER,PREISG,PREIS18,DATEN,DATENG,DATEN18,N,NAMEN,FARBEN,quellen:{zufall:String(zufall),einsetzen:String(einsetzen),preise:String(preisListe)}})'
    : '({ART,EINGABE,MF,MD,EMO})';
  return vm.runInNewContext(skripte.map(lies).join('\n;\n') + '\n;' + holen, welt, { filename: html });
};
const S = seite('index.html'), T = seite('handy.html');
const ids = new Set(S.SPIELE.map(s => s.id)), alleQuellen = fs.readdirSync(show).filter(f => f.endsWith('.js') && !/^(daten|qrcode|nosleep)/.test(f)).map(lies).join('\n');

/* Spiele */
const doppelt = S.SPIELE.map(s => s.id).filter((id, i, l) => l.indexOf(id) !== i);
muss(!doppelt.length, `Kennung doppelt in SPIELE: ${doppelt}`);
const listen = { WAHL: S.WAHL, WAHL18: S.WAHL18, MIXL: S.MIXL }, vorkommen = new Set(Object.values(listen).flatMap(l => Object.values(l).flat()));
for (const s of S.SPIELE) {
  const w = `Spiel «${s.id}»`;
  muss(typeof s.f === 'function', `${w}: f ist keine Funktion`);
  muss(s.n && s.r?.length && s.r.every(x => typeof x === 'string' && x.trim()), `${w}: Name oder Regeln fehlen (n, r)`);
  muss(S.SPB[s.id] !== undefined || S.SYM[S.PICS[s.id]] !== undefined, `${w}: Bild fehlt, in werkzeuge/zeichnen/spielbilder.js zeichnen und bogen.js laufen lassen`);
  muss(s.g, `${w}: Hintergrundfarbe g fehlt`);
  if (!s.mini && s.id !== 'eure') muss(S.DAUER[s.id]?.length >= 4, `${w}: geschätzte Dauer fehlt in DAUER (optionen.js)`);
  if (!s.mini) muss(s.bed || S.BEDIEN[s.id], `${w}: Bildhilfe für den Vorspann fehlt in BEDIEN (regeltexte.js)`);
  if (!s.mini && s.id !== 'eure') muss(vorkommen.has(s.id), `${w}: steht in keiner Auswahl (WAHL, WAHLG, WAHL18 oder MIXL) und käme nie dran`);
}
for (const [name, l] of Object.entries(listen)) for (const [k, v] of Object.entries(l)) for (const id of v) muss(ids.has(id), `${name}.${k}: Spiel «${id}» gibt es nicht`);
for (const [name, l] of Object.entries(listen)) {
  const nur = { WAHL: undefined, WAHL18: 'heiss' };
  if (!(name in nur)) continue;
  for (const id of Object.values(l).flat()) { const s = S.SPIELE.find(x => x.id === id); muss(!s?.nur || s.nur === nur[name], `${name}: «${id}» gehört nur in die Edition ${s?.nur}`); }
}
for (const [name, o] of [['HG', S.HG], ['H18', S.H18]]) for (const id of Object.keys(o)) muss(ids.has(id), `${name}: Spiel «${id}» gibt es nicht`);
for (const [name, o] of [['miniG', S.miniG], ['mini18', S.mini18]]) for (const id of Object.keys(o)) muss(S.mini[id], `${name}: Minispiel «${id}» gibt es nicht`);
const rg = lies('handy.js').match(/const RG=\{[\s\S]*?\n\};|const RG=\{[\s\S]*?\]\}/)?.[0] || '';
const rgIds = [...rg.matchAll(/(?:^|[{,]\s*)([a-z]\w*):\[/gm)].map(m => m[1]);
muss(rgIds.length > 5, 'Handyregeln RG in handy.js nicht gefunden, bitte diese Prüfung anpassen');
for (const id of rgIds) muss(ids.has(id), `RG in handy.js: Spiel «${id}» gibt es nicht`);

for (const [k, l] of Object.entries(S.BEDIEN)) { muss(ids.has(k), `BEDIEN: Spiel «${k}» gibt es nicht`); for (const x of l) muss(S.BEDART[x] || S.BEDWER[x], `BEDIEN «${k}»: «${x}» steht weder in BEDART noch in BEDWER`); }
for (const [y] of [...Object.values(S.BEDART), ...Object.values(S.BEDWER)]) muss(S.SYM[y] !== undefined, `Bildhilfe: Symbol «${y}» gibt es nicht`);
for (const k of Object.keys(S.PROBEN)) muss(ids.has(k), `PROBEN: Spiel «${k}» gibt es nicht`);
for (const k of Object.keys(S.MINIR)) muss(S.mini[k], `MINIR: Minispiel «${k}» gibt es nicht`);
for (const k of Object.keys(S.ARENAR)) muss(S.ARENA.some(a => a.n === k), `ARENAR: Arena-Spiel «${k}» gibt es nicht`);

/* Items und Ereignisse */
for (const [k, d] of Object.entries(S.ITEMS)) {
  muss(d.n && d.i && (d.t || d.h) && ['ich', 'du'].includes(d.art), `Item «${k}»: n, i, Text oder art fehlt`);
  muss(new RegExp(`[{,]${k}:\``).test(S.quellen.einsetzen), `Item «${k}»: Text fehlt in sagt (einsetzen in chaos.js)`);
}
for (const k of S.HANDYI) muss(S.ITEMS[k], `HANDYI: Item «${k}» gibt es nicht`);
for (const [k, d] of Object.entries(S.EREIG)) {
  muss(d.n && d.i && d.t, `Ereignis «${k}»: n, i oder t fehlt`);
  muss(typeof S.EVW[k] === 'function', `Ereignis «${k}»: Gewicht fehlt in EVW (chaos.js), das nächste Spiel würde nie beginnen`);
  muss(S.quellen.zufall.includes(`k==='${k}'`), `Ereignis «${k}»: Zweig fehlt in zufall() (chaos.js)`);
}

/* Einstellungen */
const opts = S.OPTS.flatMap(g => g.l);
for (const d of opts) {
  muss(d.k in S.OPT0, `Einstellung «${d.k}»: Vorgabe fehlt in OPT0`);
  if (d.v) muss(d.v.some(x => JSON.stringify(x[0]) === JSON.stringify(S.OPT0[d.k])), `Einstellung «${d.k}»: Die Vorgabe ${S.OPT0[d.k]} steht nicht zur Wahl`);
  if (d.wenn) muss(d.wenn in S.OPT0, `Einstellung «${d.k}»: wenn «${d.wenn}» gibt es nicht`);
}
for (const [k, st] of Object.entries(S.STILE)) for (const [o, w] of Object.entries(st.o)) {
  const d = opts.find(x => x.k === o);
  muss(d, `Stil «${k}»: Einstellung «${o}» gibt es nicht`);
  if (d?.v) muss(d.v.some(x => x[0] === w), `Stil «${k}»: ${o} = ${w} steht nicht zur Wahl`);
}
for (const k of S.AMGERAET) muss(opts.some(d => d.k === k), `AMGERAET: Einstellung «${k}» gibt es nicht`);
for (const k of Object.keys(S.MIXL)) muss(S.MIXE[k], `MIXL: «${k}» fehlt in MIXE`);

/* PC und Handy müssen dieselbe Sprache sprechen */
const arten = new Set([...alleQuellen.matchAll(/[{,(?:]\s*art:'([a-z0-9]+)'/g)].map(m => m[1]));
const kein = new Set([...Object.values(S.ITEMS).map(x => x.art), 'pantomime']);
for (const a of arten) if (!kein.has(a)) muss(T.ART[a], `Handy-Anzeige «${a}»: fehlt in ART (telefon.js)`);
for (const a of T.EINGABE) muss(T.ART[a], `EINGABE in telefon.js: «${a}» fehlt in ART`);

/* Fragen: Für den längsten Abend muss jeder Topf reichen */
for (const [ed, D] of [['Normal', S.DATEN], ['Gaming', S.DATENG], ['18+', S.DATEN18]]) for (const [k, l] of Object.entries(D)) if (Array.isArray(l)) muss(l.length >= 5, `Fragen ${ed}, ${k}: nur ${l.length} Einträge`);

if (fehler.length) { console.error(fehler.join('\n')); process.exit(1); }
console.log(`Alles gut. ${ids.size} Spiele, ${Object.keys(S.ITEMS).length} Items, ${Object.keys(S.EREIG).length} Ereignisse und ${opts.length} Einstellungen geprüft.`);
