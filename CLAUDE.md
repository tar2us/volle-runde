# Volle Runde

Quizshow für den Spieleabend. Der PC zeigt `show/index.html` am Fernseher, die Handys laden `show/handy.html`. `server.py` liefert die Dateien aus und reicht WebSocket-Nachrichten weiter.

## Befehle

- Starten: `python server.py` (öffnet den Browser, Port ab 8080; mit `--still` ohne Browser, `PORT=8093` wählt den Port)
- Prüfen: `node tests/pruefe.js`, nach jeder Änderung
- Fertiges Programm (PyInstaller): baut `.github/workflows/programm.yml` bei jedem Tag `v*`, geprüft mit `tests/programm.py`. Python bleibt für die Entwicklung.
- Mit virtuellen Handys durchspielen: siehe `tests/README.md`
- Punkteverteilung nachrechnen: `node tests/balance.js [Teams]`. Wer Punkte im Spiel ändert, ändert sie auch dort. Der Vorsprung des besten Teams soll überall ähnlich gross sein (0.5 bis 1.5)
- Alle Handyansichten auf einen Blick: `tests/ansichten.html`

## Regeln, die nicht brechen dürfen

- **Offline:** nichts aus dem Internet laden, keine Pakete, kein Build. Python nur mit Standardbibliothek, reines JavaScript.
- **Sprache:** Oberfläche, Kommentare und Namen im Code auf Deutsch, Schweizer Schreibweise: ss statt ß, «Guillemets», 1’000. Ton locker und witzig.
- **Kein Kahoot-Look:** Farben gehören den Teams, nie den Antworten.
- **Jedes Extra ist abschaltbar:** Items, Ereignisse und Ähnliches bekommen einen Schalter in `vorgaben.js`.
- **Ohne Moderator spielbar:** Alles geht am PC und über den Game Master am Handy. Spiele laufen auch ohne Handys, ausser sie verlangen sie mit `handy`.
- **Mehrere Handys pro Team:** Das Team gibt eine gemeinsame Antwort ab und sieht vorher die Tipps der anderen.
- **18+ bleibt getrennt:** Solche Inhalte nur in `daten18.js` und `heiss.js`.
- **Runden knackig halten**, und jedes Spiel muss sich vorzeitig beenden lassen.

## Aufbau von `show/`

Klassische Skripte ohne Module: Alle teilen sich einen globalen Namensraum, die Reihenfolge in `index.html` zählt. Vor einem neuen globalen Namen prüfen, ob es ihn schon gibt.

| Datei | Inhalt |
| --- | --- |
| `show.js` | Kern: Zustand `G`, Bühne, Knöpfe, Punkte, Uhr, Buzzer, Abbruch |
| `start.js` | Liste `SPIELE`, Startseite, Studio mit Rad, Ablauf eines Spiels, Siegerehrung |
| `spiele.js`, `neu.js`, `neu2.js`, `arena.js`, `stoerung.js` | die Spiele |
| `gaming.js`, `heiss.js`, `modus.js` | Editionen Gaming und 18+, Umschalten |
| `vorgaben.js` | Einstellungen, Items und Ereignisse als Daten, auch vom Handy gelesen |
| `optionen.js`, `chaos.js`, `krone.js` | Einrichtung, Items und Ereignisse, Finale |
| `probe.js` | Probebühne: Items und Ereignisse ansehen, mit einem virtuellen Handy im iframe (`handy.html?probe`) |
| `handy.js` | PC-Seite der Handys: bestimmt mit `roh()`, was ein Team sieht, nimmt Eingaben an, Game Master |
| `telefon.js`, `telefon.css` | Handyseite |
| `figuren.js` | Figuren, für PC und Handy |
| `ton.js`, `fx.js` | Klänge und Musik (`S.name()`), Effekte und Vorlesestimme |
| `daten*.js`, `flaggen.js`, `lieder2.js`, `logos.js`, `fotos.js` | Fragen und Motive |

## Wichtige Bausteine

- Ein Spiel ist eine `async`-Funktion. Szene mit `buehne(html, farbe)`, Knöpfe mit `wahl()` oder `weiter()`, Pausen mit `sleep()`.
- Eigene Wartestellen immer mit `P((res, off) => …)` bauen und in `off()` aufräumen. Nur so funktioniert «Spiel beenden». Dabei wird `ABBR` geworfen: nie verschlucken.
- Punkte nur über `punkte(team, zahl)`, sonst wirken Joker, Items und Ereignisse nicht.
- Buzzer: `buzzer()` und `antwortRunde()`. Eingaben am Handy: `handyRunde()` in `neu.js`.
- Zwei bis zehn Teams (`MAXT`). Ist jedes Team einzeln dran, die Rundenzahl mit `jeTeam()` bestimmen. Neue Spiele auch in `DAUER` in `optionen.js` eintragen.
- Angriffe am Handy: `effekt()` in `telefon.js`. Ein neuer muss Buzzern, Auswählen, Tippen und Zeichnen schwerer machen.
- Zeiten durch `speed` teilen, damit die Tests schnell laufen.
- Text aus Daten oder von Handys immer mit `esc()` ins HTML setzen.
- Fragen mit `zieh(topf, anzahl)` holen, das vermeidet Wiederholungen.

**Neues Spiel:** Funktion schreiben, in `SPIELE` in `start.js` mit Regeln eintragen, Symbol in `ico` ergänzen, bei Bedarf Handyregeln in `RG` in `handy.js`, Spielmischung in `MIXL` in `optionen.js`, Name für Gaming in `HG`.

**Neue Fragen:** Format der Nachbareinträge übernehmen und Fakten prüfen.

**Neues Foto:** 480 × 480 als WebP nach `show/bilder/`, Eintrag in `fotos.js`, Urheber und Lizenz in `Bildnachweis.txt`.

## Zusammenarbeit

- Nie direkt auf `main`, sondern Zweig und Pull Request.
- Bei sichtbaren Änderungen `CHANGELOG.md` und `LIESMICH.txt` nachführen. Für eine neue Version zusätzlich `VERSION`.
- `Start Windows.bat`, `LIESMICH.txt` und `Bildnachweis.txt` behalten Windows-Zeilenenden.
