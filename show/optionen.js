// Einrichtung: Teams, Spielmischung und Regeln. Jede Änderung läuft durch setze(), egal ob sie vom PC oder vom Game Master kommt
const opt=k=>{if(AMGERAET.includes(k))return store.get(k,OPT0[k]);const v=G.opt?.[k];return v===undefined?OPT0[k]:v};
/* Jedes Minispiel und jedes Arena-Spiel gibt es auch einzeln */
const MINIS=[...Object.keys(mini).map(k=>({id:'mi_'+k,mini:1,n:mini[k].n,g:'petrol',f:async()=>{await mini[k].f();await weiter()},r:[mini[k].r,'Platz eins bringt 300 Punkte.'],...(mini[k].h?{handy:2}:{})})),
 ...ARENA.map((a,i)=>({id:'ar_'+i,mini:1,n:a.n,g:'nacht',f:async()=>{await a.f();await weiter()},get r(){return[stufe?a.r+' '+a.h:a.r,'Platz eins bringt 300 Punkte.']}}))];
for(const m of MINIS){const h=m.id.startsWith('mi_')&&mini18[m.id.slice(3)];if(h)H18[m.id]={...(h.n?{n:h.n}:{}),...(h.r?{r:[h.r,'Platz eins bringt 300 Punkte.']}:{})};ico[m.id]=ico[m.id.startsWith('ar_')?'arena':'hoelle'];HG[m.id]={n:miniG[m.id.slice(3)]?.n||m.n,...(miniG[m.id.slice(3)]?.r?{r:[miniG[m.id.slice(3)].r,'Platz eins bringt 300 Punkte.']}:{})}}
const MIXL={mitmach:['krakel','flunker','euch','post','buehne','bombe','verbot','kuh','spruch','karten','nie'],quiz:['tempo','bust','echt','blitz','fall','top','wer','wand','raus','emoji','reihe'],bild:['logo','pixel','flagge','ohr','misch','umriss','emoji']};
// Welche Spiele gehören zu einer Mischung? Kurz und normal nehmen die ersten, Omega alle
function mixListe(m,l=G.laenge,mo=modus){const da=new Set(SPIELE.filter(s=>s.id!=='eure'&&(!s.nur||s.nur===mo)&&(!s.handy||H)).map(s=>s.id));
 if(m==='mini'){const a=[...mix(MINIS.map(s=>s.id)),'kuh'].filter(x=>da.has(x));return a.slice(0,{kurz:8,normal:14,omega:99}[l])}
 if(MIXL[m])return MIXL[m].filter(x=>da.has(x)).slice(0,{kurz:5,normal:8,omega:99}[l]);
 return[...(mo==='heiss'?WAHL18:mo==='gaming'?WAHLG:WAHL)[l]].filter(x=>da.has(x))}
const mischen=m=>{for(const[mo,k]of Object.entries(MK))G[k]=mixListe(m,G.laenge,mo)};
const gleichO=(a,b)=>JSON.stringify(a)===JSON.stringify(b),stilJetzt=()=>Object.keys(STILE).find(s=>Object.entries(STILE[s].o).every(([k,v])=>gleichO(opt(k),v)))||'eigen';
let setupTab=0,setupMal=null;
const setupMerk=()=>store.set('setup',{v3:1,teams:G.teams.map(({n,f,k})=>({n,f,k})),laenge:G.laenge,modi:G.modi,modi18:G.modi18,modiG:G.modiG,insider:G.insider,opt:G.opt});
// k: Einstellung oder Befehl, v: Wert
function setze(k,v){const o=G.opt=G.opt||{};
 if(k==='laenge'&&LAENGEN.some(l=>l[0]===v)){G.laenge=v;if(opt('mix')!=='eigen')mischen(opt('mix'))}
 else if(k==='mix'&&MIXE[v]){o.mix=v;if(v!=='eigen')mischen(v);if(v==='mini')o.folge='reihe'}
 else if(k==='stil'&&STILE[v])Object.assign(o,JSON.parse(JSON.stringify(STILE[v].o)));
 else if(k==='spiel'&&SPIELE.some(s=>s.id===v)){const l=G[mk()];G[mk()]=l.includes(v)?l.filter(x=>x!==v):[...l,v];o.mix='eigen'}
 else if(k==='dazu'){if(G.teams.length<6){const f=[0,1,2,3,4,5].find(f=>!G.teams.some(t=>t.f===f)),t=TASTEN.find(k=>!G.teams.some(t=>t.k===k))||'';G.teams.push({n:NAMEN[f],f,k:t})}}
 else if(k==='weg'){const i=G.teams.findIndex(t=>t.f===v);if(i>=0&&G.teams.length>2)G.teams.splice(i,1)}
 else if(k==='name'){const t=G.teams.find(t=>t.f===v?.f);if(t)t.n=String(v.n||'').replace(/\s+/g,' ').slice(0,18)}
 else if(k==='tab')setupTab=Math.max(0,Math.min(2,v|0));
 else{const d=OPTS.flatMap(g=>g.l).find(x=>x.k===k);if(!d)return;if(d.liste){const l=opt(k);o[k]=l.includes(v)?l.filter(x=>x!==v):[...l,v]}else if(AMGERAET.includes(k)){if(d.v.some(x=>x[0]===v)){store.set(k,v);if(k==='fx'){lahm=false;sparen()}else Ton.setLaut(v)}}else if(d.v.some(x=>x[0]===v)){o[k]=v;if(k==='stufe'){stufe=v;try{localStorage.setItem('vr_arena',v)}catch{}}}}
 if(G.phase==='start'){setupMerk();setupMal?.()}else save();H?.neu()}
/* Darstellung am Fernseher */
const optZeile=d=>{const w=opt(d.k);if(d.wenn&&!opt(d.wenn))return'';if(d.liste){const L=d.liste==='ITEMS'?ITEMS:EREIG;return`<div class="oz"><b>${d.n}</b><div class="chips">${Object.entries(L).map(([id,x])=>`<button data-ok="${d.k}" data-ov='"${id}"' aria-pressed="${!w.includes(id)}" title="${esc(x.t)}">${x.i} ${x.n}</button>`).join('')}</div></div>`}
 return`<div class="oz"><b>${d.n}</b><div class="seg">${d.v.map(([v,l])=>`<button data-ok="${d.k}" data-ov='${JSON.stringify(v)}' aria-pressed="${gleichO(w,v)}">${l}</button>`).join('')}</div>${d.h?`<small>${d.h}</small>`:''}</div>`};
const setupTeams=()=>`<section class="card"><h2>Wer spielt mit?</h2><p class="sm" style="margin:0 0 10px">Zwei bis sechs Teams, am besten je zwei Personen oder mehr. Tippt auf einen Namen, um ihn zu ändern.</p>${G.teams.map((t,i)=>`<div class="ti">${av(i)}<input id="n${i}" maxlength="18" value="${esc(t.n)}" aria-label="Name von Team ${i+1}"><button class="kb" data-k="${i}" aria-label="Buzzertaste von Team ${i+1}, aktuell ${esc(t.k)}">${esc(t.k)}</button><button class="x" data-ok="weg" data-ov="${t.f}" aria-label="Team ${i+1} entfernen" ${G.teams.length<3?'disabled style="opacity:.3"':''}>Weg</button></div>`).join('')}${G.teams.length<6?'<button class="b" data-ok="dazu" data-ov="1" style="margin-top:6px">Team dazu</button>':''}<p class="sm" style="margin-top:14px">Die schwarze Taste ist der Buzzer für Teams ohne Handy. Antippen und neue Taste drücken, um sie zu ändern.</p></section>
 <section class="card" id="mitH">${H?.einladung?.()||'<h2>Bereit?</h2><p>Weiter gehts mit der Spielauswahl.</p>'}</section>`;
const setupSpiele=()=>`<section class="card breit"><h2>Was spielt ihr heute?</h2><div class="mixe">${Object.entries(MIXE).map(([k,m])=>`<button data-ok="mix" data-ov='"${k}"' aria-pressed="${opt('mix')===k}"><i>${m.i}</i><b>${m.n}</b><small>${m.t}</small></button>`).join('')}</div>
 <div class="zwei"><div><h3>Wie lange?</h3><div class="seg">${LAENGEN.map(([k,l])=>`<button data-ok="laenge" data-ov='"${k}"' aria-pressed="${G.laenge===k}">${l}</button>`).join('')}</div></div><div><h3>Eigene Fragen</h3><textarea id="ins" rows="2" placeholder="Wer hat in Lissabon den Zug verpasst? = Mia">${esc(G.insider)}</textarea><p class="sm">Eine pro Zeile, Antwort nach dem Gleichheitszeichen.</p></div></div>
 <h3>Im Programm: ${G[mk()].length} ${G[mk()].length===1?'Spiel':'Spiele'}</h3><div class="mm">${liste().filter(s=>!s.mini).map(s=>`<button data-ok="spiel" data-ov='"${s.id}"' aria-pressed="${G[mk()].includes(s.id)}">${sp(s.id).n}</button>`).join('')}</div>
 <details ${opt('mix')==='mini'||G[mk()].some(x=>/^(mi|ar)_/.test(x))?'open':''}><summary>Einzelne Minispiele</summary><div class="mm">${liste().filter(s=>s.mini).map(s=>`<button data-ok="spiel" data-ov='"${s.id}"' aria-pressed="${G[mk()].includes(s.id)}">${sp(s.id).n}</button>`).join('')}</div></details></section>`;
const setupRegeln=()=>`<section class="card breit"><h2>Wie soll es sich spielen?</h2><div class="mixe drei">${Object.entries(STILE).map(([k,m])=>`<button data-ok="stil" data-ov='"${k}"' aria-pressed="${stilJetzt()===k}"><i>${m.i}</i><b>${m.n}</b><small>${m.t}</small></button>`).join('')}</div><div class="opts">${OPTS.map(g=>`<div><h3>${g.i} ${g.g}</h3>${g.l.map(optZeile).join('')}${g.l.some(d=>d.k==='fx')?'<button class="b kl" type="button" onclick="selbsttest()">Bild und Ton prüfen</button>':''}</div>`).join('')}</div></section>`;
let tasteOff=null;function einrichten(){const v=store.get('setup',null),l=v?.laenge||'normal';
 G={teams:v?.teams||[0,1,2].map(i=>({n:NAMEN[i],f:i,k:TASTEN[i]})),laenge:l,opt:v?.v3&&v.opt||{},modi:[],modi18:[],modiG:[],fertig:[],fertig18:[],fertigG:[],insider:v?.insider||'',phase:'start'};stufe=opt('stufe');
 if(v?.v3&&opt('mix')==='eigen')for(const k of Object.values(MK))G[k]=(v[k]||[]).filter(id=>SPIELE.some(s=>s.id===id));else mischen(opt('mix'));
 const mal=()=>{tasteOff?.();tasteOff=null;const st0=$('#sw').scrollTop,fok=document.activeElement?.id;
  buehne(`<div class="stabs" role="tablist">${['Teams und Handys','Spiele','Regeln und Extras'].map((n,i)=>`<button role="tab" data-ok="tab" data-ov="${i}" aria-selected="${setupTab===i}"><b>${i+1}</b> ${n}</button>`).join('')}</div><div class="setup t${setupTab}">${[setupTeams,setupSpiele,setupRegeln][setupTab]()}</div>`,'gelb');$('#sw').scrollTop=st0;
  $('#ctl').innerHTML=`<button class="b" id="zur">Zurück</button>${setupTab<2?`<button class="b" id="wei">Weiter zu ${['den Spielen','den Regeln'][setupTab]}</button>`:''}<button class="b p" id="los">Show starten</button>`;
  G.teams.forEach((t,i)=>{const e=$('#n'+i);if(e)e.oninput=x=>{t.n=x.target.value;setupMerk();H?.neu()}});if($('#ins'))$('#ins').oninput=e=>{G.insider=e.target.value;setupMerk()};if(fok&&/^n\d|ins$/.test(fok))$('#'+fok)?.focus();
  $('#zur').onclick=()=>{aus();if(setupTab){setupTab--;return mal()}setupMal=null;$('#ctl').innerHTML='';$('#stage').onclick=null;start()};if($('#wei'))$('#wei').onclick=()=>{S.klick();setupTab++;mal()};
  $('#los').onclick=()=>{aus();setupMal=null;setupTab=0;delete G.sicher;G.teams.forEach(t=>t.n=t.n.trim()||NAMEN[t.f]);for(const[mo,k]of Object.entries(MK)){if(!G[k].length)G[k]=mixListe('bunt',G.laenge,mo);G[k]=G[k].filter(m=>m!=='eure');if(eigene().length)G[k].push('eure')}setupMerk();$('#ctl').innerHTML='';$('#stage').onclick=null;neueShow()};
  $('#stage').onclick=e=>{const b=e.target.closest('button');if(!b||G.phase!=='start'||!$('.setup'))return;const d=b.dataset;if(d.ok){S.klick();setze(d.ok,JSON.parse(d.ov));return}
   if(d.k!==undefined){b.classList.add('wait');b.textContent='?';aus();const o=tasteOff=onKey((e,inp)=>{if(inp)return;const k=e.key.toUpperCase();if(k.length===1&&k!==' '&&!G.teams.some((t,i)=>t.k===k&&i!=d.k)){G.teams[d.k].k=k;S.buzz(+d.k)}else S.mies();e.preventDefault();o();tasteOff=null;setupMerk();mal()})}}};
 const aus=()=>{tasteOff?.();tasteOff=null};setupMal=mal;neuMalen=mal;mal()}
