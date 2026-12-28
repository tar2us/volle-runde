// Einführung für neue Gruppen: Das Maskottchen des Looks führt durch acht Stationen. Kurz erklären, dann machen es alle selbst.
// Geübt wird mit den echten Abläufen (Eingaberunde, Buzzern, Joker, Items, Treppe). Nur die Punkte zählen nicht, und gespeichert wird nichts.
// Was in den Einstellungen aus ist, kommt auch hier nicht vor. Alles läuft notfalls von allein weiter, denn beim ersten Mal steht niemand am PC
let uebEnde=false;// «Einführung beenden» statt nur die Station überspringen
const STATIONEN=[
 {id:'da',i:sy('handy'),n:'Dabei sein',f:stDa,m:'Handy verbinden, Team antippen. Ohne Handy gilt die Taste im Kreis.'},
 {id:'antwort',i:sy('haken'),n:'Antworten',f:stAntwort,m:'Antwort antippen. Haben alle geantwortet, läuft 3, 2, 1.'},
 {id:'buzz',i:sy('glocke'),n:'Buzzern',f:stBuzz,m:'Drücken, laut antworten, dann am Handy selbst prüfen. Falsch? Nur ihr seid raus.'},
 {id:'spiele',i:sy('palette'),n:'Spielarten',f:stSpiele,get m(){return`Vor jedem Spiel stehen die Regeln${opt('proberunde')==='aus'?'':', und ihr könnt zuerst eine Proberunde spielen'}. «Spiel beenden» geht immer.`}},
 {id:'joker',i:sy('karte'),n:'Joker',f:stJoker,an:()=>MULT.some(m=>opt('j'+m)),get m(){return blind()?'Blind setzen, bevor das Rad dreht.':'Heimlich setzen, sobald feststeht, welches Spiel kommt.'}},
 {id:'items',i:sy('sack'),n:'Items',f:stItems,an:()=>!!opt('items'),m:'Rucksack oben am Handy: Item auf ein Team ziehen, jederzeit während eines Spiels.'},
 {id:'ueber',i:sy('wuerfel'),n:'Überraschungen',f:stUeber,an:()=>opt('ev')>0,m:'Können vor jedem Spiel auftauchen. Lest kurz, was sich ändert.'},
 {id:'finale',i:sy('krone'),n:'Finale',f:stFinale,an:()=>opt('finale')==='krone',m:'Stufen riskieren, schnell sein, Bananen überspringen. Oben wählt ihr die Kategorie der Kronenfrage.'}];
const blind=()=>opt('jwann')==='rad'&&opt('folge')!=='reihe';
const stationen=()=>STATIONEN.filter(s=>!s.an||s.an());

/* Bühne mit dem Maskottchen: oben die Stationen, daneben die Sprechblase */
let uebStand={jetzt:'',da:new Set()};
const leiste=()=>`<ol class="eiw">${stationen().map(s=>`<li class="${s.id===uebStand.jetzt?'jetzt':uebStand.da.has(s.id)?s.id===uebStand.lob?'da eben':'da':''}"><i>${s.i}</i><span>${s.n}</span></li>`).join('')}</ol>`;
// tut = was der Baron im normalen Look dazu macht (REGUNG in held.js). Nach einer geschafften Station freut er sich
function spricht(text,html='',g='petrol',tut=''){
 buehne(`${leiste()}<div class="hei ${html?'':'allein'}"><div class="heik">${heldBild()}</div><div class="blase"><p>${text}</p></div></div>${html}`,g);
 S.auf();rede(text);heldTut(tut||(uebStand.lob?'froh':'hopp'));heldTut('rede',text);uebStand.lob=''}
const rede=text=>Stimme.an&&Stimme.sag(text.replace(/<[^>]+>/g,''),true);
// Nur die Sprechblase ändern, der Rest der Szene bleibt
function blase(text,tut='hopp'){
 const b=$('.blase');if(!b||b.dataset.t===text)return;
 b.dataset.t=text;b.innerHTML=`<p class="pop">${text}</p>`;rede(text);
 const k=$('.heik');if(k){k.classList.remove('redet');void k.offsetWidth;k.classList.add('redet')}
 heldTut(tut);heldTut('rede',text);if($('.heik .baron')&&!RUHIG.matches)b.animate([{transform:'scale(.95,.88) rotate(-1.5deg)'},{offset:.45,transform:'scale(1.015,1.04) rotate(.5deg)'},{transform:'none'}],{duration:300,easing:'ease-out'})}
// Das Maskottchen sagt etwas und wartet, bis jedes Team am Handy «Verstanden» tippt, jemand am PC klickt oder die Zeit um ist
function verstanden(kurz,{l='Weiter',s=28}={}){return P((res,off)=>{
 const k='ei'+nr(),da=new Set();
 if(H){
  H.spiel={feld:i=>({art:'knopf',sp:1,k,t:da.has(i)?'Alles klar!':kurz,s:da.has(i)?'Gleich geht es weiter.':'',b:da.has(i)?'':'Verstanden'}),
   an(i,m){if(m.t!=='knopf'||da.has(i))return;da.add(i);S.klick();if(G.teams.every((_,j)=>!hDa(j)||da.has(j)))res()}};
  H.neu();off(()=>{H.spiel=null;H.neu()})}
 const c=$('#ctl');c.innerHTML=`<button class="b p">${l}<kbd>Leertaste</kbd></button>`;c.firstChild.onclick=()=>{S.klick();res()};vonAllein(s);off(()=>c.innerHTML='');
 off(onKey((e,inp)=>{if(!inp&&e.key===' '&&!e.repeat){e.preventDefault();res()}}))})}
const sag=(text,kurz,html,g,tut)=>{spricht(text,html,g,tut);return verstanden(kurz)};

// Eine leichte Frage an alle, mit dem echten Ablauf. neben: im Finale steht sie rechts neben der Treppe. Liefert die Teams, die richtig lagen
// zeit: Liste, in die pro Team kommt, wie lange es gebraucht hat (null: keine Antwort)
async function uebFrage(f,sek=20,neben=false,zeit=null){
 const ort=neben?'#kp2':'#stage';
 add(`<div class="card klein"><p class="q">${esc(f.q)}</p></div>`,ort);
 add(neben?`<div class="kopt">${f.o.map((o,j)=>`<div data-j="${j}"><b>${j+1}</b><span>${esc(o)}</span><em></em></div>`).join('')}</div>`:antw(f.o),ort);S.auf();
 const w=G.teams.map(()=>-1),u=zeit&&stoppuhr();if(H)H.richtig=f.c;Ton.musik('tempo');
 if(mitH()){
  add(bereit(),ort);const k='ef'+nr();
  await handyRunde({sek,richtig:f.c,feld:i=>({art:'abcd',k,q:f.q,l:f.o,v:w[i]}),an(i,m,fertig,_,id){if(fertig||m.t!=='abcd'||!f.o[m.v])return false;w[i]=m.v;if(u)zeit[i]=Math.max(0,u.s-laufzeit(id,m));return true}})}
 else{const lauf=alleWaehlen(f.o.map((_,j)=>String(j+1)),undefined,{sek}),los=u&&zeitTasten(zeit,u);try{(await lauf).forEach((j,i)=>w[i]=j??-1)}finally{los?.()}}
 if(u){u.weg();w.forEach((j,i)=>{if(j<0)zeit[i]=null})}
 if(H)H.richtig=null;Ton.musik(null);$('.bereit')?.remove();
 const D=$$(neben?'.kopt>div':'.ant.neu>div');w.forEach((j,i)=>D[j]&&$('em',D[j]).insertAdjacentHTML('beforeend',`<span class="pop" ${st(i)}>${av(i)}</span>`));
 S.wirbel(.8);await sleep(1000);D.forEach((d,j)=>d.classList.add(j===f.c?'ri':'fa'));
 const gut=G.teams.map((_,i)=>i).filter(i=>w[i]===f.c);gut.length?S.gut():S.mies();heldTut(!gut.length?'weh':gut.length===G.teams.length?'froh':'nicken');
 alle(i=>gut.includes(i)?punkte(i,100,{still:1}):w[i]>=0&&laune(i,'sad'));
 return gut}

/* 1 Dabei sein */
async function stDa(){
 const hd=G.teams.some((_,i)=>hDa(i));
 await sag(`${held().g} Ich bin <b>${held().n}</b>. Wir probieren jetzt alles einmal aus. Keine Angst, <b>nichts davon zählt</b>.`,held().n+' zeigt euch, wie das Spiel geht. Nichts davon zählt.','','orange','gruss');
 spricht(hd?'Erste Aufgabe: Drückt <b>alle</b> auf euren Knopf, damit ich sehe, wer da ist.':'Erste Aufgabe: Drückt jede Teamtaste einmal. Sie steht unten bei eurem Team im Kreis.',
  '','orange');zellen('est','te',i=>`<p class="les" id="ed${i}">${hDa(i)?'Drückt am Handy':`Taste <kbd>${esc(G.teams[i].k)}</kbd>`}</p>`);
 const da=new Map();
 const dazu=(i,id,name)=>{if(da.has(id))return;da.set(id,i);S.buzz(G.teams[i].f);laune(i,'yes');const e=$('#ed'+i),te=$(`.te[data-i="${i}"]`);if(!te.classList.contains('win')){te.classList.add('win');e.textContent=''}e.append(`${e.textContent?', ':''}${name}`)};
 await P((res,off)=>{
  const voll=()=>G.teams.every((_,i)=>hDa(i)?H.leute().filter(p=>p.i===i).every(p=>da.has(p.id)):da.has('t'+i));
  const pruef=()=>voll()&&setTimeout(res,1100/speed);
  const u=uhr(40,()=>res());off(()=>u.weg());
  off(druck(i=>{if(!hDa(i)){dazu(i,'t'+i,'da!');pruef()}}));
  if(H){H.spiel={feld:(i,id)=>({art:'knopf',sp:1,k:'eda',t:da.has(id)?'Schön, bist du da!':'Bist du da?',s:da.has(id)?'Wir warten noch auf die anderen.':'Drückt alle einmal.',b:da.has(id)?'':'Ich bin da!'}),
   an(i,m,id){if(m.t!=='knopf')return;const p=H.leute().find(x=>x.id===id);dazu(i,id,p?.name||'da!');pruef()}};H.neu();off(()=>{H.spiel=null;H.neu()})}
  const c=$('#ctl');c.innerHTML='<button class="b">Weiter ohne die anderen</button>';c.firstChild.onclick=()=>res();off(()=>c.innerHTML='')});
 S.jubel(1);
 const n=H?H.leute().length:0,ohne=G.teams.filter((_,i)=>!hDa(i)).length;
 blase(n?`${n===1?'Ein Handy':n+' Handys'} in ${G.teams.length} Teams, wunderbar! Unter <b>«Menü»</b> bastelt ihr euch eine Figur oder wechselt das Team.${ohne?' Teams ohne Handy spielen hier am PC.':''}`:'Wunderbar! Mit Handys könnt ihr noch mehr, zum Beispiel zeichnen und angreifen. Oben auf <b>«Handys»</b> steht der QR-Code.','froh');
 await verstanden('Unter «Menü» bastelt ihr eure Figur oder wechselt das Team.')}

/* 2 Gemeinsam antworten */
async function stAntwort(){
 const mehr=G.teams.some((_,i)=>H?.zahl(i)>1);
 await sag(`Bei vielen Fragen antworten <b>alle gleichzeitig</b>. ${mitH()?'Tippt am Handy, je schneller, desto mehr Punkte.':'Beratet euch leise und wählt am PC. Die Antwort verschwindet sofort wieder.'}${mehr?' Mehrere Handys im Team? Ihr seht die Tipps der anderen. <b>Seid ihr euch einig, wird eingeloggt.</b>':''}`,
  mehr?'Tippt alle, was ihr denkt. Seid ihr euch einig, wird eingeloggt.':'Alle antworten gleichzeitig. Schnell sein lohnt sich.');
 spricht('Los, eine ganz schwere Frage:');
 const gut=await uebFrage({q:'Was trägt eine Königin auf dem Kopf?',o:['Einen Kochtopf','Eine Krone','Ein Huhn','Kein Kommentar'],c:1},25);
 S.muenze();await sleep(700);
 blase(`${gut.length===G.teams.length?'Alle richtig! Ich bin gerührt.':gut.length?`Richtig: <b>${namen(gut)}</b>.`:'Niemand? Autsch. Das üben wir nochmals.'} Habt ihr das <b>3, 2, 1</b> gesehen? Sobald alle geantwortet haben, geht es von allein weiter.`,gut.length?'zwinkern':'');
 await verstanden('Haben alle geantwortet, zählt es 3, 2, 1. Niemand muss etwas drücken.')}

/* 3 Buzzern: Das schnellste Team antwortet absichtlich falsch. Nur so sieht man, was dann passiert */
async function stBuzz(){
 await sag(`Beim Buzzern zählt das <b>schnellste Team</b>. Wer drückt, hat fünf Sekunden und sagt die Antwort <b>laut</b>.${mitH()?' Danach zeigt nur euer Handy die Lösung.':''}`,'Buzzern, laut antworten, dann am Handy prüfen.','','beere');
 spricht('Kleine Übung: Wer zuerst buzzert, antwortet <b>absichtlich falsch</b>. Bereit?','','beere');
 add(`<div class="card"><p class="cat">Buzzern!</p><p class="q">Welche Farbe hat eine reife Banane?</p></div>`);
 const raus=new Set();let alt='',erst=null,da=false;
 // Das Maskottchen kommentiert, was gerade passiert
 const iv=setInterval(()=>{
  const l=H?.laut,s=l?l.s+'-'+l.t:raus.size?'r'+raus.size:'';if(s===alt||!$('.blase'))return;alt=s;
  if(l?.s===1){erst=erst??l.t;blase(raus.size?`Jetzt ${tn(l.t)}: Diesmal bitte <b>richtig</b>!`:`Am schnellsten: ${tn(l.t)}! Sagt jetzt laut etwas <b>Falsches</b>.`)}
  else if(l?.s===2)blase(`Die Lösung steht nur auf dem Handy von ${tn(l.t)}. <b>Verratet nichts</b>, und seid ehrlich: Richtig oder falsch?`,'zwinkern');
  else if(raus.size)blase(`Raus: ${namen([...raus])}${opt('malus')?', und die halben Punkte sind weg':''}. <b>Alle anderen dürfen weiterraten.</b>`,'nicken')},120);
 let s=null;
 const auf=()=>{if(da)return;da=true;$('#clock')?.remove();add('<div class="card reveal klein"><p class="ans">Gelb</p></div>')};
 try{s=await rateSchritt({sek:40,aufl:'Weiter',musik:'tempo',raus,wert:()=>100,ans:'Gelb',auf})}finally{clearInterval(iv)}
 auf();Ton.musik(null);
 const f=[...raus];
 blase(s?.t!==undefined?f.length?`Perfekt gespielt! Zuerst falsch, und trotzdem gab es noch Punkte für ${tn(s.t)}. Anderen eine Frage zu verbrennen, <b>bringt also nichts</b>.`:`Hoppla, das war ja <b>richtig</b>! Streber. Merkt euch: Falsch heisst, nur ihr seid raus, die anderen raten weiter.`
  :s?.offen?`So geht es ohne Handy: Die Lösung steht am Fernseher, darum ist die Frage nach einem Fehler vorbei. Die anderen bekommen einen kleinen Trost.`:'Niemand wollte richtig antworten? Macht nichts, das Prinzip ist klar.',s?.t===undefined?'nicken':f.length?'froh':'staunen');
 await verstanden(opt('malus')?'Falsch gebuzzert: Ihr verliert die Hälfte und seid für diese Frage raus.':'Falsch gebuzzert: Ihr seid für diese Frage raus.')}

/* 4 Spielarten: Übersicht, dann einmal zeichnen und ein Minispiel */
async function stSpiele(){
 const V=['krakel','buehne','verbot','post','karten','spruch','euch','nie'],M=['hoelle','arena','pferde','bombe','loot'],P0=G[mk()]||[],zeig=l=>P0.filter(l).slice(0,3).map(id=>sp(id).k||sp(id).n).join(', ');
 const S4=[[sy('hirn'),'Alle gleichzeitig','Wissen, schätzen, sortieren, lügen',zeig(x=>!V.includes(x)&&!M.includes(x)&&!BUZZG.has(x)&&!/^(mi|ar)_/.test(x))],[sy('glocke'),'Buzzern','Wer es zuerst weiss, drückt',zeig(x=>BUZZG.has(x))],[sy('masken'),'Mitmachen','Zeichnen, vorspielen, erzählen',zeig(x=>V.includes(x))],[sy('joystick'),'Minispiele','Ein Knopf, viel Gefühl',zeig(x=>M.includes(x)||/^(mi|ar)_/.test(x))]];
 await sag(`Ein Abend besteht aus vielen kurzen Spielen. Die <b>Regeln</b> stehen jedes Mal kurz davor, am Fernseher und am Handy.${opt('proberunde')==='aus'?'':' Wollt ihr zuerst üben, tippt auf <b>«Proberunde»</b>, dort zählt nichts.'} Es gibt vier Sorten:`,opt('proberunde')==='aus'?'Vor jedem Spiel stehen kurz die Regeln.':'Vor jedem Spiel stehen kurz die Regeln. Dort könnt ihr euch auch eine Proberunde wünschen.',
  `<div class="sorten">${S4.map(([i,n,t,h],d)=>`<div style="--d:${d}"><i>${i}</i><b>${n}</b><span>${t}</span>${h?`<small>Heute: ${esc(h)}</small>`:''}</div>`).join('')}</div>`,'beere');
 // Zeichnen: Teams mit Handy zuerst, sonst mit der Maus am PC
 const mitHd=G.teams.map((_,i)=>i).filter(i=>hDa(i)),t=mix(mitHd.length?mitHd:G.teams.map((_,i)=>i))[0],wort=mix(['Haus','Sonne','Fisch','Velo','Katze','Baum'])[0];
 await sag(`Zwei davon testen wir. Zuerst wird <b>gezeichnet</b>, und zwar von ${tn(t)}${hDa(t)?' am Handy':' hier am PC'}. Alle anderen buzzern, sobald sie es erkennen.`,'Ein Team zeichnet, alle anderen buzzern.','','pink');
 dran(t);if(!hDa(t))await wortZeigen(wort);
 const r=await malRunde(t,{w:wort,sek:45,tausch:0});
 if(r.sieg!==undefined)punkte(t,r.lohn,{still:1});await sleep(900);dran(-1);
 await sag(r.sieg!==undefined?`«${esc(r.w)}», erkannt von ${tn(r.sieg)}! Dafür gibt es Punkte, <b>auch für die Kunst</b>. Schön zeichnen lohnt sich also.`:`Gesucht war «${esc(r.w)}». Moderne Kunst, sage ich immer.`,'Erkennt jemand das Bild, bekommen beide Teams Punkte.','','pink',r.sieg!==undefined?'froh':'zwinkern');
 await sag('Jetzt ein <b>Minispiel</b>. Pro Team spielt eine Person mit einem einzigen Knopf. Der Ballon wächst: <b>Drückt, bevor er platzt.</b> Wer zuletzt aussteigt, gewinnt.','Drückt, bevor der Ballon platzt. Wer zuletzt aussteigt, gewinnt.','','pink');
 await mini.ballon.f();await sleep(2400);
 await sag(G.teams.some((_,i)=>hDa(i))?'Gefällt euch ein Spiel nicht? Unter <b>«Menü»</b> am Handy stimmt ihr ab, ob es endet. Dort kann auch jemand <b>Game Master</b> werden und alles vom Sofa aus steuern.':'Gefällt euch ein Spiel nicht? Oben auf <b>«Spiel beenden»</b> klicken. Niemand muss leiden.','Unter «Menü»: ein Spiel beenden oder Game Master werden.')}

/* 5 Joker */
async function stJoker(){
 await sag(`Mit einem <b>Joker</b> zählen eure Pluspunkte ein ganzes Spiel lang mehrfach. Ihr setzt ihn <b>heimlich</b>, ${blind()?'noch bevor das Rad dreht':'sobald feststeht, welches Spiel kommt'}. Jetzt gleich üben:`,'Ein Joker vervielfacht eure Punkte in einem Spiel.','','gelb');
 G.teams.forEach(t=>t.jk={2:1,3:0,5:0});
 const w=await(blind()?jokerWahl():jokerWahl(sp('tempo'),'tempo')),l=w.map((x,i)=>x?i:-1).filter(i=>i>=0);
 l.forEach(i=>jokR[i]={m:1,rest:jDeckel(2)});hud();
 spricht(l.length?`Joker gesetzt: <b>${namen(l)}</b>! Unten steht jetzt ×2. Ob sich das lohnt?`:'Niemand traut sich? Dann eben ohne. Die Frage kommt trotzdem:','','gelb');
 const gut=await uebFrage({q:'Wie viele Seiten hat ein Würfel?',o:['Drei','Fünf','Sechs','Kommt auf den Würfel an'],c:2}),gl=l.filter(i=>gut.includes(i));
 jokR={};G.teams.forEach(t=>t.jk={2:0,3:0,5:0});
 blase(gl.length?`Mit Joker gab es <b>200 statt 100</b> Punkte: ${namen(gl)}. ${opt('jd2')?`Ein ×2 bringt höchstens ${num(jDeckel(2))} extra, danach ist er ausgereizt.`:''}`:blind()?'Sechs wären es. Blind gesetzt braucht ihr auch Glück. Ist der Joker weg, ist er weg.':'Sechs wären es. Setzt den Joker dort, wo ihr stark seid. Ist er weg, ist er weg.');
 await sleep(400);hud();await verstanden(blind()?'Den Joker setzt ihr blind, bevor das Rad dreht.':'Setzt Joker bei Spielen, in denen ihr stark seid.')}

/* 6 Items: Alle tippen denselben Satz ab und stören dabei die anderen */
async function stItems(){
 const SATZ='Zehn zahme Ziegen ziehen Zucker',aus=opt('iaus'),A=mix(['tinte','kopf','schrumpf','salat'].filter(k=>!aus.includes(k)));
 G.teams.forEach((t,i)=>t.it=[A.length&&G.teams.some((_,j)=>j!==i&&hDa(j))?A[i%A.length]:'fluch']);badges();
 const hd=G.teams.some((_,i)=>hDa(i));
 await sag(`Jedes Team hat einen <b>Rucksack ${sy('sack')}</b> mit Items. ${hd?'Am Handy oben antippen, das Item <b>auf ein anderes Team ziehen</b>, loslassen.':'Klickt unten auf euer Team und wählt das Item aus.'} Das geht jederzeit, während ein Spiel läuft.`,'Oben am Handy ist euer Rucksack :sack:.','','nacht');
 spricht(hd?'Aufgabe: Tippt den Satz ab <b>und</b> greift jemanden an. Viel Vergnügen!':'Aufgabe: Belegt ein anderes Team mit einem Fluch. Unten auf euer Team klicken!',`${hd?`<div class="card"><p class="cat">Abtippen</p><p class="q" aria-label="Satz">${SATZ}</p></div>`:''}${bereit(i=>hDa(i)?sy('sack')+' '+sy('tastatur'):sy('sack'))}`,'nacht');
 const text=G.teams.map(()=>false),weg=i=>!G.teams[i].it.length,fertig=i=>weg(i)&&(text[i]||!hDa(i));Ton.musik('tempo');
 await P((res,off)=>{
  const k='eit'+nr(),u=uhr(75,()=>res());off(()=>u.weg());
  if(H){H.spiel={feld:i=>!hDa(i)?null:fertig(i)?{art:'schau',sp:1,t:'Geschafft!',s:'Schaut zu, wie die anderen leiden.'}:{art:'text',sp:1,einzeln:1,k:k+text[i],q:text[i]?'Und jetzt angreifen!':'Tippt ab: '+SATZ,hin:weg(i)?'Item eingesetzt! Tippt jetzt den Satz fertig ab.':'Oben auf :sack: tippen und das Item auf ein Team ziehen.'},
   an(i,m){if(m.t!=='text'||!m.ab||text[i])return;if(weit(eng(String(m.v||'').slice(0,60)),eng(SATZ))<5){text[i]=true;S.klick()}else{S.mies();toast(`${G.teams[i].n}: Fast! Vergleicht nochmals.`)}}};H.neu();off(()=>{H.spiel=null;H.neu()})}
  const iv=setInterval(()=>{for(const f in HITZ)delete HITZ[f];/* hier darf jedes Team mehrmals getroffen werden */
   alle(i=>{const e=tm(i);if(!e)return;$('.pv',e).innerHTML=[weg(i)?'':sy('sack'),hDa(i)&&!text[i]?sy('tastatur'):''].join(' ').trim();e.classList.toggle('ok',fertig(i))});
   if(G.teams.every((_,i)=>fertig(i)))res()},200);off(()=>clearInterval(iv));
  const c=$('#ctl');c.innerHTML='<button class="b">Genug gelitten</button>';c.firstChild.onclick=()=>res();off(()=>c.innerHTML='')});
 Ton.musik(null);S.lacher();G.teams.forEach(t=>{t.it=[];t.fx={}});for(const f in EISZ)delete EISZ[f];badges();
 const hilf=['schild','spiegel','turbo','spick','zeit','handschlag','wette','spion','los'].filter(k=>!aus.includes(k)).slice(0,4);
 await sag('Gemein, oder? Es gibt auch <b>nette Items</b>, die euch selbst helfen:','Es gibt Angriffe und Hilfen. Ein Schutzschild wehrt den nächsten Angriff ab. Nach einem Treffer habt ihr Schonzeit.',`<div class="sorten">${hilf.map((k,d)=>`<div style="--d:${d}"><i>${ITEMS[k].i}</i><b>${ITEMS[k].n}</b><span>${ITEMS[k].t}</span></div>`).join('')}</div>`,'nacht','lachen')}

/* 7 Überraschungen: Das Maskottchen läuft davon */
async function stUeber(){
 await sag('Vor manchen Spielen passiert etwas <b>Unerwartetes</b>: goldene Runden, Stromausfälle, Geschenke. Manchmal bin ich auch einfach weg. <b>Sucht mich!</b>','Vor manchen Spielen passiert etwas Unerwartetes.','','petrol');
 await schnappAlarm();
 await sag('Ihr habt mich gefunden. Oder auch nicht. Überraschungen könnt ihr in den Einstellungen abschalten, <b>mich nicht</b>.','Alle Extras lassen sich in den Einstellungen abschalten.','','petrol','zwinkern')}

/* 8 Finale: eine kurze Treppe mit einer Bananensperre */
async function stFinale(){
 const ST=7,feld={3:'banane',4:'banane'},pos=G.teams.map(()=>2),TR=treppe(ST,feld,pos,G.teams.map(()=>0)),e=G.teams.map(()=>1);
 const szene=(text,html='')=>{buehne(`${leiste()}<div class="krone uebt">${TR.html()}<div class="kp" id="kp2"><div class="hei"><div class="heik">${heldBild()}</div><div class="blase"><p>${text}</p></div></div>${html}</div></div>`,'nacht');TR.stelle();rede(text);heldTut(uebStand.lob?'froh':'hopp');heldTut('rede',text);uebStand.lob=''};
 szene('Ganz am Schluss geht es um die <b>Krone</b>. Alle steigen eine Treppe hoch, und eure Punkte vom Abend geben euch Vorsprung.');S.fanfare();Ton.musik('finale');
 await verstanden('Im Finale steigt ihr eine Treppe hoch zur Krone.');
 szene('Vor jeder Frage riskiert ihr <b>eine, zwei oder drei Stufen</b>. Stimmt die Antwort, steigt ihr. Sonst kostet es:',`<div class="risk"><div><b>1</b>Stufe<small>falsch: stehen bleiben</small></div><div><b>2</b>Stufen<small>falsch: 1 zurück</small></div><div><b>3</b>Stufen<small>falsch: 3 zurück</small></div></div>`);
 await verstanden('Eine Stufe ist sicher. Drei Stufen falsch kosten drei.');
 szene(`Achtung, auf Stufe 3 und 4 liegen <b>Bananen</b>. Wer darauf landet, rutscht zwei Stufen runter. <b>Drüberspringen geht.</b> Wie viel riskiert ihr?`);
 if(mitH()){const k='efi'+nr(),w=G.teams.map(()=>-1);$('#kp2').insertAdjacentHTML('beforeend',bereit());
  await handyRunde({sek:30,l:'Einsätze stehen',feld:i=>({art:'liste',k,q:'Wie viele Stufen riskiert ihr?',l:[1,2,3].map(z=>({t:z>1?z+' Stufen':'1 Stufe',s:`richtig: Stufe ${2+z}${feld[2+z]?' :banane:':''}, falsch: ${KVERL[z-1]?'Stufe '+Math.max(0,2-KVERL[z-1]):'stehen bleiben'}`})),v:w[i]}),an(i,m,f){if(f||m.t!=='liste'||![0,1,2].includes(m.v))return false;w[i]=m.v;e[i]=m.v+1;return true}})}
 else(await alleWaehlen(['1','2','3'],'Einsätze stehen',{sek:25})).forEach((z,i)=>{if(z!==null)e[i]=z+1});
 $$('.kf').forEach(f=>f.insertAdjacentHTML('beforeend',`<u class="ein">${e[+f.dataset.i]}</u>`));S.jetons();$('#kp2 .bereit')?.remove();
 blase('Die Einsätze stehen. Jetzt noch richtig antworten:');
 const zeit=G.teams.map(()=>null),gut=await uebFrage({q:'Was wollt ihr heute gewinnen?',o:['Die Krone','Einen Staubsauger','Ein Pferd','Nichts, danke'],c:0},20,true,zeit);
 await sleep(1100);$$('#kp2>.card,#kp2>.kopt').forEach(x=>x.remove());blase('Jetzt wird geklettert!');
 const rutsch=[];let geteilt=false;
 for(const i of G.teams.map((_,i)=>i)){
  if(!gut.includes(i)){if(KVERL[e[i]-1])await TR.gehe(i,-KVERL[e[i]-1]);continue}
  await TR.gehe(i,e[i]);await sleep(200)}
 // Wie im echten Finale: erst alle ziehen, dann rutscht pro Banane nur aus, wer zuletzt geantwortet hat
 for(const k of[3,4]){const da=gut.filter(i=>pos[i]===k);if(!da.length)continue;const i=werLoest('banane',da,zeit);rutsch.push(i);if(da.length>1)geteilt=true;
  S.auf();toast(`Ausgerutscht: ${G.teams[i].n}!`);TR.treffer(i,k);await sleep(900);$$('.treppe>i')[k].querySelector('u')?.remove();delete feld[k];await TR.gehe(i,-2)}
 const drueber=gut.filter(i=>e[i]===3);await sleep(500);
 blase(drueber.length?`Über beide Bananen gesprungen: ${namen(drueber)}. <b>Genau so geht das!</b>`:`${geteilt?'Autsch! Sind mehrere darauf, rutscht nur aus, <b>wer zuletzt geantwortet hat</b>. ':rutsch.length?'Autsch! ':''}Mit <b>drei Stufen</b> wärt ihr über beide Bananen gesprungen. Schaut also immer, wo ihr landet.`,drueber.length?'froh':'nicken');
 await verstanden('Schaut vor dem Einsatz, wo ihr landet.');
 // Ohne Überraschungen liegt im Finale nichts auf der Treppe
 if(opt('ev')>0){szene(`Landen mehrere Teams <b>auf demselben Feld</b>, löst es nur eines aus. Dann zählt, wie schnell ihr geantwortet habt:`,`<div class="tlohn"><div><i>${symB('rakete')}</i><p><b>Wer zuerst geantwortet hat</b><span>fliegt zwei Stufen hoch.</span></p></div><div><i>${symB('banane')}</i><p><b>Wer zuletzt geantwortet hat</b><span>rutscht zwei runter. Keine Antwort gilt als zuletzt.</span></p></div></div>`);
  await verstanden('Mehrere auf einem Feld: Die Rakete bekommt, wer zuerst geantwortet hat, die Banane wer zuletzt.')}
 const s=(drueber.length?mix(drueber):[...pos.keys()].sort((a,b)=>pos[b]-pos[a]))[0];
 szene(`Wer oben ankommt, wählt eine von drei Kategorien für die schwere <b>Kronenfrage</b>. Richtig, und der Abend gehört euch! So wie ${tn(s)} jetzt, rein zu Übungszwecken.`);
 await sleep(900);await TR.gehe(s,ST-pos[s]);$(`.kf[data-i="${s}"]`)?.classList.add('koenig');$('.krn')?.classList.add('auf');S.jubel(3);konfetti(120);heldTut('froh');
 await verstanden('Oben wartet die Kronenfrage. Sie entscheidet den Abend.')}

/* Ablauf */
function uebRaeumen(){keyH.clear();DR.clear();if(H){H.geheim=H.text=H.spiel=H.solo=H.richtig=H.schaetz=H.laut=null;H.neu()}cdAkt?.();pausiert=false;buzzLive=false;faktor={};jokR={};regel={};Ton.musik(null);Ton.stopp();Stimme.still();$('#ctl').innerHTML='';$('#stage').onclick=null;dran(-1);document.body.classList.remove('alarm','spannend','dunkel');G.teams.forEach(t=>{t.it=[];t.fx={};t.jk={2:0,3:0,5:0}});for(const o of[EISZ,HITZ])for(const f in o)delete o[f];badges()}
const MINU={da:.8,antwort:.9,buzz:1.1,spiele:2.7,joker:1,items:1.4,ueber:.7,finale:1.8},minuten=l=>Math.max(1,Math.round(l.reduce((s,x)=>s+MINU[x.id],0)));
// Übersicht: alles der Reihe nach, das Wichtigste oder eine einzelne Station
function uebersicht(){
 const l=stationen(),neu=!uebStand.da.size,kurzL=l.filter(s=>['da','antwort','buzz','items'].includes(s.id));uebStand.jetzt='';wo('Einführung');$('#bSkip').hidden=true;$('#bRules').hidden=true;$('#hud').hidden=true;
 buehne(`<div class="hei gross"><div class="heik">${heldBild()}</div><div class="blase"><p>${neu?`Zum ersten Mal hier? In ${minuten(l)} Minuten zeige ich euch alles. <b>Ihr macht gleich selbst mit.</b>`:'Noch etwas unklar? Tippt eine Station an, oder startet eure Show.'}</p></div></div>
 <div class="stat">${l.map((s,d)=>`<button data-st="${s.id}" class="${uebStand.da.has(s.id)?'da':''}" style="--d:${d}"><i>${s.i}</i><b>${s.n}</b><small>${s.m}</small></button>`).join('')}</div>`,'orange');
 rede($('.blase').textContent);heldTut(neu?'gruss':'froh');heldTut('rede',$('.blase').textContent);uebStand.lob='';
 return P((res,off)=>{
  const c=$('#ctl');c.innerHTML=neu?`<button class="b" data-w="zur">Zurück</button><button class="b" data-w="kurz">Nur das Wichtigste, ${minuten(kurzL)} Minuten</button><button class="b p" data-w="alle">Los gehts<kbd>Leertaste</kbd></button>`:'<button class="b" data-w="zur">Zur Einrichtung</button><button class="b" data-w="alle">Nochmals von vorne</button><button class="b p" data-w="show">Show starten<kbd>Leertaste</kbd></button>';
  c.onclick=e=>{const b=e.target.closest('[data-w]');if(b){S.klick();res(b.dataset.w==='kurz'?kurzL:b.dataset.w==='alle'?l:b.dataset.w)}};off(()=>{c.innerHTML='';c.onclick=null});
  off(onKey((e,inp)=>{if(!inp&&e.key===' '&&!e.repeat){e.preventDefault();res(neu?l:'show')}}));
  $('.stat').onclick=e=>{const b=e.target.closest('[data-st]');if(b){S.klick();res(l.filter(s=>s.id===b.dataset.st))}};
  if(H){H.spiel={feld:()=>({art:'schau',sp:1,t:neu?`Gleich zeigt euch ${held().n} alles`:'Fertig geübt!',s:neu?'Schaut auf den Fernseher und haltet die Handys bereit.':'Am Fernseher geht es weiter.'}),an(){}};H.neu();off(()=>{H.spiel=null;H.neu()})}})}
// Zum Schluss ein Spickzettel und eine Auszeichnung, die nichts wert ist
async function uebSchluss(){
 const mx=Math.max(...G.teams.map(t=>t.p)),s=G.teams.map((_,i)=>i).filter(i=>G.teams[i].p===mx);uebStand.jetzt='';
 spricht(`Das wars, ihr könnt jetzt alles! Das <b>goldene Glöckchen</b> für die Übung geht an ${namen(s)}. Punkte bringt es keine.`,`<div class="merk">${stationen().map((x,d)=>`<div style="--d:${d}"><i>${x.i}</i><p><b>${x.n}:</b> ${x.m}</p></div>`).join('')}</div>`,'orange','gruss');
 S.fanfare();S.jubel(1.2);konfetti(150);
 if(H){H.spiel={feld:i=>({art:'schau',sp:1,t:s.includes(i)?':glocke: Das goldene Glöckchen!':'Fertig geübt!',s:'Jetzt gilt es ernst. Viel Spass!'}),an(){}};H.neu()}
 try{return await wahl([{v:'zur',l:'Zur Einrichtung'},{v:'uebersicht',l:'Etwas nochmals üben'},{v:'show',l:'Show starten',c:'p',k:' '}])}finally{if(H){H.spiel=null;H.neu()}}}
async function einfuehrung(){
 store.set('einf',1);uebung=true;uebEnde=false;uebStand={jetzt:'',da:new Set()};neuMalen=null;G.phase='show';G.teams.forEach(t=>{t.p=500;t.s={}});uebRaeumen();spielM=inhalt();imSpiel=true;
 const knopfAlt=$('#bSkip').innerHTML;$('#bSkip').textContent='Überspringen';
 aktuell={n:'Einführung',r:[held().n+' erklärt, danach macht ihr es selbst.','Nichts davon zählt für die Show.']};let w='';
 try{for(;;){
  if(w!=='show')w=await uebersicht();
  if(w==='zur'||w==='show')break;
  const l=w;uebEnde=false;w='';
  for(const s of l){
   uebStand.jetzt=s.id;wo(`Einführung: ${s.n}`);hud();$('#hud').hidden=false;$('#bSkip').hidden=false;
   try{await s.f()}catch(e){if(e!==ABBR){console.error(e);fehler=e;toast('Da hat etwas geklemmt. Weiter mit der nächsten Station.')}}
   uebStand.da.add(s.id);uebStand.lob=s.id;uebRaeumen();if(uebEnde)break}
  if(!uebEnde&&l.length>1){$('#bSkip').hidden=true;const x=await uebSchluss();if(x!=='uebersicht')w=x;if(w==='zur')break}}}
 catch(e){if(e!==ABBR)console.error(e);w='zur'}
 uebRaeumen();uebung=imSpiel=false;spielM=null;$('#bSkip').innerHTML=knopfAlt;$('#bSkip').hidden=true;$('#hud').hidden=true;
 if(w==='show')return neueShow();
 setupTab=0;einrichten()}
