// Das Bild der Arena: vier Ebenen, die nur per transform wandern, darüber eine Leinwand mit fertigen Sprites.
// Gespielt wird auf 270 Punkten Höhe, die Breite AW füllt den Bildschirm: rund 620 auf einem normalen Fernseher. AF ist das Verhältnis zur Breite von 480,
// auf die alle Spiele abgestimmt sind. Was waagrecht läuft, wird damit malgenommen, dann ist ein breiter Bildschirm weder leichter noch schwerer
let AW=480,AF=1;const AH=270,arenaK=()=>gam?1:2.5;
const ARF={// Farben je Look: Schrift, Akzent, Schatten, Hindernis, Hindernis hell, Tisch, Tischrand, Bahn dunkel und hell
 studio:{f:'"Bagel Fat One"',g:.8,akz:'#ffc93c',ink:'#2b0f1e',hin:'#e4264f',hell:'#ff9fb8',tisch:['#0f7079','#0b5c63'],rand:['#fff7ea','#ead3b4'],bahn:['rgb(43 15 30/.5)','rgb(43 15 30/.34)']},
 pixel:{f:'"Jersey 10"',g:1,akz:'#b6ff2e',ink:'#07071a',hin:'#e3125f',hell:'#ff7ab0',tisch:['#e8d9b5','#cbb988'],rand:['#e3125f','#8c0d40'],bahn:['rgb(7 7 26/.72)','rgb(7 7 26/.55)']},
 schnitt:{f:'"Londrina Dick"',g:1,akz:'#fff0cb',ink:'#2b0f2e',hin:'#9c2440',hell:'#e4695b',tisch:['#fff1d6','#ecd2a6'],rand:['#c04663','#5f1d4e'],bahn:['rgb(95 29 78/.55)','rgb(95 29 78/.36)']},
 club:{f:'"Abril Fatface"',g:.86,akz:'#ffc2b3',ink:'#16020a',hin:'#e0113f',hell:'#ff9db0',tisch:['#4d0a22','#1c020b'],rand:['#ffe9b0','#a8691a'],bahn:['rgb(22 2 10/.62)','rgb(22 2 10/.44)']}},arf=()=>ARF[lookJetzt()];
// Baut das Spielfeld. art: aussen (Landschaft), innen (nur der Himmel, abgedunkelt) oder tisch (Filz)
function arenaAuf(name,art){tafeln.clear();if(normalLook()){AS.leer();AS.neu()}buehne(`<div class="arena ${art}" role="img" aria-label="Spielfeld ${name}"><i class="himmel"></i>${art==='aussen'?'<i class="fern"></i><i class="mittel"></i><i class="boden"></i>':''}<canvas></canvas></div>${pads()}`,'nacht');const r=$('#sw').getBoundingClientRect(),c=$('.arena canvas');AW=Math.round(Math.max(400,Math.min(780,AH*r.width/Math.max(200,r.height)))/2)*2;AF=AW/480;$('.arena').style.setProperty('--k',480/AW);c.width=AW*arenaK();c.height=AH*arenaK();return feld()}
const feld=()=>{const x=$('.arena canvas').getContext('2d'),k=arenaK();x.setTransform(k,0,0,k,0,0);x.imageSmoothingEnabled=!gam;x.imageSmoothingQuality=normalLook()?'low':'medium';/* Die Bilder von AS liegen schon in der richtigen Grösse bereit, Zwischenstufen rechnen kostet dort nur Zeit */return x};
const leeren=x=>x.clearRect(0,0,AW,AH);
// Landschaft verschieben: hinten langsam, vorne im Tempo des Spiels
function wandern(weg){const a=$('.arena');if(!a)return;for(const[n,v]of[['.fern',.22],['.mittel',.5],['.boden',1]]){const e=$(n,a);if(e)e.style.transform=`translate3d(${(-((weg*v)%480)/(AW+480)*100).toFixed(3)}%,0,0)`}}
const arenaDa=()=>bogenLaden(lookJetzt(),'arena','himmel','fern','mittel','boden'),arenaSp=()=>bogenDa.get(`looks/${lookJetzt()}-arena.webp`);
// Ein Ausschnitt aus dem Bogen <look>-arena, Masse wie in werkzeuge/zeichnen/arenabilder.js
function spr(x,sx,sy,sw,sh,X,Y,w,h){const b=arenaSp();if(b?.complete&&b.width)x.drawImage(b,sx,sy,sw,sh,X,Y,w,h)}
const huhnSpr=(x,f,hoch,X,Y,s)=>spr(x,f*132,hoch?132:0,132,132,X-s*.5,Y-s*.56,s,s);
// Pfosten von oben oder unten, das Ende mit der Kappe zeigt zur Lücke
function pfosten(x,X,Y,b,h,oben){const w=b*1.56,k=w/120;if(h<=0)return;x.save();x.translate(X+b/2-w/2,Y);if(oben)x.scale(1,-1);const n=Math.min(480,h/k);spr(x,0,264,120,n,0,0,w,n*k);x.restore()}
// Schrift als fertige Tafel, sonst rechnet die Leinwand jeden Umriss in jedem Bild neu
const tafeln=new Map();function schrift(x,t,a,b,g=16,f='#fff',al='center'){const A=arf(),k=arenaK();if(gam){x.font=`${g}px ${A.f},monospace`;x.textAlign=al;x.fillStyle=A.ink;x.fillText(t,a+1,b+1);x.fillText(t,a-1,b+1);x.fillText(t,a+1,b-1);x.fillStyle=f;x.fillText(t,a,b);return}
 const id=t+'|'+g+'|'+f;let c=tafeln.get(id);if(!c){if(tafeln.size>220)tafeln.clear();c=document.createElement('canvas');const q=c.getContext('2d'),s=g*A.g*k,fo=`${s}px ${A.f},system-ui,sans-serif`;q.font=fo;c.width=Math.ceil(q.measureText(t).width+s*.5);c.height=Math.ceil(s*1.5);q.font=fo;q.textAlign='center';q.lineJoin='round';q.lineWidth=s*.26;q.strokeStyle=A.ink;q.strokeText(t,c.width/2,s*1.06);q.fillStyle=f;q.fillText(t,c.width/2,s);tafeln.set(id,c)}
 const w=c.width/k,h=c.height/k;x.drawImage(c,al==='center'?a-w/2:al==='right'?a-w:a,b-h/1.5,w,h)}
// Klotz mit Licht oben und Schatten unten, in Pixel mit harten Kanten
function klotz(x,X,Y,w,h,f,r=3){const A=arf();if(gam){x.fillStyle=A.ink;x.fillRect(X-1,Y-1,w+2,h+2);x.fillStyle=f;x.fillRect(X,Y,w,h);x.fillStyle='rgb(255 255 255/.4)';x.fillRect(X,Y,w,2);x.fillStyle='rgb(0 0 0/.25)';x.fillRect(X,Y+h-2,w,2);return}
 r=Math.min(r,w/2,h/2);const p=(a,b,c,d,q)=>{x.beginPath();x.roundRect?x.roundRect(a,b,c,d,Math.max(0,q)):x.rect(a,b,c,d);x.fill()},pa=look==='schnitt'&&!heiss;x.fillStyle=pa?'rgb(37 8 31/.4)':A.ink;p(X-(pa?-.6:1.2),Y-(pa?-1.6:1.2),w+(pa?0:2.4),h+(pa?0:3.2),r+(pa?0:1.2));x.fillStyle=f;p(X,Y,w,h,r);
 if(!pa){x.fillStyle='rgb(255 255 255/.38)';p(X+1,Y+.8,w-2,Math.min(h*.34,4),r*.8);x.fillStyle='rgb(20 4 14/.24)';p(X+.5,Y+h-Math.min(h*.24,3),w-1,Math.min(h*.24,3),r*.8)}}
// Die eigenen Figuren der Teams, einmal gerastert. Hüte ragen oben hinaus, darum ist das Bild höher als die Figur
async function figBilder(){return Promise.all(G.teams.map(async(_,i)=>{const b=new Image(),m=gam?1.0:3.2;b.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(140*m)}" height="${Math.round(150*m)}" viewBox="0 0 140 150">${inSvg(av(i),20,42,100)}</svg>`);try{await b.decode()}catch{return null}return b}))}
// Mitte des Körpers bei X, Y mit Radius r. d = Drehung, q = Stauchen
function figur(x,b,i,X,Y,r,d=0,q=0){const k=r/44;x.save();x.translate(X,Y);if(d)x.rotate(d);if(q)x.scale(1+q,1-q);if(b)x.drawImage(b,-70*k,-92*k,140*k,150*k);else{x.fillStyle=tf(i);x.beginPath();x.arc(0,0,r,0,7);x.fill()}x.restore()}
// Alles laden, bevor es losgeht. Mit P, damit «Spiel beenden» auch hier greift. r = grösster Radius der Figuren in diesem Spiel
const arenaLaden=r=>P(res=>{Promise.all([normalLook()?AS.figuren(r):figBilder(),arenaDa()]).then(([f])=>res(f),()=>res([]))});

/* Der normale Look malt die Arena selbst: Hügel, Möbel aus dem Studio, Staub, Splitter, Ruck und Gesichter.
   Gerechnet wird weiter in arena.js und neu2.js. Hier wird nur gemalt, was dort schon feststeht: Kein Rückweg in die Regeln.
   Alles liegt als fertiges Bild bereit (bild), pro Runde wird nur noch gelegt, gedreht und gestaucht */
// Kurze Bewegung an einem Element der Bühne, nur im normalen Look. Stört nichts, wenn das Element inzwischen weg ist
const zuck=(e,k,ms,o)=>{if(e&&normalLook()&&!RUHIG.matches)e.animate(k,{duration:ms,easing:'ease-out',...o})};
const AS=(()=>{
 const K=2.5,D='#2b0f1e',W='#fff7ea',GE='#ffc93c',PI=Math.PI,zu=(a,b,v)=>Math.max(a,Math.min(b,v)),zf=(a,b)=>a+Math.random()*(b-a);
 let tl=[],ruck=0,lz=0,u=0,Z=[],sieg=new Set(),wort=null,lauf=0;const lager=new Map();
 // Fertiges Bild mit Rand ringsum. Wird einmal gemalt und danach nur noch gelegt
 const bild=(id,w,h,f,r=0)=>{let c=lager.get(id);if(!c){c=document.createElement('canvas');c.width=Math.ceil((w+2*r)*K);c.height=Math.ceil((h+2*r)*K);const q=c.getContext('2d');q.scale(K,K);q.translate(r,r);f(q);c.b=w+2*r;c.h=h+2*r;c.r=r;lager.set(id,c)}return c};
 const lege=(x,c,X,Y)=>x.drawImage(c,X-c.r,Y-c.r,c.b,c.h);
 /* Der Strich: dunkler Umriss, eine Farbe, ein harter Schatten rechts unten */
 const rund=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p},scheibe=(x,y,a,b=a)=>{const p=new Path2D();p.ellipse(x,y,a,b,0,0,7);return p};
 const form=(q,p,f,s,v=1.6,li=1.3)=>{if(li){q.lineJoin='round';q.strokeStyle=D;q.lineWidth=li*2;q.stroke(p);q.fillStyle=D;q.translate(0,.7);q.stroke(p);q.translate(0,-.7)}q.save();q.clip(p);q.fillStyle=s||f;q.fill(p);if(s){q.translate(-v*.7,-v);q.fillStyle=f;q.fill(p)}q.restore()};
 const fl=(q,p,f)=>{q.fillStyle=f;q.fill(p)},dunkel=(f,k=.72)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(f.slice(i,i+2),16)*k)).join(' ')+')';
 const punkt=c=>bild('p'+c,16,16,q=>fl(q,scheibe(8,8,8),c)),schatten=(x,X,Y,a,b=a*.22)=>x.drawImage(bild('schatten',40,12,q=>fl(q,scheibe(20,6,20,6),'rgb(20 4 14/.34)')),X-a,Y-b,a*2,b*2);
 const zacken=(n,a,b)=>{const p=new Path2D();for(let i=0;i<n*2;i++){const w=i*PI/n-.3,r=i%2?b:a*(i%4?1:.84);p.lineTo(20+r*Math.cos(w),20+r*Math.sin(w))}p.closePath();return p};
 const knallbild=()=>bild('knall',40,40,q=>{form(q,zacken(9,18,10),GE,'#ff8a2f',2.4);fl(q,zacken(9,8.5,5),W)}),federbild=c=>bild('f'+c,16,8,q=>{const p=new Path2D('M1 4Q6-1 15 3Q9 9 1 4z');form(q,p,c,dunkel(c),1.2,.9)},2);
 const hell=c=>bild('z'+c,8,5,q=>fl(q,rund(0,0,8,5,.8),c));
 /* Teilchen: a = Bild, s = Grösse, l = Rest und d = Dauer in Sekunden, g = Schwerkraft, sorte: '' schrumpft, 'pop' springt auf und weg, 'ding' bleibt ganz, 'ring', 'wort' */
 const wirf=o=>{if(RUHIG.matches||G.teams.length>6&&tl.length>70)return;tl.push({vx:0,vy:0,g:0,r:0,vr:0,sorte:'',s:8,d:o.l,b:1,...o});if(tl.length>160)tl.splice(0,tl.length-160)};
 const staub=(x,y,n=4,c=W,k=1,ri=0)=>{if(spar())n=Math.min(2,n);for(let i=0;i<n;i++)wirf({a:punkt(c),x:x+zf(-3,3)*k,y:y-zf(0,2)*k,vx:(ri?ri*zf(12,60):zf(-55,55))*k,vy:-zf(4,30)*k,g:-6,s:zf(5,10)*k,l:zf(.22,.42),z:.05})};
 const splitter=(x,y,n,c,k=1)=>{if(spar())n>>=1;for(let i=0;i<n;i++){const w=zf(0,2*PI),v=zf(50,150)*k;wirf({a:hell(c[i%c.length]),x,y,vx:Math.cos(w)*v,vy:Math.sin(w)*v-40*k,g:320,r:w,vr:zf(-14,14),s:zf(4,7)*k,b:.62,l:zf(.35,.7)})}};
 const treffer=(x,y,k=1)=>{wirf({a:knallbild(),x,y,s:30*k,r:zf(-.4,.4),l:.26,sorte:'pop'});wirf({x,y,s:20*k,l:.3,sorte:'ring',c:W})};
 const federn=(x,y,n,c)=>{for(let i=0;i<n;i++)wirf({a:federbild(c),x,y,vx:zf(-70,40),vy:zf(-80,30),g:90,r:zf(0,6),vr:zf(-6,6),s:zf(8,13),b:.62,l:zf(.5,1),br:.94})};
 const jubel=(x,y,c,n=16)=>{for(let i=0;i<n;i++)wirf({a:hell([c,GE,W,c][i%4]),x,y,vx:zf(-90,90),vy:zf(-190,-90),g:300,r:zf(0,6),vr:zf(-16,16),s:zf(5,8),b:.62,l:zf(.7,1.2)})};
 const ding=(c,x,y,o)=>wirf({a:c,x,y,g:520,s:c.b,b:c.h/c.b,l:1.2,sorte:'ding',...o}),sagen=(t,x,y,f=GE,g=15)=>wirf({t,x,y,vy:-26,c:f,s:g,l:.75,sorte:'wort'}),stoss=s=>{if(!RUHIG.matches)ruck=Math.max(ruck,s)};
 // Weiterrechnen, was nur Zierde ist. u = Sekunden seit dem letzten Bild
 function takt(x){const n=performance.now();u=Math.min(.05,(n-lz)/1000)*Math.min(4,speed);lz=n;let j=0;for(const p of tl){p.l-=u;if(p.l<=0)continue;p.vy+=p.g*u;if(p.br){p.vx*=p.br;p.vy*=p.br}p.x+=p.vx*u;p.y+=p.vy*u;p.r+=p.vr*u;tl[j++]=p}tl.length=j;const e=x.canvas.style;if(ruck){ruck*=Math.pow(.86,u*60);if(ruck<.2){ruck=0;e.transform=''}else e.transform=`translate(${(Math.sin(n*.09)*ruck*.25).toFixed(2)}%,${(Math.cos(n*.11)*ruck*.4).toFixed(2)}%)`}}
 function teileMalen(x){for(const p of tl){const k=p.l/p.d;if(p.sorte==='ring'){x.strokeStyle=p.c;x.lineWidth=Math.max(.2,3.2*k);x.beginPath();x.arc(p.x,p.y,p.s*(1.15-k*.75),0,7);x.stroke();continue}if(p.sorte==='wort'){x.save();x.translate(p.x,p.y);const q=Math.min(1,(1-k)*7)*(k<.2?k*5:1);x.scale(q,q);schrift(x,p.t,0,0,p.s,p.c);x.restore();continue}
   const s=p.s*(p.sorte==='pop'?k>.7?(1-k)/.3*1.15:k>.35?1:k/.35:p.sorte==='ding'?1:Math.min(1,k*1.7)*(p.z?Math.min(1,(1-k)*8+.4):1)),h=s*p.b;if(!p.r)x.drawImage(p.a,p.x-s/2,p.y-h/2,s,h);else{x.save();x.translate(p.x,p.y);x.rotate(p.r);x.drawImage(p.a,-s/2,-h/2,s,h);x.restore()}}}
 // Feder für Stauchen und Strecken: z.s = Abweichung der Höhe, z.sv = Schwung
 const feder=(z,k=420,d=17)=>{z.s??=0;z.sv??=0;for(let i=0,h=u/2;i<2;i++){z.sv+=(-k*z.s-d*z.sv)*h;z.s=zu(-.38,.42,z.s+z.sv*h)}return z.s};
 /* Figuren der Teams, je Stimmung einmal in der richtigen Grösse */
 const figuren=r=>Promise.all(G.teams.map(async(_,i)=>{const o={},k=r/44*K*1.35;for(const m of['ok','sad','yes']){const b=new Image();b.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(140*k)}" height="${Math.ceil(150*k)}" viewBox="0 0 140 150">${inSvg(av(i,m),20,42,100)}</svg>`);try{await b.decode()}catch{return null}const c=document.createElement('canvas');c.width=b.width;c.height=b.height;c.getContext('2d').drawImage(b,0,0);o[m]=c}return o}));
 // Mitte X, Y, Radius r, d = Drehung, s = Strecken nach oben (gestaucht wird auf dem Boden), w = Achse, in der gestreckt wird
 function fig(x,F,i,m,X,Y,r,d=0,s=0,w){const k=r/44,b=F[i]?.[m];x.save();x.translate(X,Y);if(w!==undefined){x.rotate(w);x.scale(1+s,1/(1+s));x.rotate(-w)}if(d)x.rotate(d);if(w===undefined&&s){x.translate(0,r);x.scale(1/(1+s*.8),1+s);x.translate(0,-r)}if(b)x.drawImage(b,-70*k,-92*k,140*k,150*k);else{x.fillStyle=tf(i);x.beginPath();x.arc(0,0,r,0,7);x.fill()}x.restore()}
 // Freudensprung: Höhe und Streckung für einen Hüpfer nach dem anderen
 const huepfer=(z,h,i=0)=>{z.j=(z.j??-i*.12)+u;const p=z.j*2.3%1;if(z.j<0||p>.78)return[0,p>.78&&z.j>0?-.2*Math.sin((p-.78)/.22*PI):0];const q=p/.78;return[4*h*q*(1-q),.16*(1-2*Math.abs(q-.5))]};
 // Text, der ins Bild springt und stehen bleibt
 function wortMalen(x){if(!wort)return;const e=Math.min(1,(wort.a+=u)/.34),k=e===1?1:1+2.7*(e-1)**3+1.7*(e-1)**2;x.save();x.translate(wort.x,wort.y);x.scale(k,k);x.rotate(-.03*(1-e));schrift(x,wort.t,0,0,wort.g,wort.f);x.restore()}
 const huegel=(q,x,y,a,b,f)=>f.forEach((c,i)=>{const k=1-i*.27;q.fillStyle=c;q.beginPath();q.ellipse(x,y,a*k,b*k,0,PI,0);q.fill()}),wolke=(q,x,y,k,f)=>{q.fillStyle=f;for(const[a,b,w,h]of[[17,0,46,20],[0,15,88,20],[20,30,52,17]]){q.beginPath();q.roundRect(x+a*k,y+b*k,w*k,h*k,h*k/2);q.fill()}};
 const kugelbaum=(q,x,y,h,f,s)=>{q.fillStyle='#08363d';q.fillRect(x-h*.035,y-h*.5,h*.07,h*.5);form(q,scheibe(x,y-h*.68,h*.3),f,s,h*.09,0)};
 /* Hindernisrennen */
 const TON=[['#12686f','#0e5b62','#0a4c54','#1b7d81'],['#7f2a4c','#702142','#611a39','#96395a']];
 const BLATT=[[['#238589','#126a6f'],['#b8603f','#8f4630']],[['#a9486a','#822c4d'],['#c98a3a','#9c6525']]];
 const bahn=(h,j0)=>bild(`bahn${h}|${j0}`,640,h,q=>{const c=TON[j0],k=h/67;q.fillStyle=c[0];q.fillRect(0,0,640,h);for(const v of[-640,0,640]){wolke(q,60+v,9*k,.55*k,c[3]);wolke(q,330+v,16*k,.42*k,c[3]);wolke(q,520+v,6*k,.5*k,c[3]);for(const[x,a,b]of[[70,90,30],[250,130,40],[430,80,26],[570,110,36]])huegel(q,x+v,h,a*k*1.2,b*k,[c[1],c[2],c[1]]);for(const[x,b,j]of[[150,30,0],[178,22,1],[352,34,1],[505,26,0]])kugelbaum(q,x+v,h-4*k,b*k,...BLATT[j0][j])}});
 const gleis=f=>bild('gleis'+f,AW+40,8,q=>{q.fillStyle=D;q.fillRect(0,0,AW+40,8);q.fillStyle=f;q.fillRect(0,1.3,AW+40,7);q.fillStyle=dunkel(f);for(let i=0;i<27;i++){q.beginPath();q.moveTo(i*20,8);q.lineTo(i*20+4,3.4);q.lineTo(i*20+13,3.4);q.lineTo(i*20+9,8);q.fill()}});
 // Was im Weg steht: Sofa, Fernseher, Hocker, Kofferstapel. Immer rosa, damit man es sofort als Hindernis liest
 const RO='#ff9fb8',RD='#e96f92';
 const moebel=(art,w,h)=>bild(`${art}|${w}|${h.toFixed(1)}`,w,h,q=>{
  if(art==='sofa'){form(q,rund(3,0,w-6,h*.8,[h*.3,h*.3,2,2]),RD,'#c9507a',2);for(const x of[5,w/2])form(q,rund(x,h*.36,w/2-5,h*.4,h*.13),RO,RD,1.8,.8);form(q,rund(3,h*.66,w-6,h*.24,1.5),RO,RD,1.6,.9);for(const x of[0,w-w*.17])form(q,rund(x,h*.24,w*.17,h*.68,h*.17),RO,RD,1.8);q.fillStyle=D;for(const x of[2.500,w-5])q.fillRect(x,h*.92,2.5,h*.08)}
  else if(art==='koffer'){const n=Math.max(2,Math.round(h/8.5)),b=h/n;for(let i=n-1;i>=0;i--){const v=[0,-.7,.6,-.3][i%4],f=[RO,'#e4264f',W][i%3];form(q,rund(v+(i?0:1),i*b+.5,w-(i?0:2),b-.7,1.8),f,i%3?undefined:RD,1.3,1.1);q.fillStyle=i%3===2?'#ead3b4':dunkel(i%3?'#e4264f':RD,.86);q.fillRect(v+2.2,i*b+1,1.4,b-1.800);q.fillRect(v+w-3.600,i*b+1,1.4,b-1.800);q.fillStyle=D;q.fillRect(v+w/2-1.4,i*b+b*.42,2.800,1.300)}}
  else if(art==='tv'){const a=h*.16;q.strokeStyle=D;q.lineWidth=1.2;q.lineCap='round';q.beginPath();q.moveTo(w*.5,a);q.lineTo(w*.24,-h*.12);q.moveTo(w*.5,a);q.lineTo(w*.8,-h*.08);q.stroke();q.fillStyle=D;q.fillRect(1.500,h*.86,2,h*.14);q.fillRect(w-3.500,h*.86,2,h*.14);form(q,rund(0,a,w,h*.74,2.6),RO,RD,1.6);form(q,rund(1.7,a+1.700,w-3.4,h*.44,1.900),'#0b5c63','#08464c',1.4,.7);q.fillStyle=W;q.fillRect(3,a+3,2.400,1.100);for(const x of[.32,.68])fl(q,scheibe(w*x,h*.79,.95),D)}
  else{form(q,rund(.4,h*.1,w-.8,h*.84,[2.500,2.500,4,4]),RO,RD,1.8);q.fillStyle='#e4264f';q.fillRect(.4,h*.46,w-.8,h*.2);form(q,rund(-.3,0,w+.6,h*.26,h*.12),RO,RD,1,.9);q.strokeStyle=RD;q.lineWidth=.8;for(const x of[.3,.55,.8]){q.beginPath();q.moveTo(w*x,h*.3);q.lineTo(w*x,h*.44);q.stroke()}}},4);
 const wasIst=(o,gr)=>o.m??=o.w>=30?'sofa':o.h>gr*1.2?'koffer':(o.z??Math.random())<.5?'tv':'hocker';
 // Gezeichnet wird eine Spur grösser als der Block, der zählt. Wer das Möbel nur streift, ist noch nicht hängen geblieben
 const dinghier=(o,gr)=>moebel(wasIst(o,gr),Math.round(o.w+gr*.24),Math.round((o.h+gr*.09)*2)/2);
 function rennen(x,F,hin,t,sp,weg,h,gr,FI){takt(x);const gx=-(weg%20),fx=60+gr/2,r=gr*.62;
  F.forEach((f,i)=>{const z=Z[i],b=(i+1)*h-5,o=i*h,bb=bahn(h,i%2),lx=-((weg*.25+i*227)%640);lege(x,bb,lx,o);if(lx+640<AW)lege(x,bb,lx+640,o);
   if(f.tot&&z.aus===undefined){z.aus=0;stoss(5);treffer(fx+gr*.5,b-gr*.6,gr/16);splitter(fx,b-gr*.5,8,[tf(i),W],gr/20)}
   if(z.l!==undefined&&z.l!==f.l&&!f.tot){z.sad=.9;stoss(3);treffer(fx+gr*.5,b-gr*.5-f.y,gr/18);z.sv=-7;/* Das Möbel fliegt weg */const q=hin.find(o=>o.x<fx+gr+4&&o.x+o.w>50);if(q&&!q.u){z.weg=q;ding(dinghier(q,gr),q.x+q.w/2,b-q.h/2,{vx:zf(60,130),vy:-zf(150,220),vr:zf(5,10)})}}z.l=f.l;
   if(z.aus!==undefined)z.aus+=u;const da=z.aus===undefined?1:1-z.aus*3;
   if(da>0){if(da<1)x.globalAlpha=da;for(const o of hin){if(o===z.weg||o.x>AW+4)continue;if(o.u){const w=o.w*1.7,hh=w*6/7,Y=b-o.u-o.h/2+Math.sin(t*.16+i)*1.2;schatten(x,o.x+o.w/2,b,o.w*.5);spr(x,260,264,140,120,o.x+o.w/2-w/2,Y-hh*.55,w,hh)}else{schatten(x,o.x+o.w/2+1,b,o.w*.68,1.6);lege(x,dinghier(o,gr),o.x-gr*.12,b-o.h-gr*.09)}}x.globalAlpha=1}
   x.drawImage(gleis(tf(i)),gx,b-1.3,AW+40,8);
   // Wer raus ist, purzelt nach hinten und bleibt im Dunkeln liegen
   if(z.aus!==undefined){x.fillStyle=`rgb(43 15 30/${Math.min(.55,z.aus*.9)})`;x.fillRect(0,o,AW,h);const e=Math.min(1,z.aus/.62),Y=b-r*.86-Math.sin(e*PI)*Math.min(h*.55,30);if(e===1&&!z.lag){z.lag=1;z.sv=-6;staub(fx-gr*1.2,b,5,W,gr/16)}fig(x,FI,i,'sad',fx-e*gr*1.25,Y,r,-e*PI*2.5,0);schrift(x,taste(i),28,b-6,15,'#9c8b95');return}
   const luft=f.y>0;if(luft&&!z.luft){z.sv=6;staub(fx-gr*.3,b,3,W,gr/18,-1)}if(!luft&&z.luft){z.sv=-7.5;staub(fx-gr*.5,b,3,W,gr/21,-1);staub(fx+gr*.5,b,3,W,gr/21,1)}z.luft=luft;const s=feder(z),frei=sieg.has(i);
   if(z.sad>0)z.sad-=u;let Y=b-r*1.08-f.y,m=z.sad>0?'sad':'ok',st=s,dr;
   if(frei){const[a,c]=huepfer(z,gr*.9,i);z.ort=[fx,Y];Y-=a;st=c+s;m='yes';dr=Math.sin(z.j*9)*.12}else{const p=t*.29+i,ho=Math.abs(Math.sin(p));if(!luft){Y-=ho*gr*.13;st=s+(ho-.45)*.13;if(ho<.12&&t>1&&t-(z.fuss||0)>9){z.fuss=t;if(!spar())staub(fx-gr*.35,b,1,W,gr/26,-1)}}dr=luft?zu(-.3,.35,-f.v*.045):.09+Math.sin(p)*.05}
   if(sp>6&&!frei&&!spar()){x.fillStyle='rgb(255 247 234/.4)';for(let q=0;q<3;q++){const l=(t*7+q*37+i*11)%46;x.fillRect(48-l,b-gr*(.3+q*.32)-f.y,10+q*4,1)}}
   schatten(x,fx,b,r*Math.max(.4,1-f.y/90),1.9);if(t<f.un&&t%10<4)x.globalAlpha=.35;fig(x,FI,i,m,fx,Y,r,dr,st);x.globalAlpha=1;schrift(x,taste(i),28,b-6,15,tf(i))});teileMalen(x);wortMalen(x)}
 /* Turmbau: Türme aus Jetons, der Himmel dahinter reicht bis zu den Sternen */
 const himmelhoch=(cw,j)=>bild(`hoch${cw}|${j}`,cw,900,q=>{const c=['#128089','#0f7079','#0b5c63','#093f47',D];q.fillStyle=c[j];q.fillRect(0,0,cw,900);const band=(y,f)=>{q.fillStyle=f;q.beginPath();q.moveTo(0,0);q.lineTo(0,y);for(let k=0;k<2;k++)q.quadraticCurveTo(cw*(k*.5+.25),y+(k%2?-14:14),cw*(k*.5+.5),y);q.lineTo(cw,0);q.fill()};band(690,j?c[2]:c[1]);band(570,c[2]);band(460,c[3]);band(360,j?'#240c1a':D);
  const w=['#2c9592','#25888a','#1a6c72'],k=cw/120;wolke(q,cw*.1,748,.62*k,w[0]);wolke(q,cw*.42,640,.5*k,w[1]);wolke(q,cw*.04,560,.56*k,w[2]);wolke(q,cw*.5,480,.44*k,'#0f5560');for(let i=0;i<16;i++)fl(q,scheibe((i*47+j*19)%cw,30+(i*83)%330,.7+i%3*.35),['#fff7ea','#ff9fb8','#ffc93c'][i%3]);
  const X=cw*(j?.3:.68),Y=j?300:250;form(q,scheibe(X,Y,13*k),j?'#ff9fb8':'#ff9440',j?'#e96f92':'#db5e14',4*k,0);q.strokeStyle=GE;q.lineWidth=2.4*k;q.beginPath();q.ellipse(X,Y,22*k,5.500*k,-.3,-.35,PI+.35);q.stroke();
  huegel(q,cw*(j?.2:.85),880,cw*.6,64,['#0e5c63','#126a6f','#0e5c63']);huegel(q,cw*(j?.8:.2),880,cw*.5,40,['#0b4d55','#0e5c63']);kugelbaum(q,cw*(j?.86:.14),856,40*k,'#a8553c','#86402e')});
 // Ein Jeton von der Seite: Teamfarbe mit hellen Kerben, jede zweite Lage versetzt
 const lage=(q,X,Y,w,h,f,j)=>{q.fillStyle=D;q.beginPath();q.roundRect(X-1.2,Y,w+2.4,h,3);q.fill();const p=rund(X,Y+.6,w,h-1.5,2.3);q.save();q.clip(p);q.fillStyle=f;q.fill(p);q.fillStyle=W;for(let a=Math.floor(X/16)*16+j*8-16;a<X+w;a+=16)q.fillRect(a+3,Y,6,h);q.fillStyle='rgb(43 15 30/.26)';q.fillRect(X,Y+h-4.400,w,4);q.fillStyle='rgb(255 255 255/.5)';q.fillRect(X+2.200,Y+1.800,Math.min(9,w*.3),1.500);q.restore()};
 const N=24,HOCH=24;/* so weit über dem Turm hängt der Haken, damit die Figur darunter Platz hat */const stapel=(z,cw,bh)=>{if(z.c)return z.c;const c=z.c=document.createElement('canvas');c.width=Math.ceil((cw+4)*K);c.height=N*bh*K;z.q=c.getContext('2d');z.q.scale(K,K);z.q.translate(2,0);z.n=0;return c};
 const haken=()=>bild('haken',14,16,q=>{q.strokeStyle=D;q.lineWidth=4;q.lineCap='round';q.beginPath();q.moveTo(7,1);q.lineTo(7,5);q.arc(7,9.500,4,-PI/2,PI*.8);q.stroke();q.strokeStyle=GE;q.lineWidth=2;q.stroke()},2);
 function turm(x,S,t,max,FI,cw,bh){takt(x);S.forEach((s,i)=>{const z=Z[i],X=i*cw,f=tf(i),c=stapel(z,cw,bh),ziel=Math.max(0,s.st.length*bh-AH*.6);s.cam+=(ziel-s.cam)*.12;const oben=k=>AH-22-(k+1)*bh+s.cam;
   const g=himmelhoch(cw,i%2);x.drawImage(g,0,(900-AH-zu(0,620,s.cam*.62))*K,cw*K,AH*K,X,0,cw,AH);
   if(s.fp!==undefined){z.lp=s.fp;s.fp=undefined}
   // Neue Lagen kommen in den Stapel. Was übersteht, bricht ab und fällt
   while(z.n<s.st.length){const k=z.n++,q=s.st[k],y=(N-1-k%N)*bh;z.q.clearRect(-2,y,cw+4,bh);lage(z.q,q.x,y,q.w,bh,f,k%2);if(k){z.fall=0;const y=oben(k)+bh/2,ab=(a,w)=>{if(w<1||z.perf!==s.perf)return;const e=document.createElement('canvas');e.b=w+3;e.h=bh;e.width=Math.ceil(e.b*K);e.height=bh*K;const v=e.getContext('2d');v.scale(K,K);v.translate(1.500-a,0);lage(v,a,0,w,bh,f,k%2);ding(e,X+a+w/2,y,{vx:a<q.x?-34:34,vy:-40,vr:a<q.x?-6:6})};ab(z.lp,q.x-z.lp);ab(q.x+q.w,z.lp+z.lw-q.x-q.w);z.k=k}}
   if(z.perf!==s.perf&&z.perf!==undefined){sagen('Perfekt!',X+cw/2,oben(z.n)-14,GE,Math.min(17,cw*.17));for(const d of[-1,1])wirf({a:knallbild(),x:X+s.st.at(-1).x+(d<0?0:s.st.at(-1).w),y:oben(z.n-1)+bh/2,s:15,l:.26,sorte:'pop'})}z.perf=s.perf;
   let h=0;if(z.fall!==undefined){z.fall+=u;const e=Math.min(1,z.fall/.1);h=(1-e*e)*(bh+HOCH);if(e===1){z.fall=undefined;z.sv=-7;z.db=1;const q=s.st[z.k];staub(X+q.x,oben(z.k)+bh,3,W,.8,-1);staub(X+q.x+q.w,oben(z.k)+bh,3,W,.8,1)}}
   const sf=feder(z),druck=z.db?-sf*5:0,o=s.st.length-1,k0=Math.max(0,Math.floor((s.cam-22)/bh)-1),k1=o-1;
   for(let a=k0;a<=k1;){const e=Math.min(k1,a-a%N+N-1),n=e-a+1;x.drawImage(c,0,(N-1-e%N)*bh*K,c.width,n*bh*K,X-2,oben(e),cw+4,n*bh);a=e+1}
   const q=s.st[o],Y=oben(o)-h+(h?0:zu(0,3,druck));x.drawImage(c,0,(N-1-o%N)*bh*K,c.width,bh*K,X-2,Y,cw+4,bh);
   const r=Math.min(S.length<7?15:10,cw*.15),fr=sieg.has(i),[a,b]=fr?huepfer(z,20,i):[0,0];z.ort=[X+q.x+q.w/2,Y-r];if(!s.tot||z.aus===undefined||fr)fig(x,FI,i,fr?'yes':'ok',X+q.x+q.w/2,Y-r*1.05-a-(h?4:0),r,fr?Math.sin(z.j*8)*.1:Math.sin(t*.05+i)*.05,fr?b:sf*1.3+(h?.12:Math.sin(t*.12+i)*.03));
   if(s.tot){if(z.aus===undefined){z.aus=0;if(!fr){stoss(3.5);const e=bild(`rest${i}`,z.lw+3,bh,v=>{v.translate(1.500,0);lage(v,0,0,z.lw,bh,f,s.st.length%2)});ding(e,X+z.lp+z.lw/2,oben(o+1)-HOCH+bh/2,{vx:z.lp<q.x?-26:26,vy:10,vr:z.lp<q.x?-4:4})}}z.aus+=u;if(!fr){x.fillStyle=`rgb(43 15 30/${Math.min(.5,z.aus)})`;x.fillRect(X,0,cw,AH);fig(x,FI,i,'sad',X+q.x+q.w/2,Y-r*1.02,r,Math.sin(z.aus*7)*.12*Math.max(0,1-z.aus*.7),sf-.08)}}
   else if(!sieg.size){const Y=oben(s.st.length)-HOCH,v=z.lp===undefined?0:zu(-3,3,s.p-z.lp),m=X+s.p+s.w/2;z.nei=(z.nei||0)+(zu(-.07,.07,-v*.03)-(z.nei||0))*.2;x.strokeStyle=D;x.lineWidth=2.600;x.beginPath();x.moveTo(X+cw/2,3);x.lineTo(m,Y-8);x.stroke();x.strokeStyle=W;x.lineWidth=1;x.stroke();if(z.pw!==s.w||z.pk!==s.st.length){z.pw=s.w;z.pk=s.st.length;lager.delete('neu'+i)}const e=bild('neu'+i,s.w+3,bh,v=>{v.translate(1.500,0);lage(v,0,0,s.w,bh,f,s.st.length%2)});x.save();x.translate(m,Y);x.rotate(z.nei);lege(x,haken(),-7,-12);x.drawImage(e,-e.b/2,0,e.b,bh);x.restore();z.lp=s.p;z.lw=s.w}
   /* Der Boden trägt die Teamfarbe und geht in die Kachel darunter über */x.fillStyle=f;x.fillRect(X,AH-22,cw,22);x.fillStyle=D;x.fillRect(X,AH-22,cw,2);if(i)x.fillRect(X-.8,0,1.600,AH)});
  const re=Math.max(0,(max-t)/max);x.fillStyle=D;x.fillRect(0,0,AW,6);x.fillStyle=re<.15&&t%24<12?'#e4264f':GE;x.fillRect(0,0,AW*re,4.500);teileMalen(x);wortMalen(x)}
 /* Flatterhuhn */
 const huhnbild=(x,f,art,s)=>art>1?spr(x,420+f%6*132,264+(f/6|0)*132,132,132,-s*.5,-s*.56,s,s):huhnSpr(x,f,art,0,0,s);
 // Wie pfosten(), aber beliebig lang: Das Muster geht nach 78 Punkten im Bild von vorne los
 const pfahl=(x,X,Y,h,oben)=>{const w=22*1.56,k=w/120,n=Math.min(480,h/k);if(h<=0)return;x.save();x.translate(X+11-w/2,Y);if(oben)x.scale(1,-1);spr(x,0,264,120,n,0,0,w,n*k);if(h/k>480)spr(x,0,354,120,h/k-480,0,480*k,w,h-480*k);x.restore()};
 function huhn(x,H,P,t,weg){takt(x);leeren(x);wandern(weg);for(const z of P){pfahl(x,z.x,z.o+z.l,AH-17-z.o-z.l);pfahl(x,z.x,z.o,z.o,1)}
  H.forEach((h,i)=>{const z=Z[i],f=G.teams[i].f,c=tf(i);if(h.y<AH+20&&!h.tot)schatten(x,h.x,AH-15,11*zu(.35,1,h.y/AH),2.2)});
  H.forEach((h,i)=>{const z=Z[i],f=G.teams[i].f,c=tf(i),fr=sieg.has(i);if(z.l!==undefined&&z.l!==h.l&&!h.tot){z.sad=1;stoss(3);treffer(z.x??h.x,zu(12,AH-22,z.y??h.y));federn(z.x??h.x,z.y??h.y,9,c)}if(h.tot&&!z.tot){z.tot=1;stoss(5);treffer(h.x+8,zu(12,AH-22,h.y),1.2);federn(h.x,h.y,14,c)}z.l=h.l;z.x=h.x;z.y=h.y;if(h.tot&&h.y>AH+20&&!fr)return;if(z.sad>0)z.sad-=u;
   if(h.f===8){z.sv=5.500;if(Math.random()<.3&&!spar())federn(h.x-6,h.y+4,1,c)}const s=feder(z,340,15),hoch=h.f-->0||!h.an&&t%16<8;let Y=h.y,d=h.tot?(t-h.tot)*.12:zu(-.45,.7,h.v*.07),st=s+(h.tot?0:zu(-.06,.12,Math.abs(h.v)*.018)),art=h.tot||z.sad>0?2:hoch?1:0;
   if(fr){z.j=(z.j||0)+u;Y=(h.tot?AH*.45:h.y)+Math.sin(z.j*5)*9;d=Math.sin(z.j*2.500)*.25;art=z.j*9%1<.5?1:0;st=Math.sin(z.j*18)*.05;z.ort=[h.x,Y]}
   if(t<h.un&&t%12<5)x.globalAlpha=.35;x.save();x.translate(h.x,Y);x.rotate(d);x.scale(1/(1+st*.8),1+st);huhnbild(x,f,art,34);x.restore();x.globalAlpha=1;if(t<150)schrift(x,taste(i),h.x,h.y-19,15,c)});
  schrift(x,String(Math.max(0,t/62|0)),AW-24,24,20,GE);teileMalen(x);wortMalen(x)}
 /* Jeton-Sumo: Die Platte ist selbst ein Riesenjeton */
 const platte=()=>bild('platte',260,276,q=>{const c=130;fl(q,scheibe(c+3,c+15,125),'rgb(20 4 14/.35)');fl(q,scheibe(c,c+10,126.500),D);fl(q,scheibe(c,c+8,124),'#8d1b4c');fl(q,scheibe(c,c,126.500),D);const ring=(r0,r1,a,b,f)=>{q.fillStyle=f;q.beginPath();q.arc(c,c,r1,a,b);q.arc(c,c,r0,b,a,true);q.fill()};fl(q,scheibe(c,c,124),'#e4264f');for(let i=0;i<10;i++)ring(105,124,i*PI/5,i*PI/5+PI/10,W);fl(q,scheibe(c,c,107),D);fl(q,scheibe(c,c,105),'#0f7079');fl(q,scheibe(c,c,78),'#15797f');fl(q,scheibe(c,c,52),'#0f7079');fl(q,scheibe(c,c,26),'#15797f')});
 const pfeil=j=>bild('pfeil'+j,20,24,q=>form(q,new Path2D('M3 8.500Q3 7 4.500 7H8V3.500Q8 1 10.500 2.500L18.500 10.500Q20 12 18.500 13.500L10.500 21.500Q8 23 8 20.500V17H4.500Q3 17 3 15.500z'),j?GE:'#8d8490',j?'#ef9a1f':'#6b6270',2),2);
 function sumo(x,J,t,rad,r0,FI){takt(x);leeren(x);const cx=AW/2,cy=AH/2,k=rad/120;
  const einer=(j,i)=>{const z=Z[i];if(j.tot){z.aus=(z.aus||0)+u;const e=z.aus/.75;if(e>=1)return;const s=1-e*.72;fig(x,FI,i,'sad',j.x+(z.ex||0)*e*30,j.y+(z.ey||0)*e*16+e*e*90-Math.sin(e*3)*14,r0*s,e*(j.x<cx?-6:6));return}
   const dx=j.vx-(z.vx??j.vx*.962),dy=j.vy-(z.vy??j.vy*.962),st=Math.hypot(dx,dy);z.vx=j.vx*.962;z.vy=j.vy*.962;if(j.c>0&&!(z.c>0)){z.w=j.a;z.sv=5;staub(j.x-Math.cos(j.a)*r0,j.y-Math.sin(j.a)*r0*.8+5,4,W,.8)}else if(st>1.1&&t>1){z.w=Math.atan2(dy,dx);z.sv=-zu(3,8,st*2);if(!z.hit||t-z.hit>6){const q=J.findIndex((b,a)=>a!==i&&!b.tot&&Math.hypot(b.x-j.x,b.y-j.y)<r0*2+4);if(q>=0){Z[q].hit=t;const b=J[q];treffer((j.x+b.x)/2,(j.y+b.y)/2,zu(.5,1.1,st*.22));stoss(zu(1,3.500,st*.7))}}z.hit=t}z.c=j.c;
   const s=feder(z),ab=Math.hypot(j.x-cx,j.y-cy),fr=sieg.has(i),[a,b]=fr?huepfer(z,16,i):[0,0];z.ort=[j.x,j.y];z.ex=(j.x-cx)/(ab||1);z.ey=(j.y-cy)/(ab||1);schatten(x,j.x+1.500,j.y+r0*.86,r0*(1-a/60),r0*.34);
   if(!fr){const bereit=j.c<=0,w=bereit?Math.sin(t*.25)*1.4:0;z.pf=bereit?Math.min(1,(z.pf??1)+u*7):0;x.save();x.translate(j.x,j.y);x.rotate(j.a);x.translate(r0+9+w,0);const q=bereit?1+.35*Math.sin(z.pf*PI):.8;x.scale(q,q);lege(x,pfeil(bereit?1:0),-10,-12);x.restore()}
   const am=ab>rad-9&&!fr;fig(x,FI,i,fr?'yes':am?'sad':'ok',j.x,j.y-a,r0,am?Math.sin(t*.9)*.14:zu(-.3,.3,j.vx*.05),fr?b:s,fr?undefined:z.w??0);if(t<90)schrift(x,taste(i),j.x,j.y-r0-8,15,tf(i))};
  J.forEach((j,i)=>{if(j.tot&&j.y<cy)einer(j,i)});x.drawImage(platte(),cx-130*k,cy-130*k,260*k,276*k);if(t>420&&!sieg.size&&t%7===0&&rad>10&&!spar()){const w=zf(0,2*PI);splitter(cx+Math.cos(w)*rad,cy+Math.sin(w)*rad,2,['#e4264f',W],.6)}
  J.forEach((j,i)=>{if(!(j.tot&&j.y<cy))einer(j,i)});teileMalen(x);wortMalen(x)}
 /* Schneeballhagel */
 const schnee=()=>bild('schnee',AW,30,q=>{const p=new Path2D();p.moveTo(0,30);p.lineTo(0,5);for(let k=0;k<AW/60;k++)p.quadraticCurveTo(k*60+30,k%2?8:-1,k*60+60,5);p.lineTo(AW,30);p.closePath();q.strokeStyle=D;q.lineWidth=2.600;q.stroke(p);fl(q,p,'#fff');q.save();q.clip(p);q.translate(0,9);fl(q,p,'#dbe9ee');q.translate(0,8);fl(q,p,'#c3dbe3');q.restore()});
 const haufen=()=>bild('haufen',44,16,q=>{const p=new Path2D('M1 15Q3 6 12 8Q15 0 24 3Q32 0 34 7Q42 6 43 15z');form(q,p,'#ffffff','#c3dbe3',3)},2);
 function hagel(x,F,B,sp,t,b,FI){takt(x);leeren(x);const fl0=punkt('#fff');for(let k=0;k<30;k++){const s=1.6+k%3*.9;x.drawImage(fl0,(k*47+t*(.2+k%3*.15))%AW,(k*31+t*(.4+k%3*.25))%b,s,s)}lege(x,schnee(),0,b-1);
  for(const o of B)schatten(x,o.x,b+6,o.r*zu(0,1,o.y/b)*1.1,2.6);
  F.forEach((f,i)=>{const z=Z[i],fr=sieg.has(i);if(z.l!==undefined&&z.l!==f.l&&!f.tot){z.sad=1.2;z.sv=-8;stoss(3);staub(f.x,b-18,8,'#fff',1.2)}z.l=f.l;if(z.d!==undefined&&z.d!==f.d&&!f.tot){z.sv=-5;staub(f.x+z.d*8,b+2,4,'#fff',.8,z.d)}z.d=f.d;const s=feder(z);
   if(f.tot&&!fr){if(z.aus===undefined){z.aus=0;stoss(5);treffer(f.x,b-14);staub(f.x,b-8,12,'#fff',1.4)}z.aus+=u;/* Zugeschneit: nur noch das Gesicht schaut heraus */const e=Math.min(1,z.aus/.22);fig(x,FI,i,'sad',f.x,b-9+e*4,11.500,Math.sin(z.aus*3)*.05,0);x.drawImage(haufen(),f.x-24*e,b+8-14*e,48*e,20*e);return}
   if(z.sad>0)z.sad-=u;const p=t*.25+i,h=Math.abs(Math.sin(p));let Y=b-9-h*4,st=s+(h-.45)*.14,m=z.sad>0?'sad':'ok',d=f.d*.14;if(fr){const[a,c]=huepfer(z,20,i);z.ort=[f.x,b-9];Y=b-9-a;st=c;m='yes';d=Math.sin(z.j*9)*.12}schatten(x,f.x,b+3,10,2.400);if(t<f.un&&t%10<4)x.globalAlpha=.35;fig(x,FI,i,m,f.x,Y,11.500,d,st);x.globalAlpha=1;if(!fr)schrift(x,taste(i),f.x,b-32-h*4,15,tf(i))});
  for(const o of B){const s=o.r*2.4,q=1+Math.min(.2,o.v*.035);x.save();x.translate(o.x,o.y);x.scale(1/q,q);spr(x,140,264,100,100,-s/2,-s/2,s,s);x.restore()}
  let nr=0;for(const s of sp){if(!s.n){s.n=1;if(nr++%7===0){staub(s.x,b+3,4,'#fff',1);wirf({x:s.x,y:b+3,s:14,l:.22,sorte:'ring',c:'#fff'})}}const g=1.500+s.z*.24;x.drawImage(fl0,s.x-g/2,s.y-g/2,g,g)}
  schrift(x,String(t/62|0),AW-24,24,20,GE);teileMalen(x);wortMalen(x)}
 /* Leuchtschlangen. Was im Feld liegt, sind rosa Kissen, Koffer und Fernseher, so gross wie ihr Block. Der Rand rückt als gestreiftes Band herein */
 function mauer(q,bl,ring){bl.forEach(([X,Y,w,h],k)=>{w*=5;h*=5;q.save();q.translate(X*5,Y*5);const art=w>h*1.3?'koffer':w<18||h<18?'kissen':['tv','kissen','koffer'][k%3];
   if(art==='kissen'){form(q,new Path2D(`M1 0Q${w/2} 2.500 ${w-1} 0Q${w+1} 0 ${w} 2Q${w-1.500} ${h/2} ${w} ${h-2}Q${w+1} ${h} ${w-1} ${h}Q${w/2} ${h-2} 1 ${h}Q-1 ${h} 0 ${h-2}Q1.500 ${h/2} 0 2Q-1 0 1 0z`),RO,RD,2.6);q.strokeStyle=RD;q.lineWidth=1.100;q.lineCap='round';q.beginPath();for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){q.moveTo(w/2+a*2.600,h/2+b*2.600);q.lineTo(w/2+a*w*.27,h/2+b*h*.27)}q.stroke();form(q,scheibe(w/2,h/2,1.900),'#e4264f',undefined,0,.7)}
   else if(art==='koffer'){q.strokeStyle=D;q.lineWidth=2.200;q.beginPath();q.roundRect(w/2-4,-2.200,8,5,2);q.stroke();form(q,rund(0,0,w,h,2.800),RO,RD,2.6);q.fillStyle='#e4264f';for(const a of[w*.2,w*.8-2.600])q.fillRect(a,0,2.600,h);q.fillStyle=GE;for(const a of[w*.2,w*.8-2.600])q.fillRect(a-.4,h*.42,3.400,2.800);q.fillStyle=D;q.fillRect(0,h*.42+.9,w,.9)}
   else{form(q,rund(0,0,w,h,3.200),RO,RD,2.6);const e=w*.68;form(q,rund(2.400,2.600,e-2.400,h-5.600,3),'#15797f','#0b5c63',2,.9);q.strokeStyle=W;q.lineWidth=1.300;q.lineCap='round';q.beginPath();q.moveTo(5,h*.45);q.quadraticCurveTo(5.300,5.600,w*.3,5.400);q.stroke();for(const c of[.28,.5])form(q,scheibe(w*.84,h*c,1.700),W,undefined,0,.7);q.fillStyle=D;for(const c of[.68,.76,.84])q.fillRect(w*.77,h*c,w*.14,.9)}q.restore()});
  if(ring){const r=ring*5,p=new Path2D();p.rect(-4,-4,AW+8,AH+8);p.roundRect(r,r,AW-2*r,AH-2*r,5);q.save();q.clip(p,'evenodd');q.fillStyle=RO;q.fillRect(0,0,AW,AH);q.fillStyle='#e4264f';q.beginPath();for(let k=-AH;k<AW;k+=22){q.moveTo(k,0);q.lineTo(k+11,0);q.lineTo(k+11+AH,AH);q.lineTo(k+AH,AH)}q.fill();q.restore();q.strokeStyle=D;q.lineWidth=2.200;q.beginPath();q.roundRect(r,r,AW-2*r,AH-2*r,5);q.stroke()}}
 // l = nur die letzten l Punkte nachziehen, 0 = alles
 function schlange(q,i,w,l,tot){if(w.length<2)return;const zug=(ab,b,f)=>{q.lineWidth=b;q.strokeStyle=f;q.beginPath();for(let k=Math.max(0,ab);k<w.length;k++)q.lineTo(w[k][0]*5+2.500,w[k][1]*5+2.500);q.stroke()},ab=l?Math.max(0,w.length-l):0;q.lineCap=q.lineJoin='round';zug(l?w.length-2:0,7.200,D);zug(ab,4.800,tot?'#6d5a66':tf(i));if(!tot){q.lineCap='butt';q.setLineDash([3,7]);q.lineDashOffset=ab*5%10;zug(ab,4.800,W);q.setLineDash([])}}
 function schlangen(x,sp,bc,st,FI){takt(x);leeren(x);x.drawImage(bc,0,0,AW,AH);sp.forEach((s,i)=>{const z=Z[i],X=s.x*5+2.500,Y=s.y*5+2.500;if(s.tot){if(!z.tot){z.tot=1;stoss(4);treffer(X,Y);s.w.forEach(([a,b],k)=>{if(k%5===0&&k>s.w.length-120)wirf({a:punkt(tf(i)),x:a*5+2.500,y:b*5+2.500,vx:zf(-40,40),vy:zf(-60,10),g:140,s:5,l:zf(.3,.8)})});const b=FI[i]?.sad;if(b){const c=document.createElement('canvas');c.width=b.width;c.height=b.height;c.getContext('2d').drawImage(b,0,0);c.b=24;c.h=24*b.height/b.width;ding(c,X,Y,{vx:VX[s.d]*-50+zf(-20,20),vy:-170,vr:zf(-9,9),l:1.600})}}return}
   z.x=z.x===undefined?X:z.x+(X-z.x)*.6;z.y=z.y===undefined?Y:z.y+(Y-z.y)*.6;if(z.d!==undefined&&z.d!==s.d){z.sv=6;staub(X,Y,2,tf(i),.6)}z.d=s.d;const f=feder(z),fr=sieg.has(i),[a,b]=fr?huepfer(z,18,i):[0,0];z.ort=[z.x,z.y];fig(x,FI,i,fr?'yes':'ok',z.x,z.y-a,fr?9.500:8,VX[s.d]*.12,fr?b:f+.08,fr?undefined:s.d*PI/2);if(st<2)schrift(x,lenkText(i),X,s.y*5-14,20,tf(i))});teileMalen(x);wortMalen(x)}
 /* Ablauf rundherum */
 // Läuft neben dem Spiel her, bis die Zeit um ist, etwas Neues beginnt oder die Leinwand verschwindet. Wartet nie und hält nie auf
 function weiterMalen(x,mal,ms){const id=++lauf,bis=performance.now()+ms;lz=performance.now();const f=()=>{if(id!==lauf||!x.canvas.isConnected||!normalLook())return;mal();if(performance.now()<bis)requestAnimationFrame(f)};requestAnimationFrame(f);return()=>{if(id===lauf)lauf++}}
 return{rennen,turm,huhn,sumo,hagel,schlangen,mauer,schlange,figuren,
  neu(){lauf++;tl=[];ruck=0;lz=performance.now();sieg=new Set();wort=null;Z=G.teams.map(()=>({}))},leer(){lager.clear()},
  async los(x,mal){const halt=weiterMalen(x,mal,6e4);try{for(const n of['3','2','1','Los!']){wort={t:n,x:AW/2,y:AH/2+18,g:n==='Los!'?66:72,f:GE,a:0};n==='Los!'?S.start():S.tock();await sleep(n==='Los!'?450:700)}}finally{halt();wort=null}},
  // Schluss: Wer gewonnen hat, hüpft, dazu ein Satz. ms = wie lange höchstens weitergemalt wird
  ende(x,mal,wer,t,y=AH/2,ms=2600){sieg=new Set(wer);if(t)wort={t,x:AW/2,y,g:26,f:GE,a:0};weiterMalen(x,()=>{mal();for(const i of sieg)if(Z[i].fk===undefined||(Z[i].fk-=u)<0){Z[i].fk=.55;const p=Z[i].ort;if(p)jubel(p[0],p[1],tf(i),spar()?6:12)}},ms)}}
})();
