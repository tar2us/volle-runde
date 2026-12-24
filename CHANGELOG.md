# Änderungen

Versionen nach dem Muster gross.mittel.klein: gross für Umbauten, mittel für neue Spiele und Funktionen, klein für Korrekturen.

## 1.2.1 (2026-12-24)

- «Kein Ton? Hier testen» auf der Startseite, ohne F8. Der Test misst, ob das Spiel Ton ausgibt, spielt zum Vergleich einen Ton ganz ohne das Spiel und sagt danach, woran es liegt.
- Die Startseite zeigt die Version.
- Lehnt der Browser den Tonpuffer ab, startet der Ton trotzdem. Bleibt er stehen, wird er neu gestartet.
- Ausgeschalteter Ton ist mit 🔇 markiert, und beim Start einer Show kommt ein Hinweis.
- `node tests/browser.js --ton` nimmt auf, was wirklich aus dem Browser kommt. GitHub macht das bei jedem Pull Request unter Windows, mit Chrome und Edge.

## 1.2.0 (2026-12-24)

Ton, vor allem unter Windows:

- Die Musik wird im Hintergrund vorausberechnet und nur noch abgespielt. Sie stockt nicht mehr, wenn der PC viel zu tun hat.
- Grösserer Tonpuffer gegen Knacksen. Meldet der Browser trotzdem Aussetzer, wächst er von allein.
- Wechselt der Fernseher, die Box oder das Kabel, oder hat der PC geschlafen, kommt der Ton von selbst zurück.
- Fernseher und Bluetooth-Boxen verschlucken seltener den Anfang eines Klangs.
- Startet jemand die Show vom Handy aus, zeigt der PC «Für Ton hier klicken», statt stumm zu bleiben.
- «Spiel beenden» stoppt auch laufende Klänge und die Vorlesestimme. Keine Knackser mehr beim Stoppen.
- Neue Einstellung für die Lautstärke der Musik.

Für lange Abende:

- «Bild und Ton prüfen» (F8 oder in den Einstellungen) zeigt, wo es klemmt. Der Bericht lässt sich kopieren.
- Der PC bleibt wach, auch wenn alle am Handy spielen.
- Schliessen oder Neuladen mitten in der Show fragt nach.
- Ein Handy ohne Empfang bremst die anderen nicht mehr. Halbe Emojis trennen die Verbindung nicht mehr.
- Ein zweiter Start öffnet die laufende Show, statt eine neue mit leerem Spielstand anzufangen.
- Uhren stehen still, wenn das Fenster verdeckt war oder der PC geschlafen hat.
- Zwölf Fragen entfernt, die es in derselben Edition doppelt gab.

Zum Mitentwickeln:

- `docs/ERWEITERN.md`: Rezepte für Fragen, Fotos, Items, Ereignisse und neue Spiele. `docs/AUFBAU.md`: wie alles zusammenhängt.
- `tests/fragen.js` prüft alle Fragen, `tests/spiele.js`, ob ein Spiel überall eingetragen ist, `tests/browser.js` spielt die ganze Show durch und misst das Tempo. Alles läuft bei jedem Pull Request.

## 1.1.4 (2026-12-24)

Leichter für alle, die zum ersten Mal spielen:

- Die Regeln stehen vor jedem Spiel auch auf dem Handy. Am Fernseher steht dazu, wer womit spielt.
- Beim Buzzern steht da, wie man buzzert, was gefragt ist, wann man antworten soll und wer entscheidet, ob es stimmt.
- Joker, Items, Bust-Grenze, Sonderfelder im Finale und Game Master sind dort erklärt, wo sie vorkommen.
- «Direkt ins Finale» fragt nach, bevor Spiele ausfallen. Die Startseite sagt, welcher Spielstand gespeichert ist.

Handys:

- Angefangener Text bleibt stehen, wenn am PC ein Fenster aufgeht.
- Hinweis, wenn noch zehn Sekunden bleiben. In der Topliste zählt bei Zeitablauf, was schon getippt ist.
- «Ihr seid dran!» erscheint nur noch, wenn das stimmt.
- Eine neue Aufgabe schliesst Figur und Menü, damit sie niemand verpasst.
- Wer keinen Namen eingibt, heisst in «Wer von euch?» wie sein Team statt «Handy 1».
- Stille Post und Flunkerrunde übernehmen Änderungen auch nach dem Abgeben.

Flüssiger:

- Szenenwechsel, Flaggen-Alarm und Kuhrennen bewegen sich ohne Neuberechnung der Seite. Die Kühe gleiten jetzt, statt zu ruckeln.
- Der Hintergrund hält still, solange eine Frage dasteht, das Rad dreht oder die Kühe rennen.
- Der erste Applaus stockt nicht mehr.

## 1.1.3 (2026-12-24)

Keine Handzeichen mehr:

- Niemand muss eine Antwort zuerst zeigen oder aufschreiben und dann nochmals eintippen. Alle wählen direkt am Handy oder am PC, und die Eingabe am PC verschwindet gleich wieder. Das gilt für Tempoquiz, Echt oder erfunden, Flunkerrunde, Bosskampf, Bust, Stechen und das Finale.
- «Wer von euch?» ohne Handys: Jedes Team wählt, in welchem Team die Person sitzt. Mit der Mehrheit stimmen bringt 100 Punkte.
- «Ich hab noch nie»: Jedes Team gibt seine Zahl selbst ein, statt aufzustrecken.

Punkte und Ablauf korrigiert:

- Hat ein Team mehrere Handys, kann nach einer Pause nicht mehr eines allein für alle einloggen.
- Jackpot-Frage bringt 400 Punkte, auch wenn schon ein Joker gesetzt ist.
- Falltür: Umverteilen nach dem Abschicken kostet keine Jetons mehr. Teams mit Handy verteilen auch dann am Handy, wenn andere keines haben.
- Taktgefühl zählt nur acht Schläge, wildes Hämmern hilft nicht mehr.
- Topliste: «30 Rappen» gilt nicht mehr als «10 Rappen», und unklare Antworten kosten kein Leben.
- Schutzschild hilft auch gegen Steuerrechnung und Muh-Alarm. Flüche enden mit dem Zwischenspiel.
- Items, die ein Handy brauchen, bekommt nur, wer etwas damit anfangen kann. Im Finale gibt es nur Items, die dort gehen.
- Finale: Sonderfelder wirken nur, wenn sich ein Team bewegt hat.
- Bei Gleichstand auf dem letzten Platz entscheidet das Los, wer Hilfe bekommt.
- Läuft bei Bust, im Finale mit Einsätzen oder beim Anmachspruch die Uhr ab, geht es weiter.
- Kuhrennen zahlt genau Einsatz mal Quote. Leuchtschlangen und Jeton-Sumo geben auch bei Gleichstand Punkte.
- Minispiele stehen still, solange ein Fenster offen ist.
- Der Knopf «Regeln» zeigt dieselben Regeln wie der Vorspann, passend zu Handys und Einstellungen. Mehrere Regeltexte stimmen jetzt mit dem Spiel überein.

## 1.1.2 (2026-12-24)

- Die Show läuft viel flüssiger, vor allem auf Laptops mit hoch auflösendem Bildschirm. Grösster Bremser waren die zwei Lichtkegel im Hintergrund, die der PC für jedes Bild neu ausschneiden musste. Sie sehen gleich aus, sind jetzt aber fertige Bilder.
- Neue Einstellung «Effekte am Fernseher»: Automatisch, Volle Pracht oder Sparsam. Automatisch schaltet selbst auf sparsam, wenn der PC nicht nachkommt.
- Laufende Uhren und hochzählende Punkte lösen nicht mehr ständig eine neue Vermessung der ganzen Szene aus.
- Konfetti und Arena rechnen an Bildschirmen mit 120 Hertz nicht mehr doppelt.

## 1.1.1 (2026-12-24)

- Jedes Programm wird veröffentlicht, sobald es fertig gebaut ist. Vorher blockierte ein fehlender Intel-Mac das ganze Release.

## 1.1.0 (2026-12-24)

- Fertiges Programm für Windows und Mac, das ohne Python läuft. GitHub baut es bei jeder Version automatisch.

## 1.0.0 (2026-12-24)

Erste Version auf GitHub.

- Quizshow für den Fernseher, Handys als Buzzer, Zeichenblock und Fernsteuerung, ohne Internet
- Drei Editionen: Normal, Gaming und 18+
- Game Master, der die ganze Show vom Handy steuert
- Figuren, Joker, Items, Zufallsereignisse und das Finale «Kampf um die Krone»
- Logo-Alarm, Bildersalat und Bildstörung mit 218 Fotos
