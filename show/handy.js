// Handys als Eingabegeräte: liest die Bühne aus und schickt jedem Team genau seine Bedienung
(()=>{
const HD=new Map();// id -> {f: Teamfarbe als Kennung, zuletzt, gm: Game Master, fuer: spielt für dieses Team ohne Handy, fig: Figur}
let ws=null,netz=[],timer=0,ids=new WeakMap(),lfd=0,abK=null,ab=new Set(),autoT=0,fernL=[],offenQR=false;
const kid=el=>{if(!ids.has(el))ids.set(el,++lfd);return ids.get(el)};
const team=f=>G.teams.findIndex(t=>t.f===f),da=i=>[...HD.values()].some(d=>d.f===G.teams[i]?.f);
// Mehrere Handys pro Team. th: alle im Team, wach: wer zuletzt mitgetippt hat (aus zählt verpasste Runden), malt: kürzlich benutzt, spielt: wer gerade allein an der Reihe ist (reihum)
const th=i=>{const l=[];for(const[id,d]of HD)if(d.f!=null&&d.f===G.teams[i]?.f)l.push(id);return l};
const wach=i=>{const l=th(i),a=l.filter(id=>(HD.get(id).aus||0)<2&&ziel(HD.get(id))===i);return a.length?a:l},malt=i=>{const l=th(i),j=performance.now(),a=l.filter(id=>j-HD.get(id).tat<150000);return a.length?a:l};
const hname=id=>{const d=HD.get(id);return d?d.name||(d.f==null?'Game Master':`Handy ${th(team(d.f)).indexOf(id)+1}`):''};
const gmId=()=>[...HD].find(([,d])=>d.gm)?.[0]??null,ziel=d=>d.gm&&d.fuer!=null&&team(d.fuer)>=0&&!da(team(d.fuer))?team(d.fuer):d.f==null?-1:team(d.f);
// Figuren der Handys gehören zum Team. Geht ein Handy weg, bleibt die letzte Figur stehen
function figNeu(){G.teams.forEach((t,i)=>{const l=th(i).map(x=>HD.get(x).fig).filter(Boolean);if(l.length&&JSON.stringify(l)!==JSON.stringify(t.fig)){t.fig=l;avNeu(i)}})}
const solo={},braucht=i=>H.solo===i||H.geheim?.t===i||!!H.spiel?.solo||!!$('#stage .pads')||frageLive&&!!opt('einb');
function spielt(i){const l=th(i);if(l.length<2)return l[0]??null;const s=solo[G.teams[i].f]||(solo[G.teams[i].f]={id:null,an:false});if(!s.an||!l.includes(s.id)){s.id=l[(l.indexOf(s.id)+1)%l.length];s.an=true}return s.id}
const mehrheit=l=>{const z=new Map();for(const v of l)z.set(v,(z.get(v)||0)+1);return[...z].sort((a,b)=>b[1]-a[1])[0]?.[0]};
const abVon=new Map(),entw=new Map();// pro Team: wer abgeschickt hat, angefangene Texte
const und=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' und '+l[l.length-1],fehlt=(i,da)=>und(wach(i).filter(x=>!da.has(x)).map(hname));
// Tipps im Team: Jedes Handy zeigt den anderen, was es denkt. Eingeloggt wird gemeinsam, sobald alle dasselbe antippen oder jemand einloggt
const TIPP=new Set(['abcd','liste','wette','verteil','wahl']),tipps=new Map(),ideen=new Map();
const topf=(M,f,k)=>{let t=M.get(f);if(!t||t.k!==k){if(M===tipps&&t)for(const[x,d]of HD)if(d.f===f&&!t.m.has(x))d.aus=(d.aus||0)+1;M.set(f,t={k,m:new Map()})}for(const x of[...t.m.keys()])if(HD.get(x)?.f!==f)t.m.delete(x);return t};
const einig=(i,t)=>{const l=wach(i);if(!l.length||!l.every(x=>t.m.has(x)))return;const v=t.m.get(l[0]);return l.every(x=>t.m.get(x)===v)?v:undefined};
function festlegen(i,g,v,id){const f=G.teams[i].f;if(g.art==='wahl'){const b=$$(`[data-t="${i}"][data-o]`,letztes('.vote'))[v];if(!b)return;b.closest('.vt').classList.add('verdeckt');b.click();fertig(i)}else H.spiel?.an(i,{t:g.art,k:g.k,v,e:topf(tipps,f,g.k).e??g.e},id)}
// Das Feld für ein Handy, bei mehreren im Team mit den Tipps und Ideen der anderen
function feld(i,id){const g=feld0(i,id);if(!g)return g;const f=G.teams[i].f,s=SPK.get(f+'|'+g.k),z=SPI.get(f);if(s?.weg)g.weg=s.weg;if(s?.t)g.spick=s.t;if(z&&z.k===g.k)g.spion=`${G.teams[z.z].n}: ${antwortVon(z.z)}`;return g}
/* Spickzettel und Spion */
const SPK=new Map(),SPI=new Map(),RUND=new Set(['abcd','liste','wette','verteil','wahl','text','zahl']),rd=v=>{const e=10**Math.max(0,Math.floor(Math.log10(Math.abs(v)||1))-1);return num(Math.abs(v)<10?Math.round(v*10)/10:Math.round(v/e)*e)};
function spick(i){const g=roh(i);if(!g||!RUND.has(g.art)||g.best)return null;const key=G.teams[i].f+'|'+g.k;if(SPK.has(key))return null;const c=H.spiel?H.spiel.richtig:H.richtig;
 if(g.l&&Number.isInteger(c)&&g.l.length>2&&!(g.v>=0&&g.art!=='wahl'))return()=>SPK.set(key,{weg:mix(g.l.map((_,j)=>j).filter(j=>j!==c&&!g.l[j].z)).slice(0,g.l.length<4?1:imFinale?ITEMREGEL.finale.spick:2)});
 if(g.art==='zahl'&&H.schaetz?.a>0)return()=>{const{a,u}=H.schaetz,jahr=Number.isInteger(a)&&a>1000&&a<2100&&!u,r=Math.random;SPK.set(key,{t:jahr?`Zwischen ${a-5-Math.round(r()*35)} und ${a+5+Math.round(r()*35)}`:`Zwischen ${rd(a*(.5+r()*.4))} und ${rd(a*(1.1+r()*.8))}`})};return null}
function antwortVon(j){const q=roh(j);if(!q)return'…';const f=G.teams[j].f,t=tipps.get(f),n=v=>typeof q.l[v]==='string'?q.l[v]:q.l[v]?.t;if(q.art==='verteil')return(q.v||[]).map((x,y)=>x?`${x}× ${n(y)}`:'').filter(Boolean).join(', ')||'noch nichts gesetzt';if(q.l&&q.v>=0)return n(q.v);if(q.l&&t?.k===q.k&&t.m.size)return n(mehrheit(t.m.values()))+', noch nicht eingeloggt';const w=abVon.get(f)?.v||[...(ideen.get(f)?.k===q.k?ideen.get(f).m.values():[])].at(-1);return w?`«${w}»`:'überlegen noch'}
function feld0(i,id){const g=roh(i,id);if(!g||th(i).length<2)return g;const f=G.teams[i].f;
 if(g.einzeln)return g;if(g.art==='text'||g.art==='zahl'){g.ideen=[...topf(ideen,f,g.k).m].filter(([x,v])=>x!==id&&v).map(([x,v])=>({n:hname(x),v}));return g}
 if(!TIPP.has(g.art)||g.best)return g;const t=topf(tipps,f,g.k),l=[...t.m];g.viele=1;g.tipps=l.map(([x,v])=>({v,n:hname(x),du:x===id}));if(g.art==='verteil')return g;
 if(g.art==='wahl'&&!g.ab)g.v=-1;if(g.art==='wette')g.e=t.e??g.e;
 const andere=l.filter(([x])=>x!==id).map(([x])=>hname(x)),rest=fehlt(i,t.m);
 g.wir=g.v>=0?g.art==='wette'?'Eure Wette steht. Einigt ihr euch neu, wechselt sie.':g.art==='wahl'?'Euer Team hat eingeloggt. Ihr könnt noch wechseln.':'Euer Team hat eingeloggt!':!l.length?'Tipp an, was du denkst. Dein Team sieht es sofort.':!t.m.has(id)?`${und(andere)} ${andere.length>1?'haben':'hat'} schon einen Tipp. Und du?`:rest?`Dein Tipp ist da. ${rest} ${rest.includes(' und ')?'überlegen':'überlegt'} noch.`:'Ihr seid euch noch nicht einig!';return g}
const halt=new Set();let haltK='';// Handys, die das Spiel beenden wollen
const noetig=()=>Math.floor([...HD.values()].filter(d=>team(d.f)>=0).length/2)+1;
let hdZahl=0,haltAb=0;
function beenden(){halt.clear();if(offen())zu();abbruch()}
const RG={echt:['Stimmt diese Behauptung, oder hat sie jemand erfunden?','Beratet euch leise und tippt auf dem Handy eine Antwort an. Ihr habt 15 Sekunden.','Richtig gibt 100 Punkte, ab drei richtigen in Folge 150.'],boss:['Das Team, das gerade führt, ist der Boss. Alle anderen greifen an. Bei Gleichstand entscheidet das Los.','Alle beantworten auf dem Handy dieselben Fragen, richtig bringt 50, 100 oder 150 Punkte. Liegt der Boss richtig, prallt alles an ihm ab. Liegt er falsch, macht jede richtige Antwort Schaden.','Fällt der Boss, bekommen alle anderen 150 Punkte extra, zu zweit 200. Hält er durch, bekommt er 200.'],hoelle:['Mehrere kurze Minispiele nacheinander. Alle Teams spielen gleichzeitig.','Pro Team spielt ein Handy, meistens mit einem einzigen Knopf. Habt ihr mehrere, wechselt ihr euch ab. Was zu tun ist, steht vor jedem Minispiel.','Platz eins bringt 200 Punkte, dahinter gibt es weniger. Manchmal spielen alle gegen das Team, das führt.'],arena:['Mehrere Arcade-Spiele nacheinander. Alle Teams spielen live gegeneinander.','Pro Team spielt ein Handy mit einem Knopf, bei den Leuchtschlangen mit zweien. Daumen aufs Handy, Augen auf den Fernseher! Mehrere Handys im Team wechseln sich ab.','Platz eins bringt 300 Punkte, dahinter gibt es weniger.'],
tempo:['Eine Frage, vier Antworten, eine stimmt.','Tippt sie so schnell wie möglich auf dem Handy an. Mehrere Handys im Team? Ihr seht die Tipps der anderen. Seid ihr euch einig, zählt die Antwort.','Je schneller, desto mehr: 100 bis 50 Punkte. Ab drei richtigen in Folge gibt es 50 dazu. Die letzte Frage zählt doppelt.'],
fall:['Ihr startet mit zehn Jetons und verteilt sie auf dem Handy auf die Antworten. Seid ihr sicher, dürfen alle auf dieselbe.','Falsche Falltüren gehen auf, und die Jetons darauf sind weg. Jeder, der übrig bleibt, bringt 20 Punkte, und zwar in jeder Runde.','Vier Falltüren, vier Antworten, und die Fragen werden schwerer. Wer alles verliert, bekommt zwei Gnadenjetons.'],
flunker:['Unglaubliche Tatsachen, bei denen ein Stück fehlt. Erfindet auf dem Handy eine Lüge, die echt klingt.','Danach sucht jedes Team die Wahrheit. Gefunden gibt 200 Punkte.','Für jedes Team, das auf eure Lüge hereinfällt, bekommt ihr 100, ab sieben Teams 50.','Zu nah an der Wahrheit? Dann lehnt die Show eure Lüge ab, und die Wahrheit gibt euch nachher nur noch 100, beim nächsten Mal 50.'],
krakel:['Reihum zeichnet ein Team auf dem Handy, mit mehreren Handys sogar gemeinsam. Alle sehen es live.','Die anderen buzzern: Wer es zuerst erkennt, holt 300 bis 150 Punkte, je früher, desto mehr.','Nach dem Buzzern steht das Bild still, ihr habt fünf Sekunden. Das zeichnende Team verdient mit: 180 bis 90 Punkte, je schneller es jemand erkennt.'],
bombe:['Eine Bombe tickt. Wer sie hat, wenn sie explodiert, verliert.','Habt ihr sie, sagt laut ein Wort, das zur Kategorie passt, und drückt auf dem Handy. Dann hat sie das nächste Team. Passt ein Wort nicht, tippt auf «Wort zählt nicht!», und sie fliegt zurück. Das geht zweimal pro Bombe.','Explodiert sie bei euch, verliert ihr 100 Punkte. Alle anderen bekommen 100.'],
top:['Findet, was auf der versteckten Liste steht. Alle Teams suchen gleichzeitig.','Tippt eure Antworten nacheinander ins Handy. Ihr habt 60 Sekunden. Beim dritten Fehler seid ihr raus, eure Treffer bleiben.','Jeder Treffer gibt 50 Punkte. Hat ihn kein anderes Team, sind es 100.'],
euch:['Zu wem im Raum passt der Satz am besten?','Jedes Handy stimmt geheim für eine Person. Ab drei Teams geht niemand aus dem eigenen. Jedes Team zählt gleich viel, egal wie gross es ist.','Trefft ihr die Mehrheit, gibt es bis zu 150 Punkte. Erzählt die gewählte Person eine passende Geschichte, bekommt ihr Team 100 dazu.'],
pferde:['Sechs Pferde rennen, und ihr wettet auf eines davon.','Wählt auf dem Handy Pferd und Einsatz. Während des Rennens feuert ihr es an: Drückt den Buzzer, so oft ihr könnt. Das hilft wirklich. Ein bisschen.','Gewinnt es, bekommt ihr euren Einsatz mal die Zahl neben dem Pferd. Bei Platz zwei behaltet ihr den Einsatz, sonst ist er weg.']};
const EMO=['lachen','feuer','klatschen','schreck','held','haufen'];
H={geheim:null,text:null,spiel:null,solo:null,laut:null,pruefFertig,
 // Ein Game Master ohne Team darf Lösungen sehen, ohne dass jemand einen Vorteil hat
 gmFrei:()=>[...HD.values()].some(d=>d.gm&&d.f==null&&d.fuer==null),
 // Bust!: wer im Team welche Schätzung getippt hat. Gilt, solange die Eingabefelder noch dastehen
 ideen:i=>{const t=ideen.get(G.teams[i].f),es=letztes('.est');return t&&es&&t.k==='e'+kid(es)?[...t.m].filter(([,v])=>v).map(([x,v])=>({n:hname(x),v})):[]},
 letzter:'',letzteFig:null,richtig:null,schaetz:null,spick,
 spion:(i,z)=>SPI.set(G.teams[i].f,{z,k:roh(i)?.k}),gleicheRunde:(i,j)=>{const a=roh(i),b=roh(j);return!!a&&!!b&&a.k!==undefined&&a.k===b.k&&RUND.has(a.art)&&RUND.has(b.art)&&!a.best},
 fx:(z,o)=>th(z).forEach(x=>sende(x,{fx:o})),leute:()=>[...HD].filter(([,d])=>team(d.f)>=0).map(([id,d])=>({id,i:team(d.f),f:d.f,name:d.name||G.teams[team(d.f)].n+(th(team(d.f)).length>1?`, ${hname(id)}`:''),fig:d.fig||null})),gm:()=>{const x=gmId();return x===null?null:hname(x)},einladung,zahl:i=>th(i).length,wach:malt,sieht:i=>[...HD.values()].some(d=>ziel(d)===i),name:hname,fehlt,
 // Läuft die Zeit ab, zählt der häufigste Tipp im Team, bei Gleichstand der erste
 tippen:i=>{const g=roh(i),t=tipps.get(G.teams[i].f);return g&&t&&t.k===g.k&&t.m.size&&['abcd','liste','wette'].includes(g.art)?{t:g.art,k:g.k,v:mehrheit(t.m.values()),e:t.e??g.e}:null},
 wer:i=>th(i).length>1?hname(spielt(i)):'',ctl:()=>ctl(),alle:()=>G.teams.length>0&&G.teams.every((_,i)=>da(i)),da,neu,regeln:s=>H.alle()&&(s.id!=='euch'||H.leute().length>2)?RG[s.id]:null,
 // Finale: Vorschlag anhand der getippten Antwort, entschieden wird am PC oder per Fernbedienung
 urteil(a,w){const el=$$('.vote').at(-1);if(!el)return;el.dataset.nurhost=1;neu();if(!w)return;G.teams.forEach((t,i)=>{const x=(w[t.f]||'').trim(),v=$$('.vt',el)[i],p=document.createElement('p');p.className='getippt';p.textContent=x?`«${x}»`:'keine Antwort';v.prepend(p);$(`[data-t="${i}"][data-o="${passt(x,a)?0:1}"]`,el)?.click()});add('<p class="fact">Vorschlag der Show. Korrigiert, was nicht stimmt, dann verteilt die Punkte.</p>')}};
const norm=s=>s.toLowerCase().replace(/ß/g,'ss').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\b(der|die|das|den|dem|ein|eine|einen|the|a|an|le|la|les|il)\b/g,' ').replace(/[^a-z0-9]+/g,' ').trim();
function abstand(a,b){let v=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(n[j-1]+1,v[j]+1,v[j-1]+(a[i-1]!==b[j-1]));v=n}return v[b.length]}
function passt(x,a){const n=norm(x);if(!n)return false;const t=[a,a.replace(/\(.*?\)/g,''),...a.split(/\s*(?:\/|,|\boder\b|\(|\))\s*/)].map(norm).filter(Boolean);return t.some(z=>{if(z===n||z.replace(/ /g,'')===n.replace(/ /g,''))return true;if(/^\d+$/.test(z)||/^\d+$/.test(n))return false;if(n.length>=4&&(` ${z} `.includes(` ${n} `)||` ${n} `.includes(` ${z} `)))return true;return z.length>=5&&abstand(z,n)<=(z.length>8?2:1)})}
H.passt=passt;
const txt=e=>{if(!e)return'';if(!e.firstElementChild)return e.textContent.replace(/\s+/g,' ').trim();const c=e.cloneNode(true);c.querySelectorAll('kbd,svg').forEach(x=>x.remove());return c.textContent.replace(/\s+/g,' ').trim()};
const frage=()=>txt($('#stage .q:not([aria-label])')).slice(0,260);
const kat=c=>{const s=c.querySelector('span').cloneNode(true);s.querySelector('small')?.remove();return txt(s)};
const EING=/^(Auflösen|Abstimmen|Joker stehen|Wetten schliessen|Schätzungen stehen|Stimmt so|Einsätze stehen|Angriff!|Punkte verteilen)$/,eing=()=>ctlEl().some(b=>EING.test(txt(b)));
const letztes=s=>$$('#ein '+s).at(-1);
// Was sieht Team i gerade auf dem Handy?
function roh(i,id){const f=G.teams[i].f,on=!!tm(i)?.classList.contains('on'),mehr=th(i).length>1,ich=()=>!mehr||id===undefined||spielt(i)===id,wer=()=>hname(spielt(i));
 if(Verzug.misst)return{art:'buzz',k:'takt',spiel:1,l:'Jetzt!',s:'Tippt genau dann, wenn der Ball am Fernseher den Boden berührt.'};
 if(offen())return{art:'pause'};
 if(G.phase==='start')return{art:'lobby',setup:!!$('.setup')};
 if(G.phase==='ende')return{art:'ende'};
 // Jemand hat gebuzzert: laut antworten, dann steht die Lösung nur auf dem Handy dieses Teams
 if(H.laut){const l=H.laut;return l.t===i?{art:'laut',k:'l'+l.s,s:l.s,a:l.s>1?l.a:'',p:l.p||''}:{art:'schau',t:`${G.teams[l.t].n} ${l.s>1?'schaut nach':'antwortet'}`,s:l.s>1?'Falsch? Dann könnt ihr gleich nochmals buzzern.':'Hört gut zu!'}}
 if(H.spiel){const s=H.spiel.feld(i,id);if(s)return H.spiel.solo&&s.art!=='schau'&&!ich()?{art:'schau',t:`${wer()} spielt für euch`,s:'Helft mit und ruft, was ihr gesehen habt!'}:s}
 if(H.geheim){const g=H.geheim;if(g.t===i&&!ich())return{art:'schau',t:`${wer()} ${g.no?'erklärt':'spielt vor'}`,s:g.raten?'Die anderen Teams raten. Verratet nichts!':'Ihr ratet. Ruft laut, was es sein könnte!'};if(g.t===i)return{art:'geheim',du:mehr,k:'g'+g.k,lohn:H.lohn?.z,w:g.w,no:g.no||[],ctl:ctl()};if(g.nb===i)return{art:'schau',t:'Ihr ratet mit!',s:`Pro Begriff bekommt ihr die Hälfte. Ruft laut, was ${G.teams[g.t].n} meint.`};if(g.no)return{art:'waechter',k:'w'+g.k,w:g.w,no:g.no,ctl:ctl().filter(c=>c.c==='no'),wer:G.teams[g.t].n};if(!g.raten)return{art:'schau',t:`${G.teams[g.t].n} ist dran`}}
 if(H.solo===i&&mehr)return ich()?{art:'dran',t:'Du bist dran!',s:'Gleich steht der Begriff nur auf deinem Handy.'}:{art:'schau',t:`${wer()} ist dran`,s:'Ihr dürft gleich raten.'};
 if(H.text)return{art:'text',k:'t'+H.text.k,q:frage(),ab:ab.has(f),wir:geschickt(f,id)};
 if(DR.size){const p=$('#stage .pads')&&tm(i);if((p||frageLive&&opt('einb'))&&!ich())return{art:'schau',t:p?`${wer()} spielt für euch`:`${wer()} buzzert für euch`,s:p?'Anfeuern! Nächstes Mal ist jemand anderes dran.':'Helft beim Raten! Nächstes Mal ist jemand anderes dran.'};return{art:lenkAn&&p?'lenk':'buzz',k:p?'pad':'buzz',spiel:!!p,aus:tm(i)?.classList.contains('off')||!!p?.classList.contains('done'),s:p?txt($('.pv',p)):$('#stage .wiese')?'Erst drücken, wenn jemand auftaucht!':$('#stage .bahn')?'Hämmert, was das Zeug hält!':tm(i)?.classList.contains('off')?'Ihr habt schon geraten. Jetzt sind die anderen dran.':'Drückt, sobald ihr es wisst. Dann laut antworten.'+(H.lohn?` Jetzt gibt es ${H.lohn.p} Punkte.`:'')}}
 if(mehr&&$('#stage .pads'))return ich()?{art:'schau',t:'Du spielst für euer Team!',s:'Schau auf den Fernseher, der Daumen bleibt hier.'}:{art:'schau',t:`${wer()} spielt für euch`,s:'Anfeuern! Nächstes Mal ist jemand anderes dran.'};
 // Das gewählte Feld der Wand: Kategorie und Punkte auch am Handy, dann sind alle bereit
 const wz=$('.wzeig');if(wz)return{art:'schau',t:txt($('h2',wz)),s:`${wz.classList.contains('dj')?'Doppel-Jeton! ':''}${txt($$('.wz-p b',wz).at(-1))} Punkte. Finger auf den Buzzer!`};
 const wa=$('.wand');if(wa)return on?{art:'wand',k:'w'+kid(wa),c:$$('.c',wa).map((c,x)=>({n:kat(c),l:$$(`[data-f^="${x}-"]`,wa).map(b=>({f:b.dataset.f,p:txt(b),z:b.disabled}))}))}:{art:'schau',t:'Ein anderes Team wählt',s:'Danach dürfen alle buzzern.'};
 const ki=$('.kisten');if(ki&&(ki.querySelector('button:enabled')))return on?{art:'kisten',k:'k'+kid(ki),l:$$('button',ki).map(b=>b.disabled),s:txt($('#lt')),topf:txt($('#tp')),ctl:ctl()}:{art:'schau',t:'Ein anderes Team öffnet Kisten'};
 const w18=$('.wahl18');if(w18)return on?{art:'karten',k:'c'+kid(w18),l:$$('[data-f]',w18).map(b=>({f:b.dataset.f,t:txt(b.children[0]),p:txt(b.children[1])}))}:{art:'schau',t:'Ein anderes Team wählt eine Karte'};
 const es=letztes('.est');if(es&&eing()){const k='e'+kid(es),inp=[...es.querySelectorAll('input')].find(x=>x.id.slice(1)===String(i)||x.id==='er'+i);
  if(inp?.dataset.z)return{art:'zaehl',k,q:frage(),t:inp.dataset.z,v:+inp.value||0,ab:ab.has(f)};
  if(inp){const r=inp.type==='range';return{art:r?'regler':'zahl',k,q:r?txt($('#stage h2')):frage()||txt($('#stage .pts')),max:r?+inp.max:0,v:inp.value,e:txt($('#stage .fact b')).replace(/\.$/,''),ab:ab.has(f),wir:r?'':geschickt(f,id)}}
  const stk=es.querySelector(`.te[data-i="${i}"] .stk`);if(stk)return{art:'wahl',k,q:stk.dataset.q||'Euer Einsatz',l:[...stk.children].map(txt),v:[...stk.children].findIndex(b=>b.getAttribute('aria-pressed')==='true'),best:1,ab:ab.has(f)}}
 const vo=letztes('.vote');if(vo&&!vo.dataset.nurhost&&eing()){const k='v'+kid(vo),o=$$(`[data-t="${i}"][data-o]`,vo);if(o.length){const an=$$('.ant div');return{art:'wahl',k,q:frage()||txt($('#stage h3')||$('#stage h2')),zu:o.map(b=>b.disabled?1:0),l:o.map((b,j)=>an[j]?txt($('b',an[j]))+'  '+txt(an[j]).slice(txt($('b',an[j])).length).trim():txt(b)),v:o.findIndex(b=>b.getAttribute('aria-pressed')==='true'),ab:ab.has(f)}}}
 if($('#stage .hub'))return{art:'studio',jb:opt('jwann')==='rad'&&!$('#stage .gleich')?1:0,jk:$('#stage .jks')?MULT.filter(x=>G.teams[i].jk?.[x]).map(x=>G.teams[i].jk[x]>1?`${G.teams[i].jk[x]} mal ×${x}`:'×'+x).join(', '):'',s:txt($('#stage .gleich h2'))};
 {const v=miniVorspann();if(v)return{art:'schau',t:v.n,s:'',l:v.r}}
 // Vorspann: Die Regeln stehen auch auf dem Handy, dann muss niemand vom Sofa aus Kleingedrucktes lesen
 const vs=$('#stage .intro ul,#stage .klist');if(vs){const l=$$('li',vs).map(txt);return on?{art:'dran',t:'Ihr seid dran!',s:'',l}:{art:'schau',t:txt($('#stage .intro h2,#stage .krone h2')),s:'',l}}
 if(on&&$('#stage .reveal,#stage .bumm,#stage .topl'))return{art:'schau',t:'Schaut auf den Fernseher',s:'Dort steht, wie es ausgegangen ist.'};
 if(on)return{art:'dran',t:'Ihr seid dran!',s:'Was zu tun ist, steht am Fernseher.'};
 return{art:'schau',t:'Schaut auf den Fernseher'}}
const geschickt=(f,id)=>{const x=abVon.get(f);return x&&x.id!==id&&HD.has(x.id)?`${hname(x.id)} hat «${x.v}» für euch abgeschickt. Ihr könnt noch ändern.`:''};
const ctlEl=()=>$$('#ctl button').filter(b=>!b.hidden);
const ctl=()=>ctlEl().map((b,n)=>({n,l:txt(b),c:/\bok\b/.test(b.className)?'ok':/\bno\b/.test(b.className)?'no':/\bp\b/.test(b.className)?'p':'',z:b.disabled}));
// Alles, was der Game Master gerade antippen kann. g: Gruppe, t: Team, zu dem der Knopf gehört
function fern(){const l=[],art=b=>/\bok\b/.test(b.className)?'ok':/\bno\b/.test(b.className)?'no':/\bp\b/.test(b.className)?'p':'',zu=(b,g,t,c,f)=>l.push({b,g,l:t||txt(b),c:c||'',z:!!b.disabled,t:f}),an=b=>b.getAttribute('aria-pressed')==='true'?'an':'';
 if(offen()){$$('#over [data-a]').forEach(b=>zu(b,'dialog','',art(b)));return l}
 ctlEl().filter(b=>!['zur','wei'].includes(b.id)).forEach(b=>zu(b,'haupt','',art(b)));
 if(G.phase==='start'){const n=$('#neu');if(n)zu(n,'haupt','','p');const f=$('#fort');if(f)zu(f,'haupt');return l}
 const tf=b=>G.teams[b.dataset.t]?.f;
 $$('#ein .vote[data-nurhost] [data-o]').forEach(b=>zu(b,'wert','',an(b),tf(b)));
 $$('#ein .vote button[data-t]:not([data-o]):not([data-n])').forEach(b=>zu(b,'wahl',G.teams[b.dataset.t].n,an(b),tf(b)));
 $$('#stage .stufe button').forEach(b=>zu(b,'mehr',txt(b),an(b)));
 $$('#stage .left [data-m]').forEach(b=>zu(b,'spiele'));
 $$('#stage .stat [data-st]').forEach(b=>zu(b,'mehr',txt(b.querySelector('b'))));
 return l}
// Was der Game Master sonst noch wissen muss
function regie(d){const o=offen()?$('#over .card'):null,q=o?null:$('#stage .q:not([aria-label])')||$('#stage #tx')||$('#stage .q'),r=/Runde (\d+) von (\d+)/.exec(txt($('#where'))),laeuft=!$('#bSkip').hidden;
 return{ph:G.phase,ti:txt(o?$('h2',o):$('#stage .home h1,#stage h2,#stage h1,#stage h3')).slice(0,90),q:(o?txt($('p',o)):txt(q)).slice(0,220),lo:o?'':(H.laut?.a&&d.f==null&&d.fuer==null?String(H.laut.a):txt($('#stage .reveal .ans'))).slice(0,90),bz:txt($('#stage .buzzed')),ton:[Ton.m,Ton.s,Stimme.da?Stimme.an:null],ed:modus,lk:look,
  spiel:laeuft?aktuell.n:'',noch:!!(laeuft&&r&&+r[1]<+r[2]&&!schlussNach),nach:schlussNach,fin:aktuell.n==='Finale',pkt:G.teams.map(t=>t.p||0),ohne:G.teams.filter((t,i)=>!da(i)).map(t=>t.f),fuer:d.fuer??null,ew:!!evWunsch,opt:Object.fromEntries(Object.keys(OPT0).map(k=>[k,opt(k)])),
  setup:G.phase==='start'&&$('.setup')?{la:G.laenge,zt:zeiten(),stil:stilJetzt(),sp:liste().map(s=>[s.id,sp(s.id).n,G[mk()].includes(s.id)?1:0,s.mini?1:0])}:null}}
function neu(){if(!timer)timer=setTimeout(schub,25)}
const sende=(an,m)=>an==='probe'?H.gastRein?.(m):ws?.readyState===1&&ws.send(JSON.stringify({an,m}));
function schub(){timer=0;
 figNeu();G.teams.forEach((t,i)=>{if(solo[t.f]&&!braucht(i))solo[t.f].an=false});
 const sk=$('#bSkip').hidden?'':aktuell.n;if(sk!==haltK){haltK=sk;halt.clear()}for(const x of halt)if(!HD.has(x))halt.delete(x);
 // Ist ein Handy weg, reichen vielleicht die Stimmen der anderen. Zehn Sekunden Geduld, falls nur kurz das WLAN hustet
 if(HD.size<hdZahl)haltAb=performance.now()+10000;hdZahl=HD.size;if(haltAb&&performance.now()>haltAb){haltAb=0;if(sk&&halt.size&&halt.size>=noetig()){toast('Die Mehrheit will weiter');beenden()}}
 // Neue Eingaberunde: Häkchen löschen
 const e=H.text?'t'+H.text.k:(()=>{const v=letztes('.vote:not([data-nurhost])'),s=letztes('.est'),x=v||s;return x?kid(x):null})();if(e!==abK){abK=e;ab.clear();abVon.clear();entw.clear();if(autoT){autoT();autoT=0}}
 const zeichen=(el,i)=>{const h=ab.has(G.teams[i]?.f);if(el&&el.classList.contains('ab')!==h)el.classList.toggle('ab',h);el?.classList.toggle('amhandy',da(i));if(h)tm(i)?.classList.add('ok')};
 $$('#ein .te,#ein .vote:not([data-nurhost]) .vt').forEach(el=>zeichen(el,+el.dataset.i));$$('#hud .tm').forEach((e,i)=>e.classList.toggle('ph',da(i)));
 const b=$('#bHandy'),n=HD.size;if(b){const s=n?`Handys (${n})`:'Handys';if(b.textContent!==s)b.textContent=s}if(offenQR)liste2();
 fernL=gmId()===null?[]:fern();const fl=fernL.map(({l,c,z,g,t},i)=>({n:i,l,c,z,g,t})),gm=gmId(),gn=gm===null?null:hname(gm),r=G.phase==='start'?[]:rang();
 for(const[id,d]of HD){const i=ziel(d),T=G.teams[i];const m={m:heiss?'heiss':gam?'gaming':'normal',lk:lookJetzt(),gm:gn,teams:G.teams.map((t,j)=>({f:t.f,n:t.n,c:FARBEN[t.f][0],ci:FARBEN[t.f][1],da:[...HD].filter(([x,y])=>x!==id&&y.f===t.f).length})),ich:i<0?null:{f:T.f,p:regel.dunkel?'???':num(T.p||0),fl:T.fx?.fluch||'',pl:r.length&&!regel.dunkel?1+G.teams.filter(t=>t.p>G.teams[i].p).length:0,x2:malX(i)>1?malX(i):0,roh:regel.dunkel?0:T.p||0,n:d.fuer!=null&&T.f===d.fuer?'Ihr spielt für dieses Team':d.name||''},tasche:i>=0&&opt('items')&&G.phase==='show'?(T.it||[]).map(k=>({k,g:itemGrund(i,k),z:ITEMS[k].art==='du'?ziele(i,k).map(j=>G.teams[j].f):null})):null,stop:sk&&i>=0?{n:halt.size,g:noetig(),du:halt.has(id),was:sk}:null,wo:txt($('#where')),knapp:!!(uhrAkt?.laeuft&&uhrAkt.rest<=10&&uhrAkt.rest>0&&!H.spiel?.kurz&&!H.laut),cd:cdAkt?.rest()||0,fluche:i<0?[]:G.teams.filter((t,j)=>j!==i&&t.fx?.fluch).map(t=>({f:t.f,n:t.n,t:t.fx.fluch})),feld:i<0?null:feld(i,id),fern:d.gm?fl:null,regie:d.gm?regie(d):null};
  m.probe=probeFuer(id,noetig());
  itemStand(m,i);
  const s=JSON.stringify(m);if(s!==d.zuletzt){d.zuletzt=s;const k=lookJetzt()+T?.f;if(d.bild!==k&&i>=0){d.bild=k;m.bild=chip(T.f)}sende(id,m)}
  // Kommt ein Handy erst später dazu, bekommt es die angefangene Zeichnung
  if(m.feld?.art==='malen'&&d.mk!==m.feld.k+m.feld.w){d.mk=m.feld.k+m.feld.w;const l=H.spiel?.blatt?.(i);if(l?.length)sende(id,{st:{k:m.feld.k,alles:l}})}}
 }
// Sind alle fertig, geht es von allein weiter
function fertig(i){ab.add(G.teams[i].f);S.klick();neu();pruefFertig()}
// Teams am PC zählen als fertig, sobald sie gewählt oder ihre Zahl abgegeben haben
function pruefFertig(){if(autoT&&cdAkt===autoT)return;const k=abK,es=letztes('.est'),vo=letztes('.vote:not([data-nurhost])');const wer=!H.text&&vo?G.teams.map((_,j)=>j).filter(j=>$(`[data-t="${j}"]`,vo)):H.text||!es?G.teams.map((_,j)=>j):G.teams.map((_,j)=>j).filter(j=>es.querySelector(`#e${j},#s${j},#h${j},#w${j},#er${j},.te[data-i="${j}"] .stk`));
 const pc=j=>!da(j)&&(vo?!!$(`[data-t="${j}"][aria-pressed=true]`,vo):!!es&&[...es.querySelectorAll('input')].some(x=>x.id.slice(1)===String(j)&&x.value&&x.dataset.pc));
 if((H.text||(vo||es)&&eing())&&wer.every(j=>ab.has(G.teams[j].f)||pc(j)))autoT=countdown(vo?.dataset.flott?1:3,()=>{autoT=0;if(abK!==k)return;const b=$('#ctl .p');if(b&&!b.disabled)b.click()})}
const knopf=(l,t)=>{const b=ctlEl()[l];if(b&&!b.disabled&&txt(b)===t)b.click()};
function nachricht(id,m){const d=HD.get(id);if(!d||!m||typeof m!=='object')return;
 if(m.t==='team'){const i=team(m.f);if(m.f===null||Number.isInteger(m.f)&&FARBEN[m.f]){d.f=m.f;d.name=String(m.n||'').replace(/\s+/g,' ').trim().slice(0,14);if(Array.isArray(m.z))d.fig=figOk(m.z);d.fuer=null;d.mk='';d.bild=null;d.zuletzt='';if(i>=0)S.buzz(i)}return neu()}
 if(m.t==='fig'){d.fig=figOk(m.z);figNeu();return neu()}
 // Game Master: Es gibt immer nur einen. auto heisst, das Handy meldet sich nach einem Unterbruch zurück
 if(m.t==='gm'){const alt=gmId();if(m.an&&m.auto&&alt!==null&&alt!==id)return neu();if(m.an){for(const x of HD.values())x.gm=false;if(typeof m.n==='string'&&m.n.trim()&&!d.name)d.name=m.n.trim().slice(0,14)}d.gm=!!m.an;if(!m.an)d.fuer=null;if(!m.auto){toast(m.an?`${hname(id)} ist jetzt Game Master`:'Game Master hat abgegeben');if(m.an)S.auf()}if(G.phase==='start')setupMal?.();return neu()}
 if(d.gm){d.tat=performance.now();d.aus=0;
  if(m.t==='set')return setze(String(m.k),m.v);
  if(PR.an&&['pkt','geb'].includes(m.t)){toast('In der Proberunde zählt nichts, bitte danach');return neu()}
  if(m.t==='pkt'){const i=team(m.f),p=Math.max(-5000,Math.min(5000,Math.round(+m.d||0)));if(i>=0&&p&&G.phase!=='start'){punkte(i,p,{ohneJ:1});toast(`Game Master: ${p>0?'+':'−'}${Math.abs(p)} für ${G.teams[i].n}`)}return neu()}
  if(m.t==='ton'){({m:$('#bMus'),s:$('#bSnd'),st:$('#bStim')})[m.k]?.click();return neu()}
  if(m.t==='ed'&&['normal','heiss'].includes(m.v)&&m.v!==modus){klickModus(m.v);return neu()}
  if(m.t==='look'&&LOOKS[m.v]&&!heiss){lookUm(m.v);return neu()}
  if(m.t==='regeln'){if(offen())zu();else if(!$('#bRules').hidden)$('#bRules').click();return neu()}
  if(m.t==='fuer'){d.fuer=m.f==null||team(m.f)<0?null:m.f;d.zuletzt='';return neu()}
  if(m.t==='ev'){evWunsch=evWunsch?null:m.k&&EREIG[m.k]?m.k:true;return neu()}
  if(m.t==='geb'){const i=team(m.f);if(i>=0&&opt('items')&&G.phase==='show'){const l=gibItem(i);if(l.length){toast(`${G.teams[i].n} bekommt ${ITEMS[l[0]].i} ${ITEMS[l[0]].n}`);S.ding()}}return}
  if(m.t==='ende'&&!$('#bSkip').hidden){if(offen())zu();if(m.v==='nach'){schlussNach=!schlussNach;$('#bSkip').classList.toggle('bald',schlussNach);toast(schlussNach?'Nach dieser Runde ist Schluss':'Es geht doch weiter');return neu()}if(m.v==='show'&&aktuell.n!=='Finale')showEnde=true;toast(`Game Master beendet «${aktuell.n}»`);halt.clear();abbruch();return neu()}}
 if(m.t==='f'&&d.gm){const x=fern()[m.n];if(x&&x.l===m.l&&!x.z){x.b.click();neu()}return}
 if(m.t==='probe')return probeWunsch(id,hname(id),!!d.gm,noetig());
 const i=ziel(d);if(i<0)return;const F=G.teams[i].f;d.tat=performance.now();d.aus=0;const mehr=th(i).length>1;
 if(m.t==='fxaus')return angriffAus(i);
 if(m.t==='b'&&Verzug.misst){S.tick();return Verzug.misst(id,Verzug.netz(id,m.z))}
 if(m.t==='item'){const j=m.z==null?null:team(m.z);if(typeof m.id==='string'&&ITEMS[m.id])einsetzen(i,m.id,j,d.name);return neu()}
 if(m.t==='erw'){erwischt(i,team(m.f));return neu()}
 if(H.laut&&m.t==='laut'){if(i===H.laut.t)H.laut.an(m.v);return neu()}
 if(eisig(i)&&m.t!=='emo'&&m.t!=='stopp')return;
 if(m.t==='stopp'){if($('#bSkip').hidden)return;halt.has(id)?halt.delete(id):halt.add(id);const g=noetig();if(halt.size>=g){toast(`Abgestimmt: «${aktuell.n}» ist zu Ende`);beenden()}else if(halt.has(id))toast(`${d.name||G.teams[i].n} will aufhören, ${halt.size} von ${g} Stimmen`);return neu()}
 if(m.t==='name'&&G.phase==='start'){const n=String(m.n||'').replace(/\s+/g,' ').trim().slice(0,18);if(n)setze('name',{f:F,n});return}
 // Zuschauende Teams schicken Emojis auf den Fernseher
 if(m.t==='emo'){const e=EMO[m.v],j=performance.now();if(e&&j-(d.emo||0)>260){d.emo=j;fxEmoji(e,i)}return}
 if(offen())return;
 if(m.t==='b'){if(mehr&&($('#stage .pads')||frageLive&&opt('einb'))&&id!==spielt(i))return;H.letzter=mehr?hname(id):'';H.letzteFig=mehr?d.fig:null;const q={id,netz:Verzug.netz(id,m.z),seite:m.v===-1||m.v===1?m.v:0};for(const c of[...DR])c(i,q);H.letzter='';H.letzteFig=null;return}
 const f=feld(i,id);
 if(m.k!==undefined&&m.k!==f.k)return;
 if((f.art==='text'||f.art==='zahl')&&m.t===f.art&&!f.einzeln){topf(ideen,F,f.k).m.set(id,String(m.v||'').trim().slice(0,60));neu()}
 if(f.viele){if(['abcd','liste','wahl','wette'].includes(m.t))m={...m,t:'tipp'};const t=topf(tipps,F,f.k);
  if(m.t==='tipp'){if(f.art==='wette'&&(f.es||[]).includes(m.e)&&m.v===undefined){t.e=m.e;if(f.v>=0)festlegen(i,f,f.v,id);return neu()}
   if(!Number.isInteger(m.v)||!f.l?.[m.v]||f.l[m.v].z||(f.v>=0&&['abcd','liste'].includes(f.art)))return;
   if(f.art==='verteil'){t.m.get(id)===m.v?t.m.delete(id):t.m.set(id,m.v);return neu()}
   t.m.set(id,m.v);const v=einig(i,t);if(v!==undefined)festlegen(i,f,v,id);
   // Noch uneinig: Der häufigste Tipp gilt schon als Zwischenstand, falls am Fernseher aufgelöst wird
   else if(f.art==='wahl'&&!ab.has(F)){const b=$$(`[data-t="${i}"][data-o]`,letztes('.vote'))[mehrheit(t.m.values())];b?.closest('.vt').classList.add('verdeckt');b?.click()}
   const streit=v===undefined&&new Set(t.m.values()).size>1;tm(i)?.classList.toggle('uneinig',streit);return neu()}
  if(m.t==='fix'){const v=t.m.get(id);if(v!==undefined)festlegen(i,f,v,id);return neu()}}
 if(m.t==='ctl'&&f.ctl){const c=f.ctl.find(c=>c.n===m.n&&c.l===m.l);if(c)knopf(m.n,m.l);return neu()}
 if(f.sp){if(f.art==='malen'&&m.t==='mal'&&mehr&&!m.fer&&!m.tausch){const s={k:m.k,v:id};if(m.leer)s.leer=1;else if(m.zur)s.zur=1;else s.s=m.s;for(const x of th(i))if(x!==id)sende(x,{st:s})}H.spiel?.an(i,m,id);if(m.t!=='mal'||m.fer||m.tausch)neu();return}
 if(m.t==='text'&&f.art==='text'){const v=String(m.v||'').slice(0,80);if(m.ab){H.text.w[F]=v;abVon.set(F,{id,v});fertig(i)}else if(!mehr||abVon.get(F)?.id===id)H.text.w[F]=v;else if(!ab.has(F)){const e=entw.get(F)||new Map();entw.set(F,e);e.set(id,v);H.text.w[F]=[...e.values()].sort((a,b)=>b.length-a.length)[0]}return}
 if(m.t==='zahl'&&f.art==='zahl'){if(mehr&&!m.ab&&ab.has(F)&&abVon.get(F)?.id!==id)return;if(m.ab)abVon.set(F,{id,v:String(m.v||'').slice(0,24)});const e=[...letztes('.est').querySelectorAll('input')].find(x=>x.id.slice(1)===String(i));if(e){e.value=String(m.v||'').slice(0,24);e.classList.add('geheim');if(m.ab)fertig(i)}return}
 if(m.t==='regler'&&f.art==='regler'){const e=$('#er'+i);e.value=+m.v||0;e.dispatchEvent(new Event('input'));if(m.ab)fertig(i);return neu()}
 if(m.t==='wahl'&&f.art==='wahl'){const s=letztes('.est')?.querySelector(`.te[data-i="${i}"] .stk`);const einsatz=s&&!letztes('.vote'),bs=einsatz?[...s.children]:$$(`[data-t="${i}"][data-o]`,letztes('.vote'));const b=bs[m.v];if(!b||b.disabled)return;if(!s)b.closest('.vt').classList.add('verdeckt');b.click();if(m.ab||!s)fertig(i);return neu()}
 if(m.t==='zaehl'&&f.art==='zaehl'){const e=[...letztes('.est').querySelectorAll('input')].find(x=>x.id.slice(1)===String(i));if(!e)return;e.classList.add('geheim');e.value=Math.max(0,Math.min(20,(+e.value||0)+(m.d>0?1:m.d<0?-1:0)));if(m.ab)fertig(i);return neu()}
 if(m.t==='feld'&&['wand','kisten','karten'].includes(f.art)){const b=$$('#stage [data-f]').find(b=>b.dataset.f===String(m.f));if(b&&!b.disabled)b.click();return neu()}}
/* Übersicht mit QR-Code */
const url=()=>{const a=store.get('netz',null);return`http://${netz.includes(a)?a:netz[0]||location.hostname}:${location.port||80}`};
function qr(t){const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+3} ${y+3}h1v1h-1z`;return`<svg viewBox="0 0 ${n+6} ${n+6}" role="img" aria-label="QR-Code für die Handys"><path d="M0 0h${n+6}v${n+6}H0z" fill="#fff"/><path d="${d}" fill="#000" shape-rendering="crispEdges"/></svg>`}
function liste2(){const l=$('#hdl');if(!l){offenQR=false;return}const ohne=[...HD.values()].filter(d=>d.f==null).length;let h=G.teams.map((t,i)=>{const n=th(i).length;return`<li><i style="background:${FARBEN[t.f][0]}"></i><b>${esc(t.n)}</b> ${n?th(i).map(x=>{const d=HD.get(x);return`<span class="pers">${d.fig?figSvg(d.fig,FARBEN[t.f][0]):''}${esc(d.name||hname(x))}${d.gm?' '+sy('regler'):''}</span>`}).join(''):'<em>noch kein Handy</em>'}</li>`}).join('')+(gmId()!==null&&HD.get(gmId()).f==null?`<li><i></i><b>${esc(hname(gmId()))}</b> ${sy('regler')} nur Game Master</li>`:'')+(ohne-(gmId()!==null&&HD.get(gmId()).f==null?1:0)>0?`<li><i></i>${ohne===1?'Ein Handy wählt':ohne+' Handys wählen'} noch ein Team</li>`:'');{const z=G.teams.map((_,i)=>th(i).length),mx=Math.max(0,...z),mn=Math.min(...z);if(mn&&mx-mn>1)h+=`<li class="warn">${sy('waage')} ${esc(G.teams[z.indexOf(mx)].n)} hat ${mx} Handys, ${esc(G.teams[z.indexOf(mn)].n)} ${mn===1?'eines':mn}. Mit ähnlich grossen Teams wird es fairer.</li>`}if(l.dataset.h!==h){l.dataset.h=h;l.innerHTML=h||'<li>Zuerst eine neue Show anlegen, dann erscheinen hier die Teams.</li>'}}
async function zeigQR(){try{netz=(await(await fetch('/info')).json()).adressen}catch(e){}const u=url();ueber(`<h2>Handys verbinden</h2><div class="qrb"><div class="qr">${qr(u)}</div><div><ol><li>Handy ins gleiche WLAN wie dieser PC</li><li>QR-Code mit der Kamera scannen</li><li>Team antippen, Figur basteln, fertig</li><li>Wer mag: «Ich bin Game Master» antippen und alles vom Handy steuern</li></ol><p class="adr">${esc(u.replace('http://',''))}</p><ul id="hdl"></ul></div></div><details><summary>Es klappt nicht?</summary><p>Fragt Windows nach der Firewall, müssen <b>private Netzwerke</b> erlaubt sein. Gäste-WLANs trennen Geräte oft voneinander, nehmt das normale WLAN. VPN auf dem PC ausschalten.</p>${netz.length>1?`<p>Andere Adresse probieren: ${netz.map(a=>`<button class="b kl" data-a="n${esc(a)}">${esc(a)}</button>`).join(' ')}</p>`:''}</details><div class="row"><button class="b p" data-a="zu">Weiter</button></div>`,a=>{if(a==='zu')return zu();store.set('netz',a.slice(1));zeigQR()});offenQR=true;liste2()}
// Rechte Seite der Einrichtung: QR-Code, wer schon da ist und wer Game Master ist
const infoHolen=()=>fetch('/info').then(r=>r.json()).then(j=>{netz=j.adressen;if(G.phase==='start')setupMal?.()}).catch(()=>{});infoHolen();
function einladung(){const u=url(),g=gmId();setTimeout(()=>{offenQR=true;liste2()});return`<h2>Handys verbinden</h2><div class="einl"><div class="qr">${qr(u)}</div><div><p>QR-Code scannen, Team antippen, Figur basteln. Mehrere Handys pro Team sind erlaubt.</p><p class="adr">${esc(u.replace('http://',''))}</p><button class="b kl" onclick="document.querySelector('#bHandy').click()">Es klappt nicht?</button></div></div><ul id="hdl"></ul><p class="gmz ${g===null?'':'da'}">${g===null?sy('regler')+' <b>Game Master ist freiwillig.</b> Wer mag, tippt am Handy auf «Ich bin Game Master» und steuert vom Sofa aus. Sonst geht alles am PC. Hat jedes Team ein Handy, gibt es mehr: Lügen erfinden und ab drei Teams Stille Post.':`${sy('regler')} <b>${esc(hname(g))} ist Game Master</b> und steuert die Show vom Handy.`}</p>`}
const hb=document.createElement('button');hb.id='bHandy';hb.className='ic';hb.textContent='Handys';hb.onclick=zeigQR;$('#bRules').before(hb);
const alt=einrichten;einrichten=function(){alt();neu()};
/* Verbindung zum Server */
function verbinde(){ws=new WebSocket(`ws://${location.host}/ws/show`);let puls;ws.onopen=()=>{HD.clear();puls=setInterval(()=>ws.readyState===1&&ws.send('p'),4000);neu()};
 ws.onmessage=e=>{if(e.data==='p'||e.data==='x')return;const m=JSON.parse(e.data);if(m.ev==='ersetzt'){ws.onclose=null;clearInterval(puls);Ton.schluss();Stimme.still();ueber('<h2>Die Show läuft in einem anderen Fenster</h2><p style="margin-top:.6em">Dieses Fenster hat keine Verbindung mehr zu den Handys.</p><div class="row"><button class="b p" data-a="ja">Hier weiterspielen</button></div>',()=>{darfWeg=true;location.reload()});return}
  // Zeitmessung: ohne n meldet sich das Handy an, mit n antwortet es auf einen Ping
  if(m.m?.t==='po')return m.m.n===undefined?Verzug.melde(m.id,x=>sende(m.id,x)):Verzug.antwort(m.id,m.m);
  if(m.ev==='da'){HD.set(m.id,{f:null,zuletzt:'',gm:false,fuer:null,fig:null,name:'',tat:performance.now()});sende(m.id,{wer:1,stand:STAND})}else if(m.ev==='weg'){Verzug.weg(m.id);const d=HD.get(m.id);HD.delete(m.id);if(d?.gm&&G.phase!=='start')toast(`Game Master ${d.name||''} ist kurz weg. Der PC geht auch.`);const i=d?.f==null?-1:team(d.f);if(i>=0&&!da(i)&&G.phase==='show')toast(`Handy von ${G.teams[i].n} ist weg`);if(i>=0&&th(i).length>1){const x=th(i)[0],g=feld(i,x);if(g.viele&&g.art!=='verteil'&&!(g.v>=0)){const v=einig(i,topf(tipps,d.f,g.k));if(v!==undefined)festlegen(i,g,v,x)}}H.spiel?.pruef?.()}else if(m.m)nachricht(m.id,m.m);neu()};
 ws.onclose=()=>{clearInterval(puls);for(const x of HD.keys())Verzug.weg(x);HD.clear();neu();setTimeout(verbinde,1200)}}
// Hochzählende Punkte gehen die Handys nichts an, sie bekommen gleich den Endstand
new MutationObserver(l=>{if(l.some(m=>!m.target.closest?.('.sc,#clock,.pin,.kl')))neu()}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','disabled','aria-pressed','hidden','data-zu']});
setInterval(neu,1000);verbinde();
// Virtuelles Handy der Probebühne, siehe probe.js
H.gast=f=>{f==null?HD.delete('probe'):HD.set('probe',{f,zuletzt:'',gm:false,fuer:null,fig:null,name:'Du',tat:performance.now()});neu()};H.gastVon=m=>nachricht('probe',m)})();
