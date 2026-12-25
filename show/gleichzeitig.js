// Spiele, bei denen alle Teams gleichzeitig an derselben Aufgabe sitzen: Reihenfolge und Topliste

/* Reihenfolge: dieselben fünf Karten für alle. Mit Handy wird gezogen, am PC tippt man die Buchstaben verdeckt ein */
const BST='ABCDE';
// Wie viele Kartenpaare stehen falsch herum? 0 = perfekt, 10 = genau verkehrt
const vertauscht=l=>l.reduce((s,x,i)=>s+l.slice(i+1).filter(y=>y<x).length,0);
const reihePunkte=k=>Math.max(0,300-50*k);
async function reihe(){
 const n=N(2,3,4),fr=zieh('reihe',n);
 for(let r=0;r<n;r++){
  const f=fr[r],am=G.teams.map((_,i)=>i).filter(i=>hDa(i)),pc=G.teams.map((_,i)=>i).filter(i=>!hDa(i));
  // Der Anfang ist weder fast richtig noch fast verkehrt, sonst wäre Nichtstun eine Taktik
  let o;do o=mix([0,1,2,3,4]);while(Math.abs(vertauscht(o)-5)>1);
  const ord=G.teams.map(()=>[...o]),da=G.teams.map(()=>false),wort=l=>l.map(x=>BST[o.indexOf(x)]).join('');
  zaehl(r+1,n);Ton.musik('denk');
  buehne(`<h3>${esc(f.q)}</h3><p class="end">${esc(f.von)}</p><ol class="rhe">${o.map((x,j)=>`<li data-x="${x}" style="--d:${j}"><b>${BST[j]}</b><span>${esc(f.items[x].t)}</span><small></small></li>`).join('')}</ol><p class="end">${esc(f.bis)}</p>`,'pink');
  if(am.length){add(bereit());pc.forEach(i=>$(`.bereit [data-b="${i}"]`)?.remove())}
  // Teams ohne Handy: Buchstaben eintippen, danach verschwindet die Antwort
  const lies=i=>{const l=[...($('#q'+i)?.value||'').toUpperCase()].filter(c=>BST.includes(c));return l.length===5&&new Set(l).size===5?l.map(c=>o[BST.indexOf(c)]):null};
  let el=null;
  if(pc.length){
   el=add(`<div class="est eng">${pc.map(i=>`<div class="te" ${st(i)} data-i="${i}">${av(i)}<b>${esc(G.teams[i].n)}</b><input id="q${i}" maxlength="9" autocomplete="off" spellcheck="false" placeholder="z. B. CADBE" aria-label="Reihenfolge von ${esc(G.teams[i].n)}, Buchstaben von oben nach unten"><span class="les">Buchstaben von oben nach unten</span></div>`).join('')}</div>`);
   const sag=(e,t)=>$('.les',e.parentNode).textContent=t;
   el.oninput=e=>sag(e.target,lies(e.target.id.slice(1))?'Passt':'Jeden Buchstaben einmal');
   el.addEventListener('focusout',e=>{const x=e.target;if(x.tagName!=='INPUT'||!lies(x.id.slice(1)))return;x.dataset.zu=1;x.classList.add('geheim');sag(x,'Abgegeben');S.klick();H?.spiel?.pruef()});
   el.addEventListener('focusin',e=>{delete e.target.dataset.zu;e.target.classList.remove('geheim')});
   el.onkeydown=e=>{if(e.key!=='Enter'||e.target.tagName!=='INPUT')return;e.preventDefault();const a=$$('input',el),w=a[a.indexOf(e.target)+1];w?w.focus():e.target.blur()}}
  const k='rh'+nr();
  await handyRunde({sek:mitPC(40),pc:pc.length?i=>!!$('#q'+i)?.dataset.zu:null,
   feld:i=>am.includes(i)?{art:'sort',k,q:f.q,von:f.von,bis:f.bis,l:ord[i].map(x=>({x:String(x),t:f.items[x].t}))}:{art:'schau',t:'Diese Runde spielt ihr am PC',s:'Tippt dort die Buchstaben ein.'},
   an(i,m){if(m.t!=='sort'||!Array.isArray(m.l))return false;const l=m.l.map(Number);if(l.length!==5||new Set(l).size!==5||!l.every(x=>x>=0&&x<5))return false;ord[i]=l;da[i]=true;return !!m.ab}});
  pc.forEach(i=>{const l=lies(i);if(l){ord[i]=l;da[i]=true}});
  el?.remove();$('.bereit')?.remove();
  // Auflösung: Karte für Karte an ihren Platz
  Ton.musik('spannung');const L=$('.rhe');L.classList.add('loest');await sleep(500);
  for(let q=0;q<5;q++){const li=$(`[data-x="${q}"]`,L);umziehen($$('li',L),()=>L.insertBefore(li,L.children[q]));$('small',li).textContent=f.items[q].v;li.classList.add('ri');S.tock();await sleep(650)}
  Ton.musik(null);S.auf();const loes=wort([0,1,2,3,4]),feh=ord.map(vertauscht);
  add(`<div class="est eng">${G.teams.map((t,i)=>`<div class="te ${da[i]&&!feh[i]?'win':''}" ${st(i)} data-i="${i}">${av(i,da[i]&&feh[i]<2?'yes':'ok')}<b>${esc(t.n)}</b><p class="rhw">${da[i]?[...wort(ord[i])].map((c,j)=>`<i class="${c===loes[j]?'ok':''}">${c}</i>`).join(''):'–'}</p><span class="les">${!da[i]?'nichts sortiert':feh[i]?`${feh[i]} vertauscht: +${num(mitJ(i,reihePunkte(feh[i])))}`:`Perfekt: +${num(mitJ(i,300))}`}</span></div>`).join('')}</div>`);
  let gut=0;alle(i=>{if(!da[i])return;const p=reihePunkte(feh[i]);if(feh[i]<2){gut++;stat(i,'ok')}punkte(i,p,{still:1})});
  if(gut){S.gut();konfetti(30*gut)}else S.mies();
  await weiter(r<n-1?'Nächste Reihe':'Fertig')}}

/* Topliste, wenn alle ein Handy haben: Jedes Team füllt heimlich seine eigene Liste */
async function topAlle(){
 const n=N(1,2,3),fr=zieh('top',n),SEK=60;
 for(let r=0;r<n;r++){
  const f=fr[r],L=f.l,sp3=L.length>9?3:2,hat=G.teams.map(()=>L.map(()=>false)),leb=G.teams.map(()=>3);
  zaehl(r+1,n);Ton.musik('tempo');
  buehne(`<div class="card klein"><p class="cat">${f.r?'Rangliste':'Sammlung'}</p><p class="q">${esc(f.t)}</p></div><div class="topl" style="--n:${sp3};--z:${Math.ceil(L.length/sp3)}">${L.map((_,i)=>`<div class="tz" data-i="${i}"><b>${f.r?i+1:'•'}</b><span>?</span><small></small></div>`).join('')}</div><div class="topf"><div class="bereit gr">${G.teams.map((_,i)=>`<span data-b="${i}" ${st(i)}>${av(i)}<i></i></span>`).join('')}</div><p class="fact" id="ti">Tippt so viele, wie ihr könnt. Niemand sieht, was ihr schon habt.</p></div>`,'petrol');
  const treffer=i=>hat[i].filter(Boolean).length,fertig=i=>!leb[i]||hat[i].every(Boolean);
  const zeig=()=>alle(i=>{const e=$(`.bereit [data-b="${i}"]`);if(!e)return;$('i',e).textContent=`${treffer(i)} ${'♥'.repeat(leb[i])||'raus'}`;e.classList.toggle('ok',treffer(i)>0&&!!leb[i]);e.classList.toggle('weg',!leb[i])});zeig();
  // Jedes Handy hat seine eigene Eingabe, damit eine Antwort den anderen im Team nicht den Text löscht
  const k='ta'+nr(),mal=new Map(),sag=new Map(),ent=new Map();
  const pruefe=(i,v,id,zeitUm)=>{const e=aufListe(v,L,hat[i]);
   if(e.i!==undefined){hat[i][e.i]=true;sag.set(id,`Treffer: ${L[e.i][0]}!`);S.klick()}
   else if(zeitUm)return;
   else if(e.unklar)sag.set(id,'Das passt auf mehrere. Genauer bitte!');
   else if(e.schon)sag.set(id,'Das habt ihr schon.');
   else{leb[i]--;sag.set(id,`«${v}» steht nicht auf der Liste.`);S.mies()}zeig()};
  await P((res,off)=>{let nurEx=null,u=uhr(SEK,()=>{const l=mitNachschlag(G.teams.map((_,i)=>i).filter(i=>!fertig(i)));if(!l.length)return res();nurEx=l;u=uhr(EXTRA,()=>res());H.neu()});off(()=>u.weg());
   H.spiel={feld:(i,id)=>!leb[i]?{art:'schau',sp:1,t:'Ihr seid raus',s:`${treffer(i)} Treffer habt ihr sicher.`}:fertig(i)?{art:'schau',sp:1,t:'Alles gefunden!',s:'Lehnt euch zurück.'}:nurEx&&!nurEx.includes(i)?{art:'schau',sp:1,t:'Die Zeit ist um'}:{art:'text',sp:1,einzeln:1,k:k+'-'+(mal.get(id)||0),q:f.t,hin:sag.get(id)||'Abschicken und gleich weitertippen.',wir:`${treffer(i)} Treffer, noch ${leb[i]} Fehler frei${treffer(i)?`: ${L.filter((_,j)=>hat[i][j]).map(x=>x[0]).join(', ')}`:''}`},
    an(i,m,id){if(m.t!=='text'||fertig(i)||nurEx&&!nurEx.includes(i))return;const v=String(m.v||'').trim().slice(0,60);if(!m.ab){ent.set(id,{i,v});return}if(!v)return;ent.delete(id);mal.set(id,(mal.get(id)||0)+1);pruefe(i,v,id);if(G.teams.every((_,j)=>fertig(j)))setTimeout(res,700/speed)}};
   off(()=>{H.spiel=null;H.neu()});H.neu();
   const c=$('#ctl');c.innerHTML='<button class="b">Auflösen<kbd>Enter</kbd></button>';c.firstChild.onclick=()=>res();off(()=>c.innerHTML='');off(onKey((e,inp)=>{if(!inp&&e.key==='Enter'){e.preventDefault();res()}}))});
  // Was beim Ablaufen schon getippt war, zählt noch, kostet aber nichts mehr
  for(const[id,{i,v}]of ent)if(v&&!fertig(i))pruefe(i,v,id,true);
  Ton.musik('spannung');$('#ti').textContent='Allein gefunden zählt doppelt.';const je=G.teams.map(()=>0);
  for(let j=L.length-1;j>=0;j--){const wer=G.teams.map((_,i)=>i).filter(i=>hat[i][j]),z=$(`.tz[data-i="${j}"]`);$('span',z).textContent=L[j][0];
   if(!wer.length){z.classList.add('offen');S.klick()}
   else{const solo=wer.length===1;wer.forEach(i=>je[i]+=solo?100:50);z.classList.add(solo?'da':'mehr');if(solo)z.setAttribute('style',`--c:${FARBEN[G.teams[wer[0]].f][0]};--ci:${FARBEN[G.teams[wer[0]].f][1]}`);$('small',z).innerHTML=wer.map(i=>av(i)).join('')+(solo?' ×2':'');solo?S.ding():S.tock()}
   await sleep(wer.length?520:260)}
  Ton.musik(null);const mx=Math.max(...je);
  $('.bereit').outerHTML=`<div class="est eng">${G.teams.map((t,i)=>`<div class="te ${mx&&je[i]===mx?'win':''}" ${st(i)}><b>${esc(t.n)}</b><p class="v">${je[i]?'+'+num(mitJ(i,je[i])):'0'}</p></div>`).join('')}</div>`;
  $('#ti').textContent=f.fact||'';alle(i=>{if(je[i]){punkte(i,je[i],{still:1});stat(i,'ok',treffer(i))}});
  if(mx){S.jubel();konfetti(70)}else S.mies();
  await weiter(r<n-1?'Nächste Liste':'Fertig')}}
