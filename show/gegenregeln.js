// Alle gegen den Ersten: die reinen Regeln, ohne Bild und Ton. show/gegen.js zeigt sie, tests/gegen.js spielt sie tausendfach durch.
// Darum steht hier nichts, was eine Seite braucht. Zahlen in GEGM stehen für 2 bis 10 Teams und sind so gewählt, dass der Erste in 40 bis 50 von 100 Spielen gewinnt.
// Wer hier etwas ändert, lässt node tests/gegen.js laufen
const GEGM={
 riese:{sek:28,herzen:[7,10,13,15,18,20,22,24,27]},
 seil:{schlaege:18,hilfe:.015},
 torwart:{runden:[4,4,4,3,4,3,3,3,3],ziel:[2,4,6,6,9,9,10,11,13]},
 ochs:{sek:[16,14.5,16,15,15.5,15,15.5,15,15.5]},
 huetchen:{runden:3},
 boss:{leben:[.22,.21,.2,.21,.21,.21,.21,.21,.21]}};
const gegT=(l,T)=>l[Math.max(0,Math.min(l.length-1,T-2))],gegSchritte=alt=>Math.min(16,Math.max(0,Math.round((alt||0)/16)));

/* Riesenjeton: Der Erste schwebt hin und her und fällt auf Knopfdruck herunter. Alle anderen laufen von allein und kehren auf Knopfdruck um.
   Ein Schritt dauert 16 Millisekunden. B = Breite des Feldes, alt = so viele Millisekunden ist der Druck schon alt */
function rieseWelt(T,e,B=480){const f=B/480,R=32,G=8,ZIEL=15,FALL=13,LIEGT=20,STEIGT=24,max=Math.round(GEGM.riese.sek*62.5),
  L=Array.from({length:T},(_,i)=>i===e?null:{x:0,d:i%2?1:-1,hit:0,platt:0,un:0}),r={x:B/2,d:Math.random()<.5?-1:1,ph:'schwebt',n:0,r:R,g:G,fall:FALL},v=2.05*f,vr=3*f;
 L.filter(Boolean).forEach((l,k,a)=>l.x=(k+.5)*B/a.length);
 const w={L,r,v,vr,t:0,max,leben:gegT(GEGM.riese.herzen,T),neu:[],
  schritt(){w.t++;w.neu=[];r.n++;
   if(r.ph==='schwebt'){r.x+=r.d*vr;if(r.x>B-R){r.x=B-R;r.d=-1}if(r.x<R){r.x=R;r.d=1}}
   else if(r.ph==='zielt'){if(r.n>=ZIEL){r.ph='faellt';r.n=0}}
   else if(r.ph==='faellt'){if(r.n>=FALL){r.ph='liegt';r.n=0;w.neu.push('rums');L.forEach((l,i)=>{if(l&&!l.platt&&w.t>=l.un&&Math.abs(l.x-r.x)<R+G*.4&&w.leben>0){l.hit++;l.platt=50;w.leben--;w.neu.push(i)}})}}
   else if(r.ph==='liegt'){if(r.n>=LIEGT){r.ph='steigt';r.n=0}}
   else if(r.n>=STEIGT){r.ph='schwebt';r.n=0}
   for(const l of L){if(!l)continue;if(l.platt){if(!--l.platt)l.un=w.t+45;continue}l.x+=l.d*v;if(l.x>B-G){l.x=B-G;l.d=-1}if(l.x<G){l.x=G;l.d=1}}
   return w.leben<=0||w.t>=max},
  druck(i,alt=0){const k=gegSchritte(alt);if(i===e){if(r.ph!=='schwebt')return false;r.ph='zielt';r.n=Math.min(k,ZIEL-1);r.x=Math.max(R,Math.min(B-R,r.x-r.d*vr*k));return true}
   const l=L[i];if(!l||l.platt)return false;l.d*=-1;l.x=Math.max(G,Math.min(B-G,l.x+2*l.d*v*k));return true},
  get sieg(){return w.leben<=0}};return w}

/* Hauruck: Alle ziehen auf den Schlag. Pro Schlag zählt der erste Druck, je genauer, desto stärker. Gegen den Ersten zieht der Schnitt der anderen, darum ist es mit jeder Teamzahl fair */
function seilWelt(T,e){const N=GEGM.seil.schlaege,S=[];let t=1.6;for(let k=0;k<N;k++){S.push(t);t+=1.05-.42*k/(N-1)}
 const G=Array.from({length:T},()=>({q:null,sum:0,letzt:null})),w={S,G,k:0,t:0,ort:0,neu:null,fenster:k=>.44*(S[k]-(S[k-1]??S[k]-1.05)),
  // Zeit in Sekunden. Liefert true, wenn eine Seite im Schlamm liegt oder der letzte Schlag vorbei ist
  bis(t){w.t=t;w.neu=null;if(w.k<N&&t>S[w.k]+w.fenster(w.k)){const an=G.filter((_,i)=>i!==e),m=an.reduce((a,g)=>a+(g.q||0),0)/an.length,q=G[e].q||0;w.neu=q-m-(T>2?GEGM.seil.hilfe:0);w.ort+=w.neu*.3;for(const g of G){g.sum+=g.q||0;g.letzt=g.q;g.q=null}w.k++}
   return Math.abs(w.ort)>=1||w.k>=N},
  druck(i,t){if(w.k>=N||G[i].q!==null)return null;const d=Math.abs(t-S[w.k]);if(d>w.fenster(w.k))return null;return G[i].q=Math.max(0,1-Math.max(0,d-.03)/.27)},
  get sieg(){return w.ort>0}};return w}

/* Ochs am Berg: Der Erste ist die Wache und dreht sich um, wann er will. Alle anderen schleichen, jeder Druck ist ein Schritt. Wer beim Schauen noch geht, fliegt zurück.
   Schafft es mindestens die Hälfte bis zur Glocke, haben die anderen gewonnen */
function ochsWelt(T,e){const DREHT=20,SCHAUT=52,WEG=12,RUHE=42,GNADE=7,max=Math.round(gegT(GEGM.ochs.sek,T)*62.5),
  L=Array.from({length:T},(_,i)=>i===e?null:{p:0,letzt:-99,baff:0,da:0,erw:0}),o={ph:'weg',n:RUHE-20,mal:0},soll=Math.ceil((T-1)/2);
 const w={L,o,t:0,max,soll,da:0,neu:[],ruhe:RUHE,dreht:DREHT,
  schritt(){w.t++;w.neu=[];o.n++;if(o.ph==='dreht'&&o.n>=DREHT){o.ph='schaut';o.n=0;w.neu.push('schaut')}else if(o.ph==='schaut'&&o.n>=SCHAUT){o.ph='zurueck';o.n=0;w.neu.push('weg')}else if(o.ph==='zurueck'&&o.n>=WEG){o.ph='weg';o.n=0}
   for(const l of L)if(l?.baff)l.baff--;return w.da>=soll||w.t>=max},
  // Liefert, was der Druck bewirkt hat: 'dreht', 'schritt', 'erwischt', 'da' oder false
  druck(i,alt=0){const k=gegSchritte(alt);if(i===e){if(o.ph!=='weg'||o.n<RUHE)return false;o.ph='dreht';o.n=Math.min(k,DREHT-1);o.mal++;return'dreht'}
   const l=L[i];if(!l||l.da||l.baff||w.t-l.letzt<7)return false;l.letzt=w.t;
   if(o.ph==='schaut'&&o.n-k>GNADE){l.p=Math.max(0,l.p-.24);l.baff=55;l.erw++;return'erwischt'}
   l.p+=1/46;if(l.p>=.999){l.p=1;l.da=++w.da;return'da'}return'schritt'},
  get sieg(){return w.da<soll}};return w}

/* Penalty: Der Erste ist Torwart. Jeder Schuss in seine Ecke ist gehalten, in der letzten Runde zählt jeder Schuss doppelt */
const torRunden=T=>gegT(GEGM.torwart.runden,T),torZiel=T=>gegT(GEGM.torwart.ziel,T);

/* Hütchenspiel: Der Erste mischt, die anderen suchen die Münze. Er gewinnt, wenn mehr als die Hälfte aller Tipps daneben ist, bei Gleichstand entscheidet die letzte Runde, die nicht unentschieden war. War es zu leicht, wird die nächste Runde schneller.
   Liefert die Züge einer Runde: Paare von Plätzen, die gleichzeitig tauschen */
const huetTempo=(r,quote)=>Math.max(.55,(1-.13*r)*(quote===null?1:quote>.5?.84:quote<.3?1.14:1));
function huetZug(n,alt){let a,b;do{a=Math.random()*n|0;b=Math.random()*n|0}while(a===b||alt&&Math.min(a,b)===Math.min(...alt)&&Math.max(a,b)===Math.max(...alt));return[a,b]}
// runden: pro Runde [daneben, Tipps]
const huetSieg=runden=>{const s=runden.reduce((a,[d,t])=>a+d*2-t,0);if(s)return s>0;const l=[...runden].reverse().find(([d,t])=>d*2!==t);return!!l&&l[0]*2>l[1]};

/* Bosskampf: Der Erste ist der Boss. Liegt er richtig, prallt alles ab. Liegt er falsch, macht jeder Treffer Schaden. stufen = Schwierigkeit jeder Runde, 1 bis 3 */
const bossLeben=(T,stufen)=>Math.max(100,Math.round(stufen.reduce((a,b)=>a+b,0)*100*gegT(GEGM.boss.leben,T)/10)*10);
// Schaden einer Runde: 100, 200 oder 300, geteilt durch die Zahl der Angreifer
const bossSchaden=(T,h,treffer,schild)=>schild?0:Math.round(h*100*treffer/(T-1));

/* Punkte: Zu zweit wie in jedem Minispiel. Sonst bekommt der Erste 250 oder die anderen je 150. Dazu 100 für die beste Hilfe, auch wenn es nicht gereicht hat, bei Gleichstand geteilt.
   Verlieren lohnt sich nie, und im Schnitt verdienen beide Seiten gleich viel. wert[i] = Leistung, grösser ist besser, null heisst nichts geleistet */
function gegenPunkte(T,e,sieg,wert){const p=Array(T).fill(0);if(T<3){p[e]=sieg?300:100;p[1-e]=sieg?100:300;return{p,best:[]}}
 const m=Math.max(-1e9,...wert.filter((x,i)=>i!==e&&x!==null)),best=wert.map((x,i)=>i!==e&&x!==null&&x===m?i:-1).filter(i=>i>=0);
 for(let i=0;i<T;i++)p[i]=i===e?(sieg?250:0):sieg?0:150;for(const i of best)p[i]+=best.length<T-1?100/best.length:0;return{p,best:best.length<T-1?best:[]}}
