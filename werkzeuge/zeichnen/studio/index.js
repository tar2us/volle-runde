// Alle Symbole des normalen Looks, auf mehrere Dateien verteilt. Fehlt eines, nimmt bogen.js die alte Vorlage aus symbole.js
const fs = require('fs'), path = require('path');
const da = n => fs.existsSync(path.join(__dirname, n + '.js')) ? require('./' + n) : {};
// Das Maskottchen steht als lebendige Zeichnung in der Show, hier als stilles Symbol
const BARON = new Function(fs.readFileSync(path.join(__dirname, '../../../show/held.js'), 'utf8') + ';return BARON()');
module.exports = { ...da('vorbild'), ...da('dinge'), ...da('zeichen'), held: `<g transform="translate(17.5 33.5) scale(.85)">${BARON()}</g>` };
// Zwei Vorbilder sitzen nicht ganz in der Mitte
for (const [n, x, y] of [['banane', 5, 0], ['krone', 0, 4]]) module.exports[n] = `<g transform="translate(${x} ${y})">${module.exports[n]}</g>`;
