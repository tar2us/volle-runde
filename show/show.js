// Motor: Zustand, Bühne, Bedienung, Teams, Uhr, Buzzer
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>{const[a,b]=String(Math.abs(n)).split('.');return(n<0?'−':'')+a.replace(/\B(?=(\d{3})+(?!\d))/g,'’')+(b?'.'+b:'')};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const S=Ton.S,FARBEN=[['#ef3e42','#fff'],['#3b82f6','#fff'],['#35b36b','#10291b'],['#ffd23f','#2b0f1e'],['#a86be0','#fff'],['#ff8fb1','#2b0f1e'],['#ff8a1f','#2b0f1e'],['#2ed3dc','#0c2b30'],['#9a5b2e','#fff'],['#dfe4ee','#2b0f1e']],MAXT=FARBEN.length,
 // Dieselben Teamfarben, im Ton des Looks
 FARBO=FARBEN.map(f=>[...f]),FARBL={schnitt:[['#d23c47','#fff6e3'],['#2f6f9f','#fff6e3'],['#3a8a5e','#fff6e3'],['#f2b635','#2b0f2e'],['#7f4f9a','#fff6e3'],['#f2a08f','#2b0f2e'],['#ee7b3e','#2b0f2e'],['#4aa5a3','#10302f'],['#7d4531','#fff6e3'],['#eadfca','#2b0f2e']]};
function farbenUm(l){const m=new Map(FARBEN.map((f,i)=>{const n=FARBL[l]?.[i]||FARBO[i],a=[f[0],n[0],f[1],n[1]];f[0]=n[0];f[1]=n[1];return[a[0],a]}));for(const e of document.querySelectorAll('[style*="--c:"]')){const a=m.get(e.style.getPropertyValue('--c').trim());if(!a)continue;e.style.setProperty('--c',a[1]);if(e.style.getPropertyValue('--ci'))e.style.setProperty('--ci',a[3])}}
const NAMEN=['Die Besserwisser','Team Intuition','Die Joker','Halbwissen AG','Die Glückspilze','Letzte Reihe','Fondue-Fraktion','Die Chaoten','Sofa-Profis','Team Kanapee'];
// Jedes Team bekommt einen Buchstaben aus seinem Namen. Er steht in den Spielen über der Figur und ist ohne Handy die Buzzertaste
const FUELL=/^(DER|DIE|DAS|DEN|TEAM|THE|LES|LA|LE|EL|UND|VOM|VON|ZUM|ZUR|EIN|EINE|DE|DU)$/;
function tasten(l=G.teams){const W=n=>{const w=String(n).toUpperCase().normalize('NFD').replace(/[^A-Z0-9]+/g,x=>/^[\u0300-\u036f]+$/.test(x)?'':' ').trim().split(' ').filter(Boolean),g=w.filter(x=>!FUELL.test(x));return g.length?g:w},weg=new Set(l.filter(t=>t.kf&&t.k).map(t=>t.k)),frei=l.filter(t=>!(t.kf&&t.k)),nimm=(t,k)=>{t.k=k;weg.add(k)};
 // Zuerst alle Anfangsbuchstaben verteilen, dann bekommen die übrigen den nächsten freien aus ihrem Namen
 const rest=frei.filter(t=>{const k=W(t.n)[0]?.[0];if(!k||weg.has(k))return true;nimm(t,k)});for(const t of rest){const w=W(t.n);nimm(t,[...w.map(x=>x[0]),...w.join(''),...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].find(k=>!weg.has(k)))}}
// Viele Teams: Reihum-Spiele werden kürzer, damit niemand ewig wartet
const viele=()=>G.teams.length>6,jeTeam=(a,b,c)=>(viele()?1:N(a,b,c))*G.teams.length;
const legende=()=>`<p class="lgd">${G.teams.map((t,i)=>`<span ${st(i)}><b>${esc(t.k)}</b>${esc(t.n)}</span>`).join('')}${Verzug.satz()}</p>`;
let G={teams:[],laenge:'normal',modi:[],fertig:[],insider:'',phase:'start'};
let heiss=false,gam=false,modus='normal';// heiss und gam = Aussehen (18+, Pixel). modus = normal oder heiss. ih() und ig() = Inhalt, der beim Start eines Spiels eingefroren wird
// Ist nur das Thema «Games» gewählt, kommen alle Fragen und Namen aus der Gamingwelt
const nurGames=()=>{const a=opt('themaus');return!a.includes('games')&&a.length>=Object.keys(THEMEN).length-1},inhalt=()=>modus==='heiss'?'heiss':nurGames()?'gaming':'normal';
let spielM=null;const im=()=>spielM??inhalt(),ih=()=>im()==='heiss',ig=()=>im()==='gaming',tx=(a,b,c)=>ih()?b:ig()&&c!==undefined?c:a;
// Handys (nur in der WLAN-Version, sonst bleibt H leer)
let H=null;const DR=new Set(),mitH=()=>!!H?.alle(),hDa=i=>!!H?.da(i);
let speed=1; // für Testläufe
/* Speicher */
const store={get(k,d){try{return JSON.parse(localStorage.getItem('vr_'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('vr_'+k,JSON.stringify(v))}catch(e){}}};
let used=store.get('used',{});let probe=false,uebung=false;// Probebühne und Einführung: nichts davon wird gespeichert
const save=()=>{if(!probe&&!uebung)store.set('g',G)};
// Zieht n unbenutzte Einträge; ist der Topf leer, beginnt er von vorne
function zieh(k,n,filter){const H=ih()?DATEN18[k]:ig()?DATENG[k]:null,all=H||DATEN[k];if(ih())k='h_'+k;else if(ig())k='g_'+k;let u=new Set(used[k]||[]);let idx=mix(all.map((_,i)=>i).filter(i=>!u.has(i)&&(!filter||filter(all[i]))));if(idx.length<n){const rest=mix(all.map((_,i)=>i).filter(i=>u.has(i)&&(!filter||filter(all[i]))));u=new Set([...u].filter(i=>!rest.includes(i)));idx=idx.concat(rest)}idx=idx.slice(0,n);used[k]=[...u,...idx];store.set('used',used);return idx.map(i=>all[i])}
/* Abbrechbare Versprechen: jede Wartestelle endet, wenn ein Spiel beendet wird */
const ABBR={abbruch:1},live=new Set();
function P(fn){return new Promise((res,rej)=>{const off=[];const end=f=>v=>{if(!live.delete(me))return;off.forEach(x=>x());f(v)};const me={};live.add(me);me.stop=end(()=>rej(ABBR));fn(end(res),x=>off.push(x))})}
const abbruch=()=>[...live].forEach(x=>x.stop());
const sleep=ms=>P((r,off)=>{const t=setTimeout(r,ms/speed);off(()=>clearTimeout(t))});
/* Tasten */
const keyH=new Set();addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const inp=/INPUT|TEXTAREA/.test(e.target.tagName)&&e.target.type!=='range'||e.key===' '&&!!e.target.closest?.('.step');if(!$('#over').hidden&&e.key==='Escape'){zu();e.preventDefault();return}if(!$('#over').hidden)return;for(const h of[...keyH])h(e,inp)});
const onKey=h=>{keyH.add(h);return()=>keyH.delete(h)};
/* Maskottchen: zehn Jetons mit Charakter. Die letzten vier leihen sich einen Hut aus figuren.js */
const HUT=n=>FIGT.kopf.find(x=>x[0]===n)[1],HUETE=['Kochmütze','Propeller','Wikinger','Zylinder'].map(HUT);
function chip(i,mood='ok'){if(heiss)return chip18(i,mood);if(gam)return chipG(i,mood);i%=MAXT;const[c]=FARBEN[i],D='#2b0f1e';const eyes=mood==='sad'?`<path d="M32 46l12 4M68 46l-12 4" stroke="${D}" stroke-width="4" stroke-linecap="round"/><circle cx="39" cy="55" r="4" fill="${D}"/><circle cx="61" cy="55" r="4" fill="${D}"/>`:mood==='yes'?`<path d="M31 53q7-10 14 0M55 53q7-10 14 0" fill="none" stroke="${D}" stroke-width="5" stroke-linecap="round"/>`:`<ellipse cx="39" cy="50" rx="6" ry="8" fill="#fff"/><ellipse cx="61" cy="50" rx="6" ry="8" fill="#fff"/><circle cx="40" cy="51" r="3.6" fill="${D}"/><circle cx="60" cy="51" r="3.6" fill="${D}"/>`;
 const mouth=mood==='sad'?`<path d="M40 70q10-8 20 0" fill="none" stroke="${D}" stroke-width="4" stroke-linecap="round"/>`:mood==='yes'?`<path d="M35 61h30q-3 16-15 16t-15-16z" fill="${D}"/><path d="M42 72q8-6 16 0-3 5-8 5t-8-5z" fill="#ff6b81"/>`:`<path d="M41 65q9 8 18 0" fill="none" stroke="${D}" stroke-width="4" stroke-linecap="round"/>`;
 const ex=[`<path d="M27 43h20v8q-2 8-10 8t-10-8zM53 43h20v8q-2 8-10 8t-10-8zM45 45h10" fill="${D}" stroke="${D}" stroke-width="3"/><path d="M31 47l5 0M57 47l5 0" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
 `<path d="M22 24q28-30 56 0" fill="none" stroke="${D}" stroke-width="6"/><rect x="8" y="38" width="13" height="26" rx="6" fill="${D}"/><rect x="79" y="38" width="13" height="26" rx="6" fill="${D}"/><path d="M12 34q10-34 38-34t38 34" fill="none" stroke="${D}" stroke-width="5"/>`,
 `<path d="M50 12L38-10M50 12L62-10" stroke="${D}" stroke-width="4"/><circle cx="38" cy="-11" r="6" fill="#ffd23f" stroke="${D}" stroke-width="3"/><circle cx="62" cy="-11" r="6" fill="#ffd23f" stroke="${D}" stroke-width="3"/>`,
 `<path d="M50 62q-6-7-15-2-4 4-8 1 3 9 12 8 7 0 11-4 4 4 11 4 9 1 12-8-4 3-8-1-9-5-15 2z" fill="${D}"/>`,
 `<path d="M26 14l-3-22 14 11L50-12l13 15 14-11-3 22z" fill="#ffd23f" stroke="${D}" stroke-width="3" stroke-linejoin="round"/>`,
 `<path d="M50 6L28-8q-7 12 0 24zM50 6L72-8q7 12 0 24z" fill="#8d1b4c" stroke="${D}" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="6" r="6" fill="#ff5c8a" stroke="${D}" stroke-width="3"/>`,...HUETE][i];
 return `<svg viewBox="0 0 100 100" aria-hidden="true" data-chip="${i}|${mood}"><circle cx="50" cy="54" r="44" fill="${D}"/><circle cx="50" cy="50" r="44" fill="${c}"/><circle cx="50" cy="50" r="38.5" fill="none" stroke="#fff7ea" stroke-width="9" stroke-dasharray="20.16 20.16"/><circle cx="50" cy="50" r="33" fill="${c}"/><circle cx="50" cy="50" r="33" fill="#fff" opacity=".22"/><path d="M6 50a44 44 0 0 0 88 0q-6 32-44 32T6 50z" fill="#14040e" opacity=".2"/><path d="M12 40Q18 12 50 9q22 0 32 15Q66 14 46 17T12 40z" fill="#fff" opacity=".42"/>${i===0&&mood!=='sad'?'':eyes}${i===3?'':mouth}${ex}</svg>`}
const st=i=>`style="--c:${FARBEN[G.teams[i].f][0]};--ci:${FARBEN[G.teams[i].f][1]};--i:${i}"`,av=(i,m='ok')=>{const t=G.teams[i],a=`data-av="${i}|${m}"`;return t.fig?.length?figGruppe(t.fig,FARBEN[t.f][0],m,a):chip(t.f,m).replace('<svg ','<svg '+a+' ')};
// Neue Figuren überall dort einsetzen, wo das Team schon zu sehen ist
function avNeu(i){for(const e of $$('[data-av]')){const[j,m]=e.dataset.av.split('|');if(i!==undefined&&+j!==i||!G.teams[j])continue;const t=document.createElement('template');t.innerHTML=av(+j,m);const n=t.content.firstChild;for(const a of['x','y','width','height'])if(e.hasAttribute(a))n.setAttribute(a,e.getAttribute(a));e.replaceWith(n)}}
/* Bühne */
let grund='orange';function boden(g){document.body.className='g-'+g+' l-'+(heiss?'club':look)+(heiss?' heiss':gam?' gaming':'')+(regel.dunkel?' dunkel':'')+(probe?' probe':'');grund=g}
function buehne(html,g){if(g&&g!==grund){blende(getComputedStyle(document.body).getPropertyValue('--g').trim());boden(g)}else if(g)boden(g);document.documentElement.classList.toggle('frage',/class="(q|bahn)"|id="up"/.test(html));const s=$('#stage');s.classList.remove('zensur');abgang(html);s.innerHTML=html;auftreten();$('#ein').innerHTML='';szNeu=true;s.scrollTop=0;return s}
function add(html,sel='#stage'){const t=document.createElement('template');t.innerHTML=html.trim();const e=t.content.firstElementChild;$(sel).append(e);e.scrollIntoView?.({block:'nearest'});return e}
// Passt jede Szene in den Bildschirm ein, damit am Fernseher niemand scrollen muss
const sw=$('#sw'),stg=$('#stage');let fitR=0,szNeu=true;function fit(){fitR=0;gleitStopp();stg.style.zoom='';stg.style.width='';stg.style.minHeight='';/* Die Einrichtung bleibt gleich gross und scrollt */if(innerWidth<=760||$('.setup',stg)){fitV=null;return}const H=sw.clientHeight,W=sw.clientWidth;let z=1;stg.style.minHeight='0';for(let i=0;i<9;i++){const h=stg.getBoundingClientRect().height;if(h<=H+1||z<=.42)break;z=Math.max(.42,z*Math.min(.985,(H/h)**.75));stg.style.zoom=z;stg.style.width=W/z+'px'}stg.style.minHeight=H/z+'px';/* Eingepasst gibt es nichts zu scrollen. Ohne das bliebe der obere Rand nach einem add() abgeschnitten */if(z>.42)sw.scrollTop=0;gleiten(z)}
// Kommt etwas dazu, wird die Szene kleiner eingepasst und rückt nach oben. Im normalen Look gleitet sie dorthin, statt mitten in der Auflösung zu springen
// Läuft schon beim Laden, darum hier noch kein normalLook()
let fitA=null,fitV=null;// die Bewegung, und wo das erste Element zuletzt stand
function gleitStopp(){if(fitA?.playState==='running'&&fitV){const m=new DOMMatrix(getComputedStyle(stg).transform);fitV={k:fitV.k,y:fitV.z*m.f+m.a*fitV.y,z:fitV.z*m.a}}fitA?.cancel();fitA=null}
function gleiten(z){const k=$(':scope>:not(#clock)',stg),o=k?.offsetTop??0,v=fitV,neu=szNeu;szNeu=false;fitV=k&&{k,y:o*z,z};if(neu||!v||v.k!==k||!document.body.classList.contains('l-studio')||RUHIG.matches)return;const s=v.z/z,y=v.y/z-s*o;if(Math.abs(s-1)<.004&&Math.abs(y)<2)return;stg.style.transformOrigin='50% 0';fitA=stg.animate([{transform:`translateY(${y}px) scale(${s})`},{transform:'none'}],{duration:260,easing:'cubic-bezier(.3,1.15,.4,1)'})}
const fitS=()=>{if(!fitR)fitR=requestAnimationFrame(fit)};
// Laufende Zahlen und getippter Text ändern die Höhe nicht. Ohne diese Ausnahme würde die ganze Szene bis zu 60-mal pro Sekunde neu vermessen
const TICKER='#clock,#tx,#gh,#bz,.rk .sc',nurText=m=>![...m.addedNodes,...m.removedNodes].some(n=>n.nodeType===1);
new MutationObserver(l=>{if(l.some(m=>!nurText(m)||!m.target.closest(TICKER)))fitS()}).observe(stg,{childList:true,subtree:true});addEventListener('resize',fitS);stg.addEventListener('transitionend',e=>{if(/^(height|width)$/.test(e.propertyName)&&e.target.matches('.mal,.stb,.flg'))fitS()});new ResizeObserver(fitS).observe(sw);document.fonts?.ready.then(fitS);
function wo(t){const e=$('#where'),neu=e.textContent!==(t||'');e.textContent=t||'';if(neu)woRuck(e)}
/* Bedienleiste: [{v,l,c,k}] */
const KN={' ':'Leertaste',ArrowRight:'→',ArrowLeft:'←',ArrowUp:'↑',ArrowDown:'↓',Enter:'Enter'};
function wahl(bs){return P((res,off)=>{const c=$('#ctl');c.innerHTML=bs.map((b,i)=>`<button class="b ${b.c||''}" data-i="${i}">${esc(b.l)}${b.k?`<kbd>${KN[b.k]||b.k}</kbd>`:''}</button>`).join('');const go=b=>{S.klick();res(b.v)};c.onclick=e=>{const b=e.target.closest('button');if(b&&bs[b.dataset.i])go(bs[b.dataset.i])};off(()=>{c.innerHTML='';c.onclick=null});off(onKey((e,inp)=>{if(inp||e.repeat)return;const b=bs.find(b=>b.k&&(b.k===e.key||b.k.toLowerCase()===e.key.toLowerCase()));if(b){e.preventDefault();if(!$(`button[data-i="${bs.indexOf(b)}"]`,c)?.disabled)go(b)}}))})}
// s: Sekunden, nach denen es von allein weitergeht. Ohne Angabe gilt die Einstellung, aber nur für unverfängliche Knöpfe
const AUTOL=/^(Weiter$|Los gehts$|Nächste|Fertig$|Zurück ins Studio$|Weiter zu)/;
// In der Einführung geht es auch ohne jemanden am PC weiter
const weiter=(l='Weiter',s=uebung&&!/^(Auflösen|Joker|Einsätze)/.test(l)?14:AUTOL.test(l)?opt('auto'):0)=>{const w=wahl([{v:1,l,c:'p',k:' '}]);if(s)vonAllein(s);return w};
function vonAllein(s){const b=$('#ctl .p');if(!b)return;b.classList.add('auto');b.style.setProperty('--s',s/speed+'s');let r=s*1000/speed,l=performance.now();const iv=setInterval(()=>{const j=performance.now();if(!b.isConnected)return clearInterval(iv);b.classList.toggle('halt',offen());if(!offen())r-=j-l;l=j;if(r<=0){clearInterval(iv);if(!b.disabled)b.click()}},100)}
/* Teamleiste: Jedes Team steht am Fernseher nur einmal, nämlich unten. Dort steht je nach Spiel der Punktestand, der Buzzer (.pv), ein Häkchen oder die Eingabe.
   Eingaben liegen in #ein genau über den Kacheln, eine Zelle pro Team (zellen()). Das Aussehen dazu steht in platz.css */
const zellen=(art,zelle,html,wer=G.teams.map((_,i)=>i),x='')=>{G.teams.forEach((_,i)=>tm(i)?.classList.remove('ok','uneinig'));return add(`<div class="${art}" ${x}>${wer.map(i=>`<div class="${zelle}" ${st(i)} data-i="${i}">${html(i)}</div>`).join('')}</div>`,'#ein')};
function hud(){const h=$('#hud'),war=h.hidden;h.hidden=!G.teams.length||G.phase==='start';if(h.hidden)return;if(war){h.classList.add('rein');setTimeout(()=>h.classList.remove('rein'),800)}const n=G.teams.length,l=$('#leiste'),pvA=$$('.pv',h).map(e=>e.textContent);l.className=n>6?'viel':n>4?'halb':'wenig';l.style.setProperty('--n',n);h.innerHTML=G.teams.map((t,i)=>`<div class="tm ${hDa(i)?'ph':''}" ${st(i)} data-t="${i}"><button class="kor" aria-label="${esc(t.n)}, ${t.p} Punkte${malX(i)>1?`, Pluspunkte zählen ${malX(i)}-fach`:''}, Punkte korrigieren"></button>${av(i)}<b>${esc(t.n)}</b><span class="wert"><span class="sc">${num(t.p)}</span>${malX(i)>1?`<span class="dj">${malX(i)}×</span>`:''}</span><span class="pv">${pvA.length===n?esc(pvA[i]):''}</span><small class="wer"></small><kbd class="key">${esc(t.k)}</kbd></div>`).join('');namenPassen();badges();kroneHud()}
// Lange Namen: zuerst auf einer Zeile versuchen, sonst alle auf zwei. Was auch dort nicht passt, wird kleiner
function namenPassen(){const l=$('#leiste'),b=$$('#hud .tm>b');if(!b.length)return;l.classList.remove('zweiz');b.forEach(e=>e.style.removeProperty('--kl'));
 // Fünfstellige Punkte neben der Figur brauchen eine kleinere Zahl
 G.teams.forEach((t,i)=>tm(i)?.classList.toggle('vielp',l.className.startsWith('viel')&&num(t.p).length>5));
 if(!b.some(e=>e.scrollWidth>e.clientWidth+1))return;l.classList.add('zweiz');const px=parseFloat(getComputedStyle(b[0]).fontSize),passt=e=>e.scrollHeight<=px*2.36&&e.scrollWidth<=e.clientWidth+1;
 for(const e of b)for(let k=1;k>.7&&!passt(e);)e.style.setProperty('--kl',(k-=.05).toFixed(2))}
let napT=0;addEventListener('resize',()=>{clearTimeout(napT);napT=setTimeout(namenPassen,150)});document.fonts?.ready.then(()=>namenPassen());
$('#hud').onclick=e=>{const b=e.target.closest('.tm');if(schluck){schluck=false;return}if(b&&!buzzLive&&!$('#stage .pads'))korrektur(+b.dataset.t)};
const tm=i=>$(`.tm[data-t="${i}"]`);
let faktor={};// Joker und Goldene Runde geben je einmal den Wert dazu
// Der Turbo verdoppelt, bringt aber höchstens 300 extra. Sonst entscheidet er mit Jokern zusammen den ganzen Abend
// Auch ein Joker hat einen Deckel: Er zählt mehrfach, bis so viele Punkte extra zusammen sind. jokR[i] = {m: Mal minus 1, rest: was noch geht}
// Die Grenze steht in den Einstellungen, 0 heisst: keine
const jDeckel=m=>opt('jd'+m)||Infinity;let jokR={};
const malX=i=>1+(faktor[i]||0)+(jokR[i]?.rest>0?jokR[i].m:0);
const mitJ=(i,p)=>{if(p<=0)return p;const j=jokR[i],b=Math.round(p*(1+(faktor[i]||0))+(j?Math.min(p*j.m,j.rest):0));return G.teams[i].fx?.turbo?b+Math.min(b,300):b};
function punkte(i,p,{still,ohneJ,schild}={}){if(!p)return 0;const fx=G.teams[i].fx||{};if(ohneJ&&schild&&p<0&&fx.schild){delete fx.schild;badges();toast(`Schutzschild! ${G.teams[i].n} verliert nichts.`);S.ding();return 0}if(!ohneJ){if(p>0){const j=jokR[i],roh=p;p=mitJ(i,p);if(j?.rest>0){j.rest-=Math.min(roh*j.m,j.rest);if(j.rest<=0){toast(`Der Joker von ${G.teams[i].n} ist ausgereizt: ${num(jDeckel(j.m+1))} Punkte extra.`);const d=$('.dj',tm(i));if(d)malX(i)>1?d.textContent=malX(i)+'×':d.remove()}}if(fx.turbo){delete fx.turbo;badges()}
  // Robin Hood und Taschendieb: Ein Teil der Pluspunkte landet bei einem anderen Team
  const ab=(z,x)=>{x=Math.round(x/10)*10;if(x>0&&z>=0&&z!==i){p-=x;setTimeout(()=>{if(G.teams[z])punkte(z,x,{still:1,ohneJ:1})},700/speed)}return x};
  if(regel.robin?.[0]===i){const l=regel.robin[1],x=p/3/l.length;for(const z of l)regel.beute=(regel.beute||0)+ab(z,x)}if(fx.blut!=null&&p>=100){const z=G.teams.findIndex(t=>t.f===fx.blut);delete fx.blut;const x=ab(z,Math.min(p/2,200));if(z>=0){toast(`${G.teams[z].n} klaut ${G.teams[i].n} ${x} Punkte!`);badges()}}}
 else if(regel.minus)p*=regel.minus}
 const t=G.teams[i],a=t.p;t.p+=p;t.verlauf=t.verlauf||[];save();const el=tm(i);if(el){const flug=p>0&&fxPunkte(i,p)||0,sc=$('.sc',el),t0=performance.now()+flug,lang=flug?450:700;(function f(n){const k=Math.min(1,Math.max(0,(n-t0)/lang));sc.textContent=num(Math.round(a+(t.p-a)*k));if(k<1)requestAnimationFrame(f);else{sc.textContent=num(t.p);if(!normalLook()&&!RUHIG.matches)sc.animate([{transform:'scale(1.22)'},{transform:'none'}],{duration:220,easing:gam?'steps(3)':'ease-out'})}})(t0);const fl=document.createElement('span');fl.className='fl'+(p<0?' neg':'');fl.textContent=(p>0?'+':'')+num(p);if(flug)fl.style.animationDelay=flug+'ms';el.append(fl);setTimeout(()=>fl.remove(),1700+flug);laune(i,p>0?'yes':'sad');kroneHud(flug+lang)}if(!still)(p>0?S.muenze():0);return p}
function laune(i,m){const el=tm(i);/* Die Figur auf der Antworttafel fühlt mit */if(normalLook())for(const e of $$(`#stage .ant em [data-av^="${i}|"]`))e.outerHTML=av(i,m);if(!el)return;$('svg',el).outerHTML=av(i,m);el.classList.remove('jump','shake');void el.offsetWidth;el.classList.add(m==='yes'?'jump':'shake');setTimeout(()=>{if(el.isConnected){el.classList.remove('jump','shake');$('svg',el).outerHTML=av(i)}},2200)}
const stat=(i,k,n=1)=>{const s=G.teams[i].s=G.teams[i].s||{};s[k]=(s[k]||0)+n};
function dran(i){$$('.tm').forEach((e,j)=>e.classList.toggle('on',j===i))}
/* Overlay */
let zuFn=null;function ueber(html,fn){const o=$('#over');o.innerHTML=`<div class="card">${html}</div>`;o.hidden=false;o.onclick=e=>{if(e.target===o)zu();const b=e.target.closest('[data-a]');if(b)fn?.(b.dataset.a,o)};($('[data-a=zu]',o)||$('button',o))?.focus()}
function zu(){$('#over').hidden=true;zuFn?.();zuFn=null}
function korrektur(i){const t=G.teams[i];const it=opt('items')&&t.it?.length?`<p style="margin:1em 0 .4em"><b>Items einsetzen</b></p><div class="row">${t.it.map(k=>`<button class="b kl" data-a="i:${k}">${ITEMS[k].i} ${ITEMS[k].n}</button>`).join('')}</div>`:'';ueber(`<h2>${esc(t.n)}</h2><p style="margin:.6em 0">Punkte korrigieren, aktuell <b id="kp">${num(t.p)}</b></p><div class="row">${[-500,-100,-50,50,100,500].map(n=>`<button class="b" data-a="${n}">${n>0?'+':'−'}${Math.abs(n)}</button>`).join('')}<button class="b p" data-a="zu">Fertig</button></div>${it}`,a=>{if(a==='zu')return zu();
 if(a.startsWith('i:')){const k=a.slice(2);zu();const g=itemGrund(i,k);if(g)return toast(`${ITEMS[k].n}: ${g}`);if(ITEMS[k].art==='ich')return einsetzen(i,k);const l=ziele(i,k);ueber(`<h2>${ITEMS[k].i} ${ITEMS[k].n}</h2><p style="margin:.6em 0">${ITEMS[k].freund?'Mit wem?':'Gegen wen?'}</p><div class="row">${l.map(j=>`<button class="b" data-a="${j}">${esc(G.teams[j].n)}</button>`).join('')}<button class="b" data-a="zu">Doch nicht</button></div>`,j=>{zu();if(j!=='zu')einsetzen(i,k,+j)});return}
 t.p+=+a;save();$('#kp').textContent=num(t.p);$('.sc',tm(i)).textContent=num(t.p);S.klick()})}
/* Uhr: läuft sichtbar mit, stopp() hält sie an */
let uhrAkt=null;function uhr(sek,onEnd,host='#stage'){let el=$('#clock');if(!el){el=document.createElement('div');el.id='clock';$(host).prepend(el)}el.className='';let t0=performance.now(),last=99,grad=-1,raf,done=false,add=0;let pr=0;const f=n=>{if(done)return;if(!el.isConnected){done=true;return}/* Pause, auch wenn das Fenster verdeckt war oder der PC geschlafen hat */if(offen()||pr&&n-pr>1500){t0+=n-(pr||n);pr=n;raf=requestAnimationFrame(f);return}pr=n;const r=Math.max(0,sek-(n-t0)*speed/1000);const g=Math.round(Math.min(1,r/sek)*360);if(g!==grad)el.style.setProperty('--d',(grad=g)+'deg');const c=Math.ceil(r);if(c!==last){last=c;el.textContent=c;el.dataset.n=c;if(c<=5&&c>0){S.tock();el.classList.add('hurry')}}if(r<=0){done=true;S.zeit();onEnd?.();return}raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f);return uhrAkt={get laeuft(){return !done&&el.isConnected},plus(s){t0+=s*1000/speed;el.classList.remove('hurry','plus');void el.offsetWidth;el.classList.add('plus')},stopp(){done=true;cancelAnimationFrame(raf);el.classList.remove('hurry')},weg(){this.stopp();el.remove()},get rest(){return Math.max(0,sek-(performance.now()-t0)*speed/1000)}}}
/* Buzzer: Tastatur, Teamleiste oder Touch */
let buzzLive=false,buzzT=0,schluck=false;addEventListener('pointerdown',()=>{schluck=false},true);const offen=()=>!$('#over').hidden;
// ruft cb(i, alt, d) bei jedem Druck; gibt Aufräumfunktion zurück. alt: wie viele Sekunden Spielzeit es her ist, dass die Person gesehen hat, worauf sie drückt
// d: {netz: nur der Teil vom Handy zum PC, auch in Sekunden Spielzeit, wann: der gesehene Moment als performance.now(), seite: -1 links, 1 rechts, 0 ohne Angabe}. zwei: zwei Knöpfe
function druck(cb0,{zwei}={}){
 const cb=(i,q={})=>{if(eisig(i))return;const n=q.netz||0,ms=n+Verzug.bild();cb0(i,ms*speed/1000,{id:q.id,netzMs:n,netz:n*speed/1000,wann:performance.now()-ms,seite:q.seite||0})};if(zwei)lenkZeig(true);// eingefrorene Teams können nicht drücken
 clearTimeout(buzzT);buzzLive=true;DR.add(cb);tastenAn();H?.neu();const o1=onKey((e,inp)=>{if(inp||e.repeat)return;const K=e.key.toUpperCase();if(zwei&&lenkAn){const pc=G.teams.map((_,i)=>i).filter(i=>!hDa(i)),pf={ARROWLEFT:-1,ARROWRIGHT:1}[K];/* Nur ein Team ohne Handy: Die Pfeiltasten gehen auch */if(pf&&pc.length===1){e.preventDefault();return cb(pc[0],{seite:pf})}const i=lenkAn.findIndex(p=>p.includes(K));if(i>=0){e.preventDefault();cb(i,{seite:lenkAn[i][0]===K?-1:1})}return}
 const i=G.teams.findIndex(t=>t.k.toLowerCase()===e.key.toLowerCase());if(i>=0){e.preventDefault();cb(i)}});const h=$('#hud'),f=e=>{const b=e.target.closest('.tm');if(b){schluck=true;const r=b.getBoundingClientRect();cb(+b.dataset.t,zwei?{seite:e.clientX<r.left+r.width/2?-1:1}:{})}};h.addEventListener('pointerdown',f);return()=>{o1();DR.delete(cb);if(zwei)lenkZeig(false);tastenAn();H?.neu();h.removeEventListener('pointerdown',f);clearTimeout(buzzT);buzzT=setTimeout(()=>buzzLive=false,350)}}
// Wartet auf Buzzer, Zeitablauf oder Auflösen. gesperrt: Set
// Solange gedrückt werden darf, zeigen die Kacheln ihre Taste. Teams mit Handy brauchen keine
const tastenAn=()=>$('#leiste').classList.toggle('tasten',DR.size>0),ohneHandy=()=>G.teams.some((_,i)=>!hDa(i));
// Kurzer Hinweis unter den Knöpfen, verschwindet mit ihnen
const hinweis=h=>$('#ctl').insertAdjacentHTML('beforeend',`<p class="wieb">${h}</p>`);
let frageLive=false;// Es wird um eine Antwort gebuzzert, nicht um die Wette gedrückt
function buzzer({sek=0,gesperrt=new Set(),aufl='Niemand weiss es',tick}={}){return P((res,off)=>{frageLive=true;off(()=>frageLive=false);const t0=performance.now();let u=null,zu=Infinity;const zeig=()=>G.teams.forEach((_,i)=>tm(i)?.classList.toggle('off',gesperrt.has(i)));zeig();
 // Es zählt, wer zuerst gedrückt hat, nicht wessen Druck zuerst ankam
 const erst=schnellster(off,(i,d)=>{S.buzz(G.teams[i].f);fxBuzz(i);dran(i);const s=Math.max(0,d.wann-t0)/1000;stat(i,'buzz');stat(i,'buzzT',s);res({t:i,s,rest:u?u.rest:0})}),ende=()=>{zu=performance.now();const v=Verzug.ms();v?off(nach(v,()=>res(null))):res(null)};
 off(druck((i,alt,d)=>{if(!gesperrt.has(i)&&d.wann<=zu)erst(i,d)}));
 if(sek)u=uhr(sek,()=>{const l=mitNachschlag(G.teams.map((_,i)=>i).filter(i=>!gesperrt.has(i)));if(!l.length)return ende();gesperrt=new Set(G.teams.map((_,i)=>i).filter(i=>!l.includes(i)));zeig();H?.neu();u=uhr(EXTRA,ende)});off(()=>u?.stopp());if(tick){const iv=setInterval(()=>offen()||tick(),100);off(()=>clearInterval(iv))}
 const c=$('#ctl');c.innerHTML=`<button class="b">${esc(aufl)}<kbd>Enter</kbd></button><p class="wieb">Wer es weiss, buzzert${mitH()?' am Handy':H?.leute().length?' am Handy oder mit der Taste':' mit der Taste'}.</p>`;c.firstChild.onclick=()=>res(null);off(()=>c.innerHTML='');off(onKey((e,inp)=>{if(!inp&&e.key==='Enter'){e.preventDefault();res(null)}}));off(()=>$$('.tm').forEach(e=>e.classList.remove('off')))})}
/* Alle Teams wählen, am Handy oder am PC. Die Wahl am PC verschwindet gleich wieder, damit niemand abschaut. sicht: Wahl bleibt stehen */
// kurz: Buchstaben für den PC, wenn die Texte dort zu viel Platz brauchen. Am Handy steht weiterhin der ganze Text
// sek: Danach gilt, was gewählt ist. Wer nichts gewählt hat, bekommt null
// sperr(i, j): Team i darf Antwort j nicht wählen
function alleWaehlen(opts,l='Auflösen',{sicht,kurz,sek,sperr,frei,wer=G.teams.map((_,i)=>i)}={}){const w=G.teams.map(()=>null);const n=opts.length,lang=!kurz&&opts.some(o=>String(o).trim().length>3),sp=lang?viele()?1:n>2?2:n:n>6?5:G.teams.length>4&&n>4?3:n,el=zellen('vote','vt',i=>`<div class="seg ${lang?'lang':''}" role="group" aria-label="${esc(G.teams[i].n)}" style="--sp:${sp}">${opts.map((o,j)=>`<button data-t="${i}" data-o="${j}" aria-pressed="false" ${sperr?.(i,j)?'disabled':''} ${kurz?`class="kbu" title="${esc(o)}"`:''}>${kurz?`<kbd>${esc(kurz[j])}</kbd><span>${esc(o)}</span>`:esc(o)}</button>`).join('')}</div>`,wer,frei?'data-flott="1"':'');el.onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;w[b.dataset.t]=+b.dataset.o;$$(`[data-t="${b.dataset.t}"]`,el).forEach(x=>x.setAttribute('aria-pressed',x===b));if(!sicht){b.closest('.vt').classList.add('verdeckt','da');tm(+b.dataset.t).classList.add('ok')}S.klick();if(wer.every(i=>w[i]!==null)&&$('#ctl button'))$('#ctl button').disabled=false;H?.pruefFertig()};const tip=!sicht&&!frei&&!mitH()?1:null;const war=weiter(l);if(tip)hinweis('Leise beraten, dann unten antippen. Die Wahl verschwindet sofort wieder.');if(!frei)$('#ctl button').disabled=true;const zu=()=>{const b=$('#ctl .p');if(b){b.disabled=false;b.click()}},u=sek?uhr(sek+8*wer.filter(i=>!hDa(i)).length,()=>!frei&&mitNachschlag(wer.filter(i=>w[i]===null)).length?u2=uhr(EXTRA,zu):zu()):null;let u2=null;return war.then(()=>{u?.weg();u2?.weg();el.remove();return w},e=>{u?.weg();u2?.weg();throw e})}
// Schätzungen am PC: Sobald das nächste Team tippt, ist die Zahl des letzten nicht mehr zu sehen
function verdecktTippen(el){el.addEventListener('focusout',e=>{const x=e.target,l=x.parentNode&&$('.les',x.parentNode);if(x.tagName!=='INPUT'||!x.value.trim()||/^(Keine|Bitte)/.test(l?.textContent||''))return;x.dataset.pc=1;x.classList.add('geheim');if(l)l.textContent='Abgegeben';tm(+x.parentNode.dataset.i)?.classList.add('ok');H?.pruefFertig()});el.addEventListener('focusin',e=>{if(e.target.dataset?.pc){e.target.classList.remove('geheim');tm(+e.target.parentNode.dataset.i)?.classList.remove('ok')}})}
// Nach dem Auflösen dürfen alle sehen, was getippt wurde
const aufgedeckt=()=>$('#ein .est')?.classList.add('auf'),zeigEingaben=()=>aufgedeckt()||$$('#ein .est input').forEach(x=>{x.classList.remove('geheim');delete x.dataset.pc;x.readOnly=true});
// Ist die Zeit um, geht es weiter wie mit dem Hauptknopf. Teams ohne Handy tippen nacheinander am PC und bekommen darum mehr Zeit
const zeitUm=()=>$('#ctl .p')?.click(),mitPC=sek=>sek+15*G.teams.filter((_,i)=>!hDa(i)).length;
// Wie setTimeout, aber die Zeit steht still, solange ein Fenster offen ist. Gibt die Aufräumfunktion zurück
function nach(ms,f){let l=performance.now();const iv=setInterval(()=>{const j=performance.now();if(!offen())ms-=document.hidden?j-l:Math.min(250,j-l);l=j;if(ms<=0){clearInterval(iv);f()}},16);return()=>clearInterval(iv)}
async function dreiZweiEins(t){const nl=normalLook(),el=add(`<div class="big ${nl?'dze':'pop'}" aria-live="assertive"></div>`),zeig=(n,k)=>{if(nl)el.innerHTML=`<b data-n="${k}">${esc(n)}</b>`;else el.textContent=n};for(const n of['3','2','1']){zeig(n,n);if(!nl){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}S.tock();await sleep(850)}zeig(t,0);S.start();await sleep(700);el.remove()}
/* Konfetti und alle anderen Effekte stehen in fx.js */
