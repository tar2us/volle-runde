# So funktioniert Volle Runde innen

Für alle, die am Code arbeiten. Kochrezepte stehen in [ERWEITERN.md](ERWEITERN.md), die Dateiliste in [CLAUDE.md](../CLAUDE.md).

## Datenfluss

```mermaid
flowchart LR
  PC["PC: index.html<br>rechnet alles, zeigt die Bühne"] <-->|"/ws/show"| S["server.py<br>reicht nur weiter"]
  S <-->|"/ws/handy"| H1["Handy: handy.html"]
  S <-->|"/ws/handy"| H2["Handy: handy.html"]
```

Der PC ist der Chef: Punkte, Fragen und Regeln leben nur in seinem Browser. Der Server kennt kein Spiel, er liefert Dateien und reicht Nachrichten weiter. Das Handy zeichnet, was der PC schickt, und meldet Tipper zurück. Der PC prüft jede Eingabe nochmals.

- `/` liefert am PC selbst (`localhost`) `index.html`, allen anderen `handy.html`. Auch `/ws/show` geht nur von dort.
- Ausgeliefert werden nur `.html`, `.js`, `.css` direkt aus `show/`, `.webp` aus `show/bilder/` und `.js` aus `show/fragen/`. Unterordner gehen sonst nicht.
- Höchstens 60 Handys, 200 000 Bytes pro Nachricht. `/info` nennt die Adressen im WLAN für den QR-Code.
- **Eigene Musik:** Beim Start legt der Server den Ordner `Musik` an, neben `server.py` oder neben dem fertigen Programm. `/musik` nennt, was darin liegt, `/musik/<Dateiname>` liefert einen Song, auch in Bereichen (`Range`). `POST /musik/oeffnen` öffnet den Ordner auf dem PC. Alles nur für den PC selbst und nur für die eigene Seite, nie für Handys. Geliefert wird nur, was in der Liste steht: `.mp3`, `.m4a`, `.ogg`, `.wav`, ohne Unterordner und Verknüpfungen. Der Ordner steht in `.gitignore`.
- `eigene.js` liest daraus: `eigenListe()` holt die Liste, `eigenName()` macht aus dem Dateinamen Titel und Interpret, `eigenLade()` entschlüsselt den Anfang, überspringt Stille, misst die Lautstärke und behält 20 Sekunden. `Ton.platte()` spielt sie ab. Unlesbare Dateien merkt sich `EIGEN.kaputt` mit Grund. Welche Lieder ein Spiel bekommt, entscheidet `ohrWahl()` nach der Einstellung `lied`.
- Beide Seiten schicken alle paar Sekunden `p`. Als Antwort kommt `p`, oder `x`, wenn die Show fehlt.

**Server und PC** (Hülle um jede Nachricht):

| Richtung | Nachricht | Bedeutung |
| --- | --- | --- |
| Server → PC | `{id, ev:'da'}`, `{id, ev:'weg'}` | Handy gekommen oder gegangen |
| Server → PC | `{ev:'ersetzt'}` | Die Show läuft jetzt in einem anderen Fenster. Dieses verstummt mit `Ton.schluss()` |
| Server → PC | `{id, m}` | Nachricht `m` von Handy `id` |
| PC → Server | `{an, m}` | Nachricht `m` an Handy `an` |

**PC → Handy** (das `m`):

| Felder | Bedeutung |
| --- | --- |
| `wer`, `stand` | Wer bist du? Das Handy meldet Team, Name und Figur. Passt `stand` nicht zu seiner Version, lädt es sich neu |
| `m`, `gm`, `teams`, `ich`, `feld`, `tasche`, `stop`, `wo`, `knapp`, `cd`, `fluche`, `fern`, `regie`, manchmal `bild` | Der ganze Zustand für dieses Handy. `feld` ist der Bildschirm, `tasche` sind die Items, `cd` ist das 3-2-1 vor der Auflösung, `fluche` sind die verfluchten Teams, `fern` und `regie` hat nur der Game Master |
| `probe` | Proberunde: Knopf zum Wünschen oder das Band, siehe [Proberunde](#proberunde) |
| `pi` | Zeitmessung, das Handy antwortet sofort mit `po` |
| `st` | Striche vom Mitmalen: `{k, s}` mit `v`, oder `leer`, `zur`, `alles` |
| `fx` | Item eines anderen Teams: `{k, ms, von}`, beim Magneten auch `weg`. `effekt()` in `telefon.js` macht daraus Störungen, die Buzzern, Wählen, Tippen und Zeichnen erschweren |

**Handy → PC**, unterschieden durch `t`. `k` ist die Kennung der Runde, `ab:1` heisst «abgeschickt»:

| `t` | Felder | Bedeutung |
| --- | --- | --- |
| `team`, `fig`, `name` | `f, n, z` / `z` / `n` | Team mit Name und Figur, neue Figur, Teamname in der Einrichtung |
| `b` | `z, v` | Buzzer. `z`: Uhr des Handys beim Drücken, `v`: -1 links, 1 rechts, nur bei zwei Knöpfen |
| `po` | `n, h` | Zeitmessung: ohne `n` die Anmeldung, sonst die Antwort auf `pi` mit der Uhr `h` |
| `abcd`, `liste`, `wahl`, `leute`, `simon` | `k, v` | Nummer der Auswahl |
| `wette` | `k, v, e` | Auswahl mit Einsatz |
| `tipp`, `fix` | `k, v` (oder `e`) / `k` | Tipp im Team, für das Team einloggen |
| `text`, `zahl`, `regler` | `k, v, ab` | Text, Schätzung, Einsatz |
| `vert`, `sort`, `zaehl` | `k, v, ab` / `k, l, ab` / `k, d, ab` | Jetons, Reihenfolge, plus oder minus eins |
| `mal` | `k` und `s`, `leer`, `zur`, `tausch` oder `fer` | Zeichnen |
| `feld`, `ctl` | `k, f` / `k, n, l` | Feld auf der Bühne, Knopf der Bedienleiste |
| `laut` | `v` | Nach dem Buzzern: `gesagt`, dann `ja` oder `nein` |
| `knopf` | `k` | Einführung: «Ich bin da!», «Verstanden» |
| `nein`, `erw` | / `f` | Wort der Tickenden Bombe ablehnen, ein verfluchtes Team erwischt |
| `probe` | | Proberunde wünschen, nochmals schicken nimmt den Wunsch zurück |
| `fxaus` | | Der Angriff ist vorbei, die Schonzeit beginnt (`angriffAus()`) |
| `item`, `emo`, `stopp` | `id, z` / `v` / | Item, Emoji, Stimme fürs Beenden |
| `gm` | `an, auto, n` | Game Master werden oder abgeben |
| `set`, `pkt`, `ton`, `ed`, `look`, `regeln`, `fuer`, `ev`, `geb`, `ende`, `f` | `k, v` / `f, d` / `k` / `v` / / `f` / `k` / `f` / `v` / `n, l` | nur Game Master: Einstellung, Punkte, Ton, Edition, Regeln zeigen, für ein Team tippen, Ereignis bestellen, Item schenken, beenden, Knopf drücken |

## Der Zustand

**`G`** ist der Spielstand und wird als Ganzes gespeichert:

- `phase`: `start`, `show` oder `ende`. `laenge`: `kurz`, `normal` oder `omega`. `modus`: `normal` oder `heiss` (18+). Der Look gehört zum PC und nicht zur Show, er steht unter `vr_look` im Browser.
- `modi`, `modi18`: gewählte Spiele, normal und 18+. `fertig`, `fertig18`: schon gespielte.
- `opt`: geänderte Einstellungen. Lesen immer mit `opt('name')`, das kennt auch die Vorgaben aus `OPT0`.
- `sicher`: Sicherung vor dem laufenden Spiel. `naechst`, `platz`, `insider`, `evAlt`, `evPause`: Kleinkram für den Ablauf.
- `teams[i]`: `n` Name, `p` Punkte, `k` Taste (vergibt `tasten()` aus dem Namen, `kf` heisst von Hand gewählt), `f` Farbe, `fig` Figuren, `jk` Joker im Vorrat, `it` Items, `fx` laufende Wirkungen, `s` Statistik für die Auszeichnungen.

`i` ist die Platznummer eines Teams in `G.teams`, `f` die Farbe von 0 bis 9 (`FARBEN`, höchstens `MAXT` Teams). **Handys kennen Teams nur als `f`**, die Show rechnet mit `i`.

**`H`** ist die Schnittstelle zu den Handys. Bis `handy.js` geladen ist, ist `H` `null`, danach immer da, auch ohne ein einziges Handy. Ob Handys mitspielen, sagen `mitH()` (jedes Team hat eines) und `hDa(i)` (Team i hat eines). Was ein Spiel setzt:

| Feld | Wofür |
| --- | --- |
| `H.spiel` | eigene Bildschirme: `feld(i,id)` und `an(i,m,id)`, freiwillig `solo`, `blatt`, `richtig`, `pruef`. `handyRunde()` erledigt das |
| `H.lohn` | was das Erkennen gerade wert ist: `p` fürs Raten, `z` fürs Zeichnen oder Vorspielen. Setzt `fallend()` in `neu.js` |
| `H.text` | `{k, w}`: alle tippen einen Text, `w` sammelt pro Farbe |
| `H.geheim`, `H.solo` | Begriff nur für das Handy von Team i. `raten:1`: Die anderen buzzern derweil, `nb`: dieses Team rät mit |
| `H.laut` | Ein Team antwortet laut und prüft sich danach selbst, setzt `lautAntwort()` |
| `H.richtig`, `H.schaetz` | Lösung für den Spickzettel. Nach der Frage wieder `null` |

Nach einer Änderung an `H`, die man nicht auf der Bühne sieht: `H.neu()`.

## Ablauf eines Spiels

`show()` wechselt zwischen `studio()` und `spielen(id)`, bis das Finale kommt. `spielen()` macht der Reihe nach:

1. `sichern()` merkt sich Punkte, Joker und Items in `G.sicher`. `spielM` friert den Inhalt ein (`normal`, `gaming` oder `heiss`).
2. `jokerWahl()`: Das Spiel steht fest, alle setzen gleichzeitig und verdeckt. Mit `jwann: 'rad'` fragt `studio()` schon vor dem Drehen und legt das Ergebnis in `blindJ`.
3. `zufall()` spielt vielleicht ein Ereignis. Danach wird nochmals gesichert, und erst dann ist der Joker weg.
4. `vorspann()` in `proberunde.js`: Regeln aus `regelText()`, Bildhilfe aus `BEDIEN`, «Los gehts» und «Proberunde». Dann läuft `s.f()`, das eigentliche Spiel.
5. Aufräumen: Musik, Uhr, Tasten, `H`, `faktor`, `jokR`, `regel`. Das Spiel kommt in die Liste `fertig`.
6. `abrechnen()` (Kopfgeld, Bündnis, Nachschub), dann der Zwischenstand.

**Abbrechen:** Jede Wartestelle ist ein Versprechen aus `P((res,off)=>…)`. `abbruch()` hält alle an und wirft `ABBR`. Der Fehler wandert durch das Spiel bis zu `spielen()`, dort ist Schluss.

- `off(fn)` räumt auf, egal ob die Stelle fertig wird oder abgebrochen.
- `ABBR` nie verschlucken. Wer `catch` braucht, wirft ihn mit `if(e===ABBR)throw e` weiter. Sonst läuft das Spiel unsichtbar weiter. Zum Aufräumen genügt `finally`.
- Abbruch vor «Los gehts»: `zurueck()` stellt den alten Stand her, das Spiel bleibt offen. Danach gelten die Punkte bis dahin.
- «Nach dieser Runde» setzt `schlussNach`. Geprüft wird es in `zaehl(runde, von)`, darum ruft jedes Spiel das zu Beginn jeder Runde auf. Den Text «Runde 2 von 5» lesen auch «Spiel beenden» und die Regie.
- Lädt jemand mitten im Spiel neu, bietet die Startseite «Weiterspielen» an: gleicher Stand, das Spiel beginnt von vorne.

## Proberunde

`proberunde.js` spielt eine Runde des echten Spiels, ohne dass etwas zählt. Die Spiele wissen nichts davon.

1. `probeSichern()` merkt sich Teams, `used`, Joker, Sonderregeln und alles aus `PROBMERK`. Solange `PR.an` gesetzt ist, schreibt `store.set()` weder Spielstand noch gespielte Fragen. Wer mitten in der Probe neu lädt, hat also den Stand von vorher.
2. `s.f()` läuft mit Laufzeit «kurz», ohne Items, Joker und Sonderregeln. `wo()` hört mit: Meldet das Spiel über `zaehl()` die zweite Runde, wirft es `ABBR`. Zur Sicherheit endet jede Probe nach vier Minuten, Minispiele nach 30 Sekunden Drücken.
3. `probeRaeumen()` hält alles an, danach stellt die Funktion aus `probeSichern()` den alten Stand her. Dann kommt «Alles klar?».

- `zieh()` merkt sich Probefragen in `PR.gezogen`. Sie sind nicht verbraucht, kommen an diesem Abend aber erst wieder, wenn der Topf leer ist.
- Minispiele und Arena: Eine Hülle um `mini[k].f` und `ARENA[i].f` spielt die Probe, sobald im Vorspann neben «Los» «Kurz proben» gedrückt wurde. Darum geht es auch in Spielhölle, Arena und Zwischenspiel.
- Handys bekommen `probe`: `{l, n, g, du}` vor dem Spiel (Knopf, Stimmen, nötige Stimmen, eigener Wunsch), `{an:1}` währenddessen. Zurück kommt `{t:'probe'}`. Der Game Master startet allein, sonst zählt die Mehrheit wie beim Beenden.
- Einstellungen: `proberunde` (`knopf`, `auto`, `aus`) und `probemini`.

## Punkte

Alles geht durch `punkte(i, p, {still, ohneJ, schild})`. Zurück kommt, was wirklich gebucht wurde.

- **Plus:** `mitJ(i,p)` rechnet `p × (1 + faktor[i])`, dazu kommt der Joker aus `jokR[i]`, der Turbo verdoppelt. Alles zählt zusammen: Joker ×3 bringt 2, eine Goldene Runde 1, zusammen ×4. Der Joker hört auf, sobald sein Deckel erreicht ist (`jDeckel(m)`, Einstellungen `jd2`, `jd3`, `jd5`, 0 heisst ohne). Danach nehmen Robin Hood und der Taschendieb ihren Teil.
- **Minus:** mal `regel.minus` bei Hochspannung.
- `ohneJ:1` umgeht das alles, für Geschenke, Korrekturen und Ereignisse. Mit `schild:1` fängt der Schutzschild es ab. Eigene Fehler fängt er nie ab.
- `still:1` lässt den Münzklang weg, wenn mehrere Teams zugleich Punkte bekommen.
- Vor dem Buchen eine Zahl anzeigen? Mit `num(mitJ(i,p))`, sonst stimmt sie mit Joker nicht.
- `regel` hält Sonderregeln für genau ein Spiel: `dunkel`, `minus`, `robin`, `beute`, `kopf`, `bund`.
- Hilfe für Teams, die hinten liegen, geht immer an `hintere(a)`, die hintere Hälfte. Bekäme nur der letzte Platz etwas, würde es sich lohnen, absichtlich zurückzufallen.
- Minispiele zahlen über `preise()`, das Zwischenspiel setzt dafür `preisF=.5`.

## Einführung

`einfuehrung()` in `einfuehrung.js` läuft statt einer Show, mit denselben Teams und Einstellungen. Solange `uebung` gilt, speichert `save()` nichts, und `weiter()` drückt sich nach 14 Sekunden selbst.

- Jede Station ist eine `async`-Funktion in `STATIONEN`. `an()` blendet sie aus, wenn das Extra abgeschaltet ist, `m` ist der Satz für den Merkzettel.
- `sag(text, kurz, html)` zeigt das Maskottchen mit Sprechblase und wartet, bis jedes Team am Handy «Verstanden» tippt. `blase(text)` ändert nur die Sprechblase.
- Geübt wird mit den Bausteinen der Show: `uebFrage()` (Eingaberunde), `rateSchritt()`, `malRunde()`, `jokerWahl()`, `muhAlarm()`, `treppe()`.
- Überspringen ist ein normaler Abbruch mit `ABBR`, danach räumt `uebRaeumen()` auf.

## Finale: Kampf um die Krone

Alles in `krone.js`, das Aussehen in `finale.css`. Eine Runde: Einsatz (1 bis 3 Stufen), Frage, alle ziehen, dann wirken die Felder.

- `frage()` liefert `{ok, zeit}`. `zeit` läuft in `stoppuhr()` ab dem Moment, in dem die Antworten dastehen, `null` heisst keine Antwort. Am Handy zählt das Einloggen des Teams, abzüglich der gemessenen Netzverzögerung (`laufzeit()`). Teams ohne Handy stoppen mit ihrer Taste (`zeitTasten()`), danach gilt sie `KNACH` Sekunden lang.
- `zuege(zeit, f)` lässt zuerst alle ziehen, danach löst `felderAus()` die Felder aus: Raketen von oben nach unten, Geschenke, dann Bananen von unten nach oben. Stehen mehrere auf einem Feld, sagt `werLoest()`, wen es trifft: bei Rakete und Geschenk wer zuerst geantwortet hat, bei der Banane wer zuletzt. `stechen()` zeigt das auf der Tafel. Die anderen auf dem Feld gehen leer aus.
- `kette(i)` löst aus, was auf der Stufe liegt, und wieder, was dort liegt, wo man dann landet. Wer mit der Rakete auf einer Banane landet, löst sie also selbst aus, auch wenn dort schon jemand steht. Ein Feld verschwindet beim Auslösen, darum endet jede Kette. Ab zwei Wirkungen gibt es `kombo()`. Beim Buzzern zieht nur ein Team, dort reicht `zug(i, f)`.
- Neue Raketen und Bananen bringt `nachschub()`, nie drei Bananen hintereinander. Sind die Überraschungen aus (`ev` 0), gibt es keine Felder.
- Die Fälle stehen in `finale_feld_regel` und in `FELDFAELLE` in `tests/regeln.js`.
- Kronenfrage: `katWahl()` zeigt drei Kategorien aus `schwereKats()`, `schwereFrage()` zieht daraus immer Stufe 3, auch wenn sonst «leicht» eingestellt ist.
- `kpPasst()` macht die Schrift der Tafel (`#kp2`) mit `--z` nur so klein, dass sie nicht auf Treppe und Figuren steht. Nach jedem Einfügen in die Tafel aufrufen.

## Buzzern

Steht in `runde.js`. Falsch heisst: Nur dieses Team ist raus, die anderen raten mit der Restzeit weiter. Darum darf die Lösung nicht auf den Fernseher.

1. `buzzer()` wartet auf das schnellste Team. Bilder und Zeichnungen stehen danach still, solange `pausiert` gilt.
2. `lautAntwort()`: fünf Sekunden für die Antwort. Dann steht die Lösung auf dem Handy dieses Teams, und es urteilt selbst. Nach 30 Sekunden ohne Urteil gilt es als falsch. Das letzte Team ohne Konkurrenz sieht sie am Fernseher.
3. Richtig: Punkte. Falsch: halber Wert weg, weiter bei 1.

Hat das Team kein Handy, hilft ein Game Master ohne Team. Fehlt auch der, steht die Lösung am Fernseher, die Frage ist vorbei, und alle anderen bekommen 50 Punkte.

| Funktion | Wofür |
| --- | --- |
| `raten({ans, fact, wert, sek, …})` | ganze Frage samt Auflösung und «Weiter» |
| `rateSchritt({…})` | nur das Buzzern, das Spiel löst selbst auf. `lohn` und `strafe` ersetzen die Punkte, zum Beispiel durch Stufen |
| `countdown(sek, fn)` | das 3-2-1, wenn alle geantwortet haben |
| `mitNachschlag(teams)`, `uhrFuer(i, sek, fn)` | Extrazeit für ein Team |

## Wie der Handy-Bildschirm entsteht

Die meisten Spiele wissen nichts von Handys. `roh(i,id)` in `handy.js` schaut auf die Bühne und leitet ab, was Team i sieht. Der erste Treffer gewinnt:

1. Fenster offen: Pause. Einrichtung und Siegerehrung haben eigene Bilder.
2. `H.spiel`, `H.geheim`, `H.solo`, `H.text`
3. Läuft `druck()`, zum Beispiel in `buzzer()`: grosser Knopf
4. Sonst die Bühne, siehe Tabelle
5. Nichts davon: «Ihr seid dran!», wenn `dran(i)` gesetzt ist, sonst «Schaut auf den Fernseher»

| Auf der Bühne | Handy |
| --- | --- |
| `.pads`, `.pad[data-p]` | Minispiel: ein Handy pro Team spielt, mit `{zwei:1}` zwei Knöpfe (`lenk`) |
| `.wand`, `.kisten`, `.wahl18` | Felder, Kisten, Karten, nur für das Team an der Reihe |
| `.wzeig` | Das gewählte Feld der Wand, gross: Kategorie und Punkte für alle Handys |
| `.est` mit `input` (Kennung ein Buchstabe und die Teamnummer, `e0`) | Zahl eintippen, Einheit aus dem ersten `.fact b` |
| `.est` mit `input type=range` (`er0`) oder `.te[data-i] .stk` | Einsatz wählen |
| `.vote` mit `[data-t][data-o]` | Auswahl, Texte aus den Knöpfen oder aus `.ant div` |
| `.est` mit `input[data-z]` | Zählen mit plus und minus, `data-z` ist die Frage |
| `.hub` | Studio |
| `.intro ul`, `.klist` | Regeln |
| `.reveal`, `.bumm`, `.topl` | «Schaut auf den Fernseher» statt «Ihr seid dran!» |

- Die Frage kommt aus dem ersten `.q` ohne `aria-label`. Das Blitzduell nutzt `aria-label`, damit das Handy nichts verrät.
- `.est` und `.vote` gelten nur, solange ein Knopf unten genau einen Text aus `EING` trägt: «Auflösen», «Abstimmen», «Joker stehen», «Wetten schliessen», «Schätzungen stehen», «Stimmt so», «Einsätze stehen», «Angriff!», «Punkte verteilen». Ein neuer Text gehört dort hinein, sonst bleibt das Handy leer.
- `data-nurhost` an einer `.vote` heisst: nur PC und Regie dürfen klicken.
- Tippt ein Handy, klickt oder füllt `nachricht()` das passende Element auf der Bühne. Der Code des Spiels merkt keinen Unterschied.
- Ein `MutationObserver` ruft `neu()` auf, sobald sich etwas ändert. `schub()` fasst 25 ms zusammen und schickt nur, was für dieses Handy anders ist.

Auf dem Handy zeichnet `mal()`: Ändern sich `art` oder `k`, baut `ART[art]` neu auf, sonst passt `FRISCH[art]` nur Kleinigkeiten an. Darum braucht jede Runde ein frisches `k` (`'tq'+nr()`), aber innerhalb der Runde immer dasselbe.

## Mehrere Handys in einem Team

- **Auswahl** (`TIPP`: `abcd`, `liste`, `wette`, `verteil`, `wahl`): Jedes Handy schickt `tipp`, die anderen sehen Name und Tipp. Eingeloggt wird, sobald alle wachen Handys dasselbe sagen (`einig()`) oder jemand «Für unser Team einloggen» drückt (`fix`). `verteil` zeigt nur Tipps, verteilt wird gemeinsam.
- **Wach** ist, wer nicht zwei Runden nacheinander stumm blieb. So blockiert ein Handy in der Hosentasche niemanden.
- **Zeit um:** Bei `abcd`, `liste` und `wette` zählt der häufigste Tipp (`H.tippen()`). Bei `wahl` steht er schon vorher als Zwischenstand auf der Bühne.
- **Text und Zahl:** Alle sehen die Ideen der anderen. Es gilt, was zuletzt abgeschickt wurde.
- **Zeichnen:** Alle malen auf demselben Blatt. Muss man abgeben, wartet die Runde auf alle, die kürzlich etwas getan haben.
- **Nur eines kann spielen** (Minispiele, Arena, geheime Begriffe): `spielt(i)` wechselt reihum.
- **Spiel beenden:** mehr als die Hälfte aller Handys, oder der Game Master allein.

## Uhren und Pausen

Ist ein Fenster offen (`offen()`), steht die Show still. Das klappt nur mit den eigenen Uhren:

| Funktion | Wofür |
| --- | --- |
| `uhr(sek, fn)` | Sichtbare Uhr. `stopp()` hält an, `weg()` entfernt, `rest` sagt, wie viel bleibt. Es gibt immer nur eine |
| `nach(ms, fn)` | wie `setTimeout`, liefert die Aufräumfunktion für `off()` |
| `bilder(fn)`, `schleife(…)` | Bild für Bild, für Mini- und Arena-Spiele |
| `buzzer({tick})` | `tick` kommt alle 100 ms, nicht während der Pause |
| `sleep(ms)` | nur für kurze Auftritte. Läuft bei offenem Fenster weiter, lässt sich aber abbrechen |

- Läuft eine Uhr ab, muss es weitergehen: `uhr(45, zeitUm)` drückt den Hauptknopf. Bei `alleWaehlen()` ist der gesperrt, bis alle gewählt haben. Dort die Uhr mit `{sek:20}` mitgeben.
- `mitPC(sek)` gibt 15 Sekunden mehr pro Team ohne Handy, weil diese nacheinander tippen.
- Eigene Zeiten durch `speed` teilen, sonst dauern die Tests ewig. `uhr`, `sleep`, `bilder` und `schleife` machen das selbst, `nach` nicht.

## Verzögerung ausgleichen

Ein Druck zählt für den Moment, den die Person **gesehen** hat, nicht für den, in dem er beim PC ankommt. Alles dazu steht in `verzug.js`.

- **Netz:** misst jedes Handy von allein. Der PC schickt `{pi}`, das Handy antwortet mit seiner Uhr. Aus den schnellsten der letzten 16 Reisen entsteht der Uhrenversatz. Jeder Druck trägt danach die Uhrzeit des Handys mit (`z`), `Verzug.netz(id, z)` macht daraus sein Alter. Es ist höchstens so gross, wie es zu den gemessenen Reisen passt, nie über 400 ms. Alte Handyseiten und die Probebühne messen nichts und haben Alter 0.
- **Bild:** Einstellung `verzug`, 0 bis 800 ms, `-1` heisst «Aus» und schaltet auch das Netz ab. Gehört zum PC (`vr_verzug`). `verzugMessen()` lässt einen Ball springen, alle tippen mit, der Median ist die Verzögerung. Ohne Ton, denn der kann anders verspätet sein. Zu finden in der Einrichtung, im Menü und unter F8. Startet nie von allein.
- **Ergebnis:** `druck(cb)` und `padDruck(cb)` rufen `cb(i, alt, d)`. `alt` ist das Alter in Sekunden Spielzeit (schon mal `speed`), `d.wann` derselbe Moment als `performance.now()`, `d.netz` nur der Teil vom Handy, `d.seite` links oder rechts.

| Baustein | Wofür |
| --- | --- |
| `bilder(schritt, taste)` | `taste(i, t, d)` bekommt als `t` schon den gesehenen Moment, `d.jetzt` ist die Zeit des Spiels |
| `spulen(16, {…})` | Arena: hält die letzten Zustände, setzt einen späten Druck an der richtigen Stelle ein und rechnet neu. Raus ist jemand erst, wenn kein Druck es mehr ändern kann |
| `schnellster(off, fertig)` | wer zuerst drückt: nimmt den frühesten Druck statt den ersten, der ankommt. Wartet höchstens 80 ms, ohne messende Handys gar nicht |
| `frist(off, ms, ende, zu)` | Ablauf einer Frist: `zu()` räumt den Bildschirm, `ende()` kommt, wenn kein gültiger Druck mehr unterwegs sein kann |
| `Verzug.sek()`, `Verzug.ms()` | so lange kann nach dem Ende noch ein gültiger Druck kommen, Spielzeit und echte Zeit |

Ohne Verzögerung (Einstellung 0, nur Tastatur) ist überall `alt` 0, nichts wartet, und `spulen()` ist genau `schleife()`. Nach Gehör gespielt wird nur Taktgefühl: Dort zählen `d.netz` und `Ton.verzug`, nicht das Bild. Nicht ausgeglichen sind Tastensturm, Pferderennen und Tickende Bombe.

**Zwei Knöpfe:** `padDruck(cb, {zwei:1})` und `padBleibt(leer, {zwei:1})` zeigen am Handy `lenk` mit links und rechts. Teams ohne Handy bekommen zu ihrem Buchstaben die nächste freie Taste (`lenkTasten()`), die Kachel zeigt beide. Es reicht für zehn Teams. Hat nur ein Team kein Handy, gehen auch die Pfeiltasten.

## Gespeichertes

Alles liegt im `localStorage` des Browsers. Es hängt an Adresse und Port: Unter `localhost:8081` ist nichts da, was unter `localhost:8080` gespeichert wurde.

| PC | Inhalt |
| --- | --- |
| `vr_g` | Spielstand `G` |
| `vr_used` | schon gespielte Fragen, als Platznummern pro Topf |
| `vr_setup` | Teams, Programm und Einstellungen fürs nächste Mal |
| `vr_sieger` | Titelverteidiger |
| `vr_ton`, `vr_stimme`, `vr_laut`, `vr_fx`, `vr_puffer`, `vr_arena`, `vr_netz`, `vr_verzug`, `vr_verzugMess` | Ton, Stimme, Lautstärke der Musik, Effekte, Tonpuffer, Arena-Stufe, gewählte Adresse, Verzögerung des Bildes und letzte Messung |
| `vr_musikwar`, `vr_musikkaputt` | eigene Songs, die schon dran waren, und solche, die sich nicht abspielen lassen |

Am Handy: `vrh_team`, `vrh_name`, `vrh_figur`, `vrh_gm`, `vrh_tab`, `vrh_rauf`.

Ältere Spielstände müssen ladbar bleiben. Fehlt ein neues Feld in den Teams, ergänzt es `nachruesten()`.

## Items

Daten in `ITEMS` und `ITEMREGEL` (`vorgaben.js`), Ablauf in `chaos.js`: `itemGrund()` sagt, warum etwas nicht geht, `zielGrund()` warum ein Team nicht geht, `einsetzen()` prüft Schild und Spiegel, `trifft()` wirkt, `itemsAbrechnen()` rechnet Wette und Handschlag am Ende des Spiels ab. `itemStand()` ergänzt den Zustand fürs Handy um `akt` (was wirkt), `ruhe` (Schonzeit) und `n` pro Item (Grund je Team). Aussehen in `items.css`.

- **Schonzeit:** 20 Sekunden ohne Angriff, sobald der letzte vorbei ist. Nach zwei Angriffen innert drei Minuten sind es 75. Darum trifft es nie jemanden dreimal hintereinander. Schild und Spiegel geben ebenfalls 20 Sekunden.
- **Lage:** `lage()` unterscheidet normal, Tempoquiz, Geschicklichkeit und Finale. Danach richtet sich die Dauer.
- **Finale:** höchstens zwei Angriffe pro Team, eine Minute Schonzeit, der Spickzettel streicht nur eine Antwort. Das hält die Felder fair, denn wer ausgebremst wird, antwortet später.

Punkte im Schnitt laut `node tests/items.js`, normale Länge. Das ist eine Schätzung mit dem Modell aus `balance.js`:

| Item | 2 Teams | 4 Teams | 10 Teams | Bemerkung |
| --- | --- | --- | --- | --- |
| Turbo | 137 | 118 | 92 | wer gut wählt, holt bis 300 |
| Glückslos | 105 | 105 | 105 | 30 % Niete, 45 % 100, 20 % 200, 5 % 400 |
| Wette | 90 | 90 | 110 | schwächstes Team 38, stärkstes 142 bei vier Teams |
| Handschlag | gesperrt | 77 | 59 | je Team, beide bekommen etwas |
| Taschendieb | 75 | 63 | 49 | so viel verliert das andere Team zusätzlich |
| Eis, Kopfstand, Tinte, Schrumpf, Salat | höchstens 125 | höchstens 101 | höchstens 83 | Obergrenze: das andere Team verpasst eine ganze Frage |
| Fluch | 50 | bis 100 | bis 100 | nur wenn sie erwischt werden, zu zweit nur einmal |
| Schild, Spiegel, Magnet | | | | so viel wert wie das Item, das sie abfangen oder holen |
| Extrazeit, Spickzettel, Spion | | | | nicht gerechnet, hängen von der Frage ab |

Wo Angriffe am Handy nichts bewirken: Im Wortverbot gibt es ausser dem Begriff nichts zu bedienen, dort sind sie gesperrt. In der Lootbox und bei der Bombe wirkt ein Angriff erst, wenn das Team an der Reihe ist.

## Probebühne und Fragenpakete

- **Probebühne** (`probe.js`): zeigt Items und Ereignisse mit einem erfundenen Spielstand. Solange `probe` gilt, speichert `save()` nichts. Das Handy daneben ist `handy.html?probe` in einem Rahmen und spricht direkt mit `H.gast()` statt mit dem Server.
- **Fragenpakete** (`show/fragen/`): eine Datei pro Thema, dazu `party.js` ohne Thema. `themen.js` kennt Themen und Zeilenformate, `auswahl.js` erweitert `zieh()` um Schwierigkeit und abgewählte Themen. Beides gilt nur in der normalen Edition.

## Looks und 18+

Look und Inhalt sind getrennt:

- **Look** (`look`: `studio`, `pixel` oder `schnitt`) ist nur das Kleid. `setzeLook()` in `modus.js` zieht alles Sichtbare um, `lookUm()` macht es mit Vorhang. `lookJetzt()` liefert zusätzlich `club`, sobald 18+ läuft. `gam` heisst: Pixel-Look.
- **Inhalt**: `modus` ist `normal` oder `heiss`. Ist nur das Thema «Games» gewählt (`nurGames()`), kommen alle Fragen und Spielnamen aus `DATENG` und `HG`. `spielM` ist der Inhalt des laufenden Spiels. `ih()` und `ig()` fragen danach, `tx(normal, heiss, games)` wählt den Text.
- Beim Wechsel zu 18+ gibt es neue Fragen ab dem nächsten Spiel. Wer 18+ verlässt, beendet das Spiel sofort.

Bilder, alles unter `show/looks/` mit dem Look als Vorsilbe:

| Datei | Inhalt | Zeichnet |
| --- | --- | --- |
| `-symbole`, `-klein` | Bogen mit allen Symbolen, 160 und 64 Punkte | `bogen.js` |
| `-spiele` | ein Bild pro Spiel, nicht im normalen Look | `bogen.js` |
| `-kulisse` | Hintergrund aus Licht und Schatten, die Farbe kommt von `--g` | `kulissen.js` |
| `-maskottchen` | der Charakter des Looks | `maskottchen.js` |
| `-himmel`, `-fern`, `-mittel`, `-boden`, `-arena` | Ebenen und Figuren der Arena | `arenabilder.js` |
| `-held`, `-vorschau` | Startseite und Look-Auswahl | `helden.js` (nur Scherenschnitt), Vorschau von Hand |

Die Skripte liegen in `werkzeuge/zeichnen` und brauchen Node 22 und Chrome. `show/plaetze.js` schreibt `bogen.js`.

- **Symbol im Text:** `sy('banane')`. In Texten, die ans Handy gehen oder durch `toast()` laufen, `:banane:` schreiben. Nie ein Emoji.
- **Symbol als Bild:** `symB('kiste')`, Spielbild: `pic('tempo')`, Maskottchen: `heldBild()` und `held().n`.
- **Arena:** `arenabild.js` baut Ebenen und Leinwand (`arenaAuf()`), lädt alles vor (`arenaLaden()`) und zeichnet mit `figur()`, `klotz()` und `schrift()`. Die Höhe ist immer 270, die Breite `AW` richtet sich nach dem Bildschirm (400 bis 780). Waagrechte Tempi und Abstände darum mit `AF` malnehmen, `AF` ist 1 bei 480.
- **Teamleiste:** `#leiste` liegt unter der Bühne. `hud()` baut die Kacheln in `#hud`, `zellen(art, zelle, html)` legt Eingaben oder Ergebnisse in `#ein` genau darüber, eine Zelle pro Team. Die Klassen `wenig`, `halb` und `viel` (bis 4, 5 und 6, ab 7 Teams) regeln die Grössen in `platz.css`. `buehne()` leert `#ein`. Eine Kachel mit `ok` leuchtet, `ph` heisst: hat ein Handy.
- **Schriften:** `--f` für Titel und Knöpfe, `--l` für Fragen und Lesetext, beide je Look in `looks.css`. Die Dateien liegen in `show/schriften` und werden erst geladen, wenn ein Look sie braucht. `show/schrift.css` gleicht mit `size-adjust` die Grössen an.
- **Teamfarben:** `FARBEN` bleibt dieselbe Liste, `farbenUm()` in `show.js` rückt sie in den Ton des Looks (`FARBL`). Die Hühner der Arena haben dieselben Töne in `arenabilder.js`.
- **Normaler Look (`studio`):** das Fernsehstudio der Siebziger aus Version 1.3: flache Flächen, harte Schattenkanten, Ringe Ton in Ton. Farben und Formen stehen in `show.css`, Ergänzungen in `studio.css`. Er kommt fast ohne fertige Bilder aus, das meiste sind lebendige Zeichnungen:
  - Symbole: `werkzeuge/zeichnen/studio/`. Den Strich legen die Helfer in `stil.js` fest, sechs Vorbilder stehen in `vorbild.js`. Den dunklen Umriss setzt `bogen.js`. Fehlt ein Symbol, nimmt es die Vorlage aus `symbole.js`.
  - Spielbilder: `BILD` in `bilder.js`, `bilder-a.js` und `bilder-b.js`, die späteren Dateien überschreiben die früheren. Jedes Bild hat einen Gag von drei bis fünf Sekunden mit Pause, die Ruhelage ist das fertige Bild. Bewegungsklassen `a-…` in `bilder.css`, eigene mit `ba-` und `bb-`. Umrisse sind gezeichnet, nie mit `filter`, sonst ruckelt es.
  - Baron Jeton und die Startseite: `held.js`, `held.css`. `heldLebt('froh')` liefert ihn als Zeichnung, `heldTut('staunen')` lässt jeden sichtbaren eine Regung spielen, `heldTut('rede', text)` bewegt den Mund. Zeichnet jemand ihn um, `bogen.js studio` laufen lassen, denn das kleine Symbol kommt aus derselben Zeichnung.
  - Bewegung: `normalLook()` fragt, ob dieser Look gilt. `leben.js` und `leben.css` (Bühne), `finale.css` (Rad, Finale, Siegerehrung), `arena.css` (Arena, Minispiele), `handy.css` (Handy). Text ist nach höchstens 700 ms lesbar, und kein Ablauf wartet auf eine Bewegung.
- **Hinter dem Text bewegt sich nichts Helles:** `#rings` darf nur im normalen Look wandern, Ton in Ton, und steht bei einer Frage still. Konfetti fliegt auf Ebene −1. Vorne sind nur Jetons, Rauch und Reaktionen.
- **Kleid:** Karten, Knöpfe und Farben je Look stehen in `looks.css`, für Fernseher und Handy (`.fon`). Pixel und 18+ haben ihre Grundfarben in `gaming.css` und `heiss.css`.

## Übergänge

`buehne()` tauscht das Bild sofort aus, denn der Code danach greift gleich auf die neuen Elemente zu. Fliessend wirkt es trotzdem, weil `fluss.js` zwei Dinge tut:

- `abgang(html)` kopiert die alte Bühne in `#abgang`, einen durchsichtigen Rahmen (iframe) mit denselben Stylesheets, und lässt sie dort 260 bis 380 ms lang abgehen: im normalen Look rollt sie mit dem Riesenjeton davon, bei Pixel verschwindet sie stufenweise nach unten, beim Scherenschnitt fällt das Blatt, bei 18+ blendet sie aus. Der Rahmen ist ein eigenes Dokument, darum findet `$('#stage …')` die Kopie nie, und das Handybild bleibt richtig.
- `auftreten()` gibt der Bühne kurz die Klasse `frisch`. Alles ohne eigenen Auftritt bekommt dann einen aus `fluss.css`. Die Regel steht in `:where()`, eigene Animationen einer Szene gewinnen also immer.

Kein Abgang: Sparmodus, `prefers-reduced-motion`, Vollbildszenen mit Leinwand (`.arena`, `.treppe`), schneller Wechsel unter 450 ms und dieselbe Szene nochmals gemalt (`abGleich()`).

## Schriftgrössen messen

`node tests/browser.js --lesbar` spielt alles durch, und `tests/lesbar.js` misst dabei laufend: Schrift unter der Grenze (samt `zoom` aus `fit()`), gekürzte, abgeschnittene und verdeckte Texte. Ist eine Szene zu hoch, verkleinert `fit()` alles. Dann hilft mehr Platz, nicht eine grössere Schrift. Lange Teamnamen verteilt `namenPassen()` in `show.js` auf zwei Zeilen.

## Flüssig bleiben

Die Show läuft oft auf einem Laptop mit hoch auflösendem Bildschirm. Was schon gebremst hat, steht im [CHANGELOG](../CHANGELOG.md):

| Regel | Grund |
| --- | --- |
| Dauerbewegung nur mit `transform` und `opacity` | Das erledigt die Grafikkarte. `left`, `width` und Ähnliches vermessen die Seite bei jedem Bild neu |
| Nie bewegen mit `clip-path`, `mask` oder `filter` auf grossen Flächen | Der PC schneidet jedes Bild neu aus. Zwei Lichtkegel waren der grösste Bremser |
| Tickender Text gehört in `TICKER` in `show.js` | Sonst passt `fit()` die ganze Szene bis zu 60-mal pro Sekunde neu ein |
| Steht eine Frage da, hält der Hintergrund still | `buehne()` setzt `.frage`, sobald im HTML genau `class="q"`, `class="bahn"` oder `id="up"` steht |
| Eigene Bildschleifen auf rund 60 Bilder pro Sekunde begrenzen, wie `kf()` in `fx.js` | An Bildschirmen mit 120 Hertz wird sonst alles doppelt gerechnet |
| `.spar` in `neu.css` schaltet Schmuck ab | Von Hand, oder automatisch bei zweimal unter rund 40 Bildern pro Sekunde |

`F8` öffnet «Bild und Ton prüfen» mit Bildern pro Sekunde und Aussetzern.

## Stolperfallen

- **Ein Namensraum für alles.** Zwei `const` mit gleichem Namen in zwei Dateien, und nichts läuft mehr. `tests/pruefe.js` findet das. Kurze Namen wie `an`, `st`, `tm`, `num`, `mix`, `alle`, `feld`, `tf`, `zahl` und `nr` sind schon vergeben.
- **Reihenfolge in `index.html`.** Was beim Laden ausgeführt wird, braucht seine Vorgänger. Funktionen, die erst später laufen, dürfen auf spätere Dateien zugreifen.
- **`vorgaben.js` und `figuren.js` laufen auch auf dem Handy.** Dort gibt es kein `G`, `H` oder `DATEN`.
- **Bust!, Wand und Falltür:** `quizneu.js` und `quizneu.css`. `strahl()` baut den Zahlenstrahl, `strahlOrt()` rechnet den Platz (im sicheren Bereich gleichmässig, damit sichtbar am nächsten steht, wer gewinnt, ausserhalb gestaucht), `bustAufloesen()` deckt auf. Der Strahl ist die eine Ausnahme zur Regel «jedes Team nur einmal»: Dafür bleibt `#ein` leer. `H.ideen(i)` liefert, welches Handy welche Schätzung hatte, solange die Eingabefelder dastehen.
- **Die Wand** zeigt mehr Felder, als gespielt werden. `wandZuege()` ist die Zahl der Fragen, immer mindestens eine pro Team. `wandZurueck()` gibt Kategorien frei, aus denen keine Frage kam.
- **Klassen sind Verträge.** Wer `.est`, `.vote`, `.q`, `.fact b`, `.buzzed` oder `.reveal` umbenennt, macht Handys blind. Ein `<b>` in einem frühen `.fact` erscheint bei Schätzfragen als Einheit.
- **Knopftexte sind Verträge.** `EING` siehe oben. `AUTOL` in `show.js` entscheidet, welche Knöpfe sich von allein drücken dürfen. Nie einen, der etwas bewertet.
- **Datenattribute auf dem Handy** teilen sich einen einzigen `click`-Empfänger. Vor einem neuen `data-…` in `telefon.js` prüfen, ob es das schon gibt.
- **`esc()`** um jeden Text aus Daten, Namen und Handys. Regeltexte in `SPIELE` sind die Ausnahme, sie gehen als HTML durch.
- **`ar_`-Kennungen** sind Platznummern. In `ARENA` nur hinten anfügen.
- **Unbekannte Klänge** (`S.tippfehler()`) bleiben stumm, ohne Fehlermeldung.

## Prüfen und veröffentlichen

1. Zweig anlegen, ändern, prüfen: `node tests/pruefe.js`, `node tests/fragen.js`, `node tests/pakete.js` und `node tests/spiele.js`. `node tests/browser.js` spielt die Show in einem echten Browser durch, alles Weitere in [tests/README.md](../tests/README.md).
2. Pull Request öffnen. GitHub prüft ihn mit `.github/workflows/pruefung.yml`. Nur zusammenführen, wenn alles grün ist.
3. Neue Version: `VERSION` und `STAND` in `vorgaben.js` auf dieselbe Nummer setzen, dazu ein Abschnitt in `CHANGELOG.md`. Gross für Umbauten, mittel für neue Spiele und Funktionen, klein für Korrekturen.
4. Nach dem Zusammenführen auf `main` markieren: `git tag -a v1.3.0 -m "Version 1.3.0"`, dann `git push origin v1.3.0`. Die Nummer muss zu `VERSION` passen.
5. `programm.yml` baut daraus die Programme für Windows, Mac-Apple und Mac-Intel, testet jedes mit `tests/programm.py` und hängt es ans Release. Fehlt GitHub ein Intel-Rechner, kommen die anderen trotzdem.
