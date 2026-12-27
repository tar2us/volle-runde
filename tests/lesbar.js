// Ist alles vom Sofa aus lesbar, und hat alles Platz? node tests/browser.js --lesbar
// Läuft im Browser neben dem Spiel her und schaut mehrmals pro Sekunde auf den Bildschirm. Gemeldet werden:
//   klein     Schrift unter der Grenze
//   gekürzt   Text, der mit … endet oder in seinem Feld abgeschnitten ist
//   draussen  Text ausserhalb vom Bildschirm oder von seinem Fenster
//   deckt     zwei Texte oder Knöpfe, die übereinander liegen
// Die Grenzen gelten für 1920 × 1080 und schrumpfen mit dem Bildschirm, aber nie unter 14 Punkte (am Handy 16, ohne Schrumpfen)
(() => {
  const HANDY = !document.querySelector('#stage');
  // Der erste Treffer zählt. Was nur am PC bedient wird, liest niemand vom Sofa aus
  const GRENZEN = HANDY ? [['*', 16]] : [
    ['.setup *, #over *, #pl *, #pp *, .fussz *, .home *, #top *', 16],
    ['.tm > b, .tm .sc, .tm .pv, #ein .v', 24],
    ['small, kbd, .cat, .fact, .les, .wieb, .src, .sm, .plus, .leer', 20],
    ['.q', 44],
    ['.ans, .ant span, .kopt > div, .tile, .hint span, .sort li, .fkarte', 34],
    ['*', 20]];
  const mass = () => HANDY ? 1 : Math.min(innerWidth * .01, innerHeight * .0172) / 18.576;
  // Zeichnungen gehören zum Bild, vorbeifliegende Zahlen und Figuren sind keine Lesetexte
  const EGAL = 'script,style,[aria-hidden=true],.pic,.bild,.hero,.radkopf,.fl,.kron2,#conf,#rings,#geist,.emo,vr-s,canvas,textarea,option,#cd,.dze,.pop.big,.plus.pop';
  const funde = new Map(), warten = new Map();
  let iv = 0, wo = '', szenen = new Set();

  const pfad = e => {
    const teil = x => x.tagName.toLowerCase() + (x.id && !/\d/.test(x.id) ? '#' + x.id : '') + [...x.classList].filter(c => !/^(pop|neu|an|ok|on|done|da|auf|jump|shake|ph|los|reveal)$/.test(c)).slice(0, 2).map(c => '.' + c).join('');
    const l = [];
    for (let x = e; x && l.length < 3 && !/^(stage|leiste|BODY)$/.test(x.id || x.tagName); x = x.parentElement) l.unshift(teil(x));
    return l.join(' > ');
  };
  const melde = (art, e, wert, soll, text) => {
    const k = `${art}|${wo}|${pfad(e)}`, f = funde.get(k);
    if (!f) funde.set(k, { art, wo, was: pfad(e), wert, soll, text: String(text).trim().slice(0, 50), n: 1 });
    else { f.n++; if (art === 'klein' ? wert < f.wert : wert > f.wert) { f.wert = wert; f.text = String(text).trim().slice(0, 50); } }
  };
  // Lage zählt erst, wenn sie zweimal nacheinander gleich ist. Sonst meldet jede Bewegung etwas
  const lage = (art, e, wert, text, jetzt) => { const k = art + pfad(e); jetzt.add(k); if (warten.has(k)) melde(art, e, Math.round(wert), 0, text); };

  function schau() {
    // Einmalige Bewegungen ans Ende setzen: Es zählt, wo etwas stehen bleibt
    for (const a of document.getAnimations()) { try { const t = a.effect?.getComputedTiming(); if (t && Number.isFinite(t.endTime) && a.playState === 'running') a.finish(); } catch (e) { /* schon weg */ } }
    if (document.querySelector('#iris, #bzz, #vor')) return;
    const over = document.querySelector('#over:not([hidden]), #tasche:not([hidden]), #figed:not([hidden]), #mn:not([hidden])'), m = mass(), W = innerWidth, H = innerHeight, jetzt = new Set(), boxen = [];
    const sicht = new Map(), durch = e => { if (!e || e === document.documentElement) return 1; if (sicht.has(e)) return sicht.get(e); const s = getComputedStyle(e), o = s.display === 'none' || s.visibility === 'hidden' ? 0 : +s.opacity * durch(e.parentElement); sicht.set(e, o); return o; };
    const lauf = document.createTreeWalker(over || document.body, NodeFilter.SHOW_TEXT), r = document.createRange();
    for (let n; (n = lauf.nextNode());) {
      if (!n.nodeValue.trim()) continue;
      const e = n.parentElement;
      if (!e || e.closest(EGAL) || durch(e) < .2 || getComputedStyle(e).visibility !== 'visible') continue;
      r.selectNodeContents(n);
      const alle = [...r.getClientRects()].filter(q => q.width > 1 && q.height > 1);
      if (!alle.length) continue;
      const s = getComputedStyle(e), svg = e instanceof SVGElement;
      let px = parseFloat(s.fontSize);
      if (svg) { const c = e.getScreenCTM?.(); if (!c) continue; px *= Math.hypot(c.a, c.b); } else { px *= e.currentCSSZoom || 1; }
      if (px < 2) continue;
      const soll = Math.max(HANDY ? 16 : 14, (GRENZEN.find(([w]) => e.matches(w)) || GRENZEN.at(-1))[1] * m);
      if (px < soll - .6) melde('klein', e, Math.round(px * 10) / 10, Math.round(soll), n.nodeValue);
      if (svg) continue;
      // Wo darf der Text zu sehen sein? Fenster, die von selbst rollen, zählen nicht
      let x0 = 0, y0 = 0, x1 = W, y1 = H, rollt = false, kurz = false;
      for (let p = e; p && p !== document.body; p = p.parentElement) {
        const t = getComputedStyle(p);
        if (/auto|scroll/.test(t.overflowX + t.overflowY) && (p.id !== 'sw' || p.querySelector('.setup')) && p.id !== 'leiste') { rollt = true; break; }
        if (/hidden|clip/.test(t.overflowX) && p.scrollWidth > p.clientWidth + 1 && p.clientWidth && (p === e || t.textOverflow === 'ellipsis')) { kurz = true; lage('gekürzt', p, p.scrollWidth - p.clientWidth, p.textContent, jetzt); }
        if (t.overflowX !== 'visible' || t.overflowY !== 'visible') { const q = p.getBoundingClientRect(); x0 = Math.max(x0, q.left); y0 = Math.max(y0, q.top); x1 = Math.min(x1, q.right); y1 = Math.min(y1, q.bottom); }
        if (t.position === 'fixed') break;
      }
      if (HANDY) { y0 = -1e5; y1 = 1e5; }
      for (const q of alle) {
        const hoch = q.height * .22, weg = Math.max(x0 - q.left, q.right - x1, y0 - q.top - hoch, q.bottom - hoch - y1);
        if (!rollt && !kurz && weg > 3) lage('draussen', e, weg, n.nodeValue, jetzt);
        boxen.push({ e, t: n.nodeValue, x0: Math.max(x0, q.left), x1: Math.min(x1, q.right), y0: Math.max(y0, q.top + hoch), y1: Math.min(y1, q.bottom - hoch) });
      }
    }
    for (const b of (over || document).querySelectorAll('#ctl button, #clock')) { const q = b.getBoundingClientRect(); if (q.width && durch(b) > .2) boxen.push({ e: b, t: b.textContent, x0: q.left, x1: q.right, y0: q.top, y1: q.bottom }); }
    for (let i = 0; i < boxen.length; i++) for (let j = i + 1; j < boxen.length; j++) {
      const a = boxen[i], b = boxen[j];
      if (a.e === b.e || a.e.contains(b.e) || b.e.contains(a.e)) continue;
      const w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
      if (w > 4 && h > 4) lage('deckt', a.e, Math.min(w, h), `${a.t.trim().slice(0, 22)} / ${b.t.trim().slice(0, 22)} [${pfad(b.e)}]`, jetzt);
    }
    warten.clear(); jetzt.forEach(k => warten.set(k, 1)); szenen.add(wo);
  }

  // Die längsten erlaubten Namen: zwanzig Zeichen, eins davon ein einziges Wort
  const NAMEN20 = ['Quizweltmeisterinnen', 'Die wilden Sofaheldn', 'Fondue-Fraktion Bern', 'Team Halbwissen GmbH', 'Glückspilze Winzikon', 'Die Besserwisserinis', 'Letzte Reihe Mittwoc', 'Chaos-Kommando Wädi.', 'Wollmammutwollwäsche', 'Mama Mia und die Bub'];
  window.LESBAR = {
    schau, an(name, ms = 150) { wo = name; clearInterval(iv); iv = setInterval(schau, ms); }, aus() { clearInterval(iv); warten.clear(); },
    // Zwei Blicke im Abstand, für stehende Bilder
    async bild(name) { wo = name; warten.clear(); schau(); await new Promise(r => setTimeout(r, 200)); schau(); },
    lang() { G.teams.forEach((t, i) => { t.n = NAMEN20[i]; t.k = ''; }); tasten(); hud(); },
    bericht: () => ({ szenen: [...szenen], funde: [...funde.values()] })
  };
})();
