// Regeltexte der Minispiele und Arena-Spiele, dazu die Bildhilfe im Vorspann. Muss vor optionen.js geladen werden, denn dort entstehen daraus die Einzelspiele.
// Massstab: Wer die Show zum ersten Mal sieht, weiss nach acht Sekunden, was zu tun ist, womit und wofür es Punkte gibt.
// Ein neues Minispiel bringt seinen Text selbst mit (r in mini oder ARENA). Steht es auch hier, gilt der Text von hier
const MINIR={
 stopp:'Oben steht eine Zeit, zum Beispiel 9 Sekunden. Zählt im Kopf mit und drückt genau dann. Nach drei Sekunden verschwindet die Uhr. Wer am nächsten dran ist, gewinnt.',
 reflex:'Wartet, bis auf dem Fernseher «Jetzt!» steht, dann sofort drücken. Zu früh gedrückt? Dann setzt ihr diesen Versuch aus. Wer zuerst zwei Versuche gewinnt, holt den Sieg.',
 wolke:'Drei Sekunden lang seht ihr viele Punkte. Schätzt, wie viele es waren, und tippt die Zahl ein. Die beste Schätzung gewinnt.',
 sturm:'Drückt zehn Sekunden lang, so oft ihr könnt. Nur ein Finger! Wer am häufigsten drückt, gewinnt.',
 farbe:'Ein Farbwort erscheint, zum Beispiel «Rot». Drückt nur, wenn es auch in dieser Farbe geschrieben ist. Das schnellste Team bekommt einen Punkt, ein falscher Druck kostet einen. Nach fünf passenden Wörtern ist Schluss.',
 tresor:'Ein Zeiger dreht sich. Drückt, wenn er genau auf dem roten Strich im goldenen Feld steht. Vier Schlösser, jedes dreht schneller. Wer insgesamt am wenigsten danebenliegt, gewinnt.',
 takt:'Hört zuerst acht Schläge lang nur zu. Dann wird es still, und ihr drückt im gleichen Takt weiter, wieder acht Mal. Wer dem Takt am nächsten bleibt, gewinnt.',
 maulwurf:'Schaut ein Maulwurf aus dem Loch, drückt sofort. Kommt etwas anderes, lasst die Finger weg. Das schnellste Team bekommt einen Punkt, jeder Fehlgriff kostet einen.',
 einundzwanzig:'Karte um Karte wird aufgedeckt und zusammengezählt, für alle gleich. Drückt, um bei dieser Summe auszusteigen. Am nächsten an 21 gewinnt. Wer bei mehr als 21 noch dabei ist, geht leer aus.',
 ampel:'Bei Grün drückt ihr, so schnell ihr könnt: Jeder Druck ist ein Schritt. Bei Rot sofort aufhören, sonst rutscht ihr zurück. Wer zuerst im Ziel ist, gewinnt.',
 zapf:'Einmal drücken öffnet den Hahn, nochmals drücken schliesst ihn. Füllt das Glas genau bis zum Strich. Zwei Gläser zählen zusammen, das zweite schäumt. Wer am wenigsten danebenliegt, gewinnt.',
 merk:'Der Fernseher zeigt eine Folge von Farben. Tippt sie auf dem Handy in der gleichen Reihenfolge nach. Jede Runde kommt eine Farbe dazu. Ein Fehler, und ihr seid raus. Wer am längsten durchhält, gewinnt.'};
for(const[k,r]of Object.entries(MINIR))if(mini[k])mini[k].r=r;
// Welche Farbe der Bildschirm beim Reflexspiel bekommt, hängt vom Look ab. Darum nennt keine Edition eine
mini18.reflex.r=MINIR.reflex.replace('Zu früh gedrückt','Zu früh gekommen');miniG.reflex.r=MINIR.reflex;
mini18.stopp.r='Haltet durch! Oben steht eine Zeit, zum Beispiel 9 Sekunden. Zählt im Kopf mit und drückt genau dann. Nach drei Sekunden verschwindet die Uhr. Wer am nächsten dran ist, gewinnt.';
mini18.wolke.r='Drei Sekunden lang seht ihr viele Herzen. Schätzt, wie viele es waren, und tippt die Zahl ein. Die beste Schätzung gewinnt.';
mini18.sturm.r=MINIR.sturm;
// Arena, nach dem Namen des Spiels
const ARENAR={
 Hindernisrennen:'Eure Figur rennt von allein. Ein Druck, und sie springt. Es wird immer schneller. Wer hängen bleibt, ist raus. Wer am längsten durchhält, gewinnt.',
 Turmbau:'Ein Block pendelt über eurem Turm. Ein Druck lässt ihn fallen. Was übersteht, bricht ab, und der nächste Block ist schmaler. Wer ganz danebenhaut, ist raus. Nach 40 Sekunden gewinnt der höchste Turm.',
 Flatterhuhn:'Euer Huhn sinkt von allein. Jeder Druck lässt es ein Stück hochflattern. Fliegt durch die Lücken, ohne anzustossen. Ihr habt zwei Leben. Das letzte Huhn in der Luft gewinnt.',
 'Jeton-Sumo':'Um eure Figur dreht sich ein Pfeil. Ein Druck stösst euch genau in diese Richtung. Schubst die anderen von der Platte, sie wird immer kleiner. Wer übrig bleibt, gewinnt die Runde. Drei Runden.',
 Schneeballhagel:'Ihr lauft von allein hin und her. Ein Druck, und ihr kehrt um. Weicht den Schneebällen aus, ihr habt zwei Leben. Wer am längsten durchhält, gewinnt.'};
for(const a of ARENA)if(ARENAR[a.n])a.r=ARENAR[a.n];

/* Bildhilfe im Vorspann: Was tun wir, wer spielt? Jedes Spiel in SPIELE braucht hier eine Zeile, Einzelspiele (mi_, ar_) nicht */
const BEDART={buzz:['glocke','Buzzern, laut antworten'],wahl:['haken','Auswählen'],tipp:['tastatur','Eintippen'],mal:['stift','Zeichnen'],rede:['blase','Reden'],buehne:['masken','Vorspielen'],knopf:['joystick','Nur ein Knopf'],sort:['tausch','Sortieren'],setz:['geld','Setzen'],hau:['hand','Schnell drücken']},
 BEDWER={alle:['team','Alle gleichzeitig'],reihum:['uhr','Ein Team nach dem anderen'],einer:['team','Eine Person pro Team'],schnell:['blitz','Das schnellste Team']},
 BEDIEN={bust:['tipp','setz','alle'],wand:['buzz','schnell'],blitz:['buzz','schnell'],echt:['wahl','alle'],reihe:['sort','alle'],wer:['buzz','schnell'],emoji:['buzz','schnell'],raus:['buzz','schnell'],umriss:['buzz','schnell'],ohr:['buzz','schnell'],hoelle:['knopf','einer'],verbot:['rede','reihum'],buehne:['buehne','buzz','reihum'],euch:['wahl','alle'],tempo:['wahl','alle'],fall:['setz','alle'],flunker:['tipp','wahl','alle'],krakel:['mal','buzz','reihum'],post:['mal','tipp','alle'],bombe:['rede','knopf','reihum'],top:['tipp','alle'],flagge:['buzz','schnell'],logo:['buzz','schnell'],misch:['buzz','schnell'],pixel:['buzz','schnell'],pferde:['setz','hau','alle'],arena:['knopf','einer'],eure:['buzz','schnell'],nie:['tipp','alle'],karten:['rede','reihum'],spruch:['rede','reihum'],boss:['wahl','alle'],loot:['wahl','reihum']};
