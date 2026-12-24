// Fragen für die neuen Spiele im normalen Modus: Tempoquiz und Falltür, Flunkerrunde, Topliste, Bombe, Krakelmeister, Stille Post, Bildstörung
/* Quiz mit vier Antworten: Schwierigkeit 1 bis 3 | Kategorie | Frage | richtig | falsch | falsch | falsch */
DATEN.quiz=zeilen(`
1|Tiere|Welches Tier kann den Kopf fast ganz nach hinten drehen?|Eule|Ente|Schwan|Papagei
1|Tiere|Wie viele Höcker hat ein Dromedar?|Einen|Zwei|Drei|Gar keinen
1|Tiere|Wo wohnt ein Dachs?|In einem Erdbau|In einem Nest|In einer Muschel|Unter dem Sofa
1|Tiere|Welche Farbe hat ein Eisbär unter dem Fell?|Schwarz|Weiss|Rosa|Blau
1|Essen|Was gehört NICHT in ein klassisches Birchermüesli?|Cervelat|Haferflocken|Apfel|Nüsse
1|Essen|Woraus besteht Hummus hauptsächlich?|Kichererbsen|Kartoffeln|Mais|Erde (das wäre Humus)
1|Essen|Welche Farbe hat Rivella Blau in der Flasche?|Goldgelb|Blau|Rot|Durchsichtig
1|Film|Wie heisst der Bösewicht im schwarzen Helm aus «Star Wars»?|Darth Vader|Dark Peter|Lord Vadim|Voldemort
1|Film|Was ist SpongeBob?|Ein Schwamm|Ein Käse|Eine Matratze|Ein Beamter
1|Film|Womit reist Marty McFly durch die Zeit?|Mit einem DeLorean|Mit einem Trabi|Mit dem Postauto|Mit einer Telefonkabine
1|Musik|Wie viele Leute spielen in einem Trio?|Drei|Zwei|Vier|Je nach Laune
1|Musik|Aus welchem Land kommt die Band AC/DC?|Australien|USA|Schweden|Kanada
1|Schweiz|Wie viele Kantone hat die Schweiz?|26|23|24|28
1|Schweiz|Welche Sprache ist KEINE Landessprache der Schweiz?|Englisch|Italienisch|Rätoromanisch|Französisch
1|Schweiz|Welche Form hat die Schweizer Flagge?|Quadratisch|Rechteckig|Dreieckig|Rund
1|Schweiz|Was macht man mit einem Chuchichäschtli?|Geschirr versorgen|Tanzen|Skifahren|Den Nachbarn begrüssen
1|Sport|Was trägt der Torhüter beim Fussball, die anderen aber nicht?|Handschuhe|Einen Helm|Stützräder|Eine Krawatte
1|Sport|Wie heissen die Stöcke zum Schlagen beim Baseball?|Bats|Cues|Clubs|Baguettes
1|Wissen|Wie viele Seiten hat ein Würfel?|Sechs|Vier|Acht|Zwölf
1|Wissen|Welcher Planet trägt Ringe wie ein Popstar?|Saturn|Mars|Venus|Merkur
1|Wissen|Was zeigt ein Kompass an?|Norden|Uhrzeit|Temperatur|Den nächsten Kebab
1|Geografie|In welcher Stadt steht der schiefe Turm?|Pisa|Rom|Paris|Olten
1|Geografie|Welches dieser Länder liegt am Meer?|Portugal|Österreich|Schweiz|Tschechien
1|Alltag|Wie viele Monate haben mindestens 28 Tage?|Alle zwölf|Einer|Sieben|Fünf
1|Alltag|Wie viele Zentimeter hat ein Meter?|100|10|1000|60
1|Weihnachten|Wann ist Heiligabend?|24. Dezember|6. Dezember|31. Dezember|1. August
1|Weihnachten|Was hängt man nach altem Brauch an den Kamin?|Socken|Hosen|Schinken|Den Onkel
1|Märchen|Wie viele Zwerge wohnen bei Schneewittchen?|Sieben|Fünf|Neun|101
1|Alltag|Was macht man mit einem Zapfenzieher?|Weinflaschen öffnen|Zähne ziehen|Schrauben lösen|Kühe melken
1|Tiere|Wie nennt man ein Baby-Känguru auf Englisch?|Joey|Ross|Chandler|Kenny
2|Tiere|Wie viele Mägen hat eine Kuh?|Vier (genau: einen Magen mit vier Kammern)|Zwei|Drei|Sieben
2|Tiere|Welches Tier schläft im Stehen und nur kurz am Stück?|Giraffe|Faultier|Koala|Igel
2|Tiere|Was ist ein Wallaby?|Ein kleines Känguru|Ein Wal|Ein Papagei|Ein Surfbrett
2|Tiere|Welches Tier hat einen fast unverwechselbaren Fingerabdruck wie der Mensch?|Koala|Hund|Frosch|Ente
1|Tiere|Wie nennt man eine Gruppe von Löwen?|Rudel|Schwarm|Herde|Vorstand
2|Tiere|Was frisst ein Ameisenbär?|Ameisen und Termiten|Gras|Fische|Guetzli
2|Essen|Aus welchem Land kommt der Halloumi?|Zypern|Italien|Marokko|Schweden
2|Essen|Was ist Tofu?|Geronnene Sojamilch|Gepresster Reis|Fisch|Geräucherter Käse
2|Essen|Welches Gewürz macht das Curry gelb?|Kurkuma|Pfeffer|Zimt|Muskatnuss
2|Essen|Wie heisst die Teigwarensauce mit Ei, Speck und Pecorino?|Carbonara|Arrabbiata|Pesto|Vongole
2|Essen|Was ist in einer Tarte Tatin?|Äpfel|Zwiebeln|Spinat|Schokolade
2|Essen|Welches Land trinkt pro Kopf am meisten Kaffee?|Finnland|Italien|Brasilien|Türkei
2|Film|Wer singt in der Filmreihe «Mamma Mia!» die Hauptrolle?|Meryl Streep|Julia Roberts|Nicole Kidman|Helene Fischer
2|Film|Welcher Schauspieler ist Iron Man?|Robert Downey Jr.|Chris Evans|Tom Cruise|Roger Federer
2|Film|In welcher Stadt wohnt der Glöckner im Disney-Film?|Paris|London|Köln|Venedig
2|Film|Wie heisst der Löwe in «Die Chroniken von Narnia»?|Aslan|Simba|Mufasa|Leo
2|Film|Welche Farbe hat die Pille, die Neo in «Matrix» schluckt?|Rot|Blau|Grün|Gelb
2|Film|Wie heisst der Drache im Film «Mulan»?|Mushu|Smaug|Elliot|Grisu
2|Musik|Welches Instrument hat Pedale und eine Seite voller Saiten zum Umarmen?|Harfe|Dudelsack|Tuba|Blockflöte
2|Musik|Wer sang «I Wanna Dance with Somebody»?|Whitney Houston|Madonna|Tina Turner|Cher
2|Musik|Von welcher Band ist «Mr. Brightside»?|The Killers|Coldplay|Green Day|Take That
2|Musik|Wo fand der Eurovision Song Contest 2025 statt?|Basel|Zürich|Genf|Malmö
2|Musik|Wer war NICHT bei den Beatles?|Mick Jagger|Ringo Starr|George Harrison|Paul McCartney
2|Schweiz|Welcher See hat Anteil an der Schweiz, Deutschland und Österreich?|Bodensee|Genfersee|Lago Maggiore|Walensee
2|Schweiz|Welche Stadt heisst auf Französisch «Soleure»?|Solothurn|Sion|Schaffhausen|Schwyz
2|Schweiz|Wie heisst der grösste Gletscher der Schweiz?|Aletschgletscher|Rhonegletscher|Morteratschgletscher|Titlisgletscher
2|Schweiz|Woher hat der Bernhardiner seinen Namen?|Vom Grossen St. Bernhard|Vom ersten Besitzer Bernhard Hund|Aus der Stadt Bern|Von einem Papst
2|Schweiz|Wie heisst die Fasnachtssuppe, die es in Basel am Morgestraich gibt?|Mehlsuppe|Gerstensuppe|Kürbissuppe|Buchstabensuppe
2|Schweiz|Was ist auf dem 20-Rappen-Stück zu sehen?|Ein Frauenkopf|Ein Steinbock|Wilhelm Tell|Eine Kuh
2|Sport|Wie viele Punkte gibt ein Touchdown im American Football?|Sechs|Drei|Sieben|Zehn
2|Sport|Wo fanden die Olympischen Sommerspiele 2024 statt?|Paris|Tokio|Los Angeles|London
2|Sport|Wie heisst das berühmte gelbe Trikot der Tour de France?|Maillot jaune|Maglia rosa|Camiseta amarilla|Gilet jaune
2|Sport|Wie viele Felder hat eine Dartscheibe rundherum?|20|12|18|24
2|Sport|Welche Farbe hat die wertvollste Kugel beim Snooker?|Schwarz|Pink|Rot|Blau
2|Sport|Wie viele Grand-Slam-Titel im Einzel gewann Roger Federer?|20|17|22|24
2|Wissen|Welches Gas macht den grössten Teil der Luft aus?|Stickstoff|Sauerstoff|Kohlendioxid|Helium
2|Wissen|Wie nennt man ein Vieleck mit acht Ecken?|Oktagon|Hexagon|Pentagon|Achteckerl
2|Wissen|Wie viele Zeitzonen hat Russland?|Elf|Drei|Sieben|Fünfzehn
2|Wissen|Was misst man in Dezibel?|Lautstärke|Helligkeit|Gewicht|Geduld
2|Wissen|Welches Organ stellt das Insulin her?|Bauchspeicheldrüse|Leber|Niere|Milz
2|Wissen|Welcher Knochen liegt im Ohr?|Amboss|Zange|Schraubstock|Meissel
2|Wissen|Wofür steht die Abkürzung DNA auf Deutsch (DNS)?|Desoxyribonukleinsäure|Digitales Netzwerk-System|Dauernd neue Sorgen|Doppelte Nervensäule
2|Geografie|Welche dieser Städte liegt am höchsten?|La Paz|Bern|Kathmandu|Madrid
2|Geografie|Welcher Fluss fliesst durch Wien, Budapest und Belgrad?|Donau|Rhein|Elbe|Moldau
2|Geografie|In welchem Land liegt der Kilimandscharo?|Tansania|Kenia|Südafrika|Ägypten
2|Geografie|Welches Land hat die meisten Inseln der Welt?|Schweden|Indonesien|Griechenland|Philippinen
2|Geografie|Wie heisst die Meerenge zwischen England und Frankreich?|Ärmelkanal|Bosporus|Strasse von Gibraltar|Kragenkanal
2|Geografie|Was ist die Hauptstadt der Türkei?|Ankara|Istanbul|Izmir|Antalya
2|Geschichte|Wer war Kleopatras römischer Geliebter und später Bürgerkriegsgegner von Octavian?|Marcus Antonius|Nero|Spartacus|Asterix
2|Geschichte|Was stürmte das Volk in Paris am 14. Juli 1789?|Die Bastille|Den Eiffelturm|Den Louvre|Das Buffet
2|Geschichte|Welches Volk baute Machu Picchu?|Inka|Azteken|Maya|Wikinger
2|Geschichte|Welche Sprache sprachen die alten Römer?|Latein|Italienisch|Griechisch|Spanisch
2|Geschichte|Wer war 1969 beim ersten Mondspaziergang als Zweiter draussen?|Buzz Aldrin|Neil Armstrong|Juri Gagarin|Claude Nicollier
2|Wort|Was ist ein Oxymoron?|Ein Widerspruch wie «bittersüss»|Ein Ochse|Ein Putzmittel|Ein Dinosaurier
2|Wort|Was bedeutet «Carpe diem»?|Nutze den Tag|Der Karpfen ist frisch|Schlaf gut|Guten Appetit
2|Wort|Wie heisst die Mehrzahl von «Kaktus»?|Kakteen|Kakti|Kaktümer|Autsch
2|Wort|Was ist ein Veloziraptor NICHT?|Ein Velofahrer|Ein Dinosaurier|Ein Fleischfresser|Ein Raubtier
2|Alltag|Was bedeutet das Waschsymbol mit dem durchgestrichenen Dreieck?|Nicht bleichen|Nicht bügeln|Nicht tumblern|Nicht anziehen
2|Alltag|Wie viele Karten hat ein UNO-Spiel ungefähr?|108|52|78|144
2|Alltag|Welche Zahl steht auf der Dartscheibe ganz oben?|20|1|6|3
2|Alltag|Was heisst «PS» am Ende eines Briefs?|Postskriptum|Post-Service|Pferdestärke|Plötzlich Schluss
2|Technik|Welche Taste löscht auf der Tastatur nach links?|Backspace (Rücktaste)|Delete|Escape|Shift
2|Technik|Was ist ein «Captcha»?|Ein Test, ob man ein Mensch ist|Ein Kaffee|Ein Virus|Ein Kapuzenpulli
2|Technik|Wer gründete die Firma Microsoft mit Paul Allen?|Bill Gates|Steve Jobs|Elon Musk|Jeff Bezos
2|Weihnachten|Was essen viele Leute in Japan an Weihnachten?|Poulet von KFC|Fondue|Karpfen|Sushi mit Goldfolie
2|Weihnachten|Wie heisst Weihnachten auf Spanisch?|Navidad|Natale|Noël|Fiesta
2|Weihnachten|Wer kommt in Italien am 6. Januar mit Geschenken auf dem Besen geflogen?|Die Hexe Befana|Der Samichlaus|Harry Potter|Der Osterhase
2|Weihnachten|Welches Land schenkt London jedes Jahr einen Weihnachtsbaum?|Norwegen|Kanada|Schweiz|Finnland
3|Tiere|Welches Tier hat die dickste Haut?|Walhai|Elefant|Nashorn|Krokodil
3|Tiere|Wie viele Gehirnhälften schläft ein Delfin gleichzeitig?|Nur eine|Beide|Keine, er schläft nie|Er hat drei
3|Tiere|Welcher Vogel kann am tiefsten tauchen?|Kaiserpinguin|Papageitaucher|Kormoran|Tauchente
3|Tiere|Zu welcher Tiergruppe gehört die Spinne?|Spinnentiere|Insekten|Krebstiere|Weichtiere
3|Tiere|Wie heisst die Angst vor Hunden?|Kynophobie|Dogmophobie|Ailurophobie|Wauwauphobie
3|Tiere|Was ist ein Okapi?|Ein Verwandter der Giraffe|Eine Antilope|Ein Zebra|Eine Flöte
3|Essen|Welcher Kern hängt aussen an einer apfelähnlichen Frucht?|Cashew|Haselnuss|Erdnuss|Marroni
3|Essen|Aus welcher Milch ist echter Roquefort?|Schafmilch|Kuhmilch|Ziegenmilch|Büffelmilch
3|Essen|Welches Land erfand die Croissant-Vorlage, das Kipferl?|Österreich|Frankreich|Belgien|Schweiz
3|Essen|Was ist Umami?|Die fünfte Geschmacksrichtung|Ein japanischer Fisch|Ein Kampfsport|Eine Teesorte
3|Film|Wer führte bei «Titanic» und «Avatar» Regie?|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson
3|Film|Welcher Film war der erste abendfüllende Trickfilm von Disney?|Schneewittchen|Bambi|Dumbo|Pinocchio
3|Film|Wie heisst der Planet in «Der Wüstenplanet» (Dune)?|Arrakis|Tatooine|Pandora|Vulkan
3|Film|Wer sprach im Original den Esel in «Shrek»?|Eddie Murphy|Will Smith|Mike Myers|Chris Rock
3|Musik|Welcher Komponist schrieb den «Boléro»?|Maurice Ravel|Claude Debussy|Georges Bizet|Frédéric Chopin
3|Musik|Wie viele Sinfonien schrieb Beethoven?|Neun|Fünf|Zwölf|41
3|Musik|Welche Band hiess früher «The New Yardbirds»?|Led Zeppelin|Pink Floyd|The Who|Deep Purple
3|Musik|Was bedeutet «forte» auf dem Notenblatt?|Laut|Leise|Schnell|Langsam
3|Schweiz|Welche Gemeinde liegt am tiefsten Punkt der Schweiz, am Lago Maggiore?|Ascona|Basel|Genf|Bellinzona
3|Schweiz|Welcher Kanton trat 1815 als einer der letzten drei bei, zusammen mit Neuenburg und Genf?|Wallis|Tessin|Jura|Waadt
3|Schweiz|Wie heisst der längste Fluss, der komplett in der Schweiz fliesst?|Aare|Rhein|Reuss|Rhone
3|Schweiz|Wer gab den Anstoss zur Gründung des Roten Kreuzes?|Henry Dunant|Alfred Escher|Johann Heinrich Pestalozzi|Gottfried Keller
3|Sport|Aus welchem Land kommt der Kampfsport Capoeira?|Brasilien|Spanien|Kuba|Thailand
2|Sport|Wie lange dauert ein Eishockeydrittel?|20 Minuten|15 Minuten|30 Minuten|25 Minuten
2|Sport|Was ist die höchste Punktzahl mit drei Darts?|180|150|301|501
1|Sport|Wie viele Löcher hat ein Bowlingball normalerweise zum Greifen?|Drei|Zwei|Fünf|Eines
3|Wissen|Welches ist das leichteste chemische Element?|Wasserstoff|Helium|Sauerstoff|Federium
3|Wissen|Wie heisst die Schicht der Erde zwischen Kruste und Kern?|Mantel|Jacke|Schale|Magma-Gürtel
2|Wissen|Welche Zahl ist in römischen Ziffern ein M?|1000|100|500|50
3|Wissen|Was untersucht die Graphologie?|Handschriften|Grafiken|Gräber|Gebirge
3|Wissen|Wie heisst die einzige gerade Primzahl?|2|0|4|Gibt es nicht
3|Wissen|Welcher Planet dreht sich andersherum als die meisten?|Venus|Mars|Jupiter|Merkur
3|Geografie|Welches Land hat drei Hauptstädte?|Südafrika|Brasilien|Indien|Schweiz
3|Geografie|Welche Stadt hiess früher Saigon?|Ho-Chi-Minh-Stadt|Bangkok|Hanoi|Manila
3|Geografie|An wie viele Länder grenzt Deutschland?|Neun|Sieben|Acht|Zehn
3|Geografie|Welcher dieser Staaten liegt NICHT in Europa?|Mauritius|San Marino|Moldau|Montenegro
3|Geografie|Welches ist das kleinste Land Südamerikas?|Suriname|Uruguay|Ecuador|Paraguay
3|Geschichte|Wie hiess das erste Lebewesen, das die Erde umkreiste?|Laika|Belka|Ham|Félicette
3|Geschichte|Welche Farbe hatte das wichtigste Telefon im Kalten Krieg in Wirklichkeit?|Gar keine, es war ein Fernschreiber|Rot|Schwarz|Grün
3|Geschichte|Wer war der erste Mensch im Weltall?|Juri Gagarin|Neil Armstrong|Alan Shepard|John Glenn
3|Geschichte|Wie hiess Istanbul im Mittelalter?|Konstantinopel|Karthago|Alexandria|Troja
3|Kunst|Welche Stilrichtung malte Claude Monet?|Impressionismus|Kubismus|Barock|Popart
3|Kunst|Wer malte die Suppendosen von Campbell’s?|Andy Warhol|Roy Lichtenstein|Keith Haring|Banksy
3|Kunst|Welcher Schweizer Künstler wurde für dünne, lange Figuren berühmt?|Alberto Giacometti|Jean Tinguely|Paul Klee|H. R. Giger
3|Wort|Was ist ein Anagramm?|Ein Wort aus neu geordneten Buchstaben|Ein altes Gewicht|Ein Liebesbrief|Ein Telegramm ohne Punkt
3|Wort|Aus welcher Sprache kommt das Wort «Ketchup» wahrscheinlich ursprünglich?|Chinesisch (Hokkien)|Englisch|Spanisch|Italienisch
3|Wort|Welcher Buchstabe kommt im Deutschen am häufigsten vor?|E|N|S|R
`,(h,cat,q,...o)=>({h:+h,cat,q,o,c:0}));

/* Flunkerrunde: Frage | Wahrheit | erfundene Antworten mit ; | Zusatz */
DATEN.bluff=zeilen(`
Das schottische Dorf Dull («langweilig») hat in den USA eine Partnergemeinde. Wie heisst sie?|Boring|Sleepy Creek;Nothing;Yawnville;Monday|Später kam noch Bland in Australien dazu. Zusammen heissen sie «Trinity of Tedium».
Als was wurde die Luftpolsterfolie 1957 eigentlich erfunden?|Als Tapete|Als Regenmantel;Als Schwimmhilfe;Als Bodenbelag für Turnhallen;Als Fensterersatz|Die Leute wollten keine Noppen an der Wand. Zum Einpacken schon.
Wofür war die Knetmasse Play-Doh ursprünglich gedacht?|Zum Reinigen von Tapeten|Als Kitt für Fenster;Als Fischköder;Als Brotersatz;Zum Abdichten von Booten|Sie nahm Kohlenruss von der Wand. Dann kamen saubere Heizungen und die Kinder.
Welcher Stoff steckte früher im Softdrink 7UP?|Lithium|Schnupftabak;Baldrian;Senfpulver;Goldstaub|Bis Ende der 1940er-Jahre. Lithium wirkt stimmungsaufhellend.
Als was wurde Tomatenketchup um 1834 in den USA verkauft?|Als Medizin|Als Haarfarbe;Als Schuhcreme;Als Rattenköder;Als Lippenstift|Ein Arzt pries es gegen Verdauungsprobleme an, sogar in Pillenform.
Wovor hat man bei Hippopotomonstrosesquippedaliophobie Angst?|Vor langen Wörtern|Vor Nilpferden;Vor Montagen;Vor Prüfungen;Vor grossen Familienfesten|Wer immer diesen Namen erfand, hatte Humor.
Wovor fürchtet sich jemand mit Arachibutyrophobie?|Dass Erdnussbutter am Gaumen klebt|Vor Spinnen im Butterfach;Vor glatten Fussböden;Vor grossen Schmetterlingen;Dass ein Knopf abfällt|Arachis ist die Erdnuss. Mit Spinnen hat es nichts zu tun.
Wer war fast zwanzig Jahre lang Ehrenbürgermeister von Talkeetna in Alaska?|Ein Kater|Ein Elch;Ein Schneemann;Ein Grammofon;Ein Fünfjähriger|Er hiess Stubbs und trank gern Wasser mit Katzenminze aus einem Weinglas.
Was war so besonders am Jockey Frank Hayes, als er 1923 in New York ein Pferderennen gewann?|Er war tot|Er ritt rückwärts;Er war erst elf;Er schlief;Er sass auf dem falschen Pferd|Er starb unterwegs an einem Herzinfarkt und blieb im Sattel. Sein Pferd hiess Sweet Kiss.
Warum wurde der Marathonläufer Fred Lorz an den Spielen 1904 disqualifiziert?|Er fuhr einen Teil mit dem Auto|Er lief barfuss;Er liess seinen Zwilling laufen;Er machte ein Mittagsschläfchen;Er trank unterwegs elf Bier|Rund 17 Kilometer liess er sich chauffieren. Später gewann er ehrlich in Boston.
Was fehlte dem Huhn Mike, das 1945 in Colorado noch 18 Monate weiterlebte?|Der Kopf|Beide Beine;Alle Federn;Der Schnabel;Der Magen|Der Bauer fütterte ihn mit einer Pipette. Mike ging sogar auf Tournee.
Wie heisst Barbie mit vollem Namen?|Barbara Millicent Roberts|Barbara Ann Mattel;Barbette Rose Dupont;Barbara Pink Johnson;Berta Bieri|Sie kommt aus dem erfundenen Ort Willows in Wisconsin.
Wie hiess Google ganz am Anfang?|BackRub|Findster;The Big List;WebSniffer;LookyLooky|«Rückenmassage» war den Gründern dann doch zu schräg.
Wie hiess Pepsi, als sie 1893 erfunden wurde?|Brad’s Drink|Dr. Fizz;Black Sugar Water;Carolina Burp;Mister Bubble|Der Apotheker Caleb Bradham mischte sie in seiner Apotheke.
Wie hätte Micky Maus beinahe geheissen?|Mortimer|Melvin;Gustav;Montgomery;Marvin|Walt Disneys Frau Lillian fand den Namen zu hochnäsig.
Wie gross ist Hello Kitty laut offiziellen Angaben?|Fünf Äpfel hoch|So gross wie ein Pudel;Zwei Sushi hoch;Genau einen Meter;Drei Katzen hoch|Und sie wiegt so viel wie drei Äpfel.
Was bringt Kühe laut einer preisgekrönten Studie dazu, mehr Milch zu geben?|Wenn sie einen Namen haben|Wenn sie Sudoku sehen;Wenn man flüstert;Wenn sie in Paaren stehen;Wenn der Bauer Hut trägt|Dafür gab es 2009 den Ig-Nobelpreis. Bis zu 250 Liter mehr pro Jahr.
Wer wurde 1386 im französischen Falaise vor Gericht gestellt und hingerichtet?|Ein Schwein|Eine Glocke;Ein Schneemann;Ein Heiliger;Ein Fass Wein|Das Schwein trug dabei sogar Menschenkleider.
Was ass der Erfinder der Vaseline nach eigenen Angaben jeden Tag?|Einen Löffel Vaseline|Eine Kerze;Zwei rohe Zwiebeln;Ein Stück Kreide;Nur graue Lebensmittel|Robert Chesebrough wurde 96 Jahre alt. Bitte trotzdem nicht nachmachen.
Was war 1960 im Film «Psycho» erstmals gross in einem Hollywoodfilm zu sehen?|Eine WC-Spülung|Ein Föhn;Ein nackter Fuss;Ein Kühlschrank;Eine Zahnbürste|Das galt damals als unanständiger als der Mord unter der Dusche.
Was schmuggelte Astronaut John Young 1965 an Bord der Raumkapsel Gemini 3?|Ein Sandwich|Einen Goldfisch;Ein Akkordeon;Eine Flasche Whisky;Seinen Schwager|Mit Corned Beef. Die Krümel schwebten herum, und die Politik war sauer.
Womit werden Unverheiratete in Dänemark am 25. Geburtstag überschüttet?|Mit Zimt|Mit Heringen;Mit Reis;Mit Konfetti aus Steuerrechnungen;Mit lauwarmem Bier|Mit 30 gibt es dann Pfeffer.
Was gewinnt man an der Weltmeisterschaft im Frauentragen in Finnland?|Das Gewicht der Frau in Bier|Einen lebenden Elch;Eine Rückenmassage;Ein Saunajahr;Einen goldenen Rucksack|Die Strecke ist rund 250 Meter lang und hat ein Wasserloch.
Wem jagen die Leute am Cooper’s Hill in England jedes Jahr einen steilen Hang hinunter nach?|Einem Käselaib|Einem Autoreifen;Einem Mann im Hasenkostüm;Einem Weinfass;Dem Bürgermeister|Der Käse wird über 100 km/h schnell. Es gibt regelmässig Knochenbrüche.
Für wen wird im thailändischen Lopburi jedes Jahr ein riesiges Buffet aufgebaut?|Für Affen|Für Geister;Für Schwiegermütter;Für Elefanten;Für Touristen namens Peter|Tonnenweise Früchte. Die Gäste haben keine Tischmanieren.
Worüber springen als Teufel verkleidete Männer jedes Jahr im spanischen Castrillo de Murcia?|Über Babys|Über brennende Sofas;Über schlafende Stiere;Über den Pfarrer;Über Paellapfannen|Das soll die Kleinen vor Bösem schützen. Verletzt wurde angeblich noch nie jemand.
Woraus waren die Oscar-Statuen während des Zweiten Weltkriegs?|Aus bemaltem Gips|Aus Schokolade;Aus Seife;Aus Kartoffelteig;Aus gepresstem Zeitungspapier|Metall war knapp. Nach dem Krieg durfte man sie gegen echte umtauschen.
Welches Tier wollte die CIA in den 1960ern mit eingebautem Mikrofon als Spion einsetzen?|Eine Katze|Einen Papagei;Einen Dackel;Einen Igel;Einen Goldhamster|Das Projekt «Acoustic Kitty» kostete Millionen. Die Katze hatte andere Pläne.
Welche Tiere sollten im Zweiten Weltkrieg kleine Brandbomben über Japan verteilen?|Fledermäuse|Tauben;Eichhörnchen;Störche;Heuschrecken|Beim Test zündeten sie aus Versehen einen Flugplatz der eigenen Armee an.
Woraus bestand die riesige Flutwelle, die 1919 durch Boston rollte?|Aus Melasse (Zuckersirup)|Aus Tomatensuppe;Aus Bier;Aus Seifenschaum;Aus Ahornsirup und Milch|Ein Tank platzte, die Welle war bis zu acht Meter hoch. 21 Menschen starben.
Womit konnten 1518 in Strassburg viele Menschen tagelang nicht mehr aufhören?|Mit Tanzen|Mit Lachen;Mit Niesen;Mit Beten;Mit Käseessen|Die «Tanzwut» ist bis heute nicht restlos geklärt.
Was fiel 1876 im US-Staat Kentucky aus heiterem Himmel?|Fleischstücke|Frösche;Knöpfe;Fische;Münzen|Wahrscheinlich hatten Geier im Flug erbrochen. Guten Appetit.
Was macht ein Faultier nur etwa einmal pro Woche?|Aufs WC gehen|Trinken;Blinzeln;Gähnen;Den Baum wechseln|Dafür klettert es extra ganz nach unten.
Was schenkt ein Eselspinguin seiner Angebeteten?|Einen Kieselstein|Einen Fisch;Eine Feder;Eine Muschel;Einen Eiszapfen|Manche klauen den Stein beim Nachbarn.
Was machen Seeotter beim Schlafen, damit sie nicht auseinandertreiben?|Sie halten Pfötchen|Sie beissen in ein Seil;Sie stapeln sich;Sie singen;Sie knoten die Schwänze zusammen|Dazu wickeln sie sich gern in Seetang ein.
Was darf man in Südkorea nach altem Volksglauben nachts nie laufen lassen, weil es tödlich sei?|Den Ventilator|Den Fernseher;Den Wasserhahn;Den Kühlschrank;Den Hund|Manche Geräte haben dort extra eine Abschaltuhr.
Wie heisst das Satzzeichen, das Fragezeichen und Ausrufezeichen vereint (‽)?|Interrobang|Exquestion;Doppelhau;Fragrufer;Schockpunkt|Ein Werber erfand es 1962. Durchgesetzt hat es sich nie. Oder etwa doch‽
Wie heisst das Plastikstück am Ende eines Schuhbändels?|Pinke|Nupsi;Bändelnase;Schlipf;Flutsche|Ohne Pinke franst alles aus.
Wie heisst die Fläche zwischen den Augenbrauen?|Glabella|Stirnling;Frontalis minor;Nasion;Zornfalz|Bei Stress sieht man dort die Zornesfalte.
Wie nennt man den Geruch von Regen auf trockener Erde?|Petrichor|Pluvialis;Nassaroma;Terranova;Erdfrische|Das Wort kommt aus dem Griechischen: Stein und Götterblut.
Wie heisst das Magenknurren in der Fachsprache?|Borborygmus|Gastrofon;Stomakulat;Rumoritis;Gurgulatio|Das Wort klingt genau so, wie es sich anhört.
Womit verdiente der Manager von Elvis Presley auch an dessen Gegnern Geld?|Mit «I Hate Elvis»-Ansteckern|Mit Ohrstöpseln;Mit Elvis-Boxsäcken;Mit Anti-Elvis-Partys;Mit Perücken zum Verbrennen|Colonel Tom Parker war wirklich geschäftstüchtig.
Was war 1995 einer der ersten verkauften Artikel auf eBay?|Ein kaputter Laserpointer|Eine benutzte Badewanne;Ein halbes Sandwich;Ein Milchzahn;Eine Kuckucksuhr|Der Käufer sammelte ausdrücklich kaputte Laserpointer.
Welches Produkt wurde 1974 als erstes mit einem Strichcode verkauft?|Eine Packung Kaugummi|Eine Dose Ravioli;Eine Banane;Ein Sechserpack Bier;WC-Papier|Marke Wrigley’s Juicy Fruit, in einem Supermarkt in Ohio.
Was stand 1992 in der ersten SMS der Welt?|Merry Christmas|Hello World;Where are you?;Test 1 2 3;Buy milk|Verschickt am 3. Dezember, also knapp drei Wochen zu früh.
Womit handelte Samsung kurz nach der Gründung 1938?|Mit getrocknetem Fisch|Mit Regenschirmen;Mit Särgen;Mit Pferden;Mit Hüten|Dazu gab es Gemüse und Nudeln. Fernseher kamen erst viel später.
Was geschah mit der Asche von Ed Headrick, dem Vater des modernen Frisbees?|Sie wurde in Frisbees gepresst|Sie flog zum Mond;Sie steckt in einem Golfball;Ein Hund hat sie vergraben;Sie wurde verlost|So konnte die Familie noch mit ihm spielen.
Wie nennt der Schweizer Volksmund die gezackten Panzersperren aus Beton?|Toblerone|Betonrüebli;Militär-Rösti;Generalsgebiss;Bundeszapfen|In der Westschweiz führt sogar ein Wanderweg daran vorbei, der «Sentier des Toblerones».
`,(q,a,l,fact)=>({q,a,l:l.split(';').map(x=>x.trim()),fact}));

/* Topliste: Titel | Art (r = Rangliste, s = Sammlung) | Antworten mit ; und gültigen Varianten mit / | Zusatz */
DATEN.top=zeilen(`
Die 8 grössten Länder der Erde nach Fläche|r|Russland;Kanada;USA/Vereinigte Staaten/Amerika;China;Brasilien;Australien;Indien;Argentinien|Je nach Zählweise tauschen USA und China den Platz.
Die 8 Planeten nach Grösse|r|Jupiter;Saturn;Uranus;Neptun;Erde;Venus;Mars;Merkur|In den Jupiter passt die Erde über 1300-mal hinein.
Die 8 bevölkerungsreichsten Kantone|r|Zürich/ZH;Bern/BE;Waadt/VD/Vaud;Aargau/AG;St. Gallen/Sankt Gallen/SG;Genf/GE;Luzern/LU;Wallis/VS|Das Wallis hat das Tessin erst vor wenigen Jahren überholt.
Die 8 grössten Kantone nach Fläche|r|Graubünden/GR/Bündnerland;Bern/BE;Wallis/VS;Waadt/VD;Tessin/TI;St. Gallen/Sankt Gallen/SG;Zürich/ZH;Freiburg/FR/Fribourg|Graubünden allein macht rund ein Sechstel der Schweiz aus.
Die 8 bevölkerungsreichsten Länder der Welt|r|Indien;China;USA/Vereinigte Staaten/Amerika;Indonesien;Pakistan;Nigeria;Brasilien;Bangladesch|Indien überholte China 2023.
Die 7 Kontinente nach Fläche|r|Asien;Afrika;Nordamerika;Südamerika;Antarktika/Antarktis;Europa;Australien/Ozeanien|Asien ist grösser als der ganze Mond.
Die 8 häufigsten Buchstaben der deutschen Sprache|r|E;N;I;S;R;A;T;D|Das Q ist der seltenste von allen.
Die 8 grössten Schweizer Städte|s|Zürich;Genf;Basel;Lausanne;Bern;Winterthur;Luzern;St. Gallen/Sankt Gallen|Platz neun ging lange an Lugano.
Die 8 grössten Städte Deutschlands|s|Berlin;Hamburg;München;Köln;Frankfurt/Frankfurt am Main;Stuttgart;Düsseldorf;Leipzig|Berlin hat mehr Einwohner als die acht grössten Schweizer Städte zusammen.
Alle 9 Nachbarländer von Deutschland|s|Schweiz;Österreich;Frankreich;Luxemburg;Belgien;Niederlande/Holland;Dänemark;Polen;Tschechien|Mehr Nachbarn hat in Europa nur Russland.
Die 5 Nachbarländer der Schweiz|s|Deutschland;Frankreich;Italien;Österreich;Liechtenstein|Die Grenze zu Italien ist die längste.
Die 12 Länder Südamerikas|s|Argentinien;Bolivien;Brasilien;Chile;Ecuador;Guyana;Kolumbien;Paraguay;Peru;Suriname;Uruguay;Venezuela|Französisch-Guayana gehört zu Frankreich und damit zur EU.
Die 7 Königreiche Europas|s|Belgien;Dänemark;Niederlande/Holland;Norwegen;Schweden;Spanien;Vereinigtes Königreich/Grossbritannien/England/UK|Liechtenstein und Monaco sind Fürstentümer, Luxemburg ist ein Grossherzogtum.
Die 6 Länder mit Deutsch als Amtssprache auf nationaler Ebene|s|Deutschland;Österreich;Schweiz;Liechtenstein;Luxemburg;Belgien|In Belgien sprechen rund 78’000 Menschen im Osten Deutsch.
Die 7 Länder der G7|s|USA/Vereinigte Staaten/Amerika;Kanada;Deutschland;Frankreich;Italien;Vereinigtes Königreich/Grossbritannien/England/UK;Japan|Bis 2014 war es mit Russland die G8.
Die 6 klassischen Schweizer Banknoten|s|10/10er/Zehner/zehn;20/20er/Zwanziger/zwanzig;50/50er/Fünfziger/fünfzig;100/100er/Hunderter/hundert;200/200er/Zweihunderter/zweihundert;1000/1000er/Tausender/tausend/Ameise|Die Tausendernote heisst im Volksmund «Ameise».
Die 7 Schweizer Münzen|s|5 Rappen/Fünferli/5er/5 Rp;10 Rappen/Zehnerli/10er/10 Rp;20 Rappen/Zwanzgerli/20er/20 Rp;50 Rappen/Fünfzgerli/Fünfzigräppler/Halber Franken/halbe Franken/50 Rp;1 Franken/Einfränkler/Franken/ein Franken;2 Franken/Zweifränkler/zwei Franken;5 Franken/Fünfliber/Fünfernoten/fünf Franken|Das Zehnerli von 1879 ist noch heute gültig.
Die 8 Fussball-Weltmeister der Männer bis und mit 2022|s|Brasilien;Deutschland;Italien;Argentinien;Frankreich;Uruguay;England;Spanien|Uruguay gewann gleich die erste WM 1930.
Die 10 Disziplinen im Zehnkampf|s|100 m/100 Meter/Hundertmeterlauf;Weitsprung;Kugelstossen;Hochsprung;400 m/400 Meter;Hürdenlauf/Hürden/110 m Hürden/110 Meter Hürden;Diskus/Diskuswurf/Diskuswerfen;Stabhochsprung/Stabhoch;Speerwurf/Speer/Speerwerfen;1500 m/1500 Meter|Alles in zwei Tagen. Uns reicht der Weg zum Kühlschrank.
Die 6 James-Bond-Darsteller bis «Keine Zeit zu sterben»|s|Sean Connery/Connery;George Lazenby/Lazenby;Roger Moore/Moore;Timothy Dalton/Dalton;Pierce Brosnan/Brosnan;Daniel Craig/Craig|George Lazenby spielte nur einen einzigen Film, und zwar auf dem Schilthorn.
Die 7 Harry-Potter-Bücher|s|Stein der Weisen;Kammer des Schreckens;Gefangene von Askaban/Askaban/Gefangener von Askaban;Feuerkelch;Orden des Phönix/Phönix;Halbblutprinz;Heiligtümer des Todes/Heiligtümer|Band fünf ist mit Abstand der dickste.
Die 6 Hauptfiguren von «Friends»|s|Rachel;Monica;Phoebe;Joey;Chandler;Ross|Am Schluss bekam jede Person eine Million Dollar pro Folge.
Familie Simpson: 6 Menschen und 2 Haustiere|s|Homer;Marge;Bart;Lisa;Maggie;Grampa/Opa/Abe/Abraham/Grossvater;Knecht Ruprecht/Hund/Santa’s Little Helper;Schneeball/Snowball/Katze|Knecht Ruprecht kam in der allerersten Folge an Weihnachten zur Familie.
Die 7 Zwerge bei Disney|s|Chef/Doc;Brummbär/Grumpy;Happy;Schlafmütz/Sleepy;Pimpel/Bashful;Hatschi/Sneezy;Seppl/Dopey|Seppl ist der einzige ohne Bart und ohne Stimme.
Die 6 Avengers im ersten Film von 2012|s|Iron Man/Tony Stark;Captain America/Steve Rogers;Thor;Hulk/Bruce Banner;Black Widow/Natasha Romanoff;Hawkeye/Clint Barton|Am Schluss gehen alle zusammen Schawarma essen.
Alle 9 Star-Wars-Episoden (Untertitel)|s|Die dunkle Bedrohung/Dunkle Bedrohung;Angriff der Klonkrieger/Klonkrieger;Die Rache der Sith/Rache der Sith;Eine neue Hoffnung/Neue Hoffnung;Das Imperium schlägt zurück/Imperium schlägt zurück;Die Rückkehr der Jedi-Ritter/Rückkehr der Jedi;Das Erwachen der Macht/Erwachen der Macht;Die letzten Jedi/Letzte Jedi;Der Aufstieg Skywalkers/Aufstieg Skywalkers|«Eine neue Hoffnung» hiess im Kino zuerst einfach «Krieg der Sterne».
Pixar von 1995 bis 2009: 9 Filme ohne Fortsetzungen|s|Toy Story;Das grosse Krabbeln/Krabbeln;Monster AG/Die Monster AG;Findet Nemo/Nemo;Die Unglaublichen/Unglaublichen;Cars;Ratatouille;WALL·E/Wall E/Walle;Oben|Alle neun waren Kassenschlager.
Die 5 Spice Girls (Spitznamen)|s|Scary/Mel B;Sporty/Mel C;Baby/Emma;Ginger/Geri;Posh/Victoria|Die Spitznamen erfand ein Musikmagazin.
Die 12 Sternzeichen|s|Widder;Stier;Zwillinge/Zwilling;Krebs;Löwe;Jungfrau;Waage;Skorpion;Schütze;Steinbock;Wassermann;Fische/Fisch|Astronomisch gäbe es noch ein dreizehntes: den Schlangenträger.
Die 12 Tiere im chinesischen Tierkreis|s|Ratte/Maus;Büffel/Ochse/Rind/Stier/Kuh;Tiger;Hase/Kaninchen;Drache;Schlange;Pferd;Ziege/Schaf;Affe;Hahn/Huhn;Hund;Schwein|2026 ist das Jahr des Pferdes.
Die 7 Todsünden|s|Hochmut/Stolz/Eitelkeit;Geiz/Habgier/Gier;Wollust/Lust;Zorn/Wut;Völlerei/Fressen/Masslosigkeit;Neid/Eifersucht;Trägheit/Faulheit|An einem Raclette-Abend schafft man locker vier davon.
Die 7 Weltwunder der Antike|s|Pyramiden von Gizeh/Pyramiden/Cheops-Pyramide;Hängende Gärten/Gärten von Babylon/Hängende Gärten der Semiramis;Zeus-Statue/Zeusstatue/Zeus/Statue des Zeus;Artemis-Tempel/Tempel der Artemis/Artemistempel;Mausoleum/Mausoleum von Halikarnassos;Koloss von Rhodos/Koloss;Leuchtturm/Leuchtturm von Alexandria/Pharos|Nur die Pyramiden stehen noch.
Die 7 Farben des Regenbogens|s|Rot;Orange;Gelb;Grün;Blau;Indigo;Violett/Lila|Das Indigo hat Newton dazugeschummelt, damit es sieben sind.
Die 6 verschiedenen Schachfiguren|s|König;Dame/Königin;Turm;Läufer;Springer/Pferd/Rössli;Bauer|Die Dame durfte früher nur ein einziges Feld weit ziehen.
Die 9 Karten einer Farbe beim Deutschschweizer Jass|s|Ass/As/Sau;König;Ober;Under/Unter;Banner;Neun/9/Näll/Nell;Acht/8;Sieben/7;Sechs/6|Das Näll wird erst als Trumpf richtig wertvoll.
Die 7 Dinge im Big Mac laut Werbespruch|s|Rindfleisch/Fleisch/Hackfleisch/Patties;Spezialsauce/Sauce;Salat;Käse;Gurken/Essiggurken/Gurke;Zwiebeln/Zwiebel;Sesambrot/Brot/Sesambrötchen/Brötchen|Der Werbespruch von 1974 musste in unter vier Sekunden aufgesagt werden.
Die 5 Geschmacksrichtungen der Zunge|s|Süss;Sauer;Salzig;Bitter;Umami|Scharf ist kein Geschmack, sondern ein Schmerz.
`,(t,r,l,fact)=>({t,r:r==='r',l:l.split(';').map(x=>x.split('/').map(y=>y.trim())),fact}));

/* Tickende Bombe: Kategorien, eine pro Zeile */
DATEN.bombe=zeilen(`
Dinge, die man im Kühlschrank findet
Ausreden fürs Zuspätkommen
Schweizer Dialektwörter, die in Hamburg niemand versteht
Käsesorten
Dinge, die man nie der Schwiegermutter sagen sollte
Tiere mit mehr als vier Beinen
Dinge, die im Handschuhfach liegen
Schweizer Berge
Automarken
Dinge, die man im Bett tun kann (ausser schlafen)
Pizzabeläge
Filme mit Fortsetzung
Sachen, die lauter sind als eure Runde
Orte, wo man nicht furzen sollte
Städte mit B
Berufe mit Uniform
Wörter, die auf «-ung» enden
Dinge, die ein Pirat dabeihat
Weihnachtslieder
Themen, über die man an Heiligabend streitet
Berühmte Hunde
Instrumente
Dinge, die rund sind
Dinge, die immer verschwinden (Socken, Kugelschreiber …)
Superhelden
Süssigkeiten
Sportarten ohne Ball
Körperteile mit höchstens fünf Buchstaben
Gemüsesorten
Dinge, die man am Strand vergisst
Schweizer Marken
Sachen, die klebrig sind
Vornamen mit M
Länder in Afrika
Dinge, die in jeder WG kaputt sind
Biersorten und Biermarken
Disney-Figuren
Was sagt man, wenn ein Geschenk hässlich ist?
Sachen, die man nicht googeln sollte
Dinge im Badezimmer
Bands mit «The»
Dinge, die Grosseltern gern sagen
Wörter mit doppeltem Vokal (Meer, Boot, Saal …)
Tiere, die schneller sind als ihr
Tätigkeiten, für die man Gummistiefel braucht
Dinge, die stinken
Fremdwörter, die klug klingen
Dinge, die man auf ein Fondue-Gäbeli spiessen könnte
Schweizer Promis
Sachen, die man verleiht und nie zurückbekommt
Dinge, die man im Flugzeug nicht hören möchte
Bäume
Dinge, die man im Schnee machen kann
Serien
Sauce und Dips
Wörter mit «Haus»
Wörter, die mit «Schl» beginnen
Tiere, die im Wasser leben
Dinge, die Punkte haben
Hauptstädte in Europa
Dinge, die man zweimal kauft, weil man vergessen hat, dass man sie schon hat
Kosenamen für den Schatz
Schimpfwörter, die man vor Kindern sagen darf
Dinge, die am Montag schlimmer sind
Früchte
Tanzstile
Getränke mit Alkohol
Dinge, die ein Kind im Auto sagt
Schweizer Seen
Dinge, die in den Rucksack gehören
Wörter mit «Wasser»
Sachen, die man mit Käse überbacken kann
Dinge, die quietschen
Figuren aus Märchen
Dinge, die man auf keinen Fall in die Mikrowelle stellt
Berufe mit Tieren
Dinge, die teurer geworden sind
Kleidungsstücke
Sätze, die nur ein Bösewicht sagt
Dinge, die man an der Chilbi machen kann
Wörter, die sich auf «Hose» reimen oder fast
Sachen in der Handtasche
Dinge, die grün sind
Brettspiele und Kartenspiele
Dinge, die man heimlich macht, wenn niemand zuschaut
Pannen, die in den Ferien passieren
Dinge, die man in der Schule nie gelernt hat
Teigwarensorten
Dinge, die fliegen
Skigebiete
`,t=>({t}));

/* Krakelmeister: Begriffe zum Zeichnen */
DATEN.mal=`Schneemann;Fondue;Kuh auf Skiern;Matterhorn;Achterbahn;Seilbahn;Regenschirm;Pirat;Einhorn;Zahnarzt;Drache;Hamburger;Vulkan;Känguru;Staubsauger;Weihnachtsbaum;Astronaut;Kaktus;Pinguin;Schaukelstuhl;Leuchtturm;Gespenst;Hängematte;Fallschirm;Spinnennetz;U-Boot;Brille;Roboter;Mausefalle;Zauberer;Schatzkarte;Eiffelturm;Schnecke;Bananenschale;Geburtstagstorte;Waschmaschine;Dinosaurier;Flugzeug;Sackmesser;Alphorn;Wasserrutsche;Schildkröte;Fernbedienung;Ritter;Feuerwehr;Zelt;Krokodil;Heissluftballon;Skelett;Kopfhörer;Lagerfeuer;Meerjungfrau;Zahnbürste;Velo;Kamel;Rakete;Baby;Glühbirne;Elefant;Schere;Insel mit Palme;Vampir;Traktor;Pommes frites;Raclette;Toilette;Hai;Ampel;Sonnenbrand;Schlüssel;Bett;Hexe;Igel;Kirche;Rentier;Schlitten;Mond;Wecker;Hund an der Leine;Krone;Schmetterling;Skifahrer;Lift;Pyramide;Spiegelei;Leiter;Fussballtor;Tintenfisch;Gitarre;Bienenstock;Windrad;Blitz;Koffer;Grillwurst;Sanduhr;Mikrofon;Labyrinth;Regenbogen;Marienkäfer;Schlange;Nashorn;Wolkenkratzer;Osterhase;Gartenzwerg;Teekanne;Kinderwagen;Discokugel;Zebrastreifen;Ameisenhaufen;Popcorn;Eisbär;Lama;Magnet;Dusche;Sofa;Lippenstift;Fliegenpilz;Boxhandschuh;Schwan;Hufeisen;Bowling;Feuerlöscher;Kronleuchter;Angelrute;Snowboard;Spaghetti;Kreuzfahrtschiff;Tacho;Socken;Samichlaus;Weltkugel;Hotdog;Faultier;Mumie`.split(';').map(w=>({w}));

/* Stille Post: schräge Sätze zum Zeichnen */
DATEN.post=zeilen(`
Eine Kuh fährt Ski
Ein Pinguin bestellt Pizza
Der Samichlaus steckt im Kamin fest
Eine Katze regiert die Welt
Ein Fisch lernt Velo fahren
Zwei Schnecken machen ein Wettrennen
Ein Vampir beim Zahnarzt
Ein Elefant sitzt auf einem Trampolin
Ein Hund geht mit einem Menschen Gassi
Ein Dinosaurier macht Yoga
Ein Gespenst hat Angst im Dunkeln
Ein Huhn fährt Auto
Ein Einhorn an der Tankstelle
Ein Kaktus umarmt einen Ballon
Ein Hai im Kinderbecken
Der Mond trägt eine Sonnenbrille
Ein Schneemann in der Sauna
Ein Roboter weint
Ein Pirat sucht im Sandkasten nach Gold
Ein Löwe beim Coiffeur
Eine Giraffe im Lift
Ein Ausserirdischer isst Fondue
Ein Bär klaut ein Picknick
Eine Kartoffel gewinnt im Boxen
Ein König auf dem WC
Ein Krokodil putzt sich die Zähne
Ein Astronaut verliert seinen Schuh
Ein Schaf zählt Menschen zum Einschlafen
Ein Oktopus spielt Schlagzeug
Ein Affe repariert den Fernseher
Ein Drache löscht ein Feuer
Ein Nilpferd im Ballettkleid
Eine Banane rennt vor einem Affen davon
Ein Ritter kämpft gegen eine Mücke
Ein Baby fährt Traktor
Eine Wurst springt vom Grill
Ein Zauberer zaubert sich selbst weg
Eine Schildkröte mit Raketenantrieb
Ein Eisbär verkauft Glace
Ein Frosch heiratet eine Prinzessin
Ein Gärtner giesst eine Plastikblume
Ein Wolf strickt einen Pullover
Ein Murmeltier verschläft Weihnachten
Ein Velo fährt auf einem Menschen
Drei Mäuse tragen einen Käse weg
Ein Cowboy reitet auf einem Schwein
Ein Ninja versteckt sich hinter einer Lampe
Ein Tausendfüssler kauft Schuhe
`,t=>({t}));

/* Bildstörung: Emoji | Lösung | Tipp */
DATEN.pixel=zeilen(`
🐄|Kuh|Steht in der Schweiz auf jeder Postkarte
🧀|Käse|Manchmal hat er Löcher
🍫|Schokolade|Kommt in Tafeln und verschwindet schnell
🎿|Ski|Zwei Bretter und viel Mut
⛷️|Skifahrer|Rutscht auf Schnee ins Tal
🚠|Seilbahn (Gondel)|Schwebt den Berg hinauf
⏰|Wecker|Beliebt wie Zahnweh
🎄|Weihnachtsbaum|Steht einmal im Jahr in der Stube
🎅|Samichlaus (Weihnachtsmann)|Hat einen sehr vollen Terminkalender im Dezember
⛄|Schneemann|Nase aus Gemüse
🦌|Hirsch|Trägt sein Gestell auf dem Kopf
🎁|Geschenk|Erst schütteln, dann öffnen
🕯️|Kerze|Wird im Laufe des Abends immer kleiner
🐘|Elefant|Vergisst angeblich nie etwas
🦒|Giraffe|Hat immer den Überblick
🦓|Zebra|Ihr überquert die Strasse darauf
🐪|Dromedar (Kamel)|Tankt selten Wasser
🦘|Känguru|Mit eingebauter Tasche
🦥|Faultier|Sieger im Nichtstun
🦩|Flamingo|Steht gern auf einem Bein
🦉|Eule|Nachtschicht im Wald
🐌|Schnecke|Immer mit dem Eigenheim unterwegs
🐙|Oktopus|Drei Herzen, acht Arme
🦞|Hummer|Teures Tier mit Scheren
🐿️|Eichhörnchen|Versteckt Nüsse und vergisst wo
🐑|Schaf|Hilft beim Einschlafen
🐓|Hahn (Güggel)|Ungefragter Wecker vom Land
🦢|Schwan|War früher ein hässliches Entlein
🦖|Dinosaurier (T. rex)|Kurze Arme, schlechte Laune
🥨|Brezel|Salziger Knoten
🥐|Gipfeli (Croissant)|Krümelt garantiert ins Bett
🌭|Hotdog|Wurst im Brotbett
🍟|Pommes frites|Rot oder weiss dazu?
🥑|Avocado|Fünf Minuten lang reif
🍍|Ananas|Wohnort von SpongeBob
🌶️|Peperoncini (Chili)|Brennt zweimal
🧅|Zwiebel|Bringt alle zum Weinen
🥚|Ei|War es zuerst da?
🍝|Spaghetti|Bitte nicht schneiden
🍦|Glace|Schmilzt immer in eure Richtung
☕|Kaffee|Vorher bitte nicht ansprechen
🍾|Champagner|Peng!
🚲|Velo|Zwei Räder, keine Pferdestärken
🚂|Dampflokomotive|Tschu-tschuu!
🛵|Roller|Beliebt in Italien
🚑|Ambulanz|Tatütata
🚒|Feuerwehrauto|Kommt, wenn das Fondue brennt
⛵|Segelschiff|Fährt mit Wind
🎈|Ballon|Hat Angst vor Nadeln
🎻|Geige|Quietscht nur am Anfang
🥁|Trommel|Albtraum aller Nachbarn
🎺|Trompete|Weckt die Rekruten
🎹|Klavier (Keyboard)|Schwarz und weiss und 88
🎤|Mikrofon|Bei Karaoke nie wieder losgelassen
📞|Telefonhörer|Früher mit Kabel
💡|Glühbirne|Geht im Comic auf, wenn man eine Idee hat
✂️|Schere|Schlägt Papier
🔨|Hammer|Trifft gern den Daumen
🧦|Socken|Eine fehlt immer
👢|Stiefel|Italien auf der Landkarte
🕶️|Sonnenbrille|Macht jeden ein bisschen cooler
🧳|Koffer|Geht nur zu, wenn man draufsitzt
🗽|Freiheitsstatue|Geschenk aus Frankreich
🗿|Osterinsel-Statue (Moai)|Steinerner Blick vom Ende der Welt
🎡|Riesenrad|Dreht sich, und trotzdem kommt man nicht vom Fleck
🌪️|Tornado|Bringt Dorothy nach Oz
🧸|Teddybär|Schläft mit im Bett
🛁|Badewanne|Hier gehört die Quietschente hin
🚽|WC|Der beste Ort zum Nachdenken
🪂|Fallschirm|Sollte aufgehen
⛺|Zelt|Innen immer zu warm oder zu kalt
🧻|WC-Papier|War 2020 plötzlich sehr begehrt
`,(e,a,tip)=>({e,a,tip}));
