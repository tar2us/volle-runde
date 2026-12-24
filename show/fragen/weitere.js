// Weitere Töpfe. Blitz: Thema|Stufe|Frage|Antwort. Echt: Thema|j oder n|Behauptung|Auflösung
// Flunkern: Thema|Frage|Wahrheit|Lüge;Lüge;Lüge;Lüge|Fakt. Schätzen: Thema|Frage|Zahl|Einheit|Bust|Fakt
const paket=(text,f)=>text.trim().split('\n').filter(z=>z.trim()&&z[0]!=='#').map(z=>f(...z.split('|').map(x=>x.trim())));
DATEN.blitz.push(...paket(`
schweiz|1|Wie heisst der Vorname des Mädchens, das beim Alpöhi wohnt?|Heidi
schweiz|2|Welcher Berg im Berner Oberland bildet mit Mönch und Jungfrau ein berühmtes Trio?|Eiger
schweiz|2|Welches braune Schweizer Getränkepulver rührt man in die Milch und nennt es liebevoll Ovi?|Ovomaltine
schweiz|2|Welches rote Taschenwerkzeug kommt von Victorinox aus Ibach?|Sackmesser
schweiz|3|Wie heisst die einzige Schweizer Rheinhafenstadt mit eigenem Dreiländereck?|Basel
schweiz|3|Welcher See ist der grösste, der ganz in der Schweiz liegt?|Neuenburgersee
schweiz|3|Welcher Schweizer Kanton ist der einzige offiziell dreisprachige?|Graubünden
welt|1|Welches Land hat die Hauptstadt Athen?|Griechenland
welt|1|Welches Land hat die Hauptstadt Lissabon?|Portugal
welt|2|Welcher Fluss fliesst durch Kairo?|Nil
welt|2|Welcher Fluss fliesst durch London?|Themse
welt|2|Welcher Fluss fliesst durch Rom?|Tiber
welt|2|In welchem Land liegen die Städte Porto und Faro?|Portugal
welt|3|Wie heisst die Hauptstadt von Norwegen?|Oslo
welt|3|Wie heisst die Hauptstadt der Ukraine?|Kiew
welt|3|Wie heisst die Hauptstadt von Peru?|Lima
welt|3|Welche Meerenge trennt Spanien und Marokko?|Strasse von Gibraltar
geschichte|2|Welcher Feldherr sagte «Veni, vidi, vici»?|Julius Cäsar
geschichte|2|Welcher griechische König und Feldherr zerschlug den Gordischen Knoten?|Alexander der Grosse
geschichte|2|Welches Volk plünderte mit Drachenschiffen halb Europa?|Wikinger
geschichte|3|Wie hiess der Geheimdienst der DDR kurz?|Stasi
geschichte|3|Welcher US-Präsident schaffte im Bürgerkrieg die Sklaverei ab?|Abraham Lincoln
wissen|1|Welcher Himmelskörper umkreist die Erde alle rund 27 Tage?|Mond
wissen|2|Welches Gas brauchen wir zum Atmen, chemisches Zeichen O?|Sauerstoff
wissen|2|Wie nennt man den Schutzschild aus einem dreiatomigen Gas in der Stratosphäre?|Ozonschicht
wissen|2|Welche Erfindung patentierte Edison 1879, die abends für Helligkeit sorgt?|Glühbirne
wissen|3|Wie heisst der Punkt um ein Schwarzes Loch, ab dem nichts mehr entkommt?|Ereignishorizont
wissen|3|Welches Edelgas leuchtet in Reklameröhren rot-orange?|Neon
natur|1|Welcher Vogel klopft mit dem Schnabel Löcher in Bäume?|Specht
natur|2|Welches Tier wechselt die Hautfarbe und schaut mit jedem Auge woanders hin?|Chamäleon
natur|2|Welches Tier sprüht bei Gefahr eine stinkende Flüssigkeit?|Stinktier
natur|2|Welches stachelige Tier rollt sich bei Gefahr zur Kugel und lebt in unseren Gärten?|Igel
natur|2|Welcher Hai hat einen Kopf wie ein Werkzeug?|Hammerhai
natur|3|Welches Tier baut Türme aus Erde, frisst Holz und hat eine Königin?|Termite
koerper|2|Welches Organ filtert das Blut und bildet den Urin?|Niere
koerper|2|Welches kleine Anhängsel am Blinddarm wird oft herausoperiert?|Wurmfortsatz
koerper|2|Wie heisst der Knochenkorb, der Herz und Lunge schützt?|Brustkorb
film|2|In welchem Film nimmt Neo eine Pille und erwacht in der wirklichen Welt?|Matrix
film|2|Welche Serie begleitet Jon Schnee und die Drachenmutter Daenerys?|Game of Thrones
film|3|In welchem Film sieht ein Junge tote Menschen, und Bruce Willis hilft ihm?|The Sixth Sense
musik|2|Welche Band um Bono spielte «With or Without You»?|U2
musik|2|Welcher Sänger wurde in Memphis zum King of Rock ’n’ Roll?|Elvis Presley
musik|2|Welches grosse Blechblasinstrument spielt im Orchester die tiefsten Töne?|Tuba
sport|1|Wie heisst der gelbe Filzball-Sport mit Aufschlag und Netz?|Tennis
sport|2|In welchem Sport gibt es Ippon und Tatami?|Judo
sport|2|Bei welchem Schweizer Sport fängt man den Nouss mit Schindeln ab?|Hornussen
sport|3|Welche Stadt richtete die Olympischen Sommerspiele 2016 aus?|Rio de Janeiro
essen|1|Welches gelbe, krumme Obst schält man von oben?|Banane
essen|2|Welches italienische Dessert besteht aus Mascarpone, Löffelbiskuits und Kaffee?|Tiramisu
essen|3|Wie heisst der japanische Pfannkuchen-Mix aus Kohl und Teig?|Okonomiyaki
kunst|2|Welcher dichtende Haudegen aus einem Stück von Rostand hat eine riesige Nase?|Cyrano de Bergerac
kunst|2|Wie heisst die Strophe mit fünf Zeilen, die oft mit «Es war mal ein Mann aus …» beginnt?|Limerick
kunst|2|Welcher Wal jagt Kapitän Ahab?|Moby Dick
kunst|3|Welcher Spanier kämpfte im Roman gegen Windmühlen?|Don Quijote
alltag|2|Wie heisst das Brettspiel, bei dem man Strassen kauft und ins Gefängnis muss?|Monopoly
alltag|2|Bei welchem Brettspiel legt man Buchstaben zu Wörtern?|Scrabble
alltag|2|Welches Online-Lexikon darf jeder bearbeiten?|Wikipedia
`,(th,h,q,a)=>({cat:THEMEN[th].n,th,h:+h,q,a})));
DATEN.echt.push(...paket(`
natur|j|Seeotter halten sich beim Schlafen manchmal an den Pfoten.|So treiben sie nicht auseinander. Oft wickeln sie sich auch in Seetang.
natur|n|Lemminge stürzen sich absichtlich massenhaft von Klippen.|Den Mythos machte ein Disney-Film von 1958 berühmt, die Szenen waren gestellt.
natur|j|Nacktmulle können ohne Sauerstoff viele Minuten überleben.|In einem Versuch waren es rund 18 Minuten.
natur|j|Haie gab es schon vor den ersten Bäumen.|Die Vorfahren der Haie sind über 400 Millionen Jahre alt, Bäume rund 385 Millionen.
wissen|n|Blitze schlagen nie zweimal am gleichen Ort ein.|Das Empire State Building trifft es rund 20 bis 25 Mal im Jahr.
wissen|j|Der Eiffelturm ist im Sommer einige Zentimeter höher als im Winter.|Eisen dehnt sich bei Wärme aus, das macht bis zu etwa 15 Zentimeter.
wissen|n|Einstein war schlecht in Mathematik.|Er war schon als Jugendlicher ausgezeichnet darin.
koerper|n|Vom Knacken mit den Fingern bekommt man Arthrose.|Studien fanden keinen Zusammenhang. Es knacken Gasblasen in der Gelenkflüssigkeit.
koerper|j|Ein Arzt knackte jahrzehntelang nur mit einer Hand, um das Arthrose-Gerücht zu prüfen.|Donald Unger tat es gut 60 Jahre lang und bekam dafür den Ig-Nobelpreis.
koerper|j|Am Morgen ist man etwas grösser als am Abend.|Tagsüber werden die Bandscheiben zusammengedrückt, das macht etwa einen Zentimeter.
geschichte|n|Marie Antoinette sagte nachweislich: «Dann sollen sie doch Kuchen essen.»|Der Satz steht schon bei Rousseau, als sie noch ein Kind war.
geschichte|j|In Strassburg tanzten 1518 Menschen tagelang, ohne aufhören zu können.|Die «Tanzwut» ist gut belegt, die Ursache nicht.
schweiz|n|Bern steht als Hauptstadt in der Bundesverfassung.|Dort steht keine Hauptstadt. Bern ist Bundesstadt und Sitz der Behörden.
schweiz|j|Beim Bau des Gotthard-Basistunnels trafen sich die Röhren auf wenige Zentimeter genau.|Beim Durchschlag 2010 betrug die Abweichung seitlich rund acht Zentimeter.
essen|n|Die Hawaii-Pizza wurde auf Hawaii erfunden.|Sie stammt von Sam Panopoulos aus Kanada, 1962.
essen|n|Rüebli machen die Augen besser als normal.|Vitamin A hilft nur bei Mangel. Das Gerücht stammt aus britischer Kriegspropaganda.
essen|j|Ketchup wurde im 19. Jahrhundert in den USA als Medizin verkauft.|Tomatenextrakt gab es in den 1830ern sogar als Pille.
welt|j|Frankreichs längste Landgrenze ist die mit Brasilien.|Über Französisch-Guayana sind es rund 730 Kilometer.
welt|n|Die Spitze des Mount Everest ist der Punkt, der am weitesten vom Erdmittelpunkt entfernt ist.|Das ist der Chimborazo in Ecuador, weil die Erde am Äquator dicker ist.
sport|j|Beim olympischen Marathon 1904 fuhr ein Läufer einen Teil der Strecke im Auto.|Fred Lorz wurde zuerst als Sieger gefeiert und dann disqualifiziert.
film|n|Im Film «Casablanca» sagt jemand «Play it again, Sam».|So wörtlich fällt der Satz nie.
film|j|Der Schauspieler Christopher Lee spielte Saruman und kannte Tolkien persönlich.|Er war ihm einmal in einem Pub in Oxford begegnet.
kunst|j|Van Gogh verkaufte zu Lebzeiten nur sehr wenige Bilder.|Sicher belegt ist vor allem «Der rote Weingarten».
kunst|j|Die «Mona Lisa» wurde 1911 aus dem Louvre gestohlen.|Der Handwerker Vincenzo Peruggia versteckte sie zwei Jahre in seiner Wohnung.
alltag|n|Die Tastatur QWERTZ ist nach dem Alphabet geordnet.|Die Anordnung stammt von frühen Schreibmaschinen.
alltag|j|Nintendo stellte ursprünglich Spielkarten her.|Die Firma gibt es seit 1889, Videospiele kamen erst viel später.
`,(th,t,s,fact)=>({th,s,t:t==='j',fact,src:'Allgemeinwissen'})));
DATEN.bluff.push(...paket(`
geschichte|Womit kämpfte Australien 1932 erfolglos im sogenannten Grossen Krieg?|Mit Emus|Mit Kängurus;Mit Kaninchen;Mit Kakadus;Mit Termiten|Die Armee setzte Maschinengewehre ein und zog trotzdem wieder ab.
geschichte|Was überflutete 1814 mehrere Strassen in London?|Bier|Milch;Tinte;Gin;Essig|In einer Brauerei platzten riesige Bottiche. Mindestens acht Menschen starben.
geschichte|Welches Tier war bei der polnischen Armee im Zweiten Weltkrieg als Soldat eingetragen?|Ein Bär|Ein Esel;Ein Wolf;Ein Storch;Ein Wildschwein|Wojtek trug in der Schlacht um Monte Cassino Munitionskisten.
geschichte|Welches Tier flog 1783 mit Schaf und Hahn im Heissluftballon der Brüder Montgolfier?|Eine Ente|Eine Katze;Ein Pudel;Eine Ziege;Ein Hase|Alle drei landeten nach rund acht Minuten lebendig.
geschichte|Womit putzten sich viele Römer die Zähne oder wuschen Kleider?|Mit Urin|Mit Olivenkernen;Mit Meersand;Mit Eselsmilch;Mit Wein|Das Ammoniak darin reinigt. Kaiser Vespasian besteuerte Urin sogar.
wissen|Worin entdeckte Alexander Fleming 1928 das Penicillin?|In einer verschimmelten Laborschale|In altem Brot;In einem Mäusekäfig;In einer Suppe;In einem nassen Schuh|Alexander Fleming kam aus den Ferien zurück und fand Schimmel in seinen Kulturen.
wissen|Was schmolz in der Tasche von Percy Spencer und brachte ihn auf den Mikrowellenofen?|Ein Schokoriegel|Ein Stück Butter;Eine Kerze;Ein Kaugummi;Ein Käsebrot|Er stand 1945 neben einem aktiven Magnetron.
wissen|Wonach riecht das Weltall laut mehreren Astronauten?|Nach angebratenem Steak|Nach frischem Schnee;Nach Vanille;Nach Zahnpasta;Nach nassem Hund|Der Geruch haftet nach Ausseneinsätzen am Anzug, auch heisses Metall wird genannt.
wissen|Was tut der Wecker, der 2005 einen Ig-Nobelpreis gewann?|Er rennt weg|Er weint;Er schrumpft;Er betet;Er spritzt Wasser|Er heisst Clocky und rollt vom Nachttisch.
natur|Welche Form hat der Kot von Wombats?|Würfel|Spiralen;Sterne;Ringe;Perlenketten|So rollt er nicht weg, wenn sie damit ihr Revier markieren.
natur|Was schenken manche Pinguinmännchen ihrer Angebeteten?|Einen Stein|Eine Feder;Einen Fischkopf;Eine Muschel;Etwas Eis|Adéliepinguine bauen ihre Nester aus Kieseln.
natur|Wie nennt man auf Englisch eine Gruppe Flamingos?|A flamboyance|A ballet;A blush;A cocktail;A legion|Flamboyance bedeutet so viel wie Extravaganz.
natur|Wie nennt man auf Englisch eine Gruppe Krähen?|A murder|A funeral;A gossip;A shadow;A court|Der Ausdruck stammt aus alten Jagdbüchern.
natur|Womit verteidigt sich die Texas-Krötenechse gegen Kojoten?|Sie spritzt Blut aus den Augen|Sie wirft den Kopf ab;Sie rülpst Feuerameisen aus;Sie bellt;Sie klebt sich am Boden fest|Das Blut schmeckt Hunden und Kojoten widerlich.
natur|Womit atmen einige Schildkröten unter Wasser zusätzlich?|Mit dem Hintern|Mit dem Panzer;Mit den Krallen;Mit den Ohren;Mit den Augen|Sie nehmen über die Kloake Sauerstoff auf, das hilft etwa im Winter.
welt|Was bewerfen die Leute im italienischen Ivrea an der Fasnacht?|Einander mit Orangen|Den Bürgermeister mit Mehl;Die Kirche mit Nudeln;Pferde mit Konfetti;Ein Boot mit Fischen|Die Orangenschlacht erinnert an einen Aufstand gegen einen Tyrannen.
welt|Was trägt man in Finnland bei der WM mit dem Namen Eukonkanto?|Die Ehefrau|Einen Baumstamm;Ein Saunafass;Ein Rentier;Einen Kühlschrank|Zu gewinnen gibt es ihr Gewicht in Bier.
welt|Was tun Menschen in Zebrakostümen in La Paz?|Sie helfen über die Strasse|Sie verkaufen Zeitungen;Sie reinigen Denkmäler;Sie kontrollieren Billette;Sie vertreiben Tauben|Die Zebras bringen seit 2001 Fussgängern und Autofahrern Regeln bei.
welt|Wer amtet im kleinen Ort Rabbit Hash in Kentucky als Bürgermeister?|Ein Hund|Ein Roboter;Ein Esel;Ein Kind;Eine Statue|Dort werden seit 1998 Hunde gewählt.
schweiz|Womit ist der Kopf des Zürcher Bööggs gefüllt?|Mit Knallkörpern|Mit Konfetti;Mit Holzwolle und Mehl;Mit Popcorn;Mit alten Steuerrechnungen|Je schneller er explodiert, desto schöner soll der Sommer werden.
schweiz|Welche Tiere kämpfen im Wallis um den Titel der Königin?|Eringerkühe|Schwarznasenschafe;Murmeltiere;Geissen;Maultiere|Die Kühe klären die Rangordnung von sich aus, verletzt wird dabei selten eine.
essen|Womit war der Sandwich-Erfinder der Legende nach beschäftigt?|Mit Kartenspielen|Mit Fechten;Mit Geigespielen;Mit einer Belagerung;Mit Schachspielen|Der Earl of Sandwich wollte den Spieltisch nicht verlassen.
essen|Was verkaufte Nintendo zeitweise neben Spielkarten?|Instantreis|Regenschirme;Toilettenpapier;Eiscreme;Sojasauce|In den 1960ern probierte die Firma auch Taxis aus.
essen|Woher stammen die Bohnen des teuren Kaffees Kopi Luwak?|Aus dem Kot von Schleichkatzen|Aus Vulkankratern;Aus Schiffswracks;Aus Affennestern;Aus Klostergärten|Viele Tiere werden dafür leider in Käfigen gehalten.
sport|Womit wurden Läufer beim Marathon 1904 «gestärkt»?|Mit Rattengift und Brandy|Mit rohen Zwiebeln;Mit Tabakblättern;Mit Schweineschmalz;Mit Tinte und Zucker|Thomas Hicks bekam Strychnin, damals ein Aufputschmittel, und gewann.
sport|Was benutzte man beim ersten Basketballspiel als Körbe?|Pfirsichkörbe|Waschzuber;Hüte;Fischernetze;Weinfässer|James Naismith musste nach jedem Treffer jemanden mit der Leiter holen.
kunst|Was klebte Maurizio Cattelan 2019 als Kunst an die Wand?|Eine Banane|Einen Fisch;Eine Banknote;Ein Schnitzel;Eine Zahnbürste|2024 wurde eine Ausgabe für 6,2 Millionen Dollar versteigert.
kunst|Was frass laut John Steinbeck einen Teil von «Von Mäusen und Menschen»?|Sein Hund|Seine Mäuse;Seine Ziege;Sein Papagei;Ein Bär|Steinbeck musste die Arbeit von rund zwei Monaten neu schreiben.
film|Woraus bestand das Blut in der Duschszene von «Psycho»?|Aus Schokoladensirup|Aus Randensaft;Aus Tinte;Aus Rotwein;Aus Ketchup|In Schwarz-Weiss sah das am besten aus.
alltag|Wofür wurde der hohe Absatz ursprünglich getragen?|Zum Reiten|Zum Tanzen;Gegen Ratten;Zum Traubenstampfen;Gegen Hochwasser|Persische Reiter hielten sich damit besser im Steigbügel.
alltag|Was wollte Spencer Silver erfinden, als der Leim der Post-its entstand?|Einen besonders starken Kleber|Einen Radiergummi;Einen Lack für Schiffe;Einen Fliegenfänger;Eine Zahnfüllung|Es klebte kaum. Ein Kollege nutzte ihn dann für Buchzeichen im Gesangbuch.
alltag|Als was wurde Mundwasser wie Listerine zuerst auch verkauft?|Als Bodenreiniger|Als Haarwuchsmittel;Als Salatsauce;Als Frostschutz;Als Parfüm|Es war ursprünglich ein Desinfektionsmittel für Operationen.
`,(th,q,a,l,fact)=>({th,q,a,l:l.split(';').map(x=>x.trim()),fact})));
DATEN.bust.push(...paket(`
schweiz|Wie tief ist der Genfersee an der tiefsten Stelle?|310|Meter|1.8|Damit ist er tiefer als der Bodensee mit rund 250 Metern.
schweiz|Wie lang ist der Aletschgletscher ungefähr?|20|Kilometer|1.8|Er wird jedes Jahr kürzer.
welt|Wie hoch ist der Burj Khalifa in Dubai?|828|Meter|1.4|Das sind über 160 Stockwerke.
welt|Wie lang ist der Panamakanal ungefähr?|82|Kilometer|1.8|Schiffe sparen sich damit die Fahrt um Südamerika.
welt|Wie viele Mitgliedstaaten hat die UNO?|193|Staaten|1.4|Der jüngste ist Südsudan, seit 2011.
welt|Wie tief ist der Marianengraben ungefähr?|10935|Meter|1.4|Der Mount Everest hätte darin locker Platz.
geschichte|In welchem Jahr begann der Bau des Schiefen Turms von Pisa?|1173|Jahr|1.15|Schief wurde er schon während des Baus.
geschichte|Wie viele Jahre regierte Elisabeth II.?|70|Jahre|1.3|Länger regierte in Europa nur Ludwig XIV.
geschichte|Wie viele Tage dauerte der Flug von Apollo 11 vom Start bis zur Wasserung ungefähr?|8|Tage|1.7|Auf dem Mond selbst waren Armstrong und Aldrin keine 22 Stunden.
geschichte|Wie viele Jahre alt wurde Tutanchamun ungefähr?|19|Jahre|1.5|Auf den Thron kam er schon als Kind.
wissen|Wie viele Kilometer ist der Mond im Schnitt von der Erde entfernt?|384400|Kilometer|1.6|Alle anderen Planeten würden nebeneinander knapp dazwischen passen.
wissen|Wie schnell ist der Schall in der Luft bei 20 Grad?|343|Meter pro Sekunde|1.5|Darum hört man den Donner etwa drei Sekunden pro Kilometer nach dem Blitz.
wissen|Wie viele Elemente hat das Periodensystem?|118|Elemente|1.4|Das letzte heisst Oganesson.
wissen|Wie viele Erdtage dauert ein Jahr auf dem Mars?|687|Tage|1.6|Man hätte dort also nur alle zwei Jahre Geburtstag.
natur|Wie viele Tage ist eine Elefantenkuh ungefähr schwanger?|660|Tage|1.5|Das sind rund 22 Monate.
natur|Wie lang kann die Zunge einer Giraffe etwa werden?|50|Zentimeter|1.6|Sie ist dunkel gefärbt, vermutlich als Sonnenschutz.
natur|Wie schnell sprintet ein Strauss höchstens ungefähr?|70|Stundenkilometer|1.4|Er ist der schnellste Vogel zu Fuss.
natur|Wie hoch ist der höchste bekannte Baum der Welt, ein Küstenmammutbaum?|116|Meter|1.4|Er heisst Hyperion. Sein Standort wird geheim gehalten.
koerper|Wie oft schlägt ein Herz an einem Tag ungefähr?|100000|Schläge|1.8|Bei rund 70 Schlägen pro Minute.
koerper|Wie viele Liter Blut hat ein Erwachsener ungefähr?|5|Liter|1.6|Das sind rund sieben bis acht Prozent des Körpergewichts.
koerper|Wie schwer ist das Gehirn eines Erwachsenen ungefähr?|1350|Gramm|1.4|Es verbraucht rund ein Fünftel unserer Energie.
koerper|Wie lang ist der Dünndarm eines Erwachsenen ungefähr?|6|Meter|1.7|Gemessen ohne Muskelspannung. Im lebenden Körper ist er kürzer.
sport|Wie hoch hängt ein Basketballkorb?|305|Zentimeter|1.2|Genau sind es zehn Fuss.
sport|Wie breit ist ein Fussballtor?|732|Zentimeter|1.3|Das sind acht Yards.
sport|Wie schwer ist ein Curlingstein ungefähr?|19|Kilogramm|1.5|Viele stammen von der schottischen Insel Ailsa Craig.
sport|Wie weit sprang Mike Powell 1991 beim Weltrekord im Weitsprung?|895|Zentimeter|1.2|Er überbot Bob Beamons Rekord von 1968 um fünf Zentimeter.
kunst|Wie hoch ist Michelangelos David?|517|Zentimeter|1.5|Der Sockel ist dabei nicht mitgezählt.
kunst|Wie hoch ist die «Mona Lisa»?|77|Zentimeter|1.6|Viele sind im Louvre überrascht, wie klein sie ist.
alltag|Wie viele Züge reichen höchstens, um jeden Zauberwürfel zu lösen?|20|Züge|2|Mathematiker nennen das Gottes Zahl.
`,(th,q,a,unit,bust,fact)=>({th,q,a:+a,unit,bust:+bust,fact,src:'Allgemeinwissen'})));
DATEN.bluff.push(...paket(`
geschichte|Worum ging es 1859 beim Streit zwischen den USA und Grossbritannien auf San Juan Island?|Um ein erschossenes Schwein|Um ein gestohlenes Boot;Um ein Fass Whisky;Um einen Kirschbaum;Um eine verlorene Wette|Der «Schweinekrieg» endete ohne menschliche Tote.
welt|Was darf man in Singapur seit 1992 nicht mehr einfach so verkaufen?|Kaugummi|Flipflops;Luftballone;Goldfische;Feuerzeuge|Medizinischer Kaugummi ist seit 2004 in Apotheken erlaubt.
film|Womit wurde das Knacken der schlüpfenden Raptor-Eier in «Jurassic Park» gemacht?|Mit Eiscornets|Mit Walnüssen;Mit Lederschuhen;Mit rohen Spaghetti;Mit Knallfolie|Für die Schreie der Raptoren wurden auch Schildkröten bei der Paarung aufgenommen.
`,(th,q,a,l,fact)=>({th,q,a,l:l.split(';'),fact})));
DATEN.bust.push(...paket(`
schweiz|Auf wie vielen Metern über Meer liegt der Bahnhof Jungfraujoch?|3454|Meter|1.4|Er ist der höchstgelegene Bahnhof Europas.
film|Wie viele Minuten dauert der Film «Titanic» von 1997 ungefähr?|194|Minuten|1.4|Das echte Schiff sank in weniger Zeit, nämlich in rund 160 Minuten.
alltag|Wie viele Steine hat ein Dominospiel mit den Augen null bis sechs?|28|Steine|1.6|Jede Kombination kommt genau einmal vor.
`,(th,q,a,unit,bust,fact)=>({th,q,a:+a,unit,bust:+bust,fact,src:'Allgemeinwissen'})));
