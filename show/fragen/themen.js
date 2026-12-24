// Themen der Fragen. Jede Datei in diesem Ordner füllt ein Thema: Stufe|Frage|richtig|falsch|falsch|falsch
const THEMEN={
 schweiz:{n:'Schweiz',i:'🇨🇭'},welt:{n:'Welt und Reisen',i:'🌍'},geschichte:{n:'Geschichte und Politik',i:'🏛️'},wissen:{n:'Wissenschaft und Technik',i:'🔬'},
 natur:{n:'Tiere und Natur',i:'🐾'},koerper:{n:'Körper und Psyche',i:'🧠'},film:{n:'Film und Serien',i:'🎬'},musik:{n:'Musik',i:'🎵'},
 sport:{n:'Sport',i:'⚽'},essen:{n:'Essen und Trinken',i:'🍕'},kunst:{n:'Kunst, Bücher und Sprache',i:'📚'},alltag:{n:'Alltag und Popkultur',i:'📱'}};
const quizPaket=(thema,text)=>DATEN.quiz.push(...text.trim().split('\n').filter(z=>z.trim()&&z[0]!=='#').map(z=>{const[h,q,...o]=z.split('|').map(x=>x.trim());return{h:+h,cat:THEMEN[thema].n,th:thema,q,o,c:0}}));
for(const t of Object.values(THEMEN))t.t='Quiz-, Blitz-, Schätz- und Flunkerfragen aus diesem Thema';
// Zwei Einstellungen mehr: Schwierigkeit und Themen. Diese Datei lesen der Fernseher und das Handy des Game Masters
Object.assign(OPT0,{fstufe:'mix',themaus:[]});
OPTS.unshift({g:'Fragen',i:'❓',l:[{k:'fstufe',n:'Schwierigkeit',v:[['leicht','Leicht'],['mix','Gemischt'],['schwer','Schwer']]},{k:'themaus',n:'Diese Themen sind dabei',liste:'THEMEN'}]});
