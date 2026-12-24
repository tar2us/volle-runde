Zip für euer System herunterladen, ganz entpacken und «Volle Runde» doppelklicken. Python braucht ihr nicht.

| System | Datei |
| --- | --- |
| Windows | Volle-Runde-Windows.zip |
| Mac mit M1 oder neuer | Volle-Runde-Mac-Apple.zip |
| Älterer Mac mit Intel | Volle-Runde-Mac-Intel.zip |

Fehlt ein System, wird es noch gebaut.

## Beim ersten Start kommt eine Warnung

Das ist normal: Volle Runde hat kein kostenpflichtiges Zertifikat. Ihr müsst es nur einmal freigeben.

**Mac**
1. «Volle Runde» doppelklicken und die Warnung mit «Fertig» schliessen, nicht in den Papierkorb legen.
2. Systemeinstellungen öffnen, «Datenschutz & Sicherheit», ganz nach unten scrollen.
3. Bei «Volle Runde» auf «Trotzdem öffnen» klicken und bestätigen. Fehlt der Knopf, Schritt 1 wiederholen.

Klappt es nicht, oder heisst es «beschädigt»? Das Programm «Terminal» öffnen, den folgenden Befehl mit einem Leerschlag am Ende eingeben, den entpackten Ordner ins Fenster ziehen und Enter drücken:

```
xattr -dr com.apple.quarantine 
```

**Windows:** «Weitere Informationen», dann «Trotzdem ausführen».

**Beide:** Fragt das System nach Netzwerk oder Firewall, erlauben. Sonst finden die Handys die Show nicht. Das schwarze Fenster offen lassen.

Was neu ist, steht im [CHANGELOG](https://github.com/tar2us/volle-runde/blob/main/CHANGELOG.md).
