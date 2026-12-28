# Volle Runde erweitern

Kochrezepte zum Abschreiben. Jedes Beispiel passt zum echten Code. Wie die Show innen funktioniert, steht in [AUFBAU.md](AUFBAU.md), die Regeln des Projekts in [CLAUDE.md](../CLAUDE.md).

| Ich will … | Abschnitt |
| --- | --- |
| neue Fragen, Begriffe, Sätze | [1](#1-neue-fragen) |
| eine neue Liste für die Topliste | [2](#2-neue-topliste) |
| ein Foto, ein Logo, eine Flagge | [3](#3-foto-logo-flagge) |
| eine Melodie für den Ohrwurm | [4](#4-melodie) |
| ein Item | [5](#5-item) |
| ein Zufallsereignis | [6](#6-zufallsereignis) |
| eine Einstellung | [7](#7-einstellung) |
| ein Minispiel für die Spielhölle | [8](#8-minispiel) |
| ein Arena-Spiel | [9](#9-arena-spiel) |
| ein ganz neues Spiel | [10](#10-ganz-neues-spiel) |
| einen Klang oder Musik | [11](#11-klang-und-musik) |
| eine neue Bedienung auf dem Handy | [12](#12-neue-handy-bedienung) |
| Regeltexte ändern | [13](#13-regeltexte) |
| die Proberunde für mein Spiel anpassen | [14](#14-proberunde) |
| fertig werden | [Checkliste](#checkliste-vor-dem-pull-request) |

## 1. Neue Fragen

**Normale Edition, viele Fragen auf einmal:** Die meisten Fragen liegen nach Thema sortiert in `show/fragen/`. Dafür gibt es ein Werkzeug, das Doppelte findet und nur Sauberes aufnimmt. Die Zeilenformate stehen in `show/fragen/themen.js`, sie weichen von denen unten ab.
```sh
node werkzeuge/fragen.js stand          # wo fehlen noch Fragen?
node werkzeuge/fragen.js neu DATEI      # prüft die neuen Fragen und nimmt sie auf
```
In `DATEI` steht zuerst eine Überschrift wie `@quiz schweiz`, darunter eine Frage pro Zeile.

**Einzelne Fragen und andere Editionen:** Zeile unten in die passende Liste einfügen, vor dem schliessenden Backtick, fertig. Fett ist der Topf, also das `x` in `DATEN.x`:

| Topf, Spiel | Datei | Zeile |
| --- | --- | --- |
| **quiz**: Tempoquiz, Falltür, Finale | `daten4.js` | `Stufe\|Kategorie\|Frage\|richtig\|falsch\|falsch\|falsch` |
| **bluff**: Flunkerrunde | `daten4.js` | `Frage\|Wahrheit\|Lüge;Lüge;Lüge;Lüge\|Zusatz` |
| **top**: Topliste | `daten4.js` | siehe [Abschnitt 2](#2-neue-topliste) |
| **bombe**: Tickende Bombe | `daten4.js` | `Kategorie` |
| **mal**: Krakelmeister | `daten4.js` | alles in einer Zeile, getrennt mit `;`. Nur Begriffe aus einem einzigen Wort, auch bei **aktion** mit `Zeichnen` |
| **post**: Stille Post | `daten4.js` | `Satz` |
| **pixel**: Emojis im Bildersalat | `daten4.js` | `Emoji\|Lösung\|Tipp` |
| **blitz**: Blitzduell, Jackpot | `daten2.js` | `Kategorie\|Frage\|Antwort` |
| **finale**: Finale mit Einsätzen | `daten2.js` | `Kategorie\|Frage\|Antwort\|Zusatz` |
| **bust**: Bust!, Stechen | `daten2.js` | `Frage\|Zahl\|Einheit\|Faktor\|Zusatz\|Quelle` |
| **echt**: Echt oder erfunden?, Finale | `daten2.js` | `+ oder -\|Behauptung\|Zusatz` |
| **emoji**: Emoji-Rätsel | `daten2.js` | `Emojis\|Lösung\|Art\|Tipp` |
| **raus**: Einer fliegt raus | `daten2.js` | `A;B;C;D\|Nummer 1 bis 4\|Begründung` |
| **reihe**: Reihenfolge | `daten2.js` | `Frage\|von\|bis\|Karte=Wert;…`, fünf Karten, richtig sortiert |
| **wand**: Die Wand | `daten3.js` | `# Titel \| Untertitel`, dann genau fünf Zeilen `Frage\|Antwort` |
| **werbinich**: Wer bin ich? | `daten3.js` | `Art\|fünf Hinweise mit \| getrennt\|Lösung\|Zusatz` |
| **verbot**: Wortverbot | `daten3.js` | `Begriff\|fünf Wörter mit ; getrennt` |
| **aktion**: Bühne frei | `daten3.js` | hinter `Pantomime`, `Zeichnen` oder `Geräusch`, mit `;` |
| **wer**: Wer von euch? | `daten3.js` | Satz ohne «Wer von euch», das kommt von allein davor |
| **umriss**: Umriss-Alarm | `daten.js` | JSON mit `n`, `cap` (Hauptstadt), `d`, `p` (SVG-Pfad im Feld 600 × 500) |

Je ein Beispiel:
```text
quiz       1|Essen|Woraus macht man Rösti?|Kartoffeln|Reis|Mais|Linsen
bluff      Was feiern Fans jedes Jahr am 4. Mai?|Den Star-Wars-Tag|Den Tag der Büroklammer;Den Weltsockentag;Den Tag der Rolltreppe;Den Käsetag|«May the Fourth» klingt wie «May the Force».
bombe      Gründe, nochmals ins Haus zurückzugehen
post       Ein Igel föhnt sich die Stacheln
pixel      🧭|Kompass|Weiss immer, wo Norden ist
blitz      Tiere|Welches Tier wiehert?|Pferd
finale     Physik|Wie heisst die Einheit für die elektrische Spannung?|Volt|Benannt nach Alessandro Volta.
bust       Wie viele Karten braucht man zum Jassen?|36|Karten|1.5|Vier Farben mit je neun Karten.|Allgemeinwissen
echt       +|Tomaten sind botanisch gesehen Beeren.|Bananen übrigens auch, Erdbeeren dagegen nicht.
emoji      🦇👨🌃|Batman|Film|Er wohnt über einer Höhle.
raus       Zug;Tram;Velo;Metro|3|Das Velo fährt nicht auf Schienen.
reihe      Sortiere nach der Anzahl Saiten|am wenigsten|am meisten|Triangel=0;Balalaika=3;Geige=4;Gitarre=6;Klavier=über 200
werbinich  Ding|Mich gibt es mit und ohne Motor.|Ich habe Speichen.|Ich stehe oft vor dem Bahnhof.|Ohne Schloss bin ich schnell weg.|In Deutschland heisse ich Fahrrad.|Das Velo|Der Name kommt vom Velociped.
verbot     Regenschirm|nass;Regen;Wetter;aufspannen;Tropfen
wer        würde auf dem Mond zuerst nach dem WLAN fragen?
```
```text
# Rund ums Velo | Treten statt tanken
Womit bremst man am Velo?|Mit der Bremse
Was schützt den Kopf?|Der Helm
Wie nennt man ein Velo für zwei hintereinander?|Tandem
Welche Farbe hat das Leadertrikot der Tour de France?|Gelb
Wie heisst die Rundfahrt durch Italien?|Giro d’Italia
```
**Schwierigkeit**
- `quiz`: 1 leicht, 2 mittel, 3 schwer. Ein Spiel zieht aus jeder Stufe etwa gleich viele und beginnt leicht. Im Finale steigt die Stufe mit den Runden. Die Kronenfrage ist immer Stufe 3, ihre drei Kategorien kommen aus den schweren Fragen.
- `d` bei Umrissen, Flaggen, Logos und Fotos: 1 bis 3. Umrisse, Flaggen und Logos kommen nach `d` sortiert, Stufe 3 fehlt im Bildersalat. Fotos der Stufe 3 kommen nur in der zweiten Hälfte der Bildstörung.
- Die Wand und «Wer bin ich?» leben von der Reihenfolge: Die Wand geht von leicht nach schwer, die Hinweise gehen von schwer nach leicht.
- Bust: Der Faktor sagt, wie weit man daneben liegen darf. 1.5 bei Bekanntem, 3 oder 4 bei wilden Zahlen.
- Alle anderen Töpfe kennen keine Stufen.

**Sonderzeichen**
- `|` trennt Felder und darf nie im Text stehen. In Feldern mit Listen gilt das auch für `;`, in der Topliste zusätzlich für `/`.
- Backtick, Backslash und `${` nie verwenden, sie zerstören das JavaScript.
- «Guillemets», ss statt ß, Apostroph ’, grosse Zahlen im Text als 1’000. `<` und `&` sind kein Problem.
- Die Zahl bei Bust ist nackt: `1250.5`, ohne ’ und ohne Einheit. Sie muss grösser als null sein.
- Eine Zeile, die mit `//` beginnt, wird übersprungen. Das gilt nicht bei der Wand: Dort sind auch leere Zeilen verboten.
- In `daten.js`, `daten18.js` und `datenG.js` ist jede Zeile JSON: Anführungszeichen `"`, Komma zwischen den Einträgen.

Neues immer **ans Ende**: Die Show merkt sich gespielte Fragen nach Platznummer, oben eingefügt verrutscht das Gedächtnis.

**Andere Editionen:** Gaming hat eigene Töpfe in `datenG.js` und `datenG2.js`, 18+ in `daten18.js`. Fehlt dort ein Topf, nimmt die Show den normalen. Vorsicht, in `datenG2.js` weichen drei Formate ab, und Quizfragen heissen dort `boss`:
```text
echt   Snake gab es schon auf alten Nokia-Handys.|w|w heisst wahr, f heisst falsch. Hier steht die Behauptung vorne.
raus   Schach;Dame;Mühle;Poker|3|Hier zählt man ab 0! Poker spielt man mit Karten.
bust   Wie viele Würfel braucht man für Kniffel?|5|Würfel|1.5|Ohne Quelle am Schluss.
```
In `daten18.js` gibt es zusätzlich `nie`, `karten`, `spruch` und `liebe`. `h` ist die Schärfe von 1 bis 3:
```text
{"s":"Ich hab noch nie ein Date abgebrochen.","h":1},
{"art":"Wahrheit","h":1,"t":"Was war dein peinlichster Flirtversuch?"},
```

## 2. Neue Topliste

`daten4.js`, `DATEN.top`: `Titel|r oder s|Antworten|Zusatz`
```text
Die 5 Weltmeere nach Fläche|r|Pazifik/Pazifischer Ozean/Stiller Ozean;Atlantik/Atlantischer Ozean;Indischer Ozean/Indik;Südlicher Ozean/Südpolarmeer/Antarktischer Ozean;Arktischer Ozean/Nordpolarmeer/Arktis|Der Pazifik ist grösser als alle Kontinente zusammen.
```
- `r` ist eine Rangliste: Platz 1 bringt 60 Punkte, jeder weitere 10 mehr. `s` ist eine Sammlung: überall 70.
- `;` trennt die Antworten, `/` gültige Varianten. Angezeigt wird die erste.
- Gross und klein, Umlaute, Artikel und kleine Tippfehler erkennt `guete()` von allein. Abkürzungen brauchen eine eigene Variante.
- Die Flunkerrunde vergleicht strenger, mit `aehnlich()` aus `aehnlich.js`: auch Mehrzahl, Zahlwörter, Einheiten und Schweizer Wörter. Erkennt sie etwas falsch, das Paar in `tests/aehnlich.js` eintragen und dann dort Listen wie `GLEICH`, `PAARE` oder `GEGEN` ergänzen.

## 3. Foto, Logo, Flagge

**Foto:** nur freie Lizenzen (Public Domain, CC0, CC BY, CC BY-SA), am besten von Wikimedia Commons. Quadratisch auf 480 × 480 als WebP speichern, zum Beispiel mit Pillow (`pip install pillow`, nur auf eurem PC, nicht im Projekt):
```sh
python -c "from PIL import Image, ImageOps as O; O.fit(O.exif_transpose(Image.open('foto.jpg')).convert('RGB'),(480,480)).save('show/bilder/postauto.webp',quality=80)"
```
Dann ans Ende von `FOTOS` in `fotos.js`. Die bisher letzte Zeile braucht neu ein Komma:
```js
{"f":"postauto","n":"Postauto","k":"Ding","t":"Tü-ta-to!","d":1}
```
`f` ist der Dateiname ohne Endung (klein, ohne Umlaute und Leerschläge), `n` die Lösung, `k` genau `Ort`, `Essen`, `Tier` oder `Ding`, `t` der Tipp, `d` die Schwierigkeit. Zuletzt `Bildnachweis.txt` ergänzen, mit Windows-Zeilenenden: `Postauto: Dateiname.jpg, Urheberin, CC BY-SA 4.0`.

**Logo:** aus [Simple Icons](https://simpleicons.org) das `d` des Pfads kopieren (Feld 24 × 24) und in `LOGOS` in `logos.js` einfügen. `c` ist die Farbe, `b` ein freiwilliger Hintergrund. Automarken bekommen `"k":"auto"`, Technik, Apps und Games `"k":"tech"`: Davon gibt es viele, darum begrenzt `logoWahl()` sie pro Runde:
```js
{"n":"Beispiel AG","t":"Ein Dreieck auf Gelb","d":2,"c":"#111111","p":"M12 2 22 22H2z","b":"#ffc93c"},
```
**Flagge:** in `flaggen.js` vor der Zeile mit der Europäischen Union. Feld 60 × 40. Hilfen stehen am Anfang der Datei: `h()` waagrechte und `v()` senkrechte Streifen, `k()` Kreuz, `s()` Stern, `o()` Kreis, `p()` Pfad, `dr()` Dreieck links.
```js
F('Sierra Leone',3,h('#1eb53a',W,'#0072c6')),
```

## 4. Melodie

In `lieder2.js` ans Ende von `LIEDER.push(…)`: Titel, Urheber, Tempo in Schlägen pro Minute, Noten. Jede Zeile endet mit einem Komma.
```js
['Jingle Bells','James Lord Pierpont',190,'E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:.5 E4:4'],
```
- Note: `C` bis `B` gross, dann `#` oder `b`, dann die Oktave. `B` ist das deutsche H, `Bb` das deutsche B.
- `:` und die Länge in Schlägen: `:.5` ist ein halber, ohne Angabe ein ganzer. `-:1` ist eine Pause.
- Zuerst erklingt ein Viertel der Noten (mindestens vier), dann gut die Hälfte, dann alles. Das Erkennbare gehört also an den Anfang. Nur ein kurzes Motiv nehmen, 10 bis 30 Noten.
- Eine falsch geschriebene Note bricht das Spiel ab. Probehören in der Konsole: `Ton.init();Ton.melodie('E4 E4 F4 G4',132)`

- Nur Stücke aufschreiben, die gemeinfrei sind. Noten geschützter Lieder gehören nicht ins Projekt, auch keine Ausschnitte. Klassik ist bewusst nicht mehr dabei.
- Die Klangfarbe steht in `KLANG` am Ende von `lieder2.js`, die Farben selbst in `FARBE` in `ton.js`. Ohne Eintrag spielt das Klavier.
- Prüfen: `node tests/lieder.js`, mit `--liste` samt Dauer und Tonumfang.

Was in `LIEDER` steht, spielen auch der Gaming-Abend und 18+. Nur für den Gaming-Abend ist `LIEDERG`, nur für 18+ stehen zwei in `DATEN18.lieder` in `heiss.js`.

**Aktuelle Hits:** nicht nachspielen, sondern als Datei in den Ordner «Musik» neben dem Programm legen, siehe «Eigene Musik» in `AUFBAU.md`.

## 5. Item

Beispiel «Trostpflaster»: 150 Punkte, aber nur für den letzten Platz.
1. `vorgaben.js`, in `ITEMS`. `art` ist `ich` (hilft euch) oder `du` (trifft andere), `fin:1` heisst: geht auch im Finale. `wann` ist der Tipp am Handy. Angriffe brauchen dazu `o` («friert euch ein!») und `rat` für das getroffene Team. `freund:1` heisst: zielt auf ein anderes Team, ist aber kein Angriff. `sel` unter 1 macht es beim Nachschub seltener. Der Schalter in den Einstellungen entsteht von allein.
```js
 trost:{n:'Trostpflaster',i:sy('herz'),art:'ich',t:'150 Punkte, aber nur für den letzten Platz.',wann:'Sobald ihr hinten liegt.'},
```
2. `chaos.js`, in `itemGrund()` vor dem letzten `return''`: Wann geht es nicht? Der Text erscheint auf dem Handy.
```js
if(id==='trost'&&G.teams.some(x=>x.p<t.p))return'Nur für den letzten Platz';
```
3. `chaos.js`, in `einsetzen()`: vorne im Objekt `sagt` der Satz für den Fernseher, danach die Wirkung als eigene Zeile vor ` else if(id==='los')`. Wirkt es, bis es gebraucht wird, reicht die Kennung in der Liste davor und in der bei «Ist schon aktiv». Angriffe kommen stattdessen in `trifft()`, damit Schild, Spiegel und Schonzeit gelten.
```js
trost:`${w} klebt sich ein Trostpflaster auf.`,
```
```js
 else if(id==='trost')punkte(i,150,{ohneJ:1});
```
4. Weiter unten in `einsetzen()` der Klang, neben `schild:S.ding`: `trost:S.ding`. Ohne Eintrag macht es «plopp».

Wirkt ein Item nur auf Handys, gehört die Kennung in `HANDYI`. Items der Art `du` treffen nur Teams mit Handy, ausser sie stehen in `PCITEM`. Warum ein Team gerade nicht geht, sagt `zielGrund()`. Wie lange ein Angriff dauert, steht in `ITEMREGEL` in `vorgaben.js`. Ein neuer Effekt auf dem Handy kommt in `BOESE` und `boesTakt()` in `telefon.js`. Er muss Buzzern, Auswählen, Tippen und Zeichnen schwerer machen, blosse Optik genügt nicht. Ausprobieren: «Items ansehen» auf der Startseite. Dauerhafte Wirkungen in `fxT(i)` speichern, in `badges()` und `itemStand()` anzeigen. Was es ungefähr bringt, rechnet `node tests/items.js` vor: Ein Item soll um die 100 Punkte wert sein. Dazu eine Prüfung in `tests/regeln.js`.

## 6. Zufallsereignis

Drei Stellen. Fehlt das Gewicht in `EVW`, stürzt die Auswahl ab. Beispiel «Losbude»:
1. `vorgaben.js`, in `EREIG`:
```js
 losbude:{n:'Losbude',i:'🎪',t:'Ein zufälliges Team bekommt 100 Punkte.'},
```
2. `chaos.js`, in `EVW`: das Gewicht. 3 ist häufig, 1 selten, 0 heisst «passt gerade nicht». `a.d` ist der Abstand zwischen erstem und letztem Platz, `a.h` die Aufholhilfe.
```js
 losbude:()=>1.2,
```
3. `chaos.js`, in `zufall()` vor ` else if(k==='jackpot')`. `T` ist die Zahl der Teams, `E` und `L` sind die Namen des ersten und letzten Platzes. Hilft das Ereignis Teams, die hinten liegen, dann allen aus `hintere(a)`:
```js
 else if(k==='losbude'){const i=Math.random()*T|0;await evKarte(k,`Das Los fällt auf ${tn(i)}: 100 Punkte!`,'orange');punkte(i,100,{ohneJ:1});S.kasse()}
```
Gilt die Wirkung für das ganze Spiel, `faktor[i]` erhöhen oder ein Feld in `regel` setzen. Beides räumt die Show selbst auf. Abgerechnet wird in `abrechnen()`.
Ausprobieren: am Handy als Game Master «Ereignis vor dem nächsten Spiel», oder in der Konsole `evWunsch='losbude'`.

## 7. Einstellung

Nur `vorgaben.js` und die Stelle, an der sie wirkt. PC, Handy des Game Masters und Speichern gehen von allein. Beispiel: Bedenkzeit nach dem Buzzern.
1. In `OPT0` der Standard: `denkzeit:5`
2. In `OPTS` bei der passenden Gruppe. `v` sind Paare aus Wert und Text, `h` die Hilfe, `wenn:'items'` zeigt sie nur, falls Items an sind:
```js
  {k:'denkzeit',n:'Zeit nach dem Buzzern',v:[[5,'5 Sekunden'],[10,'10 Sekunden'],[20,'20 Sekunden']],h:'So lange darf man überlegen, bevor die Lösung kommt.'},
```
3. Verwenden, hier in `lautAntwort()` in `runde.js`: `uhr(LAUT,` wird zu
```js
uhr(opt('denkzeit'),
```
Der Standard muss genau einem Wert in `v` entsprechen, Zahl oder Text. Soll ein Spielstil sie verändern, auch in `STILE` eintragen. Gilt sie für den PC statt für die Show (wie Effekte und Musik), gehört sie in `AMGERAET` und braucht in `setze()` eine Zeile, die sie anwendet. `vorgaben.js` läuft auch auf dem Handy, darum dort nur Daten.

## 8. Minispiel

In `neu2.js`, in `Object.assign(mini,{…})` nach `merk` (dort ein Komma ergänzen). Damit gibt es das Spiel in der Spielhölle, im Zwischenspiel und einzeln unter der Kennung `mi_haelfte`.
```js
 haelfte:{n:'Halbe Sache',r:'Ein Balken füllt sich, immer schneller. Drückt genau bei der Hälfte. Die kleinste Abweichung gewinnt.',async f(){const w=G.teams.map(()=>null),v=4+Math.random()*4;let x=0;
  buehne(`<h2>Stoppt bei der Hälfte!</h2><div class="box"><div id="hb" style="width:100%;height:100%;background:var(--gelb);transform:scaleX(0);transform-origin:left"></div></div>${pads()}`,'petrol');await weiter('Start');S.start();
  await bilder(t=>{x=Math.min(100,v*t*t);$('#hb').style.transform=`scaleX(${x/100})`;return x>=100&&t>10/Math.sqrt(v)+Verzug.sek()||!w.includes(null)},(i,t)=>{const y=v*t*t;if(w[i]!==null||t<0||y>=100)return;w[i]=y;S.klick();pv(i,'Gestoppt',1)});
  S.wirbel(1);await sleep(1100);w.forEach((y,i)=>pv(i,y===null?'zu spät':Math.round(y)+' %'));preise(w.map(y=>y===null?null:Math.abs(y-50)))}}
```
- `pads()` zeigt die Tasten der Teams, `pv(i,text,1)` beschriftet eine und legt sie still.
- `bilder(schritt,taste)`: `schritt(sekunden)` liefert `true` am Ende, `taste(i,t,d)` kommt bei jedem Druck, am Handy oder an der Tastatur. `t` ist der Moment, den die Person **gesehen** hat, er kann vor der Zeit in `schritt` liegen. Darum mit `t` werten und nicht mit einer Variablen von jetzt. Verschwindet etwas oder ist die Zeit um, noch `Verzug.sek()` auf späte Drücke warten. «Wer drückt zuerst» immer mit `schnellster()`. Mehr unter «Verzögerung ausgleichen» in `AUFBAU.md`.
- `preise(werte)` verteilt je nach Teamzahl 300, 200 und 100 Punkte. Der kleinste Wert gewinnt, mit `preise(werte,'gross')` der grösste. `null` heisst: nicht gewertet.
- Vorspann und das letzte `weiter()` macht die Spielhölle. Braucht es zwingend Handys, `h:1` ergänzen.
- **Alle gegen den Ersten** (`show/gegen.js`): `g:1` am Minispiel macht es mit der Einstellung `gegen` abschaltbar. `const e=await gegenAuf('Text für den Ersten','Text für die anderen')` bestimmt das führende Team (oder lost), sagt es an und schickt beide Rollen auf die Handys. Am Schluss `await gegenEnde(e,hatDerErsteGewonnen,leistung)` statt `preise()`. Die reinen Regeln gehören ohne Bild und Ton in `show/gegenregeln.js`, damit `node tests/gegen.js` nachrechnen kann, ob der Erste mit 2 bis 10 Teams in 40 bis 50 von 100 Spielen gewinnt.
- Kommt es auf den Moment an, den zweiten Parameter der Taste auswerten: `(i,alt=0)` in `schleife()` ist das Alter des Drucks in Sekunden Spielzeit. `bilder()` liefert die Zeit des Drucks.
- Eigene Namen: `miniG` in `gaming.js` und `mini18` in `heiss.js`, beides freiwillig.

## 9. Arena-Spiel

In `neu2.js` nach der Funktion `hagel`. Das Feld misst `AW` × `AH` (480 × 270) Punkte.
```js
// Schwebebahn: Ein Druck hebt die Gondel an. Wer oben oder unten anstösst, ist raus
async function schwebebahn(){const T=G.teams.length,b=AW/T;buehne(`<canvas class="arena" width="${AW}" height="${AH}" role="img" aria-label="Spielfeld Schwebebahn"></canvas>${pads()}`,'nacht');const x=feld(),F=G.teams.map(()=>({y:AH/2,v:0,tot:0}));let t=0;
 const mal=()=>{x.fillStyle='#07071a';x.fillRect(0,0,AW,AH);F.forEach((f,i)=>{x.fillStyle=i%2?'#0f0f30':'#14143c';x.fillRect(i*b,0,b,AH);x.fillStyle='#e3125f';x.fillRect(i*b,0,b,5);x.fillRect(i*b,AH-5,b,5);x.globalAlpha=f.tot?.35:1;x.fillStyle=tf(i);x.fillRect((i+.5)*b-14,f.y-9,28,18);x.globalAlpha=1;schrift(x,G.teams[i].k,(i+.5)*b,f.y+5,16)})};
 wo('Schwebebahn');await los321(x,mal);Ton.musik('tempo');
 await schleife(16,()=>{t++;F.forEach((f,i)=>{if(f.tot)return;f.v+=L3(.1,.14,.18)+t*.0001;f.y+=f.v;if(f.y<14||f.y>AH-14){f.tot=t;S.aus(i);pv(i,(t*.016).toFixed(1)+' s',1)}});const a=F.filter(f=>!f.tot).length;return a===0||(a===1&&T>1)||t>3700},mal,i=>{if(!F[i].tot){F[i].v=-2.6;S.huepf(i)}});
 Ton.musik(null);F.forEach((f,i)=>{if(!f.tot)pv(i,'Schwebt noch')});await sleep(600);preise(F.map(f=>f.tot||t+1),'gross')}
```
Danach ans **Ende** der Liste, hinter das bestehende `ARENA.push(…)`. Die Kennung ist die Platznummer (`ar_0`, `ar_1` …), und gespeicherte Programme verweisen darauf.
```js
ARENA.push({n:'Schwebebahn',f:schwebebahn,r:'Eure Gondel sinkt. Jeder Druck hebt sie an. Wer oben oder unten anstösst, ist raus. Wer am längsten schwebt, gewinnt.',h:'Achtung: Die Gondeln sind schwerer.'});
```
- Kommt es auf den Augenblick an, `spulen(16,{F,merke,stelle,schritt,mal,taste})` statt `schleife()` nehmen: Es gleicht ein verspätetes Bild aus. Vorbild ist `hagel()`. `merke()` kopiert den ganzen Zustand (`merkL(liste)`), `stelle(s)` stellt ihn zurück (`stellL`). In `schritt()` Zufall nur mit `wurf()`, Klänge und `pv()` nur in `ereignis(()=>…)`, gezeichnet wird `sicht(F)`.
- `schleife(16,schritt,mal,taste)`: `schritt()` rechnet 16 Millisekunden weiter und liefert `true` am Ende, `mal()` zeichnet.
- `L3(a,b,c)` wählt je nach Schwierigkeit. `h` ist die Zusatzregel für «Schwer» und «Albtraum».

## 10. Ganz neues Spiel

Beispiel «Mehr oder weniger»: Zwei Dinge, eines ist grösser. Es läuft mit und ohne Handys und hat Uhr, Punkte und Auflösung.

**Fragen**, neuer Topf unten in `daten4.js`:
```js
/* Mehr oder weniger: Frage | erstes | zweites | was stimmt (1 oder 2) | Zusatz */
DATEN.mehr=zeilen(`
Was ist höher?|Eiffelturm|Freiheitsstatue|1|330 Meter gegen 93, mit Sockel.
Welcher Tunnel ist länger?|Eurotunnel|Gotthard-Basistunnel|2|57 Kilometer gegen gut 50.
Wer hat mehr Knochen?|Ein Baby|Ein Erwachsener|1|Rund 300 gegen 206. Viele wachsen zusammen.
Was hat mehr Tasten?|Klavier|Computertastatur|2|Ein Klavier hat 88, eine volle Tastatur gut 100.
Was dauert auf der Venus länger?|Eine Drehung um sich selbst|Eine Runde um die Sonne|1|243 gegen 225 Erdentage.
`,(q,a,b,c,fact)=>({q,o:[a,b],c:c-1,fact}));
```
Damit die Prüfung den neuen Topf kennt, in `tests/fragen.js` bei `FORM`:
```js
  mehr: { haupt: 'q', min: 5, felder: { q: 'frage', o: 'antwort[2]', c: 'platz', fact: 'zusatz' } },
```
**Spiel**, zum Beispiel unten in `neu.js`:
```js
/* Mehr oder weniger: zwei Antworten, eine stimmt */
async function mehrOderWeniger(){const fr=zieh('mehr',N(5,8,10)),n=fr.length;
 for(let r=0;r<n;r++){const f=fr[r];zaehl(r+1,n);Ton.musik('tempo');
  buehne(`<div class="card"><p class="cat">${esc(aktuell.n)}</p><p class="q">${esc(f.q)}</p></div>`,['orange','petrol'][r%2]);
  // Zeit um: Der Knopf ist gesperrt, bis alle gewählt haben. Darum hier zuerst freigeben
  const u=uhr(mitPC(20),()=>{const b=$('#ctl .p');if(b){b.disabled=false;b.click()}});
  const w=await alleWaehlen(f.o);u.weg();Ton.musik(null);
  S.wirbel(1);await sleep(1100);S.auf();
  add(`<div class="card reveal"><p class="ans">${esc(f.o[f.c])}</p><p class="fact">${esc(f.fact)}</p></div>`);
  const gut=G.teams.map((_,i)=>i).filter(i=>w[i]===f.c);
  gut.forEach(i=>{punkte(i,100,{still:1});stat(i,'ok')});
  if(gut.length){S.gut();konfetti(40)}else S.mies();
  add(`<p class="fact"><b>${gut.length?`Richtig: ${namen(gut)}`:'Alle daneben!'}</b></p>`);
  await weiter(r<n-1?'Weiter':'Fertig')}}
```
`w[i]` ist die Nummer der Antwort von Team i, `null` ohne Antwort. Die Knöpfe auf dem Handy liest `handy.js` aus der `.vote`, die `alleWaehlen()` baut. Das klappt nur, solange der Hauptknopf einen Text aus `EING` trägt, zum Beispiel «Auflösen».

**Anmelden:**

| Was | Wo | Pflicht? |
| --- | --- | --- |
| Name, Farbe, Regeln | `SPIELE` in `start.js`, vor `eure` | ja |
| Bild, Feld 120 × 120 | `BILD` in `show/bilder.js` für den normalen Look, `ico` in `werkzeuge/zeichnen/spielbilder.js` für die anderen, dann `node werkzeuge/zeichnen/bogen.js --nur spiele` | ja |
| Standardprogramm | `WAHL` in `start.js`, für 18+ `WAHL18` (`heiss.js`), für den Gaming-Abend `MIXL.games` (`optionen.js`) | ja, hier oder in `MIXL` |
| Spielmischung «Mitmachen», «Nur Quiz», «Bild und Ton» | `MIXL` in `optionen.js` | ja, hier oder in `WAHL` |
| Bildhilfe im Vorspann | `BEDIEN` in `regeltexte.js`: was man tut, dann wer spielt. Die Wörter stehen in `BEDART` und `BEDWER` | ja |
| Geschätzte Dauer | `DAUER` in `optionen.js`: Runden bei kurz, normal und Omega, Sekunden pro Runde, `1` wenn jedes Team einzeln dran ist | ja |
| Regeln, wenn alle Handys haben | `RG` in `handy.js`, Text wie `r` | nur wenn sie anders lauten |
| Name und Regeln der Editionen | `HG` in `gaming.js`, `H18` in `heiss.js` | freiwillig |
| Anleitung | `LIESMICH.txt`, `CHANGELOG.md` | ja |
```js
{id:'mehr',n:'Mehr oder weniger',g:'orange',f:mehrOderWeniger,r:['Zwei Dinge, eine Frage. Welches ist grösser, länger oder schwerer?','Jedes Team wählt verdeckt, bevor die Uhr abläuft.','Pro Treffer 100 Punkte.']},
```
```js
 mehr:`<path d="M10 100L110 64" stroke="#2b0f1e" stroke-width="9" stroke-linecap="round"/><path d="M60 82l16 30H44z" fill="#2b0f1e"/><circle cx="28" cy="66" r="22" fill="#e4264f"/><circle cx="94" cy="50" r="13" fill="#ffc93c"/>`,
```
```js
mehr:{n:'Noob oder Pro'}
```
- `g` ist die Bühnenfarbe: `orange`, `petrol`, `beere`, `gelb`, `pink` oder `nacht`. `k` ist ein Kurzname fürs Rad.
- Ist jedes Team einzeln dran, die Rundenzahl mit `jeTeam(1,2,3)` bestimmen. Bei zehn Teams würde es sonst ewig dauern.
- Punkte in `tests/balance.js` nachtragen. Der Vorsprung des besten Teams soll etwa gleich gross sein wie in den anderen Spielen.
- `handy:3` heisst: nur mit Handys und mindestens drei Teams. `nur:'heiss'` beschränkt auf 18+, solche Spiele gehören in `NUR18`.
- Eigene Datei statt `neu.js`? Flach in `show/` ablegen und in `index.html` nach `show.js` und `spiele.js`, aber vor `start.js` laden.

**Lieber schnelle Finger?** Mit `handyRunde()` zählt die Zeit, und Tipps im Team gehen automatisch. Nur aufrufen, wenn `mitH()` stimmt, sonst `alleWaehlen()`. `an()` prüft die Eingabe und liefert `true`, wenn das Team fertig ist:
```js
const k='me'+nr(),w=G.teams.map(()=>null);
await handyRunde({sek:15,richtig:f.c,feld:i=>({art:'abcd',k,q:f.q,l:f.o,v:w[i]??-1}),an(i,m,fertig,rest){if(fertig||m.t!=='abcd'||!f.o[m.v])return false;w[i]=m.v;return true}});
```
`rest` ist die Restzeit von 1 bis 0. `richtig` braucht der Spickzettel. Mit `kurz:1` dauert das 3-2-1 nur eine Sekunde, und Angriffe treffen höchstens eine Frage. **Buzzern** geht mit einer Zeile: `await raten({sek:25,musik:'tempo',wert:()=>200,ans:f.a,fact:f.fact});` Wer falsch liegt, ist raus, die anderen raten weiter. Mehr dazu in AUFBAU.md.

## 11. Klang und Musik

Alles entsteht in `ton.js` live, Audiodateien gibt es nicht. Ein Klang ist eine Funktion im Objekt `S`:
```js
  tada(){tone(523,0,.15,{type:'square',v:.15,cut:2500});tone(784,.15,.5,{type:'square',v:.15,cut:2500});noise(.15,.3,{f:6000,type:'highpass',v:.1})},
```
`tone(Hertz, Start, Dauer, {…})` und `noise(Start, Dauer, {…})`, Zeiten in Sekunden. `v` ist die Lautstärke, `to` die Zielfrequenz, `cut` dämpft die Höhen. Aufruf im Spiel: `S.tada()`. Ein unbekannter Name bleibt stumm und meldet keinen Fehler.

Ein Musikstück ist ein Muster in `M`, Aufruf mit `Ton.musik('bar')`, stoppen mit `Ton.musik(null)`:
```js
  bar:{bpm:92,sw:.14,k:'x.......x.......',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',ak:[[45,m7],[38,m7],[43,d7],[48,M7]],b:Z('0 . . . 7 . . . 0 . . . 10 . 7 .'),c:'..x.....x.......',ci:'vibes',l:null},
```
- `k` Pauke, `s` Snare, `h` Hi-Hat, `c` Akkorde: 16 Zeichen pro Takt, `x` ist ein Schlag, `o` bei Snare und Hi-Hat ein anderer.
- `ak`: pro Takt Grundton (MIDI, 45 ist A2) und Akkord (`m7`, `M7`, `d7`, `mol`, `dur`). `b`: Bass in Halbtönen über dem Grundton.
- `l`: eine Melodie pro Takt, wie der Bass geschrieben, mit Klang `li`. Die Klänge für `ci` und `li` stehen in `KL`.
- `bar18` und `barG` sind freiwillige Fassungen für 18+ und Gaming.

## 12. Neue Handy-Bedienung

Zuerst schauen, ob eine vorhandene reicht: `abcd`, `liste`, `wahl`, `zahl`, `text`, `wette`, `verteil`, `malen`, `leute`, `buzz`. Beispiel für eine neue: Daumen hoch oder runter.
1. `telefon.js`, in `ART`: das Bild. Wird nur neu gebaut, wenn sich `art` oder `k` ändert.
```js
 daumen:f=>`${fr(f)}<div class="opt zwei"><button class="o" data-dau="0">👎</button><button class="o" data-dau="1">👍</button></div><p class="st"></p>`,
```
2. In `FRISCH`: was sich ohne Neuaufbau ändert.
```js
 daumen(g){m.querySelectorAll('[data-dau]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.dau===g.v));$('.st').textContent=g.v>=0?'Gewählt. Ihr könnt noch wechseln.':''},
```
3. Im grossen `click`-Empfänger, neben `if(d.si!==undefined)`: schicken. `k` muss mit, sonst verwirft der PC alte Eingaben nicht.
```js
 if(d.dau!==undefined){send({t:'daumen',k,v:+d.dau});vib(30);return}
```
4. Die Kennung in `EINGABE` eintragen: Dann schliessen sich Menü und Figur, das Handy vibriert, und «Noch zehn Sekunden!» erscheint.
5. Im Spiel:
```js
const k='da'+nr(),w=G.teams.map(()=>-1);
await handyRunde({sek:20,feld:i=>({art:'daumen',k,q:f.q,v:w[i]}),an(i,m){if(m.t!=='daumen'||![0,1].includes(m.v))return false;w[i]=m.v;return true}});
```
6. In `tests/bots.js` im `switch` einen Fall ergänzen, damit die virtuellen Handys sie bedienen.

Bei mehreren Handys gilt so der letzte Tipp. Soll das Team gemeinsam einloggen, braucht es `TIPP` und `tippen` in `handy.js` und den Tipp-Zweig im `click`-Empfänger. Soll die Bedienung aus der Bühne entstehen statt aus `handyRunde()`, kommt ein Zweig in `roh()` dazu, und `nachricht()` muss die Antwort annehmen.

## 13. Regeltexte

Massstab: Wer die Show zum ersten Mal sieht, weiss nach acht Sekunden, was er womit tun muss und wofür es Punkte gibt. Aufbau: ein Satz Ziel, dann was man tut, dann die Punkte. Kurze Sätze, und jede Zahl stimmt mit dem Code überein.

| Text | Wo |
| --- | --- |
| Spiel, allgemein und ohne Handys | `r` in `SPIELE`, `start.js` |
| Spiel, wenn alle Teams ein Handy haben | `RG` in `handy.js`, geht vor |
| Gaming-Abend, 18+ | `HG` in `gaming.js`, `H18` und `NUR18` in `heiss.js` |
| Minispiel, Arena-Spiel | `MINIR` und `ARENAR` in `regeltexte.js`. Sie überschreiben `r` in `mini` und `ARENA` |
| Bildhilfe im Vorspann | `BEDIEN` in `regeltexte.js` |

- Den Satz über falsches Buzzern nie neu schreiben, sondern `FL` nehmen. Er muss mit «Falsch kostet» beginnen: Ohne Strafpunkte ersetzt ihn `regelText()`.
- Regeln einer Zeile werden am Handy zu nummerierten Punkten. Texte von Minispielen zerlegt das Handy in Sätze.

## 14. Proberunde

Neue Spiele haben sie von allein. Ein Spiel muss dafür nur drei Dinge einhalten:

1. **Zu Beginn jeder Runde `zaehl(runde, von)` rufen**, oder `wo()` mit «2 von 5» oder «noch 11 …». Daran erkennt die Probe, dass die erste Runde vorbei ist. Es muss im Ablauf des Spiels stehen und nicht in einem Zeitgeber.
2. **`ABBR` durchlassen** und in `off()` oder `finally` aufräumen, wie für «Spiel beenden».
3. **Nichts ausserhalb von `G` verändern.** Wer sich doch etwas merkt, zum Beispiel einen eigenen Stapel, trägt es in `proberunde.js` ein: `PROBMERK.push([()=>[...meinTopf],v=>meinTopf=v])`. Punkte nie mit `setTimeout` verbuchen, sie kämen sonst nach der Probe an.

Abweichungen stehen in `PROBEN` oder als `probe:{…}` am Spiel in `SPIELE`: `bis` (letzter Schritt, der noch dazugehört), `sek` (keine Uhr läuft länger), `max` (Sekunden im Ganzen), `danach` (Satz für die Seite nach der Probe), `f` (ein anderes Spiel statt des echten).

Prüfen: `node tests/browser.js --regeln probealle_KENNUNG`. Neue Spiele sind automatisch dabei.

## Checkliste vor dem Pull Request

- [ ] Fakten geprüft, Deutsch mit ss und «Guillemets»
- [ ] `node tests/pruefe.js`: Schreibfehler, doppelte Namen, Fotos
- [ ] `node tests/fragen.js` und `node tests/pakete.js`: alle Fragen, Listen und Melodien
- [ ] `node tests/lieder.js`: Melodien und Dateinamen eigener Songs
- [ ] `node tests/spiele.js`: Spiele, Items, Ereignisse und Einstellungen vollständig angemeldet
- [ ] `node tests/browser.js --spiele mehr`: spielt es im echten Browser durch
- [ ] Einmal **mit** Handys gespielt, am besten mit zwei in einem Team
- [ ] Einmal **ohne** Handys gespielt, nur mit Maus und Tastatur
- [ ] Uhr ablaufen lassen, Fenster während der Uhr öffnen, Spiel mit Esc abbrechen
- [ ] Neues Extra lässt sich in den Einstellungen abschalten
- [ ] `CHANGELOG.md` und bei Sichtbarem `LIESMICH.txt` nachgeführt
- [ ] Neue Version? Dann `VERSION` und dazu gleich `STAND` in `vorgaben.js`
- [ ] Eigener Zweig, nie direkt auf `main`

## Neues Symbol

1. In `werkzeuge/zeichnen/symbole.js` hinten anhängen: Teile auf 120 × 120, jedes mit Farbname, Pfad und Art. Farbnamen stehen in `material.js`, dort hat jeder Look seine eigenen Töne.
2. Für den normalen Look dasselbe Symbol in `werkzeuge/zeichnen/studio/` eigens zeichnen, im Strich von `vorbild.js`. Ohne eigene Zeichnung dient die Vorlage von oben.
3. `node werkzeuge/zeichnen/bogen.js` rendert die Bögen aller Looks und schreibt `show/plaetze.js`.
4. Im Code `sy('name')` verwenden, in Texten fürs Handy `:name:`.

## Neuer Look

1. Farben und Material in `werkzeuge/zeichnen/material.js` ergänzen, danach Kulisse, Arena und Maskottchen in den Skripten daneben. Alle Skripte nehmen den Namen des Looks als Argument.
2. In `LOOKS` und `HELD` in `show/symbole.js` eintragen, dazu `ARF` in `arenabild.js` und `RADK` in `start.js`.
3. Kleid in `show/looks.css` schreiben: Bilder, Farbwelten `.g-…`, Karten, Knöpfe, Handy.
4. `node tests/browser.js --look name` spielt alles in diesem Look durch.
