// Wendet Themen und Schwierigkeit auf die Töpfe an. Gilt nur in der normalen Edition
const TCAT={Tiere:'natur',Natur:'natur',Essen:'essen','Essen und Trinken':'essen',Film:'film','Film und Serien':'film',Musik:'musik',Schweiz:'schweiz',Sport:'sport',Wissen:'wissen',Technik:'wissen',Geografie:'welt',Geschichte:'geschichte',Kunst:'kunst',Wort:'kunst','Märchen':'kunst',Alltag:'alltag',Games:'games'};
const FTOPF=['quiz','blitz','bluff','echt','bust','top','werbinich','finale','reihe','raus','emoji','wand'];for(const k of FTOPF)for(const x of DATEN[k])if(!x.th&&TCAT[x.cat])x.th=TCAT[x.cat];
// Die Fragen aus der Gamingwelt sind auch in der gemischten Show dabei, als Thema «Games»
{const was=x=>String(x.items&&!x.q?x.items.map(y=>y.t||y).sort():x.e||x.qs&&x.cat||x.kind&&x.a||x.s||x.q||x.t).toLowerCase();for(const k of FTOPF){const da=new Set(DATEN[k].map(was));for(const x of DATENG[k==='quiz'?'boss':k]||[])if(!da.has(was(x)))DATEN[k].push({...x,th:'games'})}}
// Welche Stufe kommt wirklich, wenn ein Spiel Stufe 1, 2 oder 3 verlangt?
const HSTUFE={leicht:[0,1,1,2],mix:[0,1,2,3],schwer:[0,2,3,3]};
const zieh0=zieh;zieh=function(k,n,filter){if(im()!=='normal'||!FTOPF.includes(k))return zieh0(k,n,filter);const s=opt('fstufe'),aus=opt('themaus'),m=HSTUFE[s]||HSTUFE.mix;let f=filter;
 if(s!=='mix'){if(k==='quiz'&&filter){const will=new Set([1,2,3].filter(h=>filter({h})).map(h=>m[h]));f=x=>will.has(x.h)}else if(k==='quiz'||k==='blitz')f=x=>(!filter||filter(x))&&(!x.h||m.includes(x.h))}
 // Fragen ohne Thema laufen nur mit, solange nichts abgewählt ist. Wird es zu eng, füllen andere Themen auf
 if(aus.length){const g=x=>(!f||f(x))&&x.th&&!aus.includes(x.th);if(DATEN[k].filter(g).length>=n*2)return zieh0(k,n,g)}
 return zieh0(k,n,f)};
for(const x of DATEN.quiz)if(x.th)x.cat=THEMEN[x.th].n;
