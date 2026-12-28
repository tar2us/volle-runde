// Einrichtung: Teams, Spielmischung und Regeln. Jede Änderung läuft durch setze(), egal ob sie vom PC oder vom Game Master kommt
const opt=k=>{if(k==='laut'&&!Ton.m)return 0;if(AMGERAET.includes(k))return store.get(k,OPT0[k]);const v=G.opt?.[k];return v===undefined?OPT0[k]:v};
/* Jedes Minispiel und jedes Arena-Spiel gibt es auch einzeln */
const MINIS=[...Object.keys(mini).map(k=>({id:'mi_'+k,mini:1,n:mini[k].n,g:'petrol',f:async()=>{await mini[k].f();await weiter()},get r(){return[mini[k].r,mini[k].g?gegPreise():'Platz eins bringt 300 Punkte.']},...(mini[k].h?{handy:2}:{}),...(mini[k].g?{gegen:1}:{}),...(mini[k].bed?{bed:mini[k].bed}:{})})),
 ...ARENA.map((a,i)=>({id:'ar_'+i,mini:1,n:a.n,g:'nacht',f:async()=>{await a.f();await weiter()},get r(){return[stufe?a.r+' '+a.h:a.r,'Platz eins bringt 300 Punkte.']}}))];
for(const m of MINIS){const h=m.id.startsWith('mi_')&&mini18[m.id.slice(3)];if(h)H18[m.id]={...(h.n?{n:h.n}:{}),...(h.r?{r:[h.r,'Platz eins bringt 300 Punkte.']}:{})};HG[m.id]={n:miniG[m.id.slice(3)]?.n||m.n,...(miniG[m.id.slice(3)]?.r?{r:[miniG[m.id.slice(3)].r,'Platz eins bringt 300 Punkte.']}:{})}}
// Gaming-Abend: alle Themen aus ausser Games
const ohneGames=()=>Object.keys(THEMEN).filter(k=>k!=='games');
const MIXL={games:['tempo','flunker','arena','boss','pferde','bust','krakel','loot','pixel','bombe','post','wer','blitz','echt','emoji','top','ohr','hoelle','wand','fall','buehne'],mitmach:['krakel','flunker','euch','post','buehne','bombe','verbot','pferde','spruch','karten','nie'],quiz:['tempo','bust','echt','blitz','fall','top','wer','wand','raus','emoji','reihe'],bild:['logo','pixel','flagge','ohr','misch','umriss','emoji']};
// Geschätzte Dauer: Runden in kurz, normal, omega, Sekunden pro Runde, 1 = jedes Team ist einzeln dran
const DAUER={bust:[2,4,6,115],wand:[8,12,16,50],blitz:[6,10,15,35],echt:[4,7,10,45],reihe:[2,3,4,75],wer:[2,4,6,75],emoji:[4,7,10,38],raus:[3,6,8,45],umriss:[3,5,8,55],ohr:[3,5,7,45],hoelle:[3,5,7,60],verbot:[1,1,2,95,1],buehne:[1,1,2,90,1],euch:[3,5,8,60],tempo:[6,9,12,32],fall:[4,5,7,75],flunker:[2,4,5,130],krakel:[1,1,2,90,1],post:[1,1,2,390],bombe:[4,7,10,50],top:[1,2,3,110],flagge:[3,6,8,40],logo:[4,7,10,40],pixel:[4,7,10,40],misch:[4,7,10,40],pferde:[2,3,4,110],arena:[2,3,5,100],nie:[3,5,8,70],karten:[1,2,3,75,1],spruch:[2,2,4,180],boss:[5,7,9,40],loot:[1,1,2,55,1]},LX={kurz:0,normal:1,omega:2};
const spielMin=(id,l)=>{const d=DAUER[id];if(!d)return 2.2;const T=G.teams.length||4;return 1.2+(d[4]?(T>6?1:d[LX[l]])*T*d[3]*(T>6?.75:1):d[LX[l]]*d[3])/60},abendMin=(L,l)=>L.reduce((s,id)=>s+spielMin(id,l),0)+(opt('finale')==='aus'?3:[11,14,17][LX[l]]);
// Bei Buzzerfragen kommt pro Frage nur ein Team zum Zug. Ab sechs Teams bleibt davon höchstens ein Spiel im bunten Programm, der Rest rückt nach hinten
const BUZZG=new Set(['wand','blitz','wer','emoji','raus','umriss','ohr','flagge','logo','pixel','misch']),wenigBuzz=l=>{let n=0;const vorn=l.filter(x=>!BUZZG.has(x)||!n++);return[...vorn,...l.filter(x=>!vorn.includes(x))]};
// Welche Spiele gehören zu einer Mischung? Sie werden der Reihe nach genommen, bis der Abend voll ist
function mixListe(m,l=G.laenge,mo=modus){const da=new Set(SPIELE.filter(s=>s.id!=='eure'&&(!s.gegen||opt('gegen'))&&(!s.nur||s.nur===mo)&&(!s.handy||H&&G.teams.length>=s.handy)).map(s=>s.id)),W=mo==='heiss'?WAHL18:WAHL;
 const a0=[...new Set(m==='mini'?miniFolge:MIXL[m]||[...W.kurz,...W.normal,...W.omega])].filter(x=>da.has(x)),a=m!=='mini'&&!MIXL[m]&&G.teams.length>5?wenigBuzz(a0):a0,
  // Kleine Mischungen füllen keinen ganzen Abend. Dann teilen sich die drei Längen auf, was da ist
  ziel=Math.min(LAENGEN.find(x=>x[0]===l)[2],abendMin(a,'omega')*[.45,.72,1][LX[l]]),L=[];for(const id of a){if(L.length>2&&abendMin([...L,id],l)>ziel+4)continue;L.push(id)}return L}
const miniFolge=mix([...MINIS.map(s=>s.id),'pferde']);
const mischen=m=>{for(const[mo,k]of Object.entries(MK))G[k]=mixListe(m,G.laenge,mo)},neuMischen=()=>{if(opt('mix')!=='eigen')mischen(opt('mix'))};
// So lange dauert der Abend mit der jetzigen Auswahl, für jede Länge
const zeiten=()=>Object.fromEntries(LAENGEN.map(([l])=>[l,zeitText(abendMin(opt('mix')==='eigen'?G[mk()]:mixListe(opt('mix'),l),l))]));
const gleichO=(a,b)=>JSON.stringify(a)===JSON.stringify(b),stilJetzt=()=>Object.keys(STILE).find(s=>Object.entries(STILE[s].o).every(([k,v])=>gleichO(opt(k),v)))||'eigen';
let setupTab=0,setupMal=null,setupGr=0;const setupAuf=new Set();
const setupMerk=()=>store.set('setup',{v3:1,teams:G.teams.map(({n,f,k,kf})=>({n,f,k,kf})),laenge:G.laenge,modi:G.modi,modi18:G.modi18,insider:G.insider,opt:G.opt});
// k: Einstellung oder Befehl, v: Wert
function setze(k,v){const o=G.opt=G.opt||{};
 if(k==='laenge'&&LAENGEN.some(l=>l[0]===v)){G.laenge=v;neuMischen()}
 else if(k==='mix'&&MIXE[v]){const vor=opt('mix');o.mix=v;if(v!=='eigen')mischen(v);if(v==='mini')o.folge='reihe';else if(vor==='mini')o.folge='rad';if(v==='games')o.themaus=ohneGames();else if(vor==='games')o.themaus=[]}
 else if(k==='stil'&&STILE[v])Object.assign(o,JSON.parse(JSON.stringify(STILE[v].o)));
 else if(k==='schalt'&&SCHALT[v]){Object.assign(o,schaltAn(v,opt)?SCHALT[v].aus:SCHALT[v].an);if(G.phase==='start')neuMischen()}
 else if(k==='verzug')Verzug.setz(v);
 else if(k==='gruppe')setupGr=v|0;
 else if(k==='spiel'&&SPIELE.some(s=>s.id===v)){const l=G[mk()];G[mk()]=l.includes(v)?l.filter(x=>x!==v):[...l,v];o.mix='eigen'}
 else if(k==='dazu'){if(G.teams.length<MAXT){const f=[...FARBEN.keys()].find(f=>!G.teams.some(t=>t.f===f));G.teams.push({n:NAMEN[f],f,k:''});tasten();neuMischen()}}
 else if(k==='weg'){const i=G.teams.findIndex(t=>t.f===v);if(i>=0&&G.teams.length>2){G.teams.splice(i,1);tasten();neuMischen()}}
 else if(k==='name'){const t=G.teams.find(t=>t.f===v?.f);if(t){t.n=String(v.n||'').replace(/\s+/g,' ').slice(0,18);tasten()}}
 else if(k==='tab'){setupTab=Math.max(0,Math.min(3,v|0));$('#sw').scrollTop=0}
 else{const d=OPTS.flatMap(g=>g.l).find(x=>x.k===k);if(!d)return;if(d.liste){const l=opt(k);if(k==='themaus'&&!l.includes(v)&&l.length>=Object.keys(THEMEN).length-1)return;o[k]=l.includes(v)?l.filter(x=>x!==v):[...l,v]}else if(k==='laut'){if(d.v.some(x=>x[0]===v)){if(v){store.set(k,v);Ton.setLaut(v)}Ton.setM(!!v);tonUI()}}else if(AMGERAET.includes(k)){if(d.v.some(x=>x[0]===v)){store.set(k,v);if(k==='fx'){lahm=false;sparen()}}}else if(d.v.some(x=>x[0]===v)){o[k]=v;if(k==='gegen'&&G.phase==='start')neuMischen();if(k==='stufe'){stufe=v;try{localStorage.setItem('vr_arena',v)}catch{}}}}
 if(G.phase==='start'){setupMerk();setupMal?.()}else save();H?.neu()}
/* Darstellung am Fernseher */
const optZeile=d=>{if(d.k==='verzug')return verzugZeile();const w=opt(d.k);if(d.wenn&&!opt(d.wenn))return'';if(d.liste){const L={ITEMS,EREIG,THEMEN}[d.liste];return`<div class="oz"><b>${d.n}</b><div class="chips">${Object.entries(L).map(([id,x])=>`<button data-ok="${d.k}" data-ov='"${id}"' aria-pressed="${!w.includes(id)}" title="${esc(x.t)}">${x.i} ${x.n}</button>`).join('')}</div></div>`}
 return`<div class="oz"><b>${d.n}</b><div class="seg">${d.v.map(([v,l])=>`<button data-ok="${d.k}" data-ov='${JSON.stringify(v)}' aria-pressed="${gleichO(w,v)}">${l}</button>`).join('')}</div>${d.h?`<small>${d.h}</small>`:''}</div>`};
const setupTeams=()=>`<section class="card"><h2>Wer spielt mit?</h2><div class="tl ${G.teams.length>5?'eng':''}">${G.teams.map((t,i)=>`<div class="ti" ${st(i)}>${av(i)}<input id="n${i}" maxlength="18" value="${esc(t.n)}" aria-label="Name von Team ${i+1}"><button class="kb" data-k="${i}" title="Buchstabe ändern" aria-label="Buchstabe von Team ${i+1}, aktuell ${esc(t.k)}">${esc(t.k)}</button><button class="x" data-ok="weg" data-ov="${t.f}" aria-label="Team ${i+1} entfernen" ${G.teams.length<3?'disabled style="opacity:.3"':''}>✕</button></div>`).join('')}</div>${G.teams.length<MAXT?'<button class="b kl" data-ok="dazu" data-ov="1" style="margin-top:6px">＋ Team dazu</button>':''}<p class="sm" style="margin-top:14px">Tippt auf einen Namen, um ihn zu ändern. Bis zu ${MAXT} Teams, jedes mit beliebig vielen Handys. Der farbige Buchstabe gehört zum Teamnamen: Er steht in den Minispielen über eurer Figur. Ohne Handy ist er auch die Buzzertaste.</p></section>
 <section class="card" id="mitH">${H?.einladung?.()||'<h2>Bereit?</h2><p>Weiter gehts mit der Spielauswahl.</p>'}</section>`;
const klappT=(k,t,h,zwang)=>`<details data-kl="${k}" ${zwang||setupAuf.has(k)?'open':''}><summary>${t}</summary>${h}</details>`,spielChips=mini=>`<div class="mm">${liste().filter(s=>!!s.mini===mini).map(s=>`<button data-ok="spiel" data-ov='"${s.id}"' aria-pressed="${G[mk()].includes(s.id)}">${sp(s.id).n}</button>`).join('')}</div>`;
const setupSpiele=()=>{const L=G[mk()],Z=zeiten(),ei=opt('mix')==='eigen';return`<section class="card breit"><h2>Was spielt ihr heute?</h2><div class="mixe">${Object.entries(MIXE).map(([k,m])=>`<button data-ok="mix" data-ov='"${k}"' aria-pressed="${opt('mix')===k}"><i>${m.i}</i><b>${m.n}</b><small>${m.t}</small></button>`).join('')}</div>
 <h3>Wie lange?</h3><div class="lang">${LAENGEN.map(([k,l])=>`<button data-ok="laenge" data-ov='"${k}"' aria-pressed="${G.laenge===k}"><b>${l}</b><small>${Z[k]}</small></button>`).join('')}</div>
 <p class="prog"><b>${L.length} ${L.length===1?'Spiel':'Spiele'}:</b> ${L.map(id=>sp(id).k||sp(id).n).join(', ')||'Noch keines ausgewählt'}</p>
 ${klappT('prog',ei?'Tippt an, was ihr spielen wollt':'Einzelne Spiele ändern',spielChips(false)+'<p class="sm"><b>Einzelne Minispiele</b></p>'+spielChips(true),ei)}
 ${modus==='normal'?klappT('fragen','Fragen: '+fragenStand(opt),OPTS.find(g=>g.g==='Fragen').l.map(optZeile).join('')):''}
 ${klappT('musik','Eigene Musik für den Ohrwurm: '+eigenStand(),eigenKarte())}
 ${klappT('eigen','Eigene Fragen über euch dazunehmen',`<textarea id="ins" rows="3" placeholder="Wer hat in Lissabon den Zug verpasst? = Mia">${esc(G.insider)}</textarea><p class="sm">Eine pro Zeile, Antwort nach dem Gleichheitszeichen.</p>`)}</section>`};
// Schwierigkeit und Themen der Fragen stehen bei den Spielen, alles andere hier
const setupRegeln=()=>`<section class="card breit"><h2>Wie wild soll es werden?</h2><div class="mixe drei">${Object.entries(STILE).map(([k,m])=>`<button data-ok="stil" data-ov='"${k}"' aria-pressed="${stilJetzt()===k}"><i>${m.i}</i><b>${m.n}</b><small>${m.t}</small></button>`).join('')}</div>
 <h3>Das ist dabei</h3><div class="schalt">${Object.entries(SCHALT).map(([k,s])=>`<button role="switch" data-ok="schalt" data-ov='"${k}"' aria-checked="${schaltAn(k,opt)}"><i>${s.i}</i><span><b>${s.n}</b><small>${s.t}</small></span><u></u></button>`).join('')}</div>
 <div class="row" style="justify-content:flex-start;margin-top:18px"><button class="b kl" data-probe>${sy('lupe')} Alle Items und Überraschungen ansehen</button></div>
 ${heiss?'':`<h3>Welcher Look?</h3>${lookKarten('data-look')}`}
 <button class="mehrb" data-ok="tab" data-ov="3">Alles einzeln einstellen <span aria-hidden="true">→</span></button></section>`;
// Eigene Seite für alle Einzelheiten
const setupMehr=()=>{const O=OPTS.filter(x=>x.g!=='Fragen'),g=O[setupGr]||O[0];return`<section class="card breit"><h2>Alles einzeln einstellen</h2><div class="grp" role="tablist">${O.map((x,i)=>`<button role="tab" data-ok="gruppe" data-ov="${i}" aria-selected="${x===g}">${x.i} ${x.g}</button>`).join('')}</div><div class="grpi">${g.l.map(optZeile).join('')}${g.l.some(d=>d.k==='fx')?'<button class="b kl" type="button" onclick="selbsttest()">Bild und Ton prüfen</button>':''}</div></section>`};
let zuerstEinf=false;// Auf der Startseite wurde «Zum ersten Mal hier?» angetippt
let tasteOff=null;function einrichten(){const v=store.get('setup',null),l=v?.laenge||'normal';
 G={teams:(v?.teams||[0,1,2].map(i=>({n:NAMEN[i],f:i,k:''}))).filter(t=>FARBEN[t.f]).map(t=>t.n==='Team Bauchgefühl'?{...t,n:NAMEN[1]}:t),laenge:l,opt:v?.v3&&v.opt||{},modi:[],modi18:[],fertig:[],fertig18:[],insider:v?.insider||'',phase:'start'};tasten();stufe=opt('stufe');
 if(v?.v3&&opt('mix')==='eigen')for(const k of Object.values(MK))G[k]=(v[k]||[]).map(id=>id==='kuh'?'pferde':id).filter(id=>SPIELE.some(s=>s.id===id));else mischen(opt('mix'));
 const mal=()=>{tasteOff?.();tasteOff=null;const st0=$('#sw').scrollTop,fok=document.activeElement?.id;
  buehne(`<div class="stabs" role="tablist">${['Teams','Spiele','Stimmung'].map((n,i)=>`<button role="tab" data-ok="tab" data-ov="${i}" aria-selected="${Math.min(2,setupTab)===i}"><b>${i+1}</b> ${n}</button>`).join('')}</div><div class="setup t${setupTab}">${[setupTeams,setupSpiele,setupRegeln,setupMehr][setupTab]()}</div>`,'gelb');$('#sw').scrollTop=st0;
  $('#ctl').innerHTML=`<button class="b" id="zur">Zurück</button>${setupTab<2?`<button class="b" id="wei">Weiter</button>`:''}<button class="b ${zuerstEinf?'p':''}" id="einf">${sy('doktorhut')} Einführung</button><button class="b ${zuerstEinf?'':'p'}" id="los">Show starten</button>`;
  G.teams.forEach((t,i)=>{const e=$('#n'+i);if(e)e.oninput=x=>{t.n=x.target.value;tasten();$$('.kb').forEach((b,j)=>b.textContent=G.teams[j].k);setupMerk();H?.neu()}});if($('#ins'))$('#ins').oninput=e=>{G.insider=e.target.value;setupMerk()};for(const e of $$('.setup details'))e.ontoggle=()=>e.open?setupAuf.add(e.dataset.kl):setupAuf.delete(e.dataset.kl);if(fok&&/^n\d|ins$/.test(fok))$('#'+fok)?.focus();
  $('#zur').onclick=()=>{aus();if(setupTab){setupTab--;return mal()}setupMal=null;$('#ctl').innerHTML='';$('#stage').onclick=null;start()};if($('#wei'))$('#wei').onclick=()=>{S.klick();setupTab++;mal()};
  const fertigE=()=>{aus();setupMal=null;setupTab=0;delete G.sicher;G.teams.forEach(t=>t.n=t.n.trim()||NAMEN[t.f]);tasten();for(const[mo,k]of Object.entries(MK)){if(!G[k].length)G[k]=mixListe('bunt',G.laenge,mo);G[k]=G[k].filter(m=>m!=='eure');if(eigene().length)G[k].push('eure')}setupMerk();$('#ctl').innerHTML='';$('#stage').onclick=null;zuerstEinf=false};
  $('#einf').onclick=()=>{fertigE();einfuehrung()};
  // Beim allerersten Mal einmal fragen
  $('#los').onclick=()=>{if(store.get('einf',0)){fertigE();return neueShow()}ueber('<h2>Spielt jemand zum ersten Mal?</h2><p style="margin-top:.6em">'+held().n+' zeigt euch in ein paar Minuten alles Wichtige. Ihr probiert es gleich selbst aus, und nichts davon zählt.</p><div class="row"><button class="b p" data-a="einf">'+sy('doktorhut')+' Ja, zeig es uns</button><button class="b" data-a="los">Nein, direkt loslegen</button></div>',a=>{zu();store.set('einf',1);fertigE();a==='einf'?einfuehrung():neueShow()})};
  $('#stage').onclick=e=>{const b=e.target.closest('button');if(!b||G.phase!=='start'||!$('.setup'))return;const d=b.dataset;if(d.probe!==undefined){S.klick();aus();probeAuf();return}if(d.look){Ton.init();S.klick();lookUm(d.look);return}if(d.ok){S.klick();setze(d.ok,JSON.parse(d.ov));return}
   if(d.k!==undefined){b.classList.add('wait');b.textContent='?';aus();const o=tasteOff=onKey((e,inp)=>{if(inp)return;const k=e.key.toUpperCase();if(k.length===1&&k!==' '&&!G.teams.some((t,i)=>t.k===k&&t.kf&&i!=d.k)){Object.assign(G.teams[d.k],{k,kf:1});tasten();S.buzz(G.teams[d.k].f)}else S.mies();e.preventDefault();o();tasteOff=null;setupMerk();mal()})}}};
 const aus=()=>{tasteOff?.();tasteOff=null};setupMal=mal;neuMalen=mal;mal();
 // Die Liste der eigenen Songs kommt etwas später nach
 eigenNeu()}
