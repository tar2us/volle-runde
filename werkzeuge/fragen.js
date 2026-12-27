// Fragenkatalog, ohne ihn zu lesen. Gedacht für KI und Menschen: Die Ausgabe nennt nur Treffer
//   node werkzeuge/fragen.js stand                 Anzahl pro Topf und Thema, so sieht man Lücken
//   node werkzeuge/fragen.js neu DATEI [--test]    prüft neue Fragen, nimmt saubere auf, meldet nur den Rest
//   node werkzeuge/fragen.js nimm DATEI 2,5       übernimmt diese Nummern aus der letzten Meldung trotzdem
//   node werkzeuge/fragen.js suche WORT [WORT]     höchstens 12 Fragen, in denen alle Wörter vorkommen
//   node werkzeuge/fragen.js belegt TOPF THEMA     nur die Antworten, als kurze Sperrliste vor dem Schreiben
//   node werkzeuge/fragen.js eichen                misst die Erkennung an werkzeuge/doppelte.txt
// DATEI: Überschrift «@topf thema», darunter eine Frage pro Zeile im Format aus show/fragen/themen.js.
// Ein ! am Zeilenanfang heisst: geprüft, trotzdem aufnehmen.
const vm=require('vm'),fs=require('fs'),path=require('path'),show=path.join(__dirname,'..','show'),ordner=path.join(show,'fragen');
const TOEPFE=['quiz','blitz','echt','bluff','bust','finale'];
function lade(){const c={document:{querySelectorAll:()=>[]},Image:class{}},l=f=>fs.readFileSync(path.join(show,f),'utf8'),p=fs.readdirSync(ordner).filter(f=>!['themen.js','auswahl.js'].includes(f)).map(f=>'fragen/'+f);
 vm.runInNewContext(['daten.js','daten2.js','daten3.js','daten4.js','plaetze.js','symbole.js','vorgaben.js','fragen/themen.js',...p].map(l).join('\n;\n')+';this.D=DATEN;this.T=THEMEN;this.Z=ZEILE',c);return c}
const F=x=>x.q||x.s||(Array.isArray(x.h)?'Wer bin ich':x.t),A=x=>x.o?x.o[x.c]:x.s||x.l&&x.t?'':String(x.a);
const titel=s=>(s.match(/«[^»]+»/g)||[]).map(flach),jahre=s=>s.match(/\b1[0-9]{3}\b|\b20[0-9]{2}\b/g)||[];
/* Ähnlichkeit: Seltene Wörter zählen viel, häufige fast nichts. Verglichen werden Frage und Antwort zusammen, so fallen auch umgedrehte Fragen auf */
const LEER=new Set('welche welcher welches welchem welchen wessen wie was wer wen wem wo woher worin womit woraus wofür wonach heisst hiess nennt nannte man der die das den dem des ein eine einen einem einer eines ist sind war waren wird wurde werden hat haben hatte kann in im am an auf aus bei mit von vom zu zum zur für und oder als es er sie nach über unter durch um bis nicht nur auch so sich ihr ihre sein seine seinen viele viel gibt kommt macht ungefähr etwa rund dieser diese dieses beim vor mehr'.split(' '));
const flach=s=>String(s).toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const LEERF=new Set([...LEER].map(flach)),stamm=w=>/^\d+$/.test(w)?w:w.replace(/(ungen|innen|ische[nrs]?|lich|isch|ern|en|er|es|em|e|n|s)$/,m=>w.length-m.length>=4?'':m).slice(0,7);
const worte=s=>new Set(flach(s).split(' ').filter(w=>w&&!LEERF.has(w)&&(w.length>2||/\d/.test(w))).map(stamm));
function verzeichnis(liste){const df=new Map(),antw=new Map(),wo=new Map(),E=[];const v={E,dazu(topf,x){const q=worte(F(x)),a=worte(A(x)),e={topf,x,q,a,alle:new Set([...q,...a]),i:E.length};E.push(e);antw.set(flach(A(x)),(antw.get(flach(A(x)))||0)+1);for(const w of e.alle){df.set(w,(df.get(w)||0)+1);(wo.get(w)||wo.set(w,[]).get(w)).push(e.i)}return e},
 g:w=>Math.log(1+(E.length+1)/((df.get(w)||0)+.5)),
 // Bester Treffer im Verzeichnis. Nur Einträge mit gemeinsamem, nicht allzu häufigem Wort werden verglichen
 naechste(topf,x,nur){const n={q:worte(F(x)),a:worte(A(x))};n.alle=new Set([...n.q,...n.a]);const s=l=>{let z=0;for(const w of l)z+=v.g(w);return z},kand=new Set();for(const w of n.alle){const l=wo.get(w)||[];if(l.length<E.length*.06+8)for(const i of l)kand.add(i)}
  let best=null;for(const i of nur?[nur.i]:kand){const e=E[i],g=[...n.alle].filter(w=>e.alle.has(w));if(!g.length&&!nur)continue;const S=s(g),beide=2*S/(s(n.alle)+s(e.alle));
   const selten=z=>(antw.get(flach(A(z)))||0)<3,zahl=/^\d+$/.test(flach(A(x))),gleich=A(x)&&A(e.x)&&(flach(A(x))===flach(A(e.x))||!zahl&&n.a.size&&[...n.a].every(w=>e.a.has(w))),gq=[...n.q].filter(w=>e.q.has(w)),dq=s(gq)/Math.max(.01,Math.min(s(n.q),s(e.q)))*.6+.8*s(gq)/Math.max(.01,s(n.q)+s(e.q));
   // Umgedreht: Die Antwort der einen steckt in der Frage der anderen, und umgekehrt
   const um=n.a.size&&e.a.size&&[...n.a].every(w=>e.q.has(w))&&[...e.a].every(w=>n.q.has(w));
   // Gleiche Antwort, aber andere Frage ist erlaubt. Gleiche Schablone mit anderer Antwort («Hauptstadt von …») auch
   const p=um?.9:gleich?(zahl?dq:.3+dq*.7+(selten(e.x)?.12:0))*(gq.length?1:.6):A(x)&&A(e.x)?beide*(dq>.93?1:.62):beide*1.2;
   // Andere Werktitel oder andere Jahre heissen fast immer: andere Frage
   const t1=titel(F(x)),t2=titel(F(e.x)),j1=jahre(F(x)),j2=jahre(F(e.x)),anders=t1.length&&t2.length&&!t1.some(q=>t2.includes(q))||j1.length&&j2.length&&!j1.some(q=>j2.includes(q)),P=um||!anders?p:p*.55;
   if(!best||P>best.p)best={p:P,e}}return best}};
 for(const[t,x]of liste)v.dazu(t,x);return v}
const GRENZE=.56,katalog=c=>verzeichnis(TOEPFE.flatMap(t=>c.D[t].map(x=>[t,x])));
const PARTY=['verbot','aktion','wer','bombe','mal','post'],MEHR=['reihe','raus','emoji','wand',...PARTY];
// Töpfe mit eigener Regel: Was gilt dort als dasselbe? Liefert den Zwilling oder null
function eigen(topf,x,l,klein){const w=z=>flach(z),gem=(a,b)=>a.filter(z=>b.includes(z)).length;
 if(['verbot','mal','aktion'].includes(topf)){const y=l.find(y=>w(y.w)===w(x.w)&&(topf!=='aktion'||y.art===x.art));return y&&y.w}
 if(topf==='emoji'){const y=l.find(y=>w(y.a)===w(x.a)||y.e===x.e);return y&&y.a}
 if(topf==='raus'){const a=x.items.map(w),y=l.find(y=>gem(a,y.items.map(w))>2);return y&&y.items.join(', ')}
 if(topf==='reihe'){const a=x.items.map(z=>w(z.t)),y=l.find(y=>gem(a,y.items.map(z=>w(z.t)))>2);return y&&y.q}
 if(topf==='wand'){const t=l.find(y=>w(y.cat)===w(x.cat));if(t)return t.cat;for(const q of x.qs){const b=klein.naechste('wand',q);if(b&&b.p>=.62)return`${q.q} <> ${b.e.x.q}`}return null}
 const b=klein.naechste(topf,{s:x.q||x.t});return b&&b.p>=.72?b.e.x.s:null}
const lies=(topf,x)=>topf==='wand'?`${x.cat}: ${x.qs.map(q=>q.a).join(', ')}`:topf==='raus'?x.items.join(', '):topf==='emoji'?`${x.e} ${x.a}`:x.w||x.q||x.t;
function formMehr(topf,x,roh){const f=[],leer=v=>v===undefined||v==='';if(/ß|["`\\]|\$\{/.test(roh))f.push('Schreibweise (ß, Anführungszeichen)');
 if(topf==='reihe'&&(leer(x.bis)||x.items.length!==5||x.items.some(z=>!z.t||!z.v)||new Set(x.items.map(z=>flach(z.v))).size<5))f.push('Frage, am …, am …, fünf Text=Wert mit verschiedenen Werten');
 if(topf==='raus'&&(x.items.length!==4||x.items.some(leer)||leer(x.why)))f.push('drei passende, ein Eindringling, Begründung');if(topf==='emoji'){if(leer(x.tip)||leer(x.a))f.push('Art, Emojis, Lösung, Tipp');if(/[a-zäöü]/i.test(x.e))f.push('nur Emojis');if(flach(x.tip||'').includes(flach(x.a||'?')))f.push('Tipp verrät die Lösung')}
 if(topf==='wand'&&(roh.split('|').length!==12||x.qs.some(q=>leer(q.q)||leer(q.a))))f.push('Titel, Untertitel, fünf Paare');if(topf==='wand')for(const q of x.qs)if(q.a&&q.a.length>4&&flach(q.q).includes(flach(q.a)))f.push('Antwort steht in der Frage: '+q.q);
 if(topf==='verbot'&&(x.no.length!==5||x.no.some(z=>!z||flach(z)===flach(x.w))||new Set(x.no.map(flach)).size<5))f.push('fünf verschiedene verbotene Wörter');if(topf==='aktion'&&(!['Pantomime','Zeichnen','Geräusch'].includes(x.art)||leer(x.w)))f.push('Pantomime, Zeichnen oder Geräusch');
 if((topf==='mal'||topf==='aktion'&&x.art==='Zeichnen')&&!/^(\p{Lu}-)?\p{L}+$/u.test(x.w||''))f.push('zum Zeichnen nur ein einziges Wort');
 if(['wer','bombe','mal','post'].includes(topf)&&(leer(lies(topf,x))||roh.includes('|')||roh.length>110))f.push('ein kurzer Text ohne Striche');return f}
function form(topf,x,roh){const f=[],o=x.o;if(!F(x))f.push('Frage fehlt');if(/ß|["`\\]|\$\{/.test(roh))f.push('Schreibweise (ß, Anführungszeichen)');if(F(x)?.length>140)f.push('zu lang');
 if(topf==='quiz'){if(o.length!==4||o.some(z=>!z)||new Set(o.map(flach)).size<4&&new Set(o).size<4)f.push('braucht vier verschiedene Antworten');else if(o[0].length>16&&o[0].length>1.9*Math.max(...o.slice(1).map(z=>z.length)))f.push('Lösung fällt durch Länge auf');if(o.slice(1).some(z=>z.length>48))f.push('Antwort zu lang')}
 if(['quiz','blitz'].includes(topf)&&![1,2,3].includes(x.h))f.push('Stufe 1 bis 3');if(topf==='blitz'&&!x.a)f.push('Antwort fehlt');if(topf==='echt'&&(!/^[jn]\|/.test(roh)||!x.fact))f.push('j|n, Behauptung, Auflösung');
 if(topf==='bluff'&&(x.l.length<4||x.l.some(z=>!z)||x.l.map(flach).includes(flach(x.a))||!x.fact))f.push('vier Lügen und ein Fakt');if(topf==='top'&&(!/^[jn]\|/.test(roh)||x.l.length<4||x.l.length>12||x.l.some(z=>z.some(y=>!y))||!x.fact||new Set(x.l.map(z=>flach(z[0]))).size<x.l.length))f.push('j|n, Titel, 4 bis 12 Antworten, Fakt');if(topf==='werbinich'&&(x.h.length!==5||x.h.some(z=>!z||flach(z).includes(flach(x.a)))||!x.fact))f.push('Art, Lösung, Fakt, fünf Hinweise ohne die Lösung');if(topf==='bust'&&!(x.a>0&&x.bust>1&&x.unit&&x.fact))f.push('Zahl, Einheit, Faktor, Fakt');
 if(o&&o[0]&&o[0].length>4&&!/ oder /.test(F(x))&&flach(F(x)).includes(flach(o[0])))f.push('Antwort steht in der Frage');return f}
const kurz=(t,x)=>`${t}: ${F(x)}${A(x)?' > '+A(x):''}`;
function neu(datei,test){const c=lade(),v=katalog(c);let topf='',th='',ok=0;const klein={},da={},rest=[],frisch=[],vt=verzeichnis(c.D.top.map(x=>['top',x]));for(const z0 of fs.readFileSync(datei,'utf8').split(/\r?\n/)){let z=z0.trim();if(!z)continue;if(z[0]==='@'){[topf,th]=z.slice(1).trim().split(/\s+/);if(!c.Z[topf]||(PARTY.includes(topf)?th!=='party':!c.T[th]))throw Error('Unbekannt: '+z);continue}
  const trotz=z[0]==='!';if(trotz)z=z.slice(1).trim();let x;try{x=c.Z[topf](z.split('|').map(q=>q.trim()))}catch(e){rest.push([topf,th,z,'FORM Felder fehlen']);continue}let grund='';
  if(MEHR.includes(topf)){const K=klein[topf]||(klein[topf]={l:[...c.D[topf]],v:verzeichnis(topf==='wand'?c.D.wand.flatMap(y=>y.qs.map(q=>['wand',q])):['wer','bombe','post'].includes(topf)?c.D[topf].map(y=>[topf,{s:y.q||y.t}]):[])}),f=formMehr(topf,x,z),d=f.length||trotz?null:eigen(topf,x,K.l,K.v);
   if(f.length||d){rest.push([topf,th,z,f.length?'FORM '+f.join(', '):'DOPPELT = '+d,lies(topf,x)]);continue}K.l.push(x);if(topf==='wand')x.qs.forEach(q=>K.v.dazu('wand',q));else if(['wer','bombe','post'].includes(topf))K.v.dazu(topf,{s:x.q||x.t});const o=da[th]=da[th]||{};(o[topf]=o[topf]||[]).push(z);ok++;continue}
  const f=form(topf,x,z);if(f.length)grund='FORM '+f.join(', ');else if(!trotz&&topf==='werbinich'){const n=worte(x.a),d=[...c.D.werbinich,...frisch].find(y=>{const m=worte(y.a);return[...n].every(w=>m.has(w))||[...m].every(w=>n.has(w))});if(d)grund='DOPPELT = werbinich: '+d.a}else if(!trotz){const b=(topf==='top'?vt:v).naechste(topf,x);if(b&&b.p>=GRENZE)grund=`${b.p>=.8?'DOPPELT':'ÄHNLICH'} ${b.p.toFixed(2)} = ${kurz(b.e.topf,b.e.x)}`}
  if(grund){rest.push([topf,th,z,grund]);continue}if(topf==='werbinich')frisch.push(x);else(topf==='top'?vt:v).dazu(topf,x);{const o=da[th]=da[th]||{};(o[topf]=o[topf]||[]).push(z);ok++}}
 if(!test)for(const[t,k]of Object.entries(da)){const p=path.join(ordner,t+'.js');let s=fs.existsSync(p)?fs.readFileSync(p,'utf8'):'';for(const[tp,l]of Object.entries(k)){const a=`fragen('${tp}','${t}',\``,i=s.indexOf(a);if(i<0)s+=`${a}\n${l.join('\n')}\n\`);\n`;else{const e=s.indexOf('`);',i);s=s.slice(0,e)+l.join('\n')+'\n'+s.slice(e)}}fs.writeFileSync(p,s)}
 console.log(`${ok} ${test?'sauber':'aufgenommen'}, ${rest.length} zurück`);rest.forEach(([t,,z,g,k],i)=>{if(k||g==='FORM Felder fehlen')return console.log(`${i+1}. ${t}: ${k||z.slice(0,90)}\n    ${g}`);const x=c.Z[t](z.split('|').map(q=>q.trim()));console.log(`${i+1}. ${F(x)}${A(x)?' > '+A(x):''}\n    ${g}`)});
 if(!test){const p=datei+'.rest';if(rest.length)fs.writeFileSync(p,rest.map(r=>`@${r[0]} ${r[1]}\n${r[2]}`).join('\n')+'\n');else if(fs.existsSync(p))fs.unlinkSync(p)}}
// Aus den Zurückgewiesenen die Nummern übernehmen, die doch verschieden sind
function nimm(datei,nr){const l=fs.readFileSync(datei+'.rest','utf8').trim().split('\n'),p=datei+'.nimm',w=nr.split(',').map(Number);fs.writeFileSync(p,w.map(n=>{const k=l[n*2-2],z=l[n*2-1];if(!z)throw Error('Nummer '+n+' gibt es nicht');return k+'\n!'+z}).join('\n'));neu(p);fs.unlinkSync(p)}
function stand(){const c=lade();console.log('Thema'.padEnd(12)+'quiz (1/2/3)'.padEnd(20)+'blitz echt bluff bust top wer');for(const t of Object.keys(c.T)){const n=k=>c.D[k].filter(x=>x.th===t),q=n('quiz');console.log(t.padEnd(12)+`${q.length} (${[1,2,3].map(h=>q.filter(x=>x.h===h).length).join('/')})`.padEnd(20)+['blitz','echt','bluff','bust','top','werbinich'].map(k=>String(n(k).length).padEnd(k==='top'?3:5)).join(' '))}console.log('Themen mit eigenem Topf: '+['finale','reihe','raus','emoji','wand'].map(k=>k+' '+Object.keys(c.T).map(t=>c.D[k].filter(x=>x.th===t).length).join('/')).join(', '));console.log('Weitere: '+['finale',...MEHR].map(k=>k+' '+c.D[k].length).join(', '));console.log('Total'.padEnd(12)+['quiz','blitz','echt','bluff','bust','top','werbinich'].map(k=>k+' '+c.D[k].length).join(', '))}
function eichen(){let ok=0,n=0;const v=katalog(lade()),x=t=>{const[q,w]=t.split(' > ');return w?{q,a:w}:{s:q}};for(const z of fs.readFileSync(path.join(__dirname,'doppelte.txt'),'utf8').split(/\r?\n/)){if(!/^[=x] /.test(z))continue;const[s,a,b]=z.split(' || ');n++;const e=v.dazu('probe',x(b)),p=v.naechste('probe',x(a),e).p;if(p>=GRENZE===(s==='='))ok++;else console.log(`falsch ${p.toFixed(2)} ${z}`)}console.log(`${ok} von ${n} richtig erkannt`);return ok/n}
const[,,b,...a]=process.argv;
if(b==='nimm')nimm(a[0],a[1]);else if(b==='neu')neu(a[0],a.includes('--test'));else if(b==='stand')stand();else if(b==='eichen')process.exitCode=eichen()<.9?1:0
else if(b==='suche'){const w=a.map(flach),l=[];const c=lade();for(const t of TOEPFE)for(const x of c.D[t])if(w.every(q=>flach(F(x)+' '+A(x)).includes(q)))l.push(kurz(t,x));console.log(`${l.length} Treffer`);l.slice(0,12).forEach(x=>console.log('- '+x))}
else if(b==='belegt'){const c=lade();console.log([...new Set(c.D[a[0]].filter(x=>x.th===a[1]).map(A))].sort().join('; '))}
else console.log(fs.readFileSync(__filename,'utf8').split('\n').filter(z=>z.startsWith('//')).map(z=>z.slice(3)).join('\n'));
