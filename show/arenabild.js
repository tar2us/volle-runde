// Das Bild der Arena: vier Ebenen, die nur per transform wandern, darüber eine Leinwand mit fertigen Sprites.
// Gespielt und gerechnet wird immer auf 480 × 270 Punkten, gezeichnet je nach Look feiner. Nichts hier ändert Regeln
const AW=480,AH=270,arenaK=()=>gam?1:2.5;
const ARF={// Farben je Look: Schrift, Akzent, Schatten, Hindernis, Hindernis hell, Tisch, Tischrand, Bahn dunkel und hell
 abend:{f:'"Bagel Fat One"',g:.8,akz:'#ffd66b',ink:'#26080f',hin:'#c21d2f',hell:'#f4a0a0',tisch:['#1d7a5f','#0a382c'],rand:['#ffe9a8','#a8641a'],bahn:['rgb(22 3 12/.56)','rgb(22 3 12/.4)']},
 pixel:{f:'"Jersey 10"',g:1,akz:'#b6ff2e',ink:'#07071a',hin:'#e3125f',hell:'#ff7ab0',tisch:['#e8d9b5','#cbb988'],rand:['#e3125f','#8c0d40'],bahn:['rgb(7 7 26/.72)','rgb(7 7 26/.55)']},
 schnitt:{f:'"Londrina Dick"',g:1,akz:'#fff0cb',ink:'#2b0f2e',hin:'#9c2440',hell:'#e4695b',tisch:['#fff1d6','#ecd2a6'],rand:['#c04663','#5f1d4e'],bahn:['rgb(95 29 78/.55)','rgb(95 29 78/.36)']},
 club:{f:'"Abril Fatface"',g:.86,akz:'#ffc2b3',ink:'#16020a',hin:'#e0113f',hell:'#ff9db0',tisch:['#4d0a22','#1c020b'],rand:['#ffe9b0','#a8691a'],bahn:['rgb(22 2 10/.62)','rgb(22 2 10/.44)']}},arf=()=>ARF[lookJetzt()];
// Baut das Spielfeld. art: aussen (Landschaft), innen (nur der Himmel, abgedunkelt) oder tisch (Filz)
function arenaAuf(name,art){tafeln.clear();buehne(`<div class="arena ${art}" role="img" aria-label="Spielfeld ${name}"><i class="himmel"></i>${art==='aussen'?'<i class="fern"></i><i class="mittel"></i><i class="boden"></i>':''}<canvas width="${AW*arenaK()}" height="${AH*arenaK()}"></canvas></div>${pads()}`,'nacht');return feld()}
const feld=()=>{const x=$('.arena canvas').getContext('2d'),k=arenaK();x.setTransform(k,0,0,k,0,0);x.imageSmoothingEnabled=!gam;x.imageSmoothingQuality='medium';return x};
const leeren=x=>x.clearRect(0,0,AW,AH);
// Landschaft verschieben: hinten langsam, vorne im Tempo des Spiels
function wandern(weg){const a=$('.arena');if(!a)return;for(const[n,v]of[['.fern',.22],['.mittel',.5],['.boden',1]]){const e=$(n,a);if(e)e.style.transform=`translate3d(${(-((weg*v)%AW)/AW*50).toFixed(3)}%,0,0)`}}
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
async function figBilder(){return Promise.all(G.teams.map(async(_,i)=>{const b=new Image(),m=gam?1.0:3.2;b.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(140*m)}" height="${Math.round(150*m)}" viewBox="0 0 140 150">${lookJetzt()==='abend'?'<style>.gz{opacity:1}</style>':''}${inSvg(av(i),20,42,100)}</svg>`);try{await b.decode()}catch{return null}return b}))}
// Mitte des Körpers bei X, Y mit Radius r. d = Drehung, q = Stauchen
function figur(x,b,i,X,Y,r,d=0,q=0){const k=r/44;x.save();x.translate(X,Y);if(d)x.rotate(d);if(q)x.scale(1+q,1-q);if(b)x.drawImage(b,-70*k,-92*k,140*k,150*k);else{x.fillStyle=tf(i);x.beginPath();x.arc(0,0,r,0,7);x.fill()}x.restore()}
// Alles laden, bevor es losgeht. Mit P, damit «Spiel beenden» auch hier greift
const arenaLaden=()=>P(res=>{Promise.all([figBilder(),arenaDa()]).then(([f])=>res(f),()=>res([]))});
