// Prüft Regeln und Punkte in der laufenden Show: node tests/browser.js --regeln [Name,Name]
// Läuft im Browser. Jede Regel stellt eine Lage her, spielt sie mit echten Handyverbindungen durch und vergleicht mit soll()
(() => {
const ms = t => new Promise(r => setTimeout(r, t));
const bis = async (f, s = 12) => { const e = performance.now() + s * 1000; while (performance.now() < e) { const v = f(); if (v) return v; await ms(25); } return null; };
let fehler = [];
const soll = (was, ist, erwartet) => { if (JSON.stringify(ist) !== JSON.stringify(erwartet)) fehler.push(`${was}: ${JSON.stringify(ist)} statt ${JSON.stringify(erwartet)}`); };
const stimmt = (was, ok) => { if (!ok) fehler.push(was); };

/* Ein Handy im Team i. s() schickt, z.feld ist der aktuelle Bildschirm */
const offeneHandys = [];
// netz: So viele Millisekunden braucht jede Nachricht dieses Handys pro Weg, uhr: So weit geht seine Uhr vor
async function handy(i, n = 'P' + i, { netz = 0, uhr = 5000 } = {}) {
  const h = { z: null, fx: [], ws: new WebSocket(`ws://${location.host}/ws/handy`) };
  h.jetzt = () => performance.now() + uhr;
  h.s = o => { const t = JSON.stringify(o); netz ? setTimeout(() => h.ws.readyState === 1 && h.ws.send(t), netz) : h.ws.send(t); };
  h.druck = v => h.s({ t: 'b', v, z: h.jetzt() });
  h.ws.onmessage = e => {
    if (e.data === 'p' || e.data === 'x') return;
    const m = JSON.parse(e.data);
    if (m.pi !== undefined) return setTimeout(() => h.s({ t: 'po', n: m.pi, h: h.jetzt() }), netz);
    if (m.wer) h.s({ t: 'po' }); // wie das echte Handy: bereit für die Zeitmessung
    if (m.wer) h.s({ t: 'team', f: G.teams[i].f, n, z: figZufall() });
    else if (m.fx) h.fx.push(m.fx);
    else if (!m.st) h.z = m;
  };
  h.puls = setInterval(() => h.ws.readyState === 1 && h.ws.send('p'), 3000);
  h.art = (a, s) => bis(() => h.z?.feld?.art === a && h.z.feld, s);
  offeneHandys.push(h);
  await bis(() => h.z?.feld);
  return h;
}
function neueShow(T, opt = {}, laenge = 'kurz') {
  G = { teams: NAMEN.slice(0, T).map((n, i) => ({ n, f: i, k: '', p: 0, j: 0, s: {} })), laenge, modi: ['blitz'], modi18: [], fertig: ['x'], fertig18: [], insider: '', phase: 'show', modus, opt: { ev: 0, items: 1, istart: 0, inach: 'aus', j2: 0, j3: 0, ...opt } };
  tasten(); ausruesten(); hud();
}
const knopf = t => [...document.querySelectorAll('#ctl button')].find(b => b.textContent.includes(t) && !b.disabled);
async function drueck(t, s) { const b = await bis(() => knopf(t), s); if (!b) throw new Error(`Knopf «${t}» fehlt, da ist: ${$('#ctl').textContent}`); b.click(); await ms(60); }
const taste = i => document.dispatchEvent(new KeyboardEvent('keydown', { key: G.teams[i].k, bubbles: true }));
const start = async id => { spielen(id).catch(e => { if (e !== ABBR) fehler.push(String(e.stack || e)); }); await drueck('Los gehts'); };
const punkteJetzt = () => G.teams.map(t => t.p);
// Schneller Vorlauf, bis f() stimmt
const schnell = async (f, s = 20) => { speed = 12; const v = await bis(f, s); speed = 1; return v; };

// Stellt dem Ohrwurm eigene Songs hin, ohne dass Dateien nötig sind: ein Ton nach einer Pause, als WAV gerechnet
function wav(sek, still = 0, laut = .5, hz = 440) {
  const r = 22050, n = sek * r | 0, d = new DataView(new ArrayBuffer(44 + n * 2)), t = (o, x) => [...x].forEach((c, i) => d.setUint8(o + i, c.charCodeAt()));
  t(0, 'RIFF'); d.setUint32(4, 36 + n * 2, true); t(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, r, true); d.setUint32(28, r * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); t(36, 'data'); d.setUint32(40, n * 2, true);
  for (let i = still * r | 0; i < n; i++) d.setInt16(44 + i * 2, Math.sin(i * 2 * Math.PI * hz / r) * laut * 32767, true);
  return d.buffer;
}
async function mitSongs(dateien, f) {
  const alt = window.fetch;
  window.fetch = async (u, o) => {
    if (u === '/musik') return new Response(JSON.stringify({ pfad: '/x/Musik', da: true, anders: [], ordner: 0, songs: Object.entries(dateien).map(([d, b]) => ({ d, g: b.byteLength })) }));
    if (!String(u).startsWith('/musik/')) return alt(u, o);
    const b = dateien[decodeURIComponent(u.slice(7))]; return b ? new Response(b.slice(0)) : new Response('', { status: 404 });
  };
  store.set('musikwar', []); store.set('musikkaputt', {}); EIGEN.kaputt = {};
  try { await f(); } finally { window.fetch = alt; abbruch(); await eigenListe(); }
}
// Lautester Pegel am Ausgang des Spiels in den nächsten Millisekunden
const pegel = async t => { let m = 0; const e = performance.now() + t; while (performance.now() < e) { m = Math.max(m, Ton.pegel); await ms(20); } return m; };

const REGELN = {
  async buzzer_falsch() {
    neueShow(3);
    const p = [await handy(0), await handy(1), await handy(2)];
    await start('blitz');
    await p[0].art('buzz'); p[0].s({ t: 'b' });
    let f = await p[0].art('laut');
    soll('Team 2 sieht beim Antworten', p[1].z.feld.art, 'schau');
    p[0].s({ t: 'laut', v: 'gesagt' });
    f = await bis(() => p[0].z.feld.s === 2 && p[0].z.feld);
    stimmt('Lösung fehlt auf dem Handy', !!f?.a);
    stimmt('Lösung steht schon am Fernseher', !$('#stage').textContent.includes(f.a) && !$('#stage .reveal'));
    stimmt('Lösung ist auf einem anderen Handy', !JSON.stringify(p[1].z).includes(f.a) && !JSON.stringify(p[2].z).includes(f.a));
    p[0].s({ t: 'laut', v: 'nein' });
    await bis(() => p[1].z.feld.art === 'buzz');
    soll('nach dem Fehler', punkteJetzt(), [-75, 0, 0]);
    stimmt('Team 1 ist nicht gesperrt', p[0].z.feld.aus === true);
    p[0].s({ t: 'b' }); await ms(200);
    stimmt('Team 1 durfte nochmals buzzern', !$('.buzzed'));
    p[1].s({ t: 'b' }); await p[1].art('laut'); p[1].s({ t: 'laut', v: 'gesagt' });
    await bis(() => p[1].z.feld.s === 2); p[1].s({ t: 'laut', v: 'ja' });
    await bis(() => $('#stage .reveal'));
    soll('nach der richtigen Antwort', punkteJetzt(), [-75, 150, 0]);
    stimmt('Fernseher zeigt die Lösung nicht', $('#stage .reveal').textContent.includes(f.a));
  },
  async buzzer_ohne_handy() {
    neueShow(3);
    await start('blitz'); jokR[1] = { m: 2, rest: 700 };
    await bis(() => buzzLive); taste(0);
    await drueck('Antwort gesagt'); stimmt('Lösung fehlt am Fernseher', !!$('#stage .reveal'));
    await drueck('Falsch'); await ms(200);
    soll('Trost ohne Joker', punkteJetzt(), [-75, 50, 50]);
    stimmt('Frage läuft weiter, obwohl die Lösung dasteht', !!await bis(() => knopf('Weiter')));
  },
  async letztes_team() {
    neueShow(2);
    const p = [await handy(0), await handy(1)];
    await start('blitz');
    for (const i of [0, 1]) { await p[i].art('buzz'); p[i].s({ t: 'b' }); await p[i].art('laut'); p[i].s({ t: 'laut', v: 'gesagt' }); if (!i) { await bis(() => p[0].z.feld.s === 2); p[0].s({ t: 'laut', v: 'nein' }); } }
    stimmt('Beim letzten Team kommt die Lösung auf den Fernseher', !!await bis(() => $('#stage .reveal')));
    await drueck('Falsch'); await ms(200);
    soll('beide falsch', punkteJetzt(), [-75, -75]);
  },
  async krakelmeister() {
    neueShow(3);
    const p = [await handy(0), await handy(1), await handy(2)];
    await start('krakel'); await drueck('Los gehts');
    const m = await bis(() => p.find(x => x.z.feld.art === 'malen')), z = p.indexOf(m), r = p[(z + 1) % 3], k = m.z.feld.k, wort = m.z.feld.w;
    const tinte = () => { const c = $('.mal'), d = c.getContext('2d').getImageData(0, 0, 1000, 1000).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] < 250) n++; return n; };
    m.s({ t: 'mal', k, s: [{ a: 1, c: 0, w: 1, p: [100, 100, 300, 300] }] }); await ms(300);
    r.s({ t: 'b' }); await r.art('laut'); const vor = tinte();
    m.s({ t: 'mal', k, s: [{ a: 1, c: 1, w: 3, p: [100, 500, 900, 500] }] }); await ms(400);
    soll('Tinte nach dem Buzzern', tinte(), vor);
    stimmt('Beim Antworten läuft keine Uhr', !!$('#clock'));
    r.s({ t: 'laut', v: 'gesagt' }); await bis(() => r.z.feld.s === 2);
    soll('Wort auf dem Handy des ratenden Teams', r.z.feld.a, wort);
    r.s({ t: 'laut', v: 'nein' }); await m.art('malen');
    m.s({ t: 'mal', k, s: [{ a: 1, c: 1, w: 3, p: [100, 500, 900, 500] }] }); await ms(400);
    stimmt('Nach dem Fehler geht das Zeichnen nicht weiter', tinte() > vor);
    soll('Falsch kostet nichts', punkteJetzt(), [0, 0, 0]);
  },
  async wortverbot_abbruch() {
    neueShow(2); await start('verbot'); await drueck('starten');
    for (let q = 0; q < 3; q++) { await drueck('Richtig'); await ms(150); }
    abbruch(); await ms(500);
    soll('Drei Wörter, dann abgebrochen', Math.max(...punkteJetzt()), 240);
  },
  async turbo() {
    neueShow(2); G.teams[0].it = ['turbo']; G.teams[1].fx = { turbo: 1 };
    await start('blitz'); await bis(() => buzzLive); taste(0);
    await drueck('Antwort gesagt');
    stimmt('Turbo geht noch nach der Lösung', !!itemGrund(0, 'turbo'));
    await drueck('Falsch'); await ms(200);
    stimmt('Trostpunkte verbrennen den Turbo', G.teams[1].fx.turbo === 1);
    soll('Trost', G.teams[1].p, 50);
  },
  async schild_und_taschendieb() {
    neueShow(3); G.teams[0].fx = { schild: 1 }; G.teams[1].fx = { blut: G.teams[2].f };
    await start('blitz'); await bis(() => buzzLive); taste(0); await drueck('Antwort gesagt'); await drueck('Falsch'); await ms(900);
    soll('Schild fängt eigene Strafpunkte ab', G.teams[0].p, -75);
    stimmt('Schild ist weg', G.teams[0].fx.schild === 1);
    soll('Taschendieb greift bei 50 zu', G.teams[1].p, 50);
    punkte(1, 200); await ms(1000);
    soll('Taschendieb ab 100', punkteJetzt().slice(1), [150, 150]);
  },
  async extrazeit() {
    neueShow(2); const p = [await handy(0), await handy(1)]; G.teams[1].it = ['zeit'];
    await start('tempo'); await p[1].art('abcd'); p[1].s({ t: 'item', id: 'zeit' }); await ms(200);
    soll('liegt bereit', G.teams[1].fx.zeit, 1);
    await schnell(() => !G.teams[1].fx.zeit);
    stimmt('Nach Ablauf der Uhr bleibt Team 2 dran', p[1].z.feld.art === 'abcd');
    const k = p[1].z.feld.k; p[0].s({ t: 'abcd', k, v: 0 }); await ms(200);
    soll('Team 1 kann nicht mehr antworten', p[0].z.feld.v, -1);
    p[1].s({ t: 'abcd', k, v: 0 }); await ms(200);
    soll('Team 2 kann noch antworten', p[1].z.feld.v, 0);
  },
  async angriff_im_tempoquiz() {
    neueShow(2); const p = [await handy(0), await handy(1)]; G.teams[0].it = ['eis', 'kopf'];
    await start('tempo'); await p[1].art('abcd'); p[0].s({ t: 'item', id: 'eis', z: G.teams[1].f });
    await bis(() => p[1].fx.length);
    soll('Eis im Tempoquiz', p[1].fx[0].ms, 2000);
  },
  async erwischt() {
    neueShow(4); const p = [await handy(0), await handy(1), await handy(2), await handy(3)];
    await start('echt'); G.teams[0].fx = { fluch: 'Ihr dürft nur noch flüstern.' }; H.neu(); await ms(200);
    soll('Die anderen sehen den Fluch', p[1].z.fluche.length, 1); soll('Die Verfluchten nicht als Knopf', p[0].z.fluche.length, 0);
    p[1].s({ t: 'erw', f: G.teams[0].f }); await ms(200); soll('Einer reicht nicht', G.teams[0].p, 0);
    p[2].s({ t: 'erw', f: G.teams[0].f }); await ms(200); soll('Zwei von drei', G.teams[0].p, -50);
    p[3].s({ t: 'erw', f: G.teams[0].f }); p[1].s({ t: 'erw', f: G.teams[0].f }); await ms(200); soll('Danach ist Pause', G.teams[0].p, -50);
  },
  async countdown() {
    neueShow(3); const p = [await handy(0), await handy(1)];
    await start('echt'); await p[0].art('wahl');
    for (const h of p) { h.s({ t: 'wahl', k: h.z.feld.k, v: 0, ab: 1 }); await ms(80); }
    await ms(300); stimmt('Countdown startet zu früh', !$('#cd'));
    soll('Felder am PC nur ohne Handy', [0, 1, 2].map(i => getComputedStyle($(`#ein [data-t="${i}"]`)).visibility), ['hidden', 'hidden', 'visible']);
    $('[data-t="2"][data-o="0"]').click();
    stimmt('Countdown fehlt, wenn das letzte Team am PC wählt', !!await bis(() => $('#cd'), 1));
    const t = performance.now(); stimmt('Auswahl fehlt in der Leiste', !!$('#ein .vote')); await bis(() => !$('#ein .vote'));
    const s = (performance.now() - t) / 1000; stimmt(`Countdown dauert ${s.toFixed(1)} statt 3 Sekunden`, s > 2.5 && s < 3.8);
  },
  async finale_einsatz() {
    neueShow(3, { ev: 0, hilfe: 0 }, 'normal'); G.teams.forEach((t, i) => t.p = [2000, 1000, 0][i]);
    const p = [await handy(0), await handy(1), await handy(2)], stufe = i => { const e = $(`.kf[data-i="${i}"]`); return e ? Math.round(parseFloat(/calc\(([\d.]+)%/.exec(e.style.left)[1]) / 100 * $$('.treppe>i').length - .5) : null; };
    imSpiel = false; krone().catch(e => fehler.push(String(e.stack || e)));
    speed = 6; await drueck('Los gehts', 20); speed = 1;
    soll('Start: Vorsprung nach Punkten', [0, 1, 2].map(stufe), [4, 3, 1]);
    await p[0].art('liste'); stimmt(`Vorschau fehlt: ${p[0].z.feld.l[2].s}`, p[0].z.feld.l[2].s === 'richtig: Stufe 7, falsch: Stufe 1');
    stimmt(`Bei einer Stufe bleibt man stehen: ${p[0].z.feld.l[0].s}`, p[0].z.feld.l[0].s.endsWith('stehen bleiben'));
    [2, 1, 0].forEach((v, i) => p[i].s({ t: 'liste', k: p[i].z.feld.k, v }));
    speed = 4; await p[0].art('abcd', 15); speed = 1;
    const falsch = (H.richtig + 1) % 4, k = p[0].z.feld.k; p[0].s({ t: 'abcd', k, v: falsch }); p[1].s({ t: 'abcd', k, v: falsch }); p[2].s({ t: 'abcd', k, v: H.richtig });
    await schnell(() => knopf('Nächste Runde'));
    soll('drei, zwei und eine Stufe', [0, 1, 2].map(stufe), [1, 2, 2]);
  },
  // Im normalen Look ist jedes Spielbild eine eigene Zeichnung, sonst ein Ausschnitt aus einem Bogen. Fehlt der Zuschnitt, erscheinen alle auf einmal und verdecken den Bildschirm
  async spielbilder_zugeschnitten() {
    neueShow(3); for (const l of ['studio', 'pixel', 'schnitt']) {
      setzeLook(l); buehne(`<div class="intro"><div class="pic">${pic('pferde')}</div><div><h2>Test</h2></div></div>`); await bis(() => $('.intro .pic svg')?.getBoundingClientRect().width > 60, 3);
      const b = $('.intro .pic svg'), i = b.querySelector('image'), r = b.getBoundingClientRect(); if (l === 'studio') soll('studio: Zeichnung statt Bogen', [!i, b.childElementCount > 0], [true, true]); else soll(l + ': Zuschnitt am Bild', /^inset\(/.test(getComputedStyle(i).clipPath), true); stimmt(l + ': Bild ist sichtbar und kleiner als die halbe Bühne, Breite ' + Math.round(r.width), r.width > 60 && r.width < innerWidth * .5);
    }
    for (const id of Object.keys(SPB)) if (!/18$/.test(id)) stimmt('studio: Zeichnung für ' + id, !!BILD[id] || !SPIELE.some(s => s.id === id && s.nur !== 'heiss'));
    setzeLook('pixel'); for (const id of [...Object.keys(SPB), 'krone']) { const t = document.createElement('template'); t.innerHTML = id === 'krone' ? symB(id) : pic(id); const i = t.content.querySelector('image'), q = (i.style.clipPath.match(/[\d.]+px/g) || []).map(parseFloat), z = [q[0], q[1] ?? q[0], q[2] ?? q[0], q[3] ?? q[1] ?? q[0]], B = +i.getAttribute('width'), H = +i.getAttribute('height'); soll(id + ': genau ein Feld bleibt', [Math.round(B - z[1] - z[3]), Math.round(H - z[0] - z[2])], [120, 120]); }
    setzeLook('studio');
  },
  // Heller Text vor bewegtem Weiss ist unlesbar. Im normalen Look dürfen die Ringe Ton in Ton wandern, solange der Text auf beiden Tönen gut lesbar ist und bei einer Frage alles steht
  async hintergrund_still() {
    const hell = f => { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = f; c.fillRect(0, 0, 1, 1); const [r, g, b] = [...c.getImageData(0, 0, 1, 1).data].map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
    const kontrast = (a, b) => { const [x, y] = [hell(a), hell(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); }, laufen = () => document.getAnimations().filter(a => a.effect.target?.id === 'rings' && a.playState === 'running').length;
    neueShow(3); for (const l of ['pixel', 'schnitt']) { setzeLook(l); buehne('<h1>Test</h1>'); await ms(120); soll(l + ': bewegt sich hinter dem Text', laufen(), 0); }
    setzeLook('studio'); for (const g of ['orange', 'petrol', 'pink', 'gelb', 'beere', 'nacht']) { buehne('<h1>Test</h1>', g); await ms(30); const s = getComputedStyle(document.body), v = n => s.getPropertyValue(n).trim(), k = Math.min(kontrast(v('--t'), v('--g')), kontrast(v('--t'), v('--g2'))); stimmt(`studio ${g}: Text lesbar auf beiden Tönen, Kontrast ${k.toFixed(1)}`, k >= 4.5); }
    buehne('<div class="card"><p class="q">Frage?</p></div>', 'beere'); await ms(120); soll('studio: bei einer Frage steht der Hintergrund', laufen(), 0);
    stimmt('Kein Schnee hinter dem Text', !$('#schnee')); konfetti(40); await ms(60); soll('Konfetti liegt hinten', getComputedStyle($('#conf')).zIndex, '-1');
  },
  async finale_duell() {
    neueShow(3, { ev: 0, hilfe: 0 }, 'normal'); G.teams.forEach((t, i) => t.p = [3000, 1000, 0][i]); const p = [await handy(0), await handy(1), await handy(2)], stufe = i => Math.round(parseFloat(/calc\(([\d.]+)%/.exec($(`.kf[data-i="${i}"]`).style.left)[1]) / 100 * $$('.treppe>i').length - .5);
    krone().catch(e => fehler.push(String(e.stack || e))); speed = 8; await drueck('Los gehts', 20);
    for (let r = 0; r < 2; r++) { for (const h of p) { await bis(() => h.z.feld.art === 'liste'); h.s({ t: 'liste', k: h.z.feld.k, v: 0 }); } await bis(() => p.every(h => h.z.feld.art === 'abcd'), 15); for (const h of p) h.s({ t: 'abcd', k: h.z.feld.k, v: (H.richtig + 1) % h.z.feld.l.length }); await drueck('Nächste Runde', 20); }
    speed = 1; await p[0].art('buzz', 15); const vor = [0, 1, 2].map(stufe);
    p[0].s({ t: 'b' }); await p[0].art('laut'); p[0].s({ t: 'laut', v: 'gesagt' }); await bis(() => p[0].z.feld.s === 2); stimmt('Knopf nennt keine Stufen: ' + p[0].z.feld.p, /3 Stufen/.test(p[0].z.feld.p)); p[0].s({ t: 'laut', v: 'nein' });
    await p[1].art('buzz'); p[1].s({ t: 'b' }); await p[1].art('laut'); p[1].s({ t: 'laut', v: 'gesagt' }); await bis(() => p[1].z.feld.s === 2); p[1].s({ t: 'laut', v: 'ja' });
    await drueck('Nächste Runde', 15);
    soll('falsch zwei runter, richtig drei hoch, sonst nichts', [0, 1, 2].map(i => stufe(i) - vor[i]), [-2, 3, 0]);
    soll('Punkte bleiben im Finale gleich', punkteJetzt(), [3000, 1000, 0]);
  },
  async reihenfolge() {
    neueShow(3); const p = [await handy(0), await handy(1)];
    await start('reihe'); await p[0].art('sort'); await p[1].art('sort');
    soll('Alle haben dieselbe Liste', p[0].z.feld.l.map(x => x.t), p[1].z.feld.l.map(x => x.t));
    const g = p[0].z.feld, start0 = g.l.map(x => x.x), bst = l => l.map(x => 'ABCDE'[start0.indexOf(String(x))]).join('');
    p[0].s({ t: 'sort', k: g.k, l: ['0', '1', '2', '3', '4'], ab: 1 });
    p[1].s({ t: 'sort', k: g.k, l: ['1', '0', '2', '3', '4'], ab: 1 }); await ms(500);
    stimmt('Wartet nicht auf das Team am PC', !$('#cd'));
    const q = $('#q2'); q.focus(); q.value = bst([4, 3, 2, 1, 0]); q.dispatchEvent(new Event('input', { bubbles: true })); q.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    stimmt('Kein Countdown, obwohl alle fertig sind', !!await bis(() => $('#cd'), 1));
    stimmt('Antwort am PC bleibt sichtbar', q.classList.contains('geheim'));
    await schnell(() => knopf('Nächste Reihe'));
    soll('perfekt, ein Paar vertauscht, genau verkehrt', punkteJetzt(), [300, 250, 0]);
  },
  async reihenfolge_nichts_getan() {
    neueShow(2); const p = [await handy(0), await handy(1)];
    await start('reihe'); await p[0].art('sort'); p[0].s({ t: 'sort', k: p[0].z.feld.k, l: ['0', '1', '2', '3', '4'], ab: 1 });
    await schnell(() => knopf('Nächste Reihe'), 25); soll('Nichtstun bringt nichts', punkteJetzt(), [300, 0]);
  },
  async topliste() {
    neueShow(3); const p = [await handy(0), await handy(1), await handy(2)];
    await start('top'); await p[0].art('text'); const T = p[0].z.feld.q, L = DATEN.top.find(x => x.t === T).l;
    const tippe = async (h, v) => { const k = h.z.feld.k; h.s({ t: 'text', k, v, ab: 1 }); await bis(() => h.z.feld.k !== k || h.z.feld.art !== 'text', 2); };
    await tippe(p[0], L[0][0]); await tippe(p[0], L[1][0]); await tippe(p[1], L[0][0]);
    stimmt('Fernseher verrät Treffer', !$('.topl').textContent.includes(L[0][0]));
    await tippe(p[1], L[0][0]); stimmt('Doppelt kostet ein Leben: ' + p[1].z.feld.wir, /noch 3/.test(p[1].z.feld.wir));
    for (let q = 0; q < 3; q++) await tippe(p[2], 'Xyzzyqwertz ' + 'qwx'[q]);
    soll('Nach drei Fehlern raus', p[2].z.feld.t, 'Ihr seid raus');
    await drueck('Auflösen'); await schnell(() => knopf('Fertig'));
    soll('allein 100, geteilt 50', punkteJetzt(), [150, 50, 0]);
  },
  async falltuer() {
    neueShow(2); const p = [await handy(0), await handy(1)];
    await start('fall'); const g = await p[0].art('verteil');
    soll('Von Anfang an vier Türen', [g.l.length, $$('.tuer').length], [4, 4]);
    const stufe = () => DATEN.quiz.find(x => x.q === $('#stage .q').textContent)?.h; soll('Beginnt mittelschwer', stufe(), 2);
    p[0].s({ t: 'vert', k: g.k, v: [11, 0, 0, 0], ab: 1 }); await ms(200); soll('Mehr Jetons als man hat', p[0].z.feld.v, [0, 0, 0, 0]);
    const auf = c => [0, 1, 2, 3].map(j => j === c ? 10 : 0), c = H.spiel.richtig; p[0].s({ t: 'vert', k: g.k, v: auf(c), ab: 1 }); p[1].s({ t: 'vert', k: g.k, v: auf((c + 1) % 4), ab: 1 });
    await schnell(() => knopf('Weiter')); soll('20 Punkte pro Jeton, alle auf einer Tür', punkteJetzt(), [200, 0]);
    await drueck('Weiter'); const g2 = await bis(() => p[1].z.feld.art === 'verteil' && p[1].z.feld.k !== g.k && p[1].z.feld); soll('Gnadenjetons', g2?.n, 2);
    for (let r = 2; r < 4; r++) { await schnell(() => knopf('Weiter')); await drueck('Weiter'); }
    soll('Hört schwer auf', stufe(), 3);
  },
  async bust_zuerst_schaetzen() {
    neueShow(2); const p = [await handy(0), await handy(1)];
    await start('bust'); const g = await p[0].art('zahl'); const f = DATEN.bust.find(x => x.q === $('#stage .q').textContent);
    soll('Mit Handy kein Schätzfeld am PC', [0, 1].map(i => getComputedStyle($('#e' + i)).visibility), ['hidden', 'hidden']);
    p[0].s({ t: 'zahl', k: g.k, v: String(f.a), ab: 1 }); p[1].s({ t: 'zahl', k: g.k, v: String(f.a * 9), ab: 1 });
    const e = await p[0].art('wahl', 8); stimmt('Schätzung steht beim Setzen auf dem Handy', /Eure Schätzung/.test(e?.q)); soll('Fernseher verrät keine Schätzung', $$('#ein .te').map(x => /Schätzung/.test(x.innerText) || [f.a, f.a * 9].some(z => ![50, 100, 150].includes(z) && x.innerText.split(/\s+/).includes(num(z)))), [false, false]);
    await ms(700); stimmt('Setzen wird übersprungen', p[0].z.feld.art === 'wahl');
    p[0].s({ t: 'wahl', k: e.k, v: 2, ab: 1 }); p[1].s({ t: 'wahl', k: p[1].z.feld.k, v: 0, ab: 1 });
    await schnell(() => knopf('Nächste Frage')); soll('150 gesetzt und gewonnen, 50 verloren', punkteJetzt(), [300, -50]);
    soll('Alle stehen auf dem Strahl', $$('.zk.da').map(x => +x.dataset.i).sort(), [0, 1]); stimmt('Lösung fehlt', $('.zst-l.reveal .ans').textContent === num(f.a));
    stimmt('Sieger ist nicht markiert', $('.zk[data-i="0"]').classList.contains('win') && $('.zk[data-i="1"]').classList.contains('bust')); stimmt('Abstand fehlt', /zu viel, \+800/.test($('.zk[data-i="1"] .zk-d').textContent));
    soll('Auf der Leiste steht nichts doppelt', $('#ein').childElementCount, 0);
  },
  async bombe_ablehnen() {
    neueShow(4); const p = [await handy(0), await handy(1), await handy(2), await handy(3)];
    await start('bombe'); await drueck('Zünden'); await bis(() => p.some(h => h.z.feld.art === 'buzz'));
    const d = p.findIndex(h => h.z.feld.art === 'buzz'), z = i => p[(d + i) % 4]; await ms(500);
    z(0).s({ t: 'b' }); await bis(() => z(1).z.feld.art === 'buzz');
    soll('Einspruch dürfen alle ausser dem Team, das geworfen hat', [0, 1, 2, 3].map(i => !!z(i).z.feld.nb), [false, true, true, true]);
    z(1).s({ t: 'nein' }); stimmt('Ein Einspruch bringt die Bombe nicht zurück', !!await bis(() => z(0).z.feld.art === 'buzz', 2));
    await ms(500); z(0).s({ t: 'b' }); await bis(() => z(1).z.feld.nb); z(1).s({ t: 'nein' }); await bis(() => z(0).z.feld.art === 'buzz', 2);
    await ms(500); z(0).s({ t: 'b' }); await bis(() => z(2).z.feld.nb); soll('Nach zwei Einsprüchen ist für dieses Team Schluss', [1, 2, 3].map(i => !!z(i).z.feld.nb), [false, true, true]);
  },
  async bombe_viele_teams() {
    neueShow(5); const p = []; for (const i of [0, 1, 2, 3, 4]) p.push(await handy(i));
    await start('bombe'); await drueck('Zünden'); await bis(() => p.some(h => h.z.feld.art === 'buzz'));
    const d = p.findIndex(h => h.z.feld.art === 'buzz'), z = i => p[(d + i) % 5]; await ms(500);
    z(0).s({ t: 'b' }); await bis(() => z(2).z.feld.nb); z(2).s({ t: 'nein' }); await bis(() => /1 von 2/.test(z(2).z.feld.nb)); stimmt('Bei fünf Teams reicht schon ein Einspruch', z(1).z.feld.art === 'buzz');
    z(3).s({ t: 'nein' }); stimmt('Zwei Einsprüche bringen die Bombe nicht zurück', !!await bis(() => z(0).z.feld.art === 'buzz', 2));
  },
  // Der Knopf bleibt zwischen den Schlägen da, und blindes Hämmern bringt nichts
  async maulwurf_knopf_bleibt() {
    neueShow(2); const p = [await handy(0), await handy(1)], arten = new Set(); buehne(''); let zu = false;
    mini.maulwurf.f().then(() => zu = true, e => e === ABBR || fehler.push(String(e.stack || e))); await drueck('Bereit'); await p[0].art('buzz');
    const iv = setInterval(() => { if (!zu) arten.add(p[0].z.feld.art); p[0].s({ t: 'b' }); }, 60), weiss = setInterval(() => { const o = $('.loch .hoch'); if (o && !o.classList.contains('weg') && o.innerHTML === mw) p[1].s({ t: 'b' }); }, 30), mw = (() => { const t = document.createElement('div'); t.innerHTML = `<span>${pic('mi_maulwurf')}</span>`; return t.firstChild.innerHTML; })();
    await ms(9000); clearInterval(iv); clearInterval(weiss); await bis(() => [0, 1].every(i => /^[−-]?\d+$/.test($('.pv', tm(i)).textContent))); soll('Der Knopf ist immer da', [...arten], ['buzz']);
    const s = [0, 1].map(i => +$('.pv', tm(i)).textContent.replace('−', '-')); stimmt(`Wer hämmert, liegt vorne: ${s}`, s[0] < s[1]);
    abbruch(); DR.clear();
  },
  async letztes_spiel_ohne_rad() {
    neueShow(2); G.modi = ['blitz', 'echt']; const lauf = () => { studio().catch(e => { if (e !== ABBR) fehler.push(String(e)); }); return ms(300); };
    await lauf(); stimmt('Bei zwei Spielen fehlt das Rad', !!$('#rad')); abbruch(); await ms(100);
    G.fertig = ['blitz']; await lauf(); stimmt('Beim letzten Spiel dreht noch das Rad', !$('#rad') && !$('[data-w=rad]')); stimmt('Das letzte Spiel steht nicht da', $('#stage .gleich h2').textContent === sp('echt').n && $('[data-w=echt]')); abbruch();
  },
  async finale_start_und_thema() {
    neueShow(3, { ev: 0, hilfe: 0 }, 'normal'); G.teams.forEach((t, i) => t.p = [4000, 2000, 0][i]); const p = [await handy(0), await handy(1), await handy(2)];
    krone().catch(e => fehler.push(String(e.stack || e))); speed = 8; await drueck('Los gehts', 20); await p[0].art('liste');
    const n = $$('.treppe>i').length - 1, st = [0, 1, 2].map(i => Math.round(parseFloat(/calc\(([\d.]+)%/.exec($(`.kf[data-i="${i}"]`).style.left)[1]) / 100 * (n + 1) - .5));
    stimmt(`Alle starten im untersten Drittel: ${st} von ${n}`, st[0] > st[2] && st[2] === 1 && st[0] <= n / 3);
    const th = /^Thema (.+), (mittel|schwer)\./.exec(p[0].z.feld.q); stimmt('Das Thema steht beim Setzen auf dem Handy: ' + p[0].z.feld.q, !!th);
    for (const h of p) h.s({ t: 'liste', k: h.z.feld.k, v: 0 }); await p[0].art('abcd', 15); soll('Die Frage passt zum Thema', $('#kp2 .cat').textContent, th?.[1]);
  },
  async musik_aus() {
    neueShow(2); G.phase = 'show'; const an = Ton.m; if (!Ton.m) $('#bMus').click();
    setze('laut', 0); soll('Aus in den Einstellungen', [Ton.m, opt('laut'), $('#bMus').getAttribute('aria-pressed')], [false, 0, 'false']);
    setze('laut', .1); soll('Leise schaltet wieder ein', [Ton.m, opt('laut')], [true, .1]); $('#bMus').click(); soll('Knopf oben und Einstellung stimmen überein', opt('laut'), 0);
    setze('laut', .2); if (Ton.m !== an) $('#bMus').click();
  },
  async wer_von_euch() {
    neueShow(3); const p = [await handy(0, 'A1'), await handy(0, 'A2'), await handy(0, 'A3'), await handy(1, 'B1'), await handy(2, 'C1')];
    await start('euch'); const g = await p[0].art('leute'), j = n => g.l.findIndex(x => x.n.startsWith(n)), wahl = (h, n) => h.s({ t: 'leute', k: g.k, v: j(n) });
    soll('Eigenes Team gesperrt', g.l.map(x => !!x.zu), [true, true, true, false, false]);
    wahl(p[0], 'A2'); await ms(200); soll('Für sich selbst stimmen', p[0].z.feld.v, -1);
    wahl(p[0], 'B1'); wahl(p[1], 'B1'); wahl(p[2], 'B1'); wahl(p[3], 'C1'); wahl(p[4], 'B1');
    await schnell(() => knopf('Geschichte')); stimmt('B1 gewinnt nicht: ' + $('#eus').textContent, $('#eus').textContent.startsWith('B1'));
    soll('Volle Punkte für Teams, die richtig liegen', punkteJetzt(), [150, 0, 150]);
  },
  async grosses_team_ueberstimmt_nicht() {
    neueShow(4); const p = [await handy(0, 'A1'), await handy(0, 'A2'), await handy(0, 'A3'), await handy(1, 'B1'), await handy(2, 'C1'), await handy(3, 'D1')];
    await start('euch'); const g = await p[0].art('leute'), wahl = (h, n) => h.s({ t: 'leute', k: g.k, v: g.l.findIndex(x => x.n.startsWith(n)) });
    [['B1', 0], ['B1', 1], ['B1', 2], ['C1', 3], ['D1', 4], ['C1', 5]].forEach(([n, i]) => wahl(p[i], n));
    await schnell(() => knopf('Geschichte')); stimmt('Drei Handys aus einem Team schlagen zwei Teams: ' + $('#eus').textContent, $('#eus').textContent.startsWith('C1'));
  },
  async joker_mit_deckel() {
    neueShow(3, { j2: 1, j3: 1 }); G.teams[2].jk = { 2: 0, 3: 0, 5: 0 }; const p = [await handy(0), await handy(1), await handy(2)];
    spielen('blitz').catch(e => { if (e !== ABBR) fehler.push(String(e)); });
    const g = await p[0].art('wahl'); soll('Auswahl', g.l, ['Keiner', '×2', '×3']); stimmt('Team ohne Joker wählt mit', p[2].z.feld.art !== 'wahl');
    p[0].s({ t: 'wahl', k: g.k, v: 2, ab: 1 }); await ms(200); stimmt('Fernseher verrät den Joker', !$('.vt').classList.contains('offen') && $('.vt').classList.contains('verdeckt'));
    p[1].s({ t: 'wahl', k: g.k, v: 0, ab: 1 }); await drueck('Los gehts', 8);
    soll('Joker verbraucht', [G.teams[0].jk[3], G.teams[1].jk[3]], [0, 1]);
    punkte(0, 150); punkte(1, 150); soll('×3', punkteJetzt(), [450, 150, 0]);
    punkte(0, 150); punkte(0, 150); soll('noch unter der Grenze', G.teams[0].p, 1350); punkte(0, 500); soll('höchstens 1500 extra', G.teams[0].p, 950 + 1500);
    abbruch(); await ms(300);
  },
  async joker_ohne_grenze() {
    neueShow(2, { jd5: 0 }); jokR[0] = { m: 4, rest: jDeckel(5) }; hud(); punkte(0, 2000); soll('×5 ohne Grenze', G.teams[0].p, 10000); soll('Eigene Grenze', (G.opt.jd2 = 1200, jDeckel(2)), 1200); jokR = {};
  },
  async joker_blind() {
    neueShow(2, { j2: 1, jwann: 'rad', folge: 'rad' }); G.modi = ['blitz', 'tempo']; G.fertig = []; const p = [await handy(0), await handy(1)];
    let id = null; studio().then(x => id = x, e => fehler.push(String(e))); await drueck('Rad drehen'); const g = await p[0].art('wahl');
    stimmt('Spiel ist schon bekannt', !/Blitzduell|Tempoquiz/.test($('#stage').textContent)); stimmt('Rad dreht schon', !$('#rad'));
    p[0].s({ t: 'wahl', k: g.k, v: 1, ab: 1 }); p[1].s({ t: 'wahl', k: g.k, v: 0, ab: 1 });
    await schnell(() => id); stimmt('Kein Spiel gezogen: ' + id, ['blitz', 'tempo'].includes(id));
    spielen(id).catch(e => { if (e !== ABBR) fehler.push(String(e)); }); await drueck('Los gehts', 5);
    soll('Joker gilt, ohne nochmals zu fragen', [jokR[0]?.m, jokR[1]?.m, G.teams[0].jk[2], G.teams[1].jk[2]], [1, undefined, 0, 1]); abbruch(); await ms(300);
  },
  async joker_zurueck() {
    neueShow(2, { j2: 1 }); const p = [await handy(0), await handy(1)];
    spielen('blitz').catch(e => { if (e !== ABBR) fehler.push(String(e)); });
    const g = await p[0].art('wahl'); p[0].s({ t: 'wahl', k: g.k, v: 1, ab: 1 }); p[1].s({ t: 'wahl', k: g.k, v: 0, ab: 1 });
    await bis(() => knopf('Los gehts'), 8); abbruch(); await ms(300); soll('Vor dem Start abgebrochen', G.teams[0].jk[2], 1);
  },
  async ereignisse() {
    neueShow(4); hud(); const setz = r => { G.teams.forEach((t, i) => t.p = [1000, 800, 600, 200][i]); regel = r; return punkteJetzt(); };
    let vor = setz({ kopf: 0 }); [100, 200, 200, 0].forEach((x, i) => punkte(i, x)); abrechnen(vor); soll('Kopfgeld geteilt', punkteJetzt().map((x, i) => x - vor[i]), [100, 350, 350, 0]);
    vor = setz({ bund: [[0, 3], [1, 2]] }); [300, 100, 100, 0].forEach((x, i) => punkte(i, x)); abrechnen(vor); soll('Bündnis behält Punkte', punkteJetzt().map((x, i) => x - vor[i]), [450, 100, 100, 150]);
    vor = setz({ robin: [0, [2, 3]] }); punkte(0, 300); await ms(900); soll('Robin Hood an die hintere Hälfte', punkteJetzt().map((x, i) => x - vor[i]), [200, 0, 50, 50]);
  },
  async einer_buzzert() {
    neueShow(2, { einb: 1 }); const p = [await handy(0, 'A1'), await handy(0, 'A2'), await handy(1)];
    await start('blitz'); await bis(() => p[0].z.feld.art === 'buzz' || p[1].z.feld.art === 'buzz'); await ms(150);
    const x = p[0].z.feld.art === 'buzz' ? 0 : 1; soll('Nur ein Handy hat den Buzzer', p[1 - x].z.feld.art, 'schau');
    p[1 - x].s({ t: 'b' }); await ms(200); stimmt('Das andere buzzert trotzdem', !$('.buzzed')); p[x].s({ t: 'b' }); stimmt('Buzzer geht nicht', !!await bis(() => $('.buzzed'), 2));
  },
  async buehne_frei() {
    neueShow(3); const p = [await handy(0), await handy(1), await handy(2)];
    await start('buehne'); await drueck('Begriff aufs Handy'); const g = await p[0].art('geheim'); await drueck('Bereit');
    await p[1].art('buzz'); stimmt('Vorspielende sehen den Begriff nicht mehr', p[0].z.feld.art === 'geheim');
    p[1].s({ t: 'b' }); await p[1].art('laut'); p[1].s({ t: 'laut', v: 'gesagt' }); await bis(() => p[1].z.feld.s === 2); soll('Begriff zum Prüfen', p[1].z.feld.a, g.w);
    p[1].s({ t: 'laut', v: 'ja' }); await bis(() => $('#stage .reveal')); await ms(200); soll('300 fürs Erkennen, 60 Prozent davon fürs Vorspielen', punkteJetzt(), [180, 300, 0]);
  },
  async kein_urteil() {
    neueShow(3); const p = [await handy(0), await handy(1), await handy(2)];
    await start('blitz'); await p[0].art('buzz'); p[0].s({ t: 'b' }); await p[0].art('laut'); p[0].s({ t: 'laut', v: 'gesagt' }); await bis(() => p[0].z.feld.s === 2);
    stimmt('Ohne Urteil steht die Show', !!await schnell(() => p[1].z.feld.art === 'buzz')); soll('Gilt als falsch', punkteJetzt(), [-75, 0, 0]);
  },
  async uhr_bei_echt() {
    neueShow(2); const p = [await handy(0), await handy(1)];
    await start('echt'); await p[0].art('wahl'); stimmt('Uhr fehlt', !!$('#clock'));
    p[0].s({ t: 'wahl', k: p[0].z.feld.k, v: 0, ab: 1 });
    stimmt('Ohne Antwort geht es nie weiter', !!await schnell(() => $('#stage .reveal')));
  },
  async eigene_musik() {
    const an = Ton.s; Ton.init(); Ton.setS(true); await ms(300);
    await mitSongs({ '01 - Testband - Erster Ton.wav': wav(30, 4, .05), 'Testband - Zweiter Ton.wav': wav(25, 0, .9, 330), 'Testband_-_Dritter.wav': wav(25, .5) }, async () => {
      // Stille weg, gleiche Lautstärke
      await eigenListe();
      const l = await Promise.all(EIGEN.songs.map(eigenLade)), a = l.find(x => x.ti === 'Erster Ton'), b = l.find(x => x.ti === 'Zweiter Ton');
      soll('gelesen', l.map(x => x?.ti).sort(), ['Dritter', 'Erster Ton', 'Zweiter Ton']);
      stimmt(`Stille am Anfang ist noch da: ${a.stueck.getChannelData(0).findIndex(x => Math.abs(x) > .02) / a.stueck.sampleRate} s`, a.stueck.getChannelData(0).findIndex(x => Math.abs(x) > .02) < a.stueck.sampleRate * .1);
      soll('Ausschnitt in Sekunden', Math.round(a.stueck.duration), 20);
      stimmt('Leiser und lauter Song klingen verschieden laut', Math.abs(a.laut * .05 / (b.laut * .9) - 1) < .1);
      neueShow(3, { lied: 'eigen' });
      const p = [await handy(0), await handy(1)];
      await start('ohr');
      await p[0].art('buzz');
      const titel = EIGEN.songs.map(s => s.ti), verraten = () => titel.some(t => $('#stage').textContent.includes(t) || JSON.stringify(p.map(h => h.z)).includes(t));
      stimmt('Der Titel steht schon da', !verraten());
      // Erst wenn die Fanfare vom Anfang verklungen ist, gehört alles Hörbare dem Song
      await ms(3500); await drueck('Mehr hören'); await ms(200);
      stimmt('Es ist nichts zu hören', await pegel(500) > .03);
      // Offenes Fenster: still, danach wieder von vorne
      ueber('<p>Pause</p><button data-a="zu">x</button>'); await ms(500);
      stimmt('Bei offenem Fenster läuft die Musik weiter', await pegel(400) < .02);
      zu(); await ms(150); stimmt('Nach der Pause kommt die Musik nicht zurück', await pegel(500) > .03);
      p[0].s({ t: 'b' }); await p[0].art('laut'); await ms(1500);
      stimmt('Beim Antworten läuft die Musik weiter', await pegel(300) < .05);
      p[0].s({ t: 'laut', v: 'gesagt' });
      const f = await bis(() => p[0].z.feld.s === 2 && p[0].z.feld);
      stimmt(`Die Lösung auf dem Handy ist «${f?.a}»`, titel.includes(f?.a));
      stimmt('Die Lösung ist auf einem anderen Handy', !titel.some(t => JSON.stringify(p[1].z).includes(t)));
      p[0].s({ t: 'laut', v: 'ja' }); await bis(() => $('#stage .reveal'));
      soll('Punkte nach der zweiten Stufe', punkteJetzt(), [200, 0, 0]);
      await ms(3500); stimmt('Bei der Auflösung ist nichts zu hören', await pegel(500) > .03);
      // Der Jubel im Zwischenstand dauert rund zwei Sekunden, der Song liefe noch über zehn
      abbruch(); await ms(3500);
      stimmt('Nach dem Abbruch läuft der Song weiter', await pegel(300) < .02);
    });
    Ton.setS(an);
  },
  async eigene_musik_kaputt() {
    Ton.init();
    await mitSongs({ 'A - Kaputt.mp3': new Uint8Array(5000).fill(7).buffer, 'B - Still.wav': wav(5, 5), 'C - Gut.wav': wav(6) }, async () => {
      neueShow(2, { lied: 'eigen' });
      const da = await ohrWahl(3);
      soll('eigene Songs in der Auswahl', da.filter(x => !Array.isArray(x)).length, 3);
      const l = []; for (const s of da) l.push(await eigenLade(s));
      soll('spielbar', l.filter(Boolean).map(x => x.ti), ['Gut']);
      soll('als unlesbar gemerkt', Object.keys(EIGEN.kaputt).sort(), ['A - Kaputt.mp3', 'B - Still.wav']);
      soll('nächstes Mal nur noch der gute, Rest nachgespielt', (await ohrWahl(5)).map(x => Array.isArray(x) ? 'nach' : x.ti).sort(), ['Gut', 'nach', 'nach']);
      // Eine Datei verschwindet mitten im Spiel: Es kommt ein anderes Lied
      const e = await ohrLied({ d: 'weg.mp3', g: 5, ti: 'Weg', ko: '' }, eigenLade, []);
      stimmt('Kein Ersatz für eine verschwundene Datei', e.ti && e.ti !== 'Weg');
    });
  },
  async ohrwurm_auswahl() {
    for (const [mo, n] of [['normal', LIEDER.length], ['heiss', DATEN18.lieder.length]]) {
      neueShow(3, { lied: 'nach' }, 'omega'); spielM = mo; used = {};
      // Fünf lange Abende hintereinander: kein Lied doppelt, höchstens ein Weihnachtslied pro Spiel
      const alle = [];
      for (let i = 0; i < 5; i++) { const l = await ohrWahl(7); soll(`${mo}: Runden`, l.length, 7); stimmt(`${mo}: mehr als ein Weihnachtslied`, l.filter(x => WEIHLIED.test(x[0])).length < 2); alle.push(...l.map(x => x[0])); }
      soll(`${mo}: verschiedene Lieder in fünf Abenden (von ${n})`, new Set(alle).size, 35);
    }
    spielM = null;
    await mitSongs(Object.fromEntries([...Array(9)].map((_, i) => [`X - Lied ${i}.wav`, wav(1)])), async () => {
      neueShow(3, { lied: 'mix' }); const l = await ohrWahl(7); soll('gemischt: eigene', l.filter(x => !Array.isArray(x)).length, 4);
      const l2 = await ohrWahl(7), d = l => l.filter(x => !Array.isArray(x)).map(x => x.d); soll('im zweiten Spiel neue', d(l2).filter(x => !d(l).includes(x)).length, 4);
      G.opt.lied = 'nach'; soll('nur nachgespielt', (await ohrWahl(5)).every(Array.isArray), true);
    });
  },
  // Wer näher dran ist, steht auf dem Strahl auch näher, und kein Ausreisser fällt vom Bildschirm
  async bust_strahl() {
    for (const b of [1.003, 1.5, 2, 5]) for (const a of [1, 36, 6469952]) {
      const l = [0, a / b / 1000, a / b * .9, a / b, a * .999, a, a * b, a * b * 1.1, a * 50, a * 1e15].map(v => strahlOrt(v, a, b));
      stimmt(`Reihenfolge bei ${a} und Faktor ${b}: ${l}`, l.every((x, i) => !i || x >= l[i - 1] - 1e-9) && l[0] >= 2 && l.at(-1) <= 98); stimmt('Lösung nicht in der Mitte', Math.abs(l[5] - 50) < 1e-9);
      const nah = v => Math.abs(strahlOrt(v, a, b) - 50), u = a * (1 - (1 - 1 / b) * .9), o = a + (a - u) * 1.05; stimmt('Im sicheren Bereich täuscht der Massstab', nah(u) < nah(o)); }
    for (const xs of [[50, 50, 50, 50, 50], [3, 3, 3, 97, 97], [1, 2, 3, 4], [97]]) { const w = 100 / Math.max(4, xs.length), p = legeAus(xs, w); stimmt(`Schilder decken sich: ${p}`, p.every((x, i) => x >= w / 2 - .01 && x <= 100 - w / 2 + .01 && (!i || x - p[i - 1] >= w - .02))); }
    soll('Abstand in Worten', [daneben(75, 100), daneben(100, 100), daneben(0, 5)], ['25 zu wenig, −25\u00a0%', 'Genau richtig!', '5 zu wenig, −100\u00a0%']);
  },
  async bust_ideen_im_team() {
    neueShow(2); const p = [await handy(0, 'Mia'), await handy(0, 'Beat'), await handy(1, 'Lea')];
    await start('bust'); const g = await p[0].art('zahl'), f = DATEN.bust.find(x => x.q === $('#stage .q').textContent);
    p[1].s({ t: 'zahl', k: g.k, v: String(f.a * 3) }); await ms(100); p[0].s({ t: 'zahl', k: g.k, v: String(f.a), ab: 1 }); p[2].s({ t: 'zahl', k: g.k, v: String(f.a), ab: 1 });
    await schnell(() => knopf('Einsätze stehen')); await drueck('Einsätze stehen'); await schnell(() => knopf('Nächste Frage'));
    const t = $('.zk[data-i="0"]').textContent; stimmt('Wer hatte welche Idee? ' + t, t.includes('Mia ' + kurzZahl(f.a)) && t.includes('Beat ' + kurzZahl(f.a * 3)));
    stimmt('Ein einzelnes Handy hat keine Ideenliste', !$('.zk[data-i="1"] .zk-i'));
  },
  async wand_auswahl_und_faire_wahl() {
    neueShow(10); const p = await handy(0), dran = new Set(), vor = [...(used.wand || [])];
    await start('wand'); let erst = true;
    for (let z = 0; z < 10; z++) {
      await bis(() => $('.wand') && $('.tm.on') && !$('.wzeig'));
      if (!z) soll('Brett', [$$('.wand .c').length, $$('.wand button').length], [5, 25]);
      soll('Noch so viele Fragen', +$('.wkopf p b')?.textContent || 1, 10 - z);
      const i = +$('.tm.on').dataset.t; dran.add(i);
      if (i === 0) { const w = await p.art('wand'); soll('Felder am Handy', [w.c.length, w.c[0].l.length], [5, 5]); p.s({ t: 'feld', k: w.k, f: w.c[0].l.find(x => !x.z).f }); } else $('.wand [data-f^="0-"]:enabled, .wand button:enabled').click();
      const t = await bis(() => $('.wzeig')); stimmt('Kategorie und Punkte fehlen', !!t && !!$('h2', t).textContent && /\d+ Punkte/.test($('.wz-p', t).textContent) && $('.wz-t', t).textContent.includes(G.teams[i].n));
      if (erst) { erst = false; const t0 = performance.now(); stimmt('Die Frage steht sofort da', !$('#stage .q')); await bis(() => $('#stage .q')); const d = performance.now() - t0; stimmt(`Tafel stand ${d | 0} ms`, d > 1500 && d < 2600); }
      speed = 12; await bis(() => $('#stage .q')); await drueck('Niemand weiss es'); if (z < 9) await drueck('Weiter'); }
    speed = 1; soll('Jedes Team hat einmal gewählt', dran.size, 10);
    abbruch(); await ms(200); stimmt('Unberührte Kategorien gelten als verbraucht', used.wand.length - vor.length <= 5 && used.wand.length - vor.length >= 1);
  },
  async wand_ungespielt_zurueck() {
    neueShow(2); used.wand = []; await start('wand'); await bis(() => $('.wand')); soll('Beim Ziehen reserviert', used.wand.length, 5); abbruch(); await ms(200); soll('Nichts gespielt, nichts verbraucht', used.wand.length, 0);
    await start('wand'); await bis(() => $('.wand')); $('.wand button:enabled').click(); await bis(() => $('#stage .q')); abbruch(); await ms(200); soll('Nur die gespielte Kategorie ist weg', used.wand.length, 1);
  },
  async angriff_dauer() {
    neueShow(3); const p = [await handy(0), await handy(1), await handy(2)], gib = () => { for (const o of [HITZ, SERIE, EISZ]) for (const k in o) delete o[k]; G.teams[0].it = ['eis', 'kopf', 'tinte']; p[1].fx.length = 0; };
    await start('tempo'); await p[1].art('abcd'); gib(); p[0].s({ t: 'item', id: 'kopf', z: G.teams[1].f }); await bis(() => p[1].fx.length); soll('Kopfstand im Tempoquiz', p[1].fx[0].ms, 5000); abbruch(); await ms(400);
    await start('echt'); await p[1].art('wahl'); for (const [id, w] of [['eis', 6000], ['kopf', 12000], ['tinte', 14000]]) { gib(); einsetzen(0, id, 1); await bis(() => p[1].fx.length); soll(id + ' sonst', p[1].fx[0].ms, w); } abbruch(); await ms(400);
    imSpiel = true; aktuell = SPIELE.find(s => s.id === 'arena'); gib(); einsetzen(0, 'eis', 1); await bis(() => p[1].fx.length); soll('Eis bei Geschicklichkeit', p[1].fx[0].ms, 1500); imSpiel = false;
  },
  async schonzeit() {
    neueShow(3); const p = [await handy(0), await handy(1), await handy(2)], f = G.teams[1].f, rest = () => Math.round((HITZ[f] - performance.now()) / 1000);
    await start('echt'); G.teams[0].it = ['kopf', 'eis', 'fluch', 'blut', 'spion']; H.neu(); await p[1].art('wahl');
    stimmt('Erster Angriff geht', einsetzen(0, 'kopf', 1)); await ms(200);
    soll('Danach ist Team 2 geschützt', ziele(0, 'eis'), [2]); soll('Das Handy nennt den Grund', p[0].z.tasche.find(x => x.k === 'eis').n[f], 's'); soll('Team 2 weiss davon', p[1].z.ruhe, 1);
    stimmt('Schonzeit gilt nicht', !einsetzen(0, 'eis', 1) && G.teams[0].it.includes('eis')); stimmt('Das Zeichen auf der Kachel fehlt', !!$('.treff', tm(1)));
    p[1].s({ t: 'fxaus' }); await ms(200); soll('Nach dem Angriff 20 Sekunden Ruhe', rest(), 20); stimmt('Zeichen bleibt stehen', !$('.treff', tm(1)));
    delete HITZ[f]; einsetzen(0, 'eis', 1); soll('Nach dem zweiten Treffer lange Ruhe', rest(), 81);
    delete HITZ[G.teams[2].f]; einsetzen(0, 'fluch', 2); HITZ[G.teams[2].f] = 0; G.teams[1].it = ['fluch']; H.neu(); await ms(100); soll('Kein zweiter Fluch auf dasselbe Team', zielGrund(1, 2, 'fluch'), 'x');
  },
  async spiegel() {
    neueShow(3); const p = [await handy(0), await handy(1), await handy(2)]; await start('echt'); await p[0].art('wahl');
    G.teams[1].it = ['spiegel']; stimmt('Spiegel lässt sich aufstellen', einsetzen(1, 'spiegel')); G.teams[0].it = ['eis', 'blut', 'fluch', 'kopf'];
    einsetzen(0, 'eis', 1); await bis(() => p[0].fx.length); soll('Der Angriff trifft den Absender', [p[0].fx[0]?.k, p[1].fx.length, eisig(0), eisig(1)], ['eis', 0, true, false]); stimmt('Der Spiegel ist verbraucht', !G.teams[1].fx.spiegel);
    for (const k in HITZ) delete HITZ[k]; G.teams[1].fx = { spiegel: 1 }; einsetzen(0, 'blut', 1); soll('Taschendieb kommt zurück', [G.teams[0].fx.blut, G.teams[1].fx.blut], [G.teams[1].f, undefined]);
    for (const k in HITZ) delete HITZ[k]; G.teams[1].fx = { spiegel: 1 }; G.teams[0].fx = { spiegel: 1 }; einsetzen(0, 'fluch', 1); soll('Spiegel gegen Spiegel: niemand wird getroffen', [G.teams[0].fx, G.teams[1].fx], [{}, {}]);
    for (const k in HITZ) delete HITZ[k]; G.teams[1].fx = { schild: 1 }; einsetzen(0, 'kopf', 1); await ms(100); soll('Schild lässt nichts durch', [p[1].fx.length, G.teams[1].fx.schild], [0, undefined]); stimmt('Auch nach dem Schild gibt es Ruhe', zielGrund(0, 1, 'kopf') === 's');
  },
  async magnet() {
    neueShow(3); await start('blitz'); G.teams[0].it = ['magnet', 'magnet']; soll('Leere Taschen', itemGrund(0, 'magnet'), 'Alle Taschen sind leer');
    G.teams[1].it = ['turbo']; stimmt('Magnet zieht', einsetzen(0, 'magnet', 1)); soll('Das Item wechselt das Team', [G.teams[0].it, G.teams[1].it], [['magnet', 'turbo'], []]);
    G.teams[2].it = ['zeit']; G.teams[2].fx = { spiegel: 1 }; einsetzen(0, 'magnet', 2); soll('Mit Spiegel verliert der Absender eines', [G.teams[0].it, G.teams[2].it], [[], ['zeit', 'turbo']]);
  },
  async wette() {
    neueShow(4); await start('blitz'); await bis(() => buzzLive); G.teams[0].it = ['wette']; G.teams[3].it = ['wette', 'wette']; const vor = punkteJetzt();
    stimmt('Wette geht zu Beginn', einsetzen(0, 'wette') && einsetzen(3, 'wette')); punkte(0, 300); punkte(1, 100);
    soll('Nach den ersten Punkten ist Schluss', itemGrund(3, 'wette') && wetteOffen(), false); G.teams[2].it = ['wette']; soll('auch für die anderen', itemGrund(2, 'wette'), 'Zu spät, das Spiel läuft schon'); punkte(2, 50);
    abrechnen(vor); soll('gewonnen 200, verloren 50', punkteJetzt(), [500, 100, 50, -50]); stimmt('Wette ist vorbei', !G.teams[0].fx.wette && !G.teams[3].fx.wette);
    G.teams[1].fx = { wette: 1 }; G.teams[1].it = []; abrechnen(punkteJetzt()); soll('Ohne Punkte im Spiel kommt sie zurück', [G.teams[1].it, G.teams[1].p], [['wette'], 100]);
  },
  async handschlag() {
    neueShow(2); G.teams[0].it = ['handschlag']; await start('blitz'); soll('Zu zweit bringt er nichts', itemGrund(0, 'handschlag'), 'Geht ab drei Teams'); abbruch(); await ms(400);
    neueShow(3); G.teams[0].it = ['handschlag']; await start('blitz'); const vor = punkteJetzt(); punkte(1, 600); G.teams[1].fx = { schild: 1, spiegel: 1 }; stimmt('Ein Schild hält ihn nicht auf', einsetzen(0, 'handschlag', 1) && G.teams[1].fx.schild === 1);
    punkte(0, 150); punkte(1, 300); abrechnen(vor); soll('Ein Drittel vom anderen, ab dem Handschlag', punkteJetzt(), [250, 950, 0]);
    G.teams[0].it = ['handschlag']; const v2 = punkteJetzt(); einsetzen(0, 'handschlag', 1); punkte(1, 1500); abrechnen(v2); soll('höchstens 200', G.teams[0].p, 450);
  },
  async items_im_finale() {
    neueShow(3); const p = [await handy(0), await handy(1), await handy(2)]; imFinale = true; try {
      G.teams[0].it = ['eis', 'kopf', 'salat', 'turbo', 'wette', 'handschlag', 'magnet']; soll('Gesperrt im Finale', ['turbo', 'wette', 'handschlag', 'magnet'].map(k => itemGrund(0, k)), Array(4).fill('Geht nicht im Finale'));
      stimmt('Eiswürfel geht im Finale', einsetzen(0, 'eis', 1)); await bis(() => p[1].fx.length); soll('Eis im Finale kürzer', p[1].fx[0].ms, 3000); soll('Lange Schonzeit', Math.round((HITZ[G.teams[1].f] - performance.now()) / 1000), 63);
      stimmt('Zweiter Angriff auf ein anderes Team', einsetzen(0, 'kopf', 2)); for (const k in HITZ) delete HITZ[k]; soll('Mehr als zwei gibt es nicht', itemGrund(0, 'salat'), 'Im Finale gibt es höchstens 2 Angriffe pro Team');
      stimmt('Im Finale gibt es nur passende Items', zufallItem(40).every(k => ITEMS[k].fin)); H.spiel = { richtig: 0, feld: () => ({ art: 'abcd', k: 'x', q: 'F', l: ['a', 'b', 'c', 'd'], v: -1 }) }; G.teams[0].it = ['spick']; stimmt('Spickzettel geht', einsetzen(0, 'spick')); await ms(150); soll('Er streicht im Finale nur eine Antwort', p[0].z.feld.weg?.length, 1);
    } finally { imFinale = false; H.spiel = null; H.richtig = null; badges(); }
    soll('Danach ist der Zähler leer', ANGR.size, 0);
  },
  async nachschub() {
    neueShow(4); G.teams[0].it = []; for (let q = 0; q < 6; q++) gibItem(0); soll('Nichts doppelt, solange es anderes gibt', new Set(G.teams[0].it).size, 6);
    gibItem(0, 3); soll('Höchstens sieben', G.teams[0].it.length, 7); soll('Ohne Handys keine Handyitems', zufallItem(200).filter(k => HANDYI.has(k)), []);
    neueShow(2); stimmt('Kein Handschlag zu zweit', !zufallItem(200).includes('handschlag')); G.opt.iaus = Object.keys(ITEMS).filter(k => k !== 'magnet'); soll('Abgeschaltete fehlen', [...new Set(zufallItem(20))], ['magnet']);
    neueShow(2); await start('blitz'); const r = Math.random; for (const [x, w] of [[.1, 0], [.5, 100], [.8, 200], [.97, 400]]) { const p0 = G.teams[0].p; G.teams[0].it = ['los']; Math.random = () => x; einsetzen(0, 'los'); Math.random = r; await ms(1700); soll('Glückslos bei ' + x, G.teams[0].p - p0, w); }
  },
  // Mehrere auf einem Feld: Wer löst es aus? Die Regel für sich, mit allen Sonderfällen
  async finale_feld_regel() {
    neueShow(4);
    soll('Rakete: wer zuerst geantwortet hat', werLoest('rakete', [0, 1, 2], [3, 1, 5]), 1);
    soll('Geschenk: ebenso', werLoest('geschenk', [0, 1, 2], [3, 1, 5]), 1);
    soll('Banane: wer zuletzt geantwortet hat', werLoest('banane', [0, 1, 2], [3, 1, 5]), 2);
    soll('Nur wer darauf steht, zählt', [werLoest('rakete', [0, 2], [3, 1, 5]), werLoest('banane', [0, 1], [3, 1, 5])], [0, 0]);
    soll('Keine Antwort ist die späteste', [werLoest('rakete', [0, 1], [null, 9]), werLoest('banane', [0, 1], [null, 9])], [1, 0]);
    soll('Allein auf dem Feld', [werLoest('rakete', [2], [1, 1, null]), werLoest('banane', [2], [1, 1, null])], [2, 2]);
    const l = new Set(Array.from({ length: 60 }, () => werLoest('banane', [0, 1, 2], [null, 4, null]))); soll('Zwei ohne Antwort: Los', [...l].sort(), [0, 2]);
  },
  // Ohne Handy stoppt die Taste die Zeit. Wer danach zu lange wartet, dessen Klick zählt
  async finale_zeittaste() {
    neueShow(3); buehne('<h2>Test</h2>'); const zeit = [null, null, null], u = stoppuhr(), lauf = alleWaehlen(['1', '2']), los = zeitTasten(zeit, u), klick = (i, o) => $(`#ein [data-t="${i}"][data-o="${o}"]`).click();
    stimmt('Die Taste steht nicht auf der Kachel', getComputedStyle($('.key', tm(0))).display !== 'none');
    taste(0); await ms(400); taste(1); await ms(600); klick(1, 0); klick(0, 1); klick(2, 0);
    stimmt('Team 1 hat zuerst gedrückt: ' + zeit, zeit[0] < .3 && zeit[1] > .3 && zeit[1] < .8 && zeit[2] > .9);
    const vor = zeit[0]; await ms(200); klick(0, 1); soll('Nochmals dieselbe Antwort ändert nichts', zeit[0], vor); klick(0, 0); stimmt('Wer die Antwort wechselt, bekommt eine neue Zeit', zeit[0] > 1);
    los(); u.weg(); soll('Danach steht wieder der Buchstabe da', $('.key', tm(0)).textContent, G.teams[0].k); await drueck('Auflösen'); await lauf;
  },
  // Vor der Kronenfrage wählt das Team oben eine von drei Kategorien. Die Frage ist schwer, auch wenn sonst «leicht» gilt
  async finale_kategorie() {
    neueShow(3, { ev: 0, hilfe: 0, fstufe: 'leicht' }, 'normal'); G.teams.forEach((t, i) => t.p = [2000, 1000, 0][i]); const p = [await handy(0), await handy(1), await handy(2)];
    for (const [n, a] of [['quiz', null], ['games', ohneGames?.()]]) { if (a) setze('themaus', a); for (let i = 0; i < 20; i++) { const l = schwereKats(); soll(n + ': drei verschiedene Kategorien', [l.length, new Set(l).size], [3, 3]); for (const c of l) { const f = schwereFrage(c); soll(n + ': schwere Frage aus der Kategorie', [f.h, f.cat], [3, c]); } } } setze('themaus', []);
    // Schwarzfahrer: gleich ganz oben
    const echt = treppe; let stand; window.treppe = treppe = (ST, feld, pos, ...a) => { stand = [ST, pos]; return echt(ST, feld, pos, ...a); };
    try {
      krone().catch(e => fehler.push(String(e.stack || e))); speed = 6; await drueck('Los gehts', 20); await p[0].art('liste'); stand[1][0] = stand[0] - 1; stand[1][1] = stand[0] - 1;
      for (const h of p) h.s({ t: 'liste', k: h.z.feld.k, v: 0 }); for (const h of p) await h.art('abcd', 15);
      { const k = p[0].z.feld.k, r = H.richtig; p[0].s({ t: 'abcd', k, v: r }); p[1].s({ t: 'abcd', k, v: r }); p[2].s({ t: 'abcd', k, v: (r + 1) % 2 }); }
      await drueck('Weiter', 20); await drueck('Kategorie wählen', 10); speed = 1;
      const g = await p[0].art('wahl'); stimmt('Kategorien fehlen auf dem Handy', g?.l?.length === 3); stimmt('Uhr fehlt', !!$('#clock')); soll('Wer nicht oben steht, schaut zu', p[2].z.feld.art, 'schau'); if (!g) return;
      p[0].s({ t: 'wahl', k: g.k, v: 1, ab: 1 }); p[1].s({ t: 'wahl', k: g.k, v: 1, ab: 1 }); speed = 4;
      stimmt('Keine Kronenfrage', !!await bis(() => $('#kp2 .card .cat'), 20)); soll('Die Frage kommt aus der gewählten Kategorie', $('#kp2 .card .cat').textContent, g.l[1].trim());
      const q = $('#kp2 .q').textContent, x = DATEN.quiz.find(y => y.q === q); soll('Die Kronenfrage ist schwer', x?.h, 3);
    } finally { window.treppe = treppe = echt; }
  },
  async krakel_lohn() {
    neueShow(3);
    const p = [await handy(0), await handy(1), await handy(2)];
    await start('krakel'); await drueck('Los gehts');
    const m = await bis(() => p.find(x => x.z.feld.art === 'malen')), z = p.indexOf(m), q = (z + 1) % 3, r = p[q];
    stimmt('Mehr als ein Wort zum Zeichnen: ' + m.z.feld.w, !/\s/.test(m.z.feld.w));
    soll('Wert am Anfang', [$('#up').textContent, $('#lo').textContent], ['300', '180']);
    await bis(() => m.z.feld.lohn === 180); soll('Lohn auf dem Handy, das zeichnet', m.z.feld.lohn, 180);
    stimmt('Wert fehlt auf dem Buzzer', !!await bis(() => /300 Punkte/.test(r.z.feld.s)));
    speed = 8; await bis(() => +$('#up').textContent <= 240, 20); r.s({ t: 'b' }); await r.art('laut'); speed = 1;
    const w = +$('#up').textContent, lohn = Math.round(w * .06) * 10;
    stimmt('Wert liegt ausserhalb: ' + w, w >= 150 && w <= 240); soll('Lohn fällt mit', +$('#lo').textContent, lohn);
    r.s({ t: 'laut', v: 'gesagt' }); await bis(() => r.z.feld.s === 2); r.s({ t: 'laut', v: 'ja' }); await bis(() => G.teams[z].p > 0);
    const e = [0, 0, 0]; e[q] = w; e[z] = lohn; soll('Punkte für beide Seiten', punkteJetzt(), e); soll('H.lohn aufgeräumt', H.lohn, null);
  },
  async flunker_ablehnen() {
    const alt = zieh; zieh = (k, n, f) => k === 'bluff' ? alt('bluff', n).map(() => ({ q: 'Welches Tier trug die Krone?', a: 'Eine Katze', l: ['Ein Hund', 'Ein Pferd', 'Ein Esel', 'Ein Huhn'], fact: 'x' })) : alt(k, n, f);
    try {
      neueShow(3);
      const p = [await handy(0), await handy(1), await handy(2)], ab = async (i, v) => { const n = p[i].z.feld.lu?.n || 0; p[i].s({ t: 'text', k: p[i].z.feld.k, v, ab: 1 }); return bis(() => p[i].z.feld.lu?.n > n && p[i].z.feld.lu); };
      await start('flunker'); for (const x of p) await x.art('text');
      let u = await ab(0, 'Katzen'); soll('Katzen abgelehnt', u.ok, 0);
      stimmt('Fernseher verrät die Ablehnung', !tm(0).classList.contains('ok') && !/Katze|Ablehn|Abgelehnt/i.test($('#stage').textContent + tm(0).textContent));
      u = await ab(0, 'Ein Löwe'); soll('Löwe angenommen', [u.ok, u.t], [1, 'Ein Löwe']); stimmt('Leiste zeigt fertig', tm(0).classList.contains('ok'));
      u = await ab(0, 'die Katze'); soll('Zweite Ablehnung lässt die Lüge stehen', [u.ok, u.alt], [0, 'Ein Löwe']);
      await ab(1, 'Wal'); await ab(2, 'Wale');
      for (const x of p) await x.art('liste', 15);
      const l = p[0].z.feld.l.map(x => x.t), k = p[0].z.feld.k;
      soll('Wal und Wale sind eine Lüge', l.filter(x => /^Wale?$/.test(x)).length, 1); stimmt('Löwe fehlt', l.includes('Ein Löwe'));
      const wal = l.findIndex(x => /^Wale?$/.test(x)); soll('Beide sind Urheber', [p[0], p[1], p[2]].map(x => !!x.z.feld.l[wal].z), [false, true, true]);
      p[0].s({ t: 'liste', k, v: l.indexOf('Eine Katze') }); p[1].s({ t: 'liste', k, v: l.indexOf('Eine Katze') }); p[2].s({ t: 'liste', k, v: l.indexOf('Ein Löwe') });
      await schnell(() => $('#stage .reveal'));
      soll('Zweimal abgelehnt gibt 50 statt 200, plus 100 fürs Reinlegen', punkteJetzt(), [150, 200, 0]);
    } finally { zieh = alt; }
  },
  async flunker_alle_antworten() {
    neueShow(10); const p = []; for (let i = 0; i < 10; i++) p.push(await handy(i));
    const W = ['Xylophon', 'Bratwurst', 'Teleskop', 'Gummistiefel', 'Marmelade', 'Dudelsack', 'Vorhang', 'Zirkuszelt', 'Lawine', 'Kompost'];
    await start('flunker'); for (const [i, x] of p.entries()) { const f = await x.art('text', 20); x.s({ t: 'text', k: f.k, v: W[i], ab: 1 }); }
    for (const x of p) await x.art('liste', 20);
    soll('Elf Antworten am Fernseher', $$('.lueg .lg').length, 11); soll('Alle Lügen auf dem Handy', W.filter(w => !p[0].z.feld.l.some(x => x.t === w)), []);
    stimmt('Uhr zu kurz', +$('#clock').textContent > 45);
    p.forEach((x, i) => x.s({ t: 'liste', k: x.z.feld.k, v: p[0].z.feld.l.findIndex(y => y.t === W[(i + 1) % 10]) }));
    const t0 = performance.now(); await bis(() => $('#stage .reveal'), 25); const s = (performance.now() - t0) / 1000;
    stimmt(`Auflösung dauert ${s.toFixed(1)} s`, s < 20); soll('Jede Lüge hat ein Opfer', punkteJetzt(), W.map(() => 50));
  },
  async waehlen_am_pc_elf() {
    neueShow(10); buehne('<h2>Test</h2>'); let w; alleWaehlen([...Array(11)].map((_, j) => String(j + 1)), 'Auflösen', { sek: 40 }).then(x => w = x, () => {});
    await ms(1200); soll('Knöpfe je Team', $$('#ein [data-t="9"][data-o]').length, 11);
    const schlecht = $$('#ein [data-o]').map(b => b.getBoundingClientRect()).find(r => r.width < 18 || r.height < 18 || r.right > innerWidth || r.bottom > innerHeight);
    stimmt(`Knopf zu klein oder ausserhalb von ${innerWidth} × ${innerHeight}: ${JSON.stringify(schlecht)}`, !schlecht);
    for (let i = 0; i < 10; i++) $(`#ein [data-t="${i}"][data-o="${i + 1}"]`).click();
    await drueck('Auflösen'); await bis(() => w); soll('Wahl bis elf', w, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  },
  // Der Erste ist der Boss: Liegt er richtig, prallt alles ab. Liegt er falsch, macht jede richtige Antwort Schaden
  async bosskampf_gegen_den_ersten() {
    neueShow(3, { items: 0 }); G.teams.forEach((t, i) => t.p = [100, 900, 300][i]); hud();
    const p = [await handy(0), await handy(1), await handy(2)]; await start('boss');
    stimmt('Kampf beginnt nicht', !!await bis(() => knopf('Kampf beginnen'))); await ms(300); soll('Handy des Ersten', p[1].z.feld.t, 'Ihr seid der Boss!'); stimmt('Die anderen sehen den Namen des Bosses', p[0].z.feld.t.includes(G.teams[1].n));
    await drueck('Kampf beginnen'); const leben = () => +$('#hpt').textContent.replace(/[^\d ]/g, '').split(' ')[0], voll = leben(); soll('Lebenspunkte', voll, bossLeben(3, [1, 1, 2, 2, 3]));
    const runde = async w => { await bis(() => p.every(h => h.z.feld.art === 'wahl')); const r = H.richtig; w.forEach((ok, i) => p[i].s({ t: 'wahl', k: p[i].z.feld.k, v: ok ? r : (r + 1) % 4, ab: 1 })); await schnell(() => knopf('Nächster Angriff') || knopf('Weiter')); };
    await runde([1, 1, 1]); soll('Boss richtig: kein Schaden', leben(), voll); soll('Alle Richtigen bekommen 50', punkteJetzt(), [150, 950, 350]);
    await drueck('Nächster Angriff'); await runde([1, 0, 0]); soll('Boss falsch, einer von zwei trifft', leben(), voll - 50); soll('Nur der Treffer zählt', punkteJetzt(), [200, 950, 350]);
    // Zwei volle Treffer mit doppeltem Schaden: Jetzt fällt er
    for (let q = 0; q < 2 && leben() > 0; q++) { await drueck('Nächster Angriff'); await runde([1, 0, 1]); }
    soll('Boss am Boden', leben(), 0); const vor = punkteJetzt(); await drueck('Weiter'); await schnell(() => punkteJetzt()[0] > vor[0]); await ms(200); soll('Siegbonus nur für die Angreifer', punkteJetzt().map((x, i) => x - vor[i]), [150, 0, 150]);
  },
  // Bei Gleichstand muss jedes führende Team drankommen können, sonst niemand
  async der_erste_und_das_los() {
    neueShow(4); const wer = n => new Set(Array.from({ length: n }, () => spitze().e)); soll('Null Punkte: alle im Los', [...wer(200)].sort(), [0, 1, 2, 3]);
    G.teams.forEach((t, i) => t.p = [500, 900, 900, 0][i]); soll('Gleichstand: nur die Ersten', [...wer(200)].sort(), [1, 2]); G.teams[2].p = 901; soll('Allein vorne', [[...wer(50)], spitze().los], [[2], false]);
    regel.dunkel = true; soll('Stromausfall verrät den Ersten nicht', wer(200).size, 4); regel = {};
    for (const T of [2, 3, 4, 10]) for (const sieg of [true, false]) { const p = gegenPunkte(T, 0, sieg, Array.from({ length: T }, (_, i) => i ? i : null)).p, q = gegenPunkte(T, 0, !sieg, Array.from({ length: T }, (_, i) => i ? i : null)).p; stimmt(`Verlieren lohnt sich mit ${T} Teams`, sieg ? p[0] > q[0] : p.slice(1).every((x, i) => x > q[i + 1])); }
    G.opt.gegen = 0; stimmt('Ausgeschaltet kommen sie trotzdem', !Array.from({ length: 12 }, () => zieheMini(5)).flat().some(k => mini[k].g) && !mixListe('mini').some(id => mini[id.slice(3)]?.g)); G.opt.gegen = 1; miniTopf = []; stimmt('Eingeschaltet kommen sie nie', Array.from({ length: 12 }, () => zieheMini(5)).flat().some(k => mini[k].g));
  },
  // Penalty: gleiche Ecke wie der Torwart heisst gehalten, wer nicht schiesst, trifft nicht
  async penalty() {
    neueShow(3); G.teams[0].p = 500; hud(); const p = [await handy(0), await handy(1), await handy(2)], vor = punkteJetzt(); mini.torwart.f().catch(e => { if (e !== ABBR) fehler.push(String(e.stack || e)); });
    await bis(() => knopf('Bereit')); await ms(300); soll('Handy des Torwarts', p[0].z.feld.t, 'Ihr gegen alle!'); await drueck('Bereit'); const n = torRunden(3);
    for (let r = 0; r < n; r++) { await bis(() => p.every(h => h.z.feld.art === 'wahl')); const stand = +$('.gg-st b').textContent; if (r < 2) soll('Auf dem Handy steht die Ecke', p[1].z.feld.l, ['Links', 'Mitte', 'Rechts']); [0, 0, 1].forEach((v, i) => p[i].s({ t: 'wahl', k: p[i].z.feld.k, v, ab: 1 })); await schnell(() => +$('.gg-st b')?.textContent > stand); soll(`Runde ${r + 1}: eine Parade`, +$('.gg-st b').textContent - stand, r === n - 1 ? 2 : 1); await schnell(() => $('.gg-ende') || p[0].z.feld.art !== 'wahl'); }
    stimmt('Ende fehlt', !!await schnell(() => $('.gg-ende'))); await ms(300); soll('5 Paraden bei 4 nötigen: Der Erste gewinnt, der beste Schütze bekommt den Trostpreis', punkteJetzt().map((x, i) => x - vor[i]), [250, 0, 100]);
  },
  // Nervenballon: Wer aussteigt, sieht es nur auf dem eigenen Handy. Bühne, Leiste, Ton und die anderen Handys bleiben genau gleich
  async ballon_geheim() {
    neueShow(4); const p = [await handy(0), await handy(1), await handy(2)], R0 = Math.random, toene = []; Ton.hook(n => toene.push(n)); let fertig = false;
    Math.random = () => .16; mini.ballon.f().then(() => fertig = true, e => { fertig = true; if (e !== ABBR) fehler.push(String(e.stack || e)); }); Math.random = R0; await drueck('Aufblasen'); await bis(() => p.every(h => h.z.feld.art === 'buzz'));
    // Die Leiste blendet sich beim ersten Zeigen ein, das gehört nicht zum Ballon
    await bis(() => !$('#hud').classList.contains('rein'), 3);
    const sicht = () => $('#leiste').outerHTML + '|' + $('.bl-tx').outerHTML + '|' + $('#ctl').innerHTML + $('#where').textContent + document.querySelectorAll('#stage *').length, vor = sicht(), andere = JSON.stringify(p[1].z); toene.length = 0;
    p[0].s({ t: 'b' }); await bis(() => p[0].z.feld.aus, 2); soll('Eigenes Handy bestätigt', [p[0].z.feld.aus, p[0].z.feld.l], [true, 'Draussen']); await ms(150);
    soll('Bildschirm verrät nichts', sicht() === vor, true); soll('Das andere Handy auch nicht', JSON.stringify(p[1].z) === andere, true); stimmt('Emojis nur für Ausgestiegene wären ein Hinweis', p[0].z.feld.art === 'buzz' && p[1].z.feld.art === 'buzz');
    const anders = () => { const n = sicht(); let q = 0; while (q < n.length && n[q] === vor[q]) q++; return n === vor ? '' : `ab Zeichen ${q}: ${n.slice(Math.max(0, q - 60), q + 60)} | vorher: ${vor.slice(Math.max(0, q - 60), q + 60)}`; };
    taste(3); await ms(200); soll('Auch die Taste am PC bleibt unsichtbar', anders(), ''); p[1].s({ t: 'b' }); p[2].s({ t: 'b' }); await ms(500);
    soll('Alle draussen: Bildschirm gleich, der Ballon wächst weiter', [anders(), !!$('#bl') && $('#bl').style.opacity !== '0', fertig], ['', true, false]); stimmt('Der Ton verrät den Ausstieg: ' + [...new Set(toene)], toene.every(t => ['pump', 'dehn'].includes(t)));
    stimmt('Auflösung fehlt', !!await schnell(() => $$('.bsk-f').length === 4)); stimmt('Kommt nicht zum Schluss', !!await schnell(() => fertig)); soll('Zuletzt ausgestiegen gewinnt, Team 1 war das erste', [G.teams[0].p, Math.max(...punkteJetzt())], [0, 300]);
  },
};
/* Proberunde: Danach ist alles genau wie vorher, und das echte Spiel beginnt mit anderen Fragen */
// Drückt am PC, was gerade zu drücken ist. Liefert die Funktion zum Aufhören
const draengler = () => {
  const iv = setInterval(() => {
    for (const e of document.querySelectorAll('#ein input:not([type=range])')) if (!e.value) { e.value = '7'; e.dispatchEvent(new Event('input', { bubbles: true })); }
    document.querySelectorAll('#ein .vt').forEach(v => { if (!v.querySelector('[aria-pressed=true]')) v.querySelector('button:enabled')?.click(); });
    document.querySelectorAll('#ein .fvt .ft').forEach(v => v.querySelector('[data-d="99"]')?.click());
    if ($('#stage .pads')) G.teams.forEach((_, i) => Math.random() < .3 && taste(i));
    document.querySelector('.wand button:enabled,.kisten button:enabled,.wahl18 button')?.click();
    const te = $('#te'); if (te) { te.value = 'xyz'; te.onkeydown?.(new KeyboardEvent('keydown', { key: 'Enter' })); }
    if (!knopf('Jetzt gilts')) [...document.querySelectorAll('#ctl button:enabled:not(.pknopf)')].find(b => !/beenden|Anderer Begriff/.test(b.textContent))?.click();
  }, 90);
  return () => clearInterval(iv);
};
const lage = () => JSON.stringify({ G, used, faktor, jokR, regel, preisF, stand: localStorage.getItem('vr_g'), gespielt: localStorage.getItem('vr_used'), kunst: KUNST.length, topf: miniTopf });
async function probeSpielen(id, { handys = 0, heiss: h = false } = {}) {
  if (h) setzeModus('heiss');
  try {
    neueShow(3, { ev: 0, istart: 2, malus: 1 }); for (let i = 0; i < handys; i++) await handy(i);
    G.teams.forEach((t, i) => { t.p = [700, 300, -50][i]; t.s = { ok: i, buzz: 2, buzzT: 3.5 }; t.fx = i ? {} : { schild: 1, turbo: 1 }; });
    spielen(id).catch(e => { if (e !== ABBR) fehler.push(String(e.stack || e)); });
    if (!await bis(() => knopf('Los gehts') && knopf('Proberunde'), 8)) { fehler.push('Im Vorspann fehlt «Proberunde»: ' + $('#ctl').textContent); return; }
    // Der Joker ist hier schon gesetzt und muss die Probe überleben
    jokR[0] = { m: 1, rest: 800 }; faktor[1] = 1; save(); await ms(80);
    const vor = lage(), alt = JSON.parse(JSON.stringify(used)); speed = 14; knopf('Proberunde').click();
    stimmt('Kein Band am Fernseher', !!await bis(() => $('#pband'), 2));
    const halt = draengler(); let inG = '', gespielt = false;
    const da = await bis(() => { if ($('#pband')) { inG = localStorage.getItem('vr_g'); if (!$('.ptitel') && !$('.intro')) gespielt = true; } return knopf('Jetzt gilts'); }, 32); halt();
    if (!da) { fehler.push(`Die Probe endet nicht: ${$('#where').textContent}, Knöpfe ${$('#ctl').textContent}, Bühne ${$('#stage').textContent.slice(0, 80)}`); return; }
    stimmt('In der Probe wurde nichts gespielt', gespielt); stimmt('Während der Probe wurde gespeichert', JSON.parse(vor).stand === inG);
    await ms(1200 / speed + 120); const nach = lage();
    if (nach !== vor) { const a = JSON.parse(vor), b = JSON.parse(nach); for (const k in a) if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) fehler.push(`Nach der Probe anders: ${k}: ${JSON.stringify(b[k])?.slice(0, 300)} statt ${JSON.stringify(a[k])?.slice(0, 300)}`); }
    stimmt('Das Band bleibt hängen', !$('#pband')); speed = 4; knopf('Jetzt gilts').click();
    stimmt('Das echte Spiel beginnt nicht', !!await bis(() => !$('#bSkip').hidden && !/Alles klar/.test($('#stage').textContent) && !/Proberunde/.test($('#where').textContent) && $('#stage').children.length, 6)); await ms(500);
    const wieder = Object.keys(used).flatMap(k => used[k].filter(x => !alt[k]?.includes(x) && PR.gezogen.get(k)?.has(x)).map(x => k + ' ' + x));
    soll('Probefragen im echten Spiel', wieder, []); if (fehler.length === 0 && window.fehlerSpiel) fehler.push(String(window.fehlerSpiel));
    abbruch(); await ms(300); abbruch();
  } finally { speed = 1; if (h) { setzeModus('normal'); } }
}
// Verschiedene Spielarten, mit und ohne Handys. Danach alle übrigen Spiele der Reihe nach
for (const id of ['tempo', 'blitz', 'wand', 'krakel', 'pferde', 'boss', 'loot', 'bombe', 'fall', 'hoelle', 'arena', 'verbot']) REGELN['probe_' + id] = () => probeSpielen(id, { handys: 3 });
SPIELE.filter(s => s.id !== 'eure').forEach((s, i) => { REGELN['probealle_' + s.id] = () => probeSpielen(s.id, { handys: s.handy ? 3 : i % 3 ? 0 : 2, heiss: s.nur === 'heiss' }); });
Object.assign(REGELN, {
  async proberunde_wunsch() {
    neueShow(3); const p = [await handy(0), await handy(1), await handy(2)]; spielen('blitz').catch(e => { if (e !== ABBR) fehler.push(String(e.stack || e)); });
    await bis(() => p[0].z.probe?.l); soll('Alle Handys sehen den Knopf', p.map(h => h.z.probe?.l), ['Proberunde', 'Proberunde', 'Proberunde']);
    p[0].s({ t: 'probe' }); await bis(() => p[1].z.probe.n === 1); soll('Eine von zwei nötigen Stimmen', [p[1].z.probe.n, p[1].z.probe.g, p[0].z.probe.du], [1, 2, true]); stimmt('Eine Stimme reicht schon', !$('#pband'));
    p[0].s({ t: 'probe' }); await bis(() => p[1].z.probe.n === 0); soll('Der Wunsch lässt sich zurücknehmen', p[1].z.probe.n, 0);
    p[0].s({ t: 'probe' }); p[1].s({ t: 'probe' }); stimmt('Die Mehrheit startet keine Probe', !!await bis(() => $('#pband'), 3)); await bis(() => p[2].z.probe?.an); soll('Band auf allen Handys', p.map(h => h.z.probe?.an), [1, 1, 1]);
    await p[2].art('buzz'); G.teams[2].it = ['los']; stimmt('Items gehen in der Probe', !G.teams[0].it.length);
    p[2].s({ t: 'gm', an: 1, n: 'Regie' }); await ms(200); p[2].s({ t: 'pkt', f: G.teams[0].f, d: 100 }); await ms(200); soll('Der Game Master korrigiert Punkte, die gleich wieder weg sind', G.teams[0].p, 0);
    $('#bSkip').click(); stimmt('«Probe beenden» führt nicht zur Frage danach', !!await bis(() => knopf('Jetzt gilts'), 3));
    p[2].s({ t: 'probe' }); stimmt('Der Game Master startet nicht allein', !!await bis(() => $('#pband'), 3)); $('#bSkip').click(); await drueck('Jetzt gilts', 4); await bis(() => buzzLive, 4); stimmt('Danach steht noch «Probe» auf dem Handy', !p[0].z.probe); abbruch(); await ms(200);
  },
  async proberunde_minispiel() {
    neueShow(2); const p = [await handy(0), await handy(1)]; await start('hoelle'); await bis(() => knopf('Kurz proben'));
    const n = $('#stage .intro h2').textContent; await bis(() => p[0].z.feld.t === n); stimmt('Die Regeln des Minispiels fehlen auf dem Handy: ' + JSON.stringify(p[0].z.feld), p[0].z.feld.l?.length > 1); G.teams[0].p = 40; save(); const wo0 = $('#where').textContent, vor = lage();
    knopf('Kurz proben').click(); speed = 14; const halt = draengler(), da = await bis(() => knopf('Jetzt gilts'), 30); halt(); speed = 1; stimmt('Die kurze Probe endet nicht', !!da); await ms(200);
    { const a = JSON.parse(vor), b = JSON.parse(lage()); soll('Alles wie vorher', Object.keys(a).filter(k => JSON.stringify(a[k]) !== JSON.stringify(b[k])), []); } soll('Gleiches Spiel, gleiche Runde', [$('#where').textContent, $('#stage .intro ul').children.length > 1], [wo0, true]);
    await drueck('Jetzt gilts'); await ms(300); stimmt('Danach kommt nicht dasselbe Minispiel', !$('.intro') && !!await bis(() => $('#stage').children.length)); abbruch(); await ms(200);
    neueShow(2, { probemini: 0 }); await start('hoelle'); await bis(() => knopf('Los')); stimmt('Abgeschaltet und trotzdem da', !knopf('Kurz proben')); abbruch(); await ms(200);
  },
  async proberunde_einstellung() {
    const los = () => spielen('blitz').catch(e => { if (e !== ABBR) fehler.push(String(e.stack || e)); });
    neueShow(2, { proberunde: 'aus' }); los(); await bis(() => knopf('Los gehts')); stimmt('Aus heisst aus', !knopf('Proberunde')); abbruch(); await ms(300);
    PR.kennt.clear(); neueShow(2, { proberunde: 'auto' }); los(); stimmt('Automatisch: Die Probe ist nicht der Hauptknopf', !!await bis(() => /Proberunde starten/.test($('#ctl .p')?.textContent)));
    knopf('Ohne Probe').click(); stimmt('Ohne Probe geht es nicht los', !!await bis(() => buzzLive, 4) && !$('#pband')); abbruch(); await ms(300);
    neueShow(2, { proberunde: 'auto' }); los(); stimmt('Ein bekanntes Spiel will wieder geprobt werden', !!await bis(() => knopf('Los gehts'), 4)); abbruch(); await ms(300);
  }
});
/* Verzögerung: Das Bild kommt 300 ms später am Fernseher an, gespielt wird nach dem, was man sieht */
const SPAET = 300, mitVerzug = async (ms, f) => { const alt = store.get('verzug', 0); Verzug.setz(ms); try { return await f(); } finally { store.set('verzug', alt); } };
// Schaut einem Arenaspiel zu: ruft bei jedem gezeichneten Bild f(Argumente der Zeichnung) auf
const zuschauen = (name, f) => { const alt = AS[name]; AS[name] = (...a) => { f(...a); return alt(...a); }; return () => AS[name] = alt; };
const laeuft = f => { f.catch(e => { if (e !== ABBR) fehler.push(String(e.stack || e)); }); };
async function turmProbe(verzug) {
  setzeLook('studio'); neueShow(2); stufe = 0; let S = null; const film = [], n = 6; let gedrueckt = 0;
  const weg = zuschauen('turm', (x, s, t) => { S = s; const j = performance.now(), q = s[0]; film.push({ j, p: q.p, u: q.st.at(-1).x, n: q.st.length });
    // Was die Person jetzt sieht, ist SPAET alt. Sie drückt, sobald der Block darin genau über dem Turm steht
    const k = film.findLastIndex(b => b.j <= j - SPAET), b = film[k], v = film[k - 1];
    if (t && v && b.n === q.st.length && v.n === b.n && gedrueckt < b.n && b.n <= n && (v.p - b.u) * (b.p - b.u) <= 0) { gedrueckt = b.n; setTimeout(() => taste(0)); } });
  try { await mitVerzug(verzug, async () => { laeuft(turm()); await bis(() => S && (S[0].tot || S[0].st.length > n), 30); await ms(50); }); } finally { weg(); }
  const r = { hoch: S[0].st.length - 1, breit: S[0].w / S[0].st[0].w }; abbruch(); DR.clear(); await ms(200); return r;
}
async function reflexProbe(verzug, warteMs) {
  neueShow(2); buehne(''); let r = null;
  await mitVerzug(verzug, async () => { laeuft(mini.reflex.f()); await bis(() => $('#rx')?.textContent === 'Jetzt!'); const t = performance.now(); while (performance.now() - t < warteMs) await ms(4); taste(0); await ms(60);
    r = { text: $('#rx').textContent, kachel: $('.pv', tm(0)).textContent }; });
  abbruch(); DR.clear(); await ms(200); return r;
}
Object.assign(REGELN, {
  async verzug_turm() {
    const mit = await turmProbe(SPAET), ohne = await turmProbe(0);
    // Der simulierte Finger ist auf einem langsamen Rechner selbst ein bis zwei Bilder zu spät, das kostet pro Block etwa vier Prozent Breite
    stimmt(`Mit Ausgleich fällt der Block nicht dort, wo man ihn sah: ${JSON.stringify(mit)}`, mit.hoch === 6 && mit.breit > .7);
    stimmt(`Ohne Ausgleich müsste der Turm schmal sein oder fallen: ${JSON.stringify(ohne)}`, ohne.hoch < 6 || ohne.breit < .6);
  },
  async verzug_reflex() {
    // Gelb sieht man nach 300 ms, gedrückt wird 240 ms danach
    const mit = await reflexProbe(SPAET, SPAET + 240), z = parseFloat(mit.text); stimmt(`Mit Ausgleich zählt die Zeit ab dem gesehenen Gelb: ${mit.text}`, z > .22 && z < .33);
    const ohne = await reflexProbe(0, SPAET + 240); stimmt(`Ohne Ausgleich fehlen 300 ms: ${ohne.text}`, parseFloat(ohne.text) > .52);
    const frueh = await reflexProbe(SPAET, 120); soll('Vor dem gesehenen Gelb ist zu früh', frueh.kachel, 'Zu früh'); const f0 = await reflexProbe(0, 120); stimmt(`Ohne Verzögerung gilt derselbe Druck: ${f0.text}`, parseFloat(f0.text) < .2);
  },
  // Ein Druck, der 300 ms zu spät kommt, muss dasselbe ergeben wie einer ohne Verspätung. Ereignisse kommen genau einmal
  async verzug_zurueckspulen() {
    neueShow(2); buehne('<i class="pads" hidden></i>'); await mitVerzug(SPAET, async () => {
      const F = [{ x: 0, y: 0, d: 1, tot: 0 }, { x: 0, y: 0, d: 1, tot: 0 }], bilder = []; let t = 0, gedreht = null, gezeichnet = 0, unecht = 0; const ev = [];
      await spulen(16, { F, merke: () => ({ t, F: merkL(F) }), stelle: s => { ({ t } = s); stellL(F, s.F); }, mal() { gezeichnet++; if (sicht(F)[0].tot && !F[0].tot) unecht++; bilder.push({ j: performance.now(), t });
        const b = bilder.findLast(b => b.j <= performance.now() - SPAET); if (gedreht === null && b?.t >= 40) { gedreht = b.t; setTimeout(() => taste(0)); } },
        schritt() { t++; F.forEach((f, i) => { if (f.tot) return; f.x += f.d; if (f.x > 50) { f.tot = t; ereignis(() => ev.push(i)); } }); return t >= 90; }, taste: (i) => { F[i].d = -1; } });
      stimmt(`Umgedreht bei Schritt ${gedreht}, danach bei ${F[0].x}, erwartet ${2 * gedreht - 90}`, Math.abs(F[0].x - (2 * gedreht - 90)) <= 5);
      soll('Nur Team 2 stösst an, und das genau einmal', ev, [1]); soll('Niemand ist am Bildschirm zu früh raus', unecht, 0); });
    stimmt('Zufall ist nach dem Spulen nicht wieder frei', saat === null && spul === null);
  },
  // Team 1 drückt zuerst, aber sein Handy braucht länger
  async buzzer_nach_gedrueckter_zeit() {
    neueShow(2); const p = [await handy(0, 'A', { netz: 45, uhr: -3000 }), await handy(1, 'B', { uhr: 90000 })]; await ms(1800);
    await start('blitz'); await bis(() => p.every(h => h.z.feld.art === 'buzz')); p[0].druck(); await ms(15); p[1].druck(); await bis(() => $('.buzzed'));
    stimmt('Es zählt die Ankunft und nicht der Druck: ' + $('.buzzed').textContent, $('.buzzed').textContent.includes(G.teams[0].n)); abbruch(); await ms(300);
    await mitVerzug(-1, async () => { spielen('blitz').catch(() => {}); await drueck('Los gehts'); await bis(() => p.every(h => h.z.feld.art === 'buzz')); p[0].druck(); await ms(15); p[1].druck(); await bis(() => $('.buzzed')); stimmt('Ausgeschaltet zählt die Ankunft', $('.buzzed').textContent.includes(G.teams[1].n)); });
    abbruch(); await ms(200);
    // Eine erfundene Zeit bringt höchstens so viel, wie zu den Messungen passt
    const id = H.leute().find(x => x.name === 'B').id; stimmt('Schummeln lohnt sich: ' + Verzug.netz(id, p[1].jetzt() - 5000), Verzug.netz(id, p[1].jetzt() - 5000) <= 400);
  },
  async verzug_messen() {
    neueShow(2); const alt = store.get('verzug', 0), am = store.get('verzugMess', null), p = [await handy(0), await handy(1)]; await ms(900);
    try { verzugMessen(8); const t0 = performance.now() + SCHLAG; await p[0].art('buzz'); for (let n = 0; n < 8; n++) for (const h of p) { const w = t0 + n * SCHLAG + SPAET + (h === p[0] ? -20 : 20) - performance.now(); setTimeout(() => h.druck(), w); }
      await bis(() => store.get('verzugMess', null)?.zeit > Date.now() - 3000 && store.get('verzugMess', null).zeit !== am?.zeit, 14); stimmt(`Gemessen ${opt('verzug')} statt 300 ms`, Math.abs(opt('verzug') - SPAET) <= 30); stimmt('Das Fenster zeigt das Ergebnis nicht', /Millisekunden zu spät/.test($('#over').textContent)); soll('Die Handys sind wieder frei', Verzug.misst, null);
    } finally { zu(); store.set('verzug', alt); store.set('verzugMess', am); }
  },
  async schlangen_zwei_knoepfe() {
    setzeLook('studio'); neueShow(3); stufe = 0; const p = [await handy(0)]; let S = null; const weg = zuschauen('schlangen', (x, s) => S = s);
    try { laeuft(schlangen()); const f = await p[0].art('lenk'); stimmt('Die zwei Knöpfe fehlen am Handy', !!f);
      const L = lenkAn; soll('Jede Taste gibt es nur einmal', new Set(L.flat()).size, 6); soll('Die Kachel zeigt beide Tasten', [1, 2].map(i => $$('.key i', tm(i)).map(e => e.textContent)), [L[1], L[2]]);
      await bis(() => S && S[0].w.length > 2, 8);
      const d = S.map(s => s.d); p[0].druck(-1); const k = q => document.dispatchEvent(new KeyboardEvent('keydown', { key: q, bubbles: true })); k(L[1][1]); k(L[2][0]); await ms(350);
      soll('links, rechts, links', S.map((s, i) => (s.d - d[i] + 4) % 4), [3, 1, 3]);
      const e = S[0].d; p[0].druck(1); p[0].druck(-1); await ms(450); soll('Zwei schnelle Drücke gelten beide', S[0].d, e);
    } finally { weg(); abbruch(); await ms(100); }
    stimmt('Die zweite Taste bleibt stehen', !lenkAn && $('.key', tm(1)).textContent === G.teams[1].k);
    neueShow(10); const alle = lenkTasten(); soll('Zehn Teams, zwanzig Tasten', new Set(alle.flat()).size, 20); stimmt('Die eigene Taste ist dabei', alle.every((q, i) => q.includes(G.teams[i].k)));
  }
});
// Alle schnellen Spiele laufen mit 300 ms bis zum Schluss durch, in Gruppen, damit jede in die Zeit passt
const SCHNELL = { arena_a: () => ARENA.slice(0, 3), arena_b: () => ARENA.slice(3, 6), mini_a: () => ['stopp', 'reflex', 'farbe', 'ballon', 'takt'], mini_b: () => ['tresor', 'maulwurf', 'einundzwanzig', 'ampel', 'zapf'] };
for (const [name, l] of Object.entries(SCHNELL)) REGELN['verzug_' + name] = () => mitVerzug(SPAET, async () => {
  neueShow(4); const p = [await handy(0), await handy(1)], iv = setInterval(() => {
    p.forEach(h => /buzz|lenk/.test(h.z?.feld?.art) && !h.z.feld.aus && Math.random() < .3 && h.druck(Math.random() < .5 ? -1 : 1)); if (Math.random() < .3) taste(2 + (Math.random() * 2 | 0)); $('#ctl button')?.click();
  }, 60);
  try {
    for (const x of l()) {
      const f = x.f || mini[x].f, n = x.n || x; let zu = false; speed = 10;
      f().then(() => zu = true, e => { zu = true; if (e !== ABBR) fehler.push(n + ': ' + (e.stack || e)); });
      if (!await bis(() => zu, 18)) { fehler.push(n + ' kommt nicht zum Schluss: ' + $('#where').textContent); abbruch(); DR.clear(); await ms(200); }
    }
  } finally { clearInterval(iv); speed = 1; }
});
// Raketen und Bananen im echten Finale mit Handys. lage: Stufen, einsatz: 1 bis 3, gut: richtig?, folge: wer wann antwortet (wer fehlt, antwortet nicht),
// felder: was wo liegt, ende: Stufen danach, rest: was liegen bleibt
const FELDFAELLE = {
  rakete_zuerst: { lage: [5, 4, 1], einsatz: [1, 2, 1], gut: [1, 1, 0], folge: [0, 1, 2], felder: { 6: 'rakete' }, ende: [8, 6, 1], tafel: /^Team 1Zuerst geantwortet: .*2 Teams/ },
  rakete_zuerst_unten: { lage: [5, 4, 1], einsatz: [1, 2, 1], gut: [1, 1, 0], folge: [1, 0, 2], felder: { 6: 'rakete' }, ende: [6, 8, 1], tafel: /^Team 2Zuerst geantwortet: .*2 Teams/ },
  banane_zuletzt: { lage: [5, 4, 9], einsatz: [1, 2, 1], gut: [1, 1, 0], folge: [1, 0, 2], felder: { 6: 'banane' }, ende: [4, 6, 9], tafel: /^Team 1Zuletzt geantwortet: .*2 Teams/ },
  banane_stumm: { lage: [5, 4, 9], einsatz: [1, 2, 3], gut: [1, 1, 0], folge: [1, 0], felder: { 6: 'banane' }, ende: [6, 6, 4], tafel: /^Team 3Keine Antwort3 Teams/ },
  rakete_auf_banane: { lage: [8, 3, 1], einsatz: [1, 1, 1], gut: [1, 1, 0], folge: [0, 1, 2], felder: { 4: 'rakete', 6: 'banane' }, ende: [9, 4, 1], kombo: 1 },
  rakete_auf_besetzte_banane: { lage: [5, 3, 1], einsatz: [1, 1, 1], gut: [1, 1, 0], folge: [1, 0, 2], felder: { 4: 'rakete', 6: 'banane' }, ende: [6, 4, 1], kombo: 1 },
  tempo_allein_zaehlt_nicht: { lage: [5, 5, 5], einsatz: [1, 1, 1], gut: [1, 1, 1], folge: [0, 1, 2], felder: {}, ende: [6, 6, 6] },
};
for (const [n, c] of Object.entries(FELDFAELLE)) REGELN['finale_' + n] = async () => {
  neueShow(3, { ev: .45, items: 0, hilfe: 0 }, 'normal'); G.teams.forEach((t, i) => t.n = 'Team ' + (i + 1));
  const p = [await handy(0), await handy(1), await handy(2)], echt = treppe; let F, S; let tafel = '', kombo = 0;
  // treppe() bekommt dieselben Felder und Stufen wie das Finale, darüber lassen sie sich im Test legen
  window.treppe = treppe = (ST, feld, pos, ...a) => { F = feld; S = pos; return echt(ST, feld, pos, ...a); };
  const iv = setInterval(() => { tafel ||= $('.tlohn')?.textContent || ''; if ($('.kombo')) kombo = 1; }, 30);
  try {
    krone().catch(e => { if (e !== ABBR) fehler.push(String(e.stack || e)); }); speed = 6; await drueck('Los gehts', 20); await p[0].art('liste');
    const wert = Object.values(F); soll('Zu Beginn zwei Bananen und zwei Raketen', [wert.filter(x => x === 'banane').length, wert.filter(x => x === 'rakete').length], [2, 2]);
    for (const k in F) delete F[k]; Object.assign(F, c.felder); c.lage.forEach((k, i) => S[i] = k);
    p.forEach((h, i) => h.s({ t: 'liste', k: h.z.feld.k, v: c.einsatz[i] - 1 })); for (const h of p) await h.art('abcd', 15); speed = 1;
    const k = p[0].z.feld.k, r = H.richtig, f = (r + 1) % p[0].z.feld.l.length;
    for (const i of c.folge) { p[i].s({ t: 'abcd', k, v: c.gut[i] ? r : f }); await ms(250); }
    speed = 5; stimmt('Die Runde kommt nicht zum Schluss', !!await bis(() => knopf('Nächste Runde'), 25));
    soll('Stufen am Ende', [...S], c.ende); soll('Ausgelöste Felder sind weg', Object.keys(F), []); soll('Kombo', kombo, c.kombo || 0);
    if (c.tafel) stimmt('Tafel nennt nicht, wen es trifft: ' + tafel, c.tafel.test(tafel)); else soll('Keine Tafel, wenn niemand ein Feld teilt', tafel, '');
  } finally { clearInterval(iv); window.treppe = treppe = echt; }
};
// Niemand tut etwas: Läuft jede Eingabe von allein ab?
for (const id of ['euch', 'flunker', 'fall', 'bust', 'tempo', 'pferde', 'wand']) REGELN['uhr_' + id] = async () => {
  neueShow(3); let fertig = false; spielen(id).then(() => fertig = true, e => fehler.push(String(e.stack || e))); speed = id === 'wand' ? 24 : 14;
  const iv = setInterval(() => (knopf('Los gehts') || knopf('Weiter') || knopf('Fertig') || knopf('Nächste') || knopf('Antworten zeigen') || knopf('Zeig die Frage') || knopf('Zurück ins Studio'))?.click(), 80);
  const ok = await bis(() => fertig, 36); clearInterval(iv); speed = 1; stimmt(`Bleibt stehen bei «${$('#where').textContent}», Knöpfe: ${$('#ctl').textContent}`, ok);
};
window.REGELN = REGELN;
window.regelTest = async nur => {
  const aus = {}; Ton.init(); Ton.setM(false); Ton.setS(false); store.set('fx', 'spar'); sparen();
  // Nach einem abgebrochenen Finale käme die Siegerehrung und liefe in die nächste Prüfung hinein
  window.ehrung = async () => {};
  for (const n of nur || Object.keys(REGELN)) {
    fehler = []; speed = 1;
    let uhr0; await Promise.race([REGELN[n]().catch(e => fehler.push('Absturz: ' + (e.stack || e))), new Promise(r => uhr0 = setTimeout(() => { fehler.push(`hängt bei «${$('#where').textContent}», Knöpfe: ${$('#ctl').textContent}, Handys: ${offeneHandys.map(h => h.z?.feld?.art)}`); r(); }, 40000))]); clearTimeout(uhr0);
    speed = 1; abbruch(); for (const h of offeneHandys.splice(0)) { clearInterval(h.puls); h.ws.close(); }
    await ms(500); $('#ctl').innerHTML = ''; aus[n] = fehler.length ? fehler : 'ok';
  }
  return aus;
};
})();
