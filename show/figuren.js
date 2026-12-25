// Figuren-Baukasten, gemeinsam für Fernseher und Handy. Eine Figur ist eine Liste aus fünf Zahlen: Körper, Augen, Mund, Kopf, Extra
const FIGT=(()=>{const D='#2b0f1e',W='#fff7ea',G='#ffc93c',R='#e4264f',
 s=(d,w=4,c=D,f='none')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
 f=(d,c=D)=>`<path d="${d}" fill="${c}"/>`,o=(x,y,r,c=D)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
 // Körper in Teamfarbe mit dunklem Schatten und hellem Rand
 k=(d,x='')=>c=>`<path d="${d}" transform="translate(0 4)" fill="${D}" stroke="${D}" stroke-width="7" stroke-linejoin="round"/><path d="${d}" fill="${c}" stroke="${W}" stroke-width="6" stroke-linejoin="round"/>${x}`,
 auge=(x,y=48,r=7,p=3.6,dx=1,dy=1)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r+2}" fill="#fff"/>${o(x+dx,y+dy,p)}`,
 stern=(x,y,r,c)=>{let d='';for(let i=0;i<10;i++){const a=(i*36-90)*Math.PI/180,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return f(d+'z',c)},
 herz=(x,y,g,c)=>`<path transform="translate(${x} ${y}) scale(${g})" d="M0 9S-10 2-10-4q0-5 5-5 4 0 5 4 1-4 5-4 5 0 5 5 0 6-10 13z" fill="${c}"/>`;
 return{
 koerper:[
  ['Jeton',c=>`${o(50,54,44)}${o(50,50,44,c)}<circle cx="50" cy="50" r="38.5" fill="none" stroke="${W}" stroke-width="9" stroke-dasharray="20.16 20.16"/>${o(50,50,33,c)}<circle cx="50" cy="50" r="33" fill="#fff" opacity=".22"/><g class="gz" opacity="0"><path d="M94 50A44 44 0 0 1 12.500 73A50 50 0 0 0 86 25A44 44 0 0 1 94 50z" fill="#3a0416" opacity=".26"/><circle cx="50" cy="50" r="33" fill="none" stroke="#3a0416" stroke-width="1.600" opacity=".3"/><path d="M12.500 41A39 39 0 0 1 38 13.500" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round" opacity=".85"/><path d="M45 12Q47 11.500 49 11.500" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round" opacity=".85"/></g>`],
  ['Klecks',k('M50 8C74 6 94 26 92 52c-2 14 4 22-4 32-10 12-26 4-38 6s-30 6-38-8c-6-12 2-20 0-32C10 26 26 9 50 8z')],
  ['Geist',k('M12 48a38 40 0 0 1 76 0v44l-13-9-12 9-13-9-13 9-12-9-13 9z')],
  ['Würfel',k('M24 12h52q12 0 12 12v52q0 12-12 12H24q-12 0-12-12V24q0-12 12-12z',o(24,24,4,W)+o(76,24,4,W)+o(24,76,4,W)+o(76,76,4,W))],
  ['Stern',k('M50 4l14 26 30 4-22 21 6 31-28-14-28 14 6-31L6 34l30-4z')],
  ['Katze',k('M16 8l20 14q14-4 28 0L84 8l4 34q4 12 0 24-10 26-38 26T12 66q-4-12 0-24z',s('M4 56l16 3M4 70l16-5M96 56l-16 3M96 70l-16-5',2.5))],
  ['Herz',k('M50 92S8 66 8 38Q8 14 30 12q14 0 20 14 6-14 20-14 22 2 22 26 0 28-42 54z')],
  ['Kaktus',k('M30 92V60H20Q6 60 6 46V36q0-6 6-6t6 6v8q0 4 4 4h8V32q0-24 20-24t20 24v24h8q4 0 4-4V42q0-6 6-6t6 6v14q0 14-14 14H70v22z',s('M42 18l2 5M58 18l-2 5M50 84v5M40 80l-2 5M60 80l2 5',2.5,W))],
  ['Toast',k('M22 12h56q16 0 16 15 0 9-8 13v42q0 8-8 8H22q-8 0-8-8V40q-8-4-8-13 0-15 16-15z')],
  ['Fellknäuel',k(Array.from({length:32},(_,i)=>{const a=i*Math.PI/16,r=i%2?37:46;return(i?'L':'M')+(50+r*Math.cos(a)).toFixed(1)+' '+(50+r*Math.sin(a)).toFixed(1)}).join('')+'z')]],
 augen:[
  ['Normal',auge(38)+auge(62)],
  ['Riesig',auge(36,46,11,5)+auge(64,46,11,5)],
  ['Zyklop',auge(50,44,13,6,0,1)],
  ['Schläfrig',auge(38)+auge(62)+f('M29 38h19v10H29zM52 38h19v10H52z',D)],
  ['Verliebt',herz(38,48,.95,R)+herz(62,48,.95,R)],
  ['Sternchen',stern(38,48,11,G)+stern(62,48,11,G)+`<g opacity=".9">${o(38,48,2)}${o(62,48,2)}</g>`],
  ['Punkte',o(39,48,5)+o(61,48,5)+o(40.500,46,1.6,'#fff')+o(62.500,46,1.6,'#fff')],
  ['Schielend',auge(38,48,9,4,4,0)+auge(62,48,9,4,-4,0)],
  ['Drei',auge(30,50,6,3)+auge(50,42,7,3.500)+auge(70,50,6,3)],
  ['Grimmig',auge(38,50)+auge(62,50)+s('M27 36l18 7M73 36l-18 7',5)],
  ['Wimpern',auge(38,49)+auge(62,49)+s('M30 41l-5-5M36 38l-2-7M70 41l5-5M64 38l2-7',3)]],
 mund:[
  ['Lächeln',s('M41 65q9 8 18 0')],
  ['Grinsen',f('M33 60h34q-2 16-17 16T33 60z')+f('M37 62h26v5H37z','#fff')],
  ['Zunge',s('M38 64q12 7 24 0')+f('M48 67h13v6q0 7-6.500 7T48 73z','#ff6b81')],
  ['Zahnlücke',f('M35 61h30q-2 14-15 14T35 61z')+f('M40 62h8v6h-8zM52 62h8v6h-8z','#fff')],
  ['Cool',s('M42 68q12 2 18-5')],
  ['Staunen',`<ellipse cx="50" cy="69" rx="6" ry="8" fill="${D}"/>`],
  ['Vampir',s('M37 64q13 6 26 0')+f('M41 65l3 9 3.500-8zM52.500 66l3 8 3.500-9z','#fff')],
  ['Kuss',f('M42 68q4-7 8-3 4-4 8 3-4 8-8 8t-8-8z',R)+s('M42 68h16',1.500,'#8d1b4c')],
  ['Zickzack',s('M36 67l5-4 5 5 5-5 5 5 5-5 4 4',3.500)],
  ['Schnuller',`<circle cx="50" cy="72" r="6" fill="none" stroke="${G}" stroke-width="3"/><rect x="40" y="62" width="20" height="8" rx="4" fill="#6cc4ff" stroke="${D}" stroke-width="2"/>`]],
 kopf:[
  ['Nichts',''],
  ['Krone',s('M26 14l-3-22 14 11L50-12l13 15 14-11-3 22z',3,D,G)],
  ['Zylinder',s('M34 8v-24h32V8zM22 9h56',5,D,D)+f('M34 0h32v6H34z',R)],
  ['Partyhut',s('M50-22L34 12h32z',3,D,'#ff9fb8')+s('M42-4l14 5M38 5l20 4',3,'#fff')+o(50,-22,6,G)],
  ['Nikolaus',s('M24 12Q26-16 58-14q16 2 22 18-14-8-20 0l4 12z',3,D,R)+s('M22 12h46',9,'#fff')+o(80,6,6,'#fff')],
  ['Kappe',s('M24 14q0-24 26-24t26 24z',3,D,'#3b82f6')+s('M72 14h22',7)+o(50,-10,3.500,W)],
  ['Irokese',s('M32 14l4-20 8 12 6-20 6 20 8-12 4 20z',3,D,'#7ee04a')],
  ['Blume',[0,72,144,216,288].map(a=>`<circle cx="70" cy="-3" r="7" fill="#fff" stroke="${D}" stroke-width="2" transform="rotate(${a} 70 6)"/>`).join('')+o(70,6,5,G)],
  ['Propeller',s('M26 14q0-20 24-20t24 20z',3,D,R)+s('M50-6v-10',3)+s('M28-18q12-8 22 0 10 8 22 0',5,G)],
  ['Hörner',s('M28 14Q12 6 16-12q8 12 22 16zM72 14Q88 6 84-12q-8 12-22 16z',3,D,R)],
  ['Heilig',`<ellipse cx="50" cy="-6" rx="22" ry="7" fill="none" stroke="${D}" stroke-width="8"/><ellipse cx="50" cy="-6" rx="22" ry="7" fill="none" stroke="${G}" stroke-width="5"/>`],
  ['Kochmütze',s('M32 12V-2q-10-2-8-12 4-8 14-5 4-7 12-7t12 7q10-3 14 5 2 10-8 12v14z',3,D,'#fff')],
  ['Wikinger',s('M22 8Q6 4 8-14q8 10 18 12M78 8Q94 4 92-14q-8 10-18 12',3,D,W)+s('M24 14q2-24 26-24t26 24z',3,D,'#b9bfcc')+s('M50-10v23',4,'#8a5a33')],
  ['Antennen',s('M50 10L38-10M50 10l12-20')+`<circle cx="38" cy="-12" r="6" fill="${G}" stroke="${D}" stroke-width="3"/><circle cx="62" cy="-12" r="6" fill="${G}" stroke="${D}" stroke-width="3"/>`],
  ['Zöpfe',s('M18 24Q2 28 4 52q8 2 10-8M82 24q16 4 14 28-8 2-10-8',4,D,'#d9822b')+s('M20 22q8-20 30-20t30 20q-14-8-30-8t-30 8z',3,D,'#d9822b')],
  ['Schleife',s('M50 6L28-8q-7 12 0 24zM50 6L72-8q7 12 0 24z',3,D,'#8d1b4c')+`<circle cx="50" cy="6" r="6" fill="#ff5c8a" stroke="${D}" stroke-width="3"/>`]],
 extra:[
  ['Nichts',''],
  ['Sonnenbrille',f('M25 40h22v9q-2 10-11 10t-11-10zM53 40h22v9q-2 10-11 10t-11-10zM45 42h10v4H45z')+s('M30 45h6M58 45h6',3,'#fff')],
  ['Nerdbrille',`<circle cx="37" cy="48" r="13" fill="#fff" fill-opacity=".25" stroke="${D}" stroke-width="4"/><circle cx="63" cy="48" r="13" fill="#fff" fill-opacity=".25" stroke="${D}" stroke-width="4"/>`],
  ['Monokel',`<circle cx="62" cy="48" r="13" fill="#fff" fill-opacity=".25" stroke="${G}" stroke-width="4"/>`+s('M74 54q8 12 2 26',2.500,G)],
  ['Schnauz',f('M50 62q-6-7-15-2-4 4-8 1 3 9 12 8 7 0 11-4 4 4 11 4 9 1 12-8-4 3-8-1-9-5-15 2z')],
  ['Clownnase',o(50,58,8,R)+o(47,55,2.500,'#fff')],
  ['Rote Backen',`<g opacity=".75">${o(25,62,7,'#ff5c8a')}${o(75,62,7,'#ff5c8a')}</g>`],
  ['Augenklappe',s('M18 30l66 16',3)+f('M52 38h22v8q-2 12-11 12T52 46z')],
  ['Fliege',s('M50 88L34 80v17zM50 88l16-8v17z',3,D,R)+o(50,88,4,G)],
  ['Pflaster',`<g transform="rotate(-28 74 34)"><rect x="62" y="29" width="24" height="10" rx="5" fill="#f3c9a0" stroke="${D}" stroke-width="2"/><path d="M71 31v6M77 31v6" stroke="${D}" stroke-width="1.500"/></g>`],
  ['Bart',f('M26 60q2 30 24 32 22-2 24-32-6 6-12 3-6-4-12-1-6-3-12 1-6 3-12-3z','#8a5a33')+f('M42 70h16q-2 7-8 7t-8-7z','#fff')],
  ['Taucherbrille',`<rect x="22" y="36" width="56" height="24" rx="11" fill="#6cc4ff" fill-opacity=".45" stroke="${D}" stroke-width="4"/>`+s('M84 72V20q0-12-6-14',5,G)]],
 // Stimmungen überschreiben Augen und Mund, damit Jubel und Frust immer lesbar sind
 traurig:s('M31 44l13 5M69 44l-13 5',4)+o(39,55,4)+o(61,55,4)+f('M64 60q5 7 0 10-5-3 0-10z','#6cc4ff'),frust:s('M40 72q10-8 20 0'),
 froh:s('M30 51q8-11 16 0M54 51q8-11 16 0',5),lachen:f('M34 60h32q-3 18-16 18T34 60z')+f('M42 73q8-7 16 0-3 5-8 5t-8-5z','#ff6b81')}})();
const FIGK=['koerper','augen','mund','kopf','extra'],FIGN=['Körper','Augen','Mund','Kopf','Extra'];
const figOk=z=>FIGK.map((k,i)=>{const n=FIGT[k].length,v=Array.isArray(z)?z[i]|0:0;return((v%n)+n)%n});
const figZufall=()=>FIGK.map(k=>Math.random()*FIGT[k].length|0);
// Inhalt einer Figur ohne svg-Rahmen
function figInnen(z,c,mood='ok'){z=figOk(z);const brille=z[4]===1||z[4]===7,t=i=>FIGT[FIGK[i]][z[i]][1],bart=z[4]===4||z[4]===10;
 return t(0)(c)+(mood==='sad'?(brille?'':FIGT.traurig)+(bart?'':FIGT.frust):mood==='yes'?(z[4]===1?'':FIGT.froh)+(bart?'':FIGT.lachen):(z[4]===1?'':t(1))+(bart?'':t(2)))+t(4)+t(3)}
const figSvg=(z,c,mood,attr='')=>`<svg viewBox="0 0 100 100" aria-hidden="true" overflow="visible" ${attr}>${figInnen(z,c,mood)}</svg>`;
// Ein Team mit mehreren Personen steht als Gruppe zusammen
function figGruppe(l,c,mood,attr=''){if(l.length<2)return figSvg(l[0],c,mood,attr);const p=l.length===2?[[34,-3,.64],[-3,30,.68]]:[[24,-7,.54],[-6,36,.6],[45,37,.6]];return`<svg viewBox="0 0 100 100" aria-hidden="true" overflow="visible" ${attr}>${l.slice(0,3).map((z,i)=>`<g transform="translate(${p[i][0]} ${p[i][1]}) scale(${p[i][2]})">${figInnen(z,c,mood)}</g>`).join('')}</svg>`}
