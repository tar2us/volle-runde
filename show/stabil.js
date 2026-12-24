// Damit ein langer Abend durchhält: PC wach halten, vor Versehen schützen, Fehler auffangen

/* Spielen alle am Handy, bekommt der PC keine Eingaben und würde einschlafen */
let wachhalter = null;
async function wachPC() {
  if (document.hidden || (wachhalter && !wachhalter.released)) return;
  try { wachhalter = await navigator.wakeLock?.request('screen'); } catch (e) { /* im Stromsparmodus lehnt Windows ab */ }
}
addEventListener('pointerdown', wachPC);
document.addEventListener('visibilitychange', wachPC);
wachPC();

/* Ctrl+W oder F5 mitten in der Show: zuerst nachfragen */
let darfWeg = false;
addEventListener('beforeunload', e => { if (G.phase === 'show' && !darfWeg) e.preventDefault(); });

/* Klemmt etwas ausserhalb eines Spiels, bliebe die Bühne sonst ohne Knöpfe stehen */
addEventListener('unhandledrejection', e => {
  if (!(e.reason instanceof Error) || G.phase === 'start' || offen()) return;
  console.error(e.reason);
  ueber('<h2>Da hat etwas geklemmt</h2><p style="margin-top:.6em">Der Spielstand ist gespeichert. Nach dem Neuladen auf «Weiterspielen» klicken.</p><div class="row"><button class="b p" data-a="neu">Neu laden</button><button class="b" data-a="zu">Schliessen</button></div>',
    a => { if (a === 'neu') { darfWeg = true; location.reload(); } else zu(); });
});

/* Ist ein anderes Fenster vorne, kommen die Buzzertasten hier nicht an */
addEventListener('blur', () => { if (buzzLive && tastenText()) toast('Einmal auf die Show klicken, sonst gehen die Buzzertasten nicht.'); });

/* Neuer Router oder Hotspot: Die Handys suchen unter der alten Adresse weiter */
let adresse = null, hatteHandys = false, leer = 0;
const holAdresse = async () => (await (await fetch('/info')).json()).adressen[0];
holAdresse().then(a => { adresse = a; }, () => {});
setInterval(async () => {
  if (H?.leute().length) { hatteHandys = true; leer = 0; return; }
  if (G.phase !== 'show' || !hatteHandys || ++leer !== 3) return;
  try {
    const neu = await holAdresse();
    if (neu && adresse && neu !== adresse) toast('Der PC hat eine neue Adresse. Oben auf «Handys» klicken und neu scannen.');
    adresse = neu;
  } catch (e) { /* kein Netz, die Handys melden das selbst */ }
}, 5000);

/* Voller oder gesperrter Speicher: Weiterspielen nach dem Neuladen ginge nicht */
try { localStorage.setItem('vr_probe', '1'); localStorage.removeItem('vr_probe'); }
catch (e) { toast('Der Browser speichert nichts. Der Spielstand ist nach dem Schliessen weg.'); }
