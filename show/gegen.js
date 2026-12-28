// Alle gegen den Ersten: fünf Minispiele, in denen das führende Team allein gegen alle anderen antritt. Hier stehen Bild, Ton und Ablauf, die Regeln selbst in gegenregeln.js
/* Wer tritt allein an? Das führende Team. Bei Gleichstand, ohne Punkte oder wenn der Stand geheim ist, entscheidet das Los */
function spitze(){const p=G.teams.map(t=>t.p),m=Math.max(...p),l=G.teams.map((_,i)=>i).filter(i=>regel.dunkel||p[i]===m);return{e:l[Math.random()*l.length|0],l,los:l.length>1,geheim:!!regel.dunkel}}
const gegAndere=e=>G.teams.map((_,i)=>i).filter(i=>i!==e),gegNam=i=>esc(G.teams[i].n),gegKrone=()=>normalLook()?kroneSvg():symB('krone');
// Der Erste mit Umhang und Krone, für die Ansage und den Bosskampf
const bossFigur=(i,m='ok')=>`<div class="bofig" ${st(i)}><svg class="umh" viewBox="0 0 200 170" aria-hidden="true"><path d="M62 50Q100 74 138 50C168 78 186 118 192 160Q176 150 162 160Q148 168 132 160Q116 152 100 160Q84 168 68 160Q52 152 38 160Q24 168 8 160C14 118 32 78 62 50z" fill="#e4264f" stroke="#2b0f1e" stroke-width="7" stroke-linejoin="round"/><path d="M44 72C30 98 22 124 18 150M156 72C170 98 178 124 182 150" fill="none" stroke="#b0143a" stroke-width="7" stroke-linecap="round"/></svg><div class="bf-k">${av(i,m)}</div><div class="bf-kr">${gegKrone()}</div></div>`;
// Zeigt, wer es ist: Trommelwirbel, bei Gleichstand läuft das Los durch die Reihe. Liefert die Nummer des Teams
async function alleinWahl(titel='Alle gegen …'){const{e,l,los,geheim}=spitze();Ton.musik(null);
 buehne(`<h2>${titel}</h2><div class="gg-los" style="--n:${Math.min(5,G.teams.length)}">${G.teams.map((_,i)=>`<div data-i="${i}" ${st(i)}>${av(i)}</div>`).join('')}</div><p class="fact">${los?geheim?'Der Punktestand ist geheim. Darum entscheidet das Los.':'Gleichstand an der Spitze! Das Los entscheidet.':'Es trifft immer das Team, das gerade führt.'}</p>`,'nacht');
 const E=$$('.gg-los>div');E.forEach((x,i)=>x.classList.toggle('matt',!l.includes(i)));
 if(los){const n=l.length,k=l.indexOf(e),zug=Math.max(9,Math.ceil(9/n)*n)+k;for(let q=0;q<=zug;q++){E.forEach((x,i)=>x.classList.toggle('hell',i===l[q%n]));S.walze();await sleep(60+260*(q/zug)**3)}await sleep(350)}else{S.wirbel(1.1);await sleep(1250)}
 E.forEach((x,i)=>{x.classList.remove('hell','matt');x.classList.add(i===e?'er':'weg')});E[e].insertAdjacentHTML('beforeend',`<div class="gg-kr">${gegKrone()}</div>`);S.dong();$('#stage h2').innerHTML=`${titel.replace(' …','')} <em>${gegNam(e)}</em>!`;await sleep(1500);return e}
// Ansage mit beiden Rollen. eins und alle: Was tut der Erste, was tun die anderen? Die Rollen stehen auch auf den Handys
async function gegenAuf(eins,alle,knopf='Bereit'){const e=await alleinWahl(),a=gegAndere(e),n=gegNam(e);
 buehne(`<div class="gg"><div class="gg-s gg-1" ${st(e)}>${bossFigur(e,'yes')}<h3>${n}</h3><p>${eins}</p></div><b class="gg-vs">gegen</b><div class="gg-s gg-2"><div class="gg-rest" style="--n:${a.length<4?a.length:a.length<5?2:a.length<7?3:Math.ceil(a.length/2)}">${a.map(i=>`<div ${st(i)}>${av(i)}</div>`).join('')}</div><h3>${a.length>1?'Alle anderen':gegNam(a[0])}</h3><p>${alle}</p></div></div>`,'petrol');S.auf();
 if(H){H.spiel={feld:i=>i===e?{art:'dran',sp:1,t:'Ihr gegen alle!',s:eins}:{art:'schau',sp:1,t:`Alle gegen ${G.teams[e].n}`,s:alle},an(){}};H.neu()}
 try{await weiter(knopf)}finally{if(H){H.spiel=null;H.neu()}}return e}
// Schluss: Punkte verteilen und sagen, wer gewonnen hat. wert[i]: Leistung der anderen, grösser ist besser. held: Was die beste Hilfe geschafft hat
async function gegenEnde(e,sieg,wert,held){const T=G.teams.length,{p,best}=gegenPunkte(T,e,sieg,wert),a=gegAndere(e),f=x=>Math.round(x*preisF/10)*10;await sleep(300);
 add(`<div class="gg-ende" ${st(sieg||T<3&&!sieg?sieg?e:1-e:e)}><h2>${sieg?`Sieg für ${gegNam(e)}${T>2?', ganz allein':''}!`:T>2?`Geschafft! Sieg gegen ${gegNam(e)}!`:`Sieg für ${gegNam(1-e)}!`}</h2><div class="gg-si">${(sieg?[e]:a).map(i=>av(i,'yes')).join('')}</div>${best.length&&best.length<4?`<p>${sieg?'Trostpreis':'Beste Hilfe'}: <b>${namen(best)}</b>${held?`, ${held}`:''}</p>`:''}</div>`);
 p.forEach((x,i)=>f(x)&&punkte(i,f(x),{still:1}));(sieg?[e]:best.length?best:a).forEach(i=>stat(i,'arcade'));a.forEach(i=>laune(i,sieg?'sad':'yes'));if(!sieg)laune(e,'sad');sieg?S.fanfare():S.gut();S.jubel(1.4);konfetti(sieg?50:90);await sleep(700)}

/* ---------- Zeichnen auf der Arena ---------- */
// Flächen mit dunklem Rand und hartem Schatten, in jedem Look dieselben Formen
const gegForm=(x,p,f,s,v=3,li=1.6)=>{x.save();x.lineJoin='round';x.strokeStyle=arf().ink;x.lineWidth=li*2;x.stroke(p);x.translate(0,1);x.stroke(p);x.translate(0,-1);x.clip(p);x.fillStyle=s||f;x.fill(p);if(s){x.translate(-v*.6,-v);x.fillStyle=f;x.fill(p)}x.restore()};
const gegRund=(X,Y,a,b=a)=>{const p=new Path2D();p.ellipse(X,Y,Math.max(0,a),Math.max(0,b),0,0,7);return p};
// Figur an der Stelle X, Y mit Radius r. m = Stimmung (nur im normalen Look), d = Drehung, sx und sy = Dehnung, gestaucht wird auf dem Boden
function gegFig(x,FI,i,m,X,Y,r,d=0,sx=1,sy=1){const k=r/44,b=FI[i],c=b&&(b.width?b:b[m]||b.ok);x.save();x.translate(X,Y+r);x.scale(sx,sy);x.translate(0,-r);if(d)x.rotate(d);if(c)x.drawImage(c,-70*k,-92*k,140*k,150*k);else{x.fillStyle=tf(i);x.beginPath();x.arc(0,0,r,0,7);x.fill()}x.restore()}
const gegSch=(x,X,Y,a,b=a*.2)=>{x.fillStyle='rgb(20 4 14/.36)';x.beginPath();x.ellipse(X,Y,Math.max(.1,a),Math.max(.1,b),0,0,7);x.fill()};
// Krümel, Sterne, Schlamm: teile() rechnet einen Schritt und zeichnet
function gegTeile(){let l=[];return{wirf(n,X,Y,c,v=2,g=.12){if(spar())n>>=1;for(let q=0;q<n;q++){const w=Math.random()*Math.PI*2,k=v*(.4+Math.random()*.8);l.push({x:X,y:Y,vx:Math.cos(w)*k,vy:Math.sin(w)*k-v*.5,g,r:1.5+Math.random()*2.6,c:Array.isArray(c)?c[q%c.length]:c,l:24+Math.random()*26})}},
 rechne(){for(const p of l){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.l--}l=l.filter(p=>p.l>0)},mal(x){for(const p of l){x.fillStyle=p.c;x.globalAlpha=Math.min(1,p.l/12);x.fillRect(p.x-p.r/2,p.y-p.r/2,p.r,p.r)}x.globalAlpha=1}}}
// Zeitbalken ganz oben und ein Satz darunter
function gegUhr(x,rest,t,f){const A=arf();x.fillStyle=A.ink;x.fillRect(0,0,AW,7);x.fillStyle=rest<.2?A.hin:A.akz;x.fillRect(0,0,AW*Math.max(0,rest),5);if(t)schrift(x,t,AW/2,27,19,f||'#fff')}
const gegBoden=(x,b)=>{const A=arf();x.fillStyle=A.ink;x.fillRect(0,b,AW,AH-b);x.fillStyle=A.tisch[1];x.fillRect(0,b+1.6,AW,AH-b);x.fillStyle=A.tisch[0];x.fillRect(0,b+1.6,AW,6)};
// Nach dem Schluss malt die Szene kurz weiter, damit nichts einfriert
const gegAus=(s,ms)=>{let n=0;return P((res,off)=>{let raf,l=performance.now(),a=0;const f=t=>{a+=Math.min(100,t-l)*speed;l=t;while(a>=16){a-=16;n+=16;s(n)}if(n>=ms)return res();raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f);off(()=>cancelAnimationFrame(raf))})};

// alt bei den Tasten: So viele Sekunden Spielzeit ist der Druck schon alt, wenn er hier ankommt (Bildschirm und WLAN sind langsam)
/* Riesenjeton */
async function gegRiese(){const e=await gegenAuf('Ihr schwebt über dem Feld. Ein Druck, und ihr kracht herunter. Holt euch alle Herzen!','Ihr lauft von allein, ein Druck kehrt um. Fangt der Riese an zu zittern: weg da! Eure Herzen gehören euch gemeinsam.');
 const x=arenaAuf('Riesenjeton','aussen'),FI=await arenaLaden(34),T=G.teams.length,w=rieseWelt(T,e,AW),b=AH-24,gr=T>6?9.5:12,Q=gegTeile(),Z=G.teams.map(()=>({s:0})),voll=w.leben;let ruck=0;
 const hoch=()=>{const r=w.r,o=74,u=b-r.r;return r.ph==='schwebt'?o+Math.sin(w.t*.09)*4:r.ph==='zielt'?o-r.n*.9:r.ph==='faellt'?o-13+(u-o+13)*Math.min(1,(r.n/r.fall)**2):r.ph==='liegt'?u:u+(o-u)*(1-(1-r.n/24)**2)};
 const mal=()=>{leeren(x);x.save();if(ruck>0&&!RUHIG.matches)x.translate(Math.sin(w.t*2.3)*ruck,Math.cos(w.t*1.7)*ruck);gegBoden(x,b);const r=w.r,y=hoch(),nah=(y-40)/(b-r.r-40),ziel=r.ph==='zielt'||r.ph==='faellt';
  if(ziel){x.fillStyle='rgb(228 38 79/.34)';x.fillRect(r.x-r.r,y,r.r*2,b-y)}gegSch(x,r.x,b+5,r.r*(.55+.5*Math.max(0,nah)),5);
  w.L.forEach((l,i)=>{if(!l)return;const p=w.t*.27+i,h=l.platt?0:Math.abs(Math.sin(p))*4,un=w.t<l.un;gegSch(x,l.x,b+3,gr*.9,2.2);if(un&&w.t%10<4)x.globalAlpha=.4;const auf=l.platt?Math.max(.22,1-l.platt/14):1;gegFig(x,FI,i,l.platt?'sad':'ok',l.x,b-gr+1-h,gr,l.platt?0:l.d*.14,l.platt?1.75-.75*auf:1,l.platt?auf:1);x.globalAlpha=1;schrift(x,taste(i),l.x,b-gr*2-9-h,14,tf(i))});
  const zi=r.ph==='zielt'?Math.sin(w.t*1.9)*2.4:0,q=r.ph==='liegt'?Math.max(0,1-r.n/9)*.3:r.ph==='faellt'?-.14:0;gegFig(x,FI,e,r.ph==='liegt'?'yes':'ok',r.x+zi,y,r.r,r.ph==='schwebt'?r.d*.1:0,1+q,1-q);schrift(x,taste(e),r.x,y-r.r-12,18,tf(e));Q.mal(x);x.restore();
  gegUhr(x,1-w.t/w.max,`Noch ${w.leben} von ${voll} Herzen`,w.leben<voll*.3?arf().hell:'#fff')};
 alle(i=>pv(i,i===e?'Riese':''));wo('Riesenjeton');await los321(x,mal);Ton.musik('tempo');
 await schleife(16,()=>{const f=w.schritt();Q.rechne();ruck*=.86;for(const n of w.neu){if(n==='rums'){ruck=5;S.treffer();S.falle();Q.wirf(16,w.r.x-w.r.r,b,['#fff',arf().tisch[1]],2.6);Q.wirf(16,w.r.x+w.r.r,b,['#fff',arf().tisch[1]],2.6)}else{S.aus(n);Q.wirf(12,w.L[n].x,b-10,[tf(n),'#fff'],3);pv(n,`${w.L[n].hit}×${viele()?'':' platt'}`);laune(n,'sad')}}return f},mal,(i,alt=0)=>{if(w.druck(i,alt*1000)){if(i===e)S.rakete();else S.huepf(i)}});
 Ton.musik(null);const sieg=w.sieg;await gegAus(()=>{w.t++;Q.rechne();mal()},700);await gegenEnde(e,sieg,w.L.map(l=>l&&-l.hit),T>2&&'am seltensten platt')}

/* Hauruck: Tauziehen im Takt */
async function gegSeil(){const T=G.teams.length,e=await gegenAuf('Ihr zieht ganz allein. Drückt genau dann, wenn der Ring den Kreis trifft.',T>2?'Ihr zieht gemeinsam. Drückt genau, wenn der Ring den Kreis trifft. Es zählt euer Schnitt, also braucht es alle!':'Drückt genau dann, wenn der Ring den Kreis trifft.');
 const x=arenaAuf('Hauruck','aussen'),FI=await arenaLaden(30),a=gegAndere(e),w=seilWelt(T,e),b=AH-46,Q=gegTeile(),zug=G.teams.map(()=>0),mitte=AW/2,schl=54;let zeigt=0,ort=0,t=0,puls=0,fall=0;const gr=a.length<3?19:a.length<6?15:12,R=26;
 const ploetz=i=>{const j=a.indexOf(i),reihe=a.length>4?j%2:0,k=a.length>4?j>>1:j;return[mitte+schl+34+k*(gr*2.15)+reihe*gr,b-gr+(reihe?9:0)]};
 const mal=()=>{const A=arf();leeren(x);gegBoden(x,b+4);const s=-ort*(schl+22);
  // Schlamm in der Mitte, da will niemand hinein
  gegForm(x,gegRund(mitte,b+18,schl,13),'#8a5230','#6b3c22',3);x.fillStyle='#a96a40';for(const[p,q]of[[-22,14],[8,20],[27,15]]){x.beginPath();x.ellipse(mitte+p,b+q,5+Math.sin(t*3+p)*1.2,2.2,0,0,7);x.fill()}
  const y=b-14,l0=mitte-schl-36+s,r0=ploetz(a.at(-1))[0]+s+gr;x.lineCap='round';for(const[f,g]of[[A.ink,6.5],['#e8c48a',3.6]]){x.strokeStyle=f;x.lineWidth=g;x.beginPath();x.moveTo(l0-16,y+2);x.quadraticCurveTo(mitte+s,y+Math.sin(t*9)*1.5*(puls>0?0:1),r0,y+2);x.stroke()}
  x.fillStyle=A.hin;x.strokeStyle=A.ink;x.lineWidth=1.6;x.beginPath();x.moveTo(mitte+s-1,y);x.lineTo(mitte+s-7,y+19);x.lineTo(mitte+s+7,y+19);x.closePath();x.stroke();x.fill();x.fillStyle='#fff';x.fillRect(mitte-1,b-2,2,8);
  // Wer verliert, rutscht in den Schlamm
  const eine=(i,X,Y,r,seite)=>{const verl=fall&&(w.sieg?i!==e:i===e),z=zug[i],m=fall?(verl?'sad':'yes'):z>.5?'yes':'ok',hu=fall&&!verl?Math.abs(Math.sin(t*9+i))*9:0;if(verl){const k=Math.min(1,fall/.7);X+=(mitte+(i===e?-6:(a.indexOf(i)-(a.length-1)/2)*10)-X)*k;Y+=k*k*13-Math.sin(k*Math.PI)*26}gegSch(x,X,b+3,r*.9,2.6);gegFig(x,FI,i,m,X+seite*z*5,Y-hu,r,seite*(.12+z*.34)*(fall?0:1)+(verl?fall*3*-seite:0),1+z*.05,1-z*.08);if(!fall)schrift(x,taste(i),X,Y-r-9,14,tf(i))};
  eine(e,l0,b-R,R,-1);for(const i of a){const[X,Y]=ploetz(i);eine(i,X+s,Y,gr,1)}Q.mal(x);
  // Der Ring schliesst sich auf den Kreis
  if(!fall&&w.k<w.S.length){const d=w.S[w.k]-t,Y=78,g=20,nah=Math.abs(d)<.07;x.lineWidth=7;x.strokeStyle=A.ink;x.beginPath();x.arc(mitte,Y,g,0,7);x.stroke();x.fillStyle=nah||puls>0?A.akz:'rgb(255 255 255/.22)';x.beginPath();x.arc(mitte,Y,g,0,7);x.fill();x.lineWidth=3;x.strokeStyle='#fff';x.stroke();
   if(d>-.12&&d<1.05){const q=g+Math.max(-6,d*62);for(const[f,k]of[[A.ink,7],[A.akz,3.6]]){x.lineWidth=k;x.strokeStyle=f;x.beginPath();x.arc(mitte,Y,q,0,7);x.stroke()}}schrift(x,puls>0?'RUCK!':d<.36?'Hau …':'',mitte,Y+52,20,A.akz)}
  gegUhr(x,1-w.k/w.S.length,`Zug ${Math.min(w.S.length,w.k+1)} von ${w.S.length}`)};
 wo('Hauruck');await los321(x,mal);let hau=-1,ruck=-1;
 await schleife(16,()=>{t+=.016;Q.rechne();puls-=.016;for(let i=0;i<T;i++)zug[i]*=.9;ort+=(w.ort-ort)*.13;const s=w.S[w.k];if(s&&t>s-.3&&hau<w.k){hau=w.k;S.tock()}if(s&&t>=s&&ruck<w.k){ruck=w.k;puls=.2;S.pump(w.k)}
  const k=w.k,aus=w.bis(t);if(w.k>k){G.teams.forEach((_,i)=>{const q=w.G[i].letzt;pv(i,q===null?'Nichts':q>.85?'Top!':q>.55?'Gut':q>.15?'Na ja':'Mies')});if(Math.abs(w.neu)>.25)Q.wirf(8,mitte-ort*70+(w.neu>0?1:-1)*schl,b,['#8a5230','#a96a40'],2)}return aus},mal,(i,alt=0)=>{const q=w.druck(i,t-alt);if(q!==null)zug[i]=Math.max(.15,q)});
 // Endstand ziehen, dann platscht es
 w.ort=w.sieg?1:-1;await gegAus(()=>{t+=.016;ort+=(w.ort-ort)*.1;mal()},450);S.falle();let pl=0;await gegAus(n=>{t+=.016;fall=n/1000;Q.rechne();if(!pl&&fall>.62){pl=1;S.treffer();Q.wirf(46,mitte,b+10,['#8a5230','#a96a40','#6b3c22'],4.4,.16);wackeln(.8)}mal()},1700);
 await gegenEnde(e,w.sieg,w.G.map(g=>g.sum>0?Math.round(g.sum*100):null),T>2&&'zog am genausten')}

/* Ochs am Berg */
async function gegOchs(){const T=G.teams.length,halb=Math.ceil((T-1)/2),e=await gegenAuf('Ihr bewacht die Glocke und schaut weg. Ein Druck, und ihr dreht euch um. Wer dann noch läuft, fliegt zurück.',`Schleicht zur Glocke: Jeder Druck ist ein Schritt. Dreht sich die Wache, sofort still stehen! ${T>3?`${halb} von euch müssen ankommen.`:T>2?'Einer von euch muss ankommen.':''}`);
 const x=arenaAuf('Ochs am Berg','aussen'),FI=await arenaLaden(36),w=ochsWelt(T,e),a=gegAndere(e),Q=gegTeile(),o=w.o,Z=G.teams.map(()=>({h:0,p:0})),gr=a.length<3?17:a.length<6?13.5:10.5,oben=66,X0=34,X1=AW-104,gx=AW-52,gy=AH-74;let t=0,gl=0,fertig=0;
 const y=j=>a.length<2?AH-54:oben+gr+(AH-28-gr*2-oben)*j/(a.length-1);
 const ruecken=(X,Y,r)=>{gegForm(x,gegRund(X,Y,r),tf(e),undefined);x.save();x.strokeStyle='#fff7ea';x.lineWidth=r*.2;x.setLineDash([r*.46,r*.46]);x.beginPath();x.arc(X,Y,r*.86,0,7);x.stroke();x.restore();x.fillStyle='rgb(255 255 255/.2)';x.beginPath();x.arc(X,Y,r*.72,0,7);x.fill()};
 const mal=()=>{const A=arf();leeren(x);x.fillStyle='rgb(20 4 14/.34)';x.fillRect(0,oben-14,AW,AH-oben+14);a.forEach((i,j)=>{x.fillStyle='rgb(255 255 255/.16)';x.fillRect(X0-14,y(j)+gr+1.5,X1-X0+30,1.4)});
  const schaut=o.ph==='schaut';if(schaut||fertig&&w.sieg){x.fillStyle='rgb(255 224 120/.3)';x.beginPath();x.moveTo(gx-10,gy-8);x.lineTo(0,oben-14);x.lineTo(0,AH);x.lineTo(gx-10,gy+8);x.fill()}
  // Ziellinie und Glocke
  for(let k=0;k*9<AH-oben+14;k++){x.fillStyle=k%2?'#fff':A.ink;x.fillRect(X1+10,oben-14+k*9,5,9)}x.save();x.translate(gx-2,38);x.rotate(Math.sin(t*22)*Math.min(.6,gl));gl*=.97;gegForm(x,new Path2D('M-13 12Q-9 8-9-2Q-9-12 0-12T9-2Q9 8 13 12z'),'#ffc93c','#ef9a1f',3);gegForm(x,gegRund(0,15,3.4),'#ef9a1f');x.restore();
  a.forEach((i,j)=>{const l=w.L[i],z=Z[i];z.p+=(l.p-z.p)*.3;z.h*=.84;const X=X0+(X1-X0)*z.p+(l.da?20:0),Y=y(j)-z.h-(l.da?Math.abs(Math.sin(t*8+i))*7:0),ba=l.baff/55,still=schaut&&!l.baff&&!l.da;gegSch(x,X,y(j)+gr*.95,gr*.85,2);gegFig(x,FI,i,l.da?'yes':l.baff?'sad':'ok',X,Y-Math.sin(ba*Math.PI)*16,gr,l.baff?-ba*6.28:still?Math.sin(t*46+i)*.035:.1,1,1);if(!l.da)schrift(x,taste(i),X-gr-9,y(j)+5,13,tf(i))});
  // Die Wache: Rücken, Drehung, Gesicht
  const jub=fertig&&w.sieg,dr=jub?1:o.ph==='dreht'?o.n/w.dreht:schaut?1:o.ph==='zurueck'?1-o.n/12:0,br=Math.max(.06,Math.abs(1-2*dr)),R=34;gegSch(x,gx,gy+R+2,R*.9,5);x.save();x.translate(gx+(o.ph==='dreht'?Math.sin(t*60)*1.6:0),gy);x.scale(br,1);if(dr<.5)ruecken(0,0,R);else gegFig(x,FI,e,jub?'yes':'ok',0,0,R);x.restore();if(o.ph==='dreht'||schaut)schrift(x,o.ph==='dreht'?'!':'Halt!',gx-6,gy-R-13,o.ph==='dreht'?34:20,A.akz);else if(!jub&&o.ph==='weg'&&o.n<w.ruhe)schrift(x,'pfeift …',gx,gy-R-12,13,'#fff');schrift(x,taste(e),gx,gy+R+17,16,tf(e));Q.mal(x);
  gegUhr(x,1-w.t/w.max,`${w.da} von ${w.soll} am Ziel`)};
 alle(i=>pv(i,i===e?'Wache':''));wo('Ochs am Berg');await los321(x,mal);Ton.musik('lounge');
 await schleife(16,()=>{t+=.016;const f=w.schritt();Q.rechne();if(w.neu.includes('schaut'))S.dong();if(o.ph==='weg'&&o.n===w.ruhe)pv(e,'Bereit');return f},mal,(i,alt=0)=>{const r=w.druck(i,alt*1000),l=w.L[i];if(r==='dreht'){S.sirene();pv(e,'Schaut')}else if(r==='schritt'){Z[i].h=5;if(w.t%2)S.tick()}else if(r==='erwischt'){S.mies();laune(i,'sad');pv(i,'Zurück!');Q.wirf(10,X0+(X1-X0)*Z[i].p,y(a.indexOf(i)),[tf(i),'#fff'],2.6);nach(900/speed,()=>!l.da&&pv(i,''))}else if(r==='da'){S.ding();gl=1.4;pv(i,'Da!',1);laune(i,'yes');Q.wirf(16,X1+20,y(a.indexOf(i)),[tf(i),'#ffc93c','#fff'],3)}});
 Ton.musik(null);fertig=1;const sieg=w.sieg;if(!sieg){gl=2.4;S.glocken()}else S.zeit();await gegAus(()=>{t+=.016;Q.rechne();mal()},900);await gegenEnde(e,sieg,w.L.map(l=>l&&(l.da?200-l.da:Math.round(l.p*100)||null)),T>2&&(w.da?'zuerst an der Glocke':'am nächsten an der Glocke'))}

/* ---------- Penalty und Hütchenspiel: Bühne aus Elementen statt Leinwand ---------- */
// Dieselbe Landschaft wie in der Arena, darauf eigene Bilder. Das Merkzeichen .pads kommt weg, sonst könnten Teams mit mehreren Handys nicht wählen
function gegSzene(name,art,html){arenaAuf(name,art);const a=$('.arena');$('canvas',a).remove();$('#stage .pads').remove();a.insertAdjacentHTML('beforeend',html);return a}
const gegZug=(e,k,ms,o)=>e.animate(k,{duration:Math.max(1,ms/speed),fill:'forwards',easing:'ease-out',...o}),gegPads=l=>{$('#stage .pads')?.remove();add(pads());l.forEach((t,i)=>pv(i,t))};
const BALL70=`<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="#fff" stroke="#2b0f1e" stroke-width="5"/><path d="M30 18l11 8-4 13H23l-4-13z" fill="#2b0f1e"/><path d="M30 18V5M41 26l13-5M37 39l8 11M23 39l-8 11M19 26L6 21" stroke="#2b0f1e" stroke-width="4"/></svg>`;
const TOR70=`<svg class="tornetz" viewBox="0 0 600 260" preserveAspectRatio="none" aria-hidden="true"><path d="M20 250V16H580V250" fill="rgb(43 15 30/.4)"/><path d="${Array.from({length:18},(_,i)=>`M${20+i*33} 16V250`).join('')}${Array.from({length:8},(_,i)=>`M20 ${16+i*33}H580`).join('')}" stroke="rgb(255 255 255/.5)" stroke-width="2.5" fill="none"/><path d="M20 256V16H580V256" fill="none" stroke="#2b0f1e" stroke-width="24" stroke-linejoin="round"/><path d="M20 256V16H580V256" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round"/></svg>`;
async function gegTor(){const T=G.teams.length,n=torRunden(T),ziel=torZiel(T),e=await gegenAuf(`Ihr steht im Tor. Wählt heimlich eine Ecke. Ihr braucht ${ziel} Paraden in ${n} Runden.`,'Ihr schiesst alle gleichzeitig. Wählt heimlich: links, Mitte oder rechts. In der letzten Runde zählt jeder Schuss doppelt.'),a=gegAndere(e),tore=G.teams.map(()=>0);let par=0;
 for(let r=0;r<n;r++){const x2=r===n-1?2:1;wo(`Penalty, Durchgang ${r+1} von ${n}`);Ton.musik('spannung');
  const A=gegSzene('Penalty','aussen',`<div class="rasen"></div><div class="tor">${TOR70}<div class="th" ${st(e)}>${av(e)}</div></div><div class="schue" style="--n:${a.length}">${a.map(i=>`<div data-i="${i}" ${st(i)}>${av(i)}<em>${BALL70}</em></div>`).join('')}</div><h3 class="gg-ti">${x2>1?'Letzte Runde, alles zählt doppelt! ':''}Welche Ecke?</h3><p class="gg-st"><b>${par}</b> von ${ziel} Paraden</p>`);
  const w=await alleWaehlen(['Links','Mitte','Rechts'],'Auflösen',{sek:14,kurz:['←','↑','→']});Ton.musik(null);const sag=i=>i===e?`${par}/${ziel}`:`${tore[i]} ${tore[i]===1?'Tor':'Tore'}`;gegPads(G.teams.map((_,i)=>sag(i)));$('.gg-ti',A).textContent='Anpfiff!';S.pfiff();await sleep(1000);
  const R=A.getBoundingClientRect(),th=$('.th',A),tr=$('.tor',A).getBoundingClientRect(),mx=tr.left+tr.width/2,ecke=k=>mx+(k-1)*tr.width*.34;
  // Der Torwart springt. Hat er nichts gewählt, bleibt er verdutzt stehen und hält nichts
  if(w[e]!==null){const d=(w[e]-1);gegZug(th,[{transform:'none'},{transform:'scale(1.15,.78)',offset:.22},{transform:`translate(${d*tr.width*.2}px,${-tr.height*.3}px) rotate(${d*50}deg) scale(1,1.12)`,offset:.7},{transform:`translate(${d*tr.width*.34}px,${-tr.height*(d?.16:.3)}px) rotate(${d*82}deg)`}],620)}
  let hier=0;for(const i of mix(a)){const s=$(`.schue [data-i="${i}"]`,A),em=$('em',s),b=em.getBoundingClientRect(),k=w[i],halt=k===null||k===w[e],zx=(k===null?mx+tr.width*(Math.random()<.5?.66:-.66):ecke(k)+(Math.random()-.5)*tr.width*.13)-b.left-b.width/2,zy=(k===null?tr.top-tr.height*.5:tr.top+tr.height*(.3+Math.random()*.4))-b.top;
   gegZug(s.firstElementChild,[{transform:'none'},{transform:'translateY(8%) rotate(-14deg)',offset:.35},{transform:'translateY(-14%) rotate(16deg)',offset:.6},{transform:'none'}],420);S.huepf(i);
   gegZug(em,[{transform:'none'},{transform:`translate(${zx*.55}px,${zy*.8-R.height*.09}px) rotate(400deg) scale(.86)`,offset:.55,easing:'ease-in'},{transform:`translate(${zx}px,${zy}px) rotate(760deg) scale(.7)`}],520,{easing:'linear'});await sleep(500);
   if(halt){hier+=x2;par+=x2;S.treffer();if(k!==null)gegZug(em,[{transform:`translate(${zx}px,${zy}px) scale(.7)`},{transform:`translate(${zx*.8}px,${zy-R.height*.1}px) scale(.75) rotate(-200deg)`,offset:.4},{transform:`translate(${zx*.55}px,${R.height*.3}px) scale(.9) rotate(-500deg)`,opacity:0}],700);laune(i,'sad');pv(i,k===null?'Drüber!':'Parade')}
   else{tore[i]+=x2;S.muenze();gegZug($('.tornetz',A),[{transform:'none'},{transform:'scale(1.02,.97)'},{transform:'none'}],200);gegZug(em,[{transform:`translate(${zx}px,${zy}px) scale(.7)`},{transform:`translate(${zx}px,${tr.bottom-b.bottom}px) scale(.7) rotate(120deg)`}],420,{easing:'ease-in'});laune(i,'yes');pv(i,x2>1?'Tor! ×2':'Tor!')}
   $('.gg-st b',A).textContent=par;pv(e,`${par}/${ziel}`);await sleep(a.length>5?60:220)}
  $('.gg-ti',A).textContent=hier?`${hier} ${hier===1?'Parade':'Paraden'}!`:'Alle drin!';hier?S.staunen():S.jubel(1);if(hier)laune(e,'yes');await sleep(1700)}
 await gegenEnde(e,par>=ziel,tore.map((x,i)=>i===e||!x?null:x),T>2&&'die meisten Tore')}

// Hütchen: Die Münze liegt unter einem von vier, dann wird gemischt
const HUT70=`<svg viewBox="0 0 120 130" aria-hidden="true"><path d="M38 12Q60 4 82 12L104 112Q60 128 16 112z" fill="#b0143a" stroke="#2b0f1e" stroke-width="7" stroke-linejoin="round"/><path d="M40 14Q60 7 78 14L94 108Q56 120 20 110z" fill="#e4264f"/><path d="M30 60Q60 70 91 60L95 80Q60 92 25 80z" fill="#ffc93c"/></svg>`,MUENZ70=`<svg viewBox="0 0 80 50" aria-hidden="true"><ellipse cx="40" cy="29" rx="34" ry="16" fill="#2b0f1e"/><ellipse cx="40" cy="23" rx="34" ry="16" fill="#ffc93c" stroke="#2b0f1e" stroke-width="5"/><ellipse cx="40" cy="22" rx="20" ry="8" fill="none" stroke="#ef9a1f" stroke-width="5"/></svg>`;
async function gegHuet(){const T=G.teams.length,n=GEGM.huetchen.runden,N4=4,TR=3,e=await gegenAuf(`Ihr mischt die Hütchen. Mit eurem Knopf legt ihr pro Runde ${TR} Mal einen Trick drauf: einen blitzschnellen Doppelzug.`,'Eine Münze liegt unter einem Hütchen. Lasst sie nicht aus den Augen, und wählt danach das richtige. Liegt ihr zu oft daneben, gewinnt das Hütchenteam.'),a=gegAndere(e),gut=G.teams.map(()=>0);const verlauf=[];let quote=null,f=0,tipps=0;
 for(let r=0;r<n;r++){wo(`Hütchenspiel, Durchgang ${r+1} von ${n}`);const A=gegSzene('Hütchenspiel','aussen',`<div class="gtisch"></div><div class="spieler" ${st(e)}>${av(e)}</div><div class="huete">${Array.from({length:N4},()=>`<div class="hut"><div class="mz"></div><div class="hk">${HUT70}</div></div>`).join('')}</div><div class="hnr">${Array.from({length:N4},(_,j)=>`<div data-j="${j}"><b>${j+1}</b><span></span></div>`).join('')}</div><h3 class="gg-ti">Gut aufpassen!</h3><p class="gg-st"><b>${f}</b> von ${tipps} daneben</p>`),E=$$('.hut',A),
   x=j=>`translateX(${(j-1.5)*132}%)`,ort=[0,1,2,3],tempo=huetTempo(r,quote),muenze=Math.random()*N4|0;E.forEach((h,j)=>h.style.transform=x(j));
  const heben=(h,ms=380)=>gegZug($('.hk',h),[{transform:'none'},{transform:'translateY(-74%) rotate(-9deg)'}],ms),senken=h=>gegZug($('.hk',h),[{transform:'translateY(-74%) rotate(-9deg)'},{transform:'none'}],260,{easing:'ease-in'});
  $('.mz',E[muenze]).innerHTML=MUENZ70;await sleep(500);heben(E[muenze]);S.muenze();await sleep(1500);senken(E[muenze]);await sleep(280);S.tock();$('.mz',E[muenze]).style.opacity=0;
  // Mischen. Jeder Trick des Ersten schiebt einen schnellen Doppelzug ein
  gegPads(G.teams.map(()=>''));alle(i=>pv(i,i===e?`Noch ${TR}`:'Schaut!',i!==e));let frei=TR,offenT=0,alt=null;const weg=padDruck(i=>{if(i!==e||!frei)return;frei--;offenT++;pv(e,frei?`Noch ${frei}`:'Fertig',!frei);const s=$('.spieler',A);gegZug(s,[{transform:'none'},{transform:'translateY(-22%) rotate(8deg)'},{transform:'none'}],260)});
  try{Ton.musik('tempo');const zuege=8+r*2;for(let z=0;z<zuege||offenT;z++){const trick=offenT>0;if(trick){offenT--;$('.gg-ti',A).textContent='Trick!';z--}else $('.gg-ti',A).textContent='Gut aufpassen!';
    const p=huetZug(N4,alt),paare=[p];alt=p;if(trick)paare.push([0,1,2,3].filter(j=>!p.includes(j)));const ms=(trick?330:470)*tempo;S.wusch();
    for(const[u,v]of paare)for(const[von,nachP,vorne]of[[u,v,1],[v,u,-1]]){const h=E[ort.indexOf(von)];h.style.zIndex=vorne>0?3:1;h.dataset.neu=nachP;gegZug(h,[{transform:x(von)},{transform:`translateX(${((von+nachP)/2-1.5)*132}%) translateY(${vorne*20}%) scale(${1+vorne*.1})`,offset:.5},{transform:x(nachP)}],ms,{easing:'ease-in-out'})}
    await sleep(ms+30);E.forEach((h,j)=>{if(h.dataset.neu!==undefined){ort[j]=+h.dataset.neu;delete h.dataset.neu}})}}finally{weg()}
  Ton.musik('denk');$('#stage .pads')?.remove();$('.gg-ti',A).textContent='Wo liegt die Münze?';$('.hnr',A).classList.add('da');S.auf();const w=await alleWaehlen(['1','2','3','4'],'Auflösen',{sek:12,wer:a});Ton.musik(null);
  const ziel=ort[muenze],P=$$('.hnr>div',A);a.forEach(i=>w[i]!==null&&$('span',P[w[i]]).insertAdjacentHTML('beforeend',`<u ${st(i)}>${av(i)}</u>`));S.jetons();await sleep(900);S.wirbel(1);
  // Erst ein leeres Hütchen, dann das richtige
  const leer=mix([0,1,2,3].filter(j=>j!==ziel)).sort((p,q)=>w.filter(v=>v===q).length-w.filter(v=>v===p).length)[0];await sleep(1000);heben(E[ort.indexOf(leer)]);S.plopp();await sleep(700);$('.mz',E[muenze]).style.opacity=1;heben(E[muenze]);S.kasse();P[ziel].classList.add('ri');
  const ok=a.filter(i=>w[i]===ziel),ld=a.length-ok.length;verlauf.push([ld,a.length]);ok.forEach(i=>gut[i]++);a.forEach(i=>laune(i,ok.includes(i)?'yes':'sad'));f+=ld;tipps+=a.length;quote=ok.length/a.length;$('.gg-st',A).innerHTML=`<b>${f}</b> von ${tipps} daneben`;$('.gg-ti',A).textContent=ok.length===a.length?'Alle durchschaut!':ok.length?`Richtig: ${G.teams[ok[0]].n}${ok.length>1?` und ${ok.length-1} mehr`:''}`:'Alle reingefallen!';gegPads(G.teams.map((_,i)=>i===e?'':`${gut[i]}/${r+1}`));ok.length?S.gut():S.lacher();await sleep(2300)}
 await gegenEnde(e,huetSieg(verlauf),gut.map((x,i)=>i===e||!x?null:x),T>2&&'die schärfsten Augen')}

/* Anmelden. g heisst: alle gegen den Ersten, abschaltbar mit der Einstellung «gegen» */
Object.assign(mini,{
 riese:{g:1,n:'Riesenjeton',r:'Alle gegen den Ersten: Er schwebt als Riese über dem Feld und fällt auf Knopfdruck herunter. Die anderen laufen und weichen mit ihrem Knopf aus.',f:gegRiese},
 seil:{g:1,n:'Hauruck',r:'Alle gegen den Ersten: Tauziehen im Takt. Drückt genau dann, wenn der Ring den Kreis trifft. Wer genauer zieht, bleibt trocken.',f:gegSeil},
 ochs:{g:1,n:'Ochs am Berg',r:'Alle gegen den Ersten: Er bewacht die Glocke und dreht sich auf Knopfdruck um. Die anderen schleichen hin. Wer beim Umdrehen noch läuft, fliegt zurück.',f:gegOchs},
 torwart:{g:1,bed:['wahl','alle'],n:'Penalty',r:'Alle gegen den Ersten: Er steht im Tor, alle anderen schiessen. Jedes Team wählt heimlich links, Mitte oder rechts.',f:gegTor},
 huetchen:{g:1,bed:['wahl','alle'],n:'Hütchenspiel',r:'Alle gegen den Ersten: Er mischt die Hütchen und legt Tricks drauf. Die anderen müssen die Münze im Auge behalten.',f:gegHuet}});
Object.assign(PICS,{mi_riese:'schreck',mi_seil:'bund',mi_ochs:'glocke',mi_torwart:'ball',mi_huetchen:'zylinder'});
Object.assign(miniG,{riese:{n:'Bodenstampfer'},seil:{n:'Tauziehen.exe'},ochs:{n:'Stealth-Mission'},torwart:{n:'Elfmeter-Raid'},huetchen:{n:'Lootbox-Trick'}});
Object.assign(mini18,{riese:{n:'Schwerer Brocken'},seil:{n:'Zieh fester!'},ochs:{n:'Heimlich ins Zimmer'}});
// Punkte zum Vorlesen, bei halben Preisen entsprechend weniger
const gegPreise=(f=1)=>{const p=x=>Math.round(x*f/10)*10;return G.teams.length>2?`Gewinnt der Erste, bekommt er ${p(250)} Punkte, sonst alle anderen je ${p(150)}. Die beste Hilfe bekommt ${p(100)} extra.`:`Wer gewinnt, bekommt ${p(300)} Punkte, sonst gibt es ${p(100)}.`};
// Darf dieses Minispiel gerade drankommen?
const miniDa=k=>(!mini[k].h||mitH())&&(!mini[k].g||!!opt('gegen')&&G.teams.length>1);
