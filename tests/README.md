# Tests

**Schnell, ohne Browser:** `node tests/pruefe.js`. Läuft bei jedem Push auch auf GitHub.

**Virtuelle Handys:** spielen echte Spiele im Browser durch.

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

**Punkteverteilung:** `node tests/balance.js 4` schätzt mit einem vereinfachten Modell, wie stark jedes Spiel zählt.

**Handyansichten:** im Projektordner `python -m http.server 8095 --bind 127.0.0.1` starten und `http://localhost:8095/tests/ansichten.html` öffnen. `?nur=items,schrumpf` zeigt eine Auswahl, `&b=820&h=1100` ein Tablet.
