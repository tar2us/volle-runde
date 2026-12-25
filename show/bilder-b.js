// Spielbilder des normalen Looks: bombe top pferde flagge arena pixel zwischen logo misch boss loot mi_tresor mi_zapf mi_ampel mi_maulwurf ar_0 ar_1 ar_2 ar_3 ar_4 ar_5
// Jedes Bild ist eine kleine Szene mit einem Gag. Die Ruhelage ist das Bild ohne Animation, die Bewegung dazu steht in bilder-b.css
Object.assign(BILD,(()=>{
 const T='#2b0f1e',C={rot:['#e4264f','#b0143a'],gelb:['#ffc93c','#ef9a1f'],creme:['#fff7ea','#ead3b4'],orange:['#ff8a2f','#db5e14'],petrol:['#128089','#0b5c63'],pink:['#ff9fb8','#e96f92'],beere:['#b12a66','#8d1b4c'],
  gruen:['#35b36b','#1c8a4e'],blau:['#4b8df8','#2a62c9'],himmel:['#a4dcf2','#69b7da'],lila:['#a86be0','#7c45b5'],kiefer:['#c08bef','#9a62d2'],maul:['#7a5166','#573447'],braun:['#a5613a','#7a4022'],fell:['#c9743c','#9c4f22'],haut:['#ffd9b3','#f0b382'],grau:['#cbc3cc','#998c9b'],tinte:['#472338',T]},h=f=>C[f]?.[0]||f,f1=v=>+v.toFixed(1);
 let nr=0;
 const kr=(x,y,r,b=r)=>`M${f1(x-r)} ${y}a${r} ${b} 0 1 0 ${2*r} 0a${r} ${b} 0 1 0 ${-2*r} 0z`,
 rr=(x,y,w,z,r)=>`M${x+r} ${y}h${w-2*r}q${r} 0 ${r} ${r}v${z-2*r}q0 ${r} ${-r} ${r}h${2*r-w}q${-r} 0 ${-r} ${-r}v${2*r-z}q0 ${-r} ${r} ${-r}z`,
 stern=(x,y,r,i=.45,n=5,w=-90)=>Array.from({length:n*2},(_,k)=>{const a=(w+k*180/n)*Math.PI/180,q=k%2?r*i:r;return`${k?'L':'M'}${f1(x+q*Math.cos(a))} ${f1(y+q*Math.sin(a))}`}).join('')+'z',
 tu=(d,f=T,x='')=>`<path d="${d}" fill="${h(f)}" ${x}/>`,
 st=(d,w=4,f=T,x='')=>`<path d="${d}" fill="none" stroke="${h(f)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,
 li=(d,w=5)=>st(d,w,'#fff','opacity=".9"'),
 dreh=(g,x,y,s)=>`<g transform="rotate(${g} ${x} ${y})">${s}</g>`,
 // Umriss aus Tinte mit dicker Unterkante, liegt hinter der Zeichnung
 um=(d,w=7,t=4)=>`<g fill="${T}" stroke="${T}" stroke-width="${w}" stroke-linejoin="round"><path d="${d}"/><path d="${d}" transform="translate(0 ${t})"/></g>`,
 // Fläche mit hartem Schatten unten rechts, te() mit dünner Trennlinie darum
 fl=(c,d,s=5)=>{if(!s)return tu(d,c);const id='bb'+ ++nr;return`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${tu(d,C[c][1])}<path d="${d}" fill="${h(c)}" transform="translate(${f1(-s*.7)} ${-s})"/></g>`},
 te=(c,d,s=5,w=3.4)=>st(d,w)+fl(c,d,s),
 fenster=(d,s)=>{const id='bb'+ ++nr;return`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`},
 // Bewegtes Teil: Klasse aus bilder-b.css, Drehpunkt in Bildeinheiten
 bw=(k,x,y,s,z='')=>`<g class="bb-${k}" style="transform-origin:${x}px ${y}px${z&&';'+z}">${s}</g>`,
 // Jeton mit Gesicht, wie die Figuren der Teams
 jeton=(x,y,r,c,s='')=>tu(kr(x,y,f1(r+3.4)))+tu(kr(x,y+4,f1(r+3.4)))+fl(c,kr(x,y,r),r*.2)+`<circle cx="${x}" cy="${y}" r="${f1(r*.86)}" fill="none" stroke="#fff7ea" stroke-width="${f1(r*.24)}" stroke-dasharray="${f1(r*.4502)} ${f1(r*.4502)}"/>`+tu(kr(x,y,f1(r*.72)),c)+tu(kr(x,y,f1(r*.72)),'#fff','opacity=".2"')+s,
 auge=(x,y,r=4,a=1,b=1,p=.55)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r*1.3)}" fill="#fff"/><circle cx="${x+a}" cy="${y+b}" r="${f1(r*p)}" fill="${T}"/>`,
 // Rasterbild aus Zeichen, eine Fläche pro Farbe
 raster=(z,x,y,g,f)=>Object.keys(f).map(k=>tu(z.map((s,j)=>[...s.matchAll(RegExp(k+'+','g'))].map(m=>`M${x+m.index*g} ${y+j*g}h${m[0].length*g}v${g}h${-m[0].length*g}z`).join('')).join(''),f[k])).join('');
 return{
 bombe:(()=>{const K=kr(54,70,41),H=rr(41,17,26,20,4),L='M86 30C86 12 98 24 107 10';
  return bw('bombe',54,112,um(K)+dreh(38,54,70,um(H))+st(L,13)+st(L,6,'creme')+dreh(38,54,70,te('rot',H,5))+st(K,3.4)+fl('tinte',K,11)
   +dreh(-24,68,90,te('pink',rr(50,83,37,14,7),3)+tu('M62 83h13v14H62z','creme')+st('M66 88v.01M71 92v.01',2.6,'pink'))+li('M25 66Q28 49 43 42',7)
   +bw('zisch',108,9,st(stern(108,9,14,.55,8,-80),7)+tu(stern(108,9,14,.55,8,-80),'gelb')+tu(stern(108,9,7.5,.55,8,-60),'#fff'))
   +bw('fun1',108,9,tu(kr(108,9,3),'gelb'),'opacity:0')+bw('fun2',108,9,tu(kr(108,9,2.4),'#fff'),'opacity:0'))})(),
 top:(()=>{const Z=(y,c,l,x='')=>tu(kr(30,y,8.5))+tu(kr(30,y,8.5),c)+(x||tu(rr(45,y-5.5,l,11,5.5))),K='M12 92L6 74q0-3 3-2l9 7 7-13q2-3 4 0l7 13 9-7q3-1 3 2l-6 18z';
  return dreh(-4,60,64,um(rr(12,20,96,95,13))+fl('creme',rr(12,20,96,95,13),6)
   +bw('ab1',30,41,Z(41,'gelb',52))+bw('ab2',30,60,Z(60,'rot',42))+Z(98,'petrol',26)
   +bw('auf',30,79,Z(79,'pink',34,bw('balken',45,79,tu(rr(45,73.5,34,11,5.5)))))
   +bw('krone',24,24,dreh(-18,24,24,`<g transform="translate(3 -50) scale(.8)">${um(K,7,3.5)+fl('gelb',K,5)}</g>`)))})(),
 pferde:(()=>{const N='M42 26C24 48 18 84 14 112Q44 124 78 112C72 98 70 84 76 66z',M='M50 14C30 14 20 26 22 38C12 42 9 54 14 62C5 68 4 80 9 88C2 94 2 104 6 112L26 114C28 92 36 70 52 48z',
  KO='M38 34C40 18 56 10 70 17L99 37C113 41 119 53 114 65C110 75 98 77 88 73L68 70C52 74 36 60 38 34z',U='M60 60L94 68C103 72 101 85 90 86C76 87 62 80 56 70z',O='M43 22C37 10 38 1 45-3C54 1 59 9 57 17z';
  return um(N)+um(M)+fl('fell',N,8)+te('rot','M15 104Q45 116 77 104L78 112Q44 124 14 112z',4)+te('gelb',M,7)
   +bw('wieher',46,52,bw('kiefer',62,66,um(U,7,3)+fl('fell',U,5)+tu('M66 67L94 72Q97 77 90 80L70 76z'))
    +um(KO,7,3)+te('fell',O,3)+tu('M46 16C43 8 44 4 46 2C50 5 52 9 52 14z','pink')+fl('fell',KO,7)+fenster(KO,tu(kr(112,60,20,24),'haut')+'')
    +tu('M78 23L102 39L97 46L71 30z','creme')+st('M88 32C83 44 81 58 83 71M84 44C70 44 56 42 40 30',5.5,'rot')+tu(kr(84,45,5),'gelb')
    +tu(kr(107,51,2.6,3.6))+tu('M88 70h9v8q-5 3-9 0zM98 71h8v7q-4 3-8 0z','#fff')+st('M84 70Q98 77 112 68',3)
    +auge(66,36,7.5,2,2)+fenster(kr(66,36,8.6,10.8),bw('lid',66,36,tu('M55 22h22v14H55z',C.fell[1])+st('M56 36h20',2.6)))
    +te('gelb','M44 14C54 4 70 6 78 20C72 24 66 22 62 24C56 26 48 24 44 14z',4)
    +bw('schall',108,78,st('M116 86l9 6M106 96l5 9M121 73l10 0',5,'creme'),'opacity:0'))})(),
 flagge:(()=>{const a='M25 20C32 19 38 12 46 12V68C38 68 32 75 25 76z',b='M45 12C61 11 71 23 88 23V79C71 79 61 67 45 68z',c='M87 23C98 23 103 15 114 14C110 24 118 34 114 48C112 56 116 62 114 70C103 71 98 79 87 79z';
  return dreh(-4,24,112,um('M20 10h8v104h-8z')+tu('M20 10h8v104h-8z','creme')+tu('M25 10h3v104h-3z',C.creme[1])
   +bw('w1',24,46,um(a)+bw('w2',45,42,um(b)+bw('w3',88,50,um(c)+fl('rot',c,7))+fl('rot',b,7)+`<g transform="translate(66 45) skewY(14)">${tu('M-6-17H6V-6H17V6H6V17H-6V6H-17V-6H-6z','#fff')}</g>`)+fl('rot',a,7))
   +um(kr(24,8,7),7,3)+fl('gelb',kr(24,8,7),4))})(),
 arena:(()=>{const K='M22 24H98L103 78L110 94V114H10V94L17 78z',M='M18 6h84q4 0 4 4l-3 16H17L14 10q0-4 4-4z',S=rr(29,32,62,42,6),P='M17 78H103L110 94H10z';
  return bw('kasten',60,116,dreh(-3,60,60,um(K+M)+fl('petrol',K,8)+te('orange',M,5)+st('M34 16h.01M47 16h.01M60 16h.01M73 16h.01M86 16h.01',6,'creme')+st(S,7)
   +fenster(S,tu('M20 30h80v50H20z','gelb')+bw('front',60,53,tu('M-10 28H64L54 39L66 47L54 58L66 66L56 78H-10z','rot')+st('M64 28L54 39L66 47L54 58L66 66L56 78',5,'#fff')))+te('creme',P,4)
   +tu(kr(40,88,12,5))+tu(kr(80,88,12,5))+bw('tasteL',40,88,te('rot','M30 86Q30 77 40 77T50 86Q40 92 30 86z',4))+bw('tasteR',80,88,te('gelb','M70 86Q70 77 80 77T90 86Q80 92 70 86z',4))
   +tu(rr(50,100,20,8,3))+li('M36 39v9',4.5)))})(),
 pixel:(()=>{const R=rr(14,6,92,108,7),z=['bbbbbbbbb','bbbbyyybb','bbbbyKyoo','bbbbyyybb','ybbbyyybb','yyyyyyyyb','byyddyyyb','bbyyyyybb','ppppppppp'],f={b:'himmel',y:'gelb',d:'#ef9a1f',K:T,o:'orange',p:'petrol'},t=(a,y)=>raster(z.slice(a,a+3),24,y,8,f);
  return dreh(5,60,60,um(R)+fl('creme',R,6)+tu('M22 14h76v76H22z')+bw('st1',60,28,t(0,16))+bw('st3',60,76,t(6,64))+bw('st2',60,52,`<g transform="translate(13 0)">${um('M24 40h72v24H24z',5,3)+t(3,40)}</g>`)+st('M34 102h34',5,C.creme[1]))})(),
 zwischen:(()=>{const K='M12 36Q12 14 34 14H72Q94 14 94 36V106H12z',F=rr(20,36,66,36,6),y7=(x,y)=>tu(`M${x-7} ${y-10}h15v6L${x+1} ${y+11}h-7L${x} ${y-3}h-7z`,'rot'),
   bl=(x,y)=>tu(`M${x+2} ${y-12}L${x-8} ${y+3}h7l-2 9L${x+8} ${y-4}h-7z`,'petrol'),ki=(x,y)=>st(`M${x-4} ${y+4}Q${x-2} ${y-8} ${x+6} ${y-10}Q${x+6} ${y-2} ${x+6} ${y+4}`,2.6,'gruen')+tu(kr(x-5,y+6,5.5),'beere')+tu(kr(x+6,y+6,5.5),'beere'),
   W=(k,x,a,b)=>bw(k,x,54,y7(x,54)+a(x,18)+b(x,-18)+y7(x,-54));
  return um('M94 56h12v14H94z')+bw('arm',106,63,st('M106 63V26',13)+st('M106 65V26',6,'creme'))+bw('knauf',106,24,um(kr(106,22,9),7,3)+fl('rot',kr(106,22,9),4)+li('M102 20l1-1',4))+bw('auto',53,114,um(K+rr(6,102,94,12,5))
   +te('gelb','M94 56h10q3 0 3 3v8q0 3-3 3H94z',3)+fl('orange',K,8)+te('gelb',rr(6,102,94,12,5),4)+tu('M34 25h38','none')+st('M36 25h.01M53 25h.01M70 25h.01',7,'creme')
   +st(F,7)+tu(F,'creme')+fenster(F,W('w7a',32,ki,bl)+W('w7b',53,bl,ki)+W('w7c',74,ki,bl))+st('M42.500 38v32M63.500 38v32',3)+tu(rr(32,82,42,11,5))+li('M20 30q2-6 8-8',5))})(),
 logo:(()=>{const Q=[['M59 10H32Q10 10 10 32V59H59z',-9,-8,-24],['M61 10H88Q110 10 110 32V59H61z',10,-7,32],['M59 110H32Q10 110 10 88V61H59z',-8,9,18],['M61 110H88Q110 110 110 88V61H61z',9,9,-28]],
   B='M66 28C76 30 78 40 80 48A13 13 0 0 0 84 73C82 90 74 98 60 98C42 98 32 86 34 70C36 56 46 52 49 40C51 31 57 26 66 28z',A='M62 24C62 14 72 8 82 10C82 20 74 27 62 24z',
   m=(c,l,s)=>tu('M0 0h120v120H0z',c)+tu(B,l)+tu(A,l)+tu('M66 28C76 30 78 40 80 48A13 13 0 0 0 84 73C82 90 74 98 60 98C70 90 72 60 66 28z',s);
  return bw('logo',60,114,dreh(-5,60,60,Q.map(([d,x,y,w],i)=>bw('viertel',i%2?85:35,i>1?85:35,um(d,6)+fenster(d,m('creme','rot',C.rot[1])+bw('grau',60,60,m('#d9d2d6','#8f828c','#75687a'),'opacity:0'))+(i?'':li('M19 36Q20 21 34 19',5.5)),`--x:${x}px;--y:${y}px;--w:${w}deg`)).join('')))})(),
 misch:(()=>{const S='M8 62A52 11 0 0 0 112 62C112 90 92 114 60 114S8 90 8 62z',F='M0-16h34v26H0z';
  return um('M8 62A52 11 0 0 1 112 62C112 90 92 114 60 114S8 90 8 62z')+tu(kr(60,62,52,11),C.orange[1])+tu(kr(60,64,46,8),T)
   +te('gruen','M12 62C-2 50 4 32 18 36C20 22 38 24 38 40L42 66z',4)+te('gruen','M108 62C122 50 116 32 102 36C100 22 82 24 82 40L78 66z',4)
   +bw('wurf1',34,44,dreh(-16,34,44,um('M20 28h34v26H20z',6,3)+tu('M20 28h11v26H20z','petrol')+tu('M31 28h12v26H31z','creme')+tu('M43 28h11v26H43z','rot')),'--w:-360deg')
   +bw('wurf3',88,44,dreh(14,88,44,um(rr(71,24,34,38,3),6,3)+tu(rr(71,24,34,38,3),'creme')+tu('M75 28h26v22H75z','himmel')+tu('M75 50l9-13 6 8 4-5 7 10z','petrol')+tu(kr(94,34,3.500),'gelb')),'--w:360deg')
   +bw('wurf2',61,36,um(kr(61,36,17),6,3)+fl('gelb',kr(61,36,17),5)+st('M53 33q3-5 6 0M64 33q3-5 6 0M52 41q9 9 18 0',3.4),'--w:-360deg')
   +bw('schale',60,114,st(S,3.4)+fl('orange',S,9)+tu('M12 76Q60 98 108 76L105 85Q60 106 15 85z','creme')+li('M20 74Q22 84 28 91',5.500))})(),
 boss:(()=>{const K='M14 104C8 70 12 40 36 30Q60 20 84 30C108 40 112 70 106 104L96 98L88 112L76 102L62 114L48 102L34 112L25 98z',L='M26 38C12 34 4 20 8 4C16 16 28 20 42 26z',R='M94 38C102 36 108 30 111 22L101 24L103 14C96 20 88 24 78 26z';
  return bw('boss',60,112,um(K+L+R)+fl('gelb',L,5)+fl('gelb',R,5)+st('M14 20l9-4M20 29l9-6',3,C.gelb[1])+fl('lila',K,9)+tu('M52 25L56 12L62 22L68 14L70 25z','lila')
   +tu('M29 72Q60 66 91 72V88Q90 100 60 100T29 88z')+tu(kr(60,93,15,8),'rot')
   +bw('maul',60,84,te('kiefer','M27 82Q60 74 93 82C93 98 82 105 60 105S27 98 27 82z',4)+st('M33 81l5-10 7 8M75 79l7-8 5 10',3.4)+tu('M33 82l5-11 7 9.500zM75 80l7-9 5 11z','#fff'))
   +tu('M24 39L56 52Q55 65 43 65Q28 63 24 39z','#fff')+tu('M96 39L64 52Q65 65 77 65Q92 63 96 39z','#fff')+bw('blick',60,56,tu(kr(45,56,5))+tu(kr(75,56,5)))
   +bw('braue',60,46,st('M22 37L57 52M98 37L63 52',8))+li('M21 60Q21 50 25 44',5))})(),
 loot:(()=>{const U='M14 60H106V104Q106 112 98 112H22Q14 112 14 104z',D='M10 60V42C10 24 22 14 38 14H82C98 14 110 24 110 42V60z',b=(y,z)=>`M27 ${y}h13v${z}H27zM80 ${y}h13v${z}H80z`;
  return bw('kiste',60,112,um(U)+bw('deckel',12,60,um(D))+tu('M14 34H106V66H14z')+bw('augen',60,52,tu(kr(47,53,8,7),'gelb')+tu(kr(73,53,8,7),'gelb')+bw('luge',60,53,tu(kr(47,53,3.4,5))+tu(kr(73,53,3.4,5))))
   +bw('deckel',12,60,tu('M20 58l6 11 6-11 6 11 6-11 6 11 6-11 6 11 6-11 6 11 6-11 6 11 6-11 6 11 6-11z','#fff'))
   +fl('braun',U,8)+tu(b(62,50),'gelb')+st('M27 62v50M40 62v50M80 62v50M93 62v50',2.6)+st('M14 62H106',4)
   +bw('deckel',12,60,fl('fell',D,6)+fenster(D,tu(b(12,50),'gelb'))+st('M27 15v44M40 14v44M80 14v44M93 15v44',2.6)+te('gelb','M10 50H110V60H10z',3)+li('M19 40Q20 28 30 23',5.500))
   +te('gelb',rr(49,50,22,26,5),4)+tu(kr(60,60,4))+tu('M58 61h4l2 9h-8z')
   +bw('zunge',86,62,te('pink','M76 60H98V80Q98 92 87 92T76 80z',4)+st('M87 62v16',2.6,C.pink[1])))})(),
 mi_tresor:(()=>{const K=rr(8,8,104,96,13),D=rr(18,18,84,76,8),B='M83 36C87 34 91 36 91 40L92 47C98 62 92 80 74 85C60 88 48 84 42 76C40 72 43 70 46 70C64 72 78 60 81 44z',w=38*Math.PI/180,p=(r,a)=>f1(56+r*Math.sin(a))+' '+f1(56-r*Math.cos(a));
  return bw('tresor',60,116,um('M20 100h20v14H20zM80 100h20v14H80z'+K)+tu('M20 100h20v14H20zM80 100h20v14H80z','tinte')+fl('orange',K,8)+st(D,5)+tu(D)+um(B,4,0)+fl('gelb',B,6)+tu('M83 36C87 34 91 36 91 40L92 47L81 44z',C.gelb[1])
   +bw('tuer',18,56,um(D,3,0)+fl('orange',D,5)+st(kr(56,56,31),4)+tu(kr(56,56,31),'creme')+st(Array.from({length:12},(_,i)=>'M'+p(24,i*Math.PI/6)+'L'+p(26,i*Math.PI/6)).join(''),3)
    +tu(`M56 56L${p(29,w-.3)}A29 29 0 0 1 ${p(29,w+.3)}z`,'gelb')+bw('zeiger',56,56,dreh(38,56,56,st('M56 56V32',7,'rot')))+tu(kr(56,56,8))+tu(kr(56,55,4),'rot')+um(rr(91,44,8,24,4),4,2)+tu(rr(91,44,8,24,4),'gelb'))
   +li('M16 32Q17 19 28 17',5))})(),
 mi_zapf:(()=>{const S=rr(88,10,18,100,5),G='M24 54H80L77 105H27z',A='M92 16H64Q50 16 50 28V34H62V30Q62 27 66 27H92z',W='M20 57C14 49 20 41 29 43C32 36 43 34 50 39C58 34 70 35 72 43C82 41 88 51 82 57C80 65 70 65 66 60C60 67 50 67 46 60C40 67 24 67 20 57z',H='M26 58H18Q8 58 8 68V82Q8 92 18 92H28';
  return um(S+rr(12,106,102,10,4)+kr(97,10,12))+fl('rot',S,6)+fl('gelb',kr(97,10,12),5)
   +bw('hebel',74,18,st('M74 18L66 3',12)+st('M74 18L66 3',5,'gelb')+um(kr(65,1,6),6,2)+tu(kr(65,1,6),'creme'))+um(A,6,3)+fl('gelb',A,5)
   +bw('strahl',56,34,tu('M52 32h8v24h-8z',C.gelb[1])+tu('M52 32h4v24h-4z','gelb'),'opacity:0')
   +st(H,17)+st(H,9,'creme')+um(G)+tu(G,'creme')+tu('M29 60H75L72 100H32z','gelb')+tu('M66 60H75L72 100H64z',C.gelb[1])+st('M42 75v16M54 79v13',5,C.gelb[1])+st('M68 74h9',5,'rot')
   +bw('tropf',36,60,st('M36 58v5',11)+st('M36 56v7',7,'creme'))
   +bw('schaum',52,62,um(W,6,2)+fl('creme',W,5))
   +te('orange',rr(12,106,102,10,4),3)})(),
 mi_ampel:(()=>{const K=rr(30,4,60,98,20),A='M39 26H81Q81 6 60 6T39 26z',ko=(x,y)=>tu(kr(x,y,4),'#fff');
  return bw('ampel',60,118,dreh(5,60,60,um('M54 100h12v18H54z'+K)+tu('M54 100h12v18H54z','grau')+fl('gelb',K,8)+tu(kr(60,31,22))+tu(kr(60,77,22))
   +fl('rot',kr(60,31,18),5)+bw('stop',60,44,ko(60,20)+st('M60 28v8M57 37v6M63 37v6M50 27h20',5,'#fff'))+bw('aus1',60,31,tu(kr(60,31,18.4)),'opacity:.62')
   +fl('gruen',kr(60,77,18),5)+ko(63,66)+st('M61 73l-2 8M53 76l5-3 6 1 4 3',5,'#fff')+bw('bein1',59,81,st('M59 81l6 4 0 6M59 81l-4 5-6 1',5,'#fff'))+bw('bein2',59,81,st('M59 81l2 5-3 5M59 81l1 5-7 3',5,'#fff'),'opacity:0')+bw('aus2',60,77,tu(kr(60,77,18.4)),'opacity:0')
   +li('M37 26q0-9 7-13',4.500)))})(),
 mi_maulwurf:(()=>{const M='M20 112V58C20 32 32 20 52 20S84 32 84 58V112z',E='M2 114C4 100 14 96 22 98C28 90 40 92 44 97C52 92 62 92 66 97C74 90 86 92 88 99C98 96 106 104 106 114z';
  return `<g class="bb-nurvor">${tu(kr(53,96,42,10))}</g>`+fenster('M-10-20H130V102H-10z',bw('maul2',52,104,um(M)+fl('maul',M,9)+tu('M30 72C30 56 40 50 52 50S74 56 74 72C74 82 64 86 52 86S30 82 30 72z','haut')
    +tu(kr(38,42,11))+tu(kr(66,42,11))+tu(kr(38,42,8),'#fff')+tu(kr(66,42,8),'#fff')+st('M48 41h8',4)+tu(kr(39,43,2.6))+tu(kr(65,43,2.6))
    +tu('M45 72h14v11q-7 3-14 0z','#fff')+st('M52 73v9',2)+st('M36 70Q52 80 68 70',4)+st(kr(52,56,12,9),3)+fl('pink',kr(52,56,12,9),4)+li('M46 53q2-2 5-2',4)+li('M28 46Q30 34 38 28',5)
    +te('pink','M14 100C10 88 18 82 24 86C32 84 36 92 32 102z',3)+te('pink','M90 100C94 88 86 82 80 86C72 84 68 92 72 102z',3)))
   +`<g class="bb-nurvor">${bw('erde',53,114,um(E)+te('braun',E,5)+st('M20 107h6M48 105h8M80 108h7',3.4,C.braun[1]))+bw('hammer',118,84,st('M118 84L98 32',12)+st('M118 84L98 32',6,'gelb')+dreh(-21,96,26,um(rr(76,14,40,24,6),7,3)+fl('rot',rr(76,14,40,24,6),6)+tu('M83 14h5v24h-5zM104 14h5v24h-5z','creme')))}</g>`})(),
 ar_0:(()=>{const F=rr(4,16,108,96,14),g='M34 96H92V20',A=(x,y,a,b)=>um(kr(x,y,6.500,8)+kr(x+12,y,6.500,8),6,2)+auge(x,y,6.500,a,b)+auge(x+12,y,6.500,a,b),K='M34 51H56Q72 51 72 62T56 74H34z',Y='M80 34V18Q80 2 92 2T105 18V34z';
  return dreh(-3,60,60,um(F)+fl('petrol',F,7)+st('M42 34h.01M60 34h.01M42 82h.01M60 82h.01M24 82h.01',4,C.petrol[1])
   +st(g,21)+st(g,14,'gelb')+um(Y,6,3)+fl('gelb',Y,4)+bw('lach',92,34,A(84,14,-2.500,2.500)+st('M84 28q7 4 13-1',3.400))
   +st('M22 30V62H36',21)+bw('schlange',46,62,st('M30 62H46',21)+st('M30 62H46',14,'rot')+bw('zuenglein',70,65,st('M66 66H79M79 66l4-3M79 66l4 3',3.400,'pink'))+um(K,6,3)+fl('rot',K,4)+bw('glotz',57,52,A(50,50,2.500,1)))
   +st('M22 30V62H36',14,'rot')+st('M19 32V54',4,'#fff','opacity=".9"'))})(),
 ar_1:(()=>{const B=rr(2,98,116,14,6),H=rr(47,70,28,30,6);
  return um(B)+bw('huerde',61,98,um(H)+fl('rot',H,5)+tu('M47 78h28v8H47z','creme')+tu('M71 78h4v8h-4z',C.creme[1]))+te('petrol',B,4)+st('M14 105h8M40 105h8M66 105h8M92 105h8',4,'creme')
   +bw('sprung',61,64,st('M28 40l-13 4M27 51l-15 6M31 62l-8 5',5,'creme')+bw('salto',61,34,dreh(12,61,34,jeton(61,34,26,'gelb',auge(53,31,5,2,2)+auge(70,31,5,2,2)+tu(kr(62,46,4.500,5))))))})(),
 ar_2:(()=>{const b=(c,x,y,w)=>um(rr(x,y,w,20,5),6,3)+fl(c,rr(x,y,w,20,5),5)+li(`M${x+9} ${y+6.500}h9`,4),Q=rr(14,-2,92,9,4);
  return um(Q)+bw('pendel',62,3,st('M62 3V18',8)+st('M62 3V16',3.400,'creme')+bw('fall',62,30,b('rot',30,20,64))+um('M53 14h18v9H53z',6,2)+tu('M53 14h18v9H53z','gelb'))+fl('gelb',Q,4)
   +bw('turm',56,116,dreh(-2,56,116,b('petrol',14,95,84))+dreh(4,56,86,b('orange',26,75,64)))+bw('matsch',58,73,jeton(58,56,16,'gelb',auge(52.500,53,4.500,.5,-2.500)+auge(64.500,53,4.500,.5,-2.500)+st('M54 63q5-3 9 0',3.200)))})(),
 ar_3:(()=>{const K='M10 44C16 54 28 56 40 50C50 45 55 40 57 28C60 13 72 7 84 10C98 14 102 26 99 38C97 46 100 56 96 68C90 88 68 96 48 92C24 88 8 70 10 44z',F='M58 66C50 72 38 66 32 56C22 54 14 46 14 34C22 36 26 38 30 36C28 26 30 18 38 12C42 22 46 28 52 32C60 40 66 56 58 66z',S='M16 56C4 50 0 38 3 28C12 30 16 36 18 44z',M='M66 14C60 4 68-4 76 2C80-6 92-4 90 6C98 4 102 12 94 18z',B='M96 27L117 35L97 44z';
  return bw('huhn',54,56,um(S,6,3)+fl('orange',S,4)+um(M,6,2)+fl('rot',M,4)+um(B,6,3)+fl('orange',B,4)
   +um(K)+st('M44 90l-7 20h-7M62 90l2 20l8-1',10)+st('M44 90l-7 20h-7M62 90l2 20l8-1',5,'orange')+fl('gelb',K,9)+te('rot','M95 44C101 46 101 57 95 57S89 48 95 44z',2,2.600)+auge(72,28,7,2.500,1)+auge(88,27,7.500,2.500,1)+bw('fluegel',50,62,um(F,6,3)+fl('creme',F,6)))})(),
 ar_4:(()=>{const P=kr(60,92,54,16),ri=(x,c,s)=>jeton(x,57,23,c,um(kr(x-s*2,25,8,7),5,2)+fl('maul',kr(x-s*2,25,8,7),3)+st(`M${x-17} 44Q${x} 25 ${x+17} 44`,14)+st(`M${x-16} 44Q${x} 27 ${x+16} 44`,9,'maul')+auge(x+s*2-7,57,4.500,s*2,1)+auge(x+s*2+8,57,4.500,s*2,1)+st(`M${x+s*2-14} 47l11 5M${x+s*2+15} 47l-11 5`,4.500)+st(`M${x+s*2-5} 69q6-5 11 0`,4));
  return um('M6 92A54 16 0 0 1 114 92V100A54 16 0 0 1 6 100z')+tu('M6 92A54 16 0 0 0 114 92V100A54 16 0 0 1 6 100z','creme')+tu(P,'petrol')+st(kr(60,92,40,10),3,C.petrol[1])
   +bw('stern',60,36,st(stern(60,36,21,.55,8,-80),7)+tu(stern(60,36,21,.55,8,-80),'gelb')+tu(stern(60,36,11,.55,8,-60),'#fff'),'opacity:0')+bw('sumoL',29,82,ri(29,'rot',1))+bw('sumoR',91,82,ri(91,'blau',-1))})(),
 ar_5:(()=>{const G='M4 108C0 96 16 93 34 94C50 90 62 97 78 94C96 90 120 95 116 108C114 116 90 115 60 115S8 117 4 108z',b=(x,y,r)=>um(kr(x,y,r),6,3)+tu(kr(x,y,r),'himmel')+fenster(kr(x,y,r),tu(kr(f1(x-r*.2),f1(y-r*.28),r),'#fff')),H='M41 54C38 45 48 42 53 45C59 40 74 42 76 54C71 58 66 54 62 56C56 59 50 55 41 54z';
  return um(G)+bw('flucht',58,96,jeton(58,72,24,'rot',auge(51,66,5.500,-.5,-3)+auge(66,66,5.500,-.5,-3)+st('M53 82q6-5 12 0',4)+um(H,5,2)+fl('himmel',H,0)+fenster(H,tu(H,'#fff','transform="translate(-2 -3)"'))))
   +bw('ball1',34,96,b(34,20,16))+bw('ball2',84,14,b(84,14,10))+b(107,38,7)+tu(G,'himmel')+fenster(G,tu(G,'#fff','transform="translate(-3 -6)"'))})()
 }})());
