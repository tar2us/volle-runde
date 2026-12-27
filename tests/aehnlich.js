// Prüft die Erkennung ähnlicher Antworten für die Flunkerrunde: node tests/aehnlich.js
// Zuerst Wortpaare in beide Richtungen, dann alle Fragen im Topf «bluff»: Keine Lüge der Show darf als Wahrheit gelten
const vm = require('vm'), fs = require('fs'), path = require('path');
const show = path.join(__dirname, '..', 'show'), lies = f => fs.readFileSync(path.join(show, f), 'utf8');
const welt = { document: { querySelectorAll: () => [] }, Image: class {} };
const quellen = [...lies('index.html').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => /^(daten|plaetze|symbole|vorgaben|fragen\/|aehnlich)/.test(f) && f !== 'fragen/auswahl.js');
const { aehnlich, toepfe } = vm.runInNewContext(quellen.map(lies).join('\n;\n') + '\n;({aehnlich,toepfe:{normal:DATEN.bluff,gaming:DATENG.bluff||[],"18+":DATEN18.bluff||[]}})', welt);
const paare = s => s.trim().split('\n').map(z => z.split('|').map(x => x.trim()));

// Dasselbe: Eine solche Lüge wird abgelehnt, zwei solche Lügen werden zusammengelegt
const GLEICH = paare(`
Katze|Katzen
Katze|katze
Katze|eine Katze
Katze|die Katzen
Katze|Kätzchen
Katze|eine schwarze Katze
Katze|Büsi
Katze|Kazte
Katze|Hauskatze
Hund|Hunde
Hund|des Hundes
Hund|mit den Hunden
Hund|Hündchen
Hund|Hündli
Hund|Der Hund!
Haus|Häuser
Haus|Häuschen
Haus|Haeuser
Apfel|Äpfel
Apfel|Aepfel
Vogel|Vögeli
Vogel|Vögel
Ei|Eier
Kind|Kinder
Kind|Kindern
Buch|Bücher
Mann|Männer
Bär|Bären
Maus|Mäuse
Bus|Busse
Zeugnis|Zeugnisse
Auto|Autos
Sofa|Sofas
Zoo|Zoos
Pizza|Pizzen
Pizza|Pizzas
Museum|Museen
Lehrer|Lehrern
Blume|Blümchen
Brot|Brötli
Strasse|Straße
Müller|Mueller
Süssigkeiten|Süßigkeiten
Schokolade|Schokollade
Schokolade|Shokolade
Schmetterling|Schmeterling
Einstein|Einstien
Albert Einstein|Einstein
Roger Federer|Federer
Rhythmus|Rytmus
Fotograf|Photograph
Krokodil|Krokodill
Elefant|Elephant
Fahrrad|Velo
Fahrräder|Velos
Fahrrad|ein altes Velo
Handy|Natel
Karotte|Rüebli
Karotten|Rüebli
Eis|Glace
Strassenbahn|Tram
Krankenhaus|Spital
Friseur|Coiffeur
Hähnchen|Poulet
Lift|Fahrstuhl
Toilette|WC
Pferd|Ross
USA|Vereinigte Staaten von Amerika
USA|Amerika
Pommes frites|Pommes
Nikolaus|Samichlaus
Music|Musik
drei|3
drei|Drei!
dreiundzwanzig|23
zwölf|12
1’000|tausend
1’000|1000
1000|1.000
1000|eintausend
2'500|zweitausendfünfhundert
eine Million|1000000
5 Millionen|fünf Mio
12|12 Jahre
12 Jahre|zwölf Jahre
im Jahr 1912|1912
1 km|1000 Meter
1 Kilometer|1000 m
100 cm|1 Meter
eine Stunde|60 Minuten
2 Kilo|2000 g
10 %|zehn Prozent
50 Franken|CHF 50
ein Jahr|1 Jahr
3,5 Meter|3.5 m
etwa 20|20
Ludwig XIV|Ludwig 14
Zweiter Weltkrieg|2. Weltkrieg
Kaffeemaschine|Kaffee-Maschine
Fussball|Fuss Ball
Schwarzer Kaffee|Kaffee schwarz
Ein Hut aus Stroh|Stroh Hut
Mit Kartoffeln|Kartoffel
Mit Konfetti|Konfetti
Ein Schwein|Schweine
Parmesanlaibe|Parmesanlaib
Tulpenzwiebeln|eine Tulpenzwiebel
Das weinende Baby|weinende Babys
Unter Wasser singen|singen unter Wasser
Eine Brille für Hühner|Brillen für Hühner
Rote Schuhe|die roten Schuhe
Ein roter Ball|rote Bälle
Zum Reiten|Reiten
Die Königin von England|Königin England
Klebeband|Klebstreifen
Der Bürgermeister|Bürgermeister
Zahnbürste|Zahnbürsten
Zahnbürste|Zahnbürschte
Ein Fass Bier|Fässer Bier
Känguru|Känguruh
Känguru|Kängurus
Kaktus|Kakteen
Whisky|Whiskey
Ein halbes Jahr|6 Monate
Anderthalb Stunden|90 Minuten
Papagei|Papageien
Regenschirm|Schirm
`);
// Verschieden: Solche Lügen sind erlaubt
const ANDERS = paare(`
Hund|Hand
Hund|Katze
drei|zwei
drei|13
1912|1913
1912|1921
10|100
1 km|1 m
3 Tage|3 Jahre
Nordpol|Südpol
Nordkorea|Südkorea
Norden|Süden
Ostsee|Nordsee
Reis|Reise
Ei|Eis
Mai|Mais
Tee|Teer
Fisch|Fischer
Fisch|Tisch
Bau|Bauer
Mauer|Bauer
Nagel|Nadel
Kirche|Kirsche
Tasse|Tasche
Tasse|Kasse
Rose|Hose
Maus|Haus
Bär|Bier
Wal|Wahl
Affe|Kaffee
Wein|Bein
Kopf|Topf
Leber|Leder
Sonne|Tonne
Wolle|Wolke
Biene|Birne
Reise|Riese
Juni|Juli
Montag|Sonntag
Mutter|Butter
Mutter|Vater
Januar|Februar
Handschuh|Schuh
Handball|Fussball
Pferd|Seepferdchen
Maus|Fledermaus
Hut|Fingerhut
Apfel|Apfelbaum
Schweden|Schweiz
Österreich|Frankreich
Australien|Austern
Slowakei|Slowenien
Iran|Irak
Paris|Prag
Schwarze Katze|weisse Katze
Rotes Auto|blaues Auto
Vor dem Krieg|nach dem Krieg
Mit Hut|ohne Hut
Linkes Bein|rechtes Bein
Kein Hund|ein Hund
Erster Weltkrieg|Zweiter Weltkrieg
Apollo 11|Apollo 13
12 Affen|12 Bananen
Albert Einstein|Albert Schweitzer
Mit Kartoffeln|Mit Knoblauch
Mit einem Fass Bier|Mit einem Fass Hering
Sein rechter Arm|Sein linkes Bein
Ein Hund jagt eine Katze durch den Garten|Garten
Zum Tanzen|Gegen Ratten
Ein Schneemann|Ein Heiliger
Sie singen|Sie beissen in ein Seil
Der leichteste Ringer|Die lauteste Oma
Grosse Hunde|kleine Hunde
König|Königin
Lehrer|Leder
Zürich|Zug
Banane|Ananas
Gans|Ganz viel Geld
Stadt|Staat
Tiger|Tier
50 Franken|50 Euro
20 Prozent|20 Grad
2 Stunden|2 Minuten
halb zwölf|zwölf
Käse|Kasse
Eine Ente im Pyjama auf dem Dach|Eine Kuh im Pyjama auf dem Dach
Ein Dromedar mit langweiligen Zutaten aus dem Keller|Eine Klarinette mit langweiligen Zutaten aus dem Keller
Sekt|Insekt
100 Franken|1000 Franken
Wurst|Durst
`);
const fehler = []; let n = 0;
for (const [l, soll] of [[GLEICH, true], [ANDERS, false]]) for (const [a, b] of l) for (const [x, y] of [[a, b], [b, a]]) { n++; if (aehnlich(x, y) !== soll) fehler.push(`«${x}» und «${y}» ${soll ? 'sind dasselbe, werden aber nicht erkannt' : 'sind verschieden, gelten aber als gleich'}`); }
let fragen = 0, luegen = 0;
for (const [ed, l] of Object.entries(toepfe)) for (const f of l) {
  fragen++; if (!aehnlich(f.a, f.a)) fehler.push(`${ed}, «${f.q}»: Die Wahrheit «${f.a}» erkennt sich selbst nicht`);
  for (const x of f.l) { luegen++; if (aehnlich(x, f.a)) fehler.push(`${ed}, «${f.q}»: Die Lüge «${x}» gilt als Wahrheit «${f.a}»`); }
  const gut = [f.a]; for (const x of f.l) if (!gut.some(o => aehnlich(x, o))) gut.push(x); if (gut.length < 4) fehler.push(`${ed}, «${f.q}»: Weniger als drei brauchbare Lügen: ${f.l.join(', ')}`);
}
if (fehler.length) { console.error(`${fehler.length} Fehler:\n${fehler.join('\n')}`); process.exit(1); }
console.log(`Alles gut. ${GLEICH.length + ANDERS.length} Paare in beide Richtungen und ${luegen} Lügen aus ${fragen} Fragen geprüft.`);
