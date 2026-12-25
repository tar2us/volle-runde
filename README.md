# Volle Runde

Eine Quizshow für den Spieleabend: Der PC zeigt sie am Fernseher, die Handys sind Buzzer, Zeichenblock und Fernsteuerung. Alles läuft im eigenen WLAN, ohne Internet, Konto oder App.

Drei Looks zum Umschalten: Abendshow, Pixel und Scherenschnitt. Dazu ein eigener Modus ab 18 mit eigenen Fragen und eigenem Look.

## Spielen

**Fertiges Programm, ohne Python:**

1. Unter [Releases](https://github.com/tar2us/volle-runde/releases/latest) das passende Zip laden: Windows, Mac-Apple (M1 und neuer) oder Mac-Intel. Fehlt Mac-Intel, hatte GitHub keinen Rechner dafür frei, dann geht es mit dem Quellcode.
2. Ganz entpacken und «Volle Runde» doppelklicken. Beim ersten Mal warnt das System vor einem unbekannten Programm, die Lösung steht direkt beim Download und in der [LIESMICH.txt](LIESMICH.txt).
3. «Neue Show» wählen und den QR-Code mit den Handys scannen.

**Aus dem Quellcode, mit [Python](https://www.python.org/downloads/) 3.8 oder neuer:** Repository klonen, dann `Start Windows.bat` oder `Start Mac.command` doppelklicken. Linux: `python3 server.py`.

Die ganze Anleitung steht in [LIESMICH.txt](LIESMICH.txt).

## Mitentwickeln

Mit [Claude Code](https://claude.com/claude-code) geht es am einfachsten: Repository klonen, im Ordner `claude` starten und sagen, was du ändern willst. Claude liest [CLAUDE.md](CLAUDE.md) und kennt damit Aufbau und Regeln des Projekts. Der Ablauf steht in [CONTRIBUTING.md](CONTRIBUTING.md), die Versionen in [CHANGELOG.md](CHANGELOG.md).

- **Fragen, Fotos, Items oder ganze Spiele hinzufügen:** [docs/ERWEITERN.md](docs/ERWEITERN.md)
- **Verstehen, wie es innen läuft:** [docs/AUFBAU.md](docs/AUFBAU.md)
- **Testen:** [tests/README.md](tests/README.md)

## Fremde Inhalte

- Fotos von Wikimedia Commons, Urheber und Lizenzen in [Bildnachweis.txt](Bildnachweis.txt)
- Logos aus Simple Icons (CC0). Die Marken gehören ihren Inhabern.
- qrcode-generator (Kazuhiko Arase, MIT), NoSleep.js (Rich Tibbett, MIT), Schriften unter der SIL Open Font License (Bagel Fat One, Figtree, Abril Fatface, Jersey 10, Besley, Londrina Solid, Josefin Sans)
