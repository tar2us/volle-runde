# Änderungen

Versionen nach dem Muster gross.mittel.klein: gross für Umbauten, mittel für neue Spiele und Funktionen, klein für Korrekturen.

## 1.7.0 (2026-12-28)

Die grosse Wunschliste nach den ersten Abenden: Proberunden, ein schnelleres Finale, Spiele gegen das führende Team und Ausgleich für verspätete Bilder.

Neu dabei? Zuerst proben:

- Vor jedem Spiel steht neben «Los gehts» neu «Proberunde»: eine echte Runde zum Üben, nichts davon zählt. Am Handy kann man sie sich wünschen, der Game Master startet sie allein. In Spielhölle, Arena und Zwischenspiel gibt es «Kurz proben» vor jedem Minispiel
- Fast alle Erklärungen sind neu geschrieben: zuerst das Ziel, dann was ihr tut, dann die Punkte. Kleine Bilder zeigen, wie gespielt wird, wer dran ist und wie lange es dauert

Finale:

- Landen mehrere Teams zusammen auf einem Feld, zählt das Tempo: Rakete und Geschenk löst aus, wer zuerst geantwortet hat, die Banane, wer zuletzt. Gar keine Antwort gilt als zuletzt. Vorher bekam das Feld, wer weiter unten stand
- Kombo: Landet ihr auf einem Feld, löst es aus, und das nächste auch. Fliegt ihr mit der Rakete auf eine Banane, rutscht ihr also aus. Vorher wirkte höchstens eines pro Zug. Bananen legt niemand mehr von Hand, neue tauchen von allein auf
- Kronenfrage: Wer oben steht, wählt eine von drei Kategorien. Daraus kommt immer eine schwere Frage
- Grössere Schrift. Ohne Handy stoppt eure Taste die Zeit, danach tippt ihr die Antwort an

Alle gegen den Ersten:

- Fünf neue Minispiele, in denen das führende Team allein gegen alle antritt: Riesenjeton, Hauruck, Ochs am Berg, Penalty und Hütchenspiel. Bei Gleichstand entscheidet das Los. Abschaltbar unter «Ablauf»
- Bosskampf: Das führende Team ist jetzt der Boss. Liegt es richtig, prallt alles ab. Liegt es falsch, macht jede richtige Antwort der anderen Schaden

Verspätetes Bild und WLAN:

- Kommt das Bild kabellos auf den Fernseher, messt ihr die Verspätung einmal mit F8, «Bild verspätet?». Danach fällt der Block beim Turmbau dort, wo ihr ihn gesehen habt. Gilt für die ganze Arena und die schnellen Minispiele
- Die Verzögerung jedes Handys misst die Show von allein. Beim Buzzern gewinnt, wer zuerst gedrückt hat

Spiele:

- Bust!: Ein Zahlenstrahl zeigt Schätzung, Abstand und Einsatz jedes Teams, von weit weg bis nah dran. Bei mehreren Handys im Team steht dabei, wer welche Idee hatte
- Die Wand: sechs Kategorien mit fünf Feldern, gespielt werden 8, 12 oder 16 Fragen. Vor der Frage erscheinen gross Kategorie und Punkte. Jedes Team wählt mindestens einmal
- Falltür: von Anfang an vier Türen und schwerere Fragen. Der Knopf am Handy heisst «Setzen»
- Krakelmeister und Bühne frei: Gezeichnet werden nur noch Begriffe aus einem Wort. Je schneller erkannt, desto mehr Punkte, auch fürs Zeichnen und Vorspielen (180 bis 90)
- Flunkerrunde: Das Handy zeigt gross, ob eure Lüge angenommen ist. Zu nah an der Wahrheit wird viel besser erkannt («Katzen» bei «Katze»). Durchprobieren kostet Punkte. Alle Lügen kommen dran, auch mit zehn Teams
- Nervenballon: Niemand sieht mehr, wer schon ausgestiegen ist. Ballon, Pumpe und Knall sind neu gezeichnet, danach stehen alle auf einer Zeitskala
- Leuchtschlangen: zwei Knöpfe, links und rechts. Ohne Handy zwei Tasten pro Team
- Ohrwurm: Klassik ist weg, die übrigen Melodien haben eigene Klangfarben

Eigene Musik:

- Legt eure Songs in den Ordner «Musik» neben dem Programm, am besten als «Interpret - Titel.mp3». Der Ohrwurm spielt sie dann mit. In der Einrichtung unter «Spiele» seht ihr, wie viele gefunden wurden, und wählt gemischt, nur eigene oder nur nachgespielte

Items:

- Vier neue: Spiegel, Wette, Handschlag und Magnet
- Schonzeit: Nach einem Angriff hat ein Team 20 Sekunden Ruhe, nach zwei kurz hintereinander 75. In schnellen Spielen dauern Angriffe kürzer, im Finale gibt es höchstens zwei pro Team
- Das Handy sagt bei jedem Item, wann es sich lohnt und warum es gerade nicht geht. Wer getroffen wird, sieht wer es war und wie lange es dauert

Bild und Platz:

- Szenenwechsel fliessen in allen Looks, ohne dass jemand darauf wartet
- Mit fünf bis zehn Teams passt alles: lange Namen auf zwei Zeilen, breiteres Studio, Siegerehrung nebeneinander
- Kleine Schriften sind grösser. Im Pixel-Look war die Lösungskarte teils unlesbar, das ist behoben

Zum Mitentwickeln:

- Neue Prüfungen: `tests/aehnlich.js`, `tests/lieder.js`, `tests/gegen.js`, `tests/items.js` und `node tests/browser.js --lesbar`

## 1.6.0 (2026-12-26)

Der Bildschirm wird besser genutzt, vor allem mit vielen Teams. Spielregeln und Punkte bleiben gleich.

- Jedes Team steht nur noch einmal da: in der Leiste unten. Seine Kachel zeigt immer das, was gerade zählt: Punkte, Buzzertaste, Antworttasten, Schätzung oder Ergebnis
- Arena, Turmbau und die anderen Minispiele füllen den ganzen Bildschirm. Die Türme stehen genau über ihrem Team. Die Bahnen sind länger, das Tempo ist darauf abgestimmt
- Finale: Die Treppe geht über die ganze Breite, Frage und Einsatz stehen im freien Platz oben links
- Bilderrätsel: Das Bild ist etwa dreimal so gross, die Punkte stehen daneben
- Fragen und Pferde sind grösser. Bei wenigen Teams auch Figuren und Blöcke
- Falltür, Reihenfolge, Schätzfragen, Einsätze und Joker werden in der Leiste eingegeben
- Teams mit Handy haben am Fernseher keine Tasten mehr. Ihre Kachel leuchtet auf, sobald sie geantwortet haben
- Während eines Spiels stehen oben nur noch der Name, die Runde und «Spiel beenden». Alles andere liegt hinter «Menü»
- 18+: Im Finale verdeckt nichts mehr den Knopf, und die Schrift ist überall lesbar

## 1.5.1 (2026-12-26)

Gleicher Inhalt wie 1.5.0, jetzt mit fertigem Programm für Windows und Mac. Bei 1.5.0 suchte die Kontrolle nach dem Bau eine Schrift, die es nicht mehr gibt.

## 1.5.0 (2026-12-26)

Der bunte Look aus dem Fernsehstudio bleibt, aber fast alles darin ist neu gezeichnet und bewegt sich besser. Kein Symbol ist mehr ein Emoji, und das Aussehen lässt sich jederzeit wechseln.

Der normale Look:

- Alle 97 Symbole von Hand neu gezeichnet, im selben Strich wie eure Jeton-Figuren
- Die Spielbilder sind kleine Trickfilme statt Standbilder
- Baron Jeton, ein Jeton mit Hut und Monokel, ist das neue Maskottchen. Er führt durch die Einführung, redet, staunt und lüftet den Hut
- Neue Bewegung überall: Szenenwechsel, Fragen, Auflösung, Punkte, Rad, Finale und Siegerehrung
- Arena, Minispiele und Handyseite neu gezeichnet
- Hinter dem Text bewegt sich nichts Helles mehr: Lichtkegel und Schnee sind weg, Konfetti fliegt hinter Namen und Karten durch

Zwei weitere Looks zum Umschalten:

- Pixel (Arcade-Halle) und Scherenschnitt (Papier, Berge und Abendrot), jeder mit eigener Kulisse, Schrift, Handyansicht und eigenem Maskottchen. 18+ hat seinen eigenen Look, den Nachtclub
- Umschalten geht oben am Fernseher, in der Einrichtung unter «Stimmung» oder am Handy des Game Masters, auch mitten im Spiel. Punkte, Spiele und Fragen bleiben

Spiele:

- In Rennen, Turmbau, Sumo, Schlangen und Schneeballhagel laufen eure eigenen Figuren mit
- Bosskampf und Lootbox gibt es jetzt in jedem Look
- Aus dem Kuhrennen ist ein Pferderennen mit Jockeys geworden

Nach der ersten Runde zu dritt:

- Finale: Alle starten im untersten Drittel der Treppe statt auf halber Höhe. Die Fragen sind mittel bis schwer, und beim Setzen seht ihr das Thema. Immer drei Stufen zu riskieren lohnt sich damit nicht mehr
- Ist nur noch ein Spiel übrig, startet es ohne Rad
- Tickende Bombe: Passt ein Wort nicht, reicht ein Druck auf «Wort zählt nicht!», ab fünf Teams zwei. Das darf auch das Team, das die Bombe gerade bekommen hat, höchstens zweimal pro Bombe
- Falltür: Alle Jetons dürfen auf dieselbe Tür, mit dem Knopf «Alle» in einem Zug
- Reihenfolge: Die Karte klebt beim Ziehen am Finger, und die anderen machen Platz
- Maulwurfjagd, Farbchaos und Reflex: Der Knopf am Handy bleibt die ganze Zeit da. Wer beim Maulwurf blind hämmert, ist kurz gesperrt
- Bilderrätsel, Flaggen und Umrisse werden in 19 statt 30 Sekunden klar, und die Punkte fallen im gleichen Tempo
- Logo-Alarm: höchstens drei bis vier von zehn sind Autos oder Technik
- Musik: Ist die Show in zwei Fenstern offen, verstummt das alte. Vorher spielte es weiter und liess sich nicht ausschalten. Im Melodienquiz läuft nie Hintergrundmusik, und in den Einstellungen gibt es «Aus»

Games statt Gaming Edition:

- «Games» ist ein Thema wie jedes andere und lässt sich ein- und ausschalten
- Wer nur Games will, wählt bei den Spielen «Gaming-Abend». Alte Gaming-Abende lassen sich weiterspielen

Unter der Haube:

- Die Zeichenvorlagen liegen in `werkzeuge/zeichnen`, die lebendigen Zeichnungen in `show/bilder*.js` und `show/held.js`
- Geladen wird immer nur der aktive Look
- Das Glücksrad dreht flüssig: in der Messung 57 statt 30 Bilder pro Sekunde

## 1.4.1 (2026-12-25)

- Joker lohnen sich mehr: ×2 bringt bis 800 Punkte extra statt 400, ×3 bis 1’500 statt 700, ×5 bis 2’500 statt 1’000
- Die Grenze lässt sich für jeden Joker einzeln einstellen oder ganz abschalten
- Neue Einstellung «Wann setzt ihr den Joker?»: sobald das Spiel feststeht oder blind, bevor das Rad dreht

## 1.4.0 (2026-12-25)

Nach einer Analyse aller Spiele, Items und Ereignisse: weniger warten, keine Taktik mehr, die nur nervt, und mehr Entscheidungen, die zählen. Dazu eine Einführung für alle, die zum ersten Mal spielen.

Einführung für neue Gruppen:

- Heidi, die Kuh, führt durch acht Stationen: dabei sein, antworten, buzzern, Spielarten, Joker, Items, Überraschungen und Finale
- Alle machen sofort selbst mit, am Handy oder am PC. Geübt wird mit den echten Abläufen, nichts davon zählt
- Es geht von allein weiter, ohne dass jemand am PC steht. Stationen lassen sich überspringen, wiederholen oder einzeln starten, und es gibt eine kurze Fassung
- Was in den Einstellungen ausgeschaltet ist, kommt nicht vor
- Zu finden auf der Startseite, in der Einrichtung und einmalig als Frage vor der ersten Show

Buzzern und Tempo:

- Falsch gebuzzert: Nur dieses Team ist raus und verliert die Hälfte. Die anderen raten mit der Restzeit weiter. Die Lösung steht darum nur auf dem Handy des Teams, das gebuzzert hat, und es urteilt selbst
- Zeichnungen und Bilder stehen still, während jemand antwortet
- Haben alle geantwortet, zählt die Show 3, 2, 1 und löst auf. Das gilt auch, wenn Teams am PC spielen
- Tempoquiz mit fünf bis sieben Sekunden, je nach Länge der Antworten. Jede Eingabe hat jetzt eine Uhr, auch am PC. Niemand kann mehr alle aufhalten
- Mit mehreren Handys pro Team kann reihum immer nur eines buzzern, abschaltbar

Spiele:

- Reihenfolge: Alle sortieren gleichzeitig dieselbe Liste, danach kommt die Auflösung Karte für Karte
- Topliste: Alle füllen gleichzeitig ihre eigene Liste. Was nur ein Team findet, zählt doppelt
- Bust: zuerst schätzen, dann setzen
- Falltür: beginnt mit zwei Türen, höchstens sechs Jetons pro Tür, bezahlt wird jede Runde
- Bühne frei: Alle anderen Teams raten per Buzzer, und wer vorspielt, verdient mit
- «Wer von euch?»: Jedes Team zählt gleich viel. Ab drei Teams kann man sich nicht selbst wählen
- Tickende Bombe: Unbeteiligte Teams lehnen ein Wort am Handy ab
- Wortverbot: Wer allein im Team ist, holt das Nachbarteam dazu. Ein Abbruch kostet keine Punkte mehr
- Flunkerrunde mit höchstens sechs Antworten, Stille Post mit Punkten nur fürs Abstimmen
- Kuhrennen: Die Quoten sind fair. Anfeuern hilft, bringt aber keinen sicheren Gewinn mehr
- 18+: «Ich hab noch nie» fragt zuerst heimlich nach der eigenen Zahl. Passen bei «Wahrheit oder Wagnis» kostet mit Strafpunkten 50

Finale:

- Längere Treppe. Falsch kostet keine, eine oder drei Stufen
- Bananen bleiben liegen, bis jemand ausrutscht, zwei hintereinander sind eine Sperre. Das hinterste Team legt vor jeder Runde eine neue
- Beim gestörten Bild wird gebuzzert, und nur das erste richtige Team steigt
- Das Handy zeigt beim Einsatz, wo man landet und was dort liegt

Joker, Items und Überraschungen:

- Joker setzt ihr heimlich, sobald das Spiel feststeht. Sie bringen höchstens 400, 700 oder 1’000 Punkte extra
- Aufholhilfe geht an die hintere Hälfte statt nur an den letzten Platz
- Extrazeit liegt bereit, bis die Uhr abläuft. Der Turbo geht nur vor der Lösung, der Schutzschild fängt keine eigenen Fehler mehr ab
- Fluch: Wer ihn vergisst, wird am Handy erwischt und verliert 50 Punkte
- Kopfgeld wird geteilt. Im Zwangsbündnis behalten alle ihre Punkte, das beste Bündnis bekommt etwas extra

Sonst:

- Die Einrichtung schrumpft nicht mehr, sondern scrollt. «Alles einzeln einstellen» hat eine eigene Seite
- Hinweis, wenn die Teams sehr verschieden viele Handys haben. Ab sechs Teams enthält das bunte Programm weniger Buzzerspiele
- `node tests/browser.js --regeln` prüft Regeln und Punkte in der laufenden Show

## 1.3.0 (2026-12-25)

Fragen:

- Über 14’000 Fragen und Aufgaben statt rund 2700, davon über 4000 fürs Quiz. Sie liegen nach Thema sortiert in `show/fragen/`
- Schwierigkeit wählen und einzelne der zwölf Themen abschalten, bei den Spielen am PC oder am Handy des Game Masters
- `werkzeuge/fragen.js` findet doppelte Fragen und nimmt neue auf

Teams und Einrichtung:

- Bis zu zehn Teams, mit vier neuen Farben und Figuren, und bis zu 60 Handys. Bei vielen Teams werden Reihum-Spiele kürzer
- Der Buchstabe jedes Teams kommt aus seinem Namen
- Einrichtung neu: Schalter für das Wichtigste, der Rest ist eingeklappt. Bei jeder Länge steht die geschätzte Dauer, und jede Länge ändert jetzt wirklich etwas

Items und Punkte:

- Items am Handy auf ein Team ziehen. Kopfstand, Schrumpfstrahl, Buchstabensalat und Tintenfisch erschweren jede Aufgabe, auch das Buzzern
- Probebühne zeigt alle Items und Überraschungen
- Punkte ausgeglichen: Bildspiele zählen weniger; Falltür, Bombe, Krakelmeister und Stille Post zählen mehr. Der Vorsprung im Finale ist grösser. `node tests/balance.js` rechnet es nach
- Stille Post: Abgestimmt wird über das beste Team statt über eine Kette

Sonst:

- Handyansichten aufgeräumt, `tests/ansichten.html` zeigt alle nebeneinander
- `tests/browser.js` kann mehr Teams und mehrere Handys pro Team, und mehrere Läufe gehen gleichzeitig

Enthält auch alles aus 1.1.2 bis 1.2.1. Diese Versionen gab es nie einzeln zum Herunterladen.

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
