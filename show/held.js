// Baron Jeton, das Maskottchen des normalen Looks: ein roter Team-Jeton mit Gesicht, dazu Hut und Monokel, sonst nichts.
// Oben die Zeichnung, dann seine Mienen und Bewegungen (REGUNG), unten die Startseite. Das CSS dazu steht in held.css
// Die Maskottchen der anderen Looks sind Bilder, gezeichnet in werkzeuge/zeichnen/maskottchen.js
// Achtung: werkzeuge/zeichnen/studio/index.js wertet diese Datei in Node aus. Beim Laden greift hier nichts auf document oder window zu
const BARON=(()=>{
const D='#2b0f1e',ROT='#e4264f',HAUT='#ec5876',GLAS='#ff9fb8',W='#fff7ea',G='#ffc93c',GD='#ef9a1f',HUT1='#50263f',HUT2='#361627';
const f=(d,c=D,x='')=>`<path d="${d}" fill="${c}"${x&&' '+x}/>`,s=(d,w,c=D,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x&&' '+x}/>`,o=(x,y,r,c=D)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,el=(x,y,a,b,c=D)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`,ring=(x,y,r,w,c,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"${a&&' '+a}/>`,g=(k,i,x='')=>`<g class="${k}"${x&&' '+x}>${i}</g>`;
// Der Jeton: kreisrund und mit derselben Unterkante wie chip() in show.js, dazu nur ein feiner Umriss, weil er auf jedem Grund stehen muss
const jeton=o(50,53.8,48.4)+o(50,51,48.4)+o(50,51,46.5,ROT)+ring(50,51,40.6,11.4,W,'stroke-dasharray="21.26 21.26" stroke-dashoffset="10.63"')+o(50,51,34.9,HAUT)+f('M90.9 28.8A46.5 46.5 0 0 1 14.8 81.4A48 48 0 0 0 90.9 28.8z',D,'opacity=".22"')+s('M9 48.5A41.5 41.5 0 0 1 15.4 29.5M10.2 59.5l-.4-1.7',4,'#fff');
// Münder. «froh» ist die Ruhepose, die anderen kommen nur in Bewegung vor. a, e, o und zu sind die Laute beim Reden
const zunge=(x,y,b)=>f(`M${x-b} ${y}Q${x-b*.4} ${y-b*.75} ${x} ${y-b*.35}Q${x+b*.5} ${y-b*.8} ${x+b} ${y-1}Q${x+b*.55} ${y+b*.55} ${x} ${y+b*.55}T${x-b} ${y}z`,'#ff6b81');
const MUND={
 froh:f('M30.5 64.5C29 61.8 31.3 59.8 34 60.7C44 63.8 57 63.5 67.5 59C70.3 57.8 72.5 60 71.5 62.8C68.5 73.5 61 82.5 50.5 82.7C40 82.9 33.8 74 30.5 64.5z')+f('M35 64.6C45 67.3 57 67 67.3 63.2C66.5 65.7 65.6 67.7 64.4 69.6C55.5 72.4 45.5 72.6 37.5 70.7C36.5 68.8 35.7 66.8 35 64.6z','#fff')+zunge(50.5,76.6,10),
 haha:f('M27.5 63C25.8 59.8 28.5 57.6 31.5 58.5C43 62 58 61.5 70 56.8C73.2 55.5 75.7 58 74.6 61.2C71 74.5 62.5 85.5 50.5 85.7C38.5 85.9 31 75 27.5 63z')+f('M32.5 62.8C44 66 58 65.6 70.3 61.2C69.3 64.3 68.2 66.7 66.7 69C56.5 72.2 45 72.5 35.6 70.3C34.3 67.8 33.3 65.4 32.5 62.8z','#fff')+zunge(50.5,78.3,12.5),
 a:f('M36.5 66C36 63.6 37.6 62.6 39.7 62.9Q50 64.5 60 61.8C62.4 61.2 64 62.5 63.7 65C62.5 75 58 81.5 50.3 81.5S38 75 36.5 66z')+f('M40.5 66.4Q50 67.8 60 65.3L59 69.2Q50 71.3 41.7 69.9z','#fff')+zunge(50.2,76.5,7),
 e:f('M32.5 65.5C32 63 33.8 61.9 36 62.4Q50 65.3 65 60.7C67.5 59.9 69.3 61.5 68.5 64C66.5 70.5 60 75.5 50.5 75.7S35 72 32.5 65.5z')+f('M36.8 66.2Q50 68.8 64.5 64.5L61.5 69Q50 72.3 40 70.5z','#fff'),
 o:el(50.5,70,7.5,8.5)+f('M45 74.3Q50.5 70 56 74.3Q53.5 77 50.5 77T45 74.3z','#ff6b81'),
 oh:el(50.5,72,9,11.3)+f('M43.8 77Q50.5 71.5 57.2 77Q54.5 81.8 50.5 81.8T43.8 77z','#ff6b81'),
 zu:s('M34.5 66.5Q51 76 67.5 62.5',5.4),
 weh:s('M39 77.5Q43.5 71 48.5 73.5T60 74',5.4)};
// Augen: links ein gewöhnliches, rechts das grosse hinter dem Monokel. Der Blick steckt in b-blick
const AL={offen:el(35.5,47,7.8,10,'#fff')+g('b-blick',o(36.8,48,5)+o(38.6,45.8,1.7,'#fff')),
 zu:s('M27.5 47.5Q35.5 53.5 43.5 47.5',5.2),lach:s('M27.5 50.5Q35.5 38.5 43.5 50.5',5.6),
 weh:el(35.5,50,7.8,9,'#fff')+o(35.5,49.6,5.6)+o(33.6,47,2,'#fff')+o(37.6,51.8,1.2,'#fff')+s('M26.5 41.5Q32 36.5 40 35.5',4.6)};
const AR={offen:o(65,45.5,13.5,'#fff')+g('b-blick',o(66.3,46.8,6.7)+o(68.9,43.8,2.3,'#fff')),
 zu:o(65,45.5,13.5,GLAS)+s('M56.5 45.5Q65 52.5 73.5 45.5',5.4),lach:o(65,45.5,13.5,GLAS)+s('M56.5 49.5Q65 36 73.5 49.5',5.8),
 weh:o(65,45.5,13.5,'#fff')+o(64.6,47.6,8)+o(61.6,44.4,2.8,'#fff')+o(67.6,50.6,1.7,'#fff')+f('M51.5 42A13.5 13.5 0 0 1 77.8 42.5Q70 34.5 51.5 42z',GLAS)+s('M61 36.5Q70 37.5 76.5 43',4.4)};
// Kette: sonst hängt sie durch bis zum Rand. Fällt das Monokel, baumelt es an ihr
const kette=s('M76 56C78 70 88 75 91.5 63',6)+s('M76 56C78 70 88 75 91.5 63',2.6,G),lang=s('M91.5 63V77',6)+s('M91.5 63V77',2.6,G);
const mono=ring(65,45.5,14.4,8.6,D)+ring(65,45.5,14.4,4.6,G)+s('M52.5 38.5A14.4 14.4 0 0 1 59.5 32.2',2.2,'#fff'),glas=s('M60 53.5L70.5 37.5',4.4,'#fff');
// Hut: oben breiter, leicht geknickt, die Krempe mit Schwung. Der Drehpunkt liegt mitten in der Öffnung
const K='M-23 3C-21 -9 -23.5 -23 -29.5 -35C-31 -38.5 -29 -40.5 -25.5 -41.5C-9 -46 11 -47 28 -43.5C32 -42.7 33.5 -40.5 32 -37C26 -24 23.5 -10 24 3z',KR='M-44 -5.5C-37 -1.5 -30 .5 -23 1.5Q0 7 24 1C31 -.5 38 -3 44 -7.5C50 -12 54 -5 50.5 0C43.5 10.5 23 16.5 0 16.5S-42.5 12 -50 3C-54 -2 -50.5 -9.5 -44 -5.5z';
const hut=f(K,D,`stroke="${D}" stroke-width="7" stroke-linejoin="round"`)+f(K,HUT1)+f('M11 6C11 -12 14 -28 20 -45L28 -43.5C32 -42.7 33.5 -40.5 32 -37C26 -24 23.5 -10 24 3z',HUT2)
 +f('M-22.6 2C-21.7 -5 -21.8 -9.5 -22.7 -15Q0 -9.5 24.6 -15.5C23.9 -9.5 23.7 -4 24 2Q0 9 -22.6 2z',G)+f('M12 4.5C12 -2 12.5 -8 13.3 -13.3L24.6 -15.5C23.9 -9.5 23.7 -4 24 2Q18 4 12 4.5z',GD)+s('M-22.7 -15Q0 -9.5 24.6 -15.5',3)
 +s('M-19.5 -33C-17.7 -29.5 -16.8 -26.5 -16.2 -23',4.6,'#fff','opacity=".8"')
 +f(KR,D,`stroke="${D}" stroke-width="7" stroke-linejoin="round"`)+f(KR,HUT1)+f('M50.5 0C43.5 10.5 23 16.5 0 16.5S-42.5 12 -50 3Q-24 10.5 0 10.5T50.5 0z',HUT2);
// Ohne Angabe nur die Ruhepose, für das Symbol. Mit alles=true stecken alle Mienen darin, unsichtbar bis sie dran sind
const satz=(k,S,r,alles)=>Object.entries(S).filter(([n])=>alles||n===r).map(([n,i])=>g(`${k}-${n}`,i,n===r?'':'opacity="0"')).join('');
return alles=>g('b-alles',g('b-koerper',jeton+g('b-gesicht',g('b-mund',satz('m',MUND,'froh',alles))+g('b-al',satz('al',AL,'offen',alles))+g('b-ar',satz('ar',AR,'offen',alles)))+g('b-kette',kette)+g('b-pendel',(alles?g('b-lang',lang,'opacity="0"'):'')+g('b-mono',mono+(alles?g('b-glas',glas,'opacity="0"'):''))))+`<g transform="translate(47 10.5) rotate(-10)">${g('b-hut',hut)}</g>`)})();

/* Mienen und Bewegungen. Jede Regung ist eine Liste von Spuren über die Dauer d:
   Teile bewegen sich mit [Zeit 0–1, x, y, Drehung, Breite, Höhe, Schwung bis zum nächsten Punkt],
   Mienen wechseln mit [von, bis, Name]. Schwung: a = bremst ab, e = beschleunigt, u = schwingt über, l = gleichmässig */
const {heldLebt,heldTut,heroStudio,versteck}=(()=>{
const SCHW={a:'cubic-bezier(.15,.7,.35,1)',e:'cubic-bezier(.55,0,.9,.45)',s:'cubic-bezier(.45,0,.55,1)',u:'cubic-bezier(.3,1.8,.5,1)',l:'linear'};
const REGUNG={
 // Hut lüften, dazu eine kleine Verbeugung
 gruss:{d:1600,alles:[[0,0,0,0,1,1,'a'],[.1,0,0,0,1.07,.9,'a'],[.22,0,-7,-3,.95,1.08,'e'],[.32,0,0,-7,1.03,.96],[.42,0,0,-7,1,1],[.6,0,0,-7,1,1,'e'],[.7,0,0,2,1.06,.92,'a'],[.82,0,0,0,.98,1.03],[1]],
  hut:[[0,0,0,0,1,1,'a'],[.1,0,3,0,1.06,.92,'a'],[.27,15,-33,28,.98,1.05],[.36,14,-29,22],[.45,14,-31,27],[.57,14,-30,23,1,1,'e'],[.7,0,2,-4,1.1,.84,'a'],[.79,0,-6,2,.98,1.05,'e'],[.87,0,1,0,1.03,.95],[1]],
  gesicht:[[0],[.22],[.34,-2,5],[.6,-2,5],[.72]],al:[[.2,.68,'lach']],ar:[[.2,.68,'lach']]},
 // Zwei Hüpfer, der Hut kommt jedes Mal zu spät
 froh:{d:1150,alles:[[0,0,0,0,1,1,'a'],[.12,0,0,0,1.12,.84,'a'],[.29,0,-28,-6,.93,1.1],[.33,0,-28,-5,.96,1.05,'e'],[.47,0,0,0,1.13,.83,'a'],[.63,0,-17,6,.96,1.06,'e'],[.78,0,0,0,1.08,.9,'a'],[.89,0,0,0,.98,1.03],[1]],
  hut:[[0,0,0,0,1,1,'a'],[.12,0,3,0,1.03,.94,'a'],[.29,0,-3,0,.98,1.06,'a'],[.4,3,-25,12,.98,1.05,'e'],[.53,0,3,-2,1.09,.84,'a'],[.63,0,-2,0,1,1,'a'],[.72,-2,-14,-9,1,1,'e'],[.84,0,2,0,1.06,.9,'a'],[1]],
  mund:[[.1,.86,'haha']],al:[[.1,.86,'lach']],ar:[[.1,.86,'lach']]},
 // Lachen: Kopf zurück, der ganze Jeton bebt
 lachen:{d:1500,alles:[[0,0,0,0,1,1,'a'],[.09,0,0,3,1.06,.9,'a'],[.18,0,-4,-8,.96,1.07],[.27,0,0,-5,1.03,.97],[.36,0,-4,-8,.985,1.02],[.45,0,0,-5,1.03,.97],[.54,0,-4,-7,.985,1.02],[.63,0,0,-4,1.03,.97],[.72,0,-3,-5,.99,1.015],[.82,0,0,-1,1.03,.97],[1]],
  hut:[[0],[.09,0,2],[.2,0,-9,-5],[.29,0,1],[.38,0,-7,4],[.47,0,1],[.56,0,-6,-4],[.65,0,1],[.74,0,-4,2],[.84,0,1],[1]],
  mund:[[.07,.86,'haha']],al:[[.07,.86,'lach']],ar:[[.07,.86,'lach']]},
 // Enttäuscht: Luft raus, der Hut rutscht ins Gesicht, am Schluss ein tapferer Ruck
 weh:{d:2300,alles:[[0,0,0,0,1,1,'a'],[.08,0,-3,0,.97,1.05,'e'],[.2,0,0,0,1.1,.85,'a'],[.29,0,0,2,1.02,.98],[.45,0,0,3,1.03,.97],[.62,0,0,3,1.02,.98],[.78,0,0,3,1.05,.93,'a'],[.88,0,-4,0,.96,1.06,'e'],[.95,0,0,0,1.03,.97],[1]],
  hut:[[0,0,0,0,1,1,'a'],[.1,0,-7,0,1,1.03,'e'],[.23,-1,4,-3,1.08,.88,'a'],[.34,-7,2,-9],[.78,-8,3,-11,1,1,'a'],[.88,0,-8,2,1,1,'e'],[.95,0,1,0,1.05,.92],[1]],
  gesicht:[[0],[.2,0,3],[.78,-1,4],[.88]],mund:[[.1,.84,'weh']],al:[[.12,.84,'weh']],ar:[[.12,.84,'weh']]},
 // Staunen: Der Hut fliegt hoch, das Monokel springt aus dem Auge, baumelt an der Kette und wird wieder hochgezogen
 staunen:{d:2700,alles:[[0,0,0,0,1,1,'a'],[.045,0,0,0,1.12,.82,'a'],[.1,0,-16,0,.86,1.2],[.125,0,-15,0,.9,1.13,'e'],[.165,0,0,0,1.1,.88,'a'],[.21,0,0,0,.97,1.05],[.26,0,0,0,1.02,1],[.32],[.68,0,0,0,1,1,'a'],[.73,0,0,2,1.07,.9,'a'],[.79,0,-5,-2,.96,1.07,'e'],[.84,0,0,0,1.03,.96],[.9],[1]],
  hut:[[0,0,0,0,1,1,'a'],[.045,0,3,0,1.05,.9,'a'],[.14,2,-46,-16,.94,1.14,'e'],[.225,0,3,5,1.14,.78,'a'],[.275,0,-9,-3,.98,1.04,'e'],[.32,0,1,0,1.04,.94],[.36],[.73,0,2],[.79,0,-6,0,1,1,'e'],[.85,0,1],[1]],
  mono:[[0],[.05,0,0,0,1,1,'a'],[.1,6,-9,20,1.16,1.16,'e'],[.2,26.5,45,0,1,1.06,'a'],[.23,26.5,41,0,1,.98],[.27,26.5,45],[.7,26.5,45,0,1,1,'a'],[.735,26.5,49,0,1.04,.94,'e'],[.8,-2,-6,0,1.2,1.2,'e'],[.835,0,1,0,.94,.92,'a'],[.87,0,0,0,1.03,1.03],[.91],[1]],
  pendel:[[0],[.2],[.26,0,0,-34],[.34,0,0,24],[.42,0,0,-16],[.5,0,0,10],[.58,0,0,-6],[.66,0,0,2],[.7],[1]],
  ar2:[[0],[.05,0,0,0,1,1,'a'],[.1,0,0,0,.8,.95],[.2,0,0,0,.68,.84],[.79,0,0,0,.68,.84,'a'],[.84,0,0,0,1,1],[1]],al2:[[0],[.05,0,0,0,1,1,'a'],[.1,0,-2,0,1.22,1.35],[.24,0,0,0,1.05,1.1],[.78,0,0,0,1.05,1.1],[.84],[1]],
  mund:[[.05,.7,'oh'],[.7,.9,'zu']],al:[[.835,.885,'zu']],ar:[[.835,.885,'zu']],lose:[[.075,.8]]},
 // Zwinkern: das kleine Auge zu, im Monokel blitzt es
 zwinkern:{d:950,alles:[[0,0,0,0,1,1,'a'],[.13,0,0,-3,1.03,.96,'a'],[.3,0,0,8,.99,1.02],[.68,0,0,7],[.84,0,0,-1,1.02,.98],[1]],hut:[[0],[.13,0,1],[.32,2,-5,7,1,1,'e'],[.45,1,0,3],[.7,1,0,3],[.86,0,-2],[1]],
  mund:[[.18,.8,'zu']],al:[[.2,.7,'zu']],glas:[[.3,.62]],glas2:[[0,-5,3],[.3,-5,3,0,1,1,'a'],[.62,6,-3],[1,6,-3]]},
 nicken:{d:620,alles:[[0,0,0,0,1,1,'a'],[.25,0,0,0,1.05,.92],[.5,0,-4,0,.97,1.05],[.75,0,0,0,1.03,.96],[1]],hut:[[0],[.3,0,3,-3],[.6,0,-7,3,1,1,'e'],[.82,0,1],[1]],gesicht:[[0],[.28,0,4],[.55,0,-2],[1]]},
 // Erwischt: Der Hut fliegt, die Augen werden gross, dann zittert er
 schreck:{d:1150,alles:[[0,0,0,0,.93,1.14,'e'],[.1,0,0,0,1.1,.86,'a'],[.24,0,-12,0,.9,1.14],[.4,0,0,0,1.05,.95],[.5,-2.5],[.56,2.5],[.62,-2.5],[.68,2.5],[.74,-2],[.8,1.5],[.87],[1]],hut:[[0,0,0,0,1,1,'a'],[.1,0,2,0,1.05,.9,'a'],[.28,3,-38,18,.96,1.1,'e'],[.46,0,3,-4,1.1,.82,'a'],[.56,0,-6,0,1,1,'e'],[.66],[1]],
  al2:[[0],[.12,0,0,0,1,1,'a'],[.24,0,-2,0,1.2,1.32],[.8,0,-1,0,1.12,1.2],[1]],ar2:[[0],[.12,0,0,0,1,1,'a'],[.24,0,0,0,1.1,1.1],[.8,0,0,0,1.06,1.06],[1]],mund:[[.1,.86,'oh']]},
 // Kurz aufhüpfen, wenn er etwas Neues sagt
 hopp:{d:460,alles:[[0,0,0,0,1,1,'a'],[.22,0,0,0,1.07,.9,'a'],[.52,0,-9,-2,.96,1.06,'e'],[.78,0,0,0,1.05,.94],[1]],hut:[[0],[.25,0,2,0,1,1,'a'],[.62,0,-10,3,1,1,'e'],[.88,0,1,0,1.03,.95],[1]]},
 blinzeln:{d:150,al:[[0,1,'zu']],ar:[[0,1,'zu']]},
 // Hereinhüpfen auf der Startseite: zwei Sprünge von links, der Hut landet zuletzt. Danach folgt der Gruss
 rein:{d:860,alles:[[0,-190,0,0,1,1,'l'],[.02,-186,-4,14,.95,1.07,'l'],[.14,-140,-30,12,.95,1.07,'l'],[.24,-108,-20,9,.95,1.07,'l'],[.34,-78,0,4,1.14,.82,'a'],[.4,-74,0,2,1.12,.84,'a'],[.5,-52,-38,12,.92,1.11,'l'],[.58,-32,-42,8,.96,1.05,'l'],[.66,-13,-28,4,.94,1.08,'l'],[.74,0,0,0,1.2,.76,'a'],[.82,0,-3,0,.93,1.09],[.91,0,0,0,1.04,.96],[1]],
  hut:[[0],[.24,-3,-12,-10],[.38,0,3,0,1.05,.9,'a'],[.5,0,-2],[.66,-6,-30,-20,.98,1.05,'e'],[.8,0,4,2,1.12,.8,'a'],[.89,0,-7,0,.98,1.04,'e'],[1]],mund:[[0,.8,'haha']]}};
const TEIL={alles:'.b-alles',hut:'.b-hut',gesicht:'.b-gesicht',mono:'.b-mono',pendel:'.b-pendel',ar2:'.b-ar',al2:'.b-al',glas2:'.b-glas'},RUHE={mund:'froh',al:'offen',ar:'offen'},KURZ={mund:'m',al:'al',ar:'ar'};
let AB=0;const an=(e,k,d)=>e.animate(k,{duration:d,delay:AB,fill:AB?'backwards':'none'});// AB: Regung erst später beginnen, bis dahin gilt ihr erstes Bild
const bild=([t,x=0,y=0,r=0,b=1,h=1,s='s'])=>({offset:t,transform:`translate(${x}px,${y}px) rotate(${r}deg) scale(${b},${h})`,easing:SCHW[s]});
// Sichtbar von–bis: harter Wechsel ohne Überblenden. zeiten = [[von,bis],…], sonst = Zustand davor und danach
const schalter=(e,zeiten,d,sonst)=>{const k=[{offset:0,opacity:sonst,easing:'step-end'}];for(const[v,b]of zeiten)k.push({offset:v,opacity:1-sonst,easing:'step-end'},{offset:b,opacity:sonst,easing:'step-end'});k.push({offset:1,opacity:sonst});return an(e,k,d)};
const miene=(b,k,l,d)=>{const m=b.querySelector(`.${KURZ[k]}-${RUHE[k]}`);if(m)schalter(m,l,d,1);for(const n of new Set(l.map(x=>x[2]))){const e=b.querySelector(`.${KURZ[k]}-${n}`);if(e)schalter(e,l.filter(x=>x[2]===n),d,0)}};
const ruhig=()=>RUHIG.matches;
// Ein Baron spielt eine Regung. Eine neue löst die alte sofort ab
function spiel(b,n,ab=0){const R=REGUNG[n];if(!R||!b||ruhig()||!b.animate)return;for(const a of b._an||[])a.cancel();b._zu=b._bis=performance.now()+R.d+ab;b._nr=(b._nr||0)+1;AB=ab;const vor=new Set(b.getAnimations({subtree:true}));
 for(const[k,l]of Object.entries(R)){if(k==='d')continue;if(RUHE[k]){if(k!=='mund'||performance.now()>=(b._redet||0))miene(b,k,l,R.d);continue}
  if(k==='lose'){schalter(b.querySelector('.b-kette'),l,R.d,1);schalter(b.querySelector('.b-lang'),l,R.d,0);continue}if(k==='glas'){schalter(b.querySelector('.b-glas'),l,R.d,0);continue}
  const e=b.querySelector(TEIL[k]);if(e)an(e,l.map(bild),R.d)}
 AB=0;b._an=b.getAnimations({subtree:true}).filter(a=>!vor.has(a))}
// Reden: Der Mund formt die Laute des Textes, solange er liest. Mit Vorlesestimme so lange, wie sie spricht
const LAUT={a:'a',ä:'a',e:'e',i:'e',y:'e',o:'o',u:'o',ö:'o',ü:'o',m:'zu',b:'zu',p:'zu',' ':'zu','.':'zu',',':'zu',':':'zu','!':'zu','?':'zu'};
function rede(b,text){if(!b||ruhig()||!b.animate)return;b._re?.forEach(a=>a.cancel());const T=text.replace(/<[^>]+>/g,'').toLowerCase(),l=[];for(let i=0;i<T.length&&l.length<34;i++){const m=LAUT[T[i]];if(!m||m===l[l.length-1]&&m==='zu')continue;l.push(m);if(/[.!?:]/.test(T[i]))l.push('zu')}
 if(!l.length)return;for(const a of b._an||[])if(a.effect?.target?.closest('.b-mund'))a.cancel();const d=l.length*88,n=l.length,vor=new Set(b.getAnimations({subtree:true}));miene(b,'mund',l.map((m,i)=>[i/n,(i+1)/n,m]),d);
 // Der Kopf wippt auf jeder zweiten betonten Silbe mit
 const w=[[0]];l.forEach((m,i)=>{if((m==='a'||m==='o')&&i-w[w.length-1][0]*n>2.5&&i<n-2)w.push([(i+.4)/n,0,w.length%2?-2.4:1,w.length%4<2?-1.4:1.4])});w.push([1]);an(b.querySelector('.b-gesicht'),w.map(bild),d);
 const neu=b.getAnimations({subtree:true}).filter(a=>!vor.has(a));b._re=neu;neu[0].onfinish=()=>{if(b.isConnected&&Stimme.an&&speechSynthesis.speaking)rede(b,text)};
 b._redet=performance.now()+d;b._zu=Math.max(b._zu||0,b._redet)}
// Leben zwischendurch: blinzeln, umherschauen, selten ein Zwinkern. Endet von selbst, sobald der Baron nicht mehr dasteht
function blick(b,x,y){for(const e of b.querySelectorAll('.b-blick'))e.style.transform=x||y?`translate(${x}px,${y}px)`:''}
function lebe(b){const weiter=()=>setTimeout(tick,900+Math.random()*1900),tick=()=>{if(!b.isConnected)return;weiter();if(document.hidden||performance.now()<(b._zu||0)||document.documentElement.classList.contains('frage'))return;const w=Math.random();
  if(w<.5){spiel(b,'blinzeln');if(w<.12)setTimeout(()=>b.isConnected&&performance.now()>=b._zu&&spiel(b,'blinzeln'),260)}else if(spar())return;else if(w<.92){const[x,y]=[[0,0],[-3.2,.6],[2.2,.4],[1.5,-2.6],[-2.4,-2],[0,2]][Math.random()*6|0];blick(b,x,y);if(Math.random()<.6)spiel(b,'blinzeln')}else{blick(b,0,0);spiel(b,'zwinkern')}};weiter()}
// Neue Barone in der Seite wecken. Der Aufrufer setzt den Text gleich danach ein, darum erst vor dem nächsten Bild
let wach=0;const wecken=()=>{cancelAnimationFrame(wach);wach=requestAnimationFrame(()=>{for(const b of document.querySelectorAll('.baron:not([data-da])')){b.dataset.da=1;lebe(b);if(b.dataset.tut)spiel(b,b.dataset.tut)}for(const t of document.querySelectorAll('.tvs:not([data-da])'))studioAn(t)})};
const heldLebt=(tut='')=>{wecken();return`<svg viewBox="-13 -41 126 146" class="baron" aria-hidden="true" data-held${tut?` data-tut="${tut}"`:''}>${BARON(true)}</svg>`};
// Den Baron auf der Bühne etwas spielen lassen: heldTut('froh'), heldTut('rede',text). In den anderen Looks geschieht nichts.
// Ist er noch mitten in einer Regung, kommt die nächste gleich danach, sonst fiele er aus der Luft
const heldTut=(was,text,wo=document)=>{for(const b of wo.querySelectorAll('.baron')){b.dataset.da||(b.dataset.da=1,lebe(b));if(was==='rede'){rede(b,text);continue}const rest=(b._bis||0)-performance.now();if(rest<80||!REGUNG[was])spiel(b,was);else{const n=b._nr=(b._nr||0)+1;setTimeout(()=>b.isConnected&&b._nr===n&&spiel(b,was),rest)}}};
/* Startseite: der alte Fernseher aus Version 1.3, darin Baron Jeton, davor die Jetons. Jede Figur hat ihre eigene Ebene, bewegt wird nur transform */
const T='#2b0f1e',tl=(d,w,c=T,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,tr=(x,y,w,h,r,c,k='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${k}/>`,tk=(x,y,r,c,k='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${k}/>`;
const BOGEN=['#f4772e','#ffc93c','#ff9fb8','#e4264f','#fff7ea'].map((c,i)=>tk(282,430,330-60*i,c,'class="tv-bo"')).join('');
const FERN=`<svg class="tv-g" viewBox="0 0 640 560" aria-hidden="true"><g class="tv-a1">${tl('M250 96L170 8',10)}${tk(168,8,13,'#e4264f')}</g><g class="tv-a2">${tl('M330 96l96-92',10)}${tk(428,4,13,'#e4264f')}</g>${tl('M150 500l-30 50M490 500l30 50',16)}
${tr(48,82,544,424,70,T)}${tr(48,82,544,404,66,'#6f1239')}<path d="M48 148a66 66 0 0 1 66-66h412a66 66 0 0 1 66 66v256a66 66 0 0 1-66 66H114a66 66 0 0 1-66-66z" fill="#8d1b4c"/>${tl('M66 172v-22a50 50 0 0 1 22-40',9,'#c04480')}${tr(84,116,396,330,80,T)}
<clipPath id="sc"><rect x="98" y="130" width="368" height="302" rx="68"/></clipPath><g clip-path="url(#sc)">${tr(98,130,368,302,0,'#0b5c63')}${BOGEN}<path class="tv-gl" d="M98 130h110L330 432H230z" fill="#fff" opacity=".16"/><ellipse class="tv-bd" cx="282" cy="430" rx="190" ry="26" fill="${T}"/>
<g class="tv-st" opacity="0">${tr(90,150,390,34,0,T)}${tr(90,226,390,14,0,'#fff7ea')}${tr(90,296,390,46,0,T)}${tr(90,372,390,12,0,'#ffc93c')}</g><rect class="tv-aus" x="98" y="130" width="368" height="302" fill="#17070f" opacity="0"/><rect class="tv-str" x="98" y="130" width="368" height="302" fill="#fff7ea" opacity="0"/></g>
<g class="tv-kn">${tk(536,177,30,T)}${tk(536,172,30,'#ffc93c')}<g class="tv-k1">${tl('M536 172l14-20',8)}</g></g><g class="tv-kn">${tk(536,257,30,T)}${tk(536,252,30,'#fff7ea')}<g class="tv-k2">${tl('M536 252l-20-10',8)}</g></g><g class="tv-l">${tl('M512 312h48M512 332h48M512 352h48M512 372h48M512 392h48',8)}</g></svg>`;
const ort=(x,y,w)=>`left:${(x/6.4).toFixed(2)}%;top:${(y/5.6).toFixed(2)}%;width:${(w/6.4).toFixed(2)}%`;
// Team, Miene, x, y, Grösse. Der letzte sitzt oben auf dem Fernseher
const REIHE=[[0,'yes',-6,390,138],[4,'yes',118,436,112],[2,'ok',400,430,116],[1,'yes',506,384,140],[5,'ok',470,20,96]];
const heroStudio=()=>{wecken();return`<div class="tvs" role="img" aria-label="Baron Jeton im Fernseher, davor feiern Jeton-Figuren">${FERN}<div class="tv-k"><svg viewBox="-13 -41 126 146" class="baron" aria-hidden="true">${BARON(true)}</svg></div>${REIHE.map(([i,m,x,y,w],n)=>`<i class="tv-j" data-n="${n}" style="${ort(x,y,w)};--w:${(n*37%5)*-.6}s">${chip(i,m)}</i>`).join('')}</div>`};
let gesehen=false;heroStudio.nochmal=()=>gesehen=false;// Beim ersten Mal der ganze Auftritt, danach die kurze Fassung
const los=(e,k,d,ab=0)=>e.animate(k,{duration:d,delay:ab,fill:'backwards'}),tf=(o,t,s='s',x)=>({offset:o,transform:t,easing:SCHW[s],...x});
const LAND=[tf(.62,'translateY(0) scale(1.16,.8)','a'),tf(.78,'translateY(-7%) scale(.95,1.07)'),tf(.9,'translateY(0) scale(1.04,.96)'),tf(1,'none')];
// Ein Jeton springt: von unten herein, von oben herab oder an Ort
const SPRUNG={unten:[tf(0,'translateY(95%) scale(.7,1.1)','a',{opacity:0}),tf(.1,'translateY(60%) scale(.8,1.15)','a',{opacity:1}),tf(.4,'translateY(-42%) scale(.96,1.05)','e'),...LAND],
 oben:[tf(0,'translateY(-330%) scale(.85,1.2)','e',{opacity:0}),tf(.05,'translateY(-320%) scale(.85,1.2)','e',{opacity:1}),...LAND],
 ort:[tf(0,'none','a'),tf(.16,'scale(1.13,.84)','a'),tf(.4,'translateY(-34%) rotate(-7deg) scale(.95,1.07)','e'),...LAND],
 dreh:[tf(0,'none','a'),tf(.14,'scale(1.13,.84)','a'),tf(.38,'translateY(-46%) rotate(190deg)','e'),tf(.62,'translateY(0) rotate(360deg) scale(1.16,.8)','a'),tf(.8,'translateY(-6%) rotate(360deg) scale(.96,1.05)'),tf(1,'rotate(360deg)')]};
function studioAn(t){t.dataset.da=1;const $1=q=>t.querySelector(q),b=$1('.baron'),J=[...t.querySelectorAll('.tv-j')],lang=!gesehen;gesehen=true;b.dataset.da=1;studioKlick(t);if(ruhig()||!t.animate)return;const k=$1('.tv-k');
 const strich=(ab)=>{los($1('.tv-aus'),[{opacity:1},{opacity:1}],ab+260);los($1('.tv-str'),[tf(0,'scale(0,.012)','a',{opacity:1}),tf(.3,'scale(1,.012)','l',{opacity:1}),tf(.42,'scale(1,.012)','e',{opacity:1}),tf(.7,'scale(1,1)','l',{opacity:1}),tf(1,'scale(1,1)','l',{opacity:0})],400,ab)};
 if(lang){
  los($1('.tv-g'),[tf(0,'scale(.55,.04)','a'),tf(.36,'translateY(-3%) scale(.93,1.1)','e'),tf(.58,'scale(1.06,.92)','a'),tf(.78,'translateY(-1%) scale(.985,1.02)'),tf(1,'none')],520);
  los($1('.tv-a1'),[tf(0,'rotate(-52deg)','e'),tf(.35,'rotate(16deg)'),tf(.6,'rotate(-8deg)'),tf(.8,'rotate(3deg)'),tf(1,'none')],620,170);los($1('.tv-a2'),[tf(0,'rotate(52deg)','e'),tf(.35,'rotate(-16deg)'),tf(.6,'rotate(8deg)'),tf(.8,'rotate(-3deg)'),tf(1,'none')],620,210);
  strich(430);t.querySelectorAll('.tv-bo').forEach((e,i)=>los(e,[tf(0,'scale(0)','a'),tf(.6,'scale(1.07)'),tf(.8,'scale(.985)'),tf(1,'none')],440,680+i*80));los($1('.tv-bd'),[tf(0,'translateY(60px)','u'),tf(1,'none')],300,900);los($1('.tv-gl'),[{opacity:0},{opacity:.16}],300,1100);
  k.classList.add('zu');spiel(b,'rein',1080);nachher(t,1980,()=>{k.classList.remove('zu');spiel(b,'gruss');laut(t)});
  J.forEach((e,i)=>i<4&&los(e,SPRUNG.unten,560,1500+i*110));los(J[4],SPRUNG.oben,620,2050);nachher(t,2050+385,()=>ruck(t));
 }else{strich(0);los(k,[tf(0,'scale(1,0)'),tf(.6,'scale(1,0)','e'),tf(1,'none')],285);J.forEach((e,i)=>los(e,SPRUNG.ort,480,120+i*70));spiel(b,'froh',200)}
 studioLebt(t,lang?4200:2200)}
// Später, aber nur, solange die Startseite noch dasteht
const nachher=(t,ms,f)=>setTimeout(()=>t.isConnected&&f(),ms);
// Antennen zittern, der Kasten gibt nach
const ruck=t=>{los(t.querySelector('.tv-g'),[tf(0,'scale(1.012,.985)','a'),tf(.5,'scale(.997,1.005)'),tf(1,'none')],260);for(const[q,g]of[['.tv-a1',5],['.tv-a2',-6]])los(t.querySelector(q),[tf(0,'none','a'),tf(.2,`rotate(${g}deg)`),tf(.45,`rotate(${-g*.7}deg)`),tf(.7,`rotate(${g*.35}deg)`),tf(1,'none')],520)};
// Der Lautsprecher spricht mit
const laut=t=>los(t.querySelector('.tv-l'),[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1].map((o,i)=>tf(o,`scale(${i%10?i%2?.62:1.1:1},1)`)),900);
// Bildstörung: Jemand dreht am Knopf, das Bild springt
function stoer(t){for(const[q,g]of[['.tv-k1',-70],['.tv-k2',55]])if(g<0||Math.random()<.5)los(t.querySelector(q),[tf(0,'none','a'),tf(.12,`rotate(${g}deg)`,'u'),tf(.55,`rotate(${g}deg)`,'a'),tf(.7,`rotate(${-g*.18}deg)`),tf(1,'none')],1100);
 los(t.querySelector('.tv-st'),[tf(0,'translateY(-30px)','l',{opacity:0}),tf(.05,'translateY(-20px)','l',{opacity:1}),tf(.35,'translateY(26px)','l',{opacity:1}),tf(.36,'translateY(-34px)','l',{opacity:1}),tf(.8,'translateY(30px)','l',{opacity:1}),tf(1,'translateY(40px)','l',{opacity:0})],420,130);
 const x=[0,-7,5,-4,6,-2,0],n=x.length-1;t.querySelector('.tv-k').animate(x.map((v,i)=>({offset:i/n,transform:`translateX(${v}%) skewX(${v*1.4}deg)`,easing:'step-end'})),{duration:420,delay:130});const b=t.querySelector('.baron');nachher(t,560,()=>spiel(b,Math.random()<.5?'nicken':'hopp'))}
// Ein Jeton schaut zum Baron hoch, und der schaut zurück
const JB=[[-3.4,2.4],[-2.6,3],[2.4,3],[3.2,2.4],[3.2,-2.2]];
function guck(t,n){const e=t.querySelectorAll('.tv-j')[n],b=t.querySelector('.baron'),[x,y]=JB[n];los(e,[tf(0,'none','a'),tf(.18,'scale(1.06,.93)','a'),tf(.36,`translateY(-9%) rotate(${x>0?-11:11}deg)`),tf(.8,`translateY(-7%) rotate(${x>0?-9:9}deg)`,'e'),tf(1,'none')],1500);for(const p of e.querySelectorAll('circle[r="3.6"]'))los(p,[tf(0,'none'),tf(.2,`translate(${-x*.7}px,-2.6px)`),tf(.82,`translate(${-x*.7}px,-2.6px)`),tf(1,'none')],1500);nachher(t,420,()=>{blick(b,x,y);spiel(b,'blinzeln')});nachher(t,1500,()=>blick(b,0,0))}
function studioLebt(t,ab){let alt=-1;const tick=()=>{if(!t.isConnected)return;setTimeout(tick,2600+Math.random()*2600);const b=t.querySelector('.baron');if(document.hidden||spar()||!$('#over').hidden||performance.now()<(b._zu||0))return;
  let g=Math.random()*6|0;if(g===alt)g=(g+1)%6;alt=g;if(g===0)stoer(t);else if(g===1)spiel(b,'zwinkern');else if(g===2||g===3)guck(t,Math.random()*5|0);else if(g===4){const e=[...t.querySelectorAll('.tv-j')],i=Math.random()*4|0;los(e[i],Math.random()<.4?SPRUNG.dreh:SPRUNG.ort,620)}else spiel(b,'gruss')};setTimeout(tick,ab);
 const zu=()=>{if(!t.isConnected)return;setTimeout(zu,1100+Math.random()*2200);const b=t.querySelector('.baron');if(!document.hidden&&performance.now()>=(b._zu||0))spiel(b,'blinzeln')};setTimeout(zu,ab)}
// Anklicken: Alle reagieren. Der Baron hat drei Antworten auf Lager und staunt, wenn man nicht aufhört
function studioKlick(t){let n=0;t.onclick=e=>{const j=e.target.closest('.tv-j'),b=t.querySelector('.baron');if(!j&&!e.target.closest('.b-alles,.tv-kn'))return;Ton.init();
  if(j){const i=+j.dataset.n,[f,m]=REIHE[i];S.huepf?S.huepf(i):S.plopp();if(ruhig())return;los(j,n++%3===2?SPRUNG.dreh:SPRUNG.ort,560);j.innerHTML=chip(f,'yes');nachher(t,1100,()=>{if(j.dataset.n)j.innerHTML=chip(f,m)});blick(b,...JB[i]);nachher(t,900,()=>blick(b,0,0));if(i===4)nachher(t,350,()=>ruck(t));return}
  if(e.target.closest('.tv-kn')){S.klick();if(!ruhig())stoer(t);return}S.plopp();spiel(b,['lachen','gruss','froh','staunen'][n++%4])}}

/* «Schnapp mich!»: das Wohnzimmer. Der Baron steckt hinter dem Sofa, zwischen der Wand und den Polstern */
const kontur=`stroke="${T}" stroke-width="7" stroke-linejoin="round"`,vf=(d,c,x=kontur)=>`<path d="${d}" fill="${c}" ${x}/>`;
const WAND=`<svg viewBox="0 0 900 360" aria-hidden="true"><path d="M0 0h900v360H0z" fill="#ff9fb8"/>${[[150,150],[470,60],[790,190]].map(([x,y])=>tk(x,y,150,'#ffb0c5')+tk(x,y,104,'#ff9fb8')+tk(x,y,60,'#ffb0c5')).join('')}<path d="M0 288h900v72H0z" fill="#8d1b4c"/><path d="M0 280h900v14H0z" fill="${T}"/>
${tl('M842 330L828 96',9)}${tl('M812 332h58',12)}${vf('M768 104C776 52 800 34 828 32C858 31 884 50 892 98C850 90 808 92 768 104z','#ffc93c')}${vf('M828 32C858 31 884 50 892 98C874 94 860 93 846 93C850 66 844 46 828 32z','#ef9a1f','')}
${vf('M74 236C38 214 22 176 30 128C62 142 82 180 82 232z','#128089')}${vf('M84 234C70 178 82 120 118 84C140 130 130 192 98 236z','#128089')}${vf('M96 236C108 196 136 172 174 164C172 204 144 234 104 246z','#0f7079')}${tl('M80 214C72 184 58 162 44 150M94 214C94 178 102 140 114 112M112 226C124 206 142 190 160 180',4)}${vf('M52 236h78l-10 82H62z','#ffc93c')}${vf('M108 236h22l-10 82H98z','#ef9a1f','')}</svg>`;
const kissen=(x,w)=>vf(`M${x+4} 306C${x-4} 276 ${x-3} 246 ${x+8} 228C${x+w*.3} 218 ${x+w*.7} 219 ${x+w-8} 227C${x+w+3} 246 ${x+w+4} 278 ${x+w-4} 306z`,'#ff8a2f')+vf(`M${x+w-26} 225L${x+w-8} 227C${x+w+3} 246 ${x+w+4} 278 ${x+w-4} 306H${x+w-24}C${x+w-15} 280 ${x+w-15} 250 ${x+w-26} 225z`,'#db5e14','')+tk(x+w*.47,258,6,T);
const SOFA=`<svg viewBox="0 0 900 360" aria-hidden="true">${tl('M196 330l-9 22M712 330l9 22',15)}${kissen(150,204)}${kissen(352,204)}${kissen(554,204)}${vf('M150 286C300 278 600 278 758 286C766 300 766 322 758 334H150C142 322 142 300 150 286z','#ff9440')}${vf('M147 322C340 330 570 330 761 322C761 328 760 331 758 334H150C148 331 147 328 147 322z','#db5e14','')}
${vf('M122 268C122 244 172 242 176 268L178 336H124z','#ff9440')}${vf('M160 252C170 256 175 262 176 268L178 336H164z','#db5e14','')}${vf('M732 268C736 242 786 244 786 268L784 336H730z','#ff9440')}${vf('M770 252C780 256 786 262 786 268L784 336H770z','#db5e14','')}${tl('M138 262C142 258 146 256 150 256M748 262C752 258 756 256 760 256M176 246q5-5 12-7',5,'#fff')}</svg>`;
const wo=(t,x,y,b=1,h=1,s='s')=>({offset:Math.min(1,t/5000),transform:`translate(${x}%,${y}%) scale(${b},${h})`,easing:SCHW[s]});
const versteck={
 bild:()=>lookJetzt()==='studio'?`<div class="wiese zimmer">${WAND}<div class="vs-k"><div id="schnappi"></div></div>${SOFA}</div>`:'<div class="arena aussen wiese"><i class="himmel"></i><i class="fern"></i><i class="mittel"></i><i class="boden"></i><div id="schnappi"></div></div>',
 // Fünf Sekunden Auftritt: hoch, erschrecken, wegducken, der Hut schleicht weiter, spähen, nochmals hoch, weg
 auf(e){const b=e.querySelector('.baron');if(!b)return;const l=13+(parseFloat(e.style.left)-8)*.81;e.style.left=l+'%';/* immer hinter dem Sofa */if(ruhig())return;const q=l<40?104:-104,z=(ms,f)=>nachher(e,ms/speed,()=>e._gef||f());
  e._auf=e.animate([wo(0,0,58,.9,1.15,'a'),wo(130,0,-15,.92,1.14),wo(250,0,3,1.06,.93),wo(340,0,0),wo(1650,0,0,1,1,'a'),wo(1770,0,-7,.96,1.06,'e'),wo(1920,0,66,1.05,.95),wo(2050,0,60),wo(2240,0,61),wo(2440,q*.25,54),wo(2640,q*.5,61),wo(2840,q*.75,54),wo(3040,q,61),wo(3250,q,61,1,1,'a'),wo(3420,q,17),wo(4060,q,17,1,1,'a'),wo(4150,q,24,1.05,.94,'a'),wo(4270,q,-10,.94,1.1),wo(4390,q,0),wo(4700,q,0,1,1,'a'),wo(4800,q,-7,.96,1.06,'e'),wo(4960,q,94),wo(5000,q,94)],{duration:5000/speed,fill:'forwards'});
  blick(b,0,0);spiel(b,'schreck');z(1200,()=>blick(b,-3.6,.4));z(1430,()=>blick(b,3.4,.4));z(3440,()=>blick(b,-3.6,0));z(3760,()=>{blick(b,3.4,0);spiel(b,'blinzeln')});z(4240,()=>{blick(b,0,0);spiel(b,'zwinkern')})},
 // s = wer ihn erwischt hat, null = niemand. da = er war schon zu sehen
 ende(s,da){const e=$('#schnappi');if(!e||lookJetzt()!=='studio')return;e._gef=1;if(ruhig())return;
  if(s===null){if(da)return;e.innerHTML=heldLebt();e.style.left='40%';e.className='da';const b=e.querySelector('.baron');e.animate([wo(0,0,94,.9,1.1,'a'),wo(2600,0,-12,.94,1.1),wo(4000,0,3,1.05,.94),wo(5000,0,0)],{duration:420});nachher(e,260,()=>spiel(b,'lachen'));return}
  const b=e.querySelector('.baron');if(!b)return;const m=getComputedStyle(e).transform,l=e.getBoundingClientRect(),k=e.parentNode.getBoundingClientRect(),mitte=(l.left+l.width/2-k.left)/k.width;e._auf?.cancel();const x=m==='none'?0:new DOMMatrix(m).m41/(e.offsetWidth||1)*100;
  e.animate([{transform:m,easing:SCHW.a},{offset:.45,transform:`translate(${x}%,-20%) scale(.92,1.12)`,easing:SCHW.e},{offset:.7,transform:`translate(${x}%,-2%) scale(1.07,.92)`},{transform:`translate(${x}%,-6%)`}],{duration:380,fill:'forwards'});blick(b,mitte>.5?-3.6:3.4,.6);spiel(b,'staunen');
  // Wer ihn hat, springt daneben hinter dem Sofa hervor
  e.parentNode.insertAdjacentHTML('beforeend',`<div class="vs-w" style="left:${((mitte>.5?mitte-.235:mitte+.095)*100).toFixed(1)}%">${av(s,'yes')}</div>`);const w=e.parentNode.lastChild;los(w,[wo(0,0,150,.9,1.15,'a'),wo(2100,0,-34,.93,1.1,'e'),wo(3500,0,4,1.12,.86,'a'),wo(4300,0,-6,.97,1.04),wo(5000,0,0)],620,140);
  nachher(e,2750,()=>{blick(b,0,0);spiel(b,'gruss')})}};
return{heldLebt,heldTut,heroStudio,versteck}})();
