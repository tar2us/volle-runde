// Bild und Ton prüfen: misst, wie flüssig die Show läuft, und zeigt, was der Ton macht. Öffnet mit F8 oder in den Einstellungen
Ton.setLaut(opt('laut'));

// Der Browser spielt erst Ton ab, wenn jemand am PC geklickt hat. Startet alles vom Handy aus, fehlt dieser Klick
addEventListener('tonstatus', e => { $('#bLaut').hidden = !e.detail; });
$('#bLaut').onclick = () => { Ton.init(); S.gut(); };

let testAus = null;
function selbsttest() {
  testAus?.();
  const mess = { bilder: 0, ab: performance.now(), letztes: performance.now(), laengstes: 0, ruckler: 0, fps: 0 };
  let raf = 0;
  const bild = t => {
    const d = t - mess.letztes;
    mess.letztes = t; mess.bilder++;
    if (mess.bilder > 5) { mess.laengstes = Math.max(mess.laengstes, d); if (d > 34) mess.ruckler++; }
    raf = requestAnimationFrame(bild);
  };
  raf = requestAnimationFrame(bild);

  const daten = () => {
    const t = Ton.bericht;
    return [
      ['Bilder pro Sekunde', mess.fps || '…'],
      ['Längstes Bild', `${Math.round(mess.laengstes)} ms, Ruckler: ${mess.ruckler}`],
      ['Bildschirm', `${innerWidth} × ${innerHeight}, Skalierung ${Math.round(devicePixelRatio * 100)} %`],
      ['Effekte', `${{ auto: 'Automatisch', voll: 'Volle Pracht', spar: 'Sparsam' }[opt('fx')]}${spar() ? ', gerade sparsam' : ''}`],
      ['Ton', { running: 'läuft', suspended: 'blockiert, einmal klicken', interrupted: 'vom System unterbrochen' }[t.zustand] || t.zustand],
      ['Tonpuffer', `${t.puffer} ms, Verzögerung ${t.verzug} ms, Aussetzer: ${t.aussetzer}`],
      ['Musik', t.stueck],
      ['Handys', H ? H.leute().length : 0],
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

  ueber(`<h2>Bild und Ton prüfen</h2><dl id="stest"></dl>
    <p class="sm">Unter 40 Bildern pro Sekunde hilft bei den Effekten «Sparsam». Knackt der Ton, zählen die Aussetzer hoch, und der Puffer wächst von allein.</p>
    <div class="row"><button class="b p" data-a="zu">Schliessen</button><button class="b" data-a="ton">Ton testen</button><button class="b" data-a="kopie">Bericht kopieren</button></div>`,
  a => {
    if (a === 'zu') zu();
    else if (a === 'ton') { Ton.init(); S.fanfare(); setTimeout(() => S.jubel(2), 1600); }
    else if (a === 'kopie') navigator.clipboard?.writeText(daten().map(z => z.join(': ')).join('\n')).then(() => toast('Kopiert. Einfach in die Nachricht einfügen.'), () => toast('Kopieren ging nicht. Macht ein Foto.'));
  });
  mal();
}
addEventListener('keydown', e => { if (e.key === 'F8' && !e.repeat) { e.preventDefault(); $('#stest') && !$('#over').hidden ? zu() : offen() || selbsttest(); } });
