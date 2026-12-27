// Prüft die nachgespielten Melodien und das Lesen von Dateinamen: node tests/lieder.js
// Mit --liste steht zu jeder Melodie, wie lang sie ist, wie hoch und tief sie geht und ob die Takte aufgehen
const vm = require('vm'), fs = require('fs'), path = require('path');
const lies = f => fs.readFileSync(path.join(__dirname, '../show', f), 'utf8'), fehler = [], hinweise = [];
const zeile = (f, anfang) => lies(f).split('\n').find(z => z.startsWith(anfang));
const block = (f, von, bis) => { const s = lies(f), a = s.indexOf(von); if (a < 0) throw new Error(`«${von}» fehlt in ${f}`); return s.slice(a, s.indexOf(bis, a) + bis.length); };
// Nur die Listen laden, nicht die ganze Show
const W = vm.runInNewContext([block('spiele.js', 'const LIEDER=[', '\n];'), lies('lieder2.js'), 'const DATENG={},DATEN18={};', zeile('gaming.js', 'DATENG.lieder='), zeile('neu.js', 'DATENG.lieder.push'),
  block('heiss.js', 'DATEN18.lieder=', '\n];'), 'const store={get:(k,d)=>d,set(){}},addEventListener=()=>0;', lies('eigene.js'),
  '({LIEDER,LIEDERG,KLANG,WEIHLIED,eigenName,G:DATENG.lieder,H:DATEN18.lieder})'].join('\n;\n'), { console });
const FARBEN = [...block('ton.js', 'const FARBE={', '\n  floete').matchAll(/^ {2}(\w+):/gm)].map(m => m[1]).concat('floete');

const HALB = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, KLASSIK = /beethoven|mozart|\bbach\b|grieg|rossini|mendelssohn|offenbach|tschaikowski|vivaldi|wagner|bizet|brahms|strauss|pachelbel|verdi|chopin/i;
const alle = [...new Set([...W.LIEDER, ...W.G, ...W.H])], titel = new Map(), melodie = new Map(), zeilen = [];
for (const l of alle) {
  const [ti, ko, bpm, noten] = l, f = t => fehler.push(`«${ti || '?'}»: ${t}`), h = t => hinweise.push(`«${ti}»: ${t}`);
  if (l.length !== 4 || ![ti, ko, noten].every(x => typeof x === 'string' && x.trim())) { f('Titel, Urheber, Tempo und Noten müssen dastehen'); continue; }
  if (!(bpm >= 60 && bpm <= 240)) f(`Tempo ${bpm} liegt nicht zwischen 60 und 240`);
  if (KLASSIK.test(ko)) f('Klassik ist im Ohrwurm nicht mehr dabei');
  const n = noten.trim().split(/\s+/).map(x => /^(?:([A-G])([#b]?)([2-6])|-)(?::(\d*\.?\d+))?$/.exec(x) || x), falsch = n.find(x => typeof x === 'string');
  if (falsch) { f(`Note «${falsch}» ist falsch geschrieben`); continue; }
  const hoch = n.filter(x => x[1]).map(x => 12 * (+x[3] + 1) + HALB[x[1]] + (x[2] === '#' ? 1 : x[2] === 'b' ? -1 : 0)), dauern = n.map(x => +(x[4] ?? 1));
  const schlaege = dauern.reduce((a, b) => a + b, 0), sek = schlaege * 60 / bpm, tief = Math.min(...hoch), oben = Math.max(...hoch);
  if (dauern.some(d => d <= 0 || d > 8)) f('Eine Note dauert null oder über acht Schläge');
  if (tief < 48 || oben > 90) f('Zu tief oder zu hoch für Fernsehlautsprecher (C3 bis F#6)');
  if (oben - tief > 26) f(`Umfang von ${oben - tief} Halbtönen`);
  if (sek < 2.5 || sek > 22) f(`dauert ${sek.toFixed(1)} Sekunden, gut sind 2.5 bis 22`);
  if (hoch.length < 8) f(`nur ${hoch.length} Töne`);
  if (!n[0][1] || !n.at(-1)[1]) f('beginnt oder endet mit einer Pause');
  const start = n.slice(0, Math.max(4, Math.round(n.length * .25))), pause = Math.max(0, ...n.map((x, i) => x[1] ? 0 : dauern[i])) * 60 / bpm;
  if (start.filter(x => x[1]).length < 3) f('Die erste Stufe hat weniger als drei Töne');
  if (pause > 2) h(`Pause von ${pause.toFixed(1)} Sekunden`);
  // Triolen stehen als .33. Ob die Takte aufgehen, ist nur ein Hinweis: Auftakt und Schluss sind frei
  const rund = Math.abs(schlaege - Math.round(schlaege * 4) / 4) > .06;
  if (rund) h(`Summe von ${schlaege.toFixed(2)} Schlägen geht nicht in Viertelschlägen auf`);
  const k = ti.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (titel.has(k)) f('Titel steht doppelt da'); titel.set(k, ti);
  // Dieselbe Tonfolge in einer anderen Tonart wäre auch dasselbe Stück
  const folge = hoch.slice(1, 14).map((x, i) => x - hoch[i]).join() + '|' + dauern.slice(0, 14).join();
  if (melodie.has(folge)) f(`dieselbe Melodie wie «${melodie.get(folge)}»`); melodie.set(folge, ti);
  zeilen.push(`${ti.slice(0, 34).padEnd(35)}${String(hoch.length).padStart(3)} Töne ${sek.toFixed(1).padStart(5)} s  Umfang ${String(oben - tief).padStart(2)}  ${schlaege.toFixed(2).padStart(6)} Schläge  ${W.KLANG[ti] || 'klavier'}`);
}
for (const [ti, k] of Object.entries(W.KLANG)) { if (!alle.some(l => l[0] === ti)) fehler.push(`KLANG: «${ti}» gibt es nicht`); if (!FARBEN.includes(k)) fehler.push(`KLANG: Klangfarbe «${k}» fehlt in FARBE (ton.js)`); }
if (alle.filter(l => W.WEIHLIED.test(l[0])).length !== 3) fehler.push('WEIHLIED in eigene.js passt nicht mehr zu den Titeln');
// Sieben Runden im längsten Abend, und Weihnachtslieder fehlen meistens
for (const [n, l] of [['normal', W.LIEDER], ['Gaming', W.G], ['18+', W.H]]) if (l.length < 21) fehler.push(`${n}: nur ${l.length} Melodien, das reicht nicht für drei lange Abende`);

/* Dateinamen */
for (const [datei, ti, ko] of [
  ['Queen - Bohemian Rhapsody.mp3', 'Bohemian Rhapsody', 'Queen'], ['Queen – Bohemian Rhapsody.MP3', 'Bohemian Rhapsody', 'Queen'], ['Queen- Bohemian Rhapsody.m4a', 'Bohemian Rhapsody', 'Queen'],
  ['Queen-Bohemian Rhapsody.mp3', 'Bohemian Rhapsody', 'Queen'], ['Queen_-_Bohemian_Rhapsody.ogg', 'Bohemian Rhapsody', 'Queen'], ['01 - Queen - Bohemian Rhapsody.mp3', 'Bohemian Rhapsody', 'Queen'],
  ['01. Queen - Bohemian Rhapsody.mp3', 'Bohemian Rhapsody', 'Queen'], ['07 Queen - Bohemian Rhapsody.mp3', 'Bohemian Rhapsody', 'Queen'], ['Queen - Bohemian Rhapsody (Official Video) [fJ9rUzIMcZQ].mp3', 'Bohemian Rhapsody', 'Queen'],
  ['Queen - Bohemian Rhapsody - Remastered 2011.wav', 'Bohemian Rhapsody', 'Queen'], ['Queen - Greatest Hits - 01 - Bohemian Rhapsody.mp3', 'Bohemian Rhapsody', 'Queen'],
  ['a-ha - Take On Me.mp3', 'Take On Me', 'a-ha'], ['Nena - 99 Luftballons.mp3', '99 Luftballons', 'Nena'], ['99 Luftballons.mp3', '99 Luftballons', ''], ['50 Cent - In da Club.mp3', 'In da Club', '50 Cent'],
  ['311 - Amber.mp3', 'Amber', '311'], ['AC_DC - Thunderstruck.mp3', 'Thunderstruck', 'AC DC'], ['Jay-Z - 99 Problems.mp3', '99 Problems', 'Jay-Z'], ['a-ha.mp3', 'a-ha', ''], ['Mani Matter - Ds Zu\u0308ndho\u0308lzli.mp3', 'Ds Zündhölzli', 'Mani Matter'],
  ['P!nk - So What (Live).mp3', 'So What (Live)', 'P!nk'], ['Bob Marley - No Woman, No Cry.mp3', 'No Woman, No Cry', 'Bob Marley'], ['Track.mp3', 'Track', ''], ['01.mp3', '01', ''], ['(Official Video).mp3', '(Official Video)', ''], [' - .mp3', '-', '']
]) { const r = W.eigenName(datei); if (r.ti !== ti || r.ko !== ko) fehler.push(`Dateiname «${datei}»: ${JSON.stringify(r)} statt ${ti} / ${ko}`); }

if (process.argv.includes('--liste')) console.log(zeilen.join('\n') + '\n');
if (hinweise.length) console.log('Hinweise:\n  ' + hinweise.join('\n  '));
if (fehler.length) { console.error(fehler.join('\n')); process.exit(1); }
console.log(`Alles gut. ${alle.length} Melodien geprüft: normal ${W.LIEDER.length}, Gaming ${W.G.length}, 18+ ${W.H.length}.`);
