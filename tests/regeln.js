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
  G = { teams: NAMEN.slice(0, T).map((n, i) => ({ n, f: i, k: '', p: 0, j: 0, s: {} })), laenge, modi: ['blitz'], modi18: [], modiG: [], fertig: ['x'], fertig18: [], fertigG: [], insider: '', phase: 'show', modus, opt: { ev: 0, items: 1, istart: 0, inach: 'aus', j2: 0, j3: 0, ...opt } };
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
    G.teams[1].jk = { 2: 0, 3: 1, 5: 0 }; G.teams[1].j = 3;
    await start('blitz');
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
    $('[data-t="2"][data-o="0"]').click();
    stimmt('Countdown fehlt, wenn das letzte Team am PC wählt', !!await bis(() => $('#cd'), 1));
    const t = performance.now(); await bis(() => !$('.vote.pop'));
    const s = (performance.now() - t) / 1000; stimmt(`Countdown dauert ${s.toFixed(1)} statt 3 Sekunden`, s > 2.5 && s < 3.8);
  },
  async finale_einsatz() {
    neueShow(3, { ev: 0, hilfe: 0 }, 'normal'); G.teams.forEach((t, i) => t.p = [2000, 1000, 0][i]);
    const p = [await handy(0), await handy(1), await handy(2)], stufe = i => { const e = $(`.kf[data-i="${i}"]`); return e ? Math.round(parseFloat(/calc\(([\d.]+)%/.exec(e.style.left)[1]) / 100 * 17 - .5) : null; };
    imSpiel = false; krone().catch(e => fehler.push(String(e.stack || e)));
    speed = 6; await drueck('Los gehts', 20); speed = 1;
    soll('Start: Vorsprung nach Punkten', [0, 1, 2].map(stufe), [9, 6, 3]);
    await p[0].art('liste'); stimmt(`Vorschau fehlt: ${p[0].z.feld.l[2].s}`, p[0].z.feld.l[2].s === 'richtig: Stufe 12, falsch: Stufe 6');
    stimmt(`Bei einer Stufe bleibt man stehen: ${p[0].z.feld.l[0].s}`, p[0].z.feld.l[0].s.endsWith('stehen bleiben'));
    [2, 1, 0].forEach((v, i) => p[i].s({ t: 'liste', k: p[i].z.feld.k, v }));
    speed = 4; await p[0].art('abcd', 15); speed = 1;
    const falsch = (H.richtig + 1) % 4, k = p[0].z.feld.k; p[0].s({ t: 'abcd', k, v: falsch }); p[1].s({ t: 'abcd', k, v: falsch }); p[2].s({ t: 'abcd', k, v: H.richtig });
    await schnell(() => knopf('Nächste Runde'));
    soll('drei, zwei und eine Stufe', [0, 1, 2].map(stufe), [6, 5, 4]);
  },
  async finale_banane() {
    neueShow(3, { ev: .45, items: 0 }, 'normal'); G.teams.forEach((t, i) => t.p = [2000, 1000, 0][i]);
    const p = [await handy(0), await handy(1), await handy(2)], felder = () => [...document.querySelectorAll('.treppe>i')].map(e => e.querySelector('u')?.textContent || '');
    krone().catch(e => fehler.push(String(e.stack || e)));
    speed = 6; await drueck('Los gehts', 20);
    const f0 = felder(); soll('Zu Beginn zwei Bananen nebeneinander', [f0.filter(x => x === '🍌').length, f0[f0.indexOf('🍌') + 1]], [2, '🍌']); soll('Raketen', f0.filter(x => x === '🚀').length, 2);
    for (const h of p) { await h.art('liste'); h.s({ t: 'liste', k: h.z.feld.k, v: 0 }); }
    await p[0].art('abcd', 15); for (const h of p) h.s({ t: 'abcd', k: h.z.feld.k, v: (H.richtig + 1) % 4 });
    await drueck('Nächste Runde', 20); speed = 1;
    const g = await bis(() => p[2].z.feld.art === 'liste' && /Banane/.test(p[2].z.feld.q || '') && p[2].z.feld);
    stimmt('Das letzte Team darf keine Banane legen', !!g); if (!g) return;
    soll('Die anderen schauen zu', [p[0].z.feld.art, p[1].z.feld.art], ['schau', 'schau']);
    const k = +/\d+/.exec(g.l[0].t)[0]; stimmt('Das Feld ist schon belegt', !felder()[k]);
    p[2].s({ t: 'liste', k: g.k, v: 0 }); await p[2].art('liste'); await ms(300);
    soll('Die Banane liegt', felder()[k], '🍌');
  },
  async finale_duell() {
    neueShow(3, { ev: 0, hilfe: 0 }, 'normal'); const p = [await handy(0), await handy(1), await handy(2)], stufe = i => Math.round(parseFloat(/calc\(([\d.]+)%/.exec($(`.kf[data-i="${i}"]`).style.left)[1]) / 100 * 17 - .5);
    krone().catch(e => fehler.push(String(e.stack || e))); speed = 8; await drueck('Los gehts', 20);
    for (let r = 0; r < 2; r++) { for (const h of p) { await bis(() => h.z.feld.art === 'liste'); h.s({ t: 'liste', k: h.z.feld.k, v: 0 }); } await bis(() => p.every(h => h.z.feld.art === 'abcd'), 15); for (const h of p) h.s({ t: 'abcd', k: h.z.feld.k, v: (H.richtig + 1) % h.z.feld.l.length }); await drueck('Nächste Runde', 20); }
    speed = 1; await p[0].art('buzz', 15); const vor = [0, 1, 2].map(stufe);
    p[0].s({ t: 'b' }); await p[0].art('laut'); p[0].s({ t: 'laut', v: 'gesagt' }); await bis(() => p[0].z.feld.s === 2); stimmt('Knopf nennt keine Stufen: ' + p[0].z.feld.p, /3 Stufen/.test(p[0].z.feld.p)); p[0].s({ t: 'laut', v: 'nein' });
    await p[1].art('buzz'); p[1].s({ t: 'b' }); await p[1].art('laut'); p[1].s({ t: 'laut', v: 'gesagt' }); await bis(() => p[1].z.feld.s === 2); p[1].s({ t: 'laut', v: 'ja' });
    await drueck('Nächste Runde', 15);
    soll('falsch zwei runter, richtig drei hoch, sonst nichts', [0, 1, 2].map(i => stufe(i) - vor[i]), [-2, 3, 0]);
    soll('Punkte bleiben im Finale gleich', punkteJetzt(), [0, 0, 0]);
  },
  async uhr_bei_echt() {
    neueShow(2); const p = [await handy(0), await handy(1)];
    await start('echt'); await p[0].art('wahl'); stimmt('Uhr fehlt', !!$('#clock'));
    p[0].s({ t: 'wahl', k: p[0].z.feld.k, v: 0, ab: 1 });
    stimmt('Ohne Antwort geht es nie weiter', !!await schnell(() => $('#stage .reveal')));
  }
};
window.REGELN = REGELN;
window.regelTest = async nur => {
  const aus = {}; Ton.init(); Ton.setM(false); Ton.setS(false); store.set('fx', 'spar'); sparen();
  // Nach einem abgebrochenen Finale käme die Siegerehrung und liefe in die nächste Prüfung hinein
  window.ehrung = async () => {};
  for (const n of nur || Object.keys(REGELN)) {
    fehler = []; speed = 1;
    await Promise.race([REGELN[n]().catch(e => fehler.push('Absturz: ' + (e.stack || e))), ms(45000).then(() => fehler.push('hängt'))]);
    speed = 1; abbruch(); for (const h of offeneHandys.splice(0)) { clearInterval(h.puls); h.ws.close(); }
    await ms(500); $('#ctl').innerHTML = ''; aus[n] = fehler.length ? fehler : 'ok';
  }
  return aus;
};
})();
