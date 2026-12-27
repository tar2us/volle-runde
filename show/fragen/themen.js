// Themen der Fragen. Jede weitere Datei in diesem Ordner füllt ein Thema
const THEMEN={
 schweiz:{n:'Schweiz',i:sy('berg')},welt:{n:'Welt und Reisen',i:sy('globus')},geschichte:{n:'Geschichte und Politik',i:sy('tempel')},wissen:{n:'Wissenschaft und Technik',i:sy('kolben')},
 natur:{n:'Tiere und Natur',i:sy('pfote')},koerper:{n:'Körper und Psyche',i:sy('hirn')},film:{n:'Film und Serien',i:sy('klappe')},musik:{n:'Musik',i:sy('note')},
 sport:{n:'Sport',i:sy('ball')},essen:{n:'Essen und Trinken',i:sy('pizza')},kunst:{n:'Kunst, Bücher und Sprache',i:sy('buecher')},alltag:{n:'Alltag und Popkultur',i:sy('handy')},games:{n:'Games',i:sy('gamepad')}};
/* Eine Zeile pro Frage, je nach Topf:
 quiz   Stufe|Frage|richtig|falsch|falsch|falsch
 blitz  Stufe|Frage|Antwort
 echt   j oder n|Behauptung|Auflösung
 bluff  Frage|Wahrheit|Lüge;Lüge;Lüge;Lüge|Fakt
 bust   Frage|Zahl|Einheit|Bust-Faktor|Fakt
 top    j|Titel|Antwort=Nebenform;Antwort;Antwort|Fakt (j = Rangliste von oben, n = Sammlung, muss vollständig sein)
 werbinich  Art|Lösung|Fakt|fünf Hinweise, vom schwersten zum leichtesten, je mit | getrennt
 finale Frage|Antwort|Fakt
 reihe  Frage|am …|am …|Text=Wert;Text=Wert;… (fünf, schon richtig sortiert)
 raus   gehört;gehört;gehört|Eindringling|Begründung
 emoji  Art|Emojis|Lösung|Tipp
 wand   Titel|Untertitel|Frage|Antwort|… (fünf Paare, vom leichtesten zum schwersten)
 Ohne Thema, mit «party» statt des Themas:
 verbot Wort|fünf;verbotene;Wörter;…;…
 aktion Pantomime, Zeichnen oder Geräusch|Begriff
 wer, bombe, mal, post: nur ein Text pro Zeile. Gezeichnet (mal, aktion Zeichnen) wird immer nur ein einziges Wort */
const ZEILE={quiz:([h,q,...o])=>({h:+h,q,o,c:0}),blitz:([h,q,a])=>({h:+h,q,a}),echt:([t,s,fact])=>({s,t:t==='j',fact,src:'Allgemeinwissen'}),bluff:([q,a,l,fact])=>({q,a,l:l.split(';').map(x=>x.trim()),fact}),bust:([q,a,unit,bust,fact])=>({q,a:+a,unit,bust:+bust,fact,src:'Allgemeinwissen'}),top:([r,t,l,fact])=>({t,r:r==='j',l:l.split(';').map(x=>x.split('=').map(y=>y.trim())),fact}),werbinich:([kind,a,fact,...h])=>({kind,a,fact,h}),
 finale:([q,a,fact])=>({q,a,fact}),reihe:([q,von,bis,l])=>({q,von,bis,items:l.split(';').map(x=>{const i=x.lastIndexOf('=');return{t:x.slice(0,i).trim(),v:x.slice(i+1).trim()}}),src:'Allgemeinwissen'}),raus:([l,a,why])=>({items:[...l.split(';').map(x=>x.trim()),a],odd:3,why}),emoji:([kind,e,a,tip])=>({kind,e,a,tip}),
 wand:([cat,hint,...l])=>({cat,hint,qs:[0,1,2,3,4].map(i=>({p:(i+1)*100,q:l[i*2],a:l[i*2+1]}))}),verbot:([w,l])=>({w,no:l.split(';').map(x=>x.trim())}),aktion:([art,w])=>({w,art}),wer:([q])=>({q}),bombe:([t])=>({t}),mal:([w])=>({w}),post:([t])=>({t})};
const fragen=(topf,thema,text)=>DATEN[topf].push(...text.trim().split('\n').filter(z=>z.trim()).map(z=>({cat:THEMEN[thema]?THEMEN[thema].n:'',...ZEILE[topf](z.split('|').map(x=>x.trim())),th:thema})));
for(const t of Object.values(THEMEN))t.t='Quiz-, Blitz-, Schätz- und Flunkerfragen aus diesem Thema';
// Zwei Einstellungen mehr: Schwierigkeit und Themen. Diese Datei lesen der Fernseher und das Handy des Game Masters
Object.assign(OPT0,{fstufe:'mix',themaus:[]});
OPTS.unshift({g:'Fragen',i:sy('frage'),l:[{k:'fstufe',n:'Schwierigkeit',v:[['leicht','Leicht'],['mix','Gemischt'],['schwer','Schwer']]},{k:'themaus',n:'Diese Themen sind dabei',liste:'THEMEN'}]});
const fragenStand=w=>`${{leicht:'leicht',mix:'gemischt schwer',schwer:'schwer'}[w('fstufe')]}, ${w('themaus').length?`${Object.keys(THEMEN).length-w('themaus').length} von ${Object.keys(THEMEN).length} Themen`:'alle Themen'}`;
