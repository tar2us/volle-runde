// Themen der Fragen. Jede weitere Datei in diesem Ordner füllt ein Thema
const THEMEN={
 schweiz:{n:'Schweiz',i:'🇨🇭'},welt:{n:'Welt und Reisen',i:'🌍'},geschichte:{n:'Geschichte und Politik',i:'🏛️'},wissen:{n:'Wissenschaft und Technik',i:'🔬'},
 natur:{n:'Tiere und Natur',i:'🐾'},koerper:{n:'Körper und Psyche',i:'🧠'},film:{n:'Film und Serien',i:'🎬'},musik:{n:'Musik',i:'🎵'},
 sport:{n:'Sport',i:'⚽'},essen:{n:'Essen und Trinken',i:'🍕'},kunst:{n:'Kunst, Bücher und Sprache',i:'📚'},alltag:{n:'Alltag und Popkultur',i:'📱'}};
/* Eine Zeile pro Frage, je nach Topf:
 quiz   Stufe|Frage|richtig|falsch|falsch|falsch
 blitz  Stufe|Frage|Antwort
 echt   j oder n|Behauptung|Auflösung
 bluff  Frage|Wahrheit|Lüge;Lüge;Lüge;Lüge|Fakt
 bust   Frage|Zahl|Einheit|Bust-Faktor|Fakt
 top    j|Titel|Antwort=Nebenform;Antwort;Antwort|Fakt (j = Rangliste von oben, n = Sammlung, muss vollständig sein)
 werbinich  Art|Lösung|Fakt|fünf Hinweise, vom schwersten zum leichtesten, je mit | getrennt */
const ZEILE={quiz:([h,q,...o])=>({h:+h,q,o,c:0}),blitz:([h,q,a])=>({h:+h,q,a}),echt:([t,s,fact])=>({s,t:t==='j',fact,src:'Allgemeinwissen'}),bluff:([q,a,l,fact])=>({q,a,l:l.split(';').map(x=>x.trim()),fact}),bust:([q,a,unit,bust,fact])=>({q,a:+a,unit,bust:+bust,fact,src:'Allgemeinwissen'}),top:([r,t,l,fact])=>({t,r:r==='j',l:l.split(';').map(x=>x.split('=').map(y=>y.trim())),fact}),werbinich:([kind,a,fact,...h])=>({kind,a,fact,h})};
const fragen=(topf,thema,text)=>DATEN[topf].push(...text.trim().split('\n').filter(z=>z.trim()).map(z=>({...ZEILE[topf](z.split('|').map(x=>x.trim())),th:thema,cat:THEMEN[thema].n})));
for(const t of Object.values(THEMEN))t.t='Quiz-, Blitz-, Schätz- und Flunkerfragen aus diesem Thema';
// Zwei Einstellungen mehr: Schwierigkeit und Themen. Diese Datei lesen der Fernseher und das Handy des Game Masters
Object.assign(OPT0,{fstufe:'mix',themaus:[]});
OPTS.unshift({g:'Fragen',i:'❓',l:[{k:'fstufe',n:'Schwierigkeit',v:[['leicht','Leicht'],['mix','Gemischt'],['schwer','Schwer']]},{k:'themaus',n:'Diese Themen sind dabei',liste:'THEMEN'}]});
