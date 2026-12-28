# Volle Runde

Quizshow für den Spieleabend. Der PC zeigt `show/index.html` am Fernseher, die Handys laden `show/handy.html`. `server.py` liefert die Dateien aus und reicht WebSocket-Nachrichten weiter.

## Befehle

- Starten: `python server.py` (öffnet den Browser, Port ab 8080; mit `--still` ohne Browser, `PORT=8093` wählt den Port)
- Prüfen, nach jeder Änderung: `node tests/pruefe.js`, `node tests/fragen.js` (alle Fragen), `node tests/pakete.js` (Fragenpakete), `node tests/lieder.js` (Melodien), `node tests/aehnlich.js` (ähnliche Antworten in der Flunkerrunde) und `node tests/spiele.js` (ist alles überall eingetragen?)
- Durchspielen im echten Browser: `node tests/browser.js`, gezielt mit `--spiele tempo,pferde --handys 0,4 --look schnitt`. Tempo messen, vorher und nachher: `node tests/browser.js --tempo`. Kommt wirklich Ton heraus: `node tests/browser.js --ton`. Stimmen Regeln und Punkte: `node tests/browser.js --regeln`, einzelne mit `--regeln turbo,topliste`. Wer eine Regel ändert, ändert auch ihre Prüfung in `tests/regeln.js`
- Rezepte zum Erweitern: `docs/ERWEITERN.md`. Innenleben: `docs/AUFBAU.md`. Vor neuen Spielen, Fragen, Items oder Ereignissen lesen
- Fertiges Programm (PyInstaller): baut `.github/workflows/programm.yml` bei jedem Tag `v*`, geprüft mit `tests/programm.py` (vorher testen: `python tests/programm.py server.py`). Python bleibt für die Entwicklung.
- Mit virtuellen Handys durchspielen: siehe `tests/README.md`
- Punkteverteilung nachrechnen: `node tests/balance.js [Teams]`. Wer Punkte im Spiel ändert, ändert sie auch dort. Der Vorsprung des besten Teams soll überall ähnlich gross sein (0.5 bis 1.5)
- Was ein Item ungefähr wert ist: `node tests/items.js [Teams]`. Ein Item soll um die 100 Punkte bringen
- Gewinnchancen «Alle gegen den Ersten» und Bosskampf: `node tests/gegen.js`. Wer in `show/gegenregeln.js` etwas ändert, lässt es laufen
- Alle Handyansichten auf einen Blick: `tests/ansichten.html`
- Vom Sofa aus lesbar, nichts gekürzt oder verdeckt? `node tests/browser.js --lesbar --teams 10 --lang`, auch mit `--bild 1366x768`, `--look pixel` und `--handyseite`. Nach jeder Änderung am Aussehen laufen lassen

## Regeln, die nicht brechen dürfen

- **Offline:** nichts aus dem Internet laden, keine Pakete, kein Build. Python nur mit Standardbibliothek, reines JavaScript.
- **Sprache:** Oberfläche, Kommentare und Namen im Code auf Deutsch, Schweizer Schreibweise: ss statt ß, «Guillemets», 1’000. Ton locker und witzig.
- **Kein Kahoot-Look:** Farben gehören den Teams, nie den Antworten.
- **Jedes Extra ist abschaltbar:** Items, Ereignisse und Ähnliches bekommen einen Schalter in `vorgaben.js`.
- **Ohne Moderator spielbar:** Alles geht am PC und über den Game Master am Handy. Spiele laufen auch ohne Handys, ausser sie verlangen sie mit `handy`.
- **Keine Handzeichen:** Eine Antwort wird genau einmal eingegeben, am Handy oder am PC. Nie zuerst zeigen oder aufschreiben und dann nochmals tippen. Am PC verdeckt mit `alleWaehlen()` und `verdecktTippen()`.
- **Mehrere Handys pro Team:** Das Team gibt eine gemeinsame Antwort ab und sieht vorher die Tipps der anderen.
- **18+ bleibt getrennt:** Solche Inhalte nur in `daten18.js` und `heiss.js`.
- **Keine Emojis in der Oberfläche:** Symbole sind selbst gezeichnet und kommen mit `sy('name')`, siehe «Looks und 18+» in `docs/AUFBAU.md`. Nur in Rätseln über Emojis sind sie erlaubt.
- **Look und Inhalt bleiben getrennt:** Ein Look ändert nie Regeln, Punkte oder Fragen, und jede Szene muss in allen vier Looks lesbar sein. Hinter Text bewegt sich nichts Helles. Schriften nur über `var(--f)` (Titel) und `var(--l)` (Lesetext), nie fest.
- **Der normale Look bleibt der von 1.3:** flach, bunt, harte Schattenkanten, dieselbe Hand wie die Jeton-Figuren. Kein Glanz, kein Leuchten, keine Verläufe, kein Gold, Holz oder Samt, keine weissen Sticker-Ränder. Drei aufwendige Neuentwürfe sind daran gescheitert. Neu sein dürfen Symbole, Bilder und Bewegung.
- **Runden knackig halten**, und jedes Spiel muss sich vorzeitig beenden lassen.

## Aufbau von `show/`

Klassische Skripte ohne Module: Alle teilen sich einen globalen Namensraum, die Reihenfolge in `index.html` zählt. Vor einem neuen globalen Namen prüfen, ob es ihn schon gibt.

| Datei | Inhalt |
| --- | --- |
| `show.js` | Kern: Zustand `G`, Bühne, Knöpfe, Punkte, Uhr, Buzzer, Abbruch |
| `runde.js` | Buzzern mit einer Chance für die anderen, 3-2-1 vor der Auflösung, Extrazeit |
| `verzug.js`, `verzug.css` | Verspätetes Bild und WLAN ausgleichen, Zurückspulen für die Arena, zwei Tasten pro Team |
| `start.js` | Liste `SPIELE`, Startseite, Studio mit Rad, Ablauf eines Spiels, Siegerehrung |
| `spiele.js`, `neu.js`, `gleichzeitig.js`, `neu2.js`, `arena.js`, `stoerung.js` | die Spiele |
| `quizneu.js`, `quizneu.css` | Zahlenstrahl von Bust!, Auswahl der Wand |
| `aehnlich.js` | `aehnlich(a, b)`: Meinen zwei Antworten dasselbe? Für die Flunkerrunde |
| `gegenregeln.js`, `gegen.js`, `gegen.css` | Alle gegen den Ersten: fünf Minispiele, Ansage mit Los, Aussehen von Bosskampf und Nervenballon. Die Regeln stehen getrennt vom Bild, `node tests/gegen.js` rechnet die Chancen nach |
| `gaming.js`, `heiss.js`, `modus.js` | Gamingwelt mit Boss und Lootbox, 18+, Umschalten von Look und 18+ |
| `symbole.js`, `plaetze.js`, `looks.css`, `looks/` | Looks, Symbole (`sy()`), Maskottchen. Gezeichnet in `werkzeuge/zeichnen` |
| `studio.css`, `leben.*`, `bilder*.*`, `held.*`, `finale.css`, `arena.css`, `handy.css` | der normale Look: lebendige Spielbilder, Baron Jeton, Bewegung |
| `items.css` | Items am Fernseher und am Handy, in allen Looks |
| `platz.css` | Platz auf dem Bildschirm in allen Looks: Teamleiste, Eingaben, randlose Bühnen. Wird als Letztes geladen |
| `fluss.js`, `fluss.css` | Übergänge zwischen Szenen in allen Looks: Das alte Bild geht als Kopie ab, das neue tritt auf |
| `schrift.css`, `schriften/` | Schriften, je Look eine für Titel und eine für Lesetext |
| `arenabild.js` | Ebenen und Sprites der Arena |
| `vorgaben.js` | Einstellungen, Items und Ereignisse als Daten, auch vom Handy gelesen |
| `optionen.js`, `chaos.js`, `krone.js` | Einrichtung, Items und Ereignisse, Finale |
| `proberunde.js`, `proberunde.css` | Vorspann und Proberunde: eine Runde zum Üben, danach ist alles wie vorher |
| `regeltexte.js` | Regeltexte der Minispiele und Arena-Spiele, Bildhilfe im Vorspann |
| `einfuehrung.js` | Einführung für neue Gruppen: das Maskottchen und acht Stationen (`STATIONEN`), nutzt die echten Abläufe. `uebung` heisst: nichts speichern |
| `probe.js` | Probebühne: Items und Ereignisse ansehen, mit einem virtuellen Handy im iframe (`handy.html?probe`) |
| `handy.js` | PC-Seite der Handys: bestimmt mit `roh()`, was ein Team sieht, nimmt Eingaben an, Game Master |
| `telefon.js`, `telefon.css` | Handyseite |
| `figuren.js` | Figuren, für PC und Handy |
| `selbsttest.js`, `stabil.js` | «Bild und Ton prüfen» (F8), Wachhalten, Schutz vor Versehen, Fehler auffangen |
| `eigene.js` | Eigene Musik für den Ohrwurm: Ordner «Musik», Dateinamen lesen, Auswahl, Karte in der Einrichtung |
| `ton.js`, `fx.js` | Klänge und Musik (`S.name()`), Effekte und Vorlesestimme |
| `daten*.js`, `flaggen.js`, `lieder2.js`, `logos.js`, `fotos.js` | Fragen und Motive |

## Wichtige Bausteine

- Ein Spiel ist eine `async`-Funktion. Szene mit `buehne(html, farbe)`, Knöpfe mit `wahl()` oder `weiter()`, Pausen mit `sleep()`.
- Eigene Wartestellen immer mit `P((res, off) => …)` bauen und in `off()` aufräumen. Nur so funktioniert «Spiel beenden». Dabei wird `ABBR` geworfen: nie verschlucken.
- Punkte nur über `punkte(team, zahl)`, sonst wirken Joker, Items und Ereignisse nicht.
- Läuft eine Uhr ab, muss etwas passieren: meistens `uhr(sek, zeitUm)`. Zeiten in Spielen mit `nach()` oder `bilder()` statt `setTimeout`, dann stehen sie bei offenem Fenster still.
- Neulinge mitdenken: Auf jedem Bild muss klar sein, wer jetzt was womit tut. Kurze Hinweise unter den Knöpfen mit `hinweis()`, Die Tasten der Teams ohne Handy zeigt die Leiste von selbst.
- Jedes Team steht nur einmal auf dem Bildschirm: in der Leiste unten (`#leiste`). Eingaben und Ergebnisse pro Team kommen mit `zellen()` genau über die Kachel, kurze Werte mit `pv(i, text)`. Nie eine zweite Teamliste auf die Bühne legen.
  Einzige Ausnahme ist der Zahlenstrahl in Bust!, dafür steht dort in der Leiste nur der Punktestand.
- Ändert sich ein Grundablauf (Buzzern, Joker, Items, Finale), auch die Einführung in `einfuehrung.js` anpassen. `node tests/browser.js --spiele einfuehrung` spielt sie durch.
- Jedes Spiel hat eine Proberunde, solange es `zaehl()` zu Beginn jeder Runde ruft und nichts ausserhalb von `G` verändert (`docs/ERWEITERN.md`, Abschnitt 14).
- Regeltexte zeigt `regelText()`, im Vorspann erscheinen sie auch auf dem Handy. Ändert sich ein Spiel, auch `SPIELE`, `HG`, `H18` und `RG` prüfen.
- Ton: Musik rechnet `ton.js` voraus und spielt sie als Ganzes ab. Neue Klänge kurz halten, denn sie entstehen live. Spiele nach Gehör ziehen `Ton.verzug` ab.
- Buzzer: `raten()` oder `rateSchritt()` in `runde.js`. Wer falsch liegt, ist raus, die anderen raten weiter. Darum darf die Lösung bis dahin nur auf dem Handy des Teams stehen, das gebuzzert hat. Eingaben am Handy: `handyRunde()` in `neu.js`, mit `pc` auch für Teams ohne Handy.
- Keine falschen Anreize: Nichtstun, wildes Buzzern und absichtliches Zurückfallen dürfen sich nie lohnen. Haben alle geantwortet, läuft ein 3-2-1. Jede Eingabe hat eine Uhr.
- Zwei bis zehn Teams (`MAXT`). Ist jedes Team einzeln dran, die Rundenzahl mit `jeTeam()` bestimmen. Neue Spiele auch in `DAUER` in `optionen.js` eintragen.
- Angriffe am Handy: `effekt()` in `telefon.js`. Ein neuer muss Buzzern, Auswählen, Tippen und Zeichnen schwerer machen.
- Zeiten durch `speed` teilen, damit die Tests schnell laufen.
- Flüssig bleiben: Dauerbewegung nur mit `transform` und `opacity`, nie zusammen mit `clip-path`, `mask` oder `filter` auf grossen Flächen. Was im Sparmodus wegfällt, steht unter `.spar` in `neu.css`. Text, der in der Bühne laufend tickt, gehört in `TICKER` in `show.js`. Steht eine Frage da, hält `.frage` den Hintergrund an (gesetzt in `buehne()`).
- Schriftgrössen bei 1920 × 1080: Frage 44, Antworten 34, Leiste 24, Kleingedrucktes 20 Punkte (`var(--kle)` in `platz.css`), nie unter 14. Am Handy 16. Teamnamen haben bis 18 Zeichen und dürfen in der Leiste auf zwei Zeilen stehen.
- Kommt es Schlag auf Schlag (Maulwurf, Farbchaos), `padBleibt()` statt `padDruck()` nehmen. Sonst verschwindet der Knopf am Handy zwischen zwei Durchgängen.
- Bilderrätsel laufen im gemeinsamen Tempo `BILDZEIT` und `bildWert()` in `stoerung.js`.
- Ein Druck zählt für den gesehenen Moment: In `padDruck(cb)` und `bilder()` das Alter `alt` oder `t` auswerten, bei «wer zuerst» `schnellster()` nehmen. Siehe «Verzögerung ausgleichen» in `docs/AUFBAU.md`.
- Text aus Daten oder von Handys immer mit `esc()` ins HTML setzen.
- Fragen mit `zieh(topf, anzahl)` holen, das vermeidet Wiederholungen.

**Neues Spiel:** Funktion schreiben, in `SPIELE` in `start.js` mit Regeln eintragen, Bild in `show/bilder.js` und für die anderen Looks in `werkzeuge/zeichnen/spielbilder.js` zeichnen, dann `bogen.js` laufen lassen, in `WAHL` (18+ `WAHL18`) aufnehmen, Bildhilfe in `BEDIEN` in `regeltexte.js`, bei Bedarf Handyregeln in `RG` in `handy.js`, Spielmischung in `MIXL` in `optionen.js`, Name für den Gaming-Abend in `HG`.

**Neue Fragen (den Katalog nie in den Kontext laden!):**

1. `node werkzeuge/fragen.js stand` zeigt in wenigen Zeilen, wo Fragen fehlen.
2. Neue Fragen blind in eine Datei ausserhalb des Projekts schreiben. Überschrift `@topf thema`, dann eine Frage pro Zeile. Formate stehen in `show/fragen/themen.js`.
3. `node werkzeuge/fragen.js neu DATEI` vergleicht mit allen Töpfen, nimmt saubere Fragen auf und meldet nur Treffer und Formfehler.
4. Gemeldete, die doch anders sind: `node werkzeuge/fragen.js nimm DATEI 2,5`. Den Rest verwerfen.
5. Einzelnes nachsehen: `node werkzeuge/fragen.js suche Wort`. Nie `show/fragen/*.js` oder `daten*.js` ganz lesen.
6. Rekorde, Zahlen und «als Erster»-Behauptungen im Netz nachschlagen. Liegt das Werkzeug falsch, das Paar in `werkzeuge/doppelte.txt` ergänzen und `eichen` laufen lassen.

**Neues Foto:** 480 × 480 als WebP nach `show/bilder/`, Eintrag in `fotos.js`, Urheber und Lizenz in `Bildnachweis.txt`.

## Zusammenarbeit

- Nie direkt auf `main`, sondern Zweig und Pull Request. Vor dem Loslegen offene Pull Requests ansehen, damit nicht zwei dasselbe umbauen.
- Bei sichtbaren Änderungen `CHANGELOG.md` und `LIESMICH.txt` nachführen. Für eine neue Version zusätzlich `VERSION` und `STAND` in `vorgaben.js`.
- `Start Windows.bat`, `LIESMICH.txt` und `Bildnachweis.txt` behalten Windows-Zeilenenden.
