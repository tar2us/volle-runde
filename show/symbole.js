// Looks und Symbole, für Fernseher und Handy. Gezeichnet werden sie von werkzeuge/zeichnen, die Plätze in den Bögen stehen in plaetze.js
const LOOKS={
 studio:{n:'Normal',t:'Das Fernsehstudio, bunt und laut'},
 pixel:{n:'Pixel',t:'Arcade-Halle wie früher'},
 schnitt:{n:'Scherenschnitt',t:'Papier, Berge und Abendrot'}};
// Der Look ist nur das Kleid. Was gespielt wird, steht in `modus`. 18+ hat immer seinen eigenen Look
let look='studio';
// Das Maskottchen: führt durch die Einführung und taucht als Überraschung auf. Jeder Look hat seinen eigenen Charakter
const HELD={studio:{n:'Baron Jeton',g:'Einen wunderschönen guten Abend!'},pixel:{n:'Captain Combo',g:'Willkommen, Spieler eins bis unendlich!'},schnitt:{n:'Meister Reineke',g:'Grüezi zusammen!'},club:{n:'Luzi Fair',g:'Guten Abend, ihr Hübschen.'}};
// Ein Symbol im Text, so gross wie die Schrift. Unbekannte Namen geben nichts aus
const SYR=Math.ceil(Object.keys(SYM).length/10);
const sy=n=>SYM[n]===undefined?'':`<vr-s aria-hidden="true" style="background-position:${(SYM[n]%10*100/9).toFixed(3)}% ${((SYM[n]/10|0)*100/(SYR-1)).toFixed(3)}%"></vr-s>`;
// Text mit Symbolen: «:banane:» wird zum Bild. Alles andere bleibt Text, darum auch für Eingaben sicher
const syT=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]).replace(/:([a-z]+):/g,(a,n)=>sy(n)||a);
// Bögen im Voraus laden, damit beim ersten Auftritt nichts ruckelt
// Im normalen Look sind Spielbilder, Maskottchen und Kulisse lebendige Zeichnungen (bilder.js, held.js, studio.css), darum braucht er nur die Symbole
const bogenVon=l=>l==='studio'?['symbole']:['symbole','spiele','kulisse','maskottchen'];
const bogenDa=new Map();const bogenLaden=(l,...w)=>Promise.all(w.map(x=>{const p=`looks/${l}-${x}.webp`;if(!bogenDa.has(p)){const b=new Image();b.src=p;bogenDa.set(p,b)}return bogenDa.get(p).decode?.().catch(()=>{})}));
// Feste Beschriftungen in der Seite: data-sy="handy" setzt das Symbol davor
for(const e of document.querySelectorAll('[data-sy]'))e.insertAdjacentHTML('afterbegin',sy(e.dataset.sy)+' ');
