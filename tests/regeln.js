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
async function handy(i, n = 'P' + i) {
  const h = { z: null, fx: [], ws: new WebSocket(`ws://${location.host}/ws/handy`) };
  h.s = o => h.ws.send(JSON.stringify(o));
  h.ws.onmessage = e => {
    if (e.data === 'p' || e.data === 'x') return;
    const m = JSON.parse(e.data);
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
    const p = [await handy(0), await handy(1), await handy(2)], stufe = i => { const e = $(`.kf[data-i="${i}"]`); return e ? Math.round(parseFloat(/calc\(([\d.]+)%/.exec(e.style.left)[1]) / 100 * 13 - .5) : null; };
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
  async finale_banane() {
    neueShow(3, { ev: .45, items: 0 }, 'normal'); G.teams.forEach((t, i) => t.p = [2000, 1000, 0][i]);
    const p = [await handy(0), await handy(1), await handy(2)], lage = n => { const u = document.createElement('u'); u.innerHTML = sy(n); return u.firstChild.style.backgroundPosition; }, felder = () => [...document.querySelectorAll('.treppe>i')].map(e => { const s = e.querySelector('u vr-s'); return s ? ['banane', 'rakete', 'geschenk'].find(n => lage(n) === s.style.backgroundPosition) || 'unbekannt' : ''; });
    krone().catch(e => fehler.push(String(e.stack || e)));
    speed = 6; await drueck('Los gehts', 20);
    const f0 = felder(); soll('Zu Beginn zwei Bananen nebeneinander', [f0.filter(x => x === 'banane').length, f0[f0.indexOf('banane') + 1]], [2, 'banane']); soll('Raketen', f0.filter(x => x === 'rakete').length, 2);
    for (const h of p) { await h.art('liste'); h.s({ t: 'liste', k: h.z.feld.k, v: 0 }); }
    await p[0].art('abcd', 15); for (const h of p) h.s({ t: 'abcd', k: h.z.feld.k, v: (H.richtig + 1) % 4 });
    await drueck('Nächste Runde', 20); speed = 1;
    const g = await bis(() => p[2].z.feld.art === 'liste' && /Banane/.test(p[2].z.feld.q || '') && p[2].z.feld);
    stimmt('Das letzte Team darf keine Banane legen', !!g); if (!g) return;
    soll('Die anderen schauen zu', [p[0].z.feld.art, p[1].z.feld.art], ['schau', 'schau']);
    const k = +/\d+/.exec(g.l[0].t)[0]; stimmt('Das Feld ist schon belegt', !felder()[k]);
    p[2].s({ t: 'liste', k: g.k, v: 0 }); await p[2].art('liste'); await ms(300);
    soll('Die Banane liegt', felder()[k], 'banane');
  },
  async finale_duell() {
    neueShow(3, { ev: 0, hilfe: 0 }, 'normal'); G.teams.forEach((t, i) => t.p = [3000, 1000, 0][i]); const p = [await handy(0), await handy(1), await handy(2)], stufe = i => Math.round(parseFloat(/calc\(([\d.]+)%/.exec($(`.kf[data-i="${i}"]`).style.left)[1]) / 100 * 13 - .5);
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
    soll('Zuerst zwei Türen', g.l.length, 2);
    p[0].s({ t: 'vert', k: g.k, v: [11, 0], ab: 1 }); await ms(200); soll('Mehr Jetons als man hat', p[0].z.feld.v, [0, 0]);
    const c = H.spiel.richtig, v = c ? [0, 10] : [10, 0]; p[0].s({ t: 'vert', k: g.k, v, ab: 1 }); p[1].s({ t: 'vert', k: g.k, v: [...v].reverse(), ab: 1 });
    await schnell(() => knopf('Weiter')); soll('20 Punkte pro Jeton, alle auf einer Tür', punkteJetzt(), [200, 0]);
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
    p[1].s({ t: 'laut', v: 'ja' }); await bis(() => $('#stage .reveal')); await ms(200); soll('300 fürs Erkennen, 150 fürs Vorspielen', punkteJetzt(), [150, 300, 0]);
  },
  async kein_urteil() {
    neueShow(3); const p = [await handy(0), await handy(1), await handy(2)];
    await start('blitz'); await p[0].art('buzz'); p[0].s({ t: 'b' }); await p[0].art('laut'); p[0].s({ t: 'laut', v: 'gesagt' }); await bis(() => p[0].z.feld.s === 2);
    stimmt('Ohne Urteil steht die Show', !!await schnell(() => p[1].z.feld.art === 'buzz')); soll('Gilt als falsch', punkteJetzt(), [-75, 0, 0]);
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
  async uhr_bei_echt() {
    neueShow(2); const p = [await handy(0), await handy(1)];
    await start('echt'); await p[0].art('wahl'); stimmt('Uhr fehlt', !!$('#clock'));
    p[0].s({ t: 'wahl', k: p[0].z.feld.k, v: 0, ab: 1 });
    stimmt('Ohne Antwort geht es nie weiter', !!await schnell(() => $('#stage .reveal')));
  }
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
