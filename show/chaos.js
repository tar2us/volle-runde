// Items, die ein Team jederzeit einsetzen kann, und Zufallsereignisse vor einem Spiel
let regel={};// Sonderregeln, die nur im laufenden Spiel gelten
const MULT=[2,3,5],EISZ={},HITZ={},tn=i=>esc(G.teams[i].n),fxT=i=>G.teams[i].fx||(G.teams[i].fx={});
const erlaubt=(L,aus)=>Object.keys(L).filter(k=>!opt(aus).includes(k));
// Diese Items wirken nur auf Handys
const HANDYI=new Set(['kopf','tinte','schrumpf','salat','spion','spick']);
// hat = Items, die das Team schon besitzt. Doppelte gibt es erst, wenn nichts anderes übrig ist
const zufallItem=(n=1,hat=[])=>{
 const l=erlaubt(ITEMS,'iaus').filter(k=>(!imFinale||ITEMS[k].fin)&&(H?.leute().length||!HANDYI.has(k))&&(k!=='handschlag'||G.teams.length>2)),z=[];
 for(let q=0;q<n&&l.length;q++){let w=l.filter(k=>!hat.includes(k)&&!z.includes(k));if(!w.length)w=l;
  let s=Math.random()*w.reduce((a,k)=>a+(ITEMS[k].sel||1),0);z.push(w.find(k=>(s-=ITEMS[k].sel||1)<=0)||w[0])}
 return z};
const TASCHE=7;// So viele passen hinein, das älteste fällt heraus
const gibItem=(i,n=1)=>{if(!opt('items'))return[];const t=G.teams[i],l=zufallItem(n,t.it||[]);t.it=[...(t.it||[]),...l].slice(-TASCHE);save();badges();H?.neu();return l};
// Zu Beginn bekommen alle gleich viele Hilfen und Angriffe, nichts doppelt
const startItems=n=>{const l=mix(zufallItem(Object.keys(ITEMS).length).filter((k,i,a)=>a.indexOf(k)===i)),a=['ich','du'].map(x=>l.filter(k=>ITEMS[k].art===x)),z=[];for(let i=0;i<n&&(a[0].length||a[1].length);i++)z.push((a[i%2].length?a[i%2]:a[1-i%2]).pop());return z};
// Startausrüstung einer neuen Show
const ausruesten=()=>{for(const o of[EISZ,HITZ,SERIE,TREFF])for(const k in o)delete o[k];G.teams.forEach(t=>{t.jk=Object.fromEntries(MULT.map(m=>[m,opt('j'+m)]));t.it=opt('items')?startItems(opt('istart')):[];t.fx={}})};
// Spielstände aus älteren Versionen haben noch keine Taschen
const nachruesten=()=>{for(const k of['modi','modi18','fertig','fertig18'])if(G[k])G[k]=G[k].map(id=>id==='kuh'?'pferde':id);G.teams.forEach(t=>{if(!t.jk)t.jk={2:t.j==='weg'?0:1,3:0,5:0};delete t.j;t.it=(t.it||[]).filter(k=>ITEMS[k]);t.fx=t.fx||{}})};
const eisig=i=>{const r=(EISZ[G.teams[i]?.f]||0)-performance.now();return r>0&&r<20000};
/* Kleine Zeichen in der Teamleiste: Schild, Turbo, Taschendieb, Fluch und wie viele Items noch da sind */
function badges(){if(!imFinale)ANGR.clear();G.teams.forEach((t,i)=>{const e=tm(i);if(!e)return;triffZeig(i,e);const f=t.fx||{},h=(f.schild?sy('schild'):'')+(f.spiegel?sy('spiegel'):'')+(f.turbo?sy('rakete'):'')+(f.wette?sy('kleeblatt'):'')+(f.handschlag?sy('handschlag'):'')+(f.zeit?sy('uhr'):'')+(f.blut!=null?sy('dieb'):'')+(f.fluch?sy('fluch'):'')+(opt('items')&&t.it?.length?`<i>${sy('sack')}${t.it.length}</i>`:'');let b=$('.fxb',e);if(!b){b=document.createElement('span');b.className='fxb';e.append(b)}if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h}});
 const l=G.teams.map((t,i)=>t.fx?.fluch?`<span ${st(i)}><b>${sy('fluch')} ${tn(i)}:</b> ${esc(t.fx.fluch)}</span>`:'').join('');let z=$('#fluch');if(!l){z?.remove();return}if(!z){z=document.createElement('div');z.id='fluch';$('#leiste').before(z)}if(z.innerHTML!==l)z.innerHTML=l}
const FLUECHE=['Ihr dürft nur noch flüstern.','Jede Antwort muss gesungen werden.','Vor jeder Antwort dreimal in die Hände klatschen.','Sprecht nur noch im Berner Dialekt. Berner nehmen Walliserdeutsch.','Jeder Satz endet mit «mein Schatz».','Antwortet nur im Stehen.','Haltet euch beim Reden die Nase zu.','Redet wie ein Roboter.','Vor jeder Antwort laut wiehern.','Niemand von euch darf die Zähne zeigen.','Redet von euch nur noch in der dritten Person.','Jede Antwort wird zweimal gesagt, wie ein Papagei.','Eine Hand bleibt immer auf dem Kopf.','Antwortet mit französischem Akzent.','Ihr dürft nicht lachen. Wer lacht, macht eine Kniebeuge.','Sprecht so tief wie ein Bär.','Nach jeder Antwort eine Verbeugung.','Sagt nie das Wort «ja».','Kommentiert alles wie im Fussballstadion.','Antwortet, ohne die Lippen zu bewegen.','Begrüsst vor jeder Antwort das Publikum.','Siezt euch, auch im eigenen Team.'];
/* Items */
/* Schonzeit: HITZ sagt, bis wann niemand das Team angreifen kann. Angriffe am Handy warten auf die nächste Aufgabe, die Ruhe beginnt erst,
   wenn sie vorbei sind. Das meldet das Handy (angriffAus). TREFF zeigt am Fernseher, was das Team gerade plagt, ANGR zählt die Angriffe im Finale */
const SERIE={},TREFF={},ANGR=new Map();
function schonen(f,ms=0){const j=performance.now(),F=imFinale?ITEMREGEL.finale:ITEMREGEL,r=(SERIE[f]?.n>1?F.ruhe2:F.ruhe)*1000;HITZ[f]=j+ms+r;setTimeout(()=>H?.neu(),ms+r+50)}
function getroffen(z,id,ms){const f=G.teams[z].f,j=performance.now(),s=SERIE[f];
 SERIE[f]={n:s&&j-s.t<ITEMREGEL.serie*1000&&s.n<2?s.n+1:1,t:j};
 const lang=HANDYI.has(id)?ITEMREGEL.warte*1000+ms:ms;TREFF[f]={k:id,bis:j+Math.max(lang,2600)};schonen(f,lang);setTimeout(badges,Math.max(lang,2600)+60)}
function angriffAus(i){const f=G.teams[i].f,t=TREFF[f];if(!t||!HANDYI.has(t.k))return;delete TREFF[f];schonen(f);badges();H?.neu()}
// Das Item klebt am Fernseher auf der Kachel des Teams, solange es wirkt
function triffZeig(i,e){const t=TREFF[G.teams[i].f],k=t&&t.bis>performance.now()?t.k:'';let b=$('.treff',e);if(!k)return b?.remove();if(!b){b=document.createElement('span');b.className='treff';e.append(b)}if(b.dataset.k!==k){b.dataset.k=k;b.innerHTML=ITEMS[k].i}}
const flink=()=>/^(hoelle|arena|zwischen|mi_|ar_)/.test(aktuell.id||'')||!!$('#stage .pads')||imSpiel&&!aktuell.id&&!probe&&!uebung;
const lage=()=>imFinale?'finale':aktuell.id==='tempo'||H?.spiel?.kurz?'tempo':flink()?'spiel':'normal';
const dauer=id=>{const d=ITEMREGEL.dauer[lage()];return(d[id]||d.sonst)*1000};
// Warum kann Team i das Team j nicht nehmen? Leer heisst: geht. r Runde, h Handy, s Schonzeit, x schon belegt, l leere Tasche
const PCITEM=new Set(['blut','fluch','eis','magnet','handschlag']);
function zielGrund(i,j,id){const g=G.teams[j].fx||{};if(id==='handschlag')return'';if(id==='spion')return H?.gleicheRunde?.(i,j)?'':'r';
 if(!PCITEM.has(id)&&!probe&&!hDa(j))return'h';if(id==='blut'&&g.blut!=null||id==='fluch'&&g.fluch)return'x';if(id==='magnet'&&!G.teams[j].it?.length)return'l';
 return performance.now()<=(HITZ[G.teams[j].f]||0)?'s':''}
const ziele=(i,id)=>G.teams.map((_,j)=>j).filter(j=>j!==i&&!zielGrund(i,j,id));
// Gewettet wird, solange noch niemand Punkte hat, und höchstens 45 Sekunden nach dem Vorspann. Sonst wüsste man schon, wie es ausgeht
let wettS,wettP=null,wettT=0;
function wetteOffen(){const j=performance.now();if(G.sicher!==wettS){wettS=G.sicher;wettP=wettS?JSON.parse(wettS).map(t=>t.p):null;wettT=j}if($('#stage .intro ul'))wettT=j;return j-wettT<45000&&(!wettP||G.teams.every((t,i)=>t.p===wettP[i]))}
// Warum geht ein Item gerade nicht? Leerer Text heisst: geht
function itemGrund(i,id){const t=G.teams[i],d=ITEMS[id],f=t.fx||{},T=G.teams.length;if(!d)return'Gibt es nicht';if(!imSpiel&&!imFinale)return'Geht im nächsten Spiel';if(offen())return'Gerade ist Pause';if(imFinale&&!d.fin)return'Geht nicht im Finale';
 if(['schild','spiegel','turbo','zeit','wette','handschlag'].includes(id)&&f[id])return'Ist schon aktiv';if(id==='turbo'&&aufgeloest())return'Zu spät, die Lösung ist schon da';
 if(id==='handschlag'&&T<3)return'Geht ab drei Teams';if(['wette','handschlag'].includes(id)&&!probe&&(!aktuell.id||aktuell.id==='zwischen'))return'Geht nicht im Zwischenspiel';if(id==='wette'&&!wetteOffen())return'Zu spät, das Spiel läuft schon';
 if(HANDYI.has(id)&&d.art!=='du'&&!H?.sieht(i)||id==='spion'&&!H?.sieht(i))return'Dafür braucht ihr ein Handy';if(id==='spick'&&!H?.spick?.(i))return'Geht bei Auswahl- und Schätzfragen';
 if(HANDYI.has(id)&&d.art==='du'&&id!=='spion'&&aktuell.id==='verbot')return'Hier gibt es am Handy nichts zu stören';if(imFinale&&d.art==='du'&&id!=='spion'&&(ANGR.get(t.f)||0)>=ITEMREGEL.finale.angriffe)return`Im Finale gibt es höchstens ${ITEMREGEL.finale.angriffe} Angriffe pro Team`;
 if(d.art==='du'&&!ziele(i,id).length){if(id==='spion')return'Geht, wenn alle gleichzeitig antworten';const g=G.teams.map((_,j)=>j===i?'':zielGrund(i,j,id));return g.includes('s')?'Alle haben gerade Schonzeit':g.includes('l')?'Alle Taschen sind leer':g.includes('x')?'Trifft schon alle':'Kein anderes Team hat ein Handy'}return''}
// Fürs Handy: was gerade wirkt, und warum welches Team nicht geht. Ergänzt den Zustand aus schub() in handy.js
function itemStand(m,i){if(!m.tasche||i<0)return;const t=G.teams[i],f=t.fx||{},h=f.handschlag&&G.teams.find(x=>x.f===f.handschlag.f);
 m.akt=[['schild','Schutzschild ist bereit'],['spiegel','Spiegel ist bereit'],['turbo','Turbo wartet auf eure nächsten Punkte'],['zeit','Extrazeit liegt bereit'],['wette','Eure Wette läuft bis zum Ende des Spiels'],['handschlag',h?`Handschlag mit ${h.n}`:'']].filter(x=>f[x[0]]&&x[1]);
 if(f.blut!=null)m.akt.push(['blut','Ein Taschendieb lauert auf euren nächsten Gewinn']);m.ruhe=performance.now()<(HITZ[t.f]||0)?1:0;
 for(const x of m.tasche)if(x.z)x.n=Object.fromEntries(G.teams.map((q,j)=>[q.f,j===i?'':zielGrund(i,j,x.k)]).filter(q=>q[1]))}
/* Anzeige am Fernseher: Wer trifft wen womit. Kommen mehrere Items auf einmal, erscheinen sie nacheinander und kürzer */
const BANN=[];let bannAn=false;
function banner(i,z,id,text){BANN.push({i,z,id,text,f:G.teams[i].f});if(BANN.length>4)BANN.shift();if(!bannAn)bannZeig()}
function bannZeig(){const b=BANN.shift();if(!b||G.teams[b.i]?.f!==b.f){bannAn=false;return}bannAn=true;const{i,z,id,text}=b,d=ITEMS[id],ms=BANN.length?1900:2600,zu=z!=null&&G.teams[z];
 const e=kurz('itb',`<span>${av(i,'yes')}</span><i>${d.i}</i>${zu?`<span>${av(z,d.freund?'yes':'sad')}</span>`:''}<p><b>${d.n}</b>${text}</p>`,ms,`--c:${FARBEN[G.teams[i].f][0]};animation-duration:${ms}ms`);toastAus();
 // Wer wenig Bewegung will, bekommt dieselbe Nachricht als ruhige Meldung
 if(!e){const x=document.createElement('p');x.innerHTML=text;toast(`${d.n}: ${x.textContent}`)}else if(zu)setTimeout(()=>zurKachel(d,z),900);
 setTimeout(bannZeig,ms+80)}
// Das Item fliegt aus der Anzeige auf die Kachel des Teams und lässt sie wackeln
function zurKachel(d,z){const a=$('#itb>i')?.getBoundingClientRect(),k=G.teams[z]&&tm(z)?.getBoundingClientRect();if(!a||!k?.width||RUHIG.matches)return;const e=document.createElement('i');e.className='itf';e.innerHTML=d.i;const x=a.left+a.width/2,y=a.top+a.height/2,X=k.left+k.width/2-x,Y=k.top-y;e.style.cssText=`left:${x}px;top:${y}px`;document.body.append(e);
 e.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:`translate(-50%,-50%) translate(${X*.45}px,${Y*.25}px) scale(1.5) rotate(160deg)`,offset:.4,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:`translate(-50%,-50%) translate(${X}px,${Y}px) scale(1) rotate(360deg)`}],{duration:620,fill:'forwards'}).onfinish=()=>{e.remove();if(G.teams[z])laune(z,d.freund?'yes':'sad')}}
const toastAus=()=>$('#toast')?.remove();
// Der Angriff trifft Team z. von = wer ihn geworfen hat, w = Name dafür, noch ohne esc()
function trifft(von,z,id,w){const t=G.teams[von],g=fxT(z),ms=dauer(id),nr=G.teams[z].f;
 if(id==='blut')g.blut=t.f;else if(id==='fluch')g.fluch=mix(FLUECHE)[0];
 else if(id==='magnet'){const a=G.teams[z].it||[],k=a.splice(Math.random()*a.length|0,1)[0];if(!k)return'';t.it=[...(t.it||[]),k].slice(-TASCHE);getroffen(z,id,0);H?.fx(z,{k:id,ms:0,von:w,weg:k});return k}
 else if(id==='eis'){EISZ[nr]=performance.now()+ms;setTimeout(()=>{badges();H?.neu()},ms+100)}
 getroffen(z,id,id==='eis'||HANDYI.has(id)?ms:0);H?.fx(z,{k:id,ms,von:w});return id}
// Team i setzt ein Item ein, z ist das Ziel, wer der Name der Person
function einsetzen(i,id,z=null,wer=''){const t=G.teams[i],d=ITEMS[id],k=t.it?.indexOf(id)??-1;if(k<0||itemGrund(i,id))return false;if(d.art==='du'&&!ziele(i,id).includes(z))return false;t.it.splice(k,1);const wr=wer||t.n,w=esc(wr),Z=z!=null?tn(z):'';stat(i,'item');
 const klang=()=>({schild:S.ding,spiegel:S.ding,turbo:S.rakete,zeit:S.tock,spick:S.wusch,spion:S.wusch,los:S.jetons,wette:S.jetons,handschlag:S.muenze,eis:S.glas||S.ding,magnet:S.wusch,blut:S.muenze,fluch:S.lacher}[id]||S.plopp).call(S,0),fertig=()=>{save();badges();H?.neu();return true};
 if(d.art==='du'&&id!=='spion'&&!d.freund){ANGR.set(t.f,(ANGR.get(t.f)||0)+1);const g=fxT(z),f=fxT(i);
  if(g.spiegel){delete g.spiegel;S.dong?.();const geht=!(HANDYI.has(id)&&!probe&&!hDa(i))&&!(id==='blut'&&f.blut!=null)&&!(id==='fluch'&&f.fluch)&&!(id==='magnet'&&!t.it.length);
   // Auch wer angreift, kann einen Spiegel oder ein Schild haben. Dann ist Schluss, sonst flöge der Angriff ewig hin und her
   const s=f.spiegel?'spiegel':f.schild?'schild':'';if(s)delete f[s];else if(geht)trifft(z,i,id,G.teams[z].n);schonen(G.teams[z].f);
   banner(z,i,'spiegel',s?`${d.n} fliegt zurück, aber auch ${tn(i)} ist geschützt!`:geht?`${Z} wirft den Angriff zurück. ${d.n} trifft ${tn(i)} selbst!`:`${Z} wirft den Angriff zurück, er geht daneben.`);if(!s&&geht)klang();return fertig()}
  if(g.schild){delete g.schild;S.dong?.();schonen(G.teams[z].f);banner(z,i,'schild',`${Z} hat ein Schutzschild. ${d.n} prallt ab!`);return fertig()}}
 const sagt={schild:`${w} geht in Deckung.`,spiegel:`${w} poliert den Spiegel. Wer jetzt angreift, trifft sich selbst.`,turbo:`${w} zündet den Turbo. Die nächsten Pluspunkte zählen doppelt.`,zeit:`${w} legt sich Extrazeit bereit.`,spick:`${w} schaut auf den Spickzettel.`,spion:`${w} schickt einen Spion los.`,los:`${w} rubbelt …`,wette:`${w} wettet auf dieses Spiel: 200 Punkte für die bessere Hälfte, sonst 50 weg.`,handschlag:`${w} und ${Z} spielen zusammen. Beide verdienen am anderen mit.`,eis:`${w} friert ${Z} ein!`,kopf:`${w} stellt ${Z} auf den Kopf!`,tinte:`${w} bespritzt ${Z} mit Tinte!`,schrumpf:`${w} schrumpft ${Z}!`,salat:`${w} macht ${Z} Buchstabensalat!`,magnet:`${w} zieht ${Z} ein Item aus der Tasche!`,blut:`${w} greift ${Z} in die Tasche.`,fluch:`${w} verflucht ${Z}!`}[id];
 if(['schild','spiegel','turbo','zeit','wette'].includes(id))fxT(i)[id]=1;else if(id==='spick')H.spick(i)();else if(id==='spion')H.spion(i,z);
 else if(id==='handschlag'){fxT(i).handschlag={f:G.teams[z].f,v:G.teams[z].p,w:t.p};H?.fx(z,{k:id,ms:0,von:wr})}
 else if(id==='los'){const r=Math.random(),p=r<.3?0:r<.75?100:r<.95?200:400;setTimeout(()=>{if(p){punkte(i,p,{ohneJ:1});S.kasse();if(p>200)konfetti(80)}else S.mies();toast(p?`${G.teams[i].n}: ${p} Punkte vom Glückslos!`:`${G.teams[i].n}: Niete!`)},1500/speed)}
 else trifft(i,z,id,wr);
 klang();banner(i,z,id,sagt);return fertig()}
/* Fluch: Halten sich die Verfluchten nicht daran, drücken die anderen am Handy «Erwischt!». Die Hälfte von ihnen muss es gesehen haben */
const ERW=new Map();
function erwischt(i,z){const t=G.teams[z];if(!t?.fx?.fluch||i===z)return;const j=performance.now(),e=ERW.get(t.f)||{v:new Map(),zu:0,n:0};ERW.set(t.f,e);if(j<e.zu||e.n>(G.teams.length<3?0:1))return;/* Zu zweit entscheidet das andere Team allein, darum nur einmal */
 e.v.set(i,j);const da=[...e.v.values()].filter(x=>j-x<15000).length,soll=Math.ceil((G.teams.length-1)/2);
 if(da<soll){toast(`${G.teams[i].n} hat ${t.n} erwischt. Wer noch? ${da} von ${soll}`);return}
 e.v.clear();e.zu=j+20000;e.n++;S.lacher();punkte(z,-50,{ohneJ:1});toast(`Erwischt! ${t.n} hat den Fluch vergessen und verliert 50 Punkte.`)}
/* Zufallsereignisse */
// Bei Gleichstand entscheidet das Los, wer als Erster oder Letzter gilt
const abstandP=()=>{const p=G.teams.map(t=>t.p),r=mix(p.map((_,i)=>i)).sort((a,b)=>p[b]-p[a]);return{r,erst:r[0],letzt:r[r.length-1],d:p[r[0]]-p[r[r.length-1]]}};
// Hilfe geht an die hintere Hälfte, nicht nur an den letzten Platz. Sonst lohnt es sich, kurz vor Schluss noch einen Platz zu verlieren
const hintere=a=>a.r.slice(-Math.max(1,Math.floor(G.teams.length/2)));
// Gewicht je Ereignis, 0 heisst: passt gerade nicht. a = ausgleichende Ereignisse, sie kommen bei grossem Abstand häufiger
const EVW={
 gold:()=>3,hoch:()=>opt('malus')?1.5:0,wind:a=>a.d>=200?2*a.h:0,robin:a=>a.d>=300?1.5*a.h:0,kopfgeld:a=>a.d>=150?1.5*a.h:0,bund:a=>G.teams.length>2?1.2*a.h:0,dunkel:()=>1.2,
 regen:()=>opt('items')?1.8:0,paeckli:a=>a.d>=300?1.5*a.h:0,steuer:a=>a.d>=400&&G.teams[a.erst].p>=500?1.2*a.h:0,jackpot:()=>1.6,schnapp:()=>1.6,mut:()=>1.6,tausch:()=>opt('items')&&G.teams.filter(t=>t.it?.length).length>1?1:0,nachschub:a=>a.d>=200&&opt('j2')?a.h:0};
let evWunsch=null;// Vom Game Master bestellt: true oder eine Kennung
function evWaehlen(){const a=abstandP();a.h=opt('hilfe')?1+opt('hilfe')*Math.min(1.5,a.d/900):.6;let l=erlaubt(EREIG,'evaus').map(k=>[k,EVW[k](a)]).filter(x=>x[1]>0);const f=l.filter(x=>x[0]!==G.evAlt);if(f.length)l=f;let s=Math.random()*l.reduce((q,x)=>q+x[1],0);for(const[k,w]of l){s-=w;if(s<=0)return k}return l[0]?.[0]}
const kleinWeiter=(l='Weiter',s=9)=>weiter(l,probe?4:uebung?9:opt('auto')?Math.min(opt('auto'),s):0);
// Normaler Look: Hinter dem Symbol wächst der Regenbogen aus dem Fernseher, der Titel fällt Buchstabe für Buchstabe herein (held.css)
const EVBOGEN='<u></u>'.repeat(4),evFall=t=>{let n=0;return t.split(' ').map(w=>`<span>${[...w].map(c=>`<b style="--n:${n++}">${c}</b>`).join('')}</span>`).join(' ')};
async function evKarte(k,text,g='nacht'){const d=EREIG[k];Ton.musik(null);S.sirene?.();blitz2('#ffc93c');const nett=lookJetzt()==='studio';buehne(`<div class="evk"><p class="cat">Zufallsereignis</p><div class="evi">${nett?EVBOGEN:''}${d.i}</div><h1>${nett?evFall(d.n):d.n}</h1><p class="pts">${text||d.t}</p></div>`,g);await sleep(1300)}
// Läuft vor einem Spiel. Verändert regel und faktor oder gleich den Punktestand
async function zufall(){const p=opt('ev'),erst=!(G.fertig.length+G.fertig18.length);let k=evWunsch;evWunsch=null;if(!k){if(!p||erst||Math.random()>=p*(G.evPause?.45:1)){G.evPause=0;return}}if(k===true||!k)k=evWaehlen();if(!k||!EREIG[k])return;G.evAlt=k;G.evPause=1;const a=abstandP(),E=tn(a.erst),L=tn(a.letzt),T=G.teams.length;
 if(k==='gold'){alle(i=>faktor[i]=(faktor[i]||0)+1);await evKarte(k);S.golden();jetonRegen(70)}
 else if(k==='hoch'){alle(i=>faktor[i]=(faktor[i]||0)+1);regel.minus=2;await evKarte(k)}
 else if(k==='wind'){const x=opt('hilfe')>1?2:1,l=hintere(a).filter(i=>i!==a.letzt);faktor[a.letzt]=(faktor[a.letzt]||0)+x;l.forEach(i=>faktor[i]=(faktor[i]||0)+x/2);await evKarte(k,`${L} liegt hinten und bekommt in diesem Spiel ${x>1?'dreifache':'doppelte'} Pluspunkte${l.length?`, ${l.map(tn).join(' und ')} ${x>1?'doppelte':'anderthalbfache'}`:''}.`,'petrol')}
 else if(k==='robin'){const l=hintere(a);regel.robin=[a.erst,l];await evKarte(k,`Von allem, was ${E} in diesem Spiel holt, geht ein Drittel an ${l.map(tn).join(' und ')}.`,'petrol')}
 else if(k==='kopfgeld'){regel.kopf=a.erst;await evKarte(k,`Auf ${E} ist ein Kopfgeld ausgesetzt. Wer in diesem Spiel mehr Punkte holt, teilt sich 300 Punkte.`,'beere')}
 else if(k==='bund'){regel.bund=Array.from({length:Math.ceil(T/2)},(_,q)=>[...new Set([a.r[q],a.r[T-1-q]])]);await evKarte(k,regel.bund.map(l=>l.map(tn).join(' und ')+(l[1]===undefined?' allein, zählt doppelt':'')).join(' gegen ')+'. Das Bündnis, das zusammen am meisten holt, bekommt 150 Punkte pro Team.','pink')}
 else if(k==='dunkel'){regel.dunkel=1;document.body.classList.add('dunkel');H?.neu();await evKarte(k);S.falle()}
 else if(k==='regen'){const l=G.teams.map((_,i)=>gibItem(i,a.d>0&&hintere(a).includes(i)?2:1));await evKarte(k,l.map((x,i)=>`${tn(i)} ${x.map(y=>ITEMS[y].i).join(' ')}`).join(' · '),'pink');S.jetons()}
 else if(k==='paeckli'){const l=hintere(a).map(i=>[i,Math.max(50,Math.min(500,Math.round((G.teams[a.erst].p-G.teams[i].p)*.22/50)*50))]);await evKarte(k,`${l.map(x=>tn(x[0])).join(' und ')} ${l.length>1?'machen':'macht'} auf …`,'orange');S.wirbel(1.1);await sleep(1300);l.forEach(([i,x])=>punkte(i,x,{ohneJ:1,still:1}));S.kasse();add(`<p class="pts pop">${l.map(([i,x])=>`${num(x)} für ${tn(i)}`).join(', ')}</p>`);konfetti(60)}
 else if(k==='steuer'){const x=Math.min(500,Math.round(G.teams[a.erst].p*.1/10)*10),je=Math.round(x/(T-1)/10)*10;await evKarte(k,`${E} schuldet dem Steueramt ${num(x)} Punkte. Alle anderen bekommen ${num(je)}.`,'petrol');if(punkte(a.erst,-x,{ohneJ:1,schild:1})){alle(i=>i!==a.erst&&punkte(i,je,{still:1,ohneJ:1}));S.kasse()}}
 else if(k==='tausch'){const l=G.teams.map(t=>t.it||[]);G.teams.forEach((t,i)=>t.it=l[(i+T-1)%T]);save();badges();await evKarte(k,G.teams.map((_,i)=>`${tn(i)} → ${tn((i+1)%T)}`).join(' · '),'pink')}
 else if(k==='nachschub'){const l=hintere(a);l.forEach(i=>G.teams[i].jk[2]=(G.teams[i].jk[2]||0)+1);save();await evKarte(k,`Einen ×2-Joker mehr: ${l.map(tn).join(', ')}.`,'orange')}
 else if(k==='jackpot'){await evKarte(k,'Wer zuerst richtig antwortet, holt 300 Punkte. Falsch kostet nichts, aber ihr seid raus.','beere');await kleinWeiter('Frage zeigen');const f=zieh('blitz',1)[0];Ton.musik('tempo');buehne(`<div class="card"><p class="cat">Jackpot: 300 Punkte</p><p class="q">${esc(f.q)}</p></div>`,'beere');/* Joker gelten erst im Spiel danach */const fk0=faktor;faktor={};try{await raten({sek:20,musik:'tempo',wert:()=>300,ans:f.a,fact:f.fact||'',malus:0})}finally{faktor=fk0}return}
 else if(k==='schnapp'){await schnappAlarm();return}
 else if(k==='mut'){await mutprobe();return}
 hud();await kleinWeiter()}
async function schnappAlarm(){await evKarte('schnapp',`Finger auf den Buzzer! Wer drückt, sobald ${held().n} auftaucht, bekommt 150 Punkte. Zu früh kostet 50.`,'petrol');await kleinWeiter('Bereit');buehne('<h2 class="pts">Pssst …</h2>'+versteck.bild(),'petrol');const raus=new Set();let da=false;
 const s=await P((res,off)=>{let zu2;const erst=schnellster(off,i=>{S.buzz(G.teams[i].f);res(i)});off(nach((1800+Math.random()*6500)/speed,()=>{da=performance.now();const e=$('#schnappi');e.innerHTML=heldBild();e.className='da';e.style.left=8+Math.random()*64+'%';S.plopp();versteck.auf(e);zu2=nach(5000/speed+Verzug.ms(),()=>res(null))}));off(()=>zu2?.());off(druck((i,alt,d)=>{if(raus.has(i))return;if(da&&d.wann>=da)erst(i,d);else{raus.add(i);S.mies();laune(i,'sad');punkte(i,-50,{ohneJ:1,schild:1});if(raus.size===G.teams.length)res(null)}}))});
 versteck.ende(s,da);if(s===null)add(`<p class="pts pop">${da?`${held().n} ist wieder weg.`:`Alle zu früh! ${held().n} hat euch gehört.`}</p>`);else{punkte(s,150,{ohneJ:1});S.jubel(1.2);konfetti(50);add(`<p class="pts pop">${tn(s)} schnappt sich ${held().n}!</p>`)}await kleinWeiter()}
const MUT=['Mach zehn Kniebeugen und zähle dabei rückwärts.','Sing den Refrain deines Lieblingslieds.','Imitiere eine Person im Raum, bis jemand sie erkennt.','Halte eine flammende Rede über Kartoffeln, 30 Sekunden lang.','Tanze 20 Sekunden ohne Musik.','Balanciere ein Kissen auf dem Kopf einmal durch den Raum.','Sag das Alphabet rückwärts, mindestens bis M.','Mach das beste Tiergeräusch, das du kannst. Das Publikum entscheidet.','Lass dir vom Nebenteam eine Frisur machen.','Erzähl einen Witz. Es muss jemand lachen.','Verkaufe dem Publikum einen Gegenstand aus diesem Raum.','Steh 30 Sekunden auf einem Bein, mit geschlossenen Augen.','Moonwalk, einmal quer durchs Zimmer.','Sprich zehn Sekunden lang ohne Vokale.','Mach drei Personen im Raum ein ehrliches Kompliment.','Führe pantomimisch vor, wie du heute aufgestanden bist.','Sag fünfmal schnell: «Fischers Fritz fischt frische Fische.»','Zeig dein letztes Foto auf dem Handy. Passen ist erlaubt.','Iss oder trink etwas, ohne die Hände zu benutzen.','Sei 20 Sekunden lang eine Nachrichtensprecherin oder ein Nachrichtensprecher.','Mach eine Liegestütze und klatsche dabei. Oder zwei ohne Klatschen.','Rappe spontan zwei Zeilen über dein Team.','Bleib 20 Sekunden völlig ernst, während alle dich zum Lachen bringen.','Beschreibe deine Socken wie einen teuren Wein.','Mach den besten Alphornklang ohne Alphorn.','Schreib mit dem Fuss deinen Namen in die Luft.'];
let mutU=[];async function mutprobe(){const l=H?.leute?.()||[],p=l.length?mix(l)[0]:null,i=p?p.i:Math.random()*G.teams.length|0;if(mutU.length>MUT.length-3)mutU=[];const m=mix(MUT.filter(x=>!mutU.includes(x)))[0];mutU.push(m);await evKarte('mut','Das Los fällt auf …','orange');S.wirbel(1.2);await sleep(1500);dran(i);S.auf();buehne(`<div class="intro"><div class="pic">${p?.fig?figSvg(p.fig,FARBEN[G.teams[i].f][0],'ok'):av(i)}</div><div><h2>${p?.name?esc(p.name):tn(i)}</h2><p class="q" style="margin:.6em 0">${esc(m)}</p><p class="fact" style="margin:0">Geschafft bringt ${tn(i)} 150 Punkte. Kneifen ist erlaubt und kostet nichts.</p></div></div>`,'orange');Ton.musik('lounge');const w=await wahl([{v:1,l:'Geschafft, +150',c:'ok',k:'ArrowRight'},{v:0,l:'Gekniffen',c:'no',k:'ArrowLeft'}]);Ton.musik(null);if(w){punkte(i,150,{ohneJ:1});S.jubel(2);konfetti(90);await sleep(1400)}else{S.lacher();await sleep(700)}dran(-1)}
// Wette und Handschlag gelten bis zum Ende des Spiels. Hat niemand Punkte geholt, gibt es die Items zurück
function itemsAbrechnen(vor,t){const d=G.teams.map((x,i)=>x.p-vor[i]),leer=d.every(x=>!x),n=Math.ceil(G.teams.length/2),l=[],zahl=[];
 G.teams.forEach((x,i)=>{const f=x.fx||{};for(const k of['wette','handschlag'])if(f[k]&&leer){x.it=[...(x.it||[]),k].slice(-TASCHE);delete f[k]}
  if(f.wette){delete f.wette;const ok=d.filter(y=>y>d[i]).length<n;zahl.push([i,ok?200:-50]);l.push(`${sy('kleeblatt')} ${tn(i)} ${ok?'gewinnt die Wette: 200 Punkte':'verliert die Wette: 50 Punkte weg'}`)}
  if(f.handschlag){const h=f.handschlag,j=G.teams.findIndex(y=>y.f===h.f);delete f.handschlag;if(j<0)return;const an=(a,b)=>Math.max(0,Math.min(200,Math.round((a-b)/30)*10)),A=an(G.teams[j].p,h.v),B=an(x.p,h.w);zahl.push([i,A],[j,B]);l.push(`${sy('handschlag')} Handschlag: ${num(A)} für ${tn(i)}, ${num(B)} für ${tn(j)}`)}});
 // Erst alles rechnen, dann verteilen, sonst zählte ein Gewinn beim nächsten Handschlag mit
 zahl.forEach(([i,p])=>punkte(i,p,{still:1,ohneJ:1}));t.push(...l)}
// Nach dem Spiel: Kopfgeld und Bündnis abrechnen, Nachschub verteilen. Liefert Sätze für den Zwischenstand
function abrechnen(vor){const t=[];const d=i=>G.teams[i].p-vor[i];itemsAbrechnen(vor,t);if(regel.kopf!==undefined){const l=G.teams.map((_,i)=>i).filter(i=>i!==regel.kopf&&d(i)>d(regel.kopf));const je=Math.round(300/Math.max(1,l.length)/10)*10;l.forEach(i=>punkte(i,je,{still:1,ohneJ:1}));t.push(l.length?`${sy('ziel')} Kopfgeld: je ${je} Punkte für ${l.map(tn).join(', ')}`:`${sy('ziel')} Niemand hat mehr geholt als ${tn(regel.kopf)}. Das Kopfgeld bleibt liegen.`)}
 if(regel.bund){const s=regel.bund.map(l=>l.reduce((q,i)=>q+d(i),0)*(l.length<2?2:1)),mx=Math.max(...s),l=regel.bund.filter((_,q)=>s[q]===mx).flat();if(mx>0){l.forEach(i=>punkte(i,150,{still:1,ohneJ:1}));t.push(`${sy('bund')} Stärkstes Bündnis: ${l.map(tn).join(' und ')}, je 150 Punkte extra`)}}
 if(regel.robin&&regel.beute)t.push(`${sy('bogen')} Robin Hood brachte ${regel.robin[1].map(tn).join(' und ')} ${regel.robin[1].length>1?'zusammen ':''}${num(regel.beute)} Punkte`);
 document.body.classList.remove('dunkel');regel={};ERW.clear();G.teams.forEach(t=>{if(t.fx)delete t.fx.fluch});
 if(opt('items')&&opt('inach')!=='aus'){const a=abstandP();if(opt('inach')==='alle'){alle(i=>gibItem(i));t.push(sy('sack')+' Alle bekommen ein neues Item')}else if(a.d>0){const z=mix(hintere(a))[0],x=gibItem(z);if(x.length)t.push(`${sy('sack')} Nachschub für ${tn(z)}: ${ITEMS[x[0]].i} ${ITEMS[x[0]].n}`)}}
 save();badges();return t}
