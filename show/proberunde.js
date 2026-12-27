// Proberunde: eine Runde des echten Spiels, bei der nichts zählt. Arbeitet von aussen, die Spiele selbst wissen nichts davon.
// Vorher wird alles gemerkt, was ein Spiel verändern kann, danach steht es wieder genau so da. Gespeichert wird währenddessen nichts, darum ist auch Neuladen harmlos.
// Woran erkennt sie das Ende der Runde? An wo(), das jedes Spiel über zaehl() zu Beginn einer Runde aufruft. «… 2 von 5» heisst: Die erste Runde ist vorbei.
// Was ein Spiel dafür einhalten muss, steht in docs/ERWEITERN.md, Abschnitt «Proberunde»
const PR={an:null,knopf:null,los:null,wort:'',stimmen:new Set(),kennt:new Set(),gezogen:new Map(),mini:false,vor:null};
/* Abweichungen pro Spiel, freiwillig. Dasselbe geht direkt am Spiel in SPIELE mit probe:{…}
   bis: letzter Schritt, der noch dazugehört (Vorgabe 1). sek: keine Uhr läuft länger. max: höchstens so viele Sekunden im Ganzen.
   danach: Satz für die Seite nach der Probe. f: anderes Spiel statt des echten */
const PROBEN={post:{bis:2,sek:45,danach:'Im echten Spiel seht ihr am Schluss, was aus jedem Satz geworden ist, und stimmt über das beste Team ab.'},
 krakel:{sek:45},buehne:{sek:40},flunker:{sek:45},bust:{sek:30},fall:{sek:30},pferde:{sek:25},spruch:{sek:30},top:{sek:40,max:75},mi_tresor:{bis:2},
 eure:{f:()=>blitz(zieh('blitz',1),'pink'),danach:'Im echten Spiel kommen eure eigenen Fragen.'}};
// Wer sich etwas ausserhalb von G merkt, was sich in einem Spiel ändert, trägt es hier ein: [lesen, zurückstellen]
const PROBMERK=[[()=>[...miniTopf],v=>miniTopf=v],[()=>[...zwTopf],v=>zwTopf=v],[()=>[...mutU],v=>mutU=v],[()=>KUNST.length,v=>KUNST.length=v]];
const PADZEIT=30;// So viele Sekunden darf in einer Probe gedrückt werden, dann ist das Prinzip klar

/* Haken an den gemeinsamen Bausteinen. Ausserhalb einer Probe tun sie nichts */
{const set0=store.set;store.set=(k,v)=>{if(!PR.an||!['g','used','sieger'].includes(k))set0(k,v)}}
const uhrP=uhr;uhr=function(sek,f,h){return uhrP(PR.an?.sek?Math.min(sek,mitPC(PR.an.sek)):sek,f,h)};
const korrP=korrektur;korrektur=function(i){return PR.an?toast('In der Proberunde gibt es nichts zu korrigieren'):korrP(i)};
const woP=wo;wo=function(t){const o=PR.an;if(!o)return woP(t);t=String(t||'');
 const m=/(\d+) von \d+/.exec(t),n=/noch (\d+)/.exec(t);
 woP('Proberunde: '+o.n);
 if(m&&+m[1]>(o.bis||1))throw ABBR;
 // «noch 11 Felder» statt «Runde 2 von 12»
 if(n){if(o.noch!==undefined&&+n[1]<o.noch)throw ABBR;o.noch=+n[1]}};
// Probefragen kommen im echten Spiel nicht gleich wieder. Sie gelten beim Ziehen kurz als gespielt, verbraucht sind sie nicht
const ziehP=zieh;zieh=function(k,n,filter){
 const kk=(ih()?'h_':ig()?'g_':'')+k,L=(ih()?DATEN18[k]:ig()?DATENG[k]:null)||DATEN[k],weg=PR.gezogen.get(kk);
 let r;
 if(!weg?.size)r=ziehP(k,n,filter);
 else{const vor=used[kk]||[];
  // Ist der Topf fast leer, kommen auch gespielte Fragen wieder. Dann lieber nochmals ziehen als die Probefrage nehmen
  for(let v=0;v<25;v++){used[kk]=[...new Set([...vor,...weg])];r=ziehP(k,n,filter);if(!r.some(x=>weg.has(L.indexOf(x))))break}
  const neu=new Set(r.map(x=>L.indexOf(x))),alt=new Set(vor);
  used[kk]=used[kk].filter(i=>!weg.has(i)||neu.has(i)||alt.has(i));store.set('used',used)}
 if(PR.an){const s=PR.gezogen.get(kk)||new Set();r.forEach(x=>s.add(L.indexOf(x)));PR.gezogen.set(kk,s)}
 return r};

/* Merken und zurückstellen */
function probeSichern(){
 const{teams,opt:o,laenge,modi,modi18,modus:m,...rest}=G,T=JSON.stringify(teams),R=JSON.stringify(rest),U=JSON.stringify(used),andere=PROBMERK.map(([lies])=>lies()),
  alt={faktor,jokR,regel,preisF,aktuell,schlussNach,laenge,wo:$('#where').textContent,skip:$('#bSkip').innerHTML};
 return()=>{
  // Dieselben Objekte behalten, denn laufende Spiele zeigen darauf. Figuren und Namen dürfen sich in der Zwischenzeit geändert haben
  JSON.parse(T).forEach((x,i)=>{const t=G.teams[i],{n,f,k,kf,fig}=t;for(const s in t)delete t[s];Object.assign(t,x,{n,f,k});if(kf!==undefined)t.kf=kf;if(fig!==undefined)t.fig=fig});
  const r=JSON.parse(R);for(const s in G)if(!(s in r)&&!['teams','opt','laenge','modi','modi18','modus'].includes(s))delete G[s];Object.assign(G,r,{laenge:alt.laenge});
  used=JSON.parse(U);PROBMERK.forEach(([,setz],i)=>setz(andere[i]));
  ({faktor,jokR,regel,preisF,aktuell,schlussNach}=alt);$('#bSkip').innerHTML=alt.skip;woP(alt.wo)}}
// Alles anhalten, was das Spiel laufen hatte. Wie am Ende von spielen()
function probeRaeumen(){
 Ton.ruhe();Ton.musik(null);Ton.stopp();Stimme.still();$('#rings').style.opacity=1;document.body.classList.remove('alarm','spannend');dran(-1);keyH.clear();DR.clear();tastenAn();
 if(H){H.geheim=H.text=H.spiel=H.solo=H.richtig=H.schaetz=H.laut=null;H.neu()}
 cdAkt?.();pausiert=false;buzzLive=frageLive=false;$('#ctl').innerHTML='';$('#ctl').onclick=null;$('#stage').onclick=null;if(offen())zu()}

/* Eine Probe: o = {n: Name, f: Spiel, r: Regeln, bild, g: Farbe, dazu alles aus PROBEN} */
async function probeEinmal(o){
 const zurueckP=probeSichern(),band=document.createElement('div');let gab=[],uhrT=0;
 PR.an={...o,noch:undefined};o=PR.an;G.laenge='kurz';faktor={};jokR={};regel=regel.dunkel?{dunkel:1}:{};schlussNach=false;
 // Ohne Items und laufende Wirkungen, sonst wäre etwas verbraucht oder käme erst nach der Probe an
 G.teams.forEach(t=>{t.it=[];t.fx={}});hud();
 band.id='pband';band.innerHTML=`<b>Probe</b><span>${o.sek?'Nichts zählt, kürzere Uhr':'Nichts zählt'}</span>`;document.body.append(band);$('#bSkip').textContent='Probe beenden';wo('');
 const vor=G.teams.map(t=>t.p);
 try{
  Ton.musik(null);S.wusch();buehne(`<div class="ptitel"><h1>Proberunde</h1><p class="pts">${esc(o.n)}: eine Runde zum Üben. Punkte gibt es keine.</p></div>`,o.g||'petrol');await sleep(1700);
  // Zu lang? Wird die Zeit knapp, hört sie von selbst auf. Bei offenem Fenster steht sie still
  let ges=0,pad=0,letzt=performance.now();
  uhrT=setInterval(()=>{const j=performance.now(),d=(j-letzt)*speed/1000;letzt=j;if(offen())return;ges+=d;if($('#stage .pads')&&DR.size)pad+=d;
   if(ges>(o.max||240)||pad>PADZEIT){if(!o.um){o.um=1;toast('Genug geübt, das Prinzip ist klar')}abbruch()}},200);
  await o.f()}
 catch(e){if(e!==ABBR){console.error(e);fehler=e;toast('In der Probe hat etwas geklemmt. Das echte Spiel könnt ihr trotzdem starten.')}}
 finally{
  clearInterval(uhrT);gab=G.teams.map((t,i)=>t.p-vor[i]);probeRaeumen();zurueckP();band.remove();PR.an=null;save();hud();H?.neu()}
 // 18+ verlassen oder die ganze Show beendet: Dann ist auch das Spiel vorbei
 if(showEnde||spielM==='heiss'&&!heiss)throw ABBR;
 return gab}
// Proben, bis alle bereit sind
async function probeLauf(o){for(;;){
 const gab=await probeEinmal(o),da=gab.some(Boolean)&&!regel.dunkel;S.auf();
 buehne(`<div class="intro"><div class="pic">${o.bild}</div><div><h2>Alles klar?</h2><ul>${o.r.map(x=>`<li>${x}</li>`).join('')}</ul>${o.danach?`<p class="antw">${o.danach}</p>`:''}${da?`<p class="antw">Das hätte es gegeben: ${gab.map((p,i)=>p?`${esc(G.teams[i].n)} ${p>0?'+':''}${num(p)}`:'').filter(Boolean).join(', ')}</p>`:''}</div></div>`,o.g||'petrol');
 let nochmals=false;const w=weiter('Jetzt gilts',opt('auto'));probeKnopf('Nochmals proben',()=>nochmals=true);await w;
 if(!nochmals)return}}

/* Der zweite Knopf neben «Los gehts». Die Handys sehen ihn auch: Der Game Master startet sofort, sonst entscheidet die Mehrheit */
function probeKnopf(l,setz,handy=true){
 const p=$('#ctl .p');if(!p)return;const b=document.createElement('button');b.className='b pknopf';b.textContent=l;p.after(b);
 b.onclick=e=>{e.stopPropagation();setz();p.disabled=false;p.click()};PR.stimmen.clear();PR.knopf=handy?b:null;PR.wort=l;H?.neu()}
const probeDaP=()=>PR.knopf?.isConnected&&!offen();
// Was ein Handy dazu wissen muss, gerufen von handy.js. g = nötige Stimmen
function probeFuer(id,g){if(PR.an)return{an:1};if(!probeDaP())return null;const da=new Set(H.leute().map(x=>x.id));for(const x of PR.stimmen)if(!da.has(x))PR.stimmen.delete(x);return{l:PR.wort,n:PR.stimmen.size,g,du:PR.stimmen.has(id)}}
function probeWunsch(id,name,gm,g){if(!probeDaP())return;if(!gm){if(!H.leute().some(x=>x.id===id))return;PR.stimmen.has(id)?PR.stimmen.delete(id):PR.stimmen.add(id)}
 if(gm||PR.stimmen.size>=g){toast(gm?`${name} startet eine Proberunde`:'Abgestimmt: zuerst eine Proberunde');PR.knopf.click()}else if(PR.stimmen.has(id))toast(`${name} möchte proben, ${PR.stimmen.size} von ${g} Stimmen`);H.neu()}

/* Vorspann eines Spiels: Regeln, Bildhilfe und die Wahl zwischen Probe und Ernst. Kehrt zurück, wenn es gilt */
function bildhilfe(s){const l=s.bed||BEDIEN[s.id]||(s.mini?['knopf','einer']:[]),min=Math.max(1,Math.round(spielMin(s.id,G.laenge)));
 return l.length?`<p class="bedh">${l.map(x=>BEDART[x]||BEDWER[x]).filter(Boolean).map(([y,t])=>`<span>${sy(y)} ${t}</span>`).join('')}<span>${sy('wecker')} Etwa ${min} ${min===1?'Minute':'Minuten'}</span></p>`:''}
async function vorspann(s,id,joker=[]){
 const wie=opt('proberunde'),auto=wie==='auto'&&!PR.kennt.has(id),r=regelText(s);
 buehne(`<div class="intro"><div class="pic">${pic(id)}</div><div><h2>${normalLook()?lettern(s.n,190,170):s.n}</h2><ul>${r.map(x=>`<li>${x}</li>`).join('')}</ul>${bildhilfe(s)}<p class="antw">${mitH()?sy('handy')+' Ihr spielt am Handy.':`${sy('tastatur')} ${H?.leute().length?'Kein Handy im Team? ':''}Der Buchstabe unten bei eurem Team ist euer Buzzer. Auswählen und tippen könnt ihr dort am PC.`}</p>${joker.length?`<p style="margin-top:1em"><b>Joker: ${joker.join(', ')}</b></p>`:''}${Object.keys(faktor).length>=G.teams.length?`<p class="goldb">Alle Pluspunkte zählen mehrfach</p>`:''}</div></div>`,s.g);
 S.fanfare();$('#leiste').classList.toggle('tasten',ohneHandy());
 let probe=auto;const w=weiter(auto?'Proberunde starten':'Los gehts',opt('auto'));if(wie!=='aus')probeKnopf(auto?'Ohne Probe starten':'Proberunde',()=>probe=!auto,!auto);await w;tastenAn();
 if(probe)await probeLauf({n:s.n,f:s.f,r,g:s.g,bild:pic(id),...PROBEN[id],...s.probe});
 PR.kennt.add(id)}

/* Minispiele und Arena: Vor jedem «Los» lässt sich genau dieses Spiel kurz proben. Gestartet wird es aus der Hülle um f, darum merken Spielhölle, Arena und Zwischenspiel nichts davon */
const wahlP=wahl;wahl=function(bs){const p=wahlP(bs);PR.mini=false;PR.vor=null;
 if(!PR.an&&bs[0]?.l==='Los'&&$('#stage .intro')){const t=$('#stage .intro .fact');PR.vor={b:$('#ctl .p'),n:$('#stage .intro h2').textContent,r:(t?.innerText||t?.textContent||'').trim().split(/(?<=[.!?]) +(?=[A-ZÄÖÜ«])/).filter(Boolean),bild:$('#stage .intro .pic')?.innerHTML||'',g:grund};
  if(imSpiel&&opt('proberunde')!=='aus'&&opt('probemini'))probeKnopf('Kurz proben',()=>PR.mini=true)}
 return p};
// Für die Handys: Steht gerade der Vorspann eines Minispiels da?
const miniVorspann=()=>PR.vor?.b?.isConnected?PR.vor:null;
const probeHuelle=(f,id)=>async function(...a){if(PR.mini&&PR.vor){PR.mini=false;const v=PR.vor;await probeLauf({n:v.n,r:v.r.map(esc),bild:v.bild,g:v.g,...PROBEN[id],f:()=>f(...a)})}return f(...a)};
for(const k in mini)mini[k].f=probeHuelle(mini[k].f,'mi_'+k);
ARENA.forEach((a,i)=>a.f=probeHuelle(a.f,'ar_'+i));
