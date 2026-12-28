// Meinen zwei Antworten dasselbe? Für die Flunkerrunde: aehnlich('Katzen', 'eine Katze') ist wahr
// Reine Textarbeit ohne Browser, geprüft mit tests/aehnlich.js. Das Vergleichen auf der Topliste steht in guete() in neu.js und bleibt davon unberührt
const aehnlich = (() => {
  const liste = s => new Set(s.trim().split(/\s+/));
  // Kleinbuchstaben ohne Akzente. ä, ae und a werden gleich, so passen auch «Äpfel» und «Aepfel» zu «Apfel». In «neue» und «Quelle» bleibt das ue stehen
  const falt = s => String(s).toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/(^|[^aeoq])ue/g, '$1u');

  /* Zahlen und Einheiten */
  const EINER = { null: 0, ein: 1, eins: 1, eine: 1, zwei: 2, zwo: 2, drei: 3, vier: 4, funf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, zwolf: 12, sechzehn: 16, siebzehn: 17 };
  const ZEHNER = { zwanzig: 20, dreissig: 30, vierzig: 40, funfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90 };
  const GROSS = { million: 1e6, millionen: 1e6, mio: 1e6, milliarde: 1e9, milliarden: 1e9, mrd: 1e9 };
  const EXTRA = { halb: .5, halbe: .5, halber: .5, halbes: .5, halben: .5, anderthalb: 1.5, eineinhalb: 1.5, zweieinhalb: 2.5, dutzend: 12 };
  const ORDNUNG = { erste: 1, zweite: 2, dritte: 3, vierte: 4, funfte: 5, sechste: 6, siebte: 7, achte: 8, neunte: 9, zehnte: 10 };
  const ROEMISCH = { II: 2, III: 3, IV: 4, VI: 6, VII: 7, VIII: 8, IX: 9, XI: 11, XII: 12, XIII: 13, XIV: 14, XV: 15, XVI: 16 };
  // «dreiundzwanzig», «zweitausendvierhundert». Kein Zahlwort ergibt NaN
  function zahlwort(w) {
    if (w in EINER) return EINER[w]; if (w in ZEHNER) return ZEHNER[w]; if (w in EXTRA) return EXTRA[w];
    for (const [t, x] of [['tausend', 1000], ['hundert', 100]]) {
      const i = w.indexOf(t); if (i < 0) continue;
      const v = i ? zahlwort(w.slice(0, i)) : 1, n = w.slice(i + t.length).replace(/^und/, '');
      return v * x + (n ? zahlwort(n) : 0);
    }
    const u = /^(ein|zwei|drei|vier|funf|sechs|sieben|acht|neun)und(\w+)$/.exec(w); if (u && u[2] in ZEHNER) return EINER[u[1]] + ZEHNER[u[2]];
    const z = /^(drei|vier|funf|acht|neun)zehn$/.exec(w); return z ? EINER[z[1]] + 10 : NaN;
  }
  // Kennung: [Art, Umrechnung]. Gleiche Art lässt sich vergleichen: 60 Minuten sind eine Stunde
  const EINHEIT = {};
  for (const [art, x, w] of [['weg', 1, 'm meter metern'], ['weg', 1000, 'km kilometer kilometern'], ['weg', .01, 'cm zentimeter zentimetern'], ['weg', .001, 'mm millimeter millimetern'],
    ['masse', 1, 'g gramm'], ['masse', 1000, 'kg kilo kilos kilogramm'], ['masse', 1e6, 't tonne tonnen'], ['menge', 1, 'l liter litern'], ['menge', .1, 'dl deziliter'], ['menge', .001, 'ml milliliter'],
    ['zeit', 1, 's sek sekunde sekunden'], ['zeit', 60, 'min minute minuten'], ['zeit', 3600, 'h std stunde stunden'], ['zeit', 86400, 'tag tage tagen'], ['zeit', 604800, 'woche wochen'],
    ['monat', 1, 'monat monate monaten'], ['monat', 12, 'jahr jahre jahren'], ['anteil', 1, '% prozent'], ['grad', 1, '° grad celsius'], ['chf', 1, 'chf fr sfr franken stutz'], ['eur', 1, '€ euro euros'], ['usd', 1, '$ dollar dollars'], ['mal', 1, 'mal x']])
    for (const e of w.split(' ')) EINHEIT[e] = [art, x];

  /* Wörter */
  const FUELL = liste(`der die das den dem des ein eine einen einem einer eines the a an of im in am an auf aus bei beim zu zum zur vom von mit und oder and fur um als wie es er sie man ist sind war waren wird wurde wurden hat haben hatte
    sein seine seinen seinem seiner ihr ihre ihren ihrem ihrer mein meine dein deine euer eure unser unsere sich selbst dass weil damit durch gegen wegen ungefahr etwa circa ca rund knapp fast genau sehr ganz einfach nur auch so wirklich echt
    wohl halt eben doch noch schon immer war's ists dies diese dieser dieses jede jeder jedes etwas irgendein irgendeine irgendwelche namens genannt sogenannte viele viel paar lauter uber unter vor nach insgesamt total`);
  const NEIN = liste('kein keine keinen keinem keiner nicht nie niemals ohne nichts');
  // Aus jeder Gruppe schliesst ein Wort das andere aus: «schwarze Katze» und «weisse Katze», «vor dem Krieg» und «nach dem Krieg»
  const GEGEN = ['nord sud ost west', 'link recht', 'gross klein riesig winzig', 'alt jung', 'alt neu', 'mann frau', 'mannlich weiblich', 'vor nach wahrend', 'uber unter', 'lang kurz', 'dick dunn', 'heiss kalt', 'warm kalt', 'tag nacht', 'tot lebend', 'trocken nass', 'hell dunkel', 'mehr weniger', 'meist wenigst', 'schnell langsam', 'oben unten', 'offen geschlossen', 'voll leer', 'rauf runter', 'erst letzt', 'sommer winter fruhling herbst',
    'rot blau grun gelb schwarz weiss braun grau orange violett rosa pink lila golden silbern turkis'].map(liste);
  // Beiwörter zählen weniger als das, was sie beschreiben
  const BEI = liste('gross klein alt jung neu lang kurz dick dunn heiss kalt warm schon hasslich nass trocken frisch gebraucht lebend tot rot blau grun gelb schwarz weiss braun grau orange violett rosa pink lila golden silbern turkis link recht riesig winzig dunkel hell schnell langsam toll gut schlecht echt falsch voll leer rund eckig');
  // Mehrzahl auf -er ist im Deutschen selten. Ohne diese Liste wäre «Fischer» dasselbe wie «Fisch»
  const MZER = /(kind|bild|ei|haus|buch|rad|blatt|dach|dorf|fass|feld|geld|glas|grab|gras|haupt|holz|horn|huhn|kalb|kleid|korn|kraut|lamm|land|licht|lied|loch|mann|maul|nest|rind|schild|schloss|schwert|tal|tuch|volk|wald|weib|wort|wurm|geist|gott|leib|rand|strauch|tum|denkmal|amt|band|bad|brett|gespenst|gut|mund|glied|gesicht|regiment)er$/;
  const BEIEND = /(ig|lich|isch|bar|sam|haft|los|end|iert)$/;
  // Hier führt Abschneiden in die Irre
  const PAARE = [['reis', 'reise'], ['eis', 'ei'], ['eis', 'eier'], ['mai', 'mais'], ['tee', 'teer'], ['pol', 'pole'], ['pol', 'polen'], ['rat', 'rate'], ['rat', 'ratte'], ['ball', 'ballen'], ['post', 'posten'], ['kur', 'kurs'], ['mus', 'musli'], ['bank', 'banker'], ['reifen', 'reif'], ['balle', 'ballett'], ['stadt', 'staat'], ['stiefel', 'stiel'], ['wal', 'wahl'], ['mond', 'monat'], ['tasse', 'tasche'], ['torte', 'tor'], ['ohr', 'ohrring'], ['kirche', 'kirsche'], ['nagel', 'nadel'], ['tiger', 'tier'], ['reise', 'riese'], ['wein', 'weinen'], ['ton', 'tonne'], ['lohn', 'lohne']];
  const getrennt = new Set(PAARE.flatMap(([a, b]) => [a + ' ' + b, b + ' ' + a]));
  const KURZS = liste('zoo ufo uhu gnu abo bar gel cd lkw pkw emu');
  // Alle denkbaren Grundformen eines gefalteten Worts
  function staemme(w) {
    const l = new Set([w]), dazu = (s, min) => { if (s.length >= min && s !== w) { l.add(s); if (/[iu]ss$/.test(s)) l.add(s.slice(0, -1)); } };
    if (/\d/.test(w)) return l;
    const einfach = v => {
      if (/e$/.test(v)) dazu(v.slice(0, -1), 3);
      if (/en$/.test(v)) dazu(v.slice(0, -2), 3);
      if (/(er|el|e)n$/.test(v)) dazu(v.slice(0, -1), 3);
      if (/innen$/.test(v)) dazu(v.slice(0, -3), 5);
      if (/s$/.test(v) && !/(ss|is)$/.test(v) && (v.length > 4 || KURZS.has(v.slice(0, -1)))) dazu(v.slice(0, -1), 2);
      if (/es$/.test(v)) dazu(v.slice(0, -2), 3);
      if (/(is|us)se[sn]?$/.test(v)) dazu(v.replace(/se[sn]?$/, ''), 4);
      const r = v.replace(/er[ns]?$/, 'er'); if (MZER.test(r)) dazu(r.slice(0, -2), 2);
      // Beugung der Beiwörter: grosser, schwarzem, gefährlichste
      const b = v.replace(/(e[rmns]?)$/, ''); if (b !== v && (BEI.has(b) || b.length > 6 && BEIEND.test(b))) dazu(b, 3);
    };
    einfach(w);
    // Verkleinerung: Kätzchen, Büechli, Vögeli
    for (const [e, min] of [['chen', 3], ['lein', 3], ['li', 3]]) if (w.endsWith(e) && w.length - e.length >= min) { const s = w.slice(0, -e.length); dazu(s, 3); if (e === 'li') { dazu(s + 'l', 4); if (/e$/.test(s)) dazu(s.slice(0, -1), 3); } }
    // Museum und Museen, Pizza und Pizzen, Virus und Viren
    for (const r of [/^(\w{4,}?)(um|us|a|on|en|een|as)$/, /^(\w{4,})(um|us|a|on|en|een|as)$/]) { const f = r.exec(w); if (f) l.add(f[1] + '~'); }
    return l;
  }
  const schnitt = (a, b) => { for (const x of a) if (b.has(x)) return true; return false; };

  // Andere Wörter für dasselbe. Das erste steht für alle
  const GLEICH = new Map();
  for (const z of `fahrrad velo drahtesel
handy natel mobiltelefon smartphone mobile
glace eis eiscreme speiseeis gelato icecream
karotte ruebli mohre mohrrube
huhn poulet hahnchen huhnchen hendl
tram strassenbahn trambahn
spital krankenhaus klinik
coiffeur friseur frisor coiffeuse friseurin
trottoir gehsteig burgersteig gehweg
billett ticket fahrkarte fahrschein eintrittskarte
estrich dachboden
kartoffel erdapfel hardopfel
abendessen znacht nachtessen
fruhstuck zmorge
mittagessen zmittag
samichlaus nikolaus weihnachtsmann
motorrad toff
auto pkw personenwagen
lastwagen lkw laster camion
lift aufzug fahrstuhl
katze busi mieze cat
hund koter dog
pferd ross gaul horse
pommes fritten frites
toilette wc klo abort
fernseher tv fernsehapparat glotze
peperoni paprika
zucchetti zucchini
aprikose marille
kohl kabis chabis
brotchen semmel weggli
traktor trecker
portemonnaie geldbeutel brieftasche geldborse
schmetterling falter
alien ausserirdischer ausserirdische ausserirdischen
foto photo fotografie bild
arzt doktor
urin pipi harn pisse
kot kacke scheisse
usa amerika
niederlande holland
computer pc rechner
schwein sau
fussball soccer
wasser water
feuer fire
blut blood
milch milk
zucker sugar
konig king
konigin queen
mutter mama mami
vater papa papi
grossmutter oma grosi
grossvater opa grosi grossdatti
bonbon zeltli taffi
keks guetzli platzchen
butter anken
sahne rahm
pfannkuchen omelette
streichholz zundholz
kopfkissen kissen
staubsauger hoover
sofa couch
regenschirm schirm
klebeband klebstreifen scotch tesa
sarg totenkiste
kaugummi chewinggum
flugzeug flieger
whisky whiskey
klopapier toilettenpapier`.split('\n')) { const w = z.split(' ').map(falt); for (const x of w) if (!GLEICH.has(x)) GLEICH.set(x, w[0]); }
  const einWort = (w, st) => { for (const s of st) if (GLEICH.has(s)) return GLEICH.get(s); return null; };
  const VORN = /^(riesen|mini|mega|super|baby|haus|zwerg|klein)(?=\w{4})/;
  // So klingt es: Rhythmus und Rytmus, Fotograf und Photograph
  const klang = w => w.replace(/ph/g, 'f').replace(/th/g, 't').replace(/dt/g, 't').replace(/ck/g, 'k').replace(/c(?!h)/g, 'k').replace(/y/g, 'i').replace(/v/g, 'f').replace(/ie/g, 'i').replace(/tz/g, 'z').replace(/([aeiou])h(?![aeiou])/g, '$1').replace(/rh/g, 'r'), einfachB = w => klang(w).replace(/(.)\1/g, '$1');

  // Schritte von a nach b. Zwei vertauschte Nachbarn sind einer
  function schritte(a, b) {
    const d = [...Array(a.length + 1)].map((_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  // Alle Wörter aus den Fragen der Show. Stehen beide darin, ist es kein Tippfehler: «Nagel» und «Nadel», «Mauer» und «Bauer»
  let schatz = null;
  function wortschatz() {
    if (schatz) return schatz; schatz = new Set();
    const lies = x => { if (typeof x === 'string') { if (x.length < 400) for (const w of x.match(/\p{L}{4,}/gu) || []) schatz.add(falt(w)); } else if (x && typeof x === 'object') for (const y of Object.values(x)) lies(y); };
    if (typeof DATEN !== 'undefined') for (const k of ['quiz', 'blitz', 'echt', 'bluff', 'bust', 'finale', 'wand', 'werbinich', 'mal', 'verbot', 'raus', 'aktion', 'top']) lies(DATEN[k]);
    return schatz;
  }
  const bekannt = st => { const s = wortschatz(); for (const x of st) if (x.length > 3 && s.has(x)) return true; return false; };
  function tippfehler(a, b, sa, sb) {
    const n = Math.max(a.length, b.length), k = Math.min(a.length, b.length); if (k < 4 || /\d/.test(a + b)) return false;
    if (n > 4 && klang(a) === klang(b)) return true;
    if (einfachB(a) !== einfachB(b)) {
      const s = schritte(a, b); if (s > (n < 8 ? 1 : n < 12 ? 2 : 3)) return false;
      // Bei vier Buchstaben nur vertauschte: «Hund» und «Hand» sind zwei Wörter
      if (n < 5 && [...a].sort().join() !== [...b].sort().join()) return false;
    }
    return !(bekannt(sa) && bekannt(sb));
  }

  /* Ein Text als Wörter, Zahlen und Verneinung */
  function zerlege(s) {
    let t = String(s).replace(/\b[IVX]{2,4}\b/g, m => ROEMISCH[m] ?? m).replace(/&/g, ' und ').replace(/(\d)[’'‘`](?=\d{3})/g, '$1').replace(/(\d)[.\s](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/(\d)([a-zA-Z%€$°])/g, '$1 $2').replace(/([€$])(\d)/g, '$1 $2');
    t = falt(t).replace(/vereinigten? staaten( von amerika)?|u\.s\.a\.?/g, 'usa').replace(/pommes frites/g, 'pommes').replace(/ice cream/g, 'icecream').replace(/(\d)\.(?!\d)/g, '$1 ').replace(/[’']/g, '').replace(/[^a-z0-9.%€$°]+/g, ' ').replace(/(^|\D)\.|\.(\D|$)/g, '$1 $2').trim();
    const roh = t.split(' ').filter(Boolean), zahlen = [], worte = [], alle = []; let nein = false;
    for (let i = 0; i < roh.length; i++) {
      const w = roh[i], artikel = /^(ein|eine|einen|einem|einer|eines)$/.test(w); let z = /^\d+(\.\d+)?$/.test(w) ? +w : artikel ? 1 : zahlwort(w);
      const o = ORDNUNG[w.replace(/[rnsm]$/, '')] ?? ORDNUNG[w]; if (isNaN(z) && o) z = o;
      if (!isNaN(z)) {
        let n = roh[i + 1]; while (n !== undefined && (GROSS[n] || !artikel && (n === 'tausend' || n === 'hundert' || n === 'dutzend') || artikel && (n in EXTRA))) { z *= GROSS[n] || (n === 'tausend' ? 1000 : n === 'hundert' ? 100 : EXTRA[n]); n = roh[++i + 1]; }
        let e = EINHEIT[n]; if (e) i++;
        // «ein Hund» ist keine Zahl, «ein Jahr» und «eine Million» schon
        if (artikel && !e && z === 1) { if (roh.length === 1) zahlen.push({ z: 1, art: '' }); continue; }
        // «5 Franken 50» und Kilometer pro Stunde bleiben, wie sie sind
        zahlen.push({ z: z * (e ? e[1] : 1), art: e ? e[0] : '', roh: z }); continue;
      }
      if (NEIN.has(w)) { nein = true; continue; }
      const v = zahlen.length === 0 && EINHEIT[w] && /^[€$]$/.test(w) && EINHEIT[w]; if (v && !isNaN(+roh[i + 1])) { zahlen.push({ z: +roh[++i], art: v[0], roh: +roh[i] }); continue; }
      const st = staemme(w); alle.push({ w, st }); if (FUELL.has(w)) continue;
      worte.push({ w, st, syn: einWort(w, st), g: schnitt(st, BEI) ? .4 : 1 });
    }
    return { zahlen, worte, alle, nein, eng: roh.filter(w => !FUELL.has(w)).join(''), roh: roh.join(' ') };
  }

  function wortgleich(a, b) {
    if (a.w === b.w) return true; if (getrennt.has(a.w + ' ' + b.w)) return false;
    if (a.syn && a.syn === b.syn) return true;
    if (schnitt(a.st, b.st)) return true;
    const x = a.w.replace(VORN, ''), y = b.w.replace(VORN, ''); if ((x !== a.w || y !== b.w) && schnitt(staemme(x), staemme(y))) return true;
    return tippfehler(a.w, b.w, a.st, b.st);
  }
  const zahlgleich = (a, b) => a.art === b.art || !a.art || !b.art ? Math.abs(a.art && b.art ? a.z - b.z : (a.roh ?? a.z) - (b.roh ?? b.z)) < 1e-9 * Math.max(1, Math.abs(a.z)) : false;
  function gegensatz(A, B) {
    const hat = (X, g) => new Set([...g].filter(w => X.alle.some(x => x.st.has(w) || (g.has('nord') && x.w.startsWith(w) && x.w.length > w.length + 2))));
    return GEGEN.some(g => { const a = hat(A, g), b = hat(B, g); return a.size && b.size && !schnitt(a, b); });
  }

  return (a, b) => {
    const A = zerlege(a), B = zerlege(b); if (!A.roh || !B.roh) return false; if (A.roh === B.roh) return true;
    // Zahlen müssen stimmen, da gibt es keine Tippfehler: 1912 und 1913 sind zwei Antworten
    if (A.zahlen.length && B.zahlen.length) {
      if (A.zahlen.length !== B.zahlen.length) return false; const rest = [...B.zahlen];
      for (const z of A.zahlen) { const i = rest.findIndex(y => zahlgleich(z, y)); if (i < 0) return false; rest.splice(i, 1); }
      if (!A.worte.length || !B.worte.length) return true;
    } else if (A.zahlen.length || B.zahlen.length) { if (!A.worte.length || !B.worte.length) return false; }
    if (A.nein !== B.nein || gegensatz(A, B)) return false;
    // Nur Füllwörter: dann zählt der ganze Text
    if (!A.worte.length || !B.worte.length) return false;
    // Zusammen oder getrennt geschrieben: «Kaffee-Maschine», «Fuss ball»
    if (A.worte.length !== B.worte.length) { if (A.eng === B.eng) return true; const x = { w: A.worte.map(q => q.w).join('') }, y = { w: B.worte.map(q => q.w).join('') }; x.st = staemme(x.w); y.st = staemme(y.w); if (x.w.length > 6 && y.w.length > 6 && (schnitt(x.st, y.st) || tippfehler(x.w, y.w, x.st, y.st))) return true; }
    const rest = [...B.worte], allein = []; let gem = 0; const summe = l => l.reduce((s, x) => s + x.g, 0);
    for (const x of A.worte) { const i = rest.findIndex(y => wortgleich(x, y)); if (i >= 0) { gem += Math.min(x.g, rest[i].g); rest.splice(i, 1); } else allein.push(x); }
    const sa = summe(A.worte), sb = summe(B.worte), kl = Math.min(sa, sb), gr = Math.max(sa, sb);
    // Das Kürzere steckt ganz im Längeren und macht einen guten Teil davon aus. Hat jede Seite ein eigenes Hauptwort,
    // sind es zwei Antworten, auch wenn der Rest gleich lautet: «Ente im Pyjama auf dem Dach» und «Kuh im Pyjama auf dem Dach»
    if (gem >= kl - 1e-9) return gem / gr >= .4;
    return [...allein, ...rest].every(x => x.g < 1) && gem / gr >= .75;
  };
})();
