// Bausteine für Bust!, die Wand und die Falltür. Das Aussehen dazu steht in quizneu.css

/* Bust!: der Zahlenstrahl. Die Lösung steht in der Mitte, der sichere Bereich drumherum.
   Im sicheren Bereich ist der Massstab gleichmässig, damit wirklich am nächsten steht, wer gewinnt.
   Ausserhalb wird gestaucht, sonst drückt eine Schätzung von einer Milliarde alle anderen auf einen Punkt */
const STRAHL={rand:84,ende:97};
function strahlOrt(v,a,b){
 const s=(STRAHL.rand-50)/(b-1),links=50-(STRAHL.rand-50)/b;
 // Wie viele Male weiter weg als erlaubt, auf 0 bis 1 gestaucht
 const weit=q=>1-1/(1+(q-1)*.35);
 if(!(v>0))return 100-STRAHL.ende;
 if(v>a*b)return STRAHL.rand+(STRAHL.ende-STRAHL.rand)*weit(Math.log(v/a)/Math.log(b));
 if(v<a/b)return links-(links-100+STRAHL.ende)*weit(Math.log(a/v)/Math.log(b));
 return 50+s*(v-a)/a}
// Schiebt Schilder der Breite w auseinander, bis sie sich nicht mehr decken. xs ist aufsteigend, alles in Prozent
function legeAus(xs,w){
 const p=[...xs],n=p.length;
 for(let r=0;r<300;r++){let eng=false;
  for(let i=1;i<n;i++){const u=w-(p[i]-p[i-1]);if(u>.01){p[i]+=u/2;p[i-1]-=u/2;eng=true}}
  for(let i=0;i<n;i++)p[i]=Math.max(w/2,Math.min(100-w/2,p[i]));
  if(!eng)break}
 for(let i=1;i<n;i++)p[i]=Math.max(p[i],p[i-1]+w);
 for(let i=n-1;i>=0;i--)p[i]=Math.min(p[i],i===n-1?100-w/2:p[i+1]-w);
 return p}
// Riesige Zahlen kurz, sonst sprengt ein Witzbold das Schild
const kurzZahl=x=>{const a=Math.abs(x),e=[[1e12,'Bio.'],[1e9,'Mrd.']].find(y=>a>=y[0]);
 return a>=1e15?'über 999 Bio.':e?num(Math.round(x/e[0]*10)/10)+' '+e[1]:num(Number.isInteger(x)?x:+x.toPrecision(6))};
// Abstand in Worten: absolut und in Prozent
function daneben(v,a){
 if(v===a)return'Genau richtig!';
 const p=Math.abs(v/a-1)*100,z=p>9999?0:num(p<.1?+p.toPrecision(1):p<10?Math.round(p*10)/10:Math.round(p));
 return`${kurzZahl(Math.abs(+(v-a).toPrecision(12)))} zu ${v>a?'viel':'wenig'}, ${z?(v>a?'+':'−')+z:'>9’999'}\u00a0%`}
const grenzen=(a,b)=>{const r=x=>num(b<1.1||x<10?+x.toPrecision(b<1.1?4:2):Math.round(x));return[r(a/b),r(a*b)]};

// Baut die Szene. z: [{i, v, e}], ideen: pro Team [{n, v}]. Aufgedeckt wird danach mit den Klassen
function strahl(f,z,ideen){
 const da=z.filter(x=>!isNaN(x.v)).map(x=>({...x,x:strahlOrt(x.v,f.a,f.bust)})).sort((a,b)=>a.x-b.x),ohne=z.filter(x=>isNaN(x.v));
 // Bis vier Schilder passen in eine Reihe, sonst stehen sie abwechselnd über und unter dem Strahl
 const zwei=da.length>4,reihen=zwei?[da.filter((_,j)=>j%2===0),da.filter((_,j)=>j%2)]:[da],w=zwei?100/Math.max(4,reihen[0].length):25;
 const schild=x=>{const l=(ideen[x.i]||[]).filter(y=>!isNaN(y.v));
  return`<div class="zk" data-i="${x.i}" style="--c:${FARBEN[G.teams[x.i].f][0]};--l:${x.l.toFixed(2)}%">${av(x.i)}<b>${esc(G.teams[x.i].n)}</b><p class="zk-v">${kurzZahl(x.v)}</p><p class="zk-d">${daneben(x.v,f.a)}</p>${l.length>1?`<p class="zk-i">${l.map(y=>`${esc(y.n)} ${kurzZahl(y.v)}`).join(', ')}</p>`:''}<p class="zk-e">Einsatz ${x.e}</p></div>`};
 const reihe=(l,wo)=>{const p=legeAus(l.map(x=>x.x),w);let vor=0;l.forEach((x,j)=>{x.p=p[j];x.l=p[j]-w/2-vor;vor=p[j]+w/2});
  const linien=`<svg class="zl" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">${l.map(x=>`<path data-i="${x.i}" d="M${x.p} ${wo?10:0}L${x.x} ${wo?0:10}" stroke="${FARBEN[G.teams[x.i].f][0]}"/>`).join('')}</svg>`,s=`<div class="zr">${l.map(schild).join('')}</div>`;return wo?linien+s:s+linien};
 const oben=reihe(reihen[0],0),unten=zwei?reihe(reihen[1],1):'',links=50-(STRAHL.rand-50)/f.bust,[von,bis]=grenzen(f.a,f.bust);
 return`<div class="zst ${zwei?'voll':''}" style="--w:${w}%"><div class="zst-k"><p class="q">${esc(f.q)}</p><div class="zst-l"><p class="ans">?</p><p class="fact">${esc(f.unit||'')}</p></div></div>
 <div class="zst-f">${oben}<div class="za" style="--a:${links}%;--b:${STRAHL.rand}%"><i class="za-s"></i><span class="za-l"><b>Bust</b> unter ${von}</span><span class="za-o">sicher</span><span class="za-r"><b>Bust</b> über ${bis}</span><u></u>${da.map((x,j)=>`<i class="zp ${zwei&&j%2?'u':''}" data-i="${x.i}" style="--c:${FARBEN[G.teams[x.i].f][0]};--x:${x.x}%"></i>`).join('')}</div>${unten}</div>
 ${ohne.length?`<p class="zst-o">Nichts geschätzt: <b>${namen(ohne.map(x=>x.i))}</b></p>`:''}<p class="zst-h">${esc(f.fact||'')} <small>Quelle: ${esc(f.src||'')}</small></p></div>`}

/* Bust!: Auflösung. Zuerst die Lösung, dann alle Schätzungen von ganz daneben bis ganz nah, am Schluss die Gewinne */
async function bustAufloesen(f,z,ideen){
 const T=G.teams.length,teil=i=>$$(`.zst [data-i="${i}"]`),sag=(i,t)=>{const e=$(`.zk[data-i="${i}"] .zk-e`);if(e)e.innerHTML=t};
 buehne(strahl(f,z,ideen),'orange');Ton.musik(null);S.wirbel(1.4);await sleep(1500);
 S.auf();$('.zst-l').classList.add('reveal');$('.zst-l .ans').textContent=num(f.a);$('.za>u').textContent=num(f.a);$('.zst').classList.add('an');await sleep(1200);
 const faktor=x=>x.v>0?Math.max(x.v/f.a,f.a/x.v):Infinity,ok=z.filter(x=>!x.bust).sort((a,b)=>a.k-b.k),dauer=T>6?650:T>4?800:1050;
 let knall=true;
 for(const x of z.filter(x=>x.bust).sort((a,b)=>isNaN(b.v)-isNaN(a.v)||faktor(b)-faktor(a))){
  teil(x.i).forEach(e=>e.classList.add('da','bust'));const v=punkte(x.i,-x.e);stat(x.i,'bust');
  sag(x.i,v?`Einsatz ${x.e} <b>weg</b>`:'<b>Kostet nichts</b>');knall?S.bust():S.mies();await sleep(knall?1500:dauer);knall=false}
 for(const x of [...ok].reverse()){teil(x.i).forEach(e=>e.classList.add('da'));S.plopp();await sleep(x===ok[0]?dauer+350:dauer)}
 // Am nächsten dran gibt den doppelten Einsatz, ab vier Teams Platz zwei den einfachen. Gleich nah heisst gleicher Platz
 let rg=0;ok.forEach((x,j)=>{if(j&&x.k>ok[j-1].k)rg=j;const p=rg===0?x.e*2:rg===1&&T>3?x.e:0;
  if(p){teil(x.i).forEach(e=>e.classList.add('win'));sag(x.i,`Einsatz ${x.e}, <b>+${num(punkte(x.i,p))}</b>`)}else sag(x.i,`Einsatz ${x.e} bleibt`);
  if(rg===0)stat(x.i,'auge')});
 $('.zst').classList.add('fertig');if(ok.length){S.gut();konfetti(50)}}

/* Die Wand */
// Züge pro Spiel. Es sind immer mindestens so viele wie Teams, damit jedes einmal wählen kann
const wandZuege=()=>Math.max(N(8,12,16),G.teams.length);
// Kategorien, aus denen keine einzige Frage kam, gehen zurück in den Topf
function wandZurueck(cats){
 const D=ih()?DATEN18.wand:ig()?DATENG.wand:DATEN.wand,k=(ih()?'h_':ig()?'g_':'')+'wand',weg=new Set(cats.map(c=>D.indexOf(c)));
 used[k]=(used[k]||[]).filter(i=>!weg.has(i));store.set('used',used)}
/* Das gewählte Feld wächst aus der Wand heraus und zeigt Kategorie und Punkte, dann erst kommt die Frage.
   Die Tafel liegt über der Bühne (#sw), darunter bleibt die Wand stehen. dann() baut die Frage auf, sobald die Tafel weg ist */
async function feldZeigen(knopf,{t,cat,hint,p,doppelt},dann){
 const R=sw.getBoundingClientRect(),r=knopf.getBoundingClientRect(),e=document.createElement('div');e.className='wzeig';
 e.innerHTML=`<i></i><div><p class="wz-t" ${st(t)}>${av(t,'yes')}<span><b>${esc(G.teams[t].n)}</b> wählt</span></p><h2>${esc(cat)}</h2>${hint?`<p class="wz-h">${esc(hint)}</p>`:''}<p class="wz-p"><b>${num(p)}</b> Punkte</p></div>`;
 try{
  sw.append(e);
  if(!RUHIG.matches&&e.animate){
   const g=$('i',e).getBoundingClientRect(),von=`translate(${r.x-g.x}px,${r.y-g.y}px) scale(${r.width/g.width},${r.height/g.height})`;
   $('i',e).animate([{transform:von},{transform:'none'}],{duration:420/Math.min(speed,8),easing:'cubic-bezier(.3,1.25,.4,1)'});
   $('div',e).animate([{opacity:0,transform:'scale(.7)'},{opacity:0,transform:'scale(.7)',offset:.4},{opacity:1,transform:'none'}],{duration:480/Math.min(speed,8),easing:'ease-out'})}
  await sleep(1800);
  if(doppelt){e.classList.add('dj');$('.wz-t',e).innerHTML='<b>Doppel-Jeton!</b>';$('.wz-p',e).innerHTML=`<s>${num(p)}</s> <b>${num(p*2)}</b> Punkte`;S.fanfare();konfetti(40);H?.neu();await sleep(2000)}
  dann()}
 finally{e.remove()}}
