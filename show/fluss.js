// Übergänge zwischen den Szenen. buehne() tauscht das Bild sofort aus, nichts wartet auf eine Bewegung.
// Was vorher da stand, liegt als Kopie in einem durchsichtigen Rahmen darüber und geht dort in Ruhe ab. Der Rahmen ist ein eigenes Dokument:
// Suchen wie $('#stage .q') finden die Kopie nie, trotzdem gelten dieselben Stile. Das CSS dazu steht in fluss.css
let abF=null,abAn=null,abHtml='',abT=0,abR=1;
const abArt=h=>/class="([\w ]+)"/.exec(h)?.[1].split(' ')[0]||'';
function abBauen(){const f=document.createElement('iframe');f.id='abgang';f.tabIndex=-1;f.title='';f.setAttribute('aria-hidden','true');document.body.append(f);const d=f.contentDocument;
 d.open();d.write(`<!DOCTYPE html><html><head>${$$('link[rel=stylesheet]').map(l=>`<link rel="stylesheet" href="${l.href}">`).join('')}</head><body><div id="sw"></div></body></html>`);d.close();return f}
// Dieselbe Szene nochmals gemalt (Einrichtung, Studio, neuer Zwischenstand)? Dann geht nichts ab
function abGleich(a,b){if(a===b)return true;const x=abArt(a);if(x===abArt(b)&&['setup','hub','home','pod','pinf'].includes(x))return true;const n=Math.min(a.length,b.length);let i=0;while(i<n&&a[i]===b[i])i++;return i>120&&i>n*.6}
function abgang(html){const alt=abHtml,j=performance.now(),schnell=j-abT<450;abHtml=html;abT=j;
 if(!abF||schnell||RUHIG.matches||spar()||document.hidden||innerWidth<=760||!stg.firstElementChild||abGleich(alt,html)||$('.arena,.treppe,.setup',stg)||stg.getElementsByTagName('*').length>1100)return;
 const lw=$$('canvas',stg);if(lw.length>10)return;
 const d=abF.contentDocument,s=d.getElementById('sw'),r=sw.getBoundingClientRect(),k=stg.cloneNode(true);k.style.transform='';
 $$('canvas',k).forEach((c,i)=>{try{c.getContext('2d').drawImage(lw[i],0,0)}catch(e){/* leer lassen */}});
 // Uhr und Zahlenschlag gehören nicht zum Bild, das geht
 $('#clock',k)?.remove();
 d.documentElement.className=document.documentElement.className;d.body.className=document.body.className;s.style.cssText=`top:${r.top}px;left:${r.left}px;width:${r.width}px;height:${r.height}px`;abAn?.cancel();s.replaceChildren(k);abF.classList.add('da');
 // Der Szenenwechsel rollt nach links oder rechts, das alte Bild geht in dieselbe Richtung. Gleiche Farbe: abwechselnd
 const l=lookJetzt(),zR=+$('#iris')?.style.getPropertyValue('--s')||(abR=-abR),z=parseFloat(k.style.zoom)||1,W=r.width/z,
  [f,o]={studio:[[{transform:'none',easing:'cubic-bezier(.3,0,.6,1)'},{transform:`translateX(${-zR*W*.012}px) rotate(${-zR*.5}deg) scale(.985)`,offset:.2,easing:'cubic-bezier(.5,0,.9,.5)'},{transform:`translateX(${zR*W*1.08}px) rotate(${zR*5}deg) scale(.94)`}],{duration:380}],
   pixel:[[{transform:'none',opacity:1},{transform:`translateY(${r.height/z*.5}px)`,opacity:0}],{duration:260,easing:'steps(5)'}],
   schnitt:[[{transform:'none',opacity:1},{opacity:1,offset:.35},{transform:`translateY(${r.height/z*.16}px) rotate(${zR*2}deg)`,opacity:0}],{duration:340,easing:'cubic-bezier(.5,0,.8,.5)'}],
   club:[[{transform:'none',opacity:1},{transform:'scale(1.05)',opacity:0}],{duration:320,easing:'ease-in'}]}[l]||[];
 if(!f)return abWeg();const a=abAn=k.animate(f,{...o,fill:'forwards'});a.onfinish=()=>{if(abAn===a)abWeg()}}
function abWeg(){abAn=null;abF.classList.remove('da');abF.contentDocument.getElementById('sw').replaceChildren()}
// Neue Szene: Was keinen eigenen Auftritt hat, kommt mit einem kleinen Schwung herein. Text ist nach 300 ms voll da
let auT=0;function auftreten(){stg.classList.remove('frisch');if(RUHIG.matches)return;void stg.offsetWidth;stg.classList.add('frisch');clearTimeout(auT);auT=setTimeout(()=>stg.classList.remove('frisch'),900)}
// Oben steht, wo wir sind. Neue Runde: Das Schild klappt um
function woRuck(e){if(typeof RUHIG==='undefined'||RUHIG.matches||!e.textContent)return;const eckig=lookJetzt()==='pixel';e.animate([{transform:'translateY(-90%)',opacity:0},{transform:'none',opacity:1}],{duration:eckig?160:300,easing:eckig?'steps(3)':'cubic-bezier(.3,1.5,.5,1)'})}
addEventListener('load',()=>setTimeout(()=>{abF=abF||abBauen();
 // Schriften gelten je Dokument. Ohne das stünde die Kopie kurz in einer anderen Schrift da
 const holen=()=>{const da=new Set([...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+f.weight));for(const f of abF.contentDocument.fonts||[])if(da.has(f.family+f.weight)&&f.status==='unloaded')f.load().catch(()=>{})};
 setTimeout(holen,1500);document.fonts?.addEventListener('loadingdone',()=>setTimeout(holen,300))},600));
