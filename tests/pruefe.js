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
if (fehler.length) { console.error(fehler.join('\n')); process.exit(1); }
console.log(`Alles gut. ${fotos.length} Fotos geprüft.`);
