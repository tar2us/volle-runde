// Eigene Musik für den Ohrwurm: Songs aus dem Ordner «Musik» neben dem Programm. server.py liefert die Liste und die Dateien, aber nur an diesen PC
const EIGEN={da:false,pfad:'',songs:[],anders:[],ordner:0,kaputt:store.get('musikkaputt',{}),pruft:''};
const EIGENLANG=20,EIGENSTUFEN=[2.5,7,EIGENLANG];// Sekunden: so viel ist höchstens zu hören, und so viel in den drei Stufen

/* Dateinamen lesen: «Interpret - Titel.mp3». Verzeiht Unterstriche, Tracknummern und Zusätze wie «(Official Video)» */
function eigenName(datei){
 let n=datei.normalize('NFC').replace(/\.[^.]+$/,'').replace(/_+/g,' ').replace(/\s*\[[\w-]{11}\]\s*$/,'').replace(/\s+/g,' ').trim();const roh=n;
 const kram=/\b(official|offiziell\w*|video\w*|audio|lyrics?|visuali[sz]er|remaster\w*|explicit|hq|hd|4k|kbps|mv|m\/v)\b/i;
 n=n.replace(/[([{][^()[\]{}]*[)\]}]/g,k=>kram.test(k)?'':k).replace(/\s+/g,' ').trim();
 // «01. », «01 - », «7) », «12. », aber nicht «99 Luftballons», «50 Cent» oder die Band «311 - »
 const trenn=/\s+[-–—]+\s*|\s*[-–—]+\s+/;n=n.replace(/^(?:0\d{1,2}[\s.)-]+|\d{1,2}[.)]\s*[-–—]?\s+)(?=\S)/,'');
 if(/^\d{1,3}\s*[-–—]\s/.test(n)&&n.split(trenn).length>2)n=n.replace(/^\d{1,3}\s*[-–—]\s+/,'');
 let t=n.split(trenn).map(x=>x.trim()).filter(Boolean);
 // «Queen-Bohemian Rhapsody»: nur ein Strich, und dahinter mehrere Wörter
 if(t.length===1&&/^[^-]{2,}-[^-]*\S\s\S[^-]*$/.test(t[0]))t=t[0].split('-');
 if(t.length>2)t=[t[0],...t.slice(1).filter((x,i)=>!(i&&kram.test(x)))];
 // «Interpret - Album - 03 - Titel»
 const nr=t.findIndex((x,i)=>i&&i<t.length-1&&/^\d{1,2}$/.test(x));if(nr>0)t=[t[0],...t.slice(nr+1)];
 return t.length>1?{ti:t.slice(1).join(' - '),ko:t[0]}:{ti:t[0]||roh||datei,ko:''}}
const eigenKenn=s=>String(s).toLowerCase().normalize('NFD').replace(/\([^)]*\)|[^a-z0-9]+/g,'');

/* Liste holen. Ohne Server, zum Beispiel wenn jemand index.html direkt öffnet, bleibt sie leer */
async function eigenListe(){
 const halt=new AbortController(),t=setTimeout(()=>halt.abort(),4000);
 try{const a=await fetch('/musik',{signal:halt.signal,cache:'no-store'});if(!a.ok)throw 0;const l=await a.json();
  Object.assign(EIGEN,{da:l.da,pfad:l.pfad,anders:l.anders,ordner:l.ordner,songs:l.songs.map(s=>({...s,...eigenName(s.d)}))});
  // Wurde die Datei ersetzt oder gelöscht, gilt das alte Urteil nicht mehr
  for(const[d,k]of Object.entries(EIGEN.kaputt))if(!l.songs.some(s=>s.d===d&&s.g===k.g))delete EIGEN.kaputt[d];
  store.set('musikkaputt',EIGEN.kaputt)}
 catch(e){Object.assign(EIGEN,{da:false,songs:[],anders:[],ordner:0})}
 clearTimeout(t);return EIGEN}
const eigenGute=()=>EIGEN.songs.filter(s=>!EIGEN.kaputt[s.d]);

/* Einen Song vorbereiten: Anfang laden, entschlüsseln, Stille überspringen, Lautstärke messen.
   Behalten wird nur der Ausschnitt, denn ein ganzer Song braucht rund 90 MB Speicher */
const EIGENVOR=4e6,EIGENGANZ=25e6;// Bytes: zuerst nur der Anfang. Reicht der nicht, die ganze Datei, wenn sie nicht riesig ist
async function eigenLade(s){
 const halt=new AbortController(),t=setTimeout(()=>halt.abort(),20000),weg='/musik/'+encodeURIComponent(s.d);
 const hole=async(kopf)=>{const a=await fetch(weg,{signal:halt.signal,cache:'no-store',headers:kopf});if(!a.ok)throw Error('weg');return a.arrayBuffer()};
 // Ein Rechner im Hintergrund entschlüsselt auch dann, wenn der Ton noch nicht freigegeben ist
 const lies=b=>new OfflineAudioContext(2,1,44100).decodeAudioData(b);
 const aus=grund=>{EIGEN.kaputt[s.d]={g:s.g,w:grund};store.set('musikkaputt',EIGEN.kaputt);return null};
 try{
  if(!s.g)return aus('Die Datei ist leer');
  const teil=s.g>EIGENVOR;let b=null,m=null;
  try{b=await lies(await hole(teil?{Range:`bytes=0-${EIGENVOR-1}`}:{}));m=eigenMiss(b)}catch(e){if(halt.signal.aborted||e?.message==='weg'||e instanceof TypeError)throw e}
  if(teil&&(!m||b.duration-m.von<EIGENLANG)){
   if(s.g>EIGENGANZ){if(!m)return aus(b?'Am Anfang ist zu lange Stille':'Nicht lesbar und zu gross, um sie ganz zu laden')}
   else{const g=await hole({});try{b=await lies(g)}catch(e){return aus('Nicht lesbar. Vielleicht kopiergeschützt oder beschädigt')}m=eigenMiss(b)}}
  if(!b)return aus('Nicht lesbar. Vielleicht kopiergeschützt oder beschädigt');
  if(!m)return aus('Darin ist nur Stille');
  if(m.lang<1)return aus('Kürzer als eine Sekunde');
  const r=b.sampleRate,n=Math.floor(m.lang*r),k=Math.min(2,b.numberOfChannels),stueck=new AudioBuffer({length:n,numberOfChannels:k,sampleRate:r});
  for(let c=0;c<k;c++)stueck.copyToChannel(b.getChannelData(c).subarray(m.von*r|0,(m.von*r|0)+n),c);
  if(EIGEN.kaputt[s.d]){delete EIGEN.kaputt[s.d];store.set('musikkaputt',EIGEN.kaputt)}
  return{...s,stueck,laut:m.laut,wellen:m.wellen}}
 // Kam die Datei nicht an, ist sie nicht unbedingt kaputt. Sie fällt nur dieses Mal weg
 catch(e){return null}
 finally{clearTimeout(t)}}
const EIGENTAKT=.05;// Sekunden pro Messfenster
function eigenMiss(b){
 const r=b.sampleRate,w=Math.round(r*EIGENTAKT),k=Math.min(2,b.numberOfChannels),D=[...Array(k)].map((_,c)=>b.getChannelData(c)),n=Math.floor(b.length/w),e=new Float32Array(n);
 for(let i=0;i<n;i++){let q=0;for(const d of D)for(let j=i*w,z=j+w;j<z;j++)q+=d[j]*d[j];e[i]=Math.sqrt(q/w/k)}
 const top=[...e].sort((x,y)=>x-y)[Math.floor(n*.95)]||0;if(top<.002)return null;
 // Los geht es, sobald drei Fenster hintereinander deutlich zu hören sind. Ein einzelner Knackser zählt nicht
 const ab=Math.max(.002,top*.08);let i=0;while(i<n-3&&!(e[i]>ab&&e[i+1]>ab&&e[i+2]>ab))i++;if(i>=n-3)i=Math.max(0,e.findIndex(x=>x>ab));
 const von=Math.max(0,i*EIGENTAKT-.03),lang=Math.min(EIGENLANG,b.duration-von),teil=[...e.slice(i,i+Math.ceil(lang/EIGENTAKT))],hell=teil.filter(x=>x>ab*.5);
 // Gleich laut wie die nachgespielten Melodien, aber nie übersteuert
 const mittel=Math.sqrt(hell.reduce((s,x)=>s+x*x,0)/Math.max(1,hell.length));let spitze=.001;
 for(const d of D)for(let j=von*r|0,z=Math.min(d.length,j+lang*r|0);j<z;j++){const x=Math.abs(d[j]);if(x>spitze)spitze=x}
 const gross=Math.max(...teil,.001);return{von,lang,laut:Math.min(8,.17/Math.max(.001,mittel),.95/spitze),wellen:teil.map(x=>x/gross)}}

/* Auswahl für ein Spiel. Kein Song kommt zweimal, bevor nicht alle dran waren */
const WEIHLIED=/^(Jingle Bells|Stille Nacht|Last Christmas)$/;
function nachgespielte(n,ohne=[]){
 const zu=new Set(ohne.map(s=>eigenKenn(s.ti))),xmas=new Date().getMonth()===11||Math.random()<.2;let wei=0;
 // Weihnachtslieder: höchstens eines pro Spiel, und ausserhalb vom Dezember nur ab und zu
 const da=l=>!zu.has(eigenKenn(l[0])),k='lieder',war=new Set(used[(ih()?'h_':ig()?'g_':'')+k]||[]),neu=(ih()?DATEN18:ig()?DATENG:DATEN)[k].some((l,i)=>WEIHLIED.test(l[0])&&da(l)&&!war.has(i)),fest=xmas&&neu&&n>2&&Math.random()<.5?1:0;
 const f=fest?zieh('lieder',1,l=>WEIHLIED.test(l[0])&&da(l)):[];wei=f.length;
 return[...f,...zieh('lieder',n-wei,l=>!WEIHLIED.test(l[0])&&da(l))]}
function eigenZieh(n,ohne=[]){
 const weg=new Set(ohne.map(s=>s.d)),alle=eigenGute().filter(s=>!weg.has(s.d));let war=store.get('musikwar',[]);
 let l=mix(alle.filter(s=>!war.includes(s.d)));if(l.length<n){const rest=mix(alle.filter(s=>war.includes(s.d)));war=war.filter(d=>!rest.some(s=>s.d===d));l=[...l,...rest]}
 l=l.slice(0,n);store.set('musikwar',[...new Set([...war,...l.map(s=>s.d)])].slice(-3000));return l}
async function ohrWahl(n){
 const w=opt('lied');if(w==='nach')return nachgespielte(n);
 await P((res,off)=>{let zu=false;off(()=>zu=true);eigenListe().then(()=>zu||res())});
 // Gemischt: die Hälfte eigene. Nur eigene: Reichen sie nicht für drei Runden, helfen nachgespielte aus
 const e=eigenZieh(w==='eigen'?n:Math.ceil(n/2)),soll=w==='eigen'?Math.max(Math.min(3,n),e.length):n;
 if(w==='eigen'&&e.length<3)toast(e.length?'Zu wenig eigene Songs, der Rest wird nachgespielt.':'Keine eigenen Songs gefunden, der Ohrwurm spielt selbst.');
 return mix([...e,...nachgespielte(soll-e.length,e)])}

/* Einrichtung */
const eigenZahl=n=>n===1?'1 eigener Song':`${n} eigene Songs`;
const eigenStand=()=>EIGEN.da?EIGEN.songs.length?eigenZahl(eigenGute().length)+' gefunden':'noch keine Songs':'mp3, m4a, ogg oder wav';
function eigenKarte(){
 const kaputt=EIGEN.songs.filter(s=>EIGEN.kaputt[s.d]),ohne=eigenGute().filter(s=>!s.ko),zeig=(l,f)=>`<ul class="sm eigl">${l.slice(0,6).map(x=>`<li>${f(x)}</li>`).join('')}${l.length>6?`<li>und noch ${l.length-6} mehr</li>`:''}</ul>`;
 if(!EIGEN.da)return'<p class="sm">Der Ordner «Musik» liess sich neben dem Programm nicht anlegen. Legt das Programm an einen Ort, an dem ihr speichern dürft, zum Beispiel auf den Schreibtisch, und startet es neu.</p>';
 return`<ol class="sm eigl"><li>Öffnet den Ordner «Musik»: <button class="b kl" type="button" onclick="eigenOeffnen()">${sy('sack')} Ordner öffnen</button></li><li>Kopiert eure Songs hinein, als mp3, m4a, ogg oder wav. Am besten heissen sie «Interpret - Titel.mp3».</li><li>Kommt hierher zurück. Der Ohrwurm spielt daraus die ersten Sekunden.</li></ol>
 <p class="sm">Der Ordner liegt hier: <b class="eigp">${esc(EIGEN.pfad)}</b></p>
 <p><b id="eigz">${EIGEN.songs.length?eigenZahl(eigenGute().length)+' gefunden':'Noch keine eigenen Songs gefunden'}</b></p>
 ${eigenGute().length?zeig(eigenGute(),s=>`${esc(s.ti)}${s.ko?` <span>von ${esc(s.ko)}</span>`:''}`):''}
 ${kaputt.length?`<p class="sm"><b>${kaputt.length===1?'Ein Song lässt':kaputt.length+' Songs lassen'} sich nicht abspielen:</b></p>${zeig(kaputt,s=>`${esc(s.d)}: ${esc(EIGEN.kaputt[s.d].w)}`)}`:''}
 ${EIGEN.anders.length?`<p class="sm"><b>Das kann der Ohrwurm nicht lesen,</b> nur mp3, m4a, ogg und wav:</p>${zeig(EIGEN.anders,esc)}`:''}
 ${EIGEN.ordner?`<p class="sm"><b>Unterordner werden übersprungen.</b> Legt die Songs direkt in den Ordner «Musik».</p>`:''}
 ${ohne.length?`<p class="sm"><b>${ohne.length===1?'Bei einem Song fehlt':`Bei ${ohne.length} Songs fehlt`} der Interpret im Dateinamen.</b> Gespielt ${ohne.length===1?'wird er':'werden sie'} trotzdem. Als Lösung steht dann der Dateiname da.</p>`:''}
 <div class="row" style="justify-content:flex-start"><button class="b kl" type="button" onclick="eigenNeu()">Neu einlesen</button>${EIGEN.songs.length?`<button class="b kl" type="button" onclick="eigenPruefen()" ${EIGEN.pruft?'disabled':''}>${EIGEN.pruft||'Alle Songs prüfen'}</button>`:''}</div>
 ${optZeile(OPTS.flatMap(g=>g.l).find(d=>d.k==='lied'))}`}
const eigenMal=()=>{if(G.phase==='start'&&$('.setup [data-kl=musik]'))setupMal?.()};
async function eigenNeu(){const bild=()=>JSON.stringify([EIGEN.da,EIGEN.songs,EIGEN.anders,EIGEN.ordner,EIGEN.kaputt]),vor=bild();await eigenListe();if(bild()!==vor)eigenMal()}
async function eigenOeffnen(){let ok=false;try{ok=(await(await fetch('/musik/oeffnen',{method:'POST'})).json()).ok}catch(e){}if(!ok)toast('Der Ordner liess sich nicht öffnen. Der Pfad steht gleich darunter.')}
// Nimmt sich jede Datei einmal vor, damit am Abend keine Überraschung kommt
async function eigenPruefen(){if(EIGEN.pruft)return;const l=[...EIGEN.songs];for(let i=0;i<l.length;i++){if(!$('.setup [data-kl=musik]'))break;EIGEN.pruft=`Prüfe ${i+1} von ${l.length} …`;const b=$('[onclick="eigenPruefen()"]');if(b){b.textContent=EIGEN.pruft;b.disabled=true}await eigenLade(l[i])}EIGEN.pruft='';eigenMal();const k=l.filter(s=>EIGEN.kaputt[s.d]).length;if($('.setup'))toast(k?`${k} von ${l.length} Songs lassen sich nicht abspielen.`:'Alle Songs sind spielbar.')}
// Beim Öffnen der Einrichtung und immer, wenn jemand vom Ordner zurückkommt
addEventListener('focus',()=>{if(G.phase==='start'&&$('.setup [data-kl=musik]')&&!EIGEN.pruft)eigenNeu()});
