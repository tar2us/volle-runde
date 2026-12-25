// Finale: Kampf um die Krone. Alle steigen eine Treppe hoch, die Punkte des Abends geben Vorsprung.
// Vor jeder Frage wählt jedes Team, wie viele Stufen es riskiert. Oben wartet die Kronenfrage.
// Durchgerechnet mit vier Teams: Stur immer gleich viel zu riskieren bringt nichts, die Felder vor der Nase entscheiden mit
const KROSVG='<svg viewBox="0 0 100 70" aria-hidden="true"><path d="M8 62L2 14l26 20L50 4l22 30 26-20-6 48z" fill="#ffc93c" stroke="#2b0f1e" stroke-width="5" stroke-linejoin="round"/><circle cx="50" cy="46" r="7" fill="#e4264f"/><circle cx="26" cy="48" r="5" fill="#3b82f6"/><circle cx="74" cy="48" r="5" fill="#35b36b"/></svg>';
const KFELD={'🚀':['Rakete! Zwei Stufen hoch.',2],'🍌':['Ausgerutscht! Zwei Stufen runter.',-2],'🎁':['Ein Item für unterwegs.',0]};
// Falsch bei einer Stufe: stehen bleiben. Bei zwei: eine zurück. Bei drei: drei zurück
const KVERL=[0,1,3],KTIEF=3;// So viele Stufen unter den eigenen Start kann man fallen
// Die Treppe selbst: pos sind die Stufen der Teams, netz die tiefsten, auf die sie fallen können. Beides sowie feld gehört dem Aufrufer
function treppe(ST,feld,pos,netz){
 const x=k=>(k+.5)/(ST+1)*100,y=k=>7+k/ST*62,stelle=()=>{const auf={};pos.forEach((k,i)=>(auf[k]=auf[k]||[]).push(i));$$('.kf').forEach(e=>{const i=+e.dataset.i,l=auf[pos[i]],q=l.indexOf(i),n=l.length;e.style.left=`calc(${x(pos[i])}% + var(--u)*${((q-(n-1)/2)*(n>6?1.15:n>3?1.7:2.6)).toFixed(2)})`;e.style.bottom=`calc(${y(pos[i])}% + var(--u)*${n>6?(q%3)*2.1:(q%2)*.9})`;e.style.zIndex=10+q})};
 const html=()=>`<div class="treppe" style="--n:${ST+1}">${Array.from({length:ST+1},(_,k)=>`<i style="left:${k*100/(ST+1)}%;width:${100/(ST+1)}%;height:${y(k)}%" class="${k===ST?'top':''}"><b>${k||'Start'}</b>${feld[k]?`<u>${feld[k]}</u>`:''}</i>`).join('')}<div class="krn" style="left:${x(ST)}%">${KROSVG}</div>${G.teams.map((t,i)=>`<div class="kf" data-i="${i}" ${st(i)}>${av(i)}<span>${esc(t.n)}</span></div>`).join('')}</div>`;
 // Schritt für Schritt, damit man mitfiebern kann
 const gehe=async(i,n)=>{const e=$(`.kf[data-i="${i}"]`),d=Math.sign(n);for(let k=0;k<Math.abs(n);k++){const z=pos[i]+d;if(z<netz[i]||z>ST)break;pos[i]=z;e.classList.remove('hopp','sturz');void e.offsetWidth;e.classList.add(d>0?'hopp':'sturz');stelle();d>0?S.stufe(pos[i]):S.klick();await sleep(d>0?330:210)}e.classList.remove('hopp','sturz')};
 return{stelle,html,gehe}}
async function krone(){sichern();schlussNach=false;const T=G.teams.length,ST=N(13,16,19),MAX=N(7,9,11),hl=opt('hilfe');
 const p0=G.teams.map(t=>t.p),mn=Math.min(...p0),mxp=Math.max(...p0),sc=Math.max(mxp-mn,800,mxp*.4),pos=p0.map(p=>KTIEF+Math.round((p-mn)/sc*N(4,6,7))),feld={},netz=G.teams.map(()=>0),felder=opt('ev')>0;let banane=[];
 // Zu Beginn: zwei Bananen hintereinander als Sperre, Raketen nur unten, ein Geschenk dazwischen. Weitere Bananen legen die Teams
 if(felder){const b=8+(Math.random()*(ST-11)|0);feld[b]=feld[b+1]='🍌';banane=[b,b+1];const u=mix([4,5,6,7,8,9].filter(k=>!feld[k]));feld[u[0]]=feld[u[1]]='🚀';if(opt('items'))feld[u[2]]='🎁'}
 aktuell={n:'Finale',r:['Eure Punkte geben euch Vorsprung auf der Treppe.','Vor jeder Frage wählt ihr eine, zwei oder drei Stufen. Richtig: so viele hoch. Falsch: null, eine oder drei runter.',...(felder?['Felder zählen, wenn ihr darauf landet: 🚀 zwei hoch, 🍌 zwei runter, 🎁 ein Item. Drüberspringen geht.']:[]),...(felder&&hl?['Wer ganz hinten liegt, legt vor jeder Runde eine Banane.']:[]),'Beim gestörten Bild wird gebuzzert: Nur das erste richtige Team steigt.','Wer oben steht, bekommt die Kronenfrage. Richtig gewinnt den Abend, falsch wirft euch drei Stufen zurück.']};
 hud();$('#hud').hidden=true;$('#bSkip').hidden=$('#bRules').hidden=false;Ton.musik(null);let sieger=null,gestartet=false,r=0;
 const{html:trHtml,stelle:wo2,gehe}=treppe(ST,feld,pos,netz);
 const szene=(html,g='nacht')=>{buehne(`<div class="krone">${trHtml()}<div class="kp" id="kp2">${html}</div></div>`,g);wo2()};
 const tafelR=html=>{$('#kp2').innerHTML=html};
 const gesicht=(i,m)=>{const e=$(`.kf[data-i="${i}"] svg`);if(e)e.outerHTML=av(i,m)};
 // Eine Frage an alle. Liefert pro Team, ob es richtig lag
 const frage=async(h,kopf,art='quiz',wer=null)=>{let f,ri,bild=null,stop=null;const s=(hm=>hm&&G.teams.some((_,i)=>H.zahl(i)>1)?25:20)(mitH());
  if(art==='echt'){const e=zieh('echt',1)[0];f={cat:sp('echt').n,q:e.s,o:['Echt','Erfunden'],c:e.t?0:1,fact:e.fact}}
  else if(art==='bild'){const b=await bildFrage();if(b){f=b;bild=b.bild}else art='quiz'}
  if(!f){const q=zieh(ig()?'boss':'quiz',1,z=>z.h===h)[0];f=vier(q)}
  if(H)H.richtig=f.c;Ton.musik(kopf?'spannung':'tempo');tafelR(`${kopf||''}<div class="card klein"><p class="cat">${esc(f.cat)}</p><p class="q">${esc(f.q)}</p>${bild?'<canvas class="kbild" width="480" height="480"></canvas>':''}</div>`);await sleep(bild?500:900+f.q.length*26);if(bild)stop=stoerLauf($('.kbild'),bild,[mix(['pixel','kacheln','ringe','streifen'])[0]],s*1000*.8);
  $('#kp2').insertAdjacentHTML('beforeend',`<div class="kopt">${f.o.map((o,j)=>`<div data-j="${j}"><b>${j+1}</b><span>${esc(o)}</span><em></em></div>`).join('')}</div>${mitH()?bereit():''}`);S.auf();const w=G.teams.map(()=>null);
  if(mitH()){const k='kr'+nr();await handyRunde({sek:s,richtig:f.c,feld:i=>({art:'abcd',k,q:f.q,l:f.o,v:w[i]??-1}),an(i,m,fertig){if(fertig||m.t!=='abcd'||!f.o[m.v])return false;w[i]=m.v;return true}})}
  else(await alleWaehlen(f.o.map((_,j)=>String(j+1)),undefined,{sek:s})).forEach((j,i)=>w[i]=j);
  stop?.(true);Ton.musik(null);$('.bereit')?.remove();const O=$$('.kopt>div');w.forEach((j,i)=>j!==null&&$('em',O[j]).insertAdjacentHTML('beforeend',`<span class="pop" ${st(i)}>${av(i)}</span>`));S.jetons();await sleep(700);S.wirbel(kopf?2.7:1.4);await sleep(kopf?3000:1650);
  if(H)H.richtig=null;O.forEach((e,j)=>e.classList.add(j===f.c?'ri':'fa'));S.auf();const ok=w.map(j=>j===f.c);ok.forEach((v,i)=>{gesicht(i,v?'yes':'sad');if(v)stat(i,'ok')});await sleep(700);return ok};
 // Bildrunde: Wer das Bild erkennt, buzzert. Nur das erste richtige Team steigt, je früher desto höher. Falsch: zwei Stufen runter und raus
 const duell=async mu=>{const b=await bildFrage();if(!b)return false;const SEK=30,wert=()=>(t<11?3:t<21?2:1)*mu;let t=0,w=3*mu;const auf=()=>{stop(true);$('#clock')?.remove();S.auf();$('#kp2').insertAdjacentHTML('beforeend',`<div class="card reveal klein"><p class="ans">${esc(b.a)}</p></div>`)};
  tafelR(`<p class="pts"><span id="up">${w}</span> Stufen</p><canvas class="kbild gr" width="480" height="480"></canvas><p class="fact">Erkannt? Buzzern! Nur das erste richtige Team steigt.</p>`);const stop=stoerLauf($('.kbild'),b.bild,[mix(['pixel','kacheln','ringe','streifen'])[0]],27000);
  const raus=new Set(),s=await rateSchritt({sek:SEK,musik:'tempo',raus,auf:()=>{if(!$('#kp2 .reveal'))auf()},ans:b.a,ort:'#kp2',wert,einheit:n=>`${n} ${n===1?'Stufe':'Stufen'}`,lohn:()=>{},strafe:async i=>{gesicht(i,'sad');await sturz(i,2*mu);await feldPruefen([i])},tick(){t+=.1*speed;const q=wert();if(q!==w){w=q;$('#up').textContent=q;S.tick()}}});
  if(!$('#kp2 .reveal'))auf();if(s?.t!==undefined){gesicht(s.t,'yes');await gehe(s.t,s.w);await feldPruefen([s.t])}else S.staunen();await sleep(900);return true};
 // Felder wirken beim Landen, höchstens eines pro Zug. Eine Banane bleibt liegen, bis jemand darauf ausrutscht
 let vorher=[];const feldPruefen=async l=>{for(const i of l){const z=feld[pos[i]];if(!z||pos[i]===ST||pos[i]===vorher[i])continue;const k=pos[i];S.auf();const u=$$('.treppe>i')[k]?.querySelector('u');u?.classList.add('jub');toast(`${G.teams[i].n}: ${KFELD[z][0]}`);await sleep(900);delete feld[k];banane=banane.filter(x=>x!==k);u?.remove();if(z==='🎁')gibItem(i);else if(KFELD[z][1]<0)await sturz(i,2);else await gehe(i,2)}};
 // Das hinterste Team legt eine Banane. Bei Gleichstand entscheidet das Los
 const legen=async()=>{const m=Math.min(...pos),i=mix(pos.map((k,j)=>k===m?j:-1).filter(j=>j>=0))[0],frei=[...Array(ST-1).keys()].map(k=>k+1).filter(k=>k>m&&!feld[k]&&!pos.includes(k));if(!frei.length)return;
  tafelR(`<h2>${esc(G.teams[i].n)} legt eine Banane</h2><p class="fact">${hDa(i)?'Wählt am Handy eine freie Stufe.':'Klickt auf eine freie Stufe.'} Wer darauf landet, rutscht zwei Stufen runter. Drüberspringen geht.</p>`);const T1=$$('.treppe>i');frei.forEach(k=>T1[k].classList.add('frei'));
  const wo=await P((res,off)=>{const u=uhr(15,()=>res(null),'#kp2');off(()=>u.weg());const tr=$('.treppe');tr.onclick=e=>{const k=T1.findIndex(x=>x.contains(e.target));if(frei.includes(k))res(k)};off(()=>tr.onclick=null);
   if(H){const k='kb'+nr();H.spiel={feld:j=>j===i?{art:'liste',sp:1,k,q:'Wohin mit der Banane? 🍌',l:frei.map(x=>({t:'Stufe '+x,s:pos.map((q,y)=>y!==i&&x>q&&x-q<4?`${x-q} vor ${G.teams[y].n}`:'').filter(Boolean).slice(0,2).join(', ')})),v:-1}:{art:'schau',sp:1,t:`${G.teams[i].n} legt eine Banane`,s:'Merkt euch, wo sie liegt.'},an(j,x){if(j===i&&x.t==='liste'&&frei[x.v]!==undefined)res(frei[x.v])}};H.neu();off(()=>{H.spiel=null;H.neu()})}
   const c=$('#ctl');c.innerHTML='<button class="b">Keine Banane</button>';c.firstChild.onclick=()=>res(null);off(()=>c.innerHTML='')});
  T1.forEach(x=>x.classList.remove('frei'));if(wo===null)return;feld[wo]='🍌';banane.push(wo);if(banane.length>5)delete feld[banane.shift()];S.plopp()};
 const kronenFrage=async kand=>{for(let v=0;v<3;v++){document.body.classList.add('kronzeit');Ton.musik(null);$('.krn')?.classList.add('gross');S.fanfare();
   tafelR(`<div class="kron2">${KROSVG}<h2>Kronenfrage für ${namen(kand)}</h2><p class="fact">Richtig: Der Abend gehört euch. Falsch: drei Stufen runter.<br>${kand.length<T?'Alle anderen antworten mit. Wer richtig liegt, steigt zwei Stufen.':''}</p></div>`);await weiter('Kronenfrage zeigen');
   const hz=setInterval(()=>!offen()&&S.herz(),950/speed);let ok;try{ok=await frage(v?3:2,`<p class="cat kz">Kronenfrage für ${namen(kand)}</p>`)}finally{clearInterval(hz);document.body.classList.remove('kronzeit')}
   const gut=kand.filter(i=>ok[i]);if(gut.length===1)return gut[0];
   if(gut.length>1){if(v===2)return gut.sort((a,b)=>G.teams[b].p-G.teams[a].p)[0];add('<p class="pts pop">Beide richtig! Noch eine Frage.</p>');kand=gut;await kleinWeiter();continue}
   S.bust();add(`<p class="pts pop">Knapp daneben. ${kand.length>1?'Alle fallen':'Es geht'} drei Stufen runter!</p>`);for(const i of kand)await sturz(i,3);for(let i=0;i<T;i++)if(!kand.includes(i)&&ok[i])await gehe(i,2);
   const neu=pos.map((k,i)=>k===ST?i:-1).filter(i=>i>=0);await kleinWeiter();if(!neu.length)return null;kand=neu}return null};
 const sturz=async(i,n)=>{const f=G.teams[i].fx||{};if(f.schild&&n>0){delete f.schild;badges();S.ding();toast(`Schutzschild! ${G.teams[i].n} bleibt stehen.`);return}await gehe(i,-n)};
 // Nach jeder Runde: Steht jemand oben, kommt die Kronenfrage. Liefert false, wenn der Abend entschieden ist
 const rundeAus=async letzte=>{await sleep(500);let kand=pos.map((k,i)=>k===ST?i:-1).filter(i=>i>=0);if(!kand.length&&letzte){const m=Math.max(...pos);kand=pos.map((k,i)=>k===m?i:-1).filter(i=>i>=0)}
  if(!kand.length){await kleinWeiter('Nächste Runde');return true}
  await kleinWeiter('Weiter',5);sieger=await kronenFrage(kand);if(sieger===null&&letzte){const m=Math.max(...pos);sieger=pos.map((k,i)=>k===m?i:-1).filter(i=>i>=0).sort((a,b)=>G.teams[b].p-G.teams[a].p)[0]}return sieger===null};
 try{spielM=modus==='heiss'?'normal':modus;imFinale=true;
  szene(`<h2>${tx('Kampf um die Krone','Kampf um die Krone','Der letzte Boss: die Treppe')}</h2><ul class="klist"><li>Eure Punkte geben euch <b>Vorsprung</b>.</li><li>Vor jeder Frage wählt ihr <b>eine, zwei oder drei Stufen</b>. Falsch kostet null, eine oder drei.</li>${felder?`<li>Wer auf 🍌 landet, rutscht zwei runter. 🚀 heisst zwei hoch. <b>Drüberspringen geht.</b></li>`:''}${felder&&hl?'<li>Wer <b>ganz hinten</b> liegt, legt vor jeder Runde eine Banane.</li>':''}<li>Oben wartet die <b>Kronenfrage</b>. Wer sie richtig hat, gewinnt den Abend.</li>${hl>1?'<li>Und hinten gibt es <b>Rückenwind</b>.</li>':''}</ul>`);
  // Alle starten unten und steigen ihren Vorsprung hoch
  const ziel=[...pos];pos.fill(KTIEF);wo2();S.fanfare();await sleep(1500);for(const i of ziel.map((_,i)=>i).sort((a,b)=>ziel[a]-ziel[b]))if(ziel[i]>KTIEF){await gehe(i,ziel[i]-KTIEF);await sleep(150)}ziel.forEach((k,i)=>netz[i]=k-KTIEF);await weiter('Los gehts',opt('auto')?opt('auto')+4:0);gestartet=true;
  for(r=1;sieger===null;r++){const letzte=r>=MAX,mu=letzte?2:1,hinten=Math.max(...pos)-Math.min(...pos)>=3&&hl>1?pos.map((k,i)=>k===Math.min(...pos)?i:-1).filter(i=>i>=0):[],art=r%3===0?'bild':r%4===2?'echt':'quiz',e=G.teams.map(()=>1);wo(`Finale, Runde ${r} von höchstens ${MAX}`);vorher=[...pos];
   if(felder&&hl&&r>1){szene('','nacht');Ton.musik('lounge');await legen()}
   if(art==='bild'){szene('','nacht');if(await duell(mu)){if(await rundeAus(letzte))continue;break}}
   szene(`<p class="cat">${letzte?'Letzte Runde, alles zählt doppelt!':'Runde '+r}</p><h2>Wie viel riskiert ihr?</h2><div class="risk"><div><b>${mu}</b>${mu>1?'Stufen':'Stufe'}<small>falsch: stehen bleiben</small></div><div><b>${2*mu}</b>Stufen<small>falsch: ${mu} zurück</small></div><div><b>${3*mu}</b>Stufen<small>falsch: ${3*mu} zurück</small></div></div><p class="fact">${{bild:'Gleich kommt ein gestörtes Bild.',echt:'Gleich heisst es: echt oder erfunden?',quiz:'Gleich kommt eine Frage mit vier Antworten.'}[art]}${hinten.length?` <b>Rückenwind für ${namen(hinten)}:</b> eine Stufe extra.`:''}</p>${mitH()?bereit():''}`,['nacht','beere','petrol'][r%3]);Ton.musik('denk');
   if(mitH()){const k='ke'+nr(),w=G.teams.map(()=>-1);await handyRunde({sek:25,l:'Einsätze stehen',feld:i=>({art:'liste',k,q:'Wie viele Stufen riskiert ihr?',l:[1,2,3].map(z=>{const hoch=Math.min(ST,pos[i]+z*mu+(hinten.includes(i)?1:0)),tief=Math.max(netz[i],pos[i]-KVERL[z-1]*mu),st=k=>`${k===ST?'👑 oben':'Stufe '+k}${k!==pos[i]&&feld[k]?' '+feld[k]:''}`;return{t:`${z*mu} ${z*mu>1?'Stufen':'Stufe'}`,s:`richtig: ${st(hoch)}, falsch: ${tief===pos[i]?'stehen bleiben':st(tief)}`}}),v:w[i]}),an(i,m,f){if(f||m.t!=='liste'||![0,1,2].includes(m.v))return false;w[i]=m.v;e[i]=m.v+1;return true}})}
   else(await alleWaehlen(['1','2','3'].map(z=>z*mu+' '),'Einsätze stehen',{sek:20})).forEach((z,i)=>{if(z!==null)e[i]=z+1});
   $$('.kf').forEach(f=>{const i=+f.dataset.i;f.insertAdjacentHTML('beforeend',`<u class="ein">${e[i]*mu}</u>`)});S.jetons();
   const ok=await frage(r<3?1:r<6?2:3,'',art);const nach=pos.map((_,i)=>i).sort((a,b)=>pos[a]-pos[b]);
   for(const i of nach.filter(i=>!ok[i]))if(e[i]>1)await sturz(i,KVERL[e[i]-1]*mu);
   for(const i of nach.filter(i=>ok[i])){const b=hinten.includes(i)?1:0;if(b)toast(`Rückenwind für ${G.teams[i].n}!`);await gehe(i,e[i]*mu+b);await sleep(180)}
   await feldPruefen(nach);if(!await rundeAus(letzte))break}
  // Krönung
  pos[sieger]=ST;szene(`<div class="kron2">${KROSVG}<h1>${esc(G.teams[sieger].n)}</h1><p class="pts">trägt die Krone!</p></div>`,'gelb');gesicht(sieger,'yes');$(`.kf[data-i="${sieger}"]`).classList.add('koenig');$('.krn').classList.add('auf');S.fanfare();S.jubel(4);konfetti(220);jetonRegen(60);stat(sieger,'krone');await sleep(1500);await weiter('Zur Siegerehrung',opt('auto')?8:0)}
 catch(e){if(e!==ABBR){console.error(e);fehler=e}}
 // Rangliste des Abends: Krone, dann Stufe, dann Punkte
 if(gestartet){const l=pos.map((_,i)=>i).sort((a,b)=>(b===sieger)-(a===sieger)||pos[b]-pos[a]||G.teams[b].p-G.teams[a].p);G.platz=l}
 document.body.classList.remove('kronzeit');keyH.clear();DR.clear();if(H)H.geheim=H.text=H.spiel=H.solo=H.richtig=H.schaetz=H.laut=null;cdAkt?.();pausiert=false;buzzLive=false;delete G.sicher;imFinale=wechsel=false;spielM=neuMalen=null;$('#ctl').innerHTML='';save();await ehrung()}
