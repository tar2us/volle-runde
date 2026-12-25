// Prüft die Fragenpakete: node tests/pakete.js. Mit einem Thema als Argument kommen dessen Fragen zur Durchsicht
const vm=require('vm'),fs=require('fs'),path=require('path'),show=path.join(__dirname,'..','show'),lies=f=>fs.readFileSync(path.join(show,f),'utf8');
const pakete=fs.readdirSync(path.join(show,'fragen')).filter(f=>!['themen.js','auswahl.js'].includes(f)).map(f=>'fragen/'+f),c={document:{querySelectorAll:()=>[]},Image:class{}};
vm.runInNewContext(['daten.js','daten2.js','daten3.js','daten4.js','plaetze.js','symbole.js','vorgaben.js','fragen/themen.js',...pakete].map(lies).join('\n;\n')+';this.D=DATEN;this.T=THEMEN',c);
const Q=[...c.D.quiz],fehler=[],warn=[],norm=s=>s.toLowerCase().replace(/[^a-zäöüéèàç0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>3&&!/^(welche[rsnm]?|heisst|wird|wurde|eine[rsnm]?|nennt|dieser|viele|kommt|land|stadt)$/.test(w));
const da=new Map();for(const x of Q){const n=x.q.toLowerCase();if(da.has(n))fehler.push('Doppelt: '+x.q);da.set(n,x);
 if(!x.q||x.o.length!==4||x.o.some(o=>!o)||new Set(x.o.map(o=>o.toLowerCase())).size!==4)fehler.push('Antworten: '+x.q);if(![1,2,3].includes(x.h))fehler.push('Stufe: '+x.q);
 if(/ß|"/.test(x.q+x.o.join('')))fehler.push('Schreibweise: '+x.q);if(x.th&&(x.q.length>130||x.o.some(o=>o.length>48)))warn.push('Lang: '+x.q);
 if(x.th&&x.o[x.c].length>1.9*Math.max(...x.o.filter((_,i)=>i!==x.c).map(o=>o.length))&&x.o[x.c].length>16)warn.push('Lösung fällt durch Länge auf: '+x.q)}
const W=Q.map(x=>new Set(norm(x.q)));for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){if(Q[i].o[Q[i].c].toLowerCase()!==Q[j].o[Q[j].c].toLowerCase()||/^[\d’]+$/.test(Q[i].o[Q[i].c]))continue;const g=[...W[i]].filter(w=>W[j].has(w)).length;if(g>=2||g&&g>=Math.min(W[i].size,W[j].size)*.5)warn.push(`Ähnlich: ${Q[i].q} <> ${Q[j].q}`)}
const D=c.D,einmal=(k,f)=>{const m=new Set();for(const x of D[k]){const t=f(x).toLowerCase();if(m.has(t))fehler.push(k+' doppelt: '+f(x));m.add(t);if(/ß|"|undefined/.test(JSON.stringify(x).replace(/"/g,'')))fehler.push(k+' Schreibweise: '+f(x))}};
einmal('blitz',x=>x.q);einmal('bluff',x=>x.q);einmal('echt',x=>x.s);einmal('bust',x=>x.q);
for(const x of D.bluff)if(x.l.length<4||x.l.includes(x.a))fehler.push('Flunkern: '+x.q);for(const x of D.bust)if(!(x.a>0&&x.bust>1&&x.unit!==undefined))fehler.push('Schätzen: '+x.q);for(const x of D.echt)if(!x.fact)fehler.push('Echt: '+x.s);
for(const k of['bluff','echt','bust','blitz']){const f=x=>x.q||x.s,l=D[k].map(x=>[f(x),new Set(norm(f(x)))]);for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){const g=[...l[i][1]].filter(w=>l[j][1].has(w)).length;if(D[k][j].th&&g>=3)warn.push(`${k} ähnlich: ${l[i][0]} <> ${l[j][0]}`)}}
console.log(['blitz','bluff','echt','bust'].map(k=>k+' '+D[k].length).join(', '));
for(const t of Object.keys(c.T)){const l=Q.filter(x=>x.th===t);if(l.length)console.log(t.padEnd(12),l.length,[1,2,3].map(h=>l.filter(x=>x.h===h).length).join('/'));if(process.argv[2]===t)l.forEach(x=>console.log(x.h,x.q,'>',x.o.join(' / ')))}
console.log('Quizfragen gesamt:',Q.length);if(warn.length)console.log('Anschauen:\n'+warn.join('\n'));if(fehler.length){console.error('FEHLER:\n'+fehler.join('\n'));process.exit(1)}
