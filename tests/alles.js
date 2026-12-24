// Zeitgeber über einen Worker, damit Tests auch bei verdecktem Fenster in normalem Tempo laufen
// Ist das Browserfenster verdeckt, ohne dass die Seite es merkt: vorher VERDECKT=1 setzen
(()=>{const w=new Worker(URL.createObjectURL(new Blob([`const t={};onmessage=e=>{const{id,ms,iv,x}=e.data;if(x){clearTimeout(t[id]);clearInterval(t[id]);delete t[id];return}t[id]=iv?setInterval(()=>postMessage(id),ms):setTimeout(()=>{delete t[id];postMessage(id)},ms)}`])));
const F=new Map();let n=1e6;w.onmessage=e=>{const q=F.get(e.data);if(!q)return;if(!q.iv)F.delete(e.data);q.f(...q.a)};
const neu=(f,ms,iv,a)=>{const id=++n;F.set(id,{f,iv,a});w.postMessage({id,ms:Math.max(iv?4:0,+ms||0),iv});return id},weg=id=>{if(F.delete(id))w.postMessage({id,x:1})};
window.setTimeout=(f,ms,...a)=>neu(f,ms,false,a);window.setInterval=(f,ms,...a)=>neu(f,ms,true,a);window.clearTimeout=window.clearInterval=weg;
if(document.hidden||window.VERDECKT){window.requestAnimationFrame=f=>neu(()=>f(performance.now()),16,false,[]);window.cancelAnimationFrame=weg}})();
// lädt beide Testdateien nach
{const VON=new URL(document.currentScript.src).origin+'/';
(async()=>{for(const n of ['bots.js','bots2.js','gmbot.js'])await new Promise((r,j)=>{const s=document.createElement('script');s.src=VON+n+'?'+Date.now();s.onload=r;s.onerror=j;document.head.append(s)});
window.wt=ms=>new Promise(r=>setTimeout(r,ms));
window.warte=async(s,f)=>{const e=performance.now()+s*1000;while(!f()&&performance.now()<e)await wt(25)};
// Spielt schnell bis zu einem Moment und hält dann an
window.bild=async(id,cond,nach=600,{f,sp=6,botsan=true}={})=>{abbruch();await wt(150);$('#ctl').innerHTML='';BOT.halt=0;BOT.an=true;speed=sp;(f?Promise.resolve(aktuell={n:id,r:[]}).then(f):spielen(id)).catch(e=>{if(!e||!e.abbruch)BOT.log.push('X '+(e&&e.stack))});await warte(18,cond);speed=1;BOT.halt=1;BOT.an=botsan;await wt(nach);return{wo:$('#where').textContent,ok:!!cond(),log:BOT.log}};
window.TESTDA=1})()}
