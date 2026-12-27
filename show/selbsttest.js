// Bild und Ton prüfen: misst, wie flüssig die Show läuft, und zeigt, was der Ton macht. Öffnet mit F8 oder in den Einstellungen
Ton.setLaut(store.get('laut', OPT0.laut));

// Der Browser spielt erst Ton ab, wenn jemand am PC geklickt hat. Startet alles vom Handy aus, fehlt dieser Klick
addEventListener('tonstatus', e => { $('#bLaut').hidden = !e.detail; });
$('#bLaut').onclick = () => { Ton.init(); S.gut(); };

/* Ein Ton als gewöhnliche Datei, ganz ohne die Tonerzeugung des Spiels */
function pruefton() {
  const n = 12000, b = new Uint8Array(44 + n), d = new DataView(b.buffer), w = (o, t) => [...t].forEach((c, i) => { b[o + i] = c.charCodeAt(0); });
  w(0, 'RIFF'); d.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
  d.setUint32(24, 12000, true); d.setUint32(28, 12000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); w(36, 'data'); d.setUint32(40, n, true);
  for (let i = 0; i < n; i++) b[44 + i] = 128 + 90 * Math.sin(i / 12000 * 2 * Math.PI * (i < n / 2 ? 523 : 784)) * Math.min(1, i / 300, (n - i) / 300);
  return new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' })));
}

let testAus = null;
function selbsttest() {
  testAus?.();
  const mess = { bilder: 0, ab: performance.now(), letztes: performance.now(), laengstes: 0, ruckler: 0, fps: 0, spitze: 0, datei: 'noch nicht getestet' };
  let raf = 0;
  const bild = t => {
    const d = t - mess.letztes, p = Ton.pegel;
    mess.letztes = t; mess.bilder++;
    if (mess.bilder > 5) { mess.laengstes = Math.max(mess.laengstes, d); if (d > 34) mess.ruckler++; }
    mess.spitze = Math.max(mess.spitze, p || 0);
    const balken = $('#pegel i');
    if (balken) balken.style.transform = `scaleX(${Math.min(1, (p || 0) * 1.6)})`;
    raf = requestAnimationFrame(bild);
  };
  raf = requestAnimationFrame(bild);

  const daten = () => {
    const t = Ton.bericht;
    return [
      ['Version', STAND],
      ['Bild', `${mess.fps || '…'} Bilder pro Sekunde, längstes ${Math.round(mess.laengstes)} ms, Ruckler: ${mess.ruckler}`],
      ['Bildschirm', `${innerWidth} × ${innerHeight}, Skalierung ${Math.round(devicePixelRatio * 100)} %`],
      ['Effekte', `${{ auto: 'Automatisch', voll: 'Volle Pracht', spar: 'Sparsam' }[opt('fx')]}${spar() ? ', gerade sparsam' : ''}`],
      ['Schalter', `Ton ${Ton.s ? 'an' : 'AUS'}, Musik ${Ton.m ? 'an' : 'AUS'}`],
      ['Ton', ({ running: 'läuft', suspended: 'blockiert, einmal klicken', interrupted: 'vom System unterbrochen' }[t.zustand] || t.zustand) + (t.fehler ? ` (${t.fehler})` : '')],
      ['Lautester Ton', `${Math.round(mess.spitze * 100)} %`],
      ['Prüfton', mess.datei],
      ['Verzögerung', Verzug.bericht()],
      ['Tonpuffer', `${t.puffer} ms, Verzögerung ${t.verzug} ms, Aussetzer ${t.aussetzer}, Neustarts ${t.neustarts}, ${t.rate} Hz`],
      ['Musik', t.stueck],
      ['Browser', (navigator.userAgent.match(/(Edg|Firefox|Chrome|Version)\/[\d.]+/g) || ['unbekannt']).at(-1)]
    ];
  };
  const mal = () => {
    const el = $('#stest');
    if (!el || $('#over').hidden) return testAus?.();
    mess.fps = Math.round(mess.bilder * 1000 / (performance.now() - mess.ab));
    el.innerHTML = daten().map(([n, w]) => `<dt>${n}</dt><dd>${esc(w)}</dd>`).join('');
  };
  const iv = setInterval(mal, 500);
  testAus = () => { clearInterval(iv); cancelAnimationFrame(raf); testAus = null; };

  // Zuerst eine Fanfare aus dem Spiel, dann zwei schlichte Töne als Datei. Danach steht da, woran es liegt
  const tontest = async () => {
    const sagt = h => { const e = $('#urteil'); if (e) e.innerHTML = h; }, warte = ms => new Promise(r => setTimeout(r, ms));
    if (!Ton.s) { Ton.setS(true); tonUI(); }
    Ton.init(); mess.spitze = 0;
    sagt('<b>Jetzt spielt eine Fanfare …</b>');
    await warte(150); S.fanfare(); await warte(2600);
    sagt('<b>Jetzt kommen zwei schlichte Töne …</b>');
    try { await pruefton().play(); mess.datei = 'abgespielt'; } catch (e) { mess.datei = `ging nicht (${e.name})`; }
    await warte(1300); mal();
    const spiel = mess.spitze > .02, datei = mess.datei === 'abgespielt';
    if (!spiel && !datei) return sagt('<b>Der Browser spielt gar nichts ab.</b> Schliesst ihn ganz, öffnet die Show neu oder nehmt einen anderen Browser. Hilft das nicht, den PC neu starten.');
    if (!spiel) return sagt('<b>Der Fehler liegt beim Spiel.</b> Bitte unten auf «Bericht kopieren» klicken und schicken.');
    sagt(`<b>Das Spiel gibt Ton aus.</b> Hört ihr trotzdem nichts, hält ihn der Browser oder Windows zurück:
      <ol><li>Oben Rechtsklick auf den Tab der Show. Steht dort «Stummschaltung aufheben», darauf klicken.</li>
      <li>Unten rechts in Windows auf den Lautsprecher klicken. Dort den Fernseher oder die Lautsprecher auswählen und lauter stellen.</li>
      <li>Rechtsklick auf den Lautsprecher, «Lautstärkemixer öffnen». Der Browser darf nicht auf 0 oder stumm sein.</li>
      <li>Läuft ein Video auf einer anderen Seite auch stumm, liegt es sicher nicht am Spiel.</li></ol>`);
  };

  ueber(`<h2>Bild und Ton prüfen</h2><div id="pegel" aria-hidden="true"><i></i></div>
    <div id="urteil">Auf «Ton testen» klicken. Bewegt sich der Balken, schickt das Spiel Ton an den Browser.</div>
    <div class="row"><button class="b p" data-a="ton">Ton testen</button><button class="b" data-a="takt">Bild verspätet?</button><button class="b" data-a="kopie">Bericht kopieren</button><button class="b" data-a="zu">Schliessen</button></div>
    <details><summary>Alle Messwerte</summary><dl id="stest"></dl><p class="sm">Unter 40 Bildern pro Sekunde hilft bei den Effekten «Sparsam». Knackt der Ton, wächst der Puffer von allein.</p></details>`,
  a => {
    if (a === 'zu') zu();
    else if (a === 'ton') tontest();
    else if (a === 'takt') { testAus?.(); verzugAuf(); }
    else if (a === 'kopie') navigator.clipboard?.writeText(daten().map(z => z.join(': ')).join('\n')).then(() => toast('Kopiert. Einfach in die Nachricht einfügen.'), () => toast('Kopieren ging nicht. Macht ein Foto.'));
  });
  mal();
}
// Auf vielen Laptops ist F8 eine Sondertaste und braucht dazu Fn. Der Knopf auf der Startseite geht immer
addEventListener('keydown', e => { if (e.key === 'F8' && !e.repeat) { e.preventDefault(); $('#stest') && !$('#over').hidden ? zu() : offen() || selbsttest(); } });
