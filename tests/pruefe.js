// Schnelle Prüfung ohne Browser: node tests/pruefe.js
// Findet Schreibfehler, doppelte globale Namen, fehlende Dateien und Fotos sowie Verweise ins Internet
const vm = require('vm'), fs = require('fs'), path = require('path');
const show = path.join(__dirname, '..', 'show'), lies = f => fs.readFileSync(path.join(show, f), 'utf8'), fehler = [];
for (const f of fs.readdirSync(show).filter(f => f.endsWith('.js'))) {
  try { new vm.Script(lies(f), { filename: f }); } catch (e) { fehler.push(`${f}: ${e.message}`); }
}
for (const seite of ['index.html', 'handy.html']) {
  const html = lies(seite), skripte = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  const alle = [...skripte, ...[...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => m[1])];
  for (const f of alle) if (/^(https?:)?\/\//.test(f) || !fs.existsSync(path.join(show, f))) fehler.push(`${seite}: ${f} fehlt oder kommt aus dem Internet`);
  // Alle Skripte teilen sich einen Namensraum, darum auch gemeinsam prüfen
  const eigene = skripte.filter(f => !/qrcode|nosleep/.test(f) && fs.existsSync(path.join(show, f)));
  try { new vm.Script(eigene.map(lies).join('\n;\n'), { filename: seite }); } catch (e) { fehler.push(`${seite}, alle Skripte zusammen: ${e.message}`); }
}
const fotos = vm.runInNewContext(lies('fotos.js') + ';FOTOS'), da = new Set(fs.readdirSync(path.join(show, 'bilder')));
for (const f of fotos) if (!da.delete(f.f + '.webp')) fehler.push(`Foto fehlt: ${f.f}.webp`);
for (const f of da) fehler.push(`Foto ohne Eintrag in fotos.js: ${f}`);
// Handys merken an STAND, ob ihre Seite veraltet ist
const version = fs.readFileSync(path.join(__dirname, '..', 'VERSION'), 'utf8').trim(), stand = /STAND='([^']+)'/.exec(lies('vorgaben.js'))?.[1];
if (version !== stand) fehler.push(`VERSION ist ${version}, aber STAND in vorgaben.js ist ${stand}. Beide müssen gleich sein`);
// Ruckler vermeiden: Masken und Filter auf Dauerbewegungen rechnet der PC für jedes Bild neu
for (const f of ['show.css', 'neu.css', 'extras.css', 'gaming.css', 'heiss.css', 'pult.css', 'looks.css', 'studio.css', 'leben.css', 'bilder.css', 'bilder-a.css', 'bilder-b.css', 'quizneu.css', 'held.css', 'finale.css', 'arena.css', 'gegen.css', 'handy.css', 'fluss.css', 'platz.css'].filter(f => fs.existsSync(path.join(show, f)))) for (const [, wahl, regel] of lies(f).matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  if (/infinite/.test(regel) && /clip-path:|mask:/.test(regel)) fehler.push(`${f}: ${wahl.trim().slice(-60)} bewegt sich dauernd und hat clip-path oder mask. Das ruckelt, besser ein fertiges Bild nehmen`);
}
// Looks: jeder braucht alle Bilder, und die Oberfläche kommt ohne Emojis aus. Nur Rätsel über Emojis dürfen welche enthalten
// Jede Schrift aus schrift.css liegt im Ordner, und jede im Ordner wird gebraucht
const schriften = new Set([...lies('schrift.css').matchAll(/url\(schriften\/([\w-]+\.woff2)\)/g)].map(m => m[1]));
for (const s of schriften) if (!fs.existsSync(path.join(__dirname, '../show/schriften', s))) fehler.push(`Schrift fehlt: ${s}`);
for (const s of fs.readdirSync(path.join(__dirname, '../show/schriften'))) if (!schriften.has(s)) fehler.push(`Schrift wird nicht gebraucht: ${s}`);
const looks = [...lies('symbole.js').matchAll(/^ (\w+):\{n:'/gm)].map(m => m[1]);
if (looks.length < 3) fehler.push('LOOKS in symbole.js nicht gefunden, bitte diese Prüfung anpassen');
for (const l of [...looks, 'club']) for (const b of ['symbole', 'klein', ...(l === 'studio' ? [] : ['spiele', 'kulisse', 'maskottchen']), 'arena', 'himmel', 'fern', 'mittel', 'boden', ...(l === 'club' ? [] : ['vorschau']), ...(l === 'schnitt' ? ['held'] : [])]) if (!fs.existsSync(path.join(show, 'looks', `${l}-${b}.webp`))) fehler.push(`Look «${l}»: show/looks/${l}-${b}.webp fehlt, siehe docs/AUFBAU.md`);
for (const f of fs.readdirSync(show).filter(f => /\.(js|css|html)$/.test(f) && !/^(daten|qrcode|nosleep)/.test(f))) lies(f).split('\n').forEach((z, i) => { const m = z.match(/\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F/u); if (m) fehler.push(`${f}, Zeile ${i + 1}: Emoji ${m[0]} in der Oberfläche, besser sy('name')`); });
if (fehler.length) { console.error(fehler.join('\n')); process.exit(1); }
console.log(`Alles gut. ${fotos.length} Fotos geprüft.`);
