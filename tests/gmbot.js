// Ein virtuelles Game-Master-Handy ohne Team. Es sieht nur, was der Server schickt, und tippt nur dort
window.gmbot=()=>{const w=new WebSocket('ws://'+location.host+'/ws/handy');BOT.gmw=w;BOT.gmlog={};let s=null,t0=0;const send=o=>w.readyState===1&&w.send(JSON.stringify(o));w.onopen=()=>setInterval(()=>w.readyState===1&&w.send('p'),3000);
w.onmessage=e=>{if(e.data==='p'||e.data==='x')return;const m=JSON.parse(e.data);if(m.wer){send({t:'team',f:null,n:'Regina',z:figZufall()});send({t:'gm',an:1,n:'Regina'});return}if(m.st||m.fx)return;s=m;BOT.gms=m};
setInterval(()=>{if(!s?.fern||BOT.gmhalt||performance.now()<t0)return;const F=s.fern.filter(x=>!x.z),g=k=>F.filter(x=>x.g===k),z=l=>l[Math.random()*l.length|0];let x=null;
 if(g('dialog').length)x=z(g('dialog'));
 else{const we=g('wert'),off=[...new Set(we.map(x=>x.t))].filter(t=>!we.some(x=>x.t===t&&x.c==='an'));if(off.length)x=z(we.filter(x=>x.t===off[0]));
  else if(g('wahl').length&&!g('wahl').some(x=>x.c==='an')&&Math.random()<.5)x=z(g('wahl'));
  else{const h=g('haupt');if(!h.length)return;const l=h[0].l;let p=1;if(/Auflösen|Genug|Türen auf|ohne die Letzten|schliessen|geschrieben|geschätzt|Einsätze|Angriff!|Abstimmen/.test(l))p=.01;else if(/Niemand|Zu schwer|Mehr hören|Nächster Hinweis|Keine Ahnung|zählt nicht|Fertig sortiert|beenden/.test(l))p=.03;if(Math.random()>p)return;x=z(h.filter(q=>!/Direkt|Neue Show|Kunst|Zwischenspiel|Proberunde|proben|Ohne Probe/.test(q.l)));if(/Revanche/.test(x?.l||''))return BOT.gmende=1}}
 if(!x)return;t0=performance.now()+260/speed;BOT.gmlog[x.l.replace(/[+\d’]+/g,'#')]=(BOT.gmlog[x.l.replace(/[+\d’]+/g,'#')]||0)+1;send({t:'f',n:x.n,l:x.l})},40);
window.gmsend=send};
