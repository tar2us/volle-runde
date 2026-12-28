window.BOT={wir:{},ws:[],log:[],arten:{},an:true};
const NAM=['Mia','Beat','Lea','Urs','Zoe','Kim','Ada','Tom','Eva','Jan','Ida','Max','Pia','Leo','Ron','Uma','Ben','Fay'];
window.bots=(n,opt={})=>{const pro=opt.pro||1;BOT.ws.forEach(w=>{w.zu=1;w.close()});BOT.ws=[];for(let q=0;q<n*pro;q++){const i=q%n,w=new WebSocket('ws://'+location.host+'/ws/handy');let z=null,letzt='',puls;w.onopen=()=>{puls=setInterval(()=>w.readyState===1&&w.send('p'),3000)};w.onclose=()=>clearInterval(puls);const send=o=>w.readyState===1&&w.send(JSON.stringify(o));
 w.onmessage=e=>{if(e.data==='p'||e.data==='x')return;const s=JSON.parse(e.data);if(s.pi!==undefined){send({t:'po',n:s.pi,h:performance.now()});return}if(s.wer){send({t:'po'});send({t:'team',f:G.teams[i].f,n:NAM[q],z:figZufall()});return}if(s.fx){if(s.fx.k==='eis')w.eis=performance.now()+s.fx.ms+300;else if(s.fx.ms)setTimeout(()=>send({t:'fxaus'}),Math.min(s.fx.ms,3000)/speed);BOT.fx=BOT.fx||{};BOT.fx[s.fx.k]=(BOT.fx[s.fx.k]||0)+1;return}if(s.st){BOT.st=(BOT.st||0)+1;return}w.wir=s.feld?.wir;if(s.feld?.wir)BOT.wir[s.feld.art+': '+s.feld.wir.replace(/«.*»/,'«…»').replace(/fehlt noch.*/,'fehlt noch …')]=1;if(s.feld?.t&&pro>1)BOT.wir[s.feld.art+': '+s.feld.t]=1;z=s;const f=s.feld;if(!f)return;BOT.arten[f.art+(f.sp?'*':'')]=(BOT.arten[f.art+(f.sp?'*':'')]||0)+1};
 const R=n=>Math.random()*n|0;let naechst=0,getan='';
 const iv=setInterval(()=>{if(w.readyState>1){clearInterval(iv);return}if(!z||!z.feld||!BOT.an||performance.now()<(w.eis||0))return;const f=z.feld,k=f.k,key=f.art+(k||'');const j=performance.now();if(z.tasche&&!BOT.ohneItems&&Math.random()<.004*speed){const u=z.tasche.filter(x=>!x.g);if(u.length){const x=u[R(u.length)];BOT.item=BOT.item||{};BOT.item[x.k]=(BOT.item[x.k]||0)+1;send({t:'item',id:x.k,z:x.z?x.z[R(x.z.length)]:undefined})}}if(j<naechst)return;
  if(f.art==='buzz'){if(f.aus)return;const p=f.spiel?.55:.012;if(Math.random()<p)send({t:'b',z:performance.now()});return}
  if(f.art==='lenk'){if(!f.aus&&Math.random()<.2)send({t:'b',v:R(2)?1:-1,z:performance.now()});return}
  if(f.art==='simon'){naechst=j+150/speed;const richtig=Math.random()<.93;send({t:'simon',k,v:window.FOLGE&&richtig?FOLGE[f.n]:R(4)});return}
  if(f.viele&&f.art!=='verteil'){const da=f.v>=0&&f.art!=='wette';if(da||(f.art==='wette'&&f.v>=0))return;naechst=j+(200+R(700))/speed;const du=f.tipps.find(t=>t.du),an=f.tipps.filter(t=>!t.du);BOT.tipp=(BOT.tipp||0)+1;if(!du){const o=f.l.map((x,q)=>x.z||f.zu?.[q]?-1:q).filter(q=>q>=0);send({t:'tipp',k,v:o[R(o.length)]})}else if(an.length&&Math.random()<.5)send({t:'tipp',k,v:an[R(an.length)].v});else if(Math.random()<.15){BOT.fix=(BOT.fix||0)+1;send({t:'fix',k})}return}
  if(f.nb&&Math.random()<.03){BOT.nein=(BOT.nein||0)+1;send({t:'nein'});return}
  if(getan===key&&f.art!=='malen'){if(f.art==='text'&&(/steht schon/.test(f.hin||'')||f.lu?.n&&!f.lu.ok)){}else return}
  naechst=j+(300+R(1200))/speed;
  switch(f.art){
   case'knopf':if(f.b){send({t:'knopf',k});getan=key}break;
   case'laut':send({t:'laut',v:f.s<2?'gesagt':Math.random()<.55?'ja':'nein'});getan=key;break;
   case'abcd':send({t:'abcd',k,v:R(f.l.length)});getan=key;break;
   case'liste':{const o=f.l.map((x,q)=>x.z?-1:q).filter(q=>q>=0);send({t:'liste',k,v:o[R(o.length)]});getan=key;break}
   case'verteil':{const v=f.l.map(()=>0);for(let q=0;q<f.n;q++){v[R(f.l.length)]++}send({t:'vert',k,v});send({t:'vert',k,v,ab:1});getan=key;break}
   case'wette':send({t:'wette',k,v:R(6),e:f.es[R(3)]});getan=key;break;
   case'text':send({t:'text',k,v:['Quatsch mit Sosse','Ein Dachs auf dem Velo','Schoggi','Zürich','Hund','42','Banane','Rot','Goethe','Angela Merkel'][R(10)]+(R(2)?'':' '+R(99)),ab:1});getan=key;break;
   case'zahl':send({t:'zahl',k,v:String(10**R(5)+R(50)),ab:1});getan=key;break;
   case'regler':send({t:'regler',k,v:R(f.max/50)*50,ab:1});getan=key;break;
   case'wahl':{const o=f.l.map((_,q)=>f.zu?.[q]?-1:q).filter(q=>q>=0);send({t:'wahl',k,v:o[R(o.length)],ab:1})}getan=key;break;
   case'zaehl':send({t:'zaehl',k,d:1});send({t:'zaehl',k,ab:1});getan=key;break;
   case'sort':send({t:'sort',k,l:f.l.map(x=>x.x).sort(()=>Math.random()-.5),ab:1});getan=key;break;
   case'wand':{const l=f.c.flatMap(c=>c.l.filter(x=>!x.z));if(l.length)send({t:'feld',k,f:l[R(l.length)].f});break}
   case'kisten':{const l=f.l.map((q,i)=>q?-1:i).filter(q=>q>=0);if(f.ctl.length&&Math.random()<.4)send({t:'ctl',k,n:f.ctl[0].n,l:f.ctl[0].l});else send({t:'feld',k,f:String(l[R(l.length)])});break}
   case'karten':send({t:'feld',k,f:f.l[R(f.l.length)].f});getan=key;break;
   case'leute':send({t:'leute',k,v:R(f.l.length)});getan=key;break;
   case'malen':{w.x=w.x||[500,300];const p=[];for(let q=0;q<8;q++){w.x=[Math.max(20,Math.min(980,w.x[0]+R(160)-80)),Math.max(20,Math.min(980,w.x[1]+R(200)-100))];p.push(...w.x)}naechst=j+120/speed;w.n=(w.n||0)+1;send({t:'mal',k,s:[{a:w.n%4===0?1:0,c:[0,1,2,7,8,6][R(6)]*(w.n%4===0?1:0),w:R(4),p}]});if(f.fer&&!f.ab&&w.n%14===0)send({t:'mal',k,fer:1});if(f.ctl&&f.ctl.length){const c=f.ctl[R(f.ctl.length)];send({t:'ctl',k,n:c.n,l:c.l})}break}
   case'geheim':case'waechter':if(f.ctl.length&&Math.random()<.3){const c=f.ctl[R(f.ctl.length)];send({t:'ctl',k,n:c.n,l:c.l})}break;
  }},40);BOT.ws.push(w)}};
// Regie: drückt die Knöpfe am PC
window.regie=()=>{clearInterval(BOT.reg);let t0=0,alt='';BOT.reg=setInterval(()=>{if(BOT.halt)return;const b=[...document.querySelectorAll('#ctl button:not(.pknopf)')].filter(x=>!x.disabled&&!x.hidden);if(!b.length||performance.now()<t0)return;const t=b[0].textContent;let w=1;if(/Auflösen|Genug|Türen auf|ohne die Letzten|schliessen|geschrieben|geschätzt|Schätzungen|Stimmt so|Einsätze|Angriff!|Abstimmen/.test(t))w=mitH()?.004:1;else if(/Niemand|Zu schwer|Mehr hören|Nächster Hinweis|Keine Ahnung|zählt nicht|Fertig sortiert|beenden/.test(t))w=.02;else if(/Erraten/.test(t))w=.05;else if(/Direkt|Neue Show|Revanche|Kunst des/.test(t))w=0;else if(/^Zwischenspiel/.test(t))w=.15;if(BOT.stopp&&BOT.stopp())return;if(Math.random()>w)return;t0=performance.now()+(BOT.pause||250)/speed;b[Math.random()*b.length|0].click()},50)};
window.addEventListener('error',e=>BOT.log.push('ERR '+e.message+' '+(e.filename||'').split('/').pop()+':'+e.lineno));window.addEventListener('unhandledrejection',e=>BOT.log.push('REJ '+(e.reason?.stack||e.reason?.message||JSON.stringify(e.reason))));
window.teams=(n,l='kurz')=>{G={teams:NAMEN.slice(0,n).map((x,i)=>({n:x,f:i,k:'',p:0,j:'frei',s:{}})),laenge:l,modi:[...WAHL.normal],modi18:[...WAHL18.normal],fertig:[],fertig18:[],insider:'',phase:'show',modus,opt:{...(BOT.opt||{})}};tasten();ausruesten();hud()};
window.test=async(ids,ms=60000)=>{const o={};for(const id of ids){fehler=null;const t=performance.now(),vor=G.teams.map(t=>t.p).join();let to;const r=await Promise.race([spielen(id).then(()=>'ok',e=>'THROW '+(e.stack||JSON.stringify(e))),new Promise(r=>to=setTimeout(()=>r('TIMEOUT '+$('#where').textContent+' | '+$('#ctl').textContent+' | '+$('#stage').textContent.slice(0,120)),ms))]);clearTimeout(to);let mess='';if(r.startsWith('TIME')){let n=0,an=1;const f=()=>{n++;an&&requestAnimationFrame(f)};requestAnimationFrame(f);await wt(1000);an=0;mess=` [${n} Bilder/s, Fenster ${offen()?'offen: '+$('#over').textContent.slice(0,60):'zu'}, Uhr ${uhrAkt?.rest??'keine'}, verdeckt ${document.hidden}]`;abbruch()}o[id]=r+mess+(fehler?' FEHLER '+fehler.stack:'')+' '+((performance.now()-t)/1000|0)+'s '+G.teams.map(t=>t.p).join();if(H.spiel)o[id]+=' H.spiel offen!'}return o};
'bereit'
