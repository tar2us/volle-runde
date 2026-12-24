# Mitmachen

1. Repository klonen und einen eigenen Zweig anlegen: `git switch -c mein-neues-spiel`
2. Ändern, am einfachsten mit Claude Code. Zum Beispiel: «Füge 30 Fragen zum Thema Kino hinzu» oder «Bau ein neues Minispiel».
   Anleitungen mit Beispielen stehen in [docs/ERWEITERN.md](docs/ERWEITERN.md).
3. Prüfen ([Node.js](https://nodejs.org) 22 oder neuer nötig): `node tests/pruefe.js`, `node tests/fragen.js` und `node tests/spiele.js`. Bei grösseren Änderungen auch `node tests/browser.js`. Dann die Show starten und selbst ausprobieren, am besten mit einem echten Handy.
4. Committen, pushen und einen Pull Request öffnen. Du kannst Claude bitten, das zu übernehmen.

GitHub prüft jeden Pull Request automatisch und spielt dabei alle Spiele durch. Bitte nur zusammenführen, wenn die Prüfung grün ist.

## Neue Version

1. Nummer in `VERSION` und `STAND` (in `show/vorgaben.js`) erhöhen und die Änderungen in `CHANGELOG.md` eintragen
2. Nach dem Zusammenführen auf `main` markieren: `git tag -a v1.1.0 -m "Version 1.1.0"`, dann `git push origin v1.1.0`
3. GitHub baut daraus die Programme für Windows und Mac, testet sie und legt sie unter «Releases» ab. Das dauert einige Minuten.
