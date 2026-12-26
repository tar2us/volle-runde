window.FOLGE=[];
new MutationObserver(l=>{for(const x of l){const e=x.target;if(e.matches?.('.echo i')&&e.classList.contains('an')){if(performance.now()-(window.FT||0)>2500/speed)FOLGE=[];window.FT=performance.now();FOLGE.push(+e.dataset.j)}}}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']});
// Einzelne Mini- und Arena-Spiele ohne Rahmen testen
window.minis=async(l,ms=40000)=>{const o={};for(const[k,f]of l){aktuell={n:k,r:[]};const vor=G.teams.map(t=>t.p).join(),t=performance.now();let to;const r=await Promise.race([f().then(()=>'ok',e=>'THROW '+(e.stack||JSON.stringify(e))),new Promise(r=>to=setTimeout(()=>r('TIMEOUT '+$('#stage').textContent.slice(0,150)),ms))]);clearTimeout(to);if(r!=='ok')abbruch();o[k]=r+' '+((performance.now()-t)/1000).toFixed(1)+'s '+(vor!==G.teams.map(t=>t.p).join()?'Punkte':'KEINE PUNKTE')+' '+($$('.pts').slice(-1)[0]?.textContent||'');await new Promise(r=>setTimeout(r,60));$('#ctl').innerHTML=''}return o};
window.lade=async(n=4,l='kurz',sp=8)=>{Ton.init();speed=sp;teams(n,l);bots(n);await new Promise(r=>setTimeout(r,1200));regie()};
window.warte=async(s,f)=>{for(let i=0;i<s*40&&!f();i++)await new Promise(r=>setTimeout(r,25))};
// Spielt ohne Handys: klickt Auswahlknöpfe auf der Bühne, füllt Felder, drückt Buzzertasten
window.ohne=()=>{clearInterval(BOT.reg2);BOT.reg2=setInterval(()=>{if(BOT.halt||mitH())return;const z=l=>l[Math.random()*l.length|0];
 $$('#ein .vt').forEach(v=>{if(!v.querySelector('[aria-pressed=true]')){const b=[...v.querySelectorAll('button')];b.length&&z(b).click()}});
 const plus=[...document.querySelectorAll('#ein [data-d="1"]')];if(plus.length)for(let i=0;i<4;i++)z(plus).click();
 $$('#stage input,#ein input,#ctl input,#stage textarea').forEach(e=>{if(e.type==='range'||e.type==='number')return;if(!e.value){e.value=z(['Zürich','Hund','Banane','42','Goethe']);e.dispatchEvent(new Event('input',{bubbles:true}));if(e.form)e.form.requestSubmit?.();e.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))}});
 if(!$('#ctl button:not([disabled])')){const b=[...document.querySelectorAll('#stage button:not([disabled]):not(.fe):not([data-o]):not([data-d])')].filter(x=>x.offsetParent);if(b.length&&Math.random()<.3)z(b).click()}
 if(Math.random()<.35){const t=z(G.teams);dispatchEvent(new KeyboardEvent('keydown',{key:t.k.toLowerCase(),code:'Key'+t.k,bubbles:true}))}},60)};
window.dauer=ids=>{window.TEIL={};window.ERG=null;(async()=>{for(const id of ids){Object.assign(TEIL,await test([id],BOT.ms||60000));await new Promise(r=>setTimeout(r,200))}ERG=1})()};
// Merkt sich, wo der Inhalt höher als der Bildschirm ist
window.UEB={};setInterval(()=>{const s=$('#stage');if(!s||!$('#where').textContent)return;const c=$('#ctl'),h=$('#hud');const d=document.documentElement.scrollHeight-innerHeight,e=s.scrollHeight-s.clientHeight;const m=Math.max(d,e);if(m>6){const k=$('#where').textContent.replace(/ \d+ von \d+/,'')+' | '+(s.firstElementChild?.className||s.firstElementChild?.tagName)+' | '+[...s.children].map(x=>x.className||x.tagName).join(',').slice(0,70);if(!(UEB[k]>=m))UEB[k]=m}},120);
