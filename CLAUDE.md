# Volle Runde

Quizshow für den Spieleabend. Der PC zeigt `show/index.html` am Fernseher, die Handys laden `show/handy.html`. `server.py` liefert die Dateien aus und reicht WebSocket-Nachrichten weiter.

## Befehle

- Starten: `python server.py` (öffnet den Browser, Port ab 8080; mit `--still` ohne Browser, `PORT=8093` wählt den Port)
- Prüfen, nach jeder Änderung: `node tests/pruefe.js`, `node tests/fragen.js` (alle Fragen) und `node tests/spiele.js` (ist alles überall eingetragen?)
- Durchspielen im echten Browser: `node tests/browser.js`, gezielt mit `--spiele tempo,kuh --handys 0,4`. Tempo messen, vorher und nachher: `node tests/browser.js --tempo`. Kommt wirklich Ton heraus: `node tests/browser.js --ton`
- Rezepte zum Erweitern: `docs/ERWEITERN.md`. Innenleben: `docs/AUFBAU.md`. Vor neuen Spielen, Fragen, Items oder Ereignissen lesen
- Fertiges Programm (PyInstaller): baut `.github/workflows/programm.yml` bei jedem Tag `v*`, geprüft mit `tests/programm.py`. Python bleibt für die Entwicklung.
- Mit virtuellen Handys durchspielen: siehe `tests/README.md`

## Regeln, die nicht brechen dürfen

- **Offline:** nichts aus dem Internet laden, keine Pakete, kein Build. Python nur mit Standardbibliothek, reines JavaScript.
- **Sprache:** Oberfläche, Kommentare und Namen im Code auf Deutsch, Schweizer Schreibweise: ss statt ß, «Guillemets», 1’000. Ton locker und witzig.
- **Kein Kahoot-Look:** Farben gehören den Teams, nie den Antworten.
- **Jedes Extra ist abschaltbar:** Items, Ereignisse und Ähnliches bekommen einen Schalter in `vorgaben.js`.
- **Ohne Moderator spielbar:** Alles geht am PC und über den Game Master am Handy. Spiele laufen auch ohne Handys, ausser sie verlangen sie mit `handy`.
- **Keine Handzeichen:** Eine Antwort wird genau einmal eingegeben, am Handy oder am PC. Nie zuerst zeigen oder aufschreiben und dann nochmals tippen. Am PC verdeckt mit `alleWaehlen()` und `verdecktTippen()`.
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
| `handy.js` | PC-Seite der Handys: bestimmt mit `roh()`, was ein Team sieht, nimmt Eingaben an, Game Master |
| `telefon.js`, `telefon.css` | Handyseite |
| `figuren.js` | Figuren, für PC und Handy |
| `selbsttest.js`, `stabil.js` | «Bild und Ton prüfen» (F8), Wachhalten, Schutz vor Versehen, Fehler auffangen |
| `ton.js`, `fx.js` | Klänge und Musik (`S.name()`), Effekte und Vorlesestimme |
| `daten*.js`, `flaggen.js`, `lieder2.js`, `logos.js`, `fotos.js` | Fragen und Motive |

## Wichtige Bausteine

- Ein Spiel ist eine `async`-Funktion. Szene mit `buehne(html, farbe)`, Knöpfe mit `wahl()` oder `weiter()`, Pausen mit `sleep()`.
- Eigene Wartestellen immer mit `P((res, off) => …)` bauen und in `off()` aufräumen. Nur so funktioniert «Spiel beenden». Dabei wird `ABBR` geworfen: nie verschlucken.
- Punkte nur über `punkte(team, zahl)`, sonst wirken Joker, Items und Ereignisse nicht.
- Läuft eine Uhr ab, muss etwas passieren: meistens `uhr(sek, zeitUm)`. Zeiten in Spielen mit `nach()` oder `bilder()` statt `setTimeout`, dann stehen sie bei offenem Fenster still.
- Neulinge mitdenken: Auf jedem Bild muss klar sein, wer jetzt was womit tut. Kurze Hinweise unter den Knöpfen mit `hinweis()`, Tasten der Teams ohne Handy mit `tasten()`.
- Regeltexte zeigt `regelText()`, im Vorspann erscheinen sie auch auf dem Handy. Ändert sich ein Spiel, auch `SPIELE`, `HG`, `H18` und `RG` prüfen.
- Ton: Musik rechnet `ton.js` voraus und spielt sie als Ganzes ab. Neue Klänge kurz halten, denn sie entstehen live. Spiele nach Gehör ziehen `Ton.verzug` ab.
- Buzzer: `buzzer()` und `antwortRunde()`. Eingaben am Handy: `handyRunde()` in `neu.js`.
- Zeiten durch `speed` teilen, damit die Tests schnell laufen.
- Flüssig bleiben: Dauerbewegung nur mit `transform` und `opacity`, nie zusammen mit `clip-path`, `mask` oder `filter` auf grossen Flächen. Was im Sparmodus wegfällt, steht unter `.spar` in `neu.css`. Text, der in der Bühne laufend tickt, gehört in `TICKER` in `show.js`. Steht eine Frage da, hält `.frage` den Hintergrund an (gesetzt in `buehne()`).
- Text aus Daten oder von Handys immer mit `esc()` ins HTML setzen.
- Fragen mit `zieh(topf, anzahl)` holen, das vermeidet Wiederholungen.

**Neues Spiel:** Funktion schreiben, in `SPIELE` in `start.js` mit Regeln eintragen, Symbol in `ico` ergänzen, in `WAHL` (Gaming `WAHLG`, 18+ `WAHL18`) aufnehmen, bei Bedarf Handyregeln in `RG` in `handy.js`, Spielmischung in `MIXL` in `optionen.js`, Name für Gaming in `HG`.

**Neue Fragen:** Format der Nachbareinträge übernehmen, unten anhängen und Fakten prüfen.

**Neues Foto:** 480 × 480 als WebP nach `show/bilder/`, Eintrag in `fotos.js`, Urheber und Lizenz in `Bildnachweis.txt`.

## Zusammenarbeit

- Nie direkt auf `main`, sondern Zweig und Pull Request.
- Bei sichtbaren Änderungen `CHANGELOG.md` und `LIESMICH.txt` nachführen. Für eine neue Version zusätzlich `VERSION` und `STAND` in `vorgaben.js`.
- `Start Windows.bat`, `LIESMICH.txt` und `Bildnachweis.txt` behalten Windows-Zeilenenden.
