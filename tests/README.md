# Tests

Alles braucht nur [Node.js](https://nodejs.org) 22 oder neuer, keine Zusatzpakete. GitHub führt es bei jedem Pull Request aus.

| Befehl | Prüft | Dauer |
| --- | --- | --- |
| `node tests/pruefe.js` | Schreibfehler, doppelte Namen, fehlende Dateien, Version | 1 Sekunde |
| `node tests/fragen.js` | alle Fragen: Felder, Antworten, Dubletten. Mit `--hinweise` auch Kleinigkeiten | 10 Sekunden |
| `node tests/pakete.js` | Fragen in `show/fragen/`: Anzahl pro Thema, ähnliche Fragen | 5 Sekunden |
| `node tests/lieder.js` | nachgespielte Melodien und das Lesen von Dateinamen eigener Songs. Mit `--liste` samt Dauer und Tonumfang | 1 Sekunde |
| `node tests/aehnlich.js` | ob die Flunkerrunde ähnliche Antworten erkennt und keine Lüge der Show als Wahrheit gilt | 1 Sekunde |
| `node tests/spiele.js` | ob Spiele, Items, Ereignisse und Einstellungen überall eingetragen sind | 1 Sekunde |
| `node tests/browser.js` | spielt alle Spiele und das Finale in Chrome oder Edge durch | rund 10 Minuten |
| `node tests/browser.js --spiele tempo,pferde --handys 0,4` | nur diese Spiele | 1 Minute |
| `node tests/browser.js --spiele einfuehrung` | die Einführung für neue Gruppen, ohne dass jemand am PC etwas drückt | 2 Minuten |
| `node tests/browser.js --regeln` | Regeln und Punkte in der laufenden Show, siehe `tests/regeln.js`. Einzelne: `--regeln turbo,topliste` | 4 Minuten |
| `node tests/browser.js --teams 10 --handys 10` | mit zehn Teams | 6 Minuten |
| `node tests/browser.js --ton` | nimmt am Browser auf, ob Ton herauskommt. Mit `--edge` in Edge | 1 Minute |
| `node tests/browser.js --tempo` | Bilder pro Sekunde, zum Vergleichen vor und nach einer Änderung | 1 Minute |
| `node tests/browser.js --lesbar --teams 10 --lang` | Schriftgrössen, gekürzte, verdeckte und abgeschnittene Texte, siehe `tests/lesbar.js`. Dazu `--bild 1366x768`, `--look pixel`, `--handyseite`, `--fotos ORDNER` | 8 bis 15 Minuten |

Mehrere Browsertests gleichzeitig: jedem einen eigenen `--port` geben, zum Beispiel 8040 und 8050. Jeder braucht viel Arbeitsspeicher. Ist er voll, bleiben Uhren stehen, und Spiele scheinen zu hängen. Dann einzeln laufen lassen.

## Von Hand im Browser

Virtuelle Handys spielen echte Spiele durch, und du schaust zu.

1. Im Projektordner starten: `python server.py --still` (Adresse steht im Fenster)
2. In einem zweiten Terminal: `python -m http.server 8094 --bind 127.0.0.1 --directory tests`
3. Die Show auf dem PC öffnen und in der Browser-Konsole eingeben:

```js
await new Promise(r => { const s = document.createElement('script'); s.src = 'http://localhost:8094/alles.js'; s.onload = r; document.head.append(s) });
while (!window.TESTDA) await new Promise(r => setTimeout(r, 100));
Ton.init(); speed = 12;            // zwölffaches Tempo
teams(4, 'kurz'); bots(4);         // vier Teams, vier Handys. bots(3, { pro: 2 }) gibt zwei pro Team
await wt(1500); regie();           // drückt die Knöpfe am PC
await test(['tempo', 'krakel']);   // Kennungen stehen in SPIELE in show/start.js
```

Jedes Ergebnis muss mit `ok` beginnen, und `BOT.log` muss leer sein. `gmbot()` ist ein virtueller Game Master, `ohne()` spielt ganz ohne Handys.

Das überschreibt den Spielstand im Browser. Läuft der Tab im Hintergrund, bremst der Browser die Animationen, und lange Spiele laufen in die Zeitgrenze.

**Neue Regel geprüft haben wollen?** In `tests/regeln.js` eine Funktion ergänzen: `neueShow(3)`, Handys mit `await handy(0)`, das Spiel mit `await start('blitz')`, dann `soll('Was', ist, erwartet)`.

**Punkteverteilung:** `node tests/balance.js 4` schätzt mit einem vereinfachten Modell, wie stark jedes Spiel zählt. `node tests/items.js 4` schätzt damit, wie viele Punkte ein Item bringt.

**Handyansichten:** im Projektordner `python -m http.server 8095 --bind 127.0.0.1` starten und `http://localhost:8095/tests/ansichten.html` öffnen. `?nur=items,schrumpf` zeigt eine Auswahl, `&b=820&h=1100` ein Tablet.

**Gewinnchancen:** `node tests/gegen.js` spielt «Alle gegen den Ersten» und den Bosskampf mit nachgebauten Menschen durch, für 2 bis 10 Teams. Der Erste soll in 40 bis 50 von 100 Spielen gewinnen.
