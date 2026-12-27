// Verzögerung ausgleichen: Ein Druck zählt für den Moment, den die Person gesehen hat, nicht für den, in dem er beim PC ankommt.
// Zwei Teile: Das Netz misst jedes Handy von allein (Ping), das Bild misst man einmal pro Abend (verzugAuf). Beschrieben in docs/AUFBAU.md
const Verzug=(()=>{
 const MAX=800,NETZMAX=400,PUFFER=150,K=new Map();let oft=0;// K: Handy -> {s: Messungen, alt: Alter der letzten Drücke, offen: unterwegs}
 const median=l=>{const a=[...l].sort((x,y)=>x-y),m=a.length>>1;return!a.length?0:a.length%2?a[m]:(a[m-1]+a[m])/2};
 const wert=()=>opt('verzug'),an=()=>wert()>=0,bild=()=>Math.max(0,wert());
 /* Netz: Wie beim Stellen einer Uhr. t0 raus, h = Uhr des Handys, t1 zurück. Je kürzer die Reise, desto genauer der Uhrenversatz */
 function ping(id,k){if(K.get(id)!==k)return;const n=++k.n;k.offen.set(n,performance.now());if(k.offen.size>9)k.offen.delete(k.offen.keys().next().value);k.sende({pi:n});k.to=setTimeout(()=>ping(id,k),n<9?130:2000)}
 function melde(id,sende){if(K.has(id))return;const k={s:[],alt:[],offen:new Map(),n:0,sende,to:0};K.set(id,k);ping(id,k)}
 function weg(id){clearTimeout(K.get(id)?.to);K.delete(id)}
 function versatz(k){const m=Math.min(...k.s.map(x=>x.rtt));return median(k.s.filter(x=>x.rtt<=m+8).map(x=>x.v))}
 function antwort(id,m){const k=K.get(id),t0=k?.offen.get(m.n),t1=performance.now();if(t0===undefined||!Number.isFinite(m.h))return;k.offen.delete(m.n);
  const x={rtt:t1-t0,v:m.h-(t0+t1)/2};
  // Passt die neue Messung nicht mehr zur alten Uhr, war das Handy im Schlaf: von vorne beginnen
  if(k.s.length&&Math.abs(x.v-versatz(k))>(x.rtt+Math.min(...k.s.map(q=>q.rtt)))/2+25)k.s=[];
  k.s.push(x);if(k.s.length>16)k.s.shift()}
 // Wie lange war der Druck unterwegs? Nie mehr, als zu den gemessenen Reisen passt. So bringt eine erfundene Zeit nichts
 function netz(id,z){const k=K.get(id);if(!an()||!k?.s.length||!Number.isFinite(z))return 0;
  const a=Math.max(0,Math.min(NETZMAX,Math.max(120,1.5*Math.max(...k.s.map(x=>x.rtt))),performance.now()-z+versatz(k)));k.alt.push(a);if(k.alt.length>8)k.alt.shift();return a}
 // So lange braucht dieses Handy auch an schlechten Tagen (jede zehnte Reise dauert länger)
 const streu=k=>{const l=[...k.s.map(x=>x.rtt/2),...k.alt].sort((a,b)=>a-b);return l.length?Math.min(PUFFER,l[Math.floor((l.length-1)*.9)]):0};
 const netzMax=ohne=>an()?Math.max(0,...[...K].filter(([id])=>id!==ohne).map(([,k])=>streu(k))):0;
 // Alles zusammen in echten Millisekunden: So lange kann nach dem Ende noch ein gültiger Druck eintreffen
 const ms=()=>an()?bild()+netzMax():0;
 return{MAX,misst:null,an,bild,wert,netz,melde,weg,antwort,ms,
  // Tiefe des Gedächtnisses in Schritten zu dt Millisekunden Spielzeit
  tiefe:dt=>Math.ceil(ms()*speed/dt),
  // Wie ms(), aber in Sekunden Spielzeit
  sek:()=>ms()*speed/1000,
  // Wer drückt zuerst? So lange könnte ein früherer Druck noch unterwegs sein. Höchstens 80 ms, das merkt niemand
  fenster:d=>Math.min(80,Math.max(0,netzMax(d.id)-(d.netzMs||0))),
  setz(v){v=Math.round(+v);if(!Number.isFinite(v))return;store.set('verzug',v<0?-1:Math.min(MAX,v))},
  gemessen(){const m=store.get('verzugMess',null);return m&&Date.now()-m.zeit<432e5?m:null},
  bericht(){const l=[...K.values()].filter(k=>k.s.length);return(an()?`Bild ${bild()} ms`:'Ausgleich AUS')+(l.length?`, Handys ${l.map(k=>Math.round(median(k.s.map(x=>x.rtt))/2)).join(' / ')} ms`:'')},
  // Kurzer Hinweis unter den Regeln schneller Spiele, nur wenn er etwas nützt
  satz(){return!an()||this.gemessen()||oft++>5?'':bild()?`<span class="vzs">Bild ${bild()} ms verspätet, das wird eingerechnet. Neu messen mit F8.</span>`:'<span class="vzs">Kommt das Bild kabellos auf den Fernseher? Mit F8 einmal die Verzögerung messen, dann ist es fair.</span>'},
  median}})();

/* Wer drückt zuerst? Sammelt kurz und nimmt dann den frühesten Druck, nicht den, der zuerst ankam. fertig(i, d) kommt genau einmal */
function schnellster(off,fertig){const l=[];let t=0,zu=false;off(()=>{zu=true;clearTimeout(t)});
 const los=()=>{if(zu)return;zu=true;const x=l.sort((a,b)=>a.d.wann-b.d.wann)[0];if(H){H.letzter=x.name;H.letzteFig=x.fig}try{fertig(x.i,x.d)}finally{if(H){H.letzter='';H.letzteFig=null}}};
 return(i,d)=>{if(zu)return;l.push({i,d,name:H?.letzter||'',fig:H?.letzteFig||null});if(t)return;const f=Verzug.fenster(d);if(f>2)t=setTimeout(los,f);else los()}}
/* Wie nach(), aber zum Schluss bleibt noch so lange offen, wie ein gültiger Druck unterwegs sein kann. zu(): Ab jetzt ist am Fernseher nichts mehr da */
function frist(off,ms,ende,zu){off(nach(ms,()=>{const v=Verzug.ms();zu?.();if(v)off(nach(v,ende));else ende()}))}

/* Spielschleife mit Gedächtnis für die Arena. Kommt ein Druck verspätet an, spult sie zurück, setzt ihn an der richtigen Stelle ein und rechnet bis jetzt neu.
   F: Liste der Teams (x, y, tot, l, un), merke(): Kopie des Zustands, stelle(s): zurück zu dieser Kopie, taste(i, d, neu): neu nur beim ersten Mal, danach(): nach dem Spulen.
   In schritt() Zufall nur mit wurf(), Klänge und Kacheln nur in ereignis(): Sie kommen erst, wenn kein Druck sie mehr ändern kann. Ohne Verzögerung läuft alles wie in schleife() */
let saat=null,sammel=null,spul=null;
const wurf=()=>{if(saat===null)return Math.random();saat=saat+0x6D2B79F5|0;let t=Math.imul(saat^saat>>>15,1|saat);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const ereignis=f=>{if(sammel)sammel.push(f);else f()};
const merkL=L=>L.map(o=>[o,{...o}]),stellL=(L,s)=>{L.length=0;for(const[o,v]of s){Object.assign(o,v);L.push(o)}};
// So sieht man die Teams: Wer nur vielleicht raus ist, steht noch. Sprünge durch das Spulen gleiten kurz aus
function sicht(F){const s=spul;if(!s||s.F!==F)return F;return F.map((f,i)=>{const o=s.ver[i],c=s.fest[i],vl=c[0]!==f.tot||c[1]!==f.l;if(!vl&&Math.abs(o.x)+Math.abs(o.y)<.5)return f;
 const v={...f};if(s.glatt){v.x+=o.x;v.y+=o.y}if(vl){[v.tot,v.l,v.un]=c;if(f.yv!==undefined)v.y=f.yv}if(f.f>0)f.f--;return v})}
function spulen(dt,{F,merke,stelle,schritt,mal,taste,danach,glatt=true,pad=padDruck}){const L=Verzug.tiefe(dt);
 if(!L)return schleife(dt,schritt,mal,(i,alt,d)=>taste(i,d,true),pad);
 return P((res,off)=>{let raf,l=performance.now(),a=0,n=0,fest=0,ende=-1;const hist=new Map(),lage=()=>F.map(q=>[q.tot,q.l,q.un]);
  const h=k=>{let x=hist.get(k);if(!x)hist.set(k,x={d:[],e:[]});return x};
  saat=Math.random()*2**32|0;spul={F,glatt,fest:lage(),ver:F.map(()=>({x:0,y:0}))};off(()=>{cancelAnimationFrame(raf);saat=sammel=spul=null});
  const rechne=k=>{const x=h(k);x.s=merke();x.z=saat;sammel=x.e=[];try{for(const q of x.d){const neu=q.neu;q.neu=false;taste(q.i,q.d,neu)}if(schritt())ende=k}finally{sammel=null}x.n=lage()};
  // Ein Schritt weiter. Was L Schritte alt ist, gilt endgültig
  const weiterS=()=>{if(ende<0)rechne(n);else h(n);n++;for(const o of spul.ver){o.x*=.82;o.y*=.82}
   for(;fest<n-L;fest++){const x=hist.get(fest);hist.delete(fest);if(x.n)spul.fest=x.n;x.e.forEach(f=>f());if(fest===ende)return true}return false};
  off(pad((i,alt,d)=>{const s=Math.min(L,Math.max(0,Math.round((alt*1000-(performance.now()-l)*speed-a)/dt))),z=Math.max(fest,n-s);if(ende>=0&&z>ende)return;
   h(z).d.push({i,d,neu:true});if(z===n)return;
   const vor=F.map(q=>[q.x,q.y]),x=hist.get(z);stelle(x.s);saat=x.z;ende=-1;let k=z;for(;k<n&&ende<0;k++)rechne(k);for(;k<n;k++){const y=h(k);y.e=[];y.n=undefined}
   if(glatt)F.forEach((q,j)=>{const o=spul.ver[j];o.x+=vor[j][0]-q.x||0;o.y+=vor[j][1]-q.y||0});danach?.()}));
  const f=j=>{a+=Math.min(250,j-l)*speed;l=j;if(offen())a=0;let k=0;while(a>=dt&&k++<60){a-=dt;if(weiterS()){mal();res();return}}if(k)mal();raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)})}

/* Zwei Tasten pro Team ohne Handy, für Spiele mit links und rechts. Zum Buchstaben des Teams kommt die nächste freie Taste daneben, die linke von beiden lenkt nach links */
const REIHEN=[['1234567890',0],['QWERTZUIOP',.5],['ASDFGHJKL',.75],['YXCVBNM',1.25]];
function lenkTasten(){const ort={};REIHEN.forEach(([r,v],y)=>[...r].forEach((c,x)=>ort[c]=[x+v,y]));const weg=new Set(G.teams.map(t=>t.k.toUpperCase()));
 return G.teams.map(t=>{const k=t.k.toUpperCase(),o=ort[k]||[9,2],weit=c=>Math.abs(ort[c][0]-o[0])+1.7*Math.abs(ort[c][1]-o[1]),p=Object.keys(ort).filter(c=>!weg.has(c)).sort((a,b)=>weit(a)-weit(b))[0];weg.add(p);return ort[p][0]<o[0]?[p,k]:[k,p]})}
let lenkAn=null;// die Tasten, solange gelenkt wird
const lenkText=i=>hDa(i)?'':(lenkAn||lenkTasten())[i].join(' ');
function lenkZeig(an){lenkAn=an?lenkTasten():null;G.teams.forEach((t,i)=>{const e=tm(i)&&$('.key',tm(i));if(e){e.classList.toggle('zwei',!!an);e.innerHTML=an?lenkAn[i].map(k=>`<i>${esc(k)}</i>`).join(''):esc(t.k)}})}

/* Bild messen: Ein Ball springt ganz gleichmässig, alle tippen, wenn er aufkommt. Ohne Ton, denn der kann anders verspätet sein */
const SCHLAG=1200;// Millisekunden. Muss grösser sein als die grösste Verzögerung, sonst weiss man nicht, welcher Sprung gemeint war
// d: Liste der Abweichungen pro Gerät. Liefert {ms, streu, n} oder null, wenn zu wenig oder zu ungenau getippt wurde
function verzugRechnen(d){const M=Verzug.median,g=[...d.values()].filter(l=>l.length>=5).map(l=>{const m=M(l);return{m,s:M(l.map(x=>Math.abs(x-m)))}}).filter(x=>x.s<=90);
 if(!g.length)return null;const m=M(g.map(x=>x.m));return{ms:m<30?0:Math.min(Verzug.MAX,Math.round(m/10)*10),streu:Math.round(M(g.map(x=>x.s))),n:g.length}}
function verzugZeile(k='oz'){const w=Verzug.wert();return`<div class="${k} vzr"><b>Verspätetes Bild ausgleichen</b><div class="vzl"><button type="button" class="b kl" data-vz="aus" aria-pressed="${w<0}">Aus</button><input type="range" min="0" max="${Verzug.MAX}" step="10" value="${Math.max(0,w)}" data-vz="regler" aria-label="Verzögerung des Bildes in Millisekunden"><output>${w<0?'aus':w+' ms'}</output><button type="button" class="b kl" data-vz="mess">Messen</button></div></div>`}
// Gilt für Einrichtung und Fenster. Ein Klick auf «Messen» öffnet die Messung
document.addEventListener('input',e=>{if(e.target.dataset?.vz!=='regler')return;Verzug.setz(e.target.value);const r=e.target.closest('.vzr');$('output',r).textContent=Verzug.wert()+' ms';$('[data-vz=aus]',r).setAttribute('aria-pressed','false')});
document.addEventListener('click',e=>{const b=e.target.closest?.('button[data-vz]');if(!b)return;S.klick();if(b.dataset.vz==='mess')return verzugMessen();const r=b.closest('.vzr'),w=Verzug.an()?-1:+$('input',r).value;Verzug.setz(w);b.setAttribute('aria-pressed',w<0);$('output',r).textContent=w<0?'aus':w+' ms'});
function verzugAuf(oben=''){ueber(`<h2>Kommt das Bild verspätet?</h2>${oben||'<p>Kabellos auf den Fernseher (Chromecast, AirPlay) kommt das Bild oft eine Viertelsekunde später an. In schnellen Spielen drückt ihr dann richtig und seid trotzdem zu spät. Einmal messen, und die Show rechnet es ein. Mit Kabel ist meist nichts zu tun.</p>'}
 ${verzugZeile('vzf')}<p class="sm">Die Verzögerung der Handys im WLAN misst die Show von allein. «Aus» schaltet beides ab.</p>
 <div class="row"><button class="b p" data-a="mess">${oben?'Nochmals messen':'Jetzt messen'}</button><button class="b" data-a="zu">Fertig</button></div>`,a=>a==='mess'?verzugMessen():zu())}
function verzugMessen(schlaege=13){Ton.musik(null);Ton.stopp();
 ueber(`<h2>Tippt mit!</h2><p class="vzt">Tippt jedes Mal <b>genau dann, wenn der Ball den Boden berührt</b>. Am Handy oder mit der Leertaste. Schaut nur auf den Fernseher.</p><div class="vzb" aria-hidden="true"><i></i><u></u></div><p class="vzn" aria-live="polite">Zuerst nur zuschauen …</p><div class="row"><button class="b" data-a="zu">Abbrechen</button></div>`,()=>zu());
 document.activeElement?.blur();const ball=$('.vzb i'),text=$('.vzn'),t0=performance.now()+SCHLAG,d=new Map();let raf=0,alt=null;
 const tipp=(wer,wann)=>{const r=wann-t0,n=Math.floor((r+200)/SCHLAG);/* Die ersten zwei Sprünge sind zum Einfühlen */if(n<2||n>=schlaege)return;const l=d.get(wer)||[];d.set(wer,l);l.push(r-n*SCHLAG);text.textContent=`${d.size===1?'':d.size+' Leute tippen mit. '}Noch ${Math.max(0,schlaege-1-n)} Mal`};
 const taste=e=>{if(e.key==='Escape'||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)tipp('t'+e.key,performance.now())};
 const weg=()=>{cancelAnimationFrame(raf);removeEventListener('keydown',taste,true);Verzug.misst=null;H?.neu()};
 addEventListener('keydown',taste,true);Verzug.misst=(id,netz)=>tipp('h'+id,performance.now()-netz);zuFn=weg;H?.neu();
 const f=()=>{if(!ball.isConnected)return weg();const r=performance.now()-t0,p=((r/SCHLAG)%1+1)%1,y=4*p*(1-p),q=y<.06?1-y/.06:0;ball.style.transform=`translate(-50%,${(-y*190+q*7).toFixed(1)}px) scale(${1+q*.16},${1-q*.2})`;
  const n=Math.floor(r/SCHLAG);if(n!==alt){alt=n;if(n>=0&&n<2)text.textContent='Fühlt euch ein …';else if(n===2)text.textContent='Jetzt zählt es!'}
  if(r>schlaege*SCHLAG){weg();zuFn=null;return verzugFertig(verzugRechnen(d),d.size)}raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
function verzugFertig(e,n){if(!e)return verzugAuf(`<p><b>${n?'Das war zu ungleichmässig.':'Niemand hat getippt.'}</b> Es wurde nichts geändert. Tippt etwa zehnmal im gleichen Takt wie der Ball.</p>`);
 Verzug.setz(e.ms);store.set('verzugMess',{ms:e.ms,streu:e.streu,zeit:Date.now()});if(G.phase==='start')setupMal?.();S.gut();
 verzugAuf(`<p><b>${e.ms?`Euer Bild kommt etwa ${e.ms} Millisekunden zu spät.`:'Euer Bild kommt pünktlich.'}</b> ${e.ms?'Das rechnet die Show ab jetzt bei allen schnellen Spielen ein.':'Es gibt nichts auszugleichen.'}${e.streu>45?' Die Messung schwankt ziemlich, messt zur Sicherheit nochmals.':''}</p>`)}
$('#bTakt').onclick=()=>verzugAuf();
