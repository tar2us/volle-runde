// Finale: Kampf um die Krone. Alle steigen eine Treppe hoch, die Punkte des Abends geben Vorsprung.
// Vor jeder Frage wählt jedes Team, wie viele Stufen es riskiert. Oben wartet die Kronenfrage.
// Nach jeder Frage zählt auch das Tempo: Das schnellste richtige Team fliegt mit der Rakete, das langsamste rutscht auf der Banane aus.
// Durchgerechnet mit vier Teams und 40’000 Finalen: Wer den Einsatz dem Thema anpasst, gewinnt 1.10-mal so oft wie im Schnitt, stur eins 0.87,
// stur zwei 0.99, stur drei 1.04. Das gilt nur, solange die Fragen schwer genug sind, denn wer mehr als zwei von drei Fragen weiss, fährt mit
// drei Stufen immer am besten. Weil Raketen und Felder das Finale beschleunigen, hat die Treppe zwei Stufen mehr als früher (gleich viele Runden)
const KFELD={rakete:['Rakete! Zwei Stufen hoch.',2],banane:['Ausgerutscht! Zwei Stufen runter.',-2],geschenk:['Ein Item für unterwegs.',0]};
// Falsch bei einer Stufe: stehen bleiben. Bei zwei: eine zurück. Bei drei: drei zurück
const KVERL=[0,1,3],KTIEF=1,KNETZ=3,KNACH=5;// Hier startet das hinterste Team, und so viele Stufen unter den eigenen Start kann man fallen. KNACH: Sekunden zum Antippen nach der Zeittaste
// Wer bekommt Rakete und Banane? zeit ist null, wenn keine Antwort kam.
// Rakete: das schnellste Team, das richtig lag, sonst würde blindes Tippen belohnt. Banane: das langsamste, gleich ob richtig oder falsch.
// Wer nicht antwortet, rutscht immer aus, auch wenn es mehrere sind, und dann sonst niemand: Nichtstun ist nie besser als Raten.
// Die Rakete schlägt die Banane (zuletzt, aber als einziges Team richtig). Zu zweit wäre «zuletzt» nur ein anderes Wort für «nicht zuerst»,
// und jede Runde ginge vier Stufen auseinander. Darum rutscht dort nur aus, wer zuletzt war und falsch lag
function tempoLohn(ok,zeit){
 const da=ok.map((_,i)=>i).filter(i=>zeit[i]!==null).sort((a,b)=>zeit[a]-zeit[b]),stumm=ok.map((_,i)=>i).filter(i=>zeit[i]===null);
 const rakete=da.find(i=>ok[i])??null,l=da.at(-1),frei=l===undefined||stumm.length?'':l===rakete?'einzig':ok.length===2&&ok[l]?'zwei':'';
 return{rakete,banane:stumm.length?stumm:l===undefined||frei?[]:[l],stumm:stumm.length>0,frei,letzter:l??null}}
// Läuft in Spielzeit und steht still, solange ein Fenster offen ist
function stoppuhr(){let t0=performance.now(),l=t0;const iv=setInterval(()=>{const j=performance.now();if(offen())t0+=j-l;l=j},50);
 return{get s(){return(performance.now()-t0)*speed/1000},weg(){clearInterval(iv)}}}
const sekT=z=>z===null?'keine Antwort':z.toFixed(1)+' s';
// Wie lange die Antwort vom Handy hierher unterwegs war, in Sekunden Spielzeit. Wird abgezogen, damit langsames WLAN keine Rakete kostet.
// Gemessen in verzug.js: m.z ist die Uhr des Handys beim Antippen. Ohne Messung und bei mehreren Handys im Team gilt die Ankunft
const laufzeit=(id,m)=>typeof Verzug==='undefined'||!m?0:Verzug.netz(id,m.z)*speed/1000;
// Teams ohne Handy teilen sich eine Maus. Damit nicht zählt, wer sie zuerst erwischt, stoppt ihre Taste die Zeit. Danach müssen sie innert
// fünf Sekunden antippen, sonst gilt der Klick. Wer hinter anderen ansteht, dessen fünf Sekunden beginnen erst, wenn die dran waren
function zeitTasten(zeit,u){
 const el=$$('#ein .vote').at(-1),leiste=$('#leiste'),taste=[],klick=[],wahl=[];if(!el)return()=>{};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;const i=+b.dataset.t,o=+b.dataset.o,j=u.s;
  if(hDa(i)){if(wahl[i]!==o||H.zahl(i)>1)zeit[i]=j;wahl[i]=o;return}
  if(wahl[i]===o)return;
  const vor=taste.map((t,k)=>t<taste[i]?klick[k]??0:0),frei=Math.max(taste[i]??0,...vor.filter(Boolean));
  zeit[i]=wahl[i]===undefined&&taste[i]!==undefined&&j-frei<=KNACH?taste[i]:j;klick[i]??=j;wahl[i]=o});
 const aus=ohneHandy()?onKey((e,inp)=>{if(inp||e.repeat)return;const i=G.teams.findIndex(t=>t.k.toLowerCase()===e.key.toLowerCase());
  if(i<0||hDa(i)||taste[i]!==undefined||wahl[i]!==undefined)return;e.preventDefault();taste[i]=u.s;S.buzz(G.teams[i].f);tm(i).classList.add('steht');const k=$('.key',tm(i));if(k)k.textContent=sekT(taste[i])}):null;
 if(aus){leiste.classList.add('tempo');hinweis(`Ohne Handy: Eure Taste stoppt die Zeit. Dann innert ${KNACH} Sekunden verdeckt antippen.`)}
 return()=>{aus?.();leiste.classList.remove('tempo');G.teams.forEach((t,i)=>{const e=tm(i);if(!e)return;e.classList.remove('steht');const k=$('.key',e);if(k)k.textContent=t.k})}}
// Drei Kategorien mit schweren Fragen, möglichst mit ungespielten und nie mit abgewählten Themen, solange es andere gibt
function schwereKats(weg=new Set(),n=3){
 const k=ig()?'boss':'quiz',alle=ig()?DATENG.boss:DATEN.quiz,alt=new Set(used[(ig()?'g_':'')+k]||[]),aus=ig()?[]:opt('themaus'),l=[];
 const s=alle.map((x,i)=>({x,i})).filter(({x})=>x.h===3),an=s.filter(({x})=>!aus.length||x.th&&!aus.includes(x.th));
 for(const topf of[an.filter(({x,i})=>!alt.has(i)&&!weg.has(x.cat)),an.filter(({x})=>!weg.has(x.cat)),an,s])
  for(const c of mix([...new Set(topf.map(({x})=>x.cat))]))if(l.length<n&&!l.includes(c))l.push(c);
 return l}
// zieh0 statt zieh: Die Einstellung «Schwierigkeit» gilt hier nicht, die Kronenfrage ist immer schwer
const schwereFrage=c=>zieh0(ig()?'boss':'quiz',1,x=>x.h===3&&x.cat===c)[0];
// Die Schrift so gross wie möglich: kleiner wird sie erst, wenn die Tafel sonst auf den Figuren oder auf der Treppe steht
function kpPasst(){const k=$('#kp2');if(!k)return;const R=k.getBoundingClientRect();let z=1;k.style.setProperty('--z',1);if(innerWidth<761||!R.width)return;
 const hoehe=kpGrenze(R);for(;z>.62;z-=.04){k.style.setProperty('--z',z.toFixed(2));if(k.lastElementChild&&kpUnten(k)<=hoehe)break}}
const kpUnten=k=>Math.max(...[...k.children].filter(e=>!e.hidden).map(e=>e.getBoundingClientRect().bottom)),
 kpGrenze=R=>Math.min(...$$('.treppe>i,.treppe>.kf').map(e=>[e,e.getBoundingClientRect()]).filter(([,q])=>q.left<R.right-8).map(([,q])=>q.top))-6;
/* Bewegung im normalen Look, auch für Rad, Rangliste und Siegerehrung in start.js. Das CSS dazu steht in finale.css */
const normalLook=()=>lookJetzt()==='studio';
// Die Krone als Zeichnung, damit sie gross scharf bleibt. Dieselbe Form wie das Symbol
const kroneSvg=(()=>{const T='#2b0f1e',K='M14 88L6 32Q6 26 12 29L36 50L55 13Q60 6 65 13L84 50L108 29Q114 26 114 32L106 88z',B='M20 84h80q8 0 8 8v7q0 8-8 8H20q-8 0-8-8v-7q0-8 8-8z',o=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,f=(d,c)=>`<path d="${d}" fill="${c}"/>`,s=(d,w)=>`<path d="${d}" stroke="#fff" stroke-width="${w}" stroke-linecap="round" fill="none"/>`,
 rand=`<path d="${K}${B}"/>${o(60,11,9,T)}${o(9,29,7,T)}${o(111,29,7,T)}`,
 z=`<g fill="${T}" stroke="${T}" stroke-width="9" stroke-linejoin="round">${rand}<g transform="translate(0 4)">${rand}</g></g>${f(K,'#ffc93c')}${f('M108 29Q114 26 114 32L106 88H86Q101 62 102 34zM57 11Q62 7 65 13L84 50L72 61Q71 36 57 11zM12 29L36 50L28 60Q21 42 9 29z','#ef9a1f')}${f(B,'#ffc93c')}${f('M12 98h96v1q0 8-8 8H20q-8 0-8-8z','#ef9a1f')}${f('M13 83h94v4.500H13z',T)}${o(60,11,9,'#e4264f')}${o(9,29,7,'#ff9fb8')}${o(111,29,7,'#ff9fb8')}${f('M60 53L71 66L60 79L49 66z','#e4264f')}${f('M60 53L71 66H60zM60 79L71 66H60z','#b0143a')}${o(31,70,5,'#128089')}${o(89,70,5,'#128089')}${s('M22 94h15',5)}${s('M53 27l-7 14',5)}`;
 return()=>`<svg viewBox="0 0 120 120" class="krz" aria-hidden="true">${z}</svg>`})();
// Titel, der Buchstabe für Buchstabe hereinspringt. t ist roher Text, v die Verzögerung, m die Zeit vom ersten bis zum letzten Buchstaben. Wörter brechen nicht um
const lettern=(t,v=0,m=260)=>{if(!normalLook())return esc(t);const n=[...t].length,q=Math.min(24,m/n);let i=0;return`<span class="lett">${t.split(' ').map(w=>`<i>${[...w].map(c=>`<b style="--v:${Math.round(v+q*i++)}ms">${esc(c)}</b>`).join('')}</i>`).join(' ')}</span>`};
// Die Treppe selbst: pos sind die Stufen der Teams, netz die tiefsten, auf die sie fallen können. Beides sowie feld gehört dem Aufrufer
function treppe(ST,feld,pos,netz){
 const x=k=>(k+.5)/(ST+1)*100,y=k=>8+k/ST*48,fb=pos.length>6?6:pos.length>4?7:pos.length>3?8:9.5,stelle=()=>{const auf={};pos.forEach((k,i)=>{const e=$('.sc',tm(i));if(e)e.textContent=k?k===ST?'Oben':'Stufe '+k:'Start'});pos.forEach((k,i)=>(auf[k]=auf[k]||[]).push(i));$$('.kf').forEach(e=>{const i=+e.dataset.i,l=auf[pos[i]],q=l.indexOf(i),n=l.length,m=fb/5.4;e.style.left=`calc(${x(pos[i])}% + var(--u)*${((q-(n-1)/2)*(n>6?1.15:n>3?1.7:2.6)*m).toFixed(2)})`;e.style.bottom=`calc(${y(pos[i])}% + var(--u)*${n>6?(q%3)*2.1:(q%2)*.9})`;e.style.zIndex=10+q})};
 const htmlA=()=>`<div class="treppe" style="--n:${ST+1};--fb:${fb}">${Array.from({length:ST+1},(_,k)=>`<i style="left:${k*100/(ST+1)}%;width:${100/(ST+1)}%;height:${y(k)}%" class="${k===ST?'top':k<3?'tief':''}"><b>${k||'Start'}</b>${feld[k]?`<u>${sy(feld[k])}</u>`:''}</i>`).join('')}<div class="krn" style="left:${x(ST)}%">${symB("krone")}</div>${G.teams.map((t,i)=>`<div class="kf" data-i="${i}" ${st(i)}>${av(i)}<span>${esc(t.n)}</span></div>`).join('')}</div>`;
 // Schritt für Schritt, damit man mitfiebern kann
 const geheA=async(i,n)=>{const e=$(`.kf[data-i="${i}"]`),d=Math.sign(n);for(let k=0;k<Math.abs(n);k++){const z=pos[i]+d;if(z<netz[i]||z>ST)break;pos[i]=z;e.classList.remove('hopp','sturz');void e.offsetWidth;e.classList.add(d>0?'hopp':'sturz');stelle();d>0?S.stufe(pos[i]):S.klick();await sleep(d>0?330:210)}e.classList.remove('hopp','sturz')};
 const B=treppeB(ST,feld,pos,netz,{x,y,stelle,fb}),lebt=i=>!RUHIG.matches&&!!$(`.kf[data-i="${i}"] .kfw`);
 // Im normalen Look ist die Treppe ein Bühnenbild. Gewechselt wird der Look auch mitten im Spiel, darum entscheidet, was gerade dasteht
 return{stelle,html:()=>normalLook()?B.html():htmlA(),gehe:(i,n)=>(lebt(i)?B.gehe:geheA)(i,n),...Object.fromEntries(['treffer','fang','reagiere','kroenen'].map(k=>[k,(i,...a)=>{if(lebt(i))B[k](i,...a)}]))}}
// Die Treppe im normalen Look: Kreise in den Farben des Studios, Stufen, die nach oben heisser werden, und Figuren aus Gummi
// Aufbau einer Figur: kf steht auf der Stufe, kfw fliegt den Bogen, kfq staucht und streckt, das svg dreht sich
function treppeB(ST,feld,pos,netz,{x,y,stelle,fb}){
 const mischt=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
 const gesehen={};let erst=true,wo=0;
 const html=()=>{const l=`<div class="treppe tst ${erst?'neu':''} ${Math.max(...pos)>=ST-3?'nah':''}" style="--n:${ST+1};--fb:${fb}">${Array.from({length:ST+1},(_,k)=>{const f=k===ST?'#ffc93c':mischt('#7d1645','#e4264f',k/ST);return`<i style="left:${k*100/(ST+1)}%;width:${100/(ST+1)}%;height:${y(k)}%;--k:${k};--sf:${f};--ss:${k===ST?'#ef9a1f':mischt(f,'#2b0f1e',.24)}" class="${k===ST?'top':k<3?'tief':''}"><b>${k||'Start'}</b>${feld[k]?`<u class="${gesehen[k]===feld[k]?'':'frisch'}">${sy(feld[k])}</u>`:''}</i>`}).join('')}<div class="krn" style="left:${x(ST)}%">${kroneSvg()}<svg class="krfunk" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0Q22 18 40 20Q22 22 20 40Q18 22 0 20Q18 18 20 0z" fill="#fff7ea"/></svg></div>${G.teams.map((t,i)=>`<div class="kf" data-i="${i}" ${st(i).replace('="',`="--j:${i};`)}><s class="kfs"></s><div class="kfw"><div class="kfq"><s class="kfr">${sy('rakete')}</s>${av(i)}</div><span>${esc(t.n)}</span></div></div>`).join('')}<div class="tdeko tbild" style="--x:${x(ST)}%">${[42,33,25.500,19.500,14,8.800].map((r,k)=>`<s style="--r:${r};--k:${k}"></s>`).join('')}</div><s class="tdeko tspr" data-s="banane">${sy('banane')}</s><s class="tdeko tspr" data-s="geschenk">${sy('geschenk')}</s>${'<s class="tdeko wolke"></s>'.repeat(10)}${['#ffc93c','#ff9fb8','#e4264f','#fff7ea','#128089','#ff9440'].map(c=>`<s class="tdeko schnipsel" style="background:${c}"></s>`).join('')}</div>`;erst=false;for(let k=0;k<=ST;k++)gesehen[k]=feld[k];return l};
 const kf=i=>$(`.kf[data-i="${i}"]`),einh=()=>parseFloat(getComputedStyle($('.tspr')).fontSize)/3.2||10,teil=e=>[$('.kfw',e),$('.kfq',e),$('.kfq>svg',e)],zeig=(e,f,ms,o)=>e?.animate(f,{duration:ms/speed,...o,...(o?.delay?{delay:o.delay/speed}:{})}),px=v=>v.toFixed(1)+'px';
 // Bogen vom alten Platz (dx, dy) zum neuen, h hoch. Am Anfang a und am Ende b steht die Figur und staucht sich
 const bogen=(dx,dy,h,{a=.12,b=.08,fall=1,zug=1}={})=>Array.from({length:17},(_,q)=>{const p=Math.min(1,Math.max(0,(q/16-a)/(1-a-b)))**zug;return{transform:`translate(${px(dx*(1-p))},${px(dy*(1-p**fall)-h*4*p*(1-p))})`}});
 const staub=(e,u,{n=4,w=2.1,delay=0,x:vx=0}={})=>{const l=$$('.wolke',e.parentNode),X=e.offsetLeft+e.offsetWidth/2+vx,Y=e.offsetTop+e.offsetHeight-u*.2;for(let q=0;q<n;q++){const s=l[wo++%l.length];if(!s)return;const r=q%2?1:-1,m=(.7+Math.random()*.7)*w*u*r*(q<2?1:.55),h=-(.3+Math.random()*.9)*u*(q<2?.6:1.3);s.style.left=px(X);s.style.top=px(Y);zeig(s,[{transform:'translate(-50%,-50%) scale(.3)'},{transform:`translate(-50%,-50%) translate(${px(m*.8)},${px(h*.8)}) scale(${(.75+Math.random()*.4).toFixed(2)})`,offset:.35},{transform:`translate(-50%,-50%) translate(${px(m)},${px(h)}) scale(0)`}],360,{delay,easing:'ease-out'})}};
 const gibNach=(k,delay)=>zeig($$('.treppe>i')[k],[{transform:'none'},{transform:'scaleY(.965)',offset:.3},{transform:'scaleY(1.012)',offset:.65},{transform:'none'}],260,{delay});
 const federn=(Q,s=1,delay=0)=>zeig(Q,[{transform:`scale(${1+.26*s},${1-.28*s})`},{transform:`scale(${1-.1*s},${1+.13*s})`,offset:.36},{transform:`scale(${1+.05*s},${1-.05*s})`,offset:.68},{transform:'none'}],320,{delay,easing:'ease-out'});
 // Von der Banane oder der Rakete: hängt die Figur noch in der Luft, kommt sie zurück auf ihre Stufe
 const loesen=e=>{const h=e.hang;e.hang=null;e.anim?.forEach(a=>a.cancel());e.anim=null;return h};
 const fang=i=>{const e=kf(i),[W,Q,F]=teil(e),h=loesen(e);if(!h)return;zeig(W,[{transform:`translate(${px(h.x)},${px(h.y)})`},{transform:'none'}],220,{easing:'cubic-bezier(.5,0,.9,.6)'});zeig(F,[{transform:`rotate(${h.r}deg)`},{transform:'none'}],220);federn(Q,1,210);staub(e,einh(),{delay:200})};
 const gehe=async(i,n)=>{const e=kf(i),[W,Q,F]=teil(e),d=Math.sign(n),u=einh(),rakete=d>0&&e.hang?.rakete;let h=null,ging=false;
  const ein=$(':scope>.ein',e);if(ein)W.append(ein);
  // Platz wechseln ohne Übergang, zurück kommt der Weg vom alten zum neuen
  const zieh=z=>{const a=[e.offsetLeft,e.offsetTop];pos[i]=z;e.style.transition='none';stelle();const w=[a[0]-e.offsetLeft,a[1]-e.offsetTop];e.style.transition='';return w};
  e.classList.add(d>0?'hopp':'sturz');
  if(rakete){const v=pos[i],z=Math.min(ST,v+n),m=z-v;if(m>0){h=loesen(e);ging=true;const[dx,dy]=zieh(z),ms=m*330,R=$('.kfr',e);zeig(W,bogen(dx+h.x,dy+h.y,u*6,{a:0,b:.08,zug:1.5}),ms);zeig(Q,[{transform:'none'},{transform:'scale(.9,1.14) rotate(16deg)',offset:.25},{transform:'rotate(42deg)',offset:.55},{transform:'scale(.94,1.08) rotate(14deg)',offset:.86},{transform:'none'}],ms);zeig(R,[{opacity:1,transform:'none'},{opacity:1,transform:'none',offset:.8},{opacity:1,transform:'translateY(60%) rotate(80deg) scale(.6)',offset:.99},{opacity:0,transform:'translateY(90%) rotate(120deg) scale(0)'}],ms+140);federn(Q,1.2,ms-10);staub(e,u,{n:5,w:3,delay:ms-30});gibNach(z,ms-40);for(let k=0;k<m;k++){staub(e,u,{n:2,w:1,delay:60+k*330,x:dx*(1-(k+.3)/m)*.9});S.stufe(v+k+1);await sleep(330)}}}
  else for(let k=0;k<Math.abs(n);k++){const z=pos[i]+d;if(z<netz[i]||z>ST)break;h=k?null:loesen(e);ging=true;const[dx,dy]=zieh(z),letzt=k===Math.abs(n)-1||z+d<netz[i]||z+d>ST;
   if(d>0){zeig(W,bogen(dx,dy,u*(2.6+Math.min(2,k*.7))),330);zeig($('.kfs',e),[{transform:'scale(.1)'},{transform:'scale(.45)',offset:.5},{transform:'none'}],330);zeig(Q,[{transform:k?'scale(1.12,.86)':'none'},{transform:'scale(1.14,.82)',offset:.08},{transform:'scale(.84,1.2) rotate(12deg)',offset:.22},{transform:'scale(.97,1.04) rotate(5deg)',offset:.52},{transform:'scale(.88,1.15) rotate(-6deg)',offset:.9},{transform:letzt?'scale(1.24,.74)':'scale(1.12,.86)'}],330);if(letzt)federn(Q,1.05,325);staub(e,u,{n:letzt?4:2,delay:285});gibNach(z,280);S.stufe(z)}
   else{const s=h||{x:0,y:0,r:0};zeig(W,bogen(dx+s.x,dy+s.y,h?0:u*1.5,{a:0,b:.06,fall:1.7}),210);zeig(F,[{transform:`rotate(${s.r}deg)`},{transform:'rotate(-360deg)'}],210);zeig(Q,[{transform:'none'},{transform:'scale(1.16,.84)',offset:.93},{transform:'none'}],210);staub(e,u,{n:2,w:1.4,delay:190});gibNach(z,190);if(letzt){federn(Q,1.3,205);zeig(F,[{transform:'none'},{transform:'rotate(-15deg)',offset:.25},{transform:'rotate(10deg)',offset:.55},{transform:'rotate(-4deg)',offset:.8},{transform:'none'}],420,{delay:215});staub(e,u,{n:4,w:2.6,delay:205})}S.klick()}
   await sleep(d>0?330:210)}
  if(!ging)fang(i);e.parentNode?.classList.toggle('nah',Math.max(...pos)>=ST-3);e.classList.remove('hopp','sturz')};
 // Die Figur steht auf einem Feld. Was darauf liegt, kommt gross heraus, 900 ms lang, dann übernimmt gehe()
 const treffer=(i,k,z=feld[k],vomFeld=true)=>{const e=kf(i),[W,Q,F]=teil(e),u=einh(),T=e.parentNode,s=$(`.tspr[data-s="${z}"]`,T),feldU=$('u',$$('.treppe>i')[k]);if(feldU&&vomFeld)feldU.style.visibility='hidden';e.classList.add('hopp');loesen(e);
  if(s){s.style.left=x(k)+'%';s.style.bottom=y(k)+'%'}const halt={fill:'forwards'};
  if(z==='banane'){// Kurz stutzen, Beine weg, in der Luft hängen, dann erst fällt sie
   zeig(s,[{opacity:1,transform:'translateY(1.9em)'},{opacity:1,transform:'translateY(-.3em) scale(1.25) rotate(-16deg)',offset:.13},{opacity:1,transform:'none',offset:.2},{opacity:1,transform:'none',offset:.24},{opacity:1,transform:'translate(-3em,-5.2em) rotate(-260deg)',offset:.45},{opacity:1,transform:'translate(-5.4em,-4em) rotate(-430deg)',offset:.62},{opacity:1,transform:'translate(-7em,1em) rotate(-600deg)',offset:.8},{opacity:0,transform:'translate(-7.4em,4em) rotate(-660deg) scale(.4)',offset:.9},{opacity:0}],900);
   const hx=u*.9,hy=-u*3.1;zeig(Q,[{transform:'none'},{transform:'scale(1.12,.86)',offset:.14},{transform:'none',offset:.24},{transform:'scale(1.08,.94)',offset:.34},{transform:'none',offset:.45},{transform:'none'}],900);
   e.anim=[zeig(W,[{transform:'none'},{transform:'none',offset:.22},{transform:`translate(${px(-u*.4)},0)`,offset:.27,easing:'cubic-bezier(.1,.7,.3,1)'},{transform:`translate(${px(hx)},${px(hy)})`,offset:.46},{transform:`translate(${px(hx)},${px(hy-u*.3)})`,offset:.7},{transform:`translate(${px(hx)},${px(hy)})`}],900,halt),zeig(F,[{transform:'none'},{transform:'none',offset:.22},{transform:'rotate(14deg)',offset:.27,easing:'cubic-bezier(.1,.7,.3,1)'},{transform:'rotate(-112deg)',offset:.46},{transform:'rotate(-94deg)',offset:.56},{transform:'rotate(-104deg)',offset:.66},{transform:'rotate(-96deg)',offset:.78},{transform:'rotate(-100deg)'}],900,halt)];e.hang={x:hx,y:hy,r:-100};staub(e,u,{n:3,delay:210})}
  else if(z==='rakete'){// Rakete unter den Hintern, zünden, zittern, los
   const R=$('.kfr',e),hy=-u*2.3,zit=Array.from({length:12},(_,q)=>({transform:`translate(${px((q%2?-.16:.16)*u*(.4+q/11))},${px(hy-(q>9?-.5*u:0))})`,offset:.3+q*.7/11}));
   e.anim=[zeig(W,[{transform:'none'},{transform:`translate(0,${px(hy*1.35)})`,offset:.17},{transform:`translate(0,${px(hy)})`,offset:.24},...zit],900,halt),zeig(R,[{opacity:0,transform:'translateY(40%) scale(.2)'},{opacity:1,transform:'scale(1.15,1.2)',offset:.17},{opacity:1,transform:'none',offset:.25},{opacity:1,transform:'none'}],900,halt)];zeig(Q,[{transform:'none'},{transform:'scale(.9,1.14)',offset:.12},{transform:'none',offset:.26},{transform:'none',offset:.8},{transform:'scale(1.14,.82)'}],900);e.hang={x:0,y:hy+u*.5,r:0,rakete:1};for(let q=0;q<4;q++)staub(e,u,{n:2,w:1.8,delay:230+q*165})}
  else if(z==='geschenk'){// Springt über den Kopf, wackelt, platzt auf
   zeig(s,[{opacity:1,transform:'translateY(1.9em)'},{opacity:1,transform:'translateY(-3em) scale(1.3)',offset:.24},{opacity:1,transform:'translateY(-2.6em) scale(1.25) rotate(-12deg)',offset:.34},{opacity:1,transform:'translateY(-2.6em) scale(1.25) rotate(12deg)',offset:.42},{opacity:1,transform:'translateY(-2.6em) scale(1.3) rotate(-9deg)',offset:.5},{opacity:1,transform:'translateY(-2.6em) scale(1.62,1.1)',offset:.57},{opacity:0,transform:'translateY(-2.8em) scale(2.1)',offset:.62},{opacity:0}],900);
   $$('.schnipsel',T).forEach((p,q)=>{const w=(-150+q*24)*Math.PI/180,m=u*(4.5+Math.random()*2.5);p.style.left=px(e.offsetLeft+e.offsetWidth/2);p.style.top=px(e.offsetTop-u*2.6);zeig(p,[{opacity:1,transform:'scale(.3)'},{opacity:1,transform:`translate(${px(Math.cos(w)*m)},${px(Math.sin(w)*m)}) rotate(${q*70}deg) scale(1.2)`,offset:.3,easing:'ease-in'},{opacity:1,transform:`translate(${px(Math.cos(w)*m*1.5)},${px(u*7)}) rotate(${q*160+90}deg) scale(.8)`,offset:.95},{opacity:0}],800,{delay:530,easing:'ease-out'})});
   setTimeout(()=>{if(e.isConnected)reagiere(i,'yes')},560/speed)}};
 // Richtig: Luftsprung. Falsch: Die Figur sackt zusammen
 const reagiere=(i,m)=>{const e=kf(i),[W,Q]=teil(e),u=einh(),v=i%4*45;if(m==='yes'){zeig(W,bogen(0,0,u*2.4,{a:.2,b:.1}),420,{delay:v});zeig(Q,[{transform:'none'},{transform:'scale(1.18,.76)',offset:.16},{transform:'scale(.86,1.18) rotate(-6deg)',offset:.32},{transform:'scale(.9,1.12) rotate(5deg)',offset:.86},{transform:'scale(1.22,.76)'}],420,{delay:v});federn(Q,.9,v+420);staub(e,u,{n:2,delay:v+390})}else zeig(Q,[{transform:'none'},{transform:'scale(.94,1.08)',offset:.12},{transform:'scale(1.2,.74)',offset:.34},{transform:'scale(1.13,.83)',offset:.8},{transform:'none'}],760,{delay:v})};
 // Krönung: Sobald der Szenenwechsel den Blick freigibt, ein Riesensatz auf die oberste Stufe. Dann fällt die Krone (Klasse auf, in finale.css). v = Stufe vorher
 const kroenen=(i,v)=>{const e=kf(i),[W,Q]=teil(e),u=einh(),T=e.parentNode,ab=380,m=10.26*u/e.offsetWidth;e.style.transition='none';pos[i]=v;stelle();const a=[e.offsetLeft,e.offsetTop];pos[i]=ST;stelle();e.style.left=x(ST)+'%';const dx=(a[0]-e.offsetLeft)/m,dy=(a[1]-e.offsetTop)/m,warte=`translate(${px(dx)},${px(dy)})`;
  zeig(W,[{transform:warte},{transform:warte}],ab+5);zeig(W,bogen(dx,dy,u*(v===ST?5:8)/m,{a:.1,b:.05}),580,{delay:ab});zeig(Q,[{transform:'none'},{transform:'scale(1.2,.76)',offset:.7},{transform:'scale(1.24,.7)'}],ab+5);zeig(Q,[{transform:'scale(1.24,.7)'},{transform:'scale(.8,1.26) rotate(8deg)',offset:.2},{transform:'none',offset:.5},{transform:'scale(.86,1.16)',offset:.92},{transform:'scale(1.3,.7)'}],580,{delay:ab});federn(Q,1.2,ab+575);staub(e,u,{n:6,w:4,delay:ab+540});gibNach(ST,ab+530);
  $$('.schnipsel',T).forEach((p,q)=>{const w=(-165+q*30)*Math.PI/180,h=u*(8+Math.random()*3);p.style.left=px(e.offsetLeft+e.offsetWidth/2);p.style.top=px(e.offsetTop-u*4);zeig(p,[{opacity:1,transform:'scale(.3)'},{opacity:1,transform:`translate(${px(Math.cos(w)*h)},${px(Math.sin(w)*h)}) rotate(${q*80}deg) scale(1.6)`,offset:.35,easing:'ease-in'},{opacity:1,transform:`translate(${px(Math.cos(w)*h*1.6)},${px(u*16)}) rotate(${q*200}deg)`,offset:.96},{opacity:0}],1100,{delay:1320,easing:'ease-out'})})};
 return{html,gehe,treffer,fang,reagiere,kroenen}}
async function krone(){sichern();schlussNach=false;const T=G.teams.length,ST=N(12,14,16),MAX=N(7,8,10),hl=opt('hilfe');
 const p0=G.teams.map(t=>t.p),mn=Math.min(...p0),mxp=Math.max(...p0),sc=Math.max(mxp-mn,800,mxp*.4),pos=p0.map(p=>KTIEF+Math.round((p-mn)/sc*N(2,3,4))),feld={},netz=G.teams.map(()=>0),felder=opt('ev')>0;let banane=[];
 // Zu Beginn: zwei Bananen hintereinander als Sperre, Raketen nur unten, ein Geschenk dazwischen. Später bleibt jede Schale liegen, auf der ein Team ausrutscht
 if(felder){const b=6+(Math.random()*(ST-9)|0);feld[b]=feld[b+1]='banane';banane=[b,b+1];const u=mix([3,4,5,6,7,8,9].filter(k=>k<ST-1&&!feld[k])).sort((x,y)=>pos.includes(x)-pos.includes(y));feld[u[0]]=feld[u[1]]='rakete';if(opt('items'))feld[u[2]]='geschenk'}
 aktuell={n:'Finale',r:['Eure Punkte geben euch Vorsprung auf der Treppe.',
  'Ihr seht zuerst nur das Thema und wählt eine, zwei oder drei Stufen. Richtig: so viele hoch. Falsch: null, eine oder drei runter.',
  ...(felder?[':rakete: Das schnellste Team mit der richtigen Antwort fliegt zwei Stufen extra hoch.',
   T>2?':banane: Wer zuletzt antwortet, rutscht zwei Stufen runter. Wer gar nicht antwortet, rutscht immer aus.':':banane: Wer zuletzt antwortet und falsch liegt, rutscht zwei Stufen runter. Wer gar nicht antwortet, auch.',
   'Dasselbe liegt auf der Treppe und wirkt, wenn ihr darauf landet. Eins kann das nächste auslösen: Kombo! Drüberspringen geht.',
   'Ohne Handy stoppt eure Taste die Zeit. Danach habt ihr fünf Sekunden zum Antippen.']:[]),
  'Beim gestörten Bild wird gebuzzert: Nur das erste richtige Team steigt.',
  'Wer oben steht, wählt eine von drei Kategorien und bekommt daraus eine schwere Kronenfrage. Richtig gewinnt den Abend, falsch wirft euch drei Stufen zurück.']};
 hud();$('#bSkip').hidden=$('#bRules').hidden=false;Ton.musik(null);let sieger=null,gestartet=false,r=0;
 const{html:trHtml,stelle:wo2,gehe,treffer,fang,reagiere,kroenen}=treppe(ST,feld,pos,netz);
 const szene=(html,g='nacht')=>{buehne(`<div class="krone">${trHtml()}<div class="kp" id="kp2">${html}</div></div>`,g);wo2();kpPasst()};
 const tafelR=html=>{$('#kp2').innerHTML=html;kpPasst()};
 const gesicht=(i,m)=>{const e=$(`.kf[data-i="${i}"] svg`);if(e)e.outerHTML=av(i,m);if(sieger===null)reagiere(i,m)};
 const ziehH=h=>zieh(ig()?'boss':'quiz',1,z=>z.h===h)[0];
 // Eine Frage an alle. vorab: schon gezogen, weil das Thema beim Setzen dasteht. Liefert pro Team, ob es richtig lag, und wie lange es brauchte
 const frage=async(h,kopf,art='quiz',vorab=null)=>{let f,ri,bild=null,stop=null;const s=(hm=>hm&&G.teams.some((_,i)=>H.zahl(i)>1)?25:20)(mitH());
  if(art==='echt'){const e=zieh('echt',1)[0];f={cat:sp('echt').n,q:e.s,o:['Echt','Erfunden'],c:e.t?0:1,fact:e.fact}}
  else if(art==='bild'){const b=await bildFrage();if(b){f=b;bild=b.bild}else art='quiz'}
  if(!f){f=vier(vorab||ziehH(h))}
  if(H)H.richtig=f.c;Ton.musik(kopf?'spannung':'tempo');tafelR(`${kopf||''}<div class="card klein"><p class="cat">${esc(f.cat)}</p><p class="q ${f.q.length>105?'gr3':f.q.length>60?'gr2':''}">${esc(f.q)}</p>${bild?'<canvas class="kbild" width="480" height="480"></canvas>':''}</div>`);await sleep(bild?500:900+f.q.length*26);if(bild)stop=stoerLauf($('.kbild'),bild,[mix(['pixel','kacheln','ringe','streifen'])[0]],s*1000*.8);
  $('#kp2').insertAdjacentHTML('beforeend',`<div class="kopt ${(m=>m>34?'gr3':m>17?'gr2':'')(Math.max(...f.o.map(o=>o.length)))}">${f.o.map((o,j)=>`<div data-j="${j}"><b>${j+1}</b><span>${esc(o)}</span><em></em></div>`).join('')}</div>${mitH()?bereit():''}`);
  kpPasst();S.auf();const w=G.teams.map(()=>null),zeit=G.teams.map(()=>null),su=stoppuhr();let los=null;
  // Es zählt der Moment, in dem das Team einloggt. Mit mehreren Handys also, wenn es sich geeinigt hat
  try{if(mitH()){const k='kr'+nr();await handyRunde({sek:s,richtig:f.c,feld:i=>({art:'abcd',k,q:f.q,l:f.o,v:w[i]??-1}),an(i,m,fertig,_,id){if(fertig||m.t!=='abcd'||!f.o[m.v])return false;w[i]=m.v;zeit[i]=Math.max(0,su.s-laufzeit(id,m));return true}})}
  else{const lauf=alleWaehlen(f.o.map((_,j)=>String(j+1)),undefined,{sek:s});if(felder&&!kopf)los=zeitTasten(zeit,su);(await lauf).forEach((j,i)=>w[i]=j)}}
  finally{los?.();su.weg()}w.forEach((j,i)=>{if(j===null)zeit[i]=null});
  stop?.(true);Ton.musik(null);$('.bereit')?.remove();const O=$$('.kopt>div');w.forEach((j,i)=>j!==null&&$('em',O[j]).insertAdjacentHTML('beforeend',`<span class="pop" ${st(i)}>${av(i)}</span>`));S.jetons();await sleep(700);S.wirbel(kopf?2.7:1.4);await sleep(kopf?3000:1650);
  if(H)H.richtig=null;O.forEach((e,j)=>e.classList.add(j===f.c?'ri':'fa'));S.auf();const ok=w.map(j=>j===f.c);ok.forEach((v,i)=>{gesicht(i,v?'yes':'sad');if(v)stat(i,'ok')});if(felder&&!kopf)$('#kp2').insertAdjacentHTML('beforeend',bereit(i=>sekT(zeit[i]).replace('keine Antwort','–')));await sleep(700);return{ok,zeit}};
 // Bildrunde: Wer das Bild erkennt, buzzert. Nur das erste richtige Team steigt, je früher desto höher. Falsch: zwei Stufen runter und raus
 const duell=async mu=>{const b=await bildFrage();if(!b)return false;const SEK=BILDZEIT+4,wert=()=>(t<BILDZEIT*.4?3:t<BILDZEIT*.75?2:1)*mu;let t=0,w=3*mu;const auf=()=>{stop(true);$('#clock')?.remove();S.auf();$('#kp2').insertAdjacentHTML('beforeend',`<div class="card reveal klein"><p class="ans">${esc(b.a)}</p></div>`)};
  tafelR(`<p class="pts"><span id="up">${w}</span> Stufen</p><canvas class="kbild gr" width="480" height="480"></canvas><p class="fact">Erkannt? Buzzern! Nur das erste richtige Team steigt.</p>`);const stop=stoerLauf($('.kbild'),b.bild,[mix(['pixel','kacheln','ringe','streifen'])[0]],BILDZEIT*1000);
  const raus=new Set(),s=await rateSchritt({sek:SEK,musik:'tempo',raus,auf:()=>{if(!$('#kp2 .reveal'))auf()},ans:b.a,ort:'#kp2',wert,einheit:n=>`${n} ${n===1?'Stufe':'Stufen'}`,lohn:()=>{},strafe:async i=>{gesicht(i,'sad');await zug(i,()=>sturz(i,2*mu))},tick(){t+=.1*speed;const q=wert();if(q!==w){w=q;$('#up').textContent=q;S.tick()}}});
  if(!$('#kp2 .reveal'))auf();if(s?.t!==undefined){gesicht(s.t,'yes');await zug(s.t,()=>gehe(s.t,s.w))}else S.staunen();await sleep(900);return true};
 // Ein Feld wirkt, sobald jemand darauf landet, und eins kann das nächste auslösen. Jedes Feld verschwindet dabei, darum hört die Kette immer auf.
 // Die Grenze von zehn ist nur ein Netz, falls doch einmal etwas nachwächst. n: was vorher schon gewirkt hat (Rakete oder Banane fürs Tempo)
 const uFeld=k=>$$('.treppe>i')[k]?.querySelector('u');
 const kette=async(i,n=0)=>{for(let q=0;q<10&&pos[i]<ST&&feld[pos[i]];q++){const k=pos[i],z=feld[k];S.auf();uFeld(k)?.classList.add('jub');treffer(i,k);if(++n>1)kombo(i,n);
   toast(`${G.teams[i].n}: ${KFELD[z][0]}`);await sleep(900);delete feld[k];banane=banane.filter(x=>x!==k);uFeld(k)?.remove();
   if(z==='geschenk'){gibItem(i);$(`.kf[data-i="${i}"]`)?.classList.remove('hopp');break}
   KFELD[z][1]<0?await sturz(i,2):await gehe(i,2);if(pos[i]===k)break}
  if(n>1)await sleep(500)};
 const kombo=(i,n)=>{$('.kombo')?.remove();$('.krone')?.insertAdjacentHTML('beforeend',`<div class="kombo" ${st(i)} role="status"><b>Kombo!</b><span>${esc(G.teams[i].n)} ×${n}</span></div>`);
  S.jubel(1+n*.4);konfetti(30*n);const e=$('.kombo');setTimeout(()=>e?.remove(),2200/speed)};
 // Eine Bewegung und was sie auslöst. Wer stehen bleibt, löst nichts aus
 const zug=async(i,f)=>{const k=pos[i];await f();if(pos[i]!==k)await kette(i)};
 const legeFeld=(k,z)=>{if(!felder||k<1||k>=ST||feld[k])return;feld[k]=z;if(z==='banane'){banane.push(k);if(banane.length>5){const x=banane.shift();delete feld[x];uFeld(x)?.remove()}}
  $$('.treppe>i')[k]?.insertAdjacentHTML('beforeend',`<u class="frisch">${sy(z)}</u>`);S.plopp()};
 // Raketen gehen aus, Bananen kommen von selbst nach. Darum taucht vor jeder Runde höchstens eine neue Rakete auf, bis wieder zwei bereitstehen
 const nachschub=()=>{if(!felder||Object.values(feld).filter(z=>z==='rakete').length>1)return;const m=Math.min(...pos),l=mix([...Array(ST-2).keys()].map(k=>k+1).filter(k=>k>m+1&&!feld[k]&&!pos.includes(k)));if(l.length)feld[l[0]]='rakete'};
 // Rakete und Banane fürs Tempo, mit Zeit und Grund am Fernseher. Oben auf der Treppe ist man vor der Banane sicher
 const tempoRunde=async(ok,zeit)=>{const l=tempoLohn(ok,zeit),R=l.rakete,B=l.banane.filter(i=>pos[i]<ST),oben=l.banane.length&&!B.length,n=i=>esc(G.teams[i].n);
  const zeile=(z,titel,text)=>`<div class="${titel?'':'leer'}"><i>${sy(z)}</i><p>${titel?`<b>${titel}</b>`:''}<span>${text}</span></p></div>`;
  tafelR(`<div class="tlohn">${R!==null?zeile('rakete',n(R),`Am schnellsten richtig: <em>${sekT(zeit[R])}</em>`):zeile('rakete','','Niemand lag richtig. Die Rakete bleibt am Boden.')}${B.length?zeile('banane',namen(B),l.stumm?'Keine Antwort. Das rutscht immer aus.':`Zuletzt geantwortet: <em>${sekT(zeit[B[0]])}</em>`):
   zeile('banane','',oben?`${namen(l.banane)} ${l.banane.length>1?'stehen':'steht'} schon oben, dort rutscht niemand aus.`:l.frei==='einzig'?`${n(l.letzter)} war zuletzt, aber als Einzige richtig. Keine Banane!`:`Beide richtig: Zu zweit gibt es dann keine Banane.`)}</div>${bereit(i=>sekT(zeit[i]).replace('keine Antwort','–'))}`);
  S.auf();await sleep(1700);$('#kp2 .bereit')?.remove();
  if(R!==null){if(pos[R]<ST){S.rakete(0);treffer(R,pos[R],'rakete',false);await sleep(900);await gehe(R,2);await kette(R,1)}else toast(`${G.teams[R].n} ist schon oben und spart sich die Rakete.`);await sleep(500)}
  // Die Schale bleibt liegen, wo jemand ausgerutscht ist. So entstehen neue Felder für Kombos, ohne dass jemand etwas legen muss
  for(const i of B){const k=pos[i];S.auf();treffer(i,k,'banane',false);await sleep(900);await sturz(i,2);if(pos[i]!==k){legeFeld(k,'banane');await kette(i,1)}await sleep(300)}
  await sleep(700)};
 // Wer die Krone holen kann, wählt eine von drei Kategorien. Bei mehreren Teams hat jedes eine Stimme, bei Gleichstand entscheidet das Los. Zeit um: Zufall
 let gehabt=new Set();const katWahl=async kand=>{const l=schwereKats(gehabt),mehr=kand.length>1,direkt=!mehr&&!hDa(kand[0]);if(l.length<2)return l[0];Ton.musik('denk');
  tafelR(`<p class="cat kz">Kronenfrage</p><h2>${namen(kand)}: Welche Kategorie?</h2><div class="kats">${l.map((c,j)=>`<button type="button" data-k="${j}" ${direkt?'':'tabindex="-1"'}><b>${j+1}</b><span>${esc(c)}</span></button>`).join('')}</div><p class="fact">Die Frage wird <b>schwer</b>, egal was ihr wählt.${mehr?' Jedes Team hat eine Stimme, bei Gleichstand entscheidet das Los.':''}</p>`);
  const lauf=alleWaehlen(l,'Abstimmen',{sek:15,wer:kand,kurz:l.map((_,j)=>String(j+1)),sicht:1});$('.kats').classList.toggle('direkt',direkt);
  // Ein Team allein ohne Handy tippt gleich auf die Karte
  if(direkt)$('.kats').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;$(`#ein [data-t="${kand[0]}"][data-o="${b.dataset.k}"]`)?.click();$('#ctl .p')?.click()};
  const w=(await lauf).filter(x=>x!==null),z=l.map((_,j)=>w.filter(x=>x===j).length),m=Math.max(...z),b=mix(l.map((_,j)=>j).filter(j=>z[j]===m)),k=b[0];
  if(!w.length)toast('Zeit um: Das Los wählt die Kategorie.');else if(b.length>1)toast('Gleichstand: Das Los entscheidet.');
  gehabt.add(l[k]);Ton.musik(null);S.ding();$$('.kats>button').forEach((e,j)=>{e.disabled=true;e.classList.add(j===k?'ri':'fa')});await sleep(1300);return l[k]};
 const kronenFrage=async kand=>{for(let v=0;v<3;v++){document.body.classList.add('kronzeit');Ton.musik(null);$('.krn')?.classList.add('gross');S.fanfare();
   tafelR(`<div class="kron2">${normalLook()?kroneSvg():symB("krone")}<h2>Kronenfrage für ${namen(kand)}</h2><p class="fact">${kand.length>1?'Ihr wählt':'Ihr dürft wählen: eine'} ${kand.length>1?'gemeinsam eine':'von'} ${kand.length>1?'von drei':'drei'} Kategorien. Richtig: Der Abend gehört euch. Falsch: drei Stufen runter.<br>${kand.length<T?'Alle anderen antworten mit. Wer richtig liegt, steigt zwei Stufen.':''}</p></div>`);await weiter('Kategorie wählen');
   const kat=await katWahl(kand),schwer=kat?schwereFrage(kat):null;Ton.musik(null);
   const hz=setInterval(()=>!offen()&&S.herz(),950/speed);let ok;try{({ok}=await frage(3,`<p class="cat kz">Kronenfrage für ${namen(kand)}</p>`,'quiz',schwer))}finally{clearInterval(hz);document.body.classList.remove('kronzeit')}
   const gut=kand.filter(i=>ok[i]);if(gut.length===1)return gut[0];
   if(gut.length>1){if(v===2)return gut.sort((a,b)=>G.teams[b].p-G.teams[a].p)[0];S.jubel();toast(`${gut.length>2?'Mehrere':'Beide'} richtig! Noch eine Frage.`);kand=gut;await kleinWeiter();continue}
   S.bust();toast(`Knapp daneben. ${kand.length>1?'Alle fallen':'Es geht'} drei Stufen runter!`);for(const i of kand)await zug(i,()=>sturz(i,3));for(let i=0;i<T;i++)if(!kand.includes(i)&&ok[i])await zug(i,()=>gehe(i,2));
   const neu=pos.map((k,i)=>k===ST?i:-1).filter(i=>i>=0);await kleinWeiter();if(!neu.length)return null;kand=neu}return null};
 const sturz=async(i,n)=>{const f=G.teams[i].fx||{};if(f.schild&&n>0){delete f.schild;badges();S.ding();toast(`Schutzschild! ${G.teams[i].n} bleibt stehen.`);fang(i);return}await gehe(i,-n)};
 // Nach jeder Runde: Steht jemand oben, kommt die Kronenfrage. Liefert false, wenn der Abend entschieden ist
 const rundeAus=async letzte=>{await sleep(500);let kand=pos.map((k,i)=>k===ST?i:-1).filter(i=>i>=0);if(!kand.length&&letzte){const m=Math.max(...pos);kand=pos.map((k,i)=>k===m?i:-1).filter(i=>i>=0)}
  if(!kand.length){await kleinWeiter('Nächste Runde');return true}
  await kleinWeiter('Weiter',5);sieger=await kronenFrage(kand);if(sieger===null&&letzte){const m=Math.max(...pos);sieger=pos.map((k,i)=>k===m?i:-1).filter(i=>i>=0).sort((a,b)=>G.teams[b].p-G.teams[a].p)[0]}return sieger===null};
 try{spielM=modus==='heiss'?'normal':inhalt();imFinale=true;
  szene(`<h2>${tx('Kampf um die Krone','Kampf um die Krone','Der letzte Boss: die Treppe')}</h2><ul class="klist"><li>Eure Punkte geben euch <b>Vorsprung</b>.</li><li>Ihr seht zuerst nur das Thema und wählt <b>eine, zwei oder drei Stufen</b>. Falsch kostet null, eine oder drei.</li>${felder?`<li>${sy('rakete')} <b>Am schnellsten richtig:</b> zwei extra hoch. ${sy('banane')} <b>${T>2?'Zuletzt':'Zuletzt und falsch'} oder keine Antwort:</b> zwei runter.</li><li>Beides liegt auch auf der Treppe. Eins löst das nächste aus: <b>Kombo!</b></li>`:''}<li>Oben wählt ihr eine Kategorie für die schwere <b>Kronenfrage</b>. Richtig gewinnt den Abend.</li>${hl>1?'<li>Und hinten gibt es <b>Rückenwind</b>.</li>':''}</ul>`);
  // Alle starten unten und steigen ihren Vorsprung hoch
  const ziel=[...pos];pos.fill(KTIEF);wo2();S.fanfare();await sleep(1500);for(const i of ziel.map((_,i)=>i).sort((a,b)=>ziel[a]-ziel[b]))if(ziel[i]>KTIEF){await gehe(i,ziel[i]-KTIEF);await sleep(150)}kpPasst();ziel.forEach((k,i)=>netz[i]=Math.max(0,k-KNETZ));await weiter('Los gehts',opt('auto')?opt('auto')+4:0);gestartet=true;
  for(r=1;sieger===null;r++){const letzte=r>=MAX,mu=letzte?2:1,hinten=Math.max(...pos)-Math.min(...pos)>=3&&hl>1?pos.map((k,i)=>k===Math.min(...pos)?i:-1).filter(i=>i>=0):[],art=letzte?'quiz':r%3===0?'bild':r%4===2?'echt':'quiz',h=r<3?2:3,vorab=art==='quiz'?ziehH(h):null,thema=vorab&&`Thema ${vorab.cat}, ${['','leicht','mittel','schwer'][vorab.h]||'mittel'}`,e=G.teams.map(()=>1);wo(`Finale, Runde ${r} von höchstens ${MAX}`);if(r>1)nachschub();
   if(art==='bild'){szene('','nacht');if(await duell(mu)){if(await rundeAus(letzte))continue;break}}
   szene(`<p class="cat">${letzte?'Letzte Runde, alles zählt doppelt!':'Runde '+r}</p><h2>Wie viel riskiert ihr?</h2><div class="risk"><div><b>${mu}</b>${mu>1?'Stufen':'Stufe'}<small>falsch: stehen bleiben</small></div><div><b>${2*mu}</b>Stufen<small>falsch: ${mu} zurück</small></div><div><b>${3*mu}</b>Stufen<small>falsch: ${3*mu} zurück</small></div></div><p class="fact">${{bild:'Gleich kommt ein gestörtes Bild.',echt:'Gleich heisst es: echt oder erfunden?',quiz:`<b>${esc(thema)}.</b> Wie gut kennt ihr euch da aus?`}[art]}${hinten.length?` <b>Rückenwind für ${namen(hinten)}:</b> eine Stufe extra.`:''}</p>${mitH()?bereit():''}`,['nacht','beere','petrol'][r%3]);Ton.musik('denk');
   if(mitH()){const k='ke'+nr(),w=G.teams.map(()=>-1);await handyRunde({sek:25,l:'Einsätze stehen',feld:i=>({art:'liste',k,q:(thema?thema+'. ':art==='echt'?'Echt oder erfunden? ':'')+'Wie viele Stufen riskiert ihr?',l:[1,2,3].map(z=>{const hoch=Math.min(ST,pos[i]+z*mu+(hinten.includes(i)?1:0)),tief=Math.max(netz[i],pos[i]-KVERL[z-1]*mu),st=k=>`${k===ST?':krone: oben':'Stufe '+k}${k!==pos[i]&&feld[k]?` :${feld[k]}:`:''}`;return{t:`${z*mu} ${z*mu>1?'Stufen':'Stufe'}`,s:`richtig: ${st(hoch)}, falsch: ${tief===pos[i]?'stehen bleiben':st(tief)}`}}),v:w[i]}),an(i,m,f){if(f||m.t!=='liste'||![0,1,2].includes(m.v))return false;w[i]=m.v;e[i]=m.v+1;return true}})}
   else(await alleWaehlen(['1','2','3'].map(z=>z*mu+' '),'Einsätze stehen',{sek:20})).forEach((z,i)=>{if(z!==null)e[i]=z+1});
   $$('.kf').forEach(f=>{const i=+f.dataset.i;f.insertAdjacentHTML('beforeend',`<u class="ein">${e[i]*mu}</u>`)});S.jetons();
   const{ok,zeit}=await frage(h,'',art,vorab),nach=pos.map((_,i)=>i).sort((a,b)=>pos[a]-pos[b]);
   for(const i of nach.filter(i=>!ok[i]))if(e[i]>1)await zug(i,()=>sturz(i,KVERL[e[i]-1]*mu));
   for(const i of nach.filter(i=>ok[i])){const b=hinten.includes(i)?1:0;if(b)toast(`Rückenwind für ${G.teams[i].n}!`);await zug(i,()=>gehe(i,e[i]*mu+b));await sleep(180)}
   if(felder)await tempoRunde(ok,zeit);if(!await rundeAus(letzte))break}
  // Krönung
  const vorSt=pos[sieger],kb=normalLook();pos[sieger]=ST;szene(`<div class="kron2${kb?' sieg':''}">${kb?'':symB("krone")}<h1>${lettern(G.teams[sieger].n,800)}</h1><p class="pts">trägt die Krone!</p></div>`,'gelb');gesicht(sieger,'yes');kroenen(sieger,vorSt);$(`.kf[data-i="${sieger}"]`).classList.add('koenig');$('.krn').classList.add('auf');S.fanfare();S.jubel(4);
  // Gefeiert wird, sobald die Krone sitzt
  const fest=()=>{konfetti(220);jetonRegen(60)};kb?setTimeout(fest,1320/speed):fest();stat(sieger,'krone');await sleep(1500);await weiter('Zur Siegerehrung',opt('auto')?8:0)}
 catch(e){if(e!==ABBR){console.error(e);fehler=e}}
 // Rangliste des Abends: Krone, dann Stufe, dann Punkte
 if(gestartet){const l=pos.map((_,i)=>i).sort((a,b)=>(b===sieger)-(a===sieger)||pos[b]-pos[a]||G.teams[b].p-G.teams[a].p);G.platz=l}
 document.body.classList.remove('kronzeit');keyH.clear();DR.clear();if(H)H.geheim=H.text=H.spiel=H.solo=H.richtig=H.schaetz=H.laut=null;cdAkt?.();pausiert=false;buzzLive=false;delete G.sicher;imFinale=wechsel=false;spielM=neuMalen=null;$('#ctl').innerHTML='';save();await ehrung()}
