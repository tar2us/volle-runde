// Ton: alles wird live im Browser erzeugt, keine Audiodateien
const Ton=(()=>{
 let ac,master,mus,sfx,hall,duckG,musOn=true,sndOn=true,loop=null,style='lounge',step=0,next=0,rate=1,MV=.2;const hooks=[];
 // bus: Ausgang der laufenden Musik. wunsch: was gerade laufen soll, auch wenn der Ton noch blockiert oder aus ist
 let bus=null,wunsch=null,bauAlt=null;
 let platteG=null;// Ausgang für eigene Songs, ohne Hall
 // mess: hört am Ausgang mit. versuche: wie oft der Ton neu gestartet wurde, ohne dass er lief
 let mess=null,versuche=0,tonFehler='',vorbei=false;const messB=new Float32Array(2048);
 const pegel=()=>{if(!mess||ac.state!=='running')return 0;mess.getFloatTimeDomainData(messB);let m=0;for(const x of messB){if(x!==x)return NaN;const a=Math.abs(x);if(a>m)m=a}return m};
 /* Puffer in Sekunden. Ohne Angabe nimmt der Browser rund 10 ms, und unter Windows knackst es dann, sobald der PC viel zu tun hat.
    Meldet der Browser trotzdem Aussetzer, geht es eine Stufe höher. Die Stufe merkt sich der PC */
 const PUFFER=[.06,.12,.2];let stufeP=0;try{stufeP=Math.min(2,+localStorage.getItem('vr_puffer')||0)}catch(e){}
 const F=n=>{const m=/^([A-G])(#|b)?(\d)$/.exec(n);return 440*2**(({C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(m[3]-4)*12-9)/12)};
 const MF=m=>440*2**((m-69)/12);
 const sfxNeu=()=>{sfx=ac.createGain();sfx.gain.value=sndOn?.8:0;sfx.connect(master);sfx.connect(hall)};
 // Alle laufenden Klänge ausblenden, zum Beispiel wenn ein Spiel abgebrochen wird
 function ruhe(){stopp();if(!ac)return;const alt=sfx;alt.gain.setTargetAtTime(0,ac.currentTime,.05);setTimeout(()=>alt.disconnect(),500);sfxNeu()}
 function init(){if(vorbei)return;if(ac){if(ac.state!=='running')ac.resume().catch(()=>{});return}const AC=window.AudioContext||window.webkitAudioContext;
  // Klappt es mit dem grossen Puffer nicht, dann so, wie es der Browser am liebsten hat
  try{ac=versuche>1?new AC():new AC({latencyHint:PUFFER[stufeP]})}catch(e){try{ac=new AC()}catch(f){tonFehler=String(f.message||f);return}}
  ac.onstatechange=melde;ac.resume().catch(()=>{});
  master=ac.createDynamicsCompressor();master.threshold.value=-14;master.ratio.value=5;master.attack.value=.004;master.release.value=.18;mess=ac.createAnalyser();mess.fftSize=2048;master.connect(mess);mess.connect(ac.destination);
  // Hall: ein kurzer, künstlicher Studioraum
  const len=ac.sampleRate*1.5|0,b=ac.createBuffer(2,len,ac.sampleRate);for(let c=0;c<2;c++){const x=b.getChannelData(c);for(let i=0;i<len;i++)x[i]=(Math.random()*2-1)*(1-i/len)**3.2}const cv=ac.createConvolver();cv.buffer=b;hall=ac.createGain();hall.gain.value=.2;hall.connect(cv);cv.connect(master);
  platteG=ac.createGain();platteG.gain.value=sndOn?1:0;platteG.connect(master);
  sfxNeu();duckG=ac.createGain();duckG.connect(master);const mh=ac.createGain();mh.gain.value=.45;duckG.connect(mh);mh.connect(hall);mus=ac.createGain();mus.gain.value=musOn?MV:0;mus.connect(duckG);
  // Unhörbar leiser, tiefer Ton: Fernseher und Bluetooth-Boxen schlafen sonst in Pausen ein und verschlucken den nächsten Anfang
  const wach=ac.createOscillator(),wg=ac.createGain();wach.frequency.value=25;wg.gain.value=.0004;wach.connect(wg);wg.connect(ac.destination);wach.start();
  if(wunsch)spiel();/* Applaus im Leerlauf vorbereiten, sonst stockt der erste */setTimeout(()=>(window.requestIdleCallback||setTimeout)(klBau),2500)}
 function tone(f,t,d,{type='triangle',v=.3,to,out=sfx,a=.008,cut,cut2,q=.8,pan=0,vib=0}={}){if(!ac)return;const s=ac.currentTime+t,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v,s+a);g.gain.exponentialRampToValueAtTime(.0001,s+d);if(vib){const w=ac.createOscillator(),wg=ac.createGain();w.frequency.value=5.6;wg.gain.value=f*vib;w.connect(wg);wg.connect(o.frequency);w.start(s+.06);w.stop(s+d+.03)}if(cut){const l=ac.createBiquadFilter();l.type='lowpass';l.Q.value=q;l.frequency.setValueAtTime(cut,s);if(cut2)l.frequency.exponentialRampToValueAtTime(cut2,s+d*.8);o.connect(l);l.connect(g)}else o.connect(g);if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(out);o.onended=()=>{g.disconnect();p.disconnect()}}else{g.connect(out);o.onended=()=>g.disconnect()}o.start(s);o.stop(s+d+.03);return{o,g}}
 let nb;function noise(t,d,{v=.3,f=1000,q=1,type='bandpass',out=sfx,to,a=0,pan=0}={}){if(!ac)return;if(!nb){nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}const s=ac.currentTime+t,b=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();b.buffer=nb;b.loop=true;l.type=type;l.frequency.setValueAtTime(f,s);if(to)l.frequency.exponentialRampToValueAtTime(to,s+d);l.Q.value=q;if(a){g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v,s+a)}else g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0001,s+d);b.connect(l);l.connect(g);if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(out);b.onended=()=>{g.disconnect();p.disconnect()}}else{g.connect(out);b.onended=()=>g.disconnect()}b.start(s,Math.random());b.stop(s+d+.02)}
 const ch=(ns,t,d,o)=>ns.forEach(n=>tone(F(n),t,d,o));
 // Publikum: viele kleine Klatscher, einmal berechnet und dann abgespielt
 let kl;function klBau(){if(kl||!ac)return;const r=ac.sampleRate,n=r*3;kl=ac.createBuffer(2,n,r);for(let c=0;c<2;c++){const x=kl.getChannelData(c);for(let k=0;k<620;k++){const p=Math.random()*(n-1500)|0,l=350+Math.random()*900,a=.12+Math.random()*.3,h=.25+Math.random()*.6;let y=0;for(let i=0;i<l;i++){y+=((Math.random()*2-1)-y)*h;x[p+i]+=y*a*(1-i/l)**3}}}}function klatsch(d,v=.5){if(!ac)return;klBau();const s=ac.currentTime,b=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1500;f.Q.value=.35;b.buffer=kl;b.loop=true;g.gain.setValueAtTime(.001,s);g.gain.linearRampToValueAtTime(v,s+.25);g.gain.setValueAtTime(v,s+d*.55);g.gain.linearRampToValueAtTime(.001,s+d);b.connect(f);f.connect(g);g.connect(sfx);b.start(s,Math.random()*2);b.stop(s+d)}
 // Stimmen im Publikum: Sägezahn durch zwei Vokalfilter
 function chor(t,d,f0,f1,[a,b],v=.05,n=7){if(!ac)return;const s=ac.currentTime+t,g=ac.createGain(),A=ac.createBiquadFilter(),B=ac.createBiquadFilter();A.type=B.type='bandpass';A.frequency.value=a;B.frequency.value=b;A.Q.value=5;B.Q.value=7;g.gain.setValueAtTime(.001,s);g.gain.linearRampToValueAtTime(v,s+Math.min(.12,d*.3));g.gain.linearRampToValueAtTime(.001,s+d);A.connect(g);B.connect(g);g.connect(sfx);for(let i=0;i<n;i++){const o=ac.createOscillator(),m=(i%3===0?.5:1)*(1+(Math.random()-.5)*.13),z=Math.random()*.06;o.type='sawtooth';o.frequency.setValueAtTime(f0*m,s+z);o.frequency.exponentialRampToValueAtTime(f1*m,s+d);o.connect(A);o.connect(B);o.start(s+z);o.stop(s+d+.05)}}
 const OH=[430,820],AH=[780,1250],IH=[500,1750];
 const glocke=(t,f=520,v=.16,l=.9)=>[1,1.51,2.12,2.93].forEach((m,i)=>tone(f*m,t,l/(1+i*.6),{type:i?'sine':'triangle',v:v/(1+i*.8)}));
 const S={
  klick(){tone(620,0,.05,{v:.14,type:'square',cut:1800});tone(930,.012,.04,{v:.06,type:'sine'})},
  tick(){tone(1100,0,.04,{v:.13,type:'square',cut:2600})},
  tock(){tone(760,0,.07,{v:.25,type:'square',cut:2200});noise(0,.03,{f:3000,v:.12})},
  // Jedes Team hat seinen eigenen Buzzer: Horn, Ente, Klingel, Laser, Trompete, Sprungfeder
  buzz(i=0){[()=>{tone(196,0,.42,{type:'sawtooth',v:.34,cut:1700});tone(294,.02,.38,{type:'square',v:.14,cut:1300})},
   ()=>{for(const t of[0,.15]){tone(430,t,.12,{type:'sawtooth',v:.4,to:300,cut:1500,q:7});tone(215,t,.12,{type:'square',v:.16,to:150,cut:1100})}},
   ()=>{for(const t of[0,.09,.18])glocke(t,880,.24,.6)},
   ()=>{tone(1900,0,.22,{type:'sawtooth',v:.24,to:180,cut:5000});tone(1500,.12,.26,{type:'square',v:.16,to:140,cut:4000})},
   ()=>{[['C5',0,.11],['C5',.13,.09],['G5',.24,.32]].forEach(([n,t,d])=>{tone(F(n),t,d,{type:'sawtooth',v:.24,cut:3000,vib:.006});tone(F(n)/2,t,d,{type:'square',v:.08,cut:1600})})},
   ()=>{tone(170,0,.5,{type:'sine',v:.45,to:620,vib:.12});tone(340,.02,.4,{type:'triangle',v:.2,to:900,vib:.16})}][i%6]()},
  gut(){['C5','E5','G5','C6'].forEach((n,i)=>{tone(F(n),i*.07,.42,{v:.26});tone(F(n)*2,i*.07,.2,{v:.07,type:'sine'})});ch(['C5','E5','G5'],.3,.8,{v:.07,type:'sawtooth',cut:2600});for(let i=0;i<7;i++)tone(2100+Math.random()*2600,.32+i*.045,.12,{v:.035,type:'sine'})},
  mies(){tone(233,0,.28,{type:'sawtooth',v:.26,cut:900});tone(220,.2,.28,{type:'sawtooth',v:.26,cut:800});tone(207,.4,.7,{type:'sawtooth',v:.28,cut:700,to:150,vib:.03})},
  bust(){noise(0,.5,{f:900,to:80,type:'lowpass',v:.8});tone(150,0,.6,{to:35,v:.6,type:'sine'});[311,293,277,261].forEach((f,i)=>tone(f,.45+i*.24,i==3?.9:.24,{type:'sawtooth',v:.2,cut:900,to:i==3?210:f*.97,vib:i==3?.04:0}));chor(1.2,.9,300,190,OH,.09)},
  wusch(){noise(0,.4,{f:300,to:4500,v:.22,q:.8,a:.08})},
  auf(){noise(0,.25,{f:600,to:5000,v:.2});ch(['F4','A4','C5'],.16,.6,{v:.13,type:'sawtooth',cut:2400});ch(['G4','B4','D5','G5'],.36,1.1,{v:.13,type:'sawtooth',cut:3200,cut2:900});tone(98,.36,.7,{v:.3,type:'sine'});noise(.36,.8,{f:6500,type:'highpass',v:.09})},
  wirbel(d=2){for(let t=0;t<d;t+=.042)noise(t,.06,{f:210+40*Math.random(),v:.1+.27*t/d,type:'lowpass',pan:Math.sin(t*40)*.3});tone(70,0,d,{type:'sine',v:.16,to:120,a:d*.8});noise(d,.12,{f:180,type:'lowpass',v:.7});noise(d,1.1,{f:5000,v:.32,type:'highpass'})},
  muenze(){tone(988,0,.08,{type:'square',v:.12,cut:4000});tone(1319,.08,.4,{type:'square',v:.12,cut:4000})},
  jubel(d=2.2){klatsch(d+.6,.62);chor(.05,Math.min(d,1.5),330,480,AH,.12,9);for(let i=0;i<Math.min(4,d);i++){const t=.3+Math.random()*d*.7,f=1500+Math.random()*700;tone(f,t,.16,{type:'sine',v:.05,to:f*1.5});tone(f*1.5,t+.17,.26,{type:'sine',v:.05,to:f*.9})}},
  fanfare(){[['G4',0,.14],['G4',.16,.14],['G4',.32,.14],['C5',.48,.5],['G4',.98,.2],['C5',1.2,.18],['E5',1.4,1.3]].forEach(([n,t,d])=>{tone(F(n),t,d,{type:'sawtooth',v:.17,cut:2800,pan:-.25});tone(F(n)*1.004,t,d,{type:'sawtooth',v:.12,cut:2400,pan:.25});tone(F(n)/2,t,d,{type:'sawtooth',v:.12,cut:1400})});ch(['C4','G4','C5'],1.4,1.5,{type:'sawtooth',v:.08,cut:2200});for(const t of[0,.48,.98,1.4])noise(t,.16,{f:170,type:'lowpass',v:.6});noise(1.4,1.4,{f:5500,type:'highpass',v:.18})},
  zeit(){[0,.22,.44].forEach(t=>tone(440,t,.16,{type:'square',v:.2,cut:1500}))},
  pump(i=0){tone(120+i*6,0,.09,{v:.3,to:190+i*8,type:'sine'});noise(0,.08,{f:1500,v:.08})},
  // Gummi unter Spannung, k von 0 bis 1
  dehn(k=0){tone(420+k*760,.03,.2,{type:'sawtooth',v:.025+.075*k,to:560+k*1250,cut:2400,q:3,vib:.03})},
  peng(){noise(0,.35,{f:2500,to:200,v:1,type:'lowpass'});tone(200,0,.2,{to:50,v:.6,type:'square',cut:900})},
  level(){['C5','E5','G5','C6','E6','G6'].forEach((n,i)=>tone(F(n),i*.07,.12,{type:'square',v:.2}));tone(F('C6'),.44,.5,{type:'square',v:.16})},
  huepf(i=0){tone(280+i*30,0,.13,{type:'square',v:.13,to:620+i*40})},
  treffer(){noise(0,.18,{f:1800,to:200,v:.6,type:'lowpass'});tone(220,0,.2,{type:'square',v:.2,to:70})},
  aus(i=0){[440,350,260,170].forEach((f,k)=>tone(f-i*8,k*.08,.1,{type:'square',v:.16}))},
  kiste(){tone(180,0,.1,{type:'square',v:.15,to:90});[660,880,1175].forEach((f,i)=>tone(f,.12+i*.06,.16,{type:'square',v:.15}))},
  mampf(){for(let i=0;i<5;i++){tone(130-i*8,i*.11,.09,{type:'square',v:.25,to:60});noise(i*.11,.06,{f:700,v:.3})}},
  pfiff(){tone(700,0,.28,{type:'sine',v:.3,to:1900,a:.03});tone(700,.42,.24,{type:'sine',v:.3,to:1500,a:.03});tone(1500,.66,.42,{type:'sine',v:.3,to:600,a:.01})},
  vorhang(){noise(0,1,{f:260,to:1400,v:.3,q:.6});[110,138.6,164.8,207.7].forEach((f,i)=>tone(f*2,.55+i*.07,1.4,{type:'sawtooth',v:.1,cut:900,a:.1}))},
  start(){tone(880,0,.6,{type:'square',v:.2,cut:2600});tone(1760,0,.4,{type:'sine',v:.08})},
  /* Neu */
  jetons(){for(let i=0;i<14;i++){const t=i*.05+Math.random()*.03;tone(2300+Math.random()*1700,t,.07,{type:'triangle',v:.17});noise(t,.025,{f:5200,v:.24,q:3})}},
  falle(){noise(0,.09,{f:1200,v:.6});tone(210,0,.12,{type:'square',v:.2,to:90,cut:900});tone(900,.1,.75,{type:'sine',v:.2,to:90});noise(.8,.2,{f:300,type:'lowpass',v:.45})},
  kasse(){noise(0,.05,{f:3400,v:.35});noise(.08,.06,{f:2600,v:.3});glocke(.16,1250,.3,1.3);for(let i=0;i<9;i++)tone(2500+Math.random()*1500,.3+i*.05,.08,{v:.06})},
  lacher(){for(let i=0;i<5;i++)chor(i*.15,.13,370-i*16,300-i*14,AH,.26-i*.025,6);klatsch(1,.2)},
  staunen(){chor(0,1.15,250,330,OH,.15,9);chor(.35,.9,340,230,OH,.07,5)},
  ding(){glocke(0,1046,.3,1.1);tone(1568,.07,.5,{type:'sine',v:.12})},
  zisch(){noise(0,1.1,{f:3500,to:7500,v:.2,q:.7,a:.05});tone(300,0,.2,{type:'square',v:.08,to:1200})},
  bombtick(f=0){tone(980+f*620,0,.045,{type:'square',v:.2,cut:3200});tone(150,0,.05,{type:'sine',v:.35*f+.08});if(f>.6)tone(62,.02,.12,{type:'sine',v:.55*f})},
  knall(){noise(0,1.5,{f:3200,to:60,v:.72,type:'lowpass'});tone(120,0,1.1,{to:26,v:.62,type:'sine'});noise(.05,.5,{f:900,v:.5});for(let i=0;i<8;i++)noise(.3+Math.random()*.9,.05,{f:1500+Math.random()*3000,v:.12})},
  glocken(){for(let i=0;i<6;i++)glocke(i*.13+Math.random()*.05,[392,440,494,587][Math.random()*4|0],.13,.6)},
  // Wiehern: fällt zitternd ab. Galopp: drei Hufe im Dreitakt
  wiehern(){const f=760+Math.random()*160;tone(f,0,.95,{type:'sawtooth',v:.17,to:f*.42,cut:1500,cut2:700,q:3,a:.05,vib:.09});tone(f*1.5,.03,.6,{type:'triangle',v:.09,to:f*.7,vib:.09});noise(.75,.4,{f:420,v:.12,q:.8})},
  galopp(){for(let i=0;i<4;i++)[0,.09,.18].forEach((d,k)=>{tone(k<2?190:150,i*.36+d,.05,{type:'sine',v:.4,to:90});noise(i*.36+d,.03,{f:1300,v:.16})})},
  takt(){tone(1318,0,.09,{type:'triangle',v:.4});noise(0,.04,{f:2500,v:.3})},
  simon(i=0){tone([329.6,440,554.4,659.3][i%4],0,.38,{type:'triangle',v:.36});tone([329.6,440,554.4,659.3][i%4]/2,0,.34,{type:'square',v:.07,cut:1400})},
  walze(){tone(300+Math.random()*60,0,.03,{type:'square',v:.2,cut:1500});noise(0,.02,{f:2200,v:.15})},
  zapf(){noise(0,.13,{f:700+Math.random()*500,v:.5,q:2});tone(240+Math.random()*180,.02,.07,{type:'sine',v:.12,to:520})},
  flatter(i=0){noise(0,.09,{f:900,to:350,v:.45,q:1.4});tone(520+i*25,0,.07,{type:'square',v:.12,to:760})},
  rakete(){tone(420,0,.75,{type:'sine',v:.13,to:1500});noise(0,.7,{f:1200,to:4000,v:.14})},
  boeller(){noise(0,.8,{f:1700,to:120,v:.5,type:'lowpass'});tone(95,0,.4,{to:40,v:.4,type:'sine'});for(let i=0;i<9;i++)noise(.15+Math.random()*.6,.04,{f:4500,v:.09})},
  golden(){['C5','E5','G5','B5','C6','E6','G6','C7'].forEach((n,i)=>tone(F(n),i*.055,.7,{v:.13,type:'triangle',pan:i/4-1}));ch(['C4','G4','E5'],.45,1.7,{type:'sawtooth',v:.08,cut:2600,a:.1});for(let i=0;i<16;i++)tone(2600+Math.random()*3000,.4+i*.07,.14,{v:.03,type:'sine'})},
  plopp(){tone(320,0,.09,{type:'sine',v:.25,to:880})},
  herz(){tone(62,0,.16,{type:'sine',v:.75,to:44});tone(58,.24,.2,{type:'sine',v:.6,to:40});noise(0,.05,{f:140,type:'lowpass',v:.35})},
  stufe(i=0){const f=262*2**([0,2,4,5,7,9,11,12,14,16,17,19,21,23,24,26][i%16]/12);tone(f,0,.22,{type:'triangle',v:.34});tone(f*2,.02,.14,{type:'sine',v:.1})},
  sirene(){for(let i=0;i<3;i++){tone(520,i*.34,.18,{type:'sawtooth',v:.16,to:880,cut:2400});tone(880,i*.34+.17,.17,{type:'sawtooth',v:.16,to:520,cut:2400})}},
  dong(){glocke(0,196,.4,1.6);noise(0,.06,{f:2400,v:.3})},
  glas(){for(let i=0;i<9;i++)glocke(i*.035+Math.random()*.02,1500+Math.random()*2200,.1,.35);noise(0,.22,{f:6500,type:'highpass',v:.2})}
 };
 /* Musik. Muster: x = Schlag, Punkt = Pause. Akkorde: [Grundton, Töne]. Bass und Melodie in Halbtönen über dem Grundton */
 const Z=s=>s.split(' ').map(x=>x==='.'?null:+x),m7=[0,3,7,10],M7=[0,4,7,11],d7=[0,4,7,10],mol=[0,3,7],dur=[0,4,7];
 const M={
  lounge:{bpm:106,sw:.12,k:'x..x..x.x..x....',s:'....x..o....x.o.',h:'x.xxx.xxx.xxx.xo',ak:[[45,m7],[50,d7],[41,M7],[40,d7]],b:Z('0 . . 0 . 7 . 10 . 0 . 7 10 . 12 .'),c:'..x..x....x..x..',ci:'clav',l:[Z('12 . 15 . 19 . . 17 . 15 . 12 . . . .'),Z('12 . . 14 . 16 . . 19 . 16 . . . . .'),Z('. . 16 . 19 . 23 . . 21 . 19 . 16 . .'),Z('20 . . 16 . 14 . . 12 . . . . . . .')],li:'floete'},
  denk:{bpm:94,sw:.08,k:'x.......x.......',s:'................',h:'x...x...x...x.x.',ak:[[40,mol],[40,mol],[41,dur],[38,mol]],b:Z('0 . . . . . 7 . 0 . . 3 . . . .'),c:'......x.......x.',ci:'vibes',l:[Z('12 . . 15 . . 14 . . . . . 11 . . .'),Z('. . . . 12 . . 15 . . 18 . . . . .'),Z('19 . . 16 . . 12 . . . . . . . . .'),Z('. . 15 . . 14 . . 12 . . . . . . .')],li:'pizz'},
  tempo:{bpm:130,sw:0,k:'x...x...x...x...',s:'....x.......x..o',h:'..x...x...x...x.',o:1,ak:[[43,m7],[43,m7],[48,m7],[46,M7]],b:Z('0 . 12 0 . 12 0 12 0 . 12 0 10 12 7 10'),c:'x..x..x...x..x..',ci:'streich',l:[Z('19 . 17 . 15 . 12 . . 15 . 17 . . . .'),Z('. . 12 . 15 . 17 . 19 . . 22 . 19 . .'),Z('19 . . 15 . 12 . . 15 . 17 . 19 . . .'),Z('16 . 19 . 23 . 19 . 16 . . . . . . .')],li:'synth'},
  spannung:{bpm:108,sw:0,k:'x..x....x..x....',s:'................',h:'x.x.x.x.x.x.x.x.',ak:[[38,mol],[38,mol],[39,dur],[38,mol]],b:Z('0 0 . 0 0 . 0 . 0 0 . 0 0 . 1 .'),c:'x...............',ci:'dunkel',l:null},
  finale:{bpm:116,sw:0,k:'x...x..xx...x.x.',s:'....x.......x.oo',h:'x.xxx.xxx.xxx.xx',ak:[[38,mol],[34,dur],[41,dur],[45,dur]],b:Z('0 . 0 0 . 0 . 0 0 . 0 0 . 7 . 12'),c:'x..x..x.x..x..x.',ci:'streich',l:[Z('24 . . . 27 . . . 31 . . 29 27 . . .'),Z('28 . . . 31 . . . 36 . . 35 33 . . .'),Z('28 . . . 31 . . 33 31 . 28 . 24 . . .'),Z('28 . . . . . 27 . 28 . 31 . 28 . . .')],li:'blech'},
  ehrung:{bpm:124,sw:0,k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',o:1,ak:[[48,dur],[45,m7],[41,M7],[43,d7]],b:Z('0 . 12 . 0 . 12 7 0 . 12 . 0 12 7 12'),c:'x..x..x...x.x...',ci:'streich',l:[Z('24 . . 24 . . 28 . 31 . . 28 . 24 . .'),Z('27 . . 27 . . 31 . 34 . 31 . 27 . . .'),Z('28 . . 28 . . 31 . 35 . . 33 31 . 28 .'),Z('28 . 31 . 28 . 26 . 24 . . . . . . .')],li:'blech'},
  // Dreivierteltakt: sechs Achtel pro Takt
  laendler:{bpm:172,len:6,acht:1,sw:0,k:'x.....',s:'..o.o.',h:'......',ak:[[43,dur],[43,dur],[38,d7],[43,dur],[48,dur],[43,dur],[38,d7],[43,dur]],b:Z('0 . . . . .'),c:'..x.x.',ci:'handorgel',l:[Z('24 . 28 . 31 .'),Z('28 . 24 . 19 .'),Z('24 26 28 . 22 .'),Z('24 . . . . .'),Z('24 . 28 . 31 28'),Z('31 . 28 . 24 .'),Z('22 24 26 . 19 .'),Z('24 . 24 . . .')],li:'handorgel',dauer:1}
 };
 Object.assign(M,{
  lounge18:{bpm:76,sw:.16,k:'x.....x..x......',s:'....x.......x...',h:'x.x.x.xxx.x.x.x.',ak:[[38,[0,3,7,10,14]],[43,d7],[36,[0,4,7,11,14]],[45,d7]],b:Z('0 . . . . . 7 10 0 . . . . 3 . 5'),c:'......x.........',ci:'vibes',l:[Z('. . . . 19 . 17 . 15 . . 14 . . . .'),Z('. . 16 . . . 19 . . . . . . . . .'),Z('. . . . 23 . 21 . 19 . . . . . . .'),Z('. . 19 . 16 . . . . . . . . . . .')],li:'floete'},
  denk18:{bpm:66,sw:.1,k:'x.........x.....',s:'........o.......',h:'x...x...x...x...',ak:[[38,m7],[39,M7],[38,m7],[36,m7]],b:Z('0 . . . . . . . 7 . . . . 6 . .'),c:'....x...........',ci:'vibes',l:null},
  tempo18:{bpm:108,sw:.06,k:'x..x..x...x.x...',s:'....x.......x...',h:'x.xxx.xxx.xxx.xx',ak:[[41,m7],[41,m7],[44,M7],[39,d7]],b:Z('0 . 12 . 0 . 12 0 . 0 12 . 3 . 5 .'),c:'..x..x....x..x..',ci:'clav',l:null}});
 Object.assign(M,{loungeG:{chip:1,bpm:126,b:[45,-1,57,-1,45,-1,57,45,-1,45,57,-1,45,-1,55,57],pr:[0,-4,3,-2],a:[[0,3,7,12],[0,4,7,12],[0,4,7,12],[0,4,7,12]],l:[12,-1,-1,15,-1,-1,19,-1,17,-1,15,-1,12,-1,10,-1]},denkG:{chip:1,bpm:100,b:[40,-1,-1,-1,52,-1,-1,-1,40,-1,-1,-1,51,-1,52,-1],pr:[0,1,0,-2],a:[[0,3,7,10],[0,4,7,11],[0,3,7,10],[0,4,7,10]],l:null},tempoG:{chip:1,bpm:160,b:[45,45,57,45,45,57,45,57,43,43,55,43,43,55,43,55],pr:[0,3,-4,2],a:[[0,7,12,15],[0,4,7,12],[0,4,7,12],[0,4,7,10]],l:[24,-1,22,-1,19,-1,22,-1,24,24,-1,27,-1,24,22,19]},
  spannungG:{chip:1,bpm:132,b:[33,-1,33,-1,33,-1,33,34,33,-1,33,-1,36,-1,35,34],pr:[0,0,1,0],a:[[0,1,6,7],[0,1,6,7],[0,1,6,7],[0,3,6,9]],l:null},
  finaleG:{chip:1,bpm:150,b:[38,38,50,38,38,50,38,50,38,38,50,38,41,53,43,55],pr:[0,-4,3,5],a:[[0,3,7,12],[0,4,7,12],[0,4,7,12],[0,4,7,12]],l:[24,-1,-1,27,-1,-1,31,-1,29,-1,27,-1,24,-1,22,23]},
  ehrungG:{chip:1,bpm:144,b:[48,-1,60,48,-1,60,48,60,48,-1,60,48,55,-1,57,59],pr:[0,-3,-7,-5],a:[[0,4,7,12],[0,3,7,12],[0,4,7,12],[0,4,7,10]],l:[24,24,-1,24,28,-1,31,-1,28,-1,24,-1,26,28,26,-1]}});
 // 8-Bit-Schritt: Rechteckbass, schnelles Arpeggio, kleine eigene Melodie
 function bit(m,s,bar,t,sp,r){if(m.b[s]>=0)tone(MF(m.b[s]+r),t,sp*.9,{type:'square',v:.24,cut:1800,out:bus});const a=m.a[bar];tone(MF(m.b[0]+24+r+a[s%4]),t,sp*.7,{type:'square',v:.1,out:bus,pan:s%2?.35:-.35});if(m.l&&bar%2===1&&m.l[s]>=0){tone(MF(m.b[0]+24+r+m.l[s]),t,sp*1.7,{type:'square',v:.16,out:bus,vib:.005});tone(MF(m.b[0]+24+r+m.l[s]),t+sp*1.5,sp*1.4,{type:'square',v:.05,out:bus,pan:.5})}if(s%8===0)tone(160,t,.1,{to:45,type:'square',v:.4,cut:500,out:bus});if(s%8===4)noise(t,.09,{f:3000,v:.32,q:.4,out:bus});if(s%2===0)noise(t,.02,{f:9000,type:'highpass',v:.12,out:bus})}
 // Klangfarben für Akkorde und Melodien
 const KL={
  clav:(f,t,d,p)=>tone(f,t,Math.min(d,.16),{type:'sawtooth',cut:2600,cut2:500,q:4,v:.09,out:bus,pan:p}),
  vibes:(f,t,d,p)=>{tone(f,t,1.3,{type:'sine',v:.13,out:bus,pan:p,vib:.003});tone(f*4,t,.12,{type:'sine',v:.03,out:bus})},
  streich:(f,t,d,p)=>{tone(f,t,d*1.5,{type:'sawtooth',cut:1700,v:.05,a:.02,out:bus,pan:-.4});tone(f*1.006,t,d*1.5,{type:'sawtooth',cut:1700,v:.05,a:.02,out:bus,pan:.4})},
  dunkel:(f,t)=>{tone(f/2,t,2.1,{type:'sawtooth',cut:300,cut2:900,v:.11,a:.5,out:bus});tone(f/2*1.01,t,2.1,{type:'sawtooth',cut:300,cut2:800,v:.09,a:.6,out:bus})},
  handorgel:(f,t,d,p,mel)=>{for(const x of[.994,1.006])tone(f*x,t,d*(mel?1.15:.7),{type:'square',cut:mel?2600:1500,v:mel?.085:.04,a:.02,out:bus,pan:p})},
  floete:(f,t,d)=>{tone(f,t,Math.max(.22,d*1.5),{type:'triangle',v:.22,a:.03,vib:.006,out:bus,pan:.15});tone(f*2,t,.16,{type:'sine',v:.05,out:bus});noise(t,.05,{f:f*2,v:.03,out:bus})},
  pizz:(f,t)=>tone(f,t,.28,{type:'triangle',v:.24,cut:2400,cut2:300,out:bus,pan:-.2}),
  synth:(f,t,d)=>{tone(f,t,d*1.4,{type:'sawtooth',cut:3200,cut2:900,v:.09,vib:.004,out:bus,pan:.2});tone(f,t+.19,d,{type:'sawtooth',cut:1500,v:.03,out:bus,pan:-.5})},
  blech:(f,t,d)=>{tone(f/2,t,d*1.6,{type:'sawtooth',cut:900,cut2:2400,v:.11,a:.02,vib:.004,out:bus,pan:-.15});tone(f/2*1.005,t,d*1.6,{type:'sawtooth',cut:900,cut2:2200,v:.08,a:.025,out:bus,pan:.15})}};
 function schlag(m,s,t,sp){const k=m.k[s],n=m.s[s],h=m.h[s];if(k==='x'){tone(125,t,.2,{to:42,type:'sine',v:.95,out:bus});noise(t,.012,{f:2500,v:.2,out:bus})}if(n==='x'){noise(t,.15,{f:1900,v:.4,q:.6,out:bus});tone(210,t,.09,{type:'triangle',v:.28,to:150,out:bus})}else if(n==='o')noise(t,.07,{f:2400,v:.13,q:.8,out:bus});if(h==='x')noise(t,m.o?.13:.035,{f:m.o?7000:8500,type:'highpass',v:m.o?.13:s%4===2?.13:.075,out:bus,pan:.2});else if(h==='o')noise(t,.16,{f:7200,type:'highpass',v:.12,out:bus,pan:.2})}
 function band(m,s,bar,t,sp,runde){const[gr,ak]=m.ak[bar],sw=s%2?sp*m.sw*2:0;t+=sw;schlag(m,s,t,sp);if(m.b[s]!==null&&m.b[s]!==undefined){const q=m.b[s];tone(MF(gr+q),t,sp*2.1,{type:'sawtooth',cut:900,cut2:260,q:3,v:.5,out:bus});tone(MF(gr+q-(gr>45?12:0)),t,sp*2,{type:'sine',v:.32,out:bus})}
  if(m.c[s]==='x')ak.forEach((n,i)=>KL[m.ci](MF(gr+(gr<42?24:12)+n),t,sp*2.200,(i-1.5)*.22));
  // Die Melodie setzt erst im zweiten Durchgang ein und macht dann wieder Pause
  if(m.l&&(m.dauer||runde%4===1||runde%4===2)){const l=m.l[bar];if(l&&l[s]!==null&&l[s]!==undefined){let d=1;while(l[s+d]===null)d++;KL[m.li](MF(gr+l[s]),t,sp*Math.min(6,d),0,1)}}}
 let hot=false,chipM=false;
 // Ein Schritt eines Musters zur Zeit t, gemessen ab jetzt
 function schritt(m,n,t,sp){const L=m.len||16,s=n%L,bs=Math.floor(n/L);if(m.chip)bit(m,s,bs%4,t,sp,m.pr[bs%4]);else band(m,s,bs%m.ak.length,t,sp,Math.floor(bs/m.ak.length))}
 const schrittZeit=(m,r)=>60/(m.bpm*r)/(m.acht?2:4);
 /* Vorausberechnen: Jeder Durchgang wird einmal fertig gerechnet und dann nur noch abgespielt. Live wären es bis zu 200 Klangbausteine
    pro Sekunde, und jeder Hänger im Bild wäre zu hören. Zwei Fassungen: ohne und mit Melodie */
 const fertig=new Map(),NACHHALL=2.6,takte=m=>m.chip?4:m.ak.length;let baut=null;
 const mitMel=(m,runde)=>!m.chip&&!!m.l&&(!!m.dauer||runde%4===1||runde%4===2);
 async function baue(st,tempo){const m=M[st],r=ac.sampleRate,sp=schrittZeit(m,tempo),n=takte(m)*(m.len||16),dauer=n*sp,teile=[];
  for(const mel of m.chip||!m.l||m.dauer?[!!m.dauer]:[false,true]){const oc=new OfflineAudioContext(2,Math.ceil((dauer+NACHHALL)*r),r),altAc=ac,altBus=bus,ab=mel&&!m.dauer?n:0;
   // Die Klangfunktionen schreiben in ac und bus. Für diesen Moment zeigen beide auf den Rechner im Hintergrund
   try{ac=oc;bus=oc.createGain();bus.connect(oc.destination);for(let k=0;k<n;k++)schritt(m,ab+k,k*sp,sp)}finally{ac=altAc;bus=altBus}
   teile[+mel]=await oc.startRendering()}
  return{dauer,ohne:teile[0]||teile[1],mit:teile[1]||teile[0],r}}
 // Eins nach dem anderen, das gewünschte Stück zuerst. Höchstens acht bleiben im Speicher
 async function vorrat(){if(baut||!ac||ac.state!=='running'||!musOn)return;const g=hot?'18':chipM?'G':'',namen=['lounge','denk','tempo','spannung','finale','ehrung','laendler'].map(x=>(M[x+g]?x+g:x)+'@1'),w=wunsch&&name(wunsch[0])+'@'+wunsch[1];
  // Das Pferderennen spielt den Ländler schneller
  const st=[w,...namen,'laendler@1.35'].find(x=>x&&fertig.get(x)?.r!==ac.sampleRate);if(!st)return;baut=st;
  try{const[n,r]=st.split('@');fertig.set(st,await baue(n,+r));for(const k of fertig.keys())if(fertig.size>8&&k!==style+'@'+rate&&k!==st)fertig.delete(k)}catch(e){console.warn('Musik vorausberechnen:',e);fertig.set(st,{r:ac?.sampleRate})}
  baut=null;setTimeout(()=>(window.requestIdleCallback||setTimeout)(vorrat),400)}
 const name=st=>hot&&M[st+'18']?st+'18':chipM&&M[st+'G']?st+'G':st;
 // Plant voraus, was als Nächstes klingt: ganze Durchgänge, wenn sie fertig sind, sonst Schritt für Schritt
 function play(){if(!ac||!loop||ac.state!=='running')return;const m=M[style],jetzt=ac.currentTime;
  if(loop.stueck){const f=loop.stueck;while(next<jetzt+3){if(next<jetzt-.05){next=jetzt+.05}const b=ac.createBufferSource();b.buffer=mitMel(m,step)?f.mit:f.ohne;b.connect(bus);b.onended=()=>b.disconnect();b.start(next);step++;next+=f.dauer}return}
  // Versteckte Fenster weckt der Browser nur einmal pro Sekunde. Verpasste Schritte fallen weg, statt alle auf einmal zu klingen
  const sp=schrittZeit(m,rate),vor=document.hidden?1.6:.5;const ganz=takte(m)*(m.len||16);while(next<jetzt+vor){
   if(step%ganz===0){const f=fertig.get(style+'@'+rate);if(f?.dauer&&f.r===ac.sampleRate&&next>jetzt){loop.stueck=f;step/=ganz;return play()}}
   if(next>=jetzt)schritt(m,step,next-jetzt,sp);step++;next+=sp}}
 function aus(){if(!loop)return;clearInterval(loop.iv);loop=null;const b=bus,t=ac.currentTime;b.gain.setTargetAtTime(0,t,.03);setTimeout(()=>b.disconnect(),400)}
 function spiel(){aus();if(!ac||!wunsch||!musOn)return;const[st,r]=wunsch;style=name(st);rate=r;step=0;next=ac.currentTime+.06;bus=ac.createGain();bus.connect(mus);const f=fertig.get(style+'@'+r);
  loop={iv:setInterval(play,document.hidden?500:100),stueck:f?.dauer&&f.r===ac.sampleRate?f:null};play();setTimeout(vorrat,1500)}
 function musik(st,r=1){if(!st){wunsch=null;if(ac)aus();return}if(!ac)init();const gleich=wunsch&&loop&&wunsch[0]===st&&style===name(st);wunsch=[st,r];if(gleich){if(rate!==r&&!loop.stueck)rate=r;else if(rate!==r)spiel();return}if(stufeNeu)return neu();spiel()}
 /* Aufpasser: Der Ton bleibt unter Windows gern hängen, wenn der Fernseher, die Box oder das Netzteil wechselt */
 let zuletzt=-1,steht=0,aussetzer=0,stufeNeu=false;
 function neu(){const alt=ac;stufeNeu=false;stopp();if(loop){clearInterval(loop.iv);loop=null}ac=null;try{alt?.close().catch(()=>{})}catch(e){}init();if(wunsch&&!loop)spiel()}
 const durfte=()=>navigator.userActivation?navigator.userActivation.hasBeenActive:true;
 const blockiert=()=>!!ac&&ac.state!=='running'&&(musOn||sndOn);
 const melde=()=>{if(bauAlt!==blockiert()){bauAlt=blockiert();dispatchEvent(new CustomEvent('tonstatus',{detail:bauAlt}))}if(ac?.state==='running'&&wunsch&&!loop)spiel()};
 setInterval(()=>{if(!ac)return;melde();/* Läuft er nicht an, wird neu gestartet, dreimal schnell, danach nur noch alle zwanzig Sekunden */const geduld=versuche<3?2:10;
  if(ac.state!=='running'){if(durfte()){ac.resume().catch(()=>{});if(++steht>geduld+1){steht=0;versuche++;neu()}}return}
  if(ac.currentTime===zuletzt||Number.isNaN(pegel())){if(++steht>=geduld){steht=0;versuche++;return neu()}}else{steht=0;if(ac.currentTime>8)versuche=0}zuletzt=ac.currentTime;
  const n=ac.playbackStats?.underrunEvents;if(n===undefined)return;if(n<aussetzer)aussetzer=0;
  if(n-aussetzer>=3&&stufeP<PUFFER.length-1&&!stufeNeu){stufeP++;stufeNeu=true;try{localStorage.setItem('vr_puffer',stufeP)}catch(e){}}aussetzer=n},2000);
 for(const t of['pointerdown','keydown'])addEventListener(t,()=>{if(ac&&ac.state!=='running')init()},true);
 // Windows meldet einen Wechsel oft mehrmals. Erst wenn Ruhe ist, einmal neu starten, damit der Ton zum neuen Gerät geht
 let gerT=0;navigator.mediaDevices?.addEventListener?.('devicechange',()=>{clearTimeout(gerT);gerT=setTimeout(()=>{if(ac&&durfte())neu()},1500)});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ac&&ac.state!=='running'&&durfte())init();if(loop){clearInterval(loop.iv);loop.iv=setInterval(play,document.hidden?500:100);play()}});
 // Musik kurz leiser machen, zum Beispiel wenn die Stimme spricht
 function leise(an){if(!ac)return;const g=duckG.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(an?.28:1,t,an?.08:.3)}
 // Melodie: "E5:1 D5:.5 -:1", gibt Dauer zurück
 // Sexofon: Sägezahn durch Filter, von unten angeschliffen, mit Vibrato
 function sax(f,t,l){f/=2;const d=l*.98+.14,o=tone(f,t,d,{type:'sawtooth',v:.3,cut:1500,a:.05}),p=tone(f*1.003,t,d,{type:'square',v:.1,cut:1100,a:.06});if(!o)return[];const s=ac.currentTime+t;for(const x of[o,p]){x.o.frequency.setValueAtTime(f*.94,s);x.o.frequency.linearRampToValueAtTime(f,s+Math.min(.09,d/3));if(l>.4){const w=ac.createOscillator(),g=ac.createGain();w.frequency.value=5.4;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(f*.013,s+l*.7);w.connect(g);g.connect(x.o.frequency);w.start(s);w.stop(s+d)}}noise(t,Math.min(.1,d),{f:2400,v:.03});return[o,p]}
 // Klangfarben für nachgespielte Melodien im normalen Modus, je Stück gewählt in KLANG (lieder2.js). Höchstens vier Stimmen pro Note, denn sie entstehen live
 const FARBE={
  klavier:(f,t,l)=>[tone(f,t,l*.98+.16,{type:'triangle',v:.4}),tone(f*2,t,l*.5+.08,{type:'sine',v:.1}),tone(f*1.003,t,l*.7+.1,{type:'sawtooth',v:.07,cut:2600,cut2:600}),tone(f/2,t,l*.9,{type:'square',v:.05,cut:900})],
  gitarre:(f,t,l)=>[tone(f,t,l*.95+.12,{type:'sawtooth',v:.2,cut:2600,cut2:1100,q:1.2}),tone(f*1.004,t,l*.95+.12,{type:'square',v:.12,cut:1900,cut2:800}),tone(f/2,t,l*.9+.1,{type:'sawtooth',v:.16,cut:1200})],
  bass:(f,t,l)=>[tone(f/2,t,l*.8+.14,{type:'sawtooth',v:.34,cut:1300,cut2:420,q:3}),tone(f/2,t,l*.8+.1,{type:'triangle',v:.3}),tone(f,t,l*.5+.08,{type:'triangle',v:.2})],
  synth:(f,t,l)=>[tone(f,t,l*.9+.1,{type:'sawtooth',v:.17,cut:4200,cut2:1500,pan:-.2}),tone(f*1.006,t,l*.9+.1,{type:'sawtooth',v:.17,cut:4200,cut2:1500,pan:.2}),tone(f/2,t,l*.8,{type:'square',v:.08,cut:1200})],
  blech:(f,t,l)=>[tone(f,t,l*.95+.14,{type:'sawtooth',v:.2,a:.03,cut:1500,cut2:2600,vib:l>.6?.004:0}),tone(f*1.004,t,l*.95+.14,{type:'sawtooth',v:.14,a:.035,cut:1300,cut2:2300}),tone(f/2,t,l*.95+.1,{type:'sawtooth',v:.16,a:.03,cut:1100})],
  glocke:(f,t,l)=>[tone(f,t,l+.7,{type:'sine',v:.38,a:.004}),tone(f*2,t,l*.6+.4,{type:'sine',v:.14,a:.004}),tone(f*4.02,t,.22,{type:'sine',v:.07,a:.002})],
  floete:(f,t,l)=>[tone(f,t,l*.98+.12,{type:'triangle',v:.42,a:.04,vib:l>.6?.005:0}),tone(f*2,t,l*.9+.08,{type:'sine',v:.08,a:.05})]};
 let lead=[];function melodie(str,bpm=120,n=1e9,onNote,klang){stopp();/* Unter einer Melodie zum Erraten läuft nie Hintergrundmusik */if(wunsch)musik(null);if(!ac)return 0;let t=.08,b=60/bpm*(hot?1.2:1);str.trim().split(/\s+/).slice(0,n).forEach((x,i)=>{const[a,d]=x.split(':'),l=(+d||1)*b;if(a!=='-'){const f=F(a);for(const o of hot?sax(f,t,l):chipM?[tone(f,t,Math.max(.06,l*.86),{type:'square',v:.2,cut:6000}),tone(f/2,t,Math.max(.06,l*.6),{type:'square',v:.08,cut:2500})]:(FARBE[klang]||FARBE.klavier)(f,t,l))o&&lead.push(o)}if(onNote)lead.push({t:setTimeout(()=>onNote(i),t*1000)});t+=l});return t}
 // Eigene Songs: spielt den Ausschnitt ab dem Anfang, dauer in Sekunden. wellen: Lautstärke pro Messfenster von takt Sekunden, damit die Balken mittanzen
 function platte(buf,dauer,laut=1,wellen=[],takt=.05,onTakt){stopp();if(wunsch)musik(null);if(!ac)return 0;
  const s=ac.currentTime+.08,o=ac.createBufferSource(),g=ac.createGain(),aus=Math.min(dauer>=5?.6:.08,dauer/3);o.buffer=buf;
  g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(laut,s+.02);g.gain.setValueAtTime(laut,s+dauer-aus);g.gain.linearRampToValueAtTime(.0001,s+dauer);
  o.connect(g);g.connect(platteG);o.onended=()=>g.disconnect();o.start(s,0,dauer);lead.push({o,g});
  if(onTakt)for(let t=0;t<dauer;t+=.12)lead.push({t:setTimeout(()=>onTakt(wellen[t/takt|0]??.5),(t+.08)*1000)});
  return dauer+.08}
 function stopp(){for(const x of lead){if(x.t)clearTimeout(x.t);else try{const t=ac.currentTime,g=x.g.gain,v=g.value;g.cancelScheduledValues(0);g.setValueAtTime(v,t);g.setTargetAtTime(0,t,.012);x.o.stop(t+.09)}catch(e){}}lead=[]}
 // Für immer still: Die Show ist in einem anderen Fenster offen. Sonst spielt dieses hier seine Musik weiter, und drüben lässt sie sich nicht ausschalten
 function schluss(){vorbei=true;musik(null);stopp();if(loop){clearInterval(loop.iv);loop=null}const alt=ac;ac=sfx=mus=null;try{alt?.close().catch(()=>{})}catch(e){}}
 return{init,schluss,S:new Proxy(S,{get:(o,k)=>(...a)=>{for(const h of hooks)h(k,a);if(ac&&sndOn&&o[k]&&(ac.state==='running'||durfte()))o[k](...a)}}),hook:f=>hooks.push(f),musik,melodie,platte,stopp,ruhe,leise,F,
  setM(v){musOn=v;if(!ac)return;mus.gain.setTargetAtTime(v?MV:0,ac.currentTime,.03);if(v){if(wunsch&&!loop)spiel()}else aus();melde()},setS(v){sndOn=v;if(platteG)platteG.gain.setTargetAtTime(v?1:0,ac.currentTime,.02);if(sfx)sfx.gain.setTargetAtTime(v?.8:0,ac.currentTime,.02);melde()},
  // Lautstärke der Musik im Vergleich zu den Klängen
  setLaut(v){MV=v;if(mus&&musOn)mus.gain.setTargetAtTime(v,ac.currentTime,.05)},
  setModus(v){hot=v==='heiss';chipM=v==='gaming';if(loop&&wunsch&&style!==name(wunsch[0]))spiel()},
  // Verzögerung bis zum Lautsprecher in Sekunden, für Spiele nach Gehör
  get verzug(){return ac?ac.outputLatency||ac.baseLatency||0:0},
  // Wie laut ist es gerade am Ausgang des Spiels? 0 bis 1
  get pegel(){return ac?pegel():0},
  get bericht(){return{an:!!ac,fehler:tonFehler,neustarts:versuche,rate:ac?.sampleRate||0,zustand:ac?.state||'noch nicht gestartet',puffer:Math.round((ac?.baseLatency||0)*1000),verzug:Math.round((ac?.outputLatency||0)*1000),aussetzer,stueck:loop?style+(loop.stueck?' (vorausberechnet)':' (live)'):'keins',bereit:[...fertig.values()].filter(x=>x.dauer).length}},
  get m(){return musOn},get s(){return sndOn},get alle(){return{S:Object.keys(S),M:Object.keys(M)}}}
})();
