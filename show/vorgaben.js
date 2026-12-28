// Einstellungen, Spielmischungen, Items und Ereignisse als reine Daten. Diese Datei lesen der Fernseher und das Handy des Game Masters
// Gleich wie in der Datei VERSION, tests/pruefe.js vergleicht
const STAND='1.7.0';
const OPT0={proberunde:'knopf',probemini:1,mix:'bunt',folge:'rad',auto:0,finale:'krone',malus:1,j2:2,j3:1,j5:0,jd2:800,jd3:1500,jd5:2500,jwann:'spiel',spurt:0,stufe:1,gegen:1,items:1,istart:2,inach:'letzte',einb:0,iaus:[],ev:.45,hilfe:1,evaus:[],fx:'auto',laut:.2,verzug:0};
OPT0.lied='mix';// Ohrwurm: eigene Songs, nachgespielte oder gemischt
// g = Gruppe, k = Schlüssel, v = Auswahl [Wert, Text], h = Hilfe, wenn = nur zeigen, falls die andere Einstellung an ist
const OPTS=[
 {g:'Ablauf',i:sy('klappe'),l:[
  {k:'folge',n:'Wie kommt das nächste Spiel?',v:[['rad','Glücksrad'],['reihe','Direkt hintereinander']]},
  {k:'auto',n:'Weiterschalten',v:[[0,'Von Hand'],[14,'Von allein, gemütlich'],[7,'Von allein, flott']],h:'Von allein drücken sich nur «Weiter», «Los gehts» und Ähnliches. Ob eine Antwort stimmt, entscheidet immer ihr.'},
  {k:'proberunde',n:'Proberunde vor einem Spiel',v:[['knopf','Auf Knopfdruck'],['auto','Vor jedem neuen Spiel'],['aus','Aus']],h:'Eine Runde des echten Spiels zum Üben. Nichts davon zählt. Auf Knopfdruck startet sie am PC, der Game Master oder die Mehrheit der Handys.'},
  {k:'probemini',n:'Auch einzelne Minispiele proben',v:[[1,'Ja'],[0,'Nein']],wenn:'proberunde',h:'In der Spielhölle, der Arena und im Zwischenspiel steht dann vor jedem Minispiel «Kurz proben».'},
  {k:'malus',n:'Falsch gebuzzert',v:[[1,'Kostet Punkte'],[0,'Kostet nichts']]},
  {k:'einb',n:'Mehrere Handys im Team',v:[[0,'Alle dürfen buzzern'],[1,'Reihum eines pro Team']],h:'Reihum ist fairer, wenn eure Teams verschieden gross sind: Pro Frage hat dann nur ein Handy im Team den Buzzer.'},
  {k:'stufe',n:'Schwierigkeit der Arena',v:[[0,'Locker'],[1,'Schwer'],[2,'Albtraum']],h:'Die Arena besteht aus Arcade-Spielen mit einem Knopf, bei den Leuchtschlangen mit zweien. Schwerer heisst schneller und mit mehr Hindernissen.'},
  {k:'gegen',n:'Minispiele «Alle gegen den Ersten»',v:[[1,'An'],[0,'Aus']],h:'Das führende Team tritt allein gegen alle anderen an, in der Spielhölle, im Zwischenspiel und bei «Nur Minispiele». Einzeln antippen könnt ihr sie immer.'},
  {k:'finale',n:'Finale',v:[['krone','Kampf um die Krone'],['alt','Einsätze setzen'],['aus','Kein Finale']]}]},
 {g:'Joker',i:sy('karte'),l:[
  {k:'j2',n:'Joker ×2 pro Team',v:[[0,'0'],[1,'1'],[2,'2'],[3,'3']],h:'Ein Joker gilt für ein ganzes Spiel: Mit ×2 zählen eure Pluspunkte doppelt. Alle setzen ihn heimlich.'},
  {k:'j3',n:'Joker ×3 pro Team',v:[[0,'0'],[1,'1'],[2,'2'],[3,'3']]},
  {k:'j5',n:'Joker ×5 pro Team',v:[[0,'0'],[1,'1'],[2,'2'],[3,'3']]},
  {k:'jwann',n:'Wann setzt ihr den Joker?',v:[['spiel','Sobald das Spiel feststeht'],['rad','Blind, bevor das Rad dreht']],h:'Blind gilt nur fürs Glücksrad. Tippt ihr ein Spiel direkt an oder spielt ihr der Reihe nach, kennt ihr es beim Setzen schon.'},
  {k:'jd2',n:'×2 bringt höchstens',v:[[400,'400'],[800,'800'],[1200,'1’200'],[0,'Ohne Grenze']],wenn:'j2',h:'So viele Punkte extra pro Spiel. Danach zählt alles wieder einfach.'},
  {k:'jd3',n:'×3 bringt höchstens',v:[[700,'700'],[1500,'1’500'],[2500,'2’500'],[0,'Ohne Grenze']],wenn:'j3'},
  {k:'jd5',n:'×5 bringt höchstens',v:[[1000,'1’000'],[2500,'2’500'],[4000,'4’000'],[0,'Ohne Grenze']],wenn:'j5'},
  {k:'spurt',n:'Endspurt',v:[[0,'Aus'],[1,'Letztes Spiel ×2'],[2,'Letzte zwei ×2']],h:'Am Schluss zählen alle Pluspunkte doppelt.'}]},
 {g:'Items',i:sy('sack'),l:[
  {k:'items',n:'Items zum Einsetzen',v:[[1,'An'],[0,'Aus']],h:'Kleine Hilfen und Gemeinheiten. Einsetzen, während ein Spiel läuft: am Handy oder am PC mit einem Klick auf euer Team.'},
  {k:'istart',n:'Items zu Beginn',v:[[0,'0'],[1,'1'],[2,'2'],[3,'3'],[5,'5']],wenn:'items'},
  {k:'inach',n:'Nachschub nach jedem Spiel',v:[['aus','Keiner'],['letzte','Für ein Team weiter hinten'],['alle','Für alle']],wenn:'items'},
  {k:'iaus',n:'Diese Items sind dabei',liste:'ITEMS',wenn:'items'}]},
 {g:'Überraschungen',i:sy('wuerfel'),l:[
  {k:'ev',n:'Wie oft?',v:[[0,'Nie'],[.2,'Selten'],[.45,'Manchmal'],[.8,'Oft']]},
  {k:'hilfe',n:'Aufholhilfe',v:[[0,'Aus'],[1,'Sanft'],[2,'Stark']],h:'Wer hinten liegt, hat öfter Glück. Bei «Stark» gibt es im Finale auch Rückenwind.'},
  {k:'evaus',n:'Diese Ereignisse sind dabei',liste:'EREIG',wenn:'ev'}]},
 {g:'Bild und Ton',i:sy('glanz'),l:[
  {k:'lied',n:'Der Ohrwurm spielt',v:[['mix','Gemischt'],['eigen','Nur eigene Songs'],['nach','Nur nachgespielte']],h:'Eigene Songs kommen aus dem Ordner «Musik» neben dem Programm. Wie das geht, steht am PC in der Einrichtung unter «Spiele».'},
  {k:'fx',n:'Effekte am Fernseher',v:[['auto','Automatisch'],['voll','Volle Pracht'],['spar','Sparsam']],h:'«Sparsam» hält Hintergrund und Schnee still, falls es ruckelt.'},
  {k:'laut',n:'Musik',v:[[0,'Aus'],[.1,'Leise'],[.2,'Normal'],[.32,'Laut']]},
  // Am PC ist das ein Regler, siehe verzugZeile(). Der Game Master wählt am Handy aus diesen Stufen
  {k:'verzug',n:'Verspätetes Bild ausgleichen (ms)',v:[[-1,'Aus'],...[0,50,100,150,200,250,300,400,500,600,800].map(x=>[x,String(x)])],h:'Für schnelle Spiele, wenn das Bild kabellos auf den Fernseher kommt.'}]}];
// Diese Einstellungen gehören zum PC und nicht zur Show
const AMGERAET=['fx','laut','verzug'];
const STILE={
 klassisch:{n:'Klassisch',i:sy('zylinder'),t:'Nur ihr und euer Können.',o:{j2:1,j3:0,j5:0,spurt:0,items:0,ev:0,hilfe:0,finale:'alt',iaus:[],evaus:[]}},
 party:{n:'Party',i:sy('knaller'),t:'Von allem etwas. Für die meisten Abende richtig.',o:{j2:2,j3:1,j5:0,spurt:0,items:1,istart:2,inach:'letzte',ev:.45,hilfe:1,finale:'krone',iaus:[],evaus:[]}},
 chaos:{n:'Chaos',i:sy('wirbel'),t:'Alles auf Anschlag. Auf eigene Gefahr.',o:{j2:2,j3:2,j5:1,spurt:2,items:1,istart:3,inach:'alle',ev:.8,hilfe:2,finale:'krone',iaus:[],evaus:[]}}};
const MIXE={
 bunt:{n:'Alles gemischt',i:sy('rad'),t:'Von allem das Beste'},
 mitmach:{n:'Mitmachen',i:sy('masken'),t:'Zeichnen, vorspielen, flunkern'},
 quiz:{n:'Nur Quiz',i:sy('hirn'),t:'Wissen, schätzen, raten'},
 bild:{n:'Bild und Ton',i:sy('bild'),t:'Fotos, Logos, Flaggen, Musik'},
 mini:{n:'Nur Minispiele',i:sy('joystick'),t:'Eines nach dem anderen'},
 games:{n:'Gaming-Abend',i:sy('gamepad'),t:'Alles über Games, mit Boss und Beute'},
 eigen:{n:'Eigene Auswahl',i:sy('hand'),t:'Unten antippen, was ihr wollt'}};
// Länge des Abends: Kennung, Name, Ziel in Minuten
const LAENGEN=[['kurz','Kurz',55],['normal','Normal',110],['omega','Omega',230]];
const zeitText=m=>m<80?`etwa ${Math.max(10,Math.round(m/5)*5)} Min.`:`etwa ${String(Math.round(m/30)/2).replace('.5','½')} Std.`;
// Die wichtigsten Schalter. Alles andere steckt hinter «Alles einzeln einstellen»
const SCHALT={
 items:{n:'Items',i:sy('sack'),t:'Angriffe und Hilfen direkt vom Handy',an:{items:1},aus:{items:0}},
 ev:{n:'Überraschungen',i:sy('wuerfel'),t:'Vor manchen Spielen passiert etwas Verrücktes',an:{ev:.45},aus:{ev:0}},
 joker:{n:'Joker',i:sy('karte'),t:'Heimlich setzen, dann zählen eure Punkte mehrfach',an:{j2:2,j3:1},aus:{j2:0,j3:0,j5:0}},
 finale:{n:'Grosses Finale',i:sy('krone'),t:'Die Krone entscheidet. Aus: nur die Punkte',an:{finale:'krone'},aus:{finale:'aus'}},
 hilfe:{n:'Aufholhilfe',i:sy('wind'),t:'Wer weit hinten liegt, hat öfter Glück',an:{hilfe:1},aus:{hilfe:0}},
 malus:{n:'Strafpunkte',i:sy('pst'),t:'Falsch buzzern kostet Punkte',an:{malus:1},aus:{malus:0}}};
const schaltAn=(k,o)=>Object.entries(SCHALT[k].aus).some(([x,v])=>o(x)!==v);
// art: ich = hilft dem eigenen Team, du = trifft ein anderes Team, mit freund ist es nett gemeint. fin = geht auch im Finale
// t = was es tut, wann = wann es sich lohnt, o und rat = was das getroffene Team am Handy liest. sel = seltener beim Nachschub (1 ist normal)
const ITEMS={
 schild:{n:'Schutzschild',i:sy('schild'),art:'ich',fin:1,t:'Der nächste Angriff eines anderen Teams prallt ab.',wann:'Früh einsetzen. Es bleibt, bis es gebraucht wird, und fängt im Finale auch einen Sturz auf.'},
 spiegel:{n:'Spiegel',i:sy('spiegel'),art:'ich',fin:1,sel:.7,t:'Der nächste Angriff fliegt zurück und trifft das Team, das ihn geworfen hat.',wann:'Wenn ihr vorne liegt. Dann zielen alle auf euch.'},
 turbo:{n:'Turbo',i:sy('rakete'),art:'ich',t:'Eure nächsten Pluspunkte zählen doppelt, höchstens 300 extra. Geht nur, bevor die Lösung kommt.',wann:'Vor einer Frage, die viel wert ist.'},
 zeit:{n:'Extrazeit',i:sy('uhr'),art:'ich',fin:1,t:'Läuft euch die Uhr ab, bekommt nur ihr noch acht Sekunden.',wann:'Bei Aufgaben zum Tippen, Sortieren und Verteilen. Bleibt, bis ihr es braucht.'},
 spick:{n:'Spickzettel',i:sy('spick'),art:'ich',fin:1,t:'Streicht falsche Antworten oder grenzt eine Schätzung ein. Im Finale streicht er nur eine.',wann:'Sobald eine Frage dasteht, die ihr nicht wisst.'},
 los:{n:'Glückslos',i:sy('los'),art:'ich',t:'Sofort bis zu 400 Punkte. Oder eine Niete.',wann:'Jederzeit, es ist reines Glück.'},
 wette:{n:'Wette',i:sy('kleeblatt'),art:'ich',t:'Ihr wettet, dass ihr in diesem Spiel zur besseren Hälfte gehört. Stimmt es: 200 Punkte. Sonst: 50 weg.',wann:'Bei eurem Lieblingsspiel, gleich am Anfang. Fallen die ersten Punkte, ist es zu spät.'},
 handschlag:{n:'Handschlag',i:sy('handschlag'),art:'du',freund:1,t:'Sucht euch ein Team aus. Am Ende des Spiels bekommt jedes von euch ein Drittel dazu, was das andere ab jetzt holt, höchstens 200.',wann:'Früh im Spiel, mit einem Team, das hier stark ist.',o:'gibt euch die Hand.',rat:'Am Ende des Spiels bekommt ihr beide Punkte dazu.'},
 spion:{n:'Spion',i:sy('spion'),art:'du',fin:1,t:'Ihr seht, was ein anderes Team gerade antwortet.',wann:'Bei Fragen, die alle gleichzeitig beantworten. Nehmt ein Team, das sich auskennt.'},
 eis:{n:'Eiswürfel',i:sy('eis'),art:'du',fin:1,t:'Friert die Handys eines Teams sechs Sekunden ein, bei schnellen Spielen und im Finale kürzer.',wann:'Genau dann, wenn eine neue Frage kommt.',o:'friert euch ein!',rat:'Es taut gleich wieder.'},
 kopf:{n:'Kopfstand',i:sy('kopf'),art:'du',fin:1,t:'Zwölf Sekunden kopfüber: Der Buzzer kreist, Wörter stehen verkehrt, Tippen geht rückwärts.',wann:'Kurz bevor sie buzzern oder tippen müssen.',o:'stellt euch auf den Kopf!',rat:'Handy umdrehen hilft ein bisschen.'},
 tinte:{n:'Tintenfisch',i:sy('tinte'),art:'du',fin:1,t:'Spritzt die Handys voll. Erst wischen, dann antworten.',wann:'Wenn es schnell gehen muss.',o:'spritzt euch voll!',rat:'Mit dem Finger wegwischen.'},
 schrumpf:{n:'Schrumpfstrahl',i:sy('schrumpf'),art:'du',fin:1,t:'Zwölf Sekunden lang ist alles winzig und huscht davon.',wann:'Wenn sie zielen oder zeichnen müssen.',o:'schrumpft euch!',rat:'Wartet, bis der Knopf kurz stillhält.'},
 salat:{n:'Buchstabensalat',i:sy('salat'),art:'du',fin:1,t:'Zwölf Sekunden verwürfelte Wörter. Beim Buzzern stimmt nur einer von sechs Knöpfen.',wann:'Wenn sie viel lesen müssen.',o:'verwürfelt alles!',rat:'Die Fragen stehen richtig am Fernseher.'},
 magnet:{n:'Magnet',i:sy('magnet'),art:'du',t:'Zieht einem anderen Team ein zufälliges Item aus der Tasche. Es gehört jetzt euch.',wann:'Bei einem Team mit voller Tasche.',o:'zieht euch ein Item weg!',rat:'Ein Schutzschild hätte geholfen.'},
 blut:{n:'Taschendieb',i:sy('dieb'),art:'du',t:'Die Hälfte ihres nächsten Gewinns ab 100 Punkten landet bei euch, höchstens 200.',wann:'Bei einem Team, das gerade einen Lauf hat.',o:'schickt euch einen Taschendieb.',rat:'Von eurem nächsten Gewinn ab 100 Punkten geht die Hälfte weg.'},
 fluch:{n:'Fluch',i:sy('fluch'),art:'du',t:'Bis zum Ende des Spiels müssen sie etwas Albernes tun. Wer es vergisst, wird erwischt und zahlt 50.',wann:'Gleich am Anfang des Spiels.',o:'verflucht euch!',rat:'Haltet euch daran, sonst kostet es 50 Punkte.'}};
/* Wie stark Angriffe sind, alles in Sekunden. dauer je Lage: tempo = Tempoquiz, spiel = Geschicklichkeit, wo ein Aussetzer das Aus bedeuten kann
   ruhe: Schonzeit nach einem Angriff. Nach zwei Angriffen innert serie gilt die lange ruhe2, darum trifft es nie jemanden dreimal hintereinander
   warte: So lange wartet ein Angriff am Handy auf die nächste Aufgabe. finale: dort zählt jede Frage, darum gibt es weniger und kürzere Angriffe */
const ITEMREGEL={ruhe:20,ruhe2:75,serie:180,warte:60,
 dauer:{normal:{eis:6,tinte:14,sonst:12},tempo:{eis:2,tinte:5,sonst:5},spiel:{eis:1.5,tinte:5,sonst:6},finale:{eis:3,tinte:7,sonst:7}},
 finale:{ruhe:60,ruhe2:120,angriffe:2,spick:1}};
const EREIG={
 gold:{n:'Goldene Runde',i:sy('gold'),t:'Alle Pluspunkte zählen in diesem Spiel doppelt.'},
 hoch:{n:'Hochspannung',i:sy('blitz'),t:'Plus und Minus zählen doppelt.'},
 wind:{n:'Rückenwind',i:sy('wind'),t:'Die hintere Hälfte bekommt in diesem Spiel mehr Punkte, der letzte Platz am meisten.'},
 robin:{n:'Robin Hood',i:sy('bogen'),t:'Ein Drittel der Punkte des ersten Platzes geht an die hintere Hälfte.'},
 kopfgeld:{n:'Kopfgeld',i:sy('ziel'),t:'Wer in diesem Spiel mehr holt als der erste Platz, teilt sich 300 Punkte.'},
 bund:{n:'Zwangsbündnis',i:sy('bund'),t:'Immer zwei Teams zählen zusammen. Das beste Bündnis bekommt 150 Punkte pro Team.'},
 dunkel:{n:'Stromausfall',i:sy('stecker'),t:'Niemand sieht den Punktestand, bis das Spiel vorbei ist.'},
 regen:{n:'Itemregen',i:sy('geschenk'),t:'Alle Teams bekommen ein Item, die hintere Hälfte zwei.'},
 paeckli:{n:'Überraschungspäckli',i:sy('schleife'),t:'Die hintere Hälfte bekommt Punkte geschenkt, je nach Rückstand.'},
 steuer:{n:'Steuerrechnung',i:sy('rechnung'),t:'Der erste Platz zahlt zehn Prozent an alle anderen.'},
 jackpot:{n:'Jackpot-Frage',i:sy('geld'),t:'Eine einzige Buzzer-Frage für 300 Punkte.'},
 schnapp:{n:'Schnapp mich!',i:sy('held'),t:'Gleich taucht das Maskottchen auf. Wer zuerst buzzert, fängt es.'},
 mut:{n:'Mutprobe',i:sy('feuer'),t:'Eine Person muss sich trauen, dafür gibt es 150 Punkte.'},
 tausch:{n:'Taschentausch',i:sy('tausch'),t:'Alle Teams geben ihre Items eins weiter.'},
 nachschub:{n:'Joker-Nachschub',i:sy('karte'),t:'Die hintere Hälfte der Tabelle bekommt einen ×2-Joker.'}};
