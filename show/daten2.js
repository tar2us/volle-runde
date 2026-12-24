// Zusatzfragen für den normalen Modus, Teil 1.
// Eine Zeile = eine Frage, Felder mit | getrennt. Neue Zeilen einfach unten an die Liste anhängen.
const zeilen=(s,f)=>s.trim().split('\n').filter(z=>z.trim()&&!z.startsWith('//')).map(z=>f(...z.split('|').map(x=>x.trim())));

/* Blitzduell: Kategorie | Frage | Antwort */
DATEN.blitz.push(...zeilen(`
Schlecht erklärt|Frau verliert nachts einen Schuh und muss deswegen heiraten.|Aschenputtel (Cinderella)
Schlecht erklärt|Familie fliegt in die Ferien und merkt erst im Flugzeug, dass ein Kind fehlt.|Kevin – Allein zu Haus
Schlecht erklärt|Zwei Kinder knabbern das Haus einer Rentnerin an und schubsen sie in den Ofen.|Hänsel und Gretel
Schlecht erklärt|Kleiner Mann wandert drei Filme lang, um Schmuck zu entsorgen.|Der Herr der Ringe
Schlecht erklärt|Millionär verkleidet sich als Fledermaus, statt in Therapie zu gehen.|Batman
Schlecht erklärt|Teenagerin verliebt sich in einen uralten Mann, der in der Sonne glitzert.|Twilight (Bis(s) zum Morgengrauen)
Schlecht erklärt|Frau lässt Mann im Eiswasser hängen, obwohl auf der Tür noch Platz war.|Titanic
Schlecht erklärt|Bub redet mit toten Leuten, und sein Therapeut merkt erst am Schluss etwas.|The Sixth Sense
Schlecht erklärt|Löwenkind haut nach einem Todesfall ab und isst jahrelang Käfer.|Der König der Löwen
Schlecht erklärt|Freizeitpark mit Riesenechsen schafft es nie bis zur Eröffnung.|Jurassic Park
Schlecht erklärt|Blaue Riesen wollen einfach nur ihren Baum behalten.|Avatar
Schlecht erklärt|Paketmanager strandet auf einer Insel und befreundet sich mit einem Volleyball.|Cast Away
Schlecht erklärt|Nagetier zieht an den Haaren eines Praktikanten und bekommt dafür fünf Sterne.|Ratatouille
Schlecht erklärt|Ein Fisch verdirbt einem ganzen Dorf die Badesaison.|Der weisse Hai
Schlecht erklärt|Frau isst Obst von einer Fremden und fällt ins Koma, sieben Männer sind traurig.|Schneewittchen
Schlecht erklärt|Wolf verkleidet sich als Rentnerin und liegt im falschen Bett.|Rotkäppchen
Schlecht erklärt|Junge Frau darf nie zum Coiffeur, und ihr Besuch klettert an der Frisur hoch.|Rapunzel
Schlecht erklärt|Ein Holzbub lügt, und jeder sieht es ihm sofort an.|Pinocchio
Schlecht erklärt|Alter Mann bindet Ballone an sein Haus, um den Nachbarn zu entkommen.|Oben
Schlecht erklärt|Frau freundet sich mit dem Geschirr ihres Entführers an und heiratet ihn am Schluss.|Die Schöne und das Biest
Um die Ecke|Wie viele Monate haben 28 Tage?|Alle zwölf
Um die Ecke|Was ist schwerer: ein Kilo Federn oder ein Kilo Blei?|Beides gleich schwer
Um die Ecke|Wie viele Tiere von jeder Art nahm Moses mit auf die Arche?|Keine, das war Noah
Um die Ecke|Du überholst beim Rennen den Zweiten. Auf welchem Platz bist du jetzt?|Auf dem zweiten
Um die Ecke|Was wird immer nasser, je mehr es trocknet?|Ein Badetuch
Um die Ecke|Was hat viele Zähne und kann trotzdem nicht beissen?|Ein Kamm
Um die Ecke|Es wird grösser, je mehr man davon wegnimmt. Was ist es?|Ein Loch
Um die Ecke|Was gehört dir, aber andere brauchen es viel öfter als du?|Dein Name
Um die Ecke|Welches Wort wird in jedem Wörterbuch falsch geschrieben?|Das Wort «falsch»
Um die Ecke|Was hat Städte ohne Häuser und Flüsse ohne Wasser?|Eine Landkarte
Um die Ecke|Zwei Väter und zwei Söhne essen je ein Ei, es sind aber nur drei Eier weg. Warum?|Es sind Grossvater, Vater und Sohn
Um die Ecke|Was hat ein Auge und kann trotzdem nichts sehen?|Eine Nadel
Um die Ecke|Wie oft kann man 5 von 25 abziehen?|Einmal, danach sind es nur noch 20
Um die Ecke|Ein Hahn legt ein Ei genau auf den Dachgiebel. Auf welche Seite rollt es?|Hähne legen keine Eier
Um die Ecke|Was geht durchs Fenster, ohne es kaputt zu machen?|Das Licht
Um die Ecke|Was kommt in der Nacht und im Garten genau einmal vor, im Bett aber nie?|Der Buchstabe A
Tiere|Wie heisst das Junge vom Hund?|Welpe
Tiere|Wie heisst eine Familie von Wölfen?|Rudel
Tiere|Welches Insekt leuchtet nachts mit dem Hinterteil?|Glühwürmchen
Tiere|Welcher Fisch pumpt sich bei Gefahr zur stacheligen Kugel auf?|Kugelfisch
Tiere|Wie viele Beine hat ein Insekt?|Sechs
Tiere|Welches Alpentier pfeift, wenn Wanderer kommen?|Murmeltier
Tiere|Welches schwarz-weisse Tier verteidigt sich mit Gestank?|Stinktier
Tiere|Was frisst ein Koala fast den ganzen Tag?|Eukalyptusblätter
Tiere|Welches kleine Reptil kann bei Gefahr den Schwanz abwerfen?|Eidechse
Tiere|Welche Hunderasse hat Punkte und im Film 101 Verwandte?|Dalmatiner
Tiere|Welches Tier liefert die feine Kaschmirwolle?|Ziege
Tiere|Welcher Vogel gilt als Symbol für den Frieden?|Taube
Tiere|Welches Tier trägt sein Haus auf dem Rücken und lässt eine Schleimspur zurück?|Schnecke
Tiere|Wie hiess das berühmte Schaf, das 1996 aus einer Zelle geklont wurde?|Dolly
Film und Serien|Wie heissen die gelben Helfer des Superschurken Gru?|Minions
Film und Serien|Welcher Superheld wird gross und grün, wenn er wütend ist?|Hulk
Film und Serien|Wie heisst der Hammer von Marvels Thor?|Mjölnir
Film und Serien|Welcher kleine blau-weisse Roboter aus «Star Wars» redet nur in Pieptönen?|R2-D2
Film und Serien|Wie heisst der schwarze Drache in «Drachenzähmen leicht gemacht»?|Ohnezahn
Film und Serien|Welche Fee flattert neben Peter Pan her?|Tinkerbell (Glöckchen, Naseweis)
Film und Serien|Welches Kindermädchen reist mit dem Regenschirm an?|Mary Poppins
Film und Serien|Wie heisst der steinreiche Onkel von Donald Duck?|Dagobert Duck
Film und Serien|Wie heissen die drei Neffen von Donald Duck?|Tick, Trick und Track
Film und Serien|Welcher Hund löst mit Shaggy und Co. Rätsel in der Mystery Machine?|Scooby-Doo
Film und Serien|Welches Tier grüsst Bill Murray im Film jeden Tag aufs Neue?|Murmeltier
Film und Serien|Welches Gebäck liebt Homer Simpson über alles?|Donut
Film und Serien|Wer spielt den Captain Jack Sparrow?|Johnny Depp
Film und Serien|In welcher Serie werden Einwohner in roten oder grünen Trainern zu tödlichen Kinderspielen eingeladen?|Squid Game
Film und Serien|Wie heisst der beste Freund von Harry Potter mit den roten Haaren?|Ron Weasley
Film und Serien|Wie heisst das Schwein, das mit seiner Familie in Matschpfützen springt?|Peppa Wutz (Peppa Pig)
Musik|Wie viele Saiten hat eine normale Gitarre?|Sechs
Musik|Welche Band sang «Bohemian Rhapsody»?|Queen
Musik|Mit welchem Lied gewann ABBA 1974 den Eurovision Song Contest?|Waterloo
Musik|Wer gewann 2024 den Eurovision Song Contest für die Schweiz?|Nemo
Musik|Welche Britin fragt in einem Hit einfach nur «Hello»?|Adele
Musik|Wer brachte mit «Thriller» die Zombies zum Tanzen?|Michael Jackson
Musik|Wie heisst der Schnörkel ganz links am Anfang der Notenlinien?|Notenschlüssel
Musik|Welcher Komponist wurde taub und schrieb trotzdem weiter?|(Ludwig van) Beethoven
Musik|Welches Schweizer Blasinstrument passt in kein Handgepäck?|Alphorn
Musik|Welcher Berner Mundartrocker sang «Alperose»?|Polo Hofer
Musik|Wie nennt man eine Gruppe von genau vier Musizierenden?|Quartett
Musik|Welches Instrument spielt Lisa Simpson?|Saxofon
Essen und Trinken|Welche Frucht trägt ihre Samen aussen?|Erdbeere
Essen und Trinken|Wie heisst die scharfe grüne Paste zum Sushi?|Wasabi
Essen und Trinken|Welche Pflanze macht das Bier bitter?|Hopfen
Essen und Trinken|Von welchem Gemüse bekommt Popeye seine Kraft?|Spinat
Essen und Trinken|Welche Nuss steckt in Nutella?|Haselnuss
Essen und Trinken|Wie heisst die kalte Gemüsesuppe aus Spanien?|Gazpacho
Essen und Trinken|Welcher Schweizer Käse ist berühmt für seine grossen Löcher?|Emmentaler
Essen und Trinken|Welche grüne Zitrusfrucht gehört in den Mojito?|Limette
Essen und Trinken|Welches Getreide macht aus Bouillon einen Risotto?|Reis
Essen und Trinken|Aus welchem Land kommt der Gouda?|Niederlande (Holland)
Essen und Trinken|Welches Gewürz kommt als Stange und steckt in den Zimtsternen?|Zimt
Essen und Trinken|Woraus wird Popcorn gemacht?|Mais
Essen und Trinken|Wie nennt man in der Schweiz einen Kaffee mit Schnaps?|Kafi Schnaps, Kafi Luz oder Kafi fertig
Essen und Trinken|Welche Schweizer Schokolade ist dreieckig wie ein Berg?|Toblerone
Sport|Wie viele Leute eines Volleyballteams stehen auf dem Feld?|Sechs
Sport|Wie viele Minuten dauert ein Fussballspiel ohne Nachspielzeit?|90
Sport|Womit schrubbt man beim Curling das Eis?|Mit dem Besen
Sport|In welcher Sportart schlägt man einen Homerun?|Baseball
Sport|Rund wie viele Kilometer lang ist ein Marathon?|42
Sport|Welche Schweizer Sportart findet im Sägemehl statt?|Schwingen
Sport|Was bekommt der Schwingerkönig am Eidgenössischen als Hauptpreis?|Einen Muni (Stier)
Sport|Welches Land wurde 2022 Fussball-Weltmeister der Männer?|Argentinien
Sport|Wie heisst die schwarze Scheibe beim Eishockey?|Puck
Sport|Welcher Nidwaldner gewann 2022 Olympiagold im Riesenslalom?|Marco Odermatt
Sport|Bei welchem Sport ruft man «Fore!», bevor der Ball jemanden trifft?|Golf
Wissen|Welche Farbe entsteht aus Blau und Gelb?|Grün
Wissen|Welcher Stern ist der Erde am nächsten?|Die Sonne
Wissen|Welches ist das härteste natürliche Mineral?|Diamant
Wissen|Welche Kraft holt jeden Apfel auf den Boden?|Schwerkraft (Gravitation)
Wissen|Wie viele Sekunden hat eine Stunde?|3600
Wissen|Welches Metall ist bei Zimmertemperatur flüssig?|Quecksilber
Wissen|Wie viele Grad hat ein rechter Winkel?|90
Wissen|Was ist die Wurzel aus 81?|9
Wissen|Welche Blutgruppe können in der Not fast alle bekommen?|0 negativ
Wissen|Wie heisst das Gegenteil von konkav?|Konvex
Wissen|Mit welchem Gerät schaut man sich Sterne an?|Teleskop
Wissen|Wie nennt man die Angst vor engen Räumen?|Klaustrophobie (Platzangst)
Geografie|Wie heisst die Hauptstadt von Kanada?|Ottawa
Geografie|Wie heisst die Hauptstadt von Australien?|Canberra
Geografie|Welches ist flächenmässig das grösste Land der Erde?|Russland
Geografie|Welcher Ozean liegt zwischen Europa und Amerika?|Atlantik
Geografie|Welcher Fluss stürzt bei Schaffhausen den Rheinfall hinunter?|Rhein
Geografie|In welchem Kanton liegt Zermatt?|Wallis
Geografie|In welchem Land liegt Draculas Heimat Transsilvanien?|Rumänien
Geografie|Auf welchem Kontinent gibt es keine einzige Hauptstadt?|Antarktis
Geografie|Welche US-Stadt heisst auch «Big Apple»?|New York
Geografie|Welches Land zieht sich als langer, dünner Streifen an Südamerikas Westküste entlang?|Chile
Kultur|Wer malte die Mona Lisa?|Leonardo da Vinci
Kultur|In welchem Pariser Museum hängt die Mona Lisa?|Louvre
Kultur|Wer schrieb «Romeo und Julia»?|William Shakespeare
Kultur|Welche Schweizerin schrieb «Heidi»?|Johanna Spyri
Kultur|Welcher Künstler malte schmelzende Uhren?|Salvador Dalí
Kultur|Wer baute laut Bibel die Arche?|Noah
Kultur|Welche britische Königin sass 70 Jahre auf dem Thron?|Elizabeth II.
Kultur|Wie heisst Heidis Freund mit den Geissen?|Geissenpeter (Peter)
Schweiz|Welche Nummer wählt man in der Schweiz für die Sanität?|144
Schweiz|Welche Nummer wählt man in der Schweiz für die Feuerwehr?|118
Schweiz|Welches Tier ist auf dem Berner Wappen?|Bär
Schweiz|Wie heisst der Schneemann, der in Zürich am Sechseläuten explodiert?|Böögg
Schweiz|Welcher Pass und Tunnel verbindet Uri mit dem Tessin?|Gotthard
Schweiz|Wie heisst das Schweizer Parlamentsgebäude in Bern?|Bundeshaus
Weihnachten|Welche Farbe hat die Nase von Rentier Rudolph?|Rot
Weihnachten|Wer klaut im Film allen im Dorf Weihnachten?|Der Grinch
Weihnachten|Welche drei Geschenke brachten die Könige aus dem Morgenland?|Gold, Weihrauch und Myrrhe
Weihnachten|Welches Pflänzchen hängt man auf, damit man sich darunter küsst?|Mistelzweig
Weihnachten|Wie heisst der dunkle Begleiter vom Samichlaus?|Schmutzli
Weihnachten|Wie viele Kerzen brennen am vierten Advent?|Vier
`,(cat,q,a)=>({cat,q,a})));

/* Das Finale: Kategorie | Frage | Antwort | Zusatz */
DATEN.finale.push(...zeilen(`
Geografie|Welcher Staat ist vollständig von Südafrika umschlossen?|Lesotho|Der höchste Punkt liegt über 3400 Meter hoch. Es gibt dort sogar ein Skigebiet.
Geografie|Wie heisst die Hauptstadt von Neuseeland?|Wellington|Viele tippen auf Auckland. Wellington ist die südlichste Hauptstadt eines unabhängigen Staates.
Geografie|Welche zwei Länder teilen sich die Insel Hispaniola?|Haiti und die Dominikanische Republik|Kolumbus landete dort 1492 auf seiner ersten Reise.
Geografie|Welche Grossstadt liegt auf zwei Kontinenten, getrennt durch eine Meerenge?|Istanbul|Mitten durch die Stadt fliesst der Bosporus.
Geografie|Welcher See ist der grösste, der ganz in der Schweiz liegt?|Neuenburgersee|Der Genfersee und der Bodensee sind grösser, gehören aber auch den Nachbarn.
Wissenschaft|Wie heisst die Einheit für den elektrischen Widerstand?|Ohm|Benannt nach dem Physiker Georg Simon Ohm.
Wissenschaft|Welches chemische Element trägt das Symbol K?|Kalium|Das K kommt vom lateinischen Kalium, auf Englisch heisst es Potassium.
Wissenschaft|Welcher Wissenschaftler stellte die drei Gesetze der Planetenbewegung auf?|Johannes Kepler|Er merkte als Erster, dass die Bahnen Ellipsen sind.
Wissenschaft|Wer entdeckte 1928 durch Zufall das Penicillin?|Alexander Fleming|Er fand Schimmel in einer Schale, die er vor den Ferien stehen gelassen hatte.
Wissenschaft|Wie heisst das grösste innere Organ des Menschen?|Leber|Rund anderthalb Kilo schwer. Noch grösser ist nur die Haut, aber die liegt aussen.
Wissenschaft|Welche Teilchen im Atomkern haben keine elektrische Ladung?|Neutronen|Die Protonen sind positiv, die Elektronen aussen negativ.
Natur|Welches Säugetier legt Eier und hat einen Schnabel?|Schnabeltier|Die Männchen haben sogar einen Giftsporn an den Hinterbeinen.
Natur|Wie heisst das grösste lebende Reptil der Welt?|Leistenkrokodil|Es wird über sechs Meter lang und schwimmt auch im Meer.
Natur|Wie heissen die Tropfsteine, die von der Decke hängen?|Stalaktiten|Von unten wachsen ihnen die Stalagmiten entgegen. Treffen sie sich, entsteht eine Säule.
Musik|Welcher Komponist schrieb «Die vier Jahreszeiten»?|Antonio Vivaldi|Er war Priester und wurde wegen seiner Haare «der rote Priester» genannt.
Musik|Welche Band veröffentlichte 1973 das Album «The Dark Side of the Moon»?|Pink Floyd|Es blieb über 900 Wochen in den US-Charts.
Musik|Wie hiess der Sänger von Queen mit bürgerlichem Namen?|Farrokh Bulsara|Freddie Mercury kam auf Sansibar zur Welt.
Film|Wer führte Regie bei «Pulp Fiction»?|Quentin Tarantino|Er spielt im Film auch selbst mit und serviert guten Kaffee.
Film|Wie heisst der Computer im Film «2001: Odyssee im Weltraum»?|HAL 9000|Verschiebt man jeden Buchstaben um eins, wird aus HAL übrigens IBM.
Film|Welcher Film gewann 1998 elf Oscars und handelt von einem Untergang?|Titanic|Elf Oscars schafften sonst nur «Ben Hur» und «Der Herr der Ringe 3».
Literatur|Wer schrieb «Der Besuch der alten Dame»?|Friedrich Dürrenmatt|Uraufgeführt wurde das Stück 1956 in Zürich.
Literatur|Wie heisst der Kapitän, der Moby Dick jagt?|Ahab|Sein Schiff heisst Pequod, und sein Bein ist aus Walknochen.
Literatur|In welchem Roman überwacht der «Grosse Bruder» alle Menschen?|1984 (von George Orwell)|Orwell schrieb das Buch 1948 fertig.
Kunst|Welcher Spanier malte das Antikriegsbild «Guernica»?|Pablo Picasso|Es ist fast acht Meter breit und hängt in Madrid.
Kunst|Welcher Künstler schuf in Florenz die riesige Marmorstatue des David?|Michelangelo|Der David ist über fünf Meter hoch und war aus einem verpfuschten Block.
Geschichte|Wie hiess das Passagierschiff, mit dem die Pilgerväter 1620 nach Amerika fuhren?|Mayflower|An Bord waren gut hundert Passagiere.
Geschichte|In welcher Stadt wurde 1914 Erzherzog Franz Ferdinand erschossen?|Sarajevo|Das Attentat löste den Ersten Weltkrieg aus.
Geschichte|Seit welchem Jahr dürfen Frauen in der Schweiz auf nationaler Ebene abstimmen?|1971|Appenzell Innerrhoden führte das kantonale Frauenstimmrecht erst 1990 ein, und nur auf Befehl des Bundesgerichts.
Sprache|Wie nennt man ein Wort, das vorwärts und rückwärts gleich heisst?|Palindrom|Zum Beispiel Rentner, Reliefpfeiler oder Otto.
Sprache|Welches ist nach Muttersprachlern die grösste Sprache der Welt?|Mandarin (Chinesisch)|Zählt man die Fremdsprachler mit, liegt Englisch vorne.
Sport|Welche Farbe hat die Mitte einer olympischen Bogenschiess-Zielscheibe?|Gelb (Gold)|Von innen nach aussen: Gelb, Rot, Blau, Schwarz, Weiss.
Sport|In welcher Sportart gibt es den Ryder Cup?|Golf|Alle zwei Jahre spielt Europa gegen die USA.
Technik|Wie heisst der Erfinder des World Wide Web, der damals am CERN bei Genf arbeitete?|Tim Berners-Lee|Die erste Website der Welt lief 1990 auf seinem Computer in Genf.
Technik|Wie hiess das Passagierflugzeug, das bis 2003 in rund dreieinhalb Stunden von London nach New York flog?|Concorde|Sie flog doppelt so schnell wie der Schall. Dank Zeitverschiebung landete man früher, als man abgeflogen war.
Essen|Welche Stadt gilt als Heimat der Sachertorte?|Wien|Zwei Häuser stritten jahrelang vor Gericht, wer sie «Original» nennen darf.
Essen|Welches ist die Hauptzutat von Guacamole?|Avocado|Das Wort Avocado stammt aus dem Nahuatl, der Sprache der Azteken.
Mythologie|Wer flog mit Flügeln aus Wachs zu nah an die Sonne?|Ikarus|Sein Vater Dädalus hatte ihn gewarnt. Väter haben manchmal recht.
Mythologie|Wie heisst in der griechischen Sage der Fährmann in die Unterwelt?|Charon|Bezahlt wurde er mit einer Münze, die man Toten in den Mund legte.
`,(cat,q,a,fact)=>({cat,q,a,fact})));

/* Bust!: Frage | Antwort | Einheit | Bust-Faktor | Zusatz | Quelle */
DATEN.bust.push(...zeilen(`
Wie viele Knochen hat ein erwachsener Mensch?|206|Knochen|1.5|Babys starten mit rund 300. Viele wachsen mit der Zeit zusammen.|Allgemeinwissen
Wie viele Tasten hat ein normales Klavier?|88|Tasten|1.5|52 weisse und 36 schwarze.|Allgemeinwissen
Wie hoch ist der Eiffelturm heute mit Antennen in Metern?|330|Meter|1.5|Im Sommer ist er wegen der Wärme ein paar Zentimeter höher.|toureiffel.paris
Wie viele Jahre dauerte der Hundertjährige Krieg?|116|Jahre|1.3|Von 1337 bis 1453, mit Pausen.|Allgemeinwissen
Wie viele Kilometer beträgt der Erdumfang am Äquator?|40075|Kilometer|1.5|Ein Meter war ursprünglich als Zehnmillionstel der Strecke vom Pol zum Äquator gedacht.|Allgemeinwissen
Wie viele Kilometer pro Sekunde legt das Licht zurück?|299792|km pro Sekunde|2|Damit käme man in einer Sekunde gut siebenmal um die Erde.|Allgemeinwissen
Wie viele Jahre alt ist die Erde? Angabe in Milliarden.|4.54|Milliarden Jahre|2|Die Sonne ist nur wenig älter.|Allgemeinwissen
Wie viele Tage braucht der Merkur für eine Runde um die Sonne?|88|Tage|1.6|Auf dem Merkur hättet ihr also gut viermal im Jahr Geburtstag.|NASA
Wie viele Meter hoch ist das Matterhorn?|4478|Meter|1.15|Erstbestiegen 1865 vom Team um Edward Whymper.|swisstopo
Wie viele Quadratkilometer gross ist die Schweiz?|41285|Quadratkilometer|1.6|Rund ein Viertel davon gilt als unproduktiv, also Fels, Eis und Wasser.|Bundesamt für Statistik
Wie viele Meter hoch ist der Rheinfall bei Schaffhausen?|23|Meter|1.8|Dafür ist er 150 Meter breit.|rheinfall.ch
Wie viele Kilometer lang ist die Luftlinie von Zürich nach New York ungefähr?|6320|Kilometer|1.5|Das Flugzeug braucht dafür gut achteinhalb Stunden.|Allgemeinwissen
Wie viele Zähne hat ein ausgewachsener Hund normalerweise?|42|Zähne|1.5|Zehn mehr als wir.|Allgemeinwissen
Wie viele Stunden schläft ein Koala pro Tag etwa?|20|Stunden|1.3|Eukalyptus gibt kaum Energie her. Da bleibt nur schlafen.|Australian Koala Foundation
Wie viele Augen hat eine Honigbiene?|5|Augen|1.5|Zwei grosse Facettenaugen und drei kleine Punktaugen auf der Stirn.|Allgemeinwissen
Wie viele Kilo wiegt die Zunge eines Blauwals etwa?|3000|Kilo|3|So viel wie ein kleiner Elefant.|Allgemeinwissen
Wie viele Liter Wasser kann ein durstiges Kamel in rund 13 Minuten trinken?|114|Liter|2|Danach hält es wieder viele Tage durch.|National Geographic
Wie viele Meter weit springt ein Rotes Riesenkänguru höchstens mit einem Satz?|9|Meter|1.6|Das reicht knapp für den Weltrekord im Weitsprung. Der liegt bei 8,95 Metern.|Allgemeinwissen
Wie viele Teile hat ein LEGO-Männchen (Kopf, Rumpf, Beine usw.) ohne Haare und Zubehör, wenn man alles auseinandernimmt?|9|Teile|1.7|Kopf, Torso, zwei Arme, zwei Hände, Hüfte und zwei Beine.|Allgemeinwissen
Auf wie viele Arten kann man sechs LEGO-Steine mit acht Noppen kombinieren? Angabe in Millionen.|915|Millionen Arten|5|Genau 915’103’765. Ein Mathematiker aus Dänemark rechnete es nach.|Universität Kopenhagen
Wie viele Minuten dauert der erste «Harry Potter»-Film in der Kinofassung?|152|Minuten|1.3|Der kürzeste Film der Reihe ist ausgerechnet der letzte.|Warner Bros.
Wie viele Folgen hat die Sitcom «Friends»?|236|Folgen|1.4|Zehn Staffeln, Schluss war 2004.|NBC
Wie viele Oscars gewann Walt Disney persönlich, Ehrenpreise eingerechnet?|26|Oscars|2|So viele hat bis heute sonst niemand.|Academy Awards
In wie vielen Tagen reist Phileas Fogg im Roman von Jules Verne um die Erde?|80|Tage|1.2|Er meint zuerst, er habe einen Tag zu lang gebraucht.|Jules Verne
Wie viele Karten braucht man beim normalen Schieber-Jass?|36|Karten|1.2|Neun pro Person.|Allgemeinwissen
Wie viele Felder hat ein Schachbrett?|64|Felder|1.2|Zählt man alle Quadrate, auch die grossen, sind es 204.|Allgemeinwissen
Wie viele Meter lang ist ein olympisches Schwimmbecken?|50|Meter|1.2|Und 25 Meter breit.|World Aquatics
Wie viele Dimples (kleine Dellen) hat ein typischer Golfball?|336|Dellen|2|Üblich sind 300 bis 500. Ohne Dellen flöge er nur halb so weit.|Titleist
Wie viele Gramm wiegt ein Tennisball?|58|Gramm|1.6|Erlaubt sind 56 bis 59,4 Gramm.|ITF
Wie schnell war der schnellste offiziell anerkannte Tennis-Aufschlag eines Mannes (John Isner, 2016)?|253|km/h|1.25|Das ist schneller als viele Züge.|ITF
Wie viele Grad Celsius heiss ist die Oberfläche der Sonne etwa?|5500|Grad Celsius|1.8|Im Kern sind es rund 15 Millionen.|NASA
Wie kalt war es bei der tiefsten je am Boden gemessenen Temperatur in der Antarktis? Minusgrade ohne Minus eingeben.|89.2|Grad unter null|1.4|Gemessen 1983 an der Station Wostok.|WMO
Wie viele Liter Blut pumpt das Herz pro Tag etwa?|7000|Liter|2.5|Damit könnte man jeden Tag rund 45 Badewannen füllen.|Allgemeinwissen
Wie viele Haare verliert ein Mensch pro Tag normalerweise ungefähr?|80|Haare|2|Bis etwa 100 gelten als normal.|Allgemeinwissen
Wie viele Muskeln hat der Mensch ungefähr?|650|Muskeln|1.7|Je nach Zählweise. Fürs Lachen braucht man nur ein paar davon.|Allgemeinwissen
Wie viele Bundesräte hatte die Schweiz seit 1848 bis Ende 2023, Frauen und Männer zusammen?|121|Bundesräte|1.6|Beat Jans war der 121. Die erste Frau war 1984 Elisabeth Kopp.|admin.ch
Wie viele Meter unter dem Meeresspiegel liegt die Wasserfläche des Toten Meers etwa?|430|Meter|1.6|Und jedes Jahr sinkt sie um rund einen Meter.|Allgemeinwissen
Wie viele Treppenstufen führen im Empire State Building bis in den 86. Stock?|1576|Stufen|1.6|Beim Treppenlauf schafft das der Rekordhalter in unter zehn Minuten.|Empire State Building
Wie viele Sprachen gibt es auf der Welt ungefähr?|7100|Sprachen|2|Fast die Hälfte gilt als bedroht.|Ethnologue
Wie viele Meter lang war die «Titanic»?|269|Meter|1.4|Moderne Kreuzfahrtschiffe sind fast 100 Meter länger.|Allgemeinwissen
`,(q,a,unit,bust,fact,src)=>({q,a:+a,unit,bust:+bust,fact,src})));

/* Echt oder erfunden: + oder - | Behauptung | Zusatz */
DATEN.echt.push(...zeilen(`
-|Das Herz eines Blauwals ist so gross und schwer wie ein VW Käfer.|Oft erzählt, aber stark übertrieben. Ein gemessenes Herz wog rund 180 Kilo, das entspricht eher einem Klavier.
+|Oktopusse haben drei Herzen und blaues Blut.|Zwei Herzen versorgen die Kiemen, eines den Körper. Blau macht das Kupfer im Blut.
-|Der Mensch nutzt nur zehn Prozent seines Gehirns.|Ein hartnäckiger Mythos. Hirnscans zeigen, dass praktisch alle Bereiche aktiv sind.
+|Ein Tag auf dem Mars dauert fast gleich lang wie auf der Erde.|Rund 24 Stunden und 37 Minuten. Endlich mal 37 Minuten länger schlafen.
-|Kaugummi bleibt sieben Jahre im Magen, wenn man ihn schluckt.|Er kommt nach ein paar Tagen ganz normal wieder heraus.
+|Honig kann praktisch nicht verderben.|In ägyptischen Gräbern fand man Töpfe mit uraltem Honig. Er enthält zu wenig Wasser für Bakterien.
-|Stiere werden wegen der roten Farbe wütend.|Rinder sehen Rot kaum. Sie reagieren auf die Bewegung des Tuchs.
+|Seepferdchen-Männchen bekommen die Jungen.|Das Weibchen legt die Eier in den Bauchbeutel des Männchens. Der Rest ist Vatersache.
+|Der Eiffelturm sollte nach zwanzig Jahren wieder abgebaut werden.|Er durfte bleiben, weil er als Funkantenne nützlich war.
-|Die Farbe Orange gab der Frucht ihren Namen.|Umgekehrt: Zuerst war die Frucht da, dann nannte man die Farbe so.
+|In Island wurden erst 2025 zum ersten Mal Stechmücken in freier Natur gefunden.|Vorher galt die Insel als praktisch mückenfrei. Schade eigentlich.
+|Erdbeeren sind botanisch gesehen Sammelnussfrüchte.|Die kleinen Körnchen aussen sind die eigentlichen Früchte, also Nüsschen.
-|Ein Hundejahr entspricht genau sieben Menschenjahren.|Hunde altern am Anfang viel schneller. Nach einem Jahr ist ein Hund schon ein Teenager.
+|In der Schweiz nennt man die Rautetaste am Telefon auch «Gartenhag».|Genauer: Gartenhagtaste. Der Hashtag ist also schon ewig Schweizer.
+|Es gibt mehr mögliche Schachpartien als Atome im sichtbaren Universum.|Geschätzt rund 10 hoch 120 Partien, aber nur etwa 10 hoch 80 Atome.
-|Glas ist eine sehr langsam fliessende Flüssigkeit, darum sind alte Fenster unten dicker.|Glas fliesst nicht. Früher waren die Scheiben einfach ungleichmässig dick.
+|Ein Kolibri kann rückwärts fliegen.|Er dreht dafür die Flügel in Form einer Acht.
+|Die kürzeste Kriegserklärung der Geschichte führte zu einem Krieg von weniger als einer Stunde.|Der Britisch-Sansibarische Krieg von 1896 dauerte rund 38 Minuten.
-|Spinat enthält aussergewöhnlich viel Eisen, mehr als fast jedes andere Lebensmittel.|Er hat etwas Eisen, aber Linsen oder Kürbiskerne haben deutlich mehr.
+|Lego ist nach Stückzahl der grösste Reifenhersteller der Welt.|Hunderte Millionen Mini-Reifen pro Jahr. Damit schlägt Lego jede Autoreifenfirma.
-|Haie können keinen Krebs bekommen.|Können sie doch. Der Mythos half vor allem dem Verkauf von Haiknorpel-Pillen.
+|Ein Faultier kann unter Wasser länger die Luft anhalten als viele Delfine.|Bis zu 40 Minuten sind möglich, weil es den Herzschlag extrem verlangsamt.
+|In Singapur ist der Verkauf von normalem Kaugummi verboten.|Seit 1992. Erlaubt ist nur Kaugummi aus der Apotheke.
-|Die Freiheitsstatue war von Anfang an grün.|Sie war kupferbraun. Grün wurde sie erst mit der Zeit durch Patina.
+|Der Regenwald am Amazonas bekommt Dünger aus der Sahara.|Jedes Jahr weht der Wind tonnenweise phosphorhaltigen Staub über den Atlantik.
+|Katzen können Süsses nicht schmecken.|Ihnen fehlt ein Gen für den Süss-Rezeptor.
-|Mozart schrieb «Alle Vögel sind schon da».|Der Text ist von Hoffmann von Fallersleben und viel jünger.
+|Die Queen brauchte keinen Reisepass.|Britische Pässe werden im Namen der Krone ausgestellt. Sie hätte sich selbst einen geben müssen.
+|Der grösste lebende Organismus der Welt ist ein Pilz.|Ein Hallimasch in Oregon erstreckt sich über fast zehn Quadratkilometer, meist unter der Erde.
-|Wenn man nachts ein Handy neben sich lädt, stiehlt es dem Zimmer Sauerstoff.|Handys atmen nicht. Zum Glück.
+|Das Känguru kann kaum rückwärts gehen.|Schwanz und grosse Füsse sind im Weg. Darum steht es angeblich im Wappen Australiens: Es geht nur vorwärts.
+|In der Schweiz gibt es genug Schutzräume für praktisch die ganze Bevölkerung.|Rund neun Millionen Plätze. Viele dienen heute als Weinkeller.
-|Im Weltall kann man Explosionen besonders laut hören.|Ohne Luft kein Schall. Star Wars mogelt.
+|Bananen sind ganz leicht radioaktiv.|Schuld ist das Kalium. Ungefährlich, ausser man isst Millionen auf einmal.
+|Der Mond entfernt sich jedes Jahr ein paar Zentimeter von der Erde.|Rund 3,8 Zentimeter, etwa so schnell wie Fingernägel wachsen.
-|Ein Pferd hat genau eine Pferdestärke.|Kurzzeitig schafft ein Pferd deutlich mehr, etwa zehn bis fünfzehn PS.
+|Es gibt eine Weltmeisterschaft im Luftgitarre-Spielen.|Sie findet jedes Jahr in Oulu in Finnland statt.
+|Das @-Zeichen gab es schon lange vor dem E-Mail.|Händler nutzten es schon vor Jahrhunderten für Mengen und Preise.
-|Schokolade ist für Hunde völlig ungefährlich.|Theobromin macht sie krank, je dunkler die Schokolade, desto schlimmer.
+|Die Seite 404 im Internet bedeutet «nicht gefunden».|Die Geschichte vom «Zimmer 404 am CERN» ist dagegen erfunden.
-|Astronauten können die Lichter von einzelnen Handys sehen.|Städte ja, Handys nein.
+|Papageien-Weibchen und -Männchen beim Edelpapagei sehen so verschieden aus, dass man sie lange für zwei Arten hielt.|Er ist grün, sie ist rot und blau.
+|Schottland hat mehr als 400 Wörter und Ausdrücke rund um Schnee.|Forschende aus Glasgow zählten 421. Zum Beispiel «sneesl» für beginnenden Schneefall.
-|Das Oktoberfest findet hauptsächlich im Oktober statt.|Der grösste Teil liegt im September. Schluss ist meist am ersten Sonntag im Oktober.
+|Eine Schnecke kann mehrere Jahre am Stück schlafen, wenn es zu trocken ist.|Manche Arten schafften in Ruhe bis zu drei Jahre.
+|Der Erfinder des Dynamits stiftete den Friedensnobelpreis.|Alfred Nobel vermachte sein Vermögen der Stiftung.
-|Marco Polo brachte die Spaghetti aus China nach Italien.|Pasta gab es in Italien schon vorher. Die Geschichte war ein Werbegag.
+|Die meisten Teile vom Staub im Weltall landen auch bei uns: Jeden Tag fallen Tonnen davon auf die Erde.|Je nach Schätzung sind es Dutzende Tonnen pro Tag. Abstauben lohnt sich also nie.
+|In Schweden gibt es ein Hotel, das jedes Jahr neu aus Eis gebaut wird.|Das Icehotel in Jukkasjärvi gibt es seit rund 35 Jahren.
-|Der Name «Adidas» steht für «All Day I Dream About Sports».|Er kommt vom Gründer Adi Dassler.
-|Vögel explodieren, wenn man ihnen an der Hochzeit rohen Reis hinwirft.|Vögel fressen ständig rohe Körner. Alles gut.
+|Der längste Schienentunnel der Welt liegt in der Schweiz.|Der Gotthard-Basistunnel misst 57 Kilometer.
+|Das Einhorn, der Oktopus und das Faultier haben etwas gemeinsam: Es gibt für alle drei ein Emoji.|Das Faultier kam erst 2019 dazu.
-|Der rote Mantel vom Weihnachtsmann ist eine Erfindung von Coca-Cola.|Rote Mäntel gab es schon vorher. Die Werbung machte das Bild aber weltbekannt.
`,(t,s,fact)=>({s,t:t==='+',fact,src:'Allgemeinwissen'})));

/* Emoji-Rätsel: Emojis | Lösung | Art | Tipp */
DATEN.emoji.push(...zeilen(`
👠🎃🐭🏰|Cinderella (Aschenputtel)|Film|Um Mitternacht ist die Party vorbei.
🍎👸7️⃣⛏️|Schneewittchen|Märchen|Sieben Mitbewohner und eine eifersüchtige Stiefmutter.
👩‍🦰🧺🐺👵|Rotkäppchen|Märchen|Warum hast du so grosse Zähne?
🚢🍖🏴‍☠️🦜|Fluch der Karibik|Film|Der Kapitän läuft, als hätte er Seegang im Blut.
🕷️👨🏙️|Spider-Man|Film|Mit grosser Macht kommt grosse Verantwortung.
🦇👨🌃🃏|Batman|Film|Sein Nachbar lacht viel.
🧙‍♂️💍🌋👣|Der Herr der Ringe|Film|Barfuss durch halb Neuseeland.
👻👻🔫🚫|Ghostbusters|Film|Who you gonna call?
🐼🥋🍜|Kung Fu Panda|Film|Sein Papa ist eine Gans.
🧊🐘🐿️🌰|Ice Age|Film|Ein Tier rennt immer der gleichen Nuss nach.
🤖❤️🌱🚀|WALL·E|Film|Aufräumen, bis die grosse Liebe landet.
🐒🌍👨‍🚀🗽|Planet der Affen|Film|Am Schluss steht am Strand eine Überraschung.
💊🕶️💻🐇|Matrix|Film|Blau oder rot?
👨‍🍳🧪💰🏜️|Breaking Bad|Serie|Der Lehrer verdient plötzlich sehr gut.
🧟🚶‍♂️🚶‍♀️🔪|The Walking Dead|Serie|Sie laufen langsam, aber sie laufen immer.
👑🐕🇬🇧☕|The Crown|Serie|Die Corgis spielen Nebenrollen.
🍩🍺☢️👨‍👩‍👧‍👦|Die Simpsons|Serie|Neinn!
🧽🍍🌊|SpongeBob|Serie|Wohnt in einer Frucht ganz tief im Meer.
☔🎤🚶💃|Singin’ in the Rain|Film|Ein Klassiker mit nassen Schuhen.
🐝🎵🌼|Biene Maja|Serie|In einem unbekannten Land …
🐑💤🔢|Schäfchen zählen|Begriff|Hilft gegen Schlaflosigkeit, sagt man.
🐓🥚❓|Was war zuerst da: das Huhn oder das Ei?|Frage|Darüber streiten Philosophen seit der Antike.
🧊🔨|Das Eis brechen|Redewendung|Macht man am Anfang einer Party.
🐻👉🧔|Jemandem einen Bären aufbinden|Redewendung|Glaub nicht alles!
🤴🐸💋|Der Froschkönig|Märchen|Küssen hilft, an die Wand werfen auch.
🐴🎁👄|Einem geschenkten Gaul schaut man nicht ins Maul|Redewendung|Merken für Weihnachten.
🌳🌳🌳👀❌|Den Wald vor lauter Bäumen nicht sehen|Redewendung|Zu nah dran.
🐦✋🐦🐦🏠|Lieber den Spatz in der Hand als die Taube auf dem Dach|Redewendung|Bescheiden bleiben.
🐷🍀✊|Schwein gehabt|Redewendung|Glück!
💰🌳❌|Geld wächst nicht auf den Bäumen|Redewendung|Sagen Eltern gern vor dem Spielzeugladen.
🌙🚶😴|Schlafwandeln|Begriff|Nachts unterwegs, ohne es zu merken.
☁️🍬|Zuckerwatte|Wort|Chilbi!
🧤📦|Handschuhfach|Wort|Vorne rechts im Auto.
🐛🦋|Verpuppung (Raupe wird Schmetterling)|Begriff|Kleiner Körperumbau.
🌞🌻|Sonnenblume|Wort|Dreht den Kopf nach dem Licht.
🦷🪥|Zahnbürste|Wort|Zweimal täglich, bitte.
🔑🌸|Schlüsselblume|Wort|Gelb und im Frühling auf der Wiese.
🐺🌕|Werwolf|Wort|Einmal im Monat sehr haarig.
🌊🐎|Seepferd(chen)|Wort|Papa trägt die Kinder aus.
🧀🎂|Käsekuchen (Cheesecake)|Wort|New York macht ihn gern.
🥶🍦🧠|Hirnfrost|Begriff|Zu schnell geschleckt.
🎸🛣️🔥😈|Highway to Hell|Song|Aus Australien, sehr laut.
🌍🎵🧒🤲|We Are the World|Song|1985 sang halb Hollywood mit.
🌅🏖️💃🇪🇸🐌|Despacito|Song|Ganz langsam, bitte.
🎄💔🎁|Last Christmas|Song|Jemand gibt jedes Jahr sein Herz weg.
🗼🥐🎨🇫🇷|Paris|Ort|Stadt der Liebe.
🎭🚣🌊🍕|Venedig|Ort|Autofrei seit immer.
🎰🌵🎲💒|Las Vegas|Ort|Was dort passiert, bleibt dort.
🐫🔺☀️|Ägypten|Ort|Dreieckige Sehenswürdigkeiten.
⛰️🧀🍫⌚|Schweiz|Ort|Schaut mal aus dem Fenster.
🦘🏄🪃🕷️|Australien|Ort|Hier will dich jedes Tier umbringen.
`,(e,a,kind,tip)=>({e,a,kind,tip})));

/* Einer fliegt raus: vier Begriffe mit ; | Nummer des Ausreissers (1 bis 4) | Begründung */
DATEN.raus.push(...zeilen(`
Violine;Cello;Bratsche;Klarinette|4|Die anderen drei sind Streichinstrumente. In die Klarinette bläst man.
Merkur;Mars;Pluto;Neptun|3|Pluto gilt seit 2006 nur noch als Zwergplanet.
Delfin;Hai;Orca;Seehund|2|Der Hai ist ein Fisch, die anderen drei sind Säugetiere.
Rhein;Aare;Loire;Reuss|3|Die Loire fliesst durch Frankreich, die anderen drei durch die Schweiz.
Tick;Trick;Track;Truck|4|Tick, Trick und Track sind die Neffen von Donald Duck.
Athos;Porthos;Aramis;D’Artagnan|4|Die drei Musketiere heissen Athos, Porthos und Aramis. D’Artagnan stösst erst später dazu.
Euro;Dollar;Pfund;Rubikon|4|Drei sind Währungen. Der Rubikon ist ein Fluss.
Penne;Farfalle;Ravioli;Burrata|4|Drei sind Teigwaren. Burrata ist ein Frischkäse.
Zürich;Genf;Lugano;Bern|3|Lugano ist kein Kantonshauptort. Im Tessin ist das Bellinzona.
Marie Curie;Albert Einstein;Stephen Hawking;Max Planck|3|Stephen Hawking bekam nie einen Nobelpreis.
Madrid;Lissabon;Barcelona;Rom|3|Barcelona ist keine Hauptstadt eines Staates.
Oboe;Fagott;Posaune;Querflöte|3|Die Posaune ist ein Blechblasinstrument, die anderen gehören zum Holz.
Tyrannosaurus;Velociraptor;Mammut;Brachiosaurus|3|Das Mammut war ein Säugetier und lebte viel später.
Rot;Grün;Blau;Violett|4|Rot, Grün und Blau sind die Grundfarben von Bildschirmen.
Judo;Karate;Taekwondo;Kendo|3|Taekwondo kommt aus Korea, die anderen drei aus Japan.
Bach;Mozart;Beethoven;Goethe|4|Goethe war Dichter, die anderen drei komponierten.
Ross;Rachel;Barney;Phoebe|3|Barney gehört zu «How I Met Your Mother», die anderen zu «Friends».
Kreuz;Herz;Ecke;Krone|4|Die Krone ist keine Farbe im französischen Kartenspiel.
Raclette;Rösti;Paella;Älplermagronen|3|Paella kommt aus Spanien, der Rest aus der Schweiz.
Sahara;Gobi;Atacama;Amazonas|4|Der Amazonas ist ein Fluss mit Regenwald, der Rest sind Wüsten.
Elsa;Anna;Olaf;Merida|4|Merida spielt in einem eigenen Film, die anderen in «Die Eiskönigin».
WhatsApp;Signal;Telegram;Spotify|4|Spotify spielt Musik, die anderen sind Messenger.
Kolibri;Pinguin;Strauss;Emu|1|Der Kolibri kann fliegen, die anderen drei nicht.
Triangel;Pauke;Harfe;Schlagzeug|3|Die Harfe wird gezupft, der Rest gehört zum Schlagwerk.
Haus;Maus;Laus;Reis|4|Drei reimen sich, der Reis nicht.
Otto;Anna;Peter;Hannah|3|Peter liest sich rückwärts anders. Die anderen drei sind Palindrome.
Napoleon;Cäsar;Kleopatra;Picasso|4|Picasso regierte kein Reich.
Tee;Kaffee;Cola;Pfefferminztee|4|Pfefferminztee enthält kein Koffein.
Appenzell;Tilsiter;Gruyère;Camembert|4|Camembert kommt aus Frankreich, die anderen drei macht man in der Schweiz.
Fussball;Handball;Volleyball;Hockey|4|Beim Hockey braucht man einen Schläger. Bei den anderen reichen Hände, Füsse und Mut.
Hermine;Ron;Bilbo;Hagrid|3|Bilbo ist ein Hobbit, die anderen leben in der Welt von Harry Potter.
Uno;Due;Tre;Cinq|4|Cinq ist Französisch, die anderen Zahlen sind Italienisch.
Koala;Panda;Eisbär;Braunbär|1|Der Koala ist ein Beuteltier und gar kein Bär.
Tokio;Osaka;Seoul;Kyoto|3|Seoul liegt in Südkorea, der Rest in Japan.
Amor;Venus;Mars;Zeus|4|Zeus ist griechisch, die anderen drei Götter sind römisch.
Messi;Ronaldo;Mbappé;Nadal|4|Nadal spielte Tennis, die anderen Fussball.
Adler;Bär;Kuh;Stier|1|Der Adler hat Flügel, die anderen drei stehen auf vier Beinen.
`,(l,o,why)=>({items:l.split(';').map(x=>x.trim()),odd:o-1,why})));

/* Reihenfolge: Frage | von | bis | Karte=Wert;… in der richtigen Reihenfolge */
DATEN.reihe.push(...zeilen(`
Sortiere diese Tiere nach der Anzahl Beine|am wenigsten|am meisten|Schlange=0;Huhn=2;Hund=4;Ameise=6;Spinne=8
Sortiere diese Planeten nach Abstand zur Sonne|am nächsten|am weitesten|Merkur=1. Planet;Erde=3. Planet;Mars=4. Planet;Jupiter=5. Planet;Neptun=8. Planet
Sortiere diese Erfindungen nach Alter|am ältesten|am neusten|Buchdruck mit beweglichen Lettern=um 1450;Dampfmaschine von Watt=1769;Telefonpatent von Bell=1876;Erster Motorflug=1903;Erste Website=1990
Sortiere nach Dauer|am kürzesten|am längsten|Drei-Minuten-Ei=3 Minuten;Fussball-Halbzeit=45 Minuten;Film «Titanic»=3 h 14 min;Arbeitstag=rund 8 Stunden;Ein Tag auf dem Mond=rund 29 Erdtage
Sortiere diese Schweizer Ereignisse nach Jahr|am ältesten|am neusten|Rütlischwur (Bundesbrief)=1291;Schlacht bei Marignano=1515;Bundesstaat=1848;Frauenstimmrecht=1971;UNO-Beitritt=2002
Sortiere diese Tiere nach Grösse|am kleinsten|am grössten|Floh=2 mm;Hauskatze=rund 25 cm;Bernhardiner=rund 75 cm;Pferd=rund 1,6 m;Giraffe=über 5 m
Sortiere diese Komponisten und Stars nach Geburtsjahr|am ältesten|am jüngsten|Mozart=1756;Elvis Presley=1935;Madonna=1958;Beyoncé=1981;Billie Eilish=2001
Sortiere diese Länder nach Fläche|am kleinsten|am grössten|Vatikan=0,44 km²;Liechtenstein=160 km²;Luxemburg=2’586 km²;Schweiz=41’285 km²;Frankreich=über 540’000 km²
Sortiere diese Musikträger nach Marktstart|am ältesten|am neusten|Schellackplatte=um 1895;Musikkassette=1963;CD=1982;iPod=2001;Spotify=2008
Sortiere diese Harry-Potter-Bücher|zuerst|zuletzt|Stein der Weisen=Band 1;Gefangene von Askaban=Band 3;Feuerkelch=Band 4;Halbblutprinz=Band 6;Heiligtümer des Todes=Band 7
Bei welcher Temperatur passiert es?|am kältesten|am heissesten|Wasser gefriert=0 °C;Schokolade schmilzt=rund 34 °C;Wasser kocht=100 °C;Papier entzündet sich=rund 230 °C;Eisen schmilzt=1538 °C
Sortiere diese Sportgeräte nach Durchmesser|am kleinsten|am grössten|Tischtennisball=4 cm;Golfball=4,3 cm;Tennisball=6,7 cm;Fussball=22 cm;Basketball=24 cm
Wie viele Leute stehen pro Team auf dem Spielfeld?|am wenigsten|am meisten|Beachvolleyball=2;Basketball=5;Handball=7;Fussball=11;Rugby Union=15
Sortiere diese Social-Media-Dienste nach Startjahr|am ältesten|am neusten|Facebook=2004;YouTube=2005;Instagram=2010;Snapchat=2011;Threads=2023
Sortiere diese Marvel-Helden nach Kinostart ihres ersten eigenen Films|am ältesten|am neusten|Iron Man=2008;Captain America=2011;Guardians of the Galaxy=2014;Black Panther=2018;Shang-Chi=2021
Sortiere diese Schweizer Berge nach Höhe|am tiefsten|am höchsten|Uetliberg=870 m;Rigi=1’798 m;Säntis=2’502 m;Eiger=3’967 m;Matterhorn=4’478 m
Sortiere diese Zahlen|am kleinsten|am grössten|Dutzend=12;Schock=60;Gros=144;Tausend=1000;Myriade=10’000
Sortiere diese Weltreiche und Epochen nach Beginn|am ältesten|am neusten|Altes Ägypten=um 3000 v. Chr.;Römische Republik=509 v. Chr.;Wikingerzeit=um 793;Renaissance=um 1400;Französische Revolution=1789
Sortiere diese Disney-Stars nach Alter ihres ersten Films|am ältesten|am neusten|Schneewittchen=1937;Bambi=1942;Arielle=1989;Lilo & Stitch=2002;Vaiana=2016
Sortiere nach Anzahl Saiten|am wenigsten|am meisten|Geige=4;Gitarre=6;Harfe=47;Hackbrett=über 100;Klavier=über 200
Sortiere diese Reisen nach Dauer|am kürzesten|am längsten|Zug Zürich–Bern=rund 1 Stunde;Flug Zürich–London=rund 1 h 45 min;Flug Zürich–New York=rund 9 Stunden;Mit «Apollo 11» zum Mond=rund 4 Tage;Mit der Sonde zum Mars=rund 7 Monate
Sortiere diese Weihnachtsfilme nach Kinostart|am ältesten|am neusten|Ist das Leben nicht schön?=1946;Drei Haselnüsse für Aschenbrödel=1973;Stirb langsam=1988;Kevin – Allein zu Haus=1990;Tatsächlich … Liebe=2003
`,(q,von,bis,l)=>({q,von,bis,items:l.split(';').map(x=>{const i=x.lastIndexOf('=');return{t:x.slice(0,i).trim(),v:x.slice(i+1).trim()}}),src:'Allgemeinwissen'})));
