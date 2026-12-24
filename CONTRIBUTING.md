# Mitmachen

1. Repository klonen und einen eigenen Zweig anlegen: `git switch -c mein-neues-spiel`
2. Ändern, am einfachsten mit Claude Code. Zum Beispiel: «Füge 30 Fragen zum Thema Kino hinzu» oder «Bau ein neues Minispiel».
3. Prüfen: `node tests/pruefe.js` ([Node.js](https://nodejs.org) nötig), dann die Show starten und selbst ausprobieren, am besten mit einem echten Handy.
4. Committen, pushen und einen Pull Request öffnen. Du kannst Claude bitten, das zu übernehmen.

GitHub prüft jeden Pull Request automatisch. Bitte nur zusammenführen, wenn die Prüfung grün ist.

## Neue Version

1. Nummer in `VERSION` erhöhen und die Änderungen in `CHANGELOG.md` eintragen
2. Nach dem Zusammenführen auf `main` markieren: `git tag -a v1.1.0 -m "Version 1.1.0"`, dann `git push origin v1.1.0`
3. GitHub baut daraus die Programme für Windows und Mac, testet sie und legt sie unter «Releases» ab. Das dauert einige Minuten.
