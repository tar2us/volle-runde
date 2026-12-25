// Gemeinsame Abläufe der Spiele: 3-2-1 vor der Auflösung, Extrazeit und Buzzern mit einer Chance für die anderen
/* 3-2-1: Alle haben geantwortet, gleich wird aufgelöst. Gibt eine Funktion zurück, die abbricht */
let cdAkt=null;
function countdown(sek,fertig){
 cdAkt?.();
 const e=document.createElement('div');e.id='cd';e.setAttribute('role','status');document.body.append(e);
 let rest=sek*1000/speed,l=performance.now(),alt=0;
 const weg=()=>{clearInterval(iv);e.remove();if(cdAkt===weg)cdAkt=null;H?.neu()};
 const iv=setInterval(()=>{
  const j=performance.now();if(!offen())rest-=j-l;l=j;
  if(rest<=0){weg();fertig();return}
  const n=Math.ceil(rest*speed/1000);if(n===alt)return;
  alt=n;e.innerHTML=`<b class="pop" data-n="${n}">${n}</b><span>Alle haben geantwortet</span>`;S.tock();H?.neu()},40);
 weg.rest=()=>alt;cdAkt=weg;return weg}

/* Extrazeit: liegt bereit, bis dem Team die Uhr abläuft. Dann gibt es Nachschlag nur für dieses Team */
const EXTRA=8;
function nachschlag(i){const f=G.teams[i].fx||{};if(!f.zeit)return false;delete f.zeit;save();badges();return true}
// Teams aus wer, die jetzt noch Nachschlag bekommen. Sagt es auch gleich am Fernseher an
function mitNachschlag(wer){const l=wer.filter(nachschlag);if(l.length){S.tock();toast(`Extrazeit! Noch ${EXTRA} Sekunden nur für ${l.map(i=>G.teams[i].n).join(' und ')}.`)}return l}

/* Buzzern: Ein Team antwortet laut. Liegt es falsch, ist nur dieses Team raus, die anderen raten weiter.
   Darum kommt die Lösung nicht auf den Fernseher, sondern nur auf das Handy des Teams. Es urteilt selbst */
let pausiert=false;// Bilder und Zeichnungen stehen still, während jemand antwortet
const LAUT=5,URTEIL=30;// Sekunden für die Antwort und für das Urteil danach
// Liefert {ok, offen}. offen: Die Lösung stand schon am Fernseher, weil niemand sie geheim lesen konnte
async function lautAntwort(i,{ans,w,letzte,auf,ort='#stage',einheit}){
 const geheim=!letzte&&(hDa(i)||!!H?.gmFrei()),n=esc(G.teams[i].n),plus='+'+(einheit?einheit(w):num(mitJ(i,w)));
 pausiert=true;dran(i);
 const bz=add(`<div class="buzzed" ${st(i)}>${av(i,'yes')}${n}</div>`,ort),wie=add('<p class="fact" id="bzt"><b>Sagt eure Antwort laut!</b></p>',ort);
 try{
  await P((res,off)=>{const u=uhr(LAUT,()=>res());off(()=>{u.weg();if(H){H.laut=null;H.neu()}});
   if(H){H.laut={t:i,s:1,an:v=>v==='gesagt'&&res()};H.neu()}
   const c=$('#ctl');c.innerHTML=`<button class="b p">Antwort gesagt<kbd>Leertaste</kbd></button>`;c.firstChild.onclick=()=>res();off(()=>c.innerHTML='');
   off(onKey((e,inp)=>{if(!inp&&e.key===' '&&!e.repeat){e.preventDefault();res()}}))});
  if(geheim)wie.innerHTML=`<b>${n} schaut nach …</b> Die Lösung steht nur ${hDa(i)?'auf ihrem Handy':'beim Game Master'}.`;
  else{wie.remove();auf()}
  const ok=await P((res,off)=>{
   // Entscheidet niemand, gilt es als falsch. Sonst könnte ein Team alle aufhalten
   const u=uhr(URTEIL,()=>{toast(`Kein Urteil, das gilt als falsch. ${G.teams[i].n} hätte sich melden müssen.`);res(false)});off(()=>u.weg());
   if(H&&geheim){H.laut={t:i,s:2,a:ans,p:plus,an:v=>(v==='ja'||v==='nein')&&res(v==='ja')};H.neu();off(()=>{H.laut=null;H.neu()})}
   const c=$('#ctl');c.innerHTML=`<button class="b ok">Richtig, ${plus}<kbd>→</kbd></button><button class="b no">Falsch<kbd>←</kbd></button>`;
   if(!geheim)hinweis(`Hat ${n} das gesagt? Die anderen sind die Jury.`);
   c.children[0].onclick=()=>res(true);c.children[1].onclick=()=>res(false);off(()=>c.innerHTML='');
   off(onKey((e,inp)=>{if(inp||e.repeat)return;if(e.key==='ArrowRight')res(true);if(e.key==='ArrowLeft')res(false)}))});
  return{ok,offen:!geheim}}
 finally{pausiert=false;bz.remove();wie.remove();dran(-1)}}

// Lässt buzzern, bis jemand richtig liegt, die Zeit um ist oder alle raus sind.
// wert: Punkte im Moment des Buzzerns, raus: gesperrte Teams (wird ergänzt), auf: zeigt die Lösung am Fernseher, still und fort: anhalten und weitermachen
// lohn und strafe ersetzen Punkte und Strafpunkte, im Finale sind es Stufen
// Liefert null, {t, w, offen} mit dem Siegerteam oder {offen: true}, wenn die Lösung nach einem Fehler schon dasteht
async function rateSchritt({sek,tick,aufl,wert,ans,raus,auf,fort,still,musik,malus=.5,lohn,strafe,ort,einheit}){
 const T=G.teams.length;let rest=sek;
 while(raus.size<T){
  if(musik)Ton.musik(musik);
  const b=await buzzer({sek:rest,gesperrt:raus,aufl,tick});Ton.musik(null);if(!b)return null;still?.();
  const w=wert(),letzte=raus.size+1>=T,{ok,offen:da}=await lautAntwort(b.t,{ans:typeof ans==='function'?ans():ans,w,letzte,auf,ort,einheit});
  if(ok){S.gut();lohn?lohn(b.t,w):punkte(b.t,w);stat(b.t,'ok');konfetti(40);return{t:b.t,w,offen:da}}
  raus.add(b.t);S.mies();laune(b.t,'sad');stat(b.t,'nein');
  if(strafe)await strafe(b.t);
  else if(malus&&opt('malus')){punkte(b.t,-Math.round(w*malus));
   // Ohne Handy endet die Frage hier. Damit niemand den anderen absichtlich Fragen verbrennt, bekommen sie etwas zum Trost
   if(da&&!letzte)G.teams.forEach((_,j)=>j!==b.t&&punkte(j,50,{still:1,ohneJ:1}))}
  if(da)return{offen:true};
  if(raus.size>=T)return null;
  if(!uebung)toast(`${G.teams[b.t].n} liegt falsch. Die anderen dürfen weiterraten.`);rest=Math.max(b.rest,8);fort?.()}
 return null}

// Eine ganze Buzzerfrage mit Auflösung. Liefert {t, w} oder null
async function raten({ans,fact='',zeigen,raus=new Set(),...rest}){
 let da=false;const auf=()=>{if(da)return;da=true;$('#clock')?.remove();S.auf();zeigen?.();add(`<div class="card reveal"><p class="ans">${esc(ans)}</p>${fact?`<p class="fact" style="margin-top:.6em">${esc(fact)}</p>`:''}</div>`)};
 const s=await rateSchritt({ans,raus,auf,...rest});auf();
 if(s?.t!==undefined)add(`<p class="pts pop">${esc(G.teams[s.t].n)} hat es gewusst!</p>`);
 await weiter();dran(-1);return s?.t===undefined?null:s}

// Steht die Lösung schon da? Dann ist es zu spät für den Turbo
const aufgeloest=()=>!!H?.laut||!!$('#stage :is(.reveal,.ri,.fa,.bumm,.win,.haelt),#stage .tuer.auf,#stage .rhe.loest');
// Uhr für ein Team, das allein dran ist. Hat es Extrazeit bereit, läuft sie am Ende weiter
function uhrFuer(i,sek,ende){let u=uhr(sek,()=>{if(!mitNachschlag([i]).length)return ende();u=uhr(EXTRA,ende)});return{get rest(){return u.rest},stopp(){u.stopp()},weg(){u.weg()}}}
