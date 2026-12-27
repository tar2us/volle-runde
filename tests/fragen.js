// Prüft alle Fragen, Begriffe, Bilder und Melodien: node tests/fragen.js
// Mit --hinweise stehen auch die Hinweise da. Nur echte Fehler ergeben den Rückgabewert 1
const vm = require('vm'), fs = require('fs'), path = require('path');
const show = path.join(__dirname, '..', 'show'), lies = f => fs.readFileSync(path.join(show, f), 'utf8');
const fehler = [], hinweise = [];

/* Was jedes Spiel braucht. Ein neuer Topf bekommt hier eine Zeile:
   haupt  Feld, an dem man den Eintrag erkennt. Es darf im Topf nur einmal vorkommen
   min    so viele Einträge zieht ein Spiel höchstens (Länge Omega, sechs Teams). Mit weniger stürzt es ab
   felder Name und Art. Mit ? darf das Feld leer sein, [5] heisst genau fünf Texte */
const FORM = {
  blitz: { haupt: 'q', min: 15, felder: { cat: 'kurz', q: 'frage', a: 'antwort' } },
  finale: { haupt: 'q', min: 5, felder: { cat: 'kurz', q: 'frage', a: 'antwort', fact: 'zusatz' } },
  quiz: { haupt: 'q', min: 15, felder: { h: 'stufe', cat: 'kurz', q: 'frage', o: 'antwort[4]', c: 'platz' } },
  boss: { haupt: 'q', min: 15, felder: { h: 'stufe', cat: 'kurz', q: 'frage', o: 'antwort[4]', c: 'platz' } },
  wand: { haupt: 'cat', min: 5, felder: { cat: 'kurz', hint: 'kurz', qs: 'liste' } },
  bust: { haupt: 'q', min: 6, felder: { q: 'frage', a: 'zahl', unit: 'kurz?', bust: 'zahl', fact: 'zusatz', src: 'kurz' } },
  echt: { haupt: 's', min: 10, felder: { s: 'frage', t: 'jaNein', fact: 'zusatz', src: 'kurz?' } },
  bluff: { haupt: 'q', min: 5, felder: { q: 'frage', a: 'antwort', l: 'antwort[]', fact: 'zusatz' } },
  werbinich: { haupt: 'a', min: 6, felder: { kind: 'kurz', h: 'frage[5]', a: 'antwort', fact: 'zusatz' } },
  emoji: { haupt: 'e', min: 10, felder: { e: 'emoji', a: 'antwort', kind: 'kurz', tip: 'zusatz' } },
  pixel: { haupt: 'e', min: 1, felder: { e: 'emoji', a: 'antwort', tip: 'zusatz' } },
  raus: { haupt: 'items', min: 8, felder: { items: 'antwort[4]', odd: 'platz', why: 'zusatz' } },
  reihe: { haupt: 'q', min: 12, felder: { q: 'frage', von: 'kurz', bis: 'kurz', items: 'liste' } },
  top: { haupt: 't', min: 3, felder: { t: 'frage', r: 'jaNein', l: 'liste', fact: 'zusatz' } },
  verbot: { haupt: 'w', min: 12, felder: { w: 'antwort', no: 'antwort[5]' } },
  aktion: { haupt: 'w', min: 12, felder: { w: 'kurz', art: 'kurz' } },
  bombe: { haupt: 't', min: 10, felder: { t: 'frage' } },
  mal: { haupt: 'w', min: 2, felder: { w: 'antwort' } },
  post: { haupt: 't', min: 6, felder: { t: 'frage' } },
  wer: { haupt: 'q', min: 8, felder: { q: 'frage' } },
  nie: { haupt: 's', min: 8, felder: { s: 'frage', h: 'stufe' } },
  karten: { haupt: 't', min: 12, felder: { art: 'kurz', h: 'stufe', t: 'frage' } },
  spruch: { haupt: 'an', min: 4, felder: { an: 'kurz', wo: 'kurz', w: 'antwort[3]' } },
  umriss: { haupt: 'n', min: 8, felder: { n: 'antwort', cap: 'antwort', d: 'stufe', p: 'pfad' } },
  liebe: { haupt: 'n', min: 8, felder: { n: 'antwort', q: 'frage', a: 'antwort', hin: 'zusatz' } },
  herkunft: { haupt: 'n', min: 8, felder: { n: 'antwort', q: 'frage', a: 'antwort', fact: 'zusatz' } },
  flaggen: { haupt: 'n', min: 8, felder: { n: 'antwort', d: 'stufe', b: 'svg' } },
  logos: { haupt: 'n', min: 10, felder: { n: 'antwort', t: 'zusatz', d: 'stufe', c: 'farbe', p: 'pfad', b: 'farbe?', k: 'logoart?' } },
  fotos: { haupt: 'n', min: 10, felder: { f: 'datei', n: 'antwort', k: 'kurz', t: 'zusatz', d: 'stufe' } },
  lieder: { haupt: '0', min: 7, felder: { 0: 'kurz', 1: 'kurz', 2: 'zahl', 3: 'noten' } }
};
// Ab dieser Länge gibt es einen Hinweis. Rund 99,5 % der heutigen Texte sind kürzer
const LANG = { frage: 105, zusatz: 110, antwort: 40, kurz: 60 };
const text = x => typeof x === 'string' && x.trim() !== '', farbe = x => /^#([0-9a-f]{3}){1,2}$/i.test(x);
// Art: Prüfung und was man tun muss, wenn sie nicht stimmt
const ART = {
  frage: [text, 'Einen Text eintragen.'], zusatz: [text, 'Einen kurzen Satz eintragen.'],
  antwort: [text, 'Die Antwort oder den Begriff eintragen.'], kurz: [text, 'Einen kurzen Text eintragen.'],
  zahl: [x => Number.isFinite(x) && x > 0, 'Eine Zahl über 0 ohne Trennzeichen eintragen, zum Beispiel 1500 oder 2.5.'],
  stufe: [x => [1, 2, 3].includes(x), 'Die Schwierigkeit muss 1 (leicht), 2 oder 3 (schwer) sein.'],
  platz: [x => [0, 1, 2, 3].includes(x), 'Platz der gesuchten Antwort eintragen. In «daten2.js» zählt man von 1 bis 4, sonst von 0 bis 3.'],
  jaNein: [x => typeof x === 'boolean', 'true oder false ohne Anführungszeichen eintragen.'],
  liste: [x => Array.isArray(x) && x.length > 0, 'Die Liste ausfüllen, wie beim Eintrag darüber.'],
  emoji: [x => text(x) && /[\p{Extended_Pictographic}\p{Regional_Indicator}\u20e3]/u.test(x), 'Mindestens ein Emoji eintragen.'],
  farbe: [farbe, 'Eine Farbe wie #ffc72c eintragen.'],
  logoart: [x => ['auto', 'tech'].includes(x), 'Bei Automarken "auto", bei Technik, Apps und Games "tech" eintragen. Sonst das Feld weglassen.'],
  datei: [x => text(x) && /^[a-z0-9-]+$/.test(x), 'Dateinamen ohne .webp eintragen, nur Kleinbuchstaben, Ziffern und Bindestrich.'],
  pfad: [x => text(x) && /^m[\d\s.,+\-a-z]+$/i.test(x), 'Der Umriss muss ein SVG-Pfad sein und mit M beginnen.'],
  svg: [x => text(x) && !/undefined|NaN/.test(x) && (x.match(/<\w[^>]*[^/]>/g) || []).length === (x.match(/<\//g) || []).length,
    'Die Bausteine der Flagge prüfen: Es fehlt eine Farbe, eine Zahl oder das Ende eines Elements.'],
  noten: [text, 'Noten eintragen, zum Beispiel C4 E4:.5 -:1 Bb4.']
};

/* Laden wie die Show: alle Skripte aus index.html, in derselben Reihenfolge */
// Attrappe für den Browser: nimmt alles an und tut nichts
const nix = new Proxy(function () {}, {
  get: (_, k) => k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? function* () {} : nix,
  apply: () => nix, construct: () => nix, set: () => true
});
const leer = () => 0, speicher = { getItem: () => null, setItem: leer };
const welt = { console: nix, localStorage: speicher, location: { search: '', hash: '' }, performance, URLSearchParams };
for (const n of ['document', 'navigator', 'matchMedia', 'fetch', 'Path2D', 'Image', 'WebSocket', 'CustomEvent',
  'ResizeObserver', 'MutationObserver']) welt[n] = nix;
for (const n of ['addEventListener', 'removeEventListener', 'dispatchEvent', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval',
  'requestAnimationFrame', 'cancelAnimationFrame']) welt[n] = leer;
welt.window = welt;
vm.createContext(welt);
const EDITION = { DATEN: 'Normal', DATENG: 'Gaming', DATEN18: '18+' }, DATENDATEI = /^(daten|flaggen|lieder|logos|fotos|fragen\/(?!auswahl|themen))/;
const im = js => vm.runInContext(js, welt), holt = n => im(`typeof ${n}==='undefined'?{}:${n}`);
const quelle = {}, ort = new Map(), stand = {}, anfang = {};
let datei = '';
const kurz = x => { x = String(x).replace(/\s+/g, ' '); return x.length > 90 ? x.slice(0, 88) + ' …' : x; };
const zeileVon = (f, i) => `${f}, Zeile ${quelle[f].slice(0, i).split('\n').length}`;

// Zeilen mit | werden einzeln gelesen. So fällt eine falsche Zeile auf, statt die ganze Show anzuhalten
welt.zeilen = (s, f) => {
  const soll = f.length, offen = /\.\.\./.test(String(f).split('=>')[0]), aus = [];
  const schalter = /(\w+)==='.'/.exec(f)?.[1], spalte = String(f).split('=>')[0].replace(/[()\s]/g, '').split(',').indexOf(schalter), arten = {};
  for (const z of s.trim().split('\n').filter(z => z.trim() && !z.startsWith('//'))) {
    const teile = z.split('|'), wo = () => `${zeileVon(datei, quelle[datei].indexOf(z))}: «${kurz(z)}»`;
    if (offen ? teile.length < soll : teile.length !== soll) {
      fehler.push(`${wo()}\n   Die Zeile hat ${teile.length} Teile statt ${soll}. Teile mit | trennen, wie in der Zeile darüber.`);
      continue;
    }
    if (schalter) (arten[teile[spalte].trim()] ??= []).push(wo);
    try { aus.push(...welt.zeilenEcht(z, f)); } catch (e) {
      fehler.push(`${wo()}\n   Die Zeile ist nicht lesbar (${e.message}). Mit der Zeile darüber vergleichen.`);
    }
  }
  // Schalter wie + und - oder r und s: Ein drittes Zeichen ist ein Tippfehler
  const haeufig = Object.entries(arten).sort((a, b) => b[1].length - a[1].length);
  for (const [k, l] of haeufig.slice(2)) for (const wo of l)
    fehler.push(`${wo()}\n   «${k}» ist hier nicht erlaubt. Möglich sind «${haeufig[0][0]}» und «${haeufig[1][0]}».`);
  return aus;
};
const hauptText = (topf, e) => { const x = e?.[FORM[topf]?.haupt]; return String(Array.isArray(x) ? x.join(', ') : x ?? JSON.stringify(e)); };
// Merkt sich zu jedem neuen Eintrag Datei und Zeile
function merkeOrte() {
  for (const ed in EDITION) for (const [topf, liste] of Object.entries(holt(ed))) for (const e of Array.isArray(liste) ? liste : []) {
    if (!e || typeof e !== 'object' || ort.has(e)) continue;
    const roh = topf === 'raus' ? String(e.items?.[0]) : hauptText(topf, e).replace(/^Wer von euch /, '');
    const such = new RegExp(`(?<=^|['"\`|;\\s])${roh.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=$|['"\`|;\\s])`, 'g');
    ort.set(e, datei);
    const alle = Object.keys(quelle), daten = alle.filter(f => DATENDATEI.test(f));
    for (const f of new Set([...DATENDATEI.test(datei) ? [datei] : daten, ...alle])) {
      const k = `${f} ${ed} ${topf}`, start = anfang[f + topf] ??= quelle[f].search(new RegExp(`\\b${topf}G?"?\\s*(:|=|\\.push)|fragen\\('${topf}'`, 'i'));
      if (start < 0) continue;
      such.lastIndex = stand[k] ?? start;
      const m = such.exec(quelle[f]) || such.exec(quelle[f]); // Beim zweiten Mal von ganz vorne
      if (m) { ort.set(e, zeileVon(f, m.index)); stand[k] = m.index + 1; break; }
    }
  }
}
for (const [, f] of lies('index.html').matchAll(/<script src="([^"]+)"/g)) {
  if (/qrcode|nosleep/.test(f)) continue;
  datei = f;
  quelle[f] = lies(f);
  try {
    vm.runInContext(quelle[f].replace('const zeilen=', 'zeilenEcht='), welt, { filename: f });
  } catch (e) {
    const wo = /^(\S+\.js:\d+)/m.exec(e.stack)?.[1] || f;
    if (!DATENDATEI.test(f)) {
      hinweise.push(`${wo}: Skript lief nur zum Teil (${e.message}). Vielleicht fehlt der Attrappe in tests/fragen.js etwas.`);
      continue;
    }
    console.error([...fehler, `${wo}: ${e.message}`].join('\n'));
    console.error(`   Die Datei lässt sich nicht laden. Meist fehlt dort oder eine Zeile darüber ein Komma, ein Anführungszeichen oder eine Klammer.`);
    process.exit(1);
  }
  merkeOrte();
}
// Dieselben Vergleiche wie im Spiel: nrm und guete aus neu.js, Notenlesen aus ton.js, Fotoarten aus stoerung.js
const { nrm, guete, F, KATN } = im('({nrm,guete,F:Ton.F,KATN})');
const schlicht = s => String(s).toLowerCase().replace(/[\s.!?«»"'’]+/g, ' ').trim() || String(s).trim(), gleich = (a, b) => schlicht(a) === schlicht(b);
const doppelt = l => l.find((x, i) => l.slice(0, i).some(y => gleich(x, y)));
function note(n) {
  const [ton, dauer = '1', ...rest] = n.split(':');
  try { return !rest.length && +dauer > 0 && (ton === '-' || F(ton) > 0); } catch { return false; }
}

// Diese Texte müssen innerhalb eines Eintrags alle verschieden sein, auch die gesuchte Antwort
const EINMAL = {
  quiz: f => f.o, boss: f => f.o, bluff: f => [f.a, ...f.l], raus: f => f.items, werbinich: f => f.h,
  verbot: f => [f.w, ...f.no], spruch: f => f.w, reihe: f => f.items.map(x => x.t)
};
// Felder, in denen nur bestimmte Wörter stehen dürfen
const ARTEN = { aktion: ['art', ['Pantomime', 'Zeichnen', 'Geräusch']], karten: ['art', ['Wahrheit', 'Wagnis']], fotos: ['k', Object.keys(KATN)] };
/* Was über die einzelnen Felder hinausgeht. m(Problem, Abhilfe) meldet einen Fehler */
const EXTRA = {
  bust(f, m) { if (f.bust <= 1) m(`Der Bust-Faktor ist ${f.bust}.`, 'Er muss über 1 liegen, üblich sind 1.5 bis 3.'); },
  bluff(f, m) {
    const gut = [f.a];
    for (const l of f.l) if (!gut.some(o => guete(l, [o]))) gut.push(l);
    if (gut.length < 4) m('Es bleiben weniger als drei brauchbare falsche Antworten.', 'Mehr falsche Antworten eintragen, die sich klar unterscheiden.');
  },
  // Gezeichnet wird immer nur ein einziges Wort. «U-Boot» und «T-Shirt» gelten als eines
  mal(f, m) { if (!/^(\p{Lu}-)?[\p{L}]+$/u.test(f.w)) m('Zum Zeichnen gibt es nur Begriffe aus einem einzigen Wort.', 'Kürzen oder ersetzen, zum Beispiel «Regenschirm» statt «Schirm im Regen».'); },
  aktion(f, m) { if (f.art === 'Zeichnen') EXTRA.mal(f, m); },
  reihe(f, m) {
    if (f.items.length !== 5) m(`Es sind ${f.items.length} Karten statt 5.`, 'Genau fünf Karten in der richtigen Reihenfolge eintragen.');
    if (!f.items.every(x => text(x?.t) && text(x?.v) && x.t !== x.v.slice(0, -1))) {
      m('Bei einer Karte fehlt Text oder Wert.', 'Jede Karte braucht beides, in daten2.js als «Pong=1972».');
    }
  },
  wand(f, m) {
    if (f.qs.length !== 5) m(`Es sind ${f.qs.length} Fragen statt 5.`, 'Jede Kategorie braucht genau fünf Fragen, von leicht nach schwer.');
    f.qs.forEach((q, i) => {
      if (!text(q?.q) || !text(q?.a)) m(`Bei Frage ${i + 1} fehlt Frage oder Antwort.`, 'Beides eintragen, in Listen mit | getrennt.');
      if (q?.p !== (i + 1) * 100) m(`Frage ${i + 1} hat den Wert ${q?.p}.`, 'Die Werte müssen 100, 200, 300, 400 und 500 sein.');
    });
  },
  top(f, m) {
    if (f.l.length < 3) m('Die Liste ist zu kurz.', 'Mindestens drei Antworten eintragen.');
    if (!f.l.every(al => Array.isArray(al) && al.length && al.every(text)))
      return m('Eine Antwort ist leer.', 'Leere Stellen und überzählige ; oder / entfernen.');
    f.l.forEach((al, i) => al.forEach((x, j) => {
      if (guete(x, [x]) < 3) m(`«${x}» lässt sich nicht eintippen.`, 'Eine Schreibweise mit Buchstaben oder Ziffern eintragen.');
      if (al.slice(0, j).some(y => gleich(x, y)) || f.l.slice(0, i).some(b => guete(x, b) === 3))
        m(`«${x}» steht doppelt auf der Liste.`, 'Jede Schreibweise darf nur einmal und nur bei einer Antwort stehen.');
    }));
  },
  lieder(f, m) {
    const l = f[3].trim().split(/\s+/), x = l.find(n => !note(n));
    if (x) m(`Die Note «${x}» ist falsch geschrieben.`, 'Richtig ist Ton, Oktave und Dauer, zum Beispiel C4, F#4:.5, Bb3:2 oder -:1 für eine Pause.');
    if (l.length < 4) m('Die Melodie ist zu kurz.', 'Mindestens vier Noten eintragen.');
  }
};
EXTRA.liebe = EXTRA.herkunft = (f, m) => {
  if (!holt('DATEN').umriss?.some(u => u.n === f.n))
    m(`Für «${f.n}» gibt es keinen Umriss, die Frage käme nie dran.`, 'Das Land genau so schreiben wie bei «umriss» in daten.js.');
};
// Töpfe, aus denen ein Spiel gezielt eine Art oder Stufe zieht: Gruppe, mögliche Gruppen, nötige Anzahl
const stufen = [1, 2, 3], nachStufe = [f => 'Schwierigkeit ' + f.h, stufen.map(h => 'Schwierigkeit ' + h), 5];
const GRUPPEN = {
  quiz: nachStufe, boss: nachStufe,
  aktion: [f => f.art, ARTEN.aktion[1], 2],
  karten: [f => `${f.art} ${f.h}`, stufen.flatMap(h => ['Wahrheit ' + h, 'Wagnis ' + h]), 2],
  fotos: [f => f.k + (f.d < 3 ? '' : ', schwer'), ARTEN.fotos[1], 4]
};

/* Prüfen */
const tabelle = [], fragen = [];
const texte = x => typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(texte) : [];
function pruefeEintrag(ed, topf, e) {
  const kopf = `${ort.get(e) || topf}, Topf «${topf}» (${EDITION[ed]}): «${kurz(hauptText(topf, e))}»`, vor = fehler.length;
  const m = (was, tun) => fehler.push(`${kopf}\n   ${was} ${tun}`), hin = was => hinweise.push(`${kopf}: ${was}`);
  if (!e || typeof e !== 'object') return m('Das ist kein Eintrag.', 'Aufbau vom Eintrag darüber übernehmen.');
  for (const [feld, a] of Object.entries(FORM[topf].felder)) {
    const [, art, liste, zahl, frei] = /^(\w+?)(\[(\d*)\])?(\?)?$/.exec(a), x = e[feld], [ok, tun] = ART[art];
    const name = topf === 'lieder' ? ['Titel', 'Herkunft', 'Tempo', 'Noten'][feld] : feld;
    if (x === undefined || x === null || x === '') { if (!frei) m(`Das Feld «${name}» fehlt oder ist leer.`, tun); continue; }
    if (liste && (!Array.isArray(x) || (zahl && x.length !== +zahl))) {
      m(`Im Feld «${name}» stehen ${Array.isArray(x) ? x.length : 'keine'} statt ${zahl || 'mehrerer'} Texte.`, 'Anzahl anpassen.');
      continue;
    }
    for (const y of liste ? x : [x]) {
      if (!ok(y)) m(`Das Feld «${name}» stimmt nicht: «${kurz(y ?? 'leer')}».`, tun);
      else if ([...String(y)].length > LANG[art]) hin(`«${name}» ist mit ${[...y].length} Zeichen sehr lang, üblich sind höchstens ${LANG[art]}. Kürzen.`);
    }
  }
  if (fehler.length === vor) {
    const [feld, erlaubt] = ARTEN[topf] || [];
    if (feld && !erlaubt.includes(e[feld])) m(`«${e[feld]}» gibt es im Feld «${feld}» nicht.`, `Möglich sind ${erlaubt.join(', ')}.`);
    EXTRA[topf]?.(e, m);
  }
  const zwei = fehler.length === vor && EINMAL[topf] && doppelt(EINMAL[topf](e));
  if (zwei) m(`«${zwei}» steht doppelt da.`, 'Jeder Text darf im Eintrag nur einmal stehen, auch die gesuchte Antwort. Einen davon ersetzen.');
  for (const x of texte(e)) {
    if (/[ßẞ]/.test(x)) m(`Eszett in «${kurz(x)}».`, 'In der Schweiz schreibt man ss.');
    if (/https?:|www\.|\b(src|href)=|url\(/i.test(x)) m(`Verweis ins Internet in «${kurz(x)}».`, 'Entfernen, die Show läuft offline.');
    if (/<\w|^#[0-9a-f]+$|^M[\d.]/i.test(x)) continue; // Zeichnungen und Farben
    if (/\d['´`.\s]\d{3}(?!\d)|\d{5}/.test(x)) hin(`Grosse Zahl in «${kurz(x)}». Tausender mit ’ trennen, zum Beispiel 1’000.`);
    if (/["„“”]|(?<!\d)'|'(?!\d)/.test(x)) hin(`Gerade oder deutsche Anführungszeichen in «${kurz(x)}». Besser «…» und ’.`);
  }
}
const FUELL = /^(welche[rsnm]?|heisst|heissen|viele|einen?|einer|dieser?|wurde|nennt|steht|nach|sich)$/i;
const FRAGETOEPFE = ['blitz', 'finale', 'quiz', 'boss', 'bust', 'echt', 'bluff', 'wand'];
for (const ed in EDITION) for (const [topf, liste] of Object.entries(holt(ed))) {
  const form = FORM[topf], name = `Topf «${topf}» (${EDITION[ed]})`;
  if (!form) {
    fehler.push(`${name}: Diesen Topf kennt die Prüfung nicht.\n   In tests/fragen.js bei FORM eine Zeile mit seinen Feldern ergänzen.`);
    continue;
  }
  if (!Array.isArray(liste)) { fehler.push(`${name}: Das ist keine Liste.\n   Die Einträge zwischen [ und ] setzen.`); continue; }
  tabelle.push([topf, EDITION[ed], liste.length, topf === 'wand' ? `${liste.reduce((s, w) => s + (w?.qs?.length || 0), 0)} Fragen` : '']);
  liste.forEach(e => pruefeEintrag(ed, topf, e));
  const gut = liste.filter(e => e && typeof e === 'object'), da = new Map();
  // Alle Fragen der Wand einzeln: Text, Kategorie, Frage
  const wand = topf === 'wand' ? gut.flatMap(w => [].concat(w.qs ?? []).filter(q => text(q?.q)).map(q => [q.q, w, q])) : [];
  // Bei Bühne frei darf derselbe Begriff einmal pro Art vorkommen, bei «Einer fliegt raus» zählt die Reihenfolge nicht
  const kenn = e => topf === 'raus' ? [].concat(e.items ?? []).sort().join() : hauptText(topf, e) + (topf === 'aktion' ? ` (${e.art})` : '');
  for (const [t, e] of [...gut.map(e => [kenn(e), e]), ...wand]) {
    const k = schlicht(t);
    const wo = `${ort.get(e)}, ${name}: «${kurz(t)}»`;
    if (da.has(k)) fehler.push(`${wo}\n   Steht schon in ${ort.get(da.get(k))}. Einen der beiden Einträge löschen oder ändern.`);
    else da.set(k, e);
  }
  const wenig = `${name}: nur ${gut.length} Einträge`;
  if (gut.length < form.min) fehler.push(`${wenig}.\n   Ein langes Spiel braucht ${form.min}, sonst bricht es ab. Weitere ergänzen.`);
  else if (gut.length < form.min * 3) hinweise.push(`${wenig}, drei lange Spiele ohne Wiederholung brauchen ${form.min * 3}.`);
  const [gruppe, moeglich, noetig] = GRUPPEN[topf] || [null, []];
  for (const g of moeglich) {
    const n = gut.filter(e => gruppe(e) === g).length;
    if (n < noetig) fehler.push(`${name}: nur ${n} Einträge bei «${g}».\n   Es braucht mindestens ${noetig}, sonst bricht ein Spiel ab. Weitere ergänzen.`);
  }
  if (FRAGETOEPFE.includes(topf)) for (const [t, e, q] of topf === 'wand' ? wand : gut.map(e => [hauptText(topf, e), e, e])) {
    const loesung = Array.isArray(q.o) ? q.o[q.c] : typeof q.a === 'number' ? String(q.a) : q.a;
    const w = t.split(/[^\p{L}\d]+/u).filter(x => /^([A-Z\d]+|[A-Z][a-z])$/.test(x) || (x.length > 3 && !FUELL.test(x)));
    fragen.push({ t, e, a: nrm(loesung || ''), w: new Set(w.map(nrm)), wo: `${ort.get(e)}, ${name}: «${kurz(t)}»`, k: ed + topf + schlicht(t) });
  }
}
for (const [ed, topf] of [...Object.keys(FORM).filter(t => !['boss', 'nie', 'karten', 'spruch', 'liebe', 'herkunft'].includes(t)).map(t => ['DATEN', t]),
  ['DATENG', 'boss'], ['DATENG', 'herkunft'], ...['nie', 'karten', 'spruch', 'liebe'].map(t => ['DATEN18', t])])
  if (!holt(ed)[topf]) fehler.push(`Topf «${topf}» (${EDITION[ed]}) fehlt ganz.\n   Prüfen, ob der Name stimmt und die Datei in show/index.html steht.`);

// Fast gleiche Fragen, auch über Töpfe und Editionen hinweg: viele gemeinsame Wörter, bei gleicher Lösung genügt die Hälfte
// Ein Verzeichnis der Wörter liefert nur Paare, die überhaupt etwas gemeinsam haben. Die Pakete vergleicht werkzeuge/fragen.js genauer
const woerter = new Map();
fragen.forEach((x, i) => {
  const gemeinsam = new Map();
  for (const w of x.w) { const l = woerter.get(w); if (l) for (const j of l) gemeinsam.set(j, (gemeinsam.get(j) || 0) + 1); else woerter.set(w, []); woerter.get(w).push(i); }
  for (const [j, n] of gemeinsam) {
    const y = fragen[j], teil = n / (x.w.size + y.w.size - n || 1);
    if (n > 1 && x.k !== y.k && teil >= (x.a && x.a === y.a ? .4 : .75)) hinweise.push(`Fast gleich: ${y.wo}\n   und ${x.wo}`);
  }
});

/* Ausgabe */
if (fehler.length) console.error(`${fehler.length} Fehler:\n\n${fehler.join('\n')}\n`);
const breit = Math.max(...tabelle.map(z => z[0].length));
console.log(`${'Topf'.padEnd(breit)}  Edition  Einträge`);
for (const [t, ed, n, z] of tabelle) console.log(`${t.padEnd(breit)}  ${ed.padEnd(7)}  ${String(n).padStart(8)}  ${z}`.trimEnd());
if (process.argv.includes('--hinweise')) console.log(`\n${hinweise.length} Hinweise:\n${hinweise.join('\n')}`);
else if (hinweise.length) console.log(`\n${hinweise.length} Hinweise, anzeigen mit: node tests/fragen.js --hinweise`);
console.log(fehler.length ? `\n${fehler.length} Fehler gefunden, sie stehen ganz oben.` : '\nKeine Fehler in den Fragen.');
process.exitCode = fehler.length ? 1 : 0;
