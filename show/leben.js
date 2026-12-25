// Bewegung im normalen Look, soweit CSS allein nicht reicht: die Krone in der Punkteleiste, landende Jetons, Karten, die ihren Platz wechseln. Das CSS dazu steht in leben.css
const ruhig=()=>RUHIG.matches||!normalLook();
/* Die Krone sitzt auf dem Team, das allein führt. Wechselt die Führung, springt sie im Bogen hinüber. ms: erst danach nachsehen, wenn die Punkte fertig gezählt sind */
let krT=0,krBei=null;// krBei: Farbe des Teams, das sie gerade hat. hud() baut die Leiste neu, darum steht es hier
function kroneHud(ms=0){clearTimeout(krT);if(ms){krT=setTimeout(kroneHud,ms+80);return}
 if(!normalLook()||$('#hud').hidden)return;
 const m=Math.max(...G.teams.map(t=>t.p)),l=G.teams.filter(t=>t.p===m),neu=m>0&&l.length===1&&!regel.dunkel?G.teams.indexOf(l[0]):-1,alt=$('#hud .fkr'),von=alt?.getBoundingClientRect(),f=neu<0?null:G.teams[neu].f,war=krBei;krBei=f;
 if(neu<0){alt?.remove();return}
 const el=tm(neu);if(alt&&alt.parentNode===el)return;alt?.remove();
 el.insertAdjacentHTML('beforeend',`<s class="fkr">${kroneSvg()}</s>`);const k=$('.fkr',el);if(war===f||RUHIG.matches)return;
 // Von der alten Figur herüber, oder von oben herunter, wenn vorher niemand allein geführt hat
 const z=k.getBoundingClientRect(),dx=von?von.left-z.left:0,dy=von?von.top-z.top:-innerHeight*.3,h=Math.min(innerHeight*.16,60+Math.abs(dx)*.2);
 k.animate(von?[{transform:`translate(${dx}px,${dy}px)`,easing:'cubic-bezier(.3,.6,.5,1)'},{transform:`translate(${dx}px,${dy-14}px) scale(1.2,.8)`,offset:.12,easing:'cubic-bezier(.2,.6,.4,1)'},{transform:`translate(${dx/2}px,${dy/2-h}px) rotate(${dx>0?-190:190}deg) scale(1.7)`,offset:.5,easing:'cubic-bezier(.6,0,.9,.6)'},{transform:`translate(0,0) rotate(${dx>0?-360:360}deg) scale(1.35,.7)`,offset:.8,easing:'ease-out'},{transform:`translate(0,-7px) rotate(${dx>0?-360:360}deg) scale(.95,1.12)`,offset:.9},{transform:`rotate(${dx>0?-360:360}deg)`}]
  :[{transform:`translate(0,${dy}px) scale(1.7)`,easing:'cubic-bezier(.6,0,.9,.6)'},{transform:'scale(1.35,.7)',offset:.7,easing:'ease-out'},{transform:'translate(0,-7px) scale(.95,1.12)',offset:.85},{transform:'none'}],{duration:von?780:560});
 // Die Figur geht unter der Krone kurz in die Knie
 $('svg',el)?.animate([{transform:'none',offset:0},{transform:'none',offset:.45},{transform:'scale(1.14,.82)',offset:.6},{transform:'translateY(-8%) scale(.95,1.08)',offset:.78},{transform:'none',offset:1}],{duration:von?1100:800})}

/* Ein Jeton ist beim Team angekommen: Zahl und Karte federn */
function eingezahlt(i){const el=tm(i);if(!el||ruhig())return;$('.sc',el)?.animate([{transform:'scale(1.3,1.18)'},{transform:'scale(.96,1)',offset:.6},{transform:'none'}],{duration:170});$('svg',el)?.animate([{transform:'scale(1.13,.86)'},{transform:'none'}],{duration:150})}

/* Karten einer Liste gleiten an ihren neuen Platz. tun() baut um */
function umziehen(l,tun){if(ruhig())return tun();const vor=l.map(e=>e.getBoundingClientRect().top);tun();const z=parseFloat(stg.style.zoom)||1;l.forEach((e,j)=>{const d=(vor[j]-e.getBoundingClientRect().top)/z;if(Math.abs(d)>1)e.animate([{transform:`translateY(${d}px)`,zIndex:d>0?2:1},{transform:`translateY(${-d*.06}px) scale(${d>0?1.03:1})`,offset:.72,zIndex:d>0?2:1},{transform:'none'}],{duration:340,easing:'cubic-bezier(.4,0,.2,1)'})})}
