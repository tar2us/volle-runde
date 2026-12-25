// Zeichen im normalen Look: Reaktionen, Knöpfe, Themen, Karten und die Schatzkiste. Strich wie in vorbild.js
const { fl, tu, st, li, kr, el, rr, stern, dreh, auge, grins, T, C } = require('./stil');
let nr = 0;
// Vereinigung aus Flächen und Linien mit einem gemeinsamen harten Schatten. z = Farbe => SVG
const un = (c, z, sch = 6) => { const id = 'zu' + ++nr, [h, s] = C[c] || c; return `<mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160">${z('#fff')}</mask><g mask="url(#${id})">${z(s)}<g transform="translate(${-sch * .7} ${-sch})">${z(h)}</g></g>`; };
// Nur innerhalb einer Form zeichnen
const nur = (d, s) => { const id = 'zn' + ++nr; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`; };
// Fläche auf einer anderen: Die Trennlinie steht nur dort, wo beide sich berühren
const auf = (grund, c, d, sch = 6, w = 5.4) => nur(grund, st(d, w)) + (sch ? fl(c, d, sch) : tu(d, c));
// Schräge Ellipse als Pfad, w = Winkel in Grad
const sel = (x, y, a, b, w) => { const c = a * Math.cos(w * Math.PI / 180), s = a * Math.sin(w * Math.PI / 180), f = v => +v.toFixed(1); return `M${f(x - c)} ${f(y - s)}a${a} ${b} ${w} 1 0 ${f(2 * c)} ${f(2 * s)}a${a} ${b} ${w} 1 0 ${f(-2 * c)} ${f(-2 * s)}z`; };
// Ganze Zeichnung zurechtrücken, damit alle gleich gross wirken und in der Mitte sitzen
const sitz = (dx, dy, g, s) => `<g transform="translate(${60 + dx} ${60 + dy}) scale(${g}) translate(-60 -60)">${s}</g>`;

const Z = {};

// Reaktionen, Knöpfe und die Tiere aus dem Maulwurfspiel
const HAUF = 'M52 9C68 5 88 16 86 32C85 37 83 40 80 42C93 43 101 51 99 62C98 66 96 69 94 71C107 73 115 81 114 93C113 107 102 114 88 114H31C15 114 6 105 7 92C8 80 16 73 27 72C21 66 20 58 24 51C28 43 35 41 43 41C54 40 62 35 62 27C62 20 58 17 52 16C48 15 48 10 52 9z';
Z.haufen = fl('braun', HAUF, 9) + st('M94 71C89 76 83 78 78 78M27 72C30 74 33 75 36 75', 3.6)
  + auge(47, 67, 9.5, 3, 1) + auge(72, 64, 9.5, 3, 1) + st('M36 52l14 3M65 45q6-5 14-1', 4.6) + grins(61, 85, 18) + li('M17 92q2-8 9-10', 5);

Z.waage = st('M22 44L5 82M22 44L41 82M98 21L81 55M98 21L115 55', 3.6, 'creme') + un('petrol', f => st('M60 34V100', 12, f) + tu('M34 114Q33 98 50 97H70Q87 98 86 114z', f), 5)
  + fl('rot', kr(23, 66, 17), 6) + fl('pink', kr(98, 49, 9), 3) + fl('gelb', 'M0 78H46Q45 99 23 99T0 78z', 6) + fl('gelb', 'M76 53H120Q119 72 98 72T76 53z', 5)
  + un('gelb', f => st('M22 44L98 21', 11, f), 4) + fl('rot', kr(60, 31, 11), 4);

const TOENER = (kegel, membran) => fl('petrol', rr(4, 41, 34, 38, 8), 6) + auf(rr(4, 41, 34, 38, 8), kegel, 'M30 40L62 13Q74 8 74 24V96Q74 112 62 107L30 80z', 8) + tu(el(68, 60, 13, 47)) + tu(el(69.5, 60, 9, 40), C[membran][1]) + tu(el(68, 58, 8, 36), membran) + tu(el(68, 60, 6, 15)) + li('M41 46L53 35', 5);
Z.laut = dreh(-9, TOENER('gelb', 'rot') + st('M88 38Q100 60 88 82', 10, 'creme') + st('M103 22Q123 60 103 98', 10, 'creme'));
Z.stumm = dreh(5, TOENER('grau', 'tinte')) + st('M63 43L107 87M107 43L63 87', 23) + un('rot', f => st('M63 43L107 87M107 43L63 87', 17, f), 5);

Z.blase = un('petrol', f => tu(el(75, 40, 41, 33), f) + tu('M88 60Q102 82 116 86Q112 70 108 50z', f), 7) + (d => auf(el(75, 40, 41, 33), 'creme', d, 7))('M46 34C74 34 90 48 90 68S72 101 46 101Q38 101 31 99Q20 110 5 113Q13 103 12 90Q3 81 3 68C3 48 20 34 46 34z')
  + tu(kr(25, 71, 7), 'rot') + tu(kr(47, 61, 7), 'rot') + tu(kr(69, 71, 7), 'rot') + li('M84 17q10 2 16 9', 5);

const SCHW = 'M20 33H46C46 40 57 40 57 33H98Q113 33 112 47Q104 61 112 76Q113 91 98 91H20Q5 91 6 76Q14 61 6 47Q5 33 20 33z';
Z.schwamm = dreh(-12, fl('gelb', SCHW, 7) + nur(SCHW, tu('M0 70H120V100H0z', 'gruen') + tu('M0 84H120V100H0z', C.gruen[1]) + st('M0 70H120', 3.6)) + tu(el(26, 47, 5.5, 5) + el(41, 58, 4, 3.5) + el(66, 53, 7, 6) + el(84, 43, 4, 3.5) + el(97, 55, 5, 4.5), C.gelb[1]))
  + fl('himmel', kr(104, 14, 11), 4) + fl('himmel', kr(83, 13, 6.5), 0) + fl('creme', 'M2 103C2 94 10 91 16 94C20 85 34 85 38 94C44 89 54 92 56 98C61 92 71 95 72 101C78 98 86 101 86 108Q85 114 78 114H12Q2 114 2 103z', 6);

Z.note = sitz(4, -1, 1, un('gelb', f => tu('M37.5 22Q70 23 105 5V32Q72 47 37.5 46z', f) + st('M43 30C42 55 47 75 46 94', 11, f) + st('M99.5 18C100 45 102 60 97 78', 11, f) + tu(sel(29, 95, 24, 17, -20), f) + tu(sel(81, 82, 23, 17, -24), f), 6) + li('M50 32q12 0 20-3', 5));

const IGEL = 'M20 104L5 90L17 87L2 70L18 69L8 49L26 52L22 31L39 39L41 17L55 32L67 13L74 32L91 20L90 40C100 48 102 60 101 72L98 104z';
Z.igel = sitz(0, -6, 1, st('M36 100v11M74 100v11', 13, C.braun[1]) + fl('braun', IGEL, 8) + st('M34 62l8 6-3 9M54 48l7 7-4 8M47 80l8 5-3 9', 4, C.braun[1])
  + auf(IGEL, 'creme', 'M66 106C54 92 56 64 74 55C88 49 99 57 102 68C104 75 116 78 117 87C118 99 106 106 94 106z', 6) + tu(kr(112, 80, 8)) + auge(86, 73, 7.5, 3, 0) + st('M77 62l14 3', 4.6) + st('M94 95q7 1 12-4', 3.8) + tu(el(76, 88, 6, 4), 'pink'));

Z.kaktus = sitz(-4, 1, 0.95, dreh(4, un('gruen', f => tu('M42 88V29C42 1 78 1 78 29V88z', f) + st('M50 64H34Q21 64 21 50V38', 17, f) + st('M70 48H87Q101 48 101 61V70', 17, f), 7) + st('M55 38v7M66 50v7M54 60v7', 4, 'creme')
  + [0, 72, 144, 216, 288].map(w => dreh(w, tu(kr(76, 5, 7), 'pink'), 76, 13)).join('') + tu(kr(76, 13, 5), 'gelb') + fl('rot', 'M34 88H86L81 109Q80 114 75 114H45Q40 114 39 109z', 6) + tu('M35 90H85L84 97H36z', C.rot[1]) + fl('orange', rr(28, 77, 64, 15, 6), 4), 60, 100));

const HASE = f => tu('M12 82C12 60 36 47 60 47S108 60 108 82C108 104 85 112 60 112S12 104 12 82z', f) + tu('M38 62C18 40 14 8 30 5C46 2 56 34 56 56z', f) + tu('M64 56C58 30 66 8 84 5C104 3 116 24 116 46C116 58 104 60 100 50C97 40 93 34 89 36C84 40 86 50 86 62z', f);
Z.hase = un('weiss', HASE, 7) + tu('M39 46C28 34 24 16 30 14C38 13 46 32 47 48zM73 46C70 30 76 16 86 15C92 15 98 18 102 24C88 22 80 32 78 48z', 'pink') + tu(el(24, 90, 8, 5) + el(94, 90, 8, 5), 'pink')
  + tu(el(40, 72, 9, 12) + el(77, 72, 9, 12)) + tu(kr(44, 68, 3.6) + kr(81, 68, 3.6), '#fff') + st('M30 55l12-2M70 52q7-4 14 1', 4.4) + tu('M46 87Q58 93 71 87L70 105Q70 108 67 108H50Q47 108 47 105z', '#fff') + st('M46 87Q58 93 71 87M47 88V104Q47 107 50 107H67Q70 107 70 104V88M58.5 90V106', 3.4) + tu('M51 78H66Q67 85 58.5 87Q50 85 51 78z', 'rot');

const RUEB = 'M88 34C102 46 100 66 84 77C64 90 42 105 20 114C10 117 4 110 8 101C17 79 32 57 46 41C58 27 76 23 88 34z', biss = (n, r) => `<mask id="zb${n}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160"><path d="${RUEB}" fill="#fff"/>${tu([[37, 50], [47, 38], [60, 28]].map(([x, y]) => kr(x, y, r)).join(''), '#000')}</mask>`;
Z.rueebli = un('gruen', f => tu('M82 40C68 26 66 8 76 4C86 4 92 18 92 34z', f) + tu('M84 38C88 18 100 4 108 8C114 16 106 32 92 42z', f) + tu('M86 40C98 30 114 28 117 36C117 46 102 52 90 46z', f), 5)
  + biss(1, 7) + biss(2, 12) + `<g mask="url(#zb1)">${tu(RUEB, '#ffc48a')}</g><g mask="url(#zb2)">${fl('orange', RUEB, 9)}</g>` + st('M24 84l10 6M77 78l-9-9M52 95l-8-8', 5, C.orange[1]) + li('M76 38q9 3 9 12', 5.5);

Z.frosch = un('gruen', f => tu('M8 80C8 57 30 46 60 46S112 56 112 79C112 103 88 113 60 113S8 103 8 80z', f) + tu(kr(32, 34, 24), f) + tu(kr(89, 32, 25), f), 8) + tu(kr(33, 35, 17), '#fff') + tu(kr(87, 32, 18), '#fff') + tu(kr(41, 40, 8.5)) + tu(kr(96, 35, 9))
  + nur(kr(33, 35, 17), tu('M10 10H60V29L10 35z', C.gruen[1]) + st('M10 35L60 29', 4.4)) + tu(el(53, 62, 3, 4) + el(66, 61, 3, 4)) + st('M18 78Q58 112 103 73', 6)
  + (d => st(d, 5.4) + fl('pink', d, 5))('M61 93C72 93 84 90 92 83C101 96 100 116 86 118C72 119 63 108 61 93z') + st('M79 93q5 7 6 13', 3.6, C.pink[1]);

// Karten: ein Satz. Alle vier leicht gekippt, mit derselben hellen Linie innen, damit auch die dunklen auf dunklem Grund stehen
const NACHT = '#6a3658', PIK = 'M61 5C68 24 109 44 109 74C109 97 83 103 70 89C71 100 76 107 85 113H37C46 107 51 99 52 89C38 103 11 97 11 74C11 44 54 24 61 5z', KARO = 'M57 7Q60 3 63 7Q82 36 107 56Q111 60 107 64Q82 84 63 113Q60 117 57 113Q38 84 13 64Q9 60 13 56Q38 36 57 7z', HERZ = 'M57 112C22 87 7 64 9 40C12 11 47 8 60 32C73 8 108 11 111 40C113 64 98 87 63 112Q60 114 57 112z';
const innen = (d, y = 60) => `<g transform="translate(60 ${y}) scale(.66) translate(-60 -${y})">${st(d, 6, 'creme')}</g>`;
Z.pik = dreh(-9, fl(NACHT, PIK, 8) + st('M61 22C68 36 97 53 97 73C97 86 82 89 74 80Q69 74 61 74T48 80C40 89 23 86 23 73C23 53 54 36 61 22z', 4, 'creme'));
Z.karo = dreh(8, fl('rot', KARO, 8) + innen(KARO));
Z.kreuz = dreh(9, un([NACHT, '#4c273f'], f => tu(kr(60, 31, 26) + kr(33, 71, 26) + kr(87, 71, 26), f) + tu('M40 36H80V84H40zM52 80H68C69 98 74 107 84 113H36C46 107 51 98 52 80z', f), 7) + st('M52 45A16 16 0 1 1 68 45Q70 54 75 58A16 16 0 1 1 72 76Q60 70 48 76A16 16 0 1 1 45 58Q50 54 52 45z', 4, 'creme'));
Z.herz = dreh(-8, fl('rot', HERZ, 8) + innen(HERZ, 58));

// Werkzeuge und Knöpfe
Z.lupe = un('rot', f => st('M84 84L107 107', 22, f), 6) + st('M76 76L86 86', 15, C.gelb[1]) + fl('gelb', kr(48, 48, 44), 7) + tu(kr(48, 48, 33.5)) + tu(kr(48, 48, 31), 'himmel')
  + nur(kr(48, 48, 31), st('M30 82V52Q30 31 48 31T66 52V84M42 84V54Q42 43 48 43T54 54V84', 5.4, C.petrol[1])) + li('M11 41Q15 21 32 14', 5);

const PLATTE = 'M55 16Q60 14 65 16L115 40Q119 43 115 46L66 74Q61 77 55 74L5 52Q1 49 5 46z';
Z.doktorhut = sitz(-2, -2, 1, dreh(-8, fl('petrol', 'M28 56L92 52V88Q86 102 60 103T28 90z', 9) + `<g transform="translate(0 8)">${tu(PLATTE, C.petrol[1])}</g>` + st('M4 60L55 82Q61 84 66 82L116 54', 3.4) + fl('#1a9aa2', PLATTE, 0)
  + st('M60 45Q92 42 101 58Q105 68 102 82', 9) + st('M60 45Q92 42 101 58Q105 68 102 82', 5, 'gelb') + tu(el(60, 45, 8, 5.5), 'gelb') + fl('gelb', 'M97 80Q103 77 108 81Q118 96 117 110Q104 117 90 109Q91 94 97 80z', 5)));

Z.schwert = dreh(45, tu('M45 4L60 -16L75 4L74 34L67 39L74 45L73 80H47z', '#fff') + tu('M60 -16L75 4L74 34L67 39L74 45L73 80H60z', C.grau[0]) + st('M60 6V64', 3.6, C.grau[1])
  + fl('rot', rr(50, 92, 20, 28, 4), 5) + st('M51 103l18-5M51 113l18-5', 3.6, C.beere[1]) + fl('gelb', kr(60, 126, 12), 5) + st('M47 78Q60 82 73 78', 5) + fl('gelb', 'M27 71Q31 70 34 74Q40 84 60 84T86 74Q89 70 93 71Q100 73 98 82Q92 99 60 99T22 82Q20 73 27 71z', 5));

const RING = kr(60, 60, 50) + 'M37 60a23 23 0 1 1 46 0a23 23 0 1 1 -46 0z', BAND = f => [0, 90, 180, 270].map(w => dreh(w, tu('M46 0H74V46H46z', f))).join('');
Z.ring = dreh(18, [45, 135, 225, 315].map(w => dreh(w, st('M33 22Q60 -14 87 22', 5.5, 'gelb'))).join('') + nur(RING, tu(RING, C.rot[1]) + BAND(C.creme[1]) + dreh(-18, `<g transform="translate(-4.5 -7)">${dreh(18, nur(RING, tu(RING, 'rot') + dreh(-18, `<g transform="translate(4.5 7)">${dreh(18, BAND('creme'))}</g>`)))}</g>`) + [0, 90, 180, 270].map(w => dreh(w, st('M46 0V46M74 0V46', 3.4))).join('')));

Z.zeig = dreh(9, fl('rot', rr(86, 24, 27, 78, 8), 6) + un('creme', f => st('M15 44H70', 23, f) + st('M72 44L63 17', 19, f) + tu(rr(46, 32, 48, 66, 16), f) + st('M46 66H60M47 82H60M51 94H62', 17, f), 6) + st('M42 56H66M42 74H62M45 89H62', 3.6) + tu(kr(101, 84, 5), 'gelb'));

Z.stift = sitz(-9, 2, 0.94, st('M22 107q11-15 21-2t20 0t20 0t20-2', 7.5, 'rot') + dreh(45, `<g transform="translate(0 -2)">` + fl('pink', rr(43, -15, 34, 24, 9), 5) + tu('M43 -2H77V10H43z', C.grau[0]) + tu('M66 -2H77V10H66z', C.grau[1]) + tu('M43 10H54V80H43z', '#ffdf7e') + tu('M54 10H66V80H54z', 'gelb') + tu('M66 10H77V80H66z', C.gelb[1]) + st('M43 -2H77M43 10H77', 3)
  + tu('M43 78Q48 72 54 78Q60 72 66 78Q72 72 77 78L62 108Q60 111 58 108z', 'haut') + tu('M52.5 97H67.500L62 108Q60 111 58 108z') + st('M43 78Q48 72 54 78Q60 72 66 78Q72 72 77 78', 3) + '</g>'));

const KNUELL = 'M31 54L22 36L33 33L39 21L52 28L64 24L72 36L78 54z', TONNE = 'M18 46H100L93 107Q92 114 84 114H34Q26 114 25 107z';
Z.kuebel = sitz(1, -9, 1.09, fl('creme', KNUELL, 6) + st('M38 34l8 6M56 34l-4 8', 3, C.creme[1]) + auf(KNUELL, 'petrol', TONNE, 8) + st('M42 62l3 36M60 62v36M78 62l-3 36', 6, C.petrol[1]) + dreh(-21, st('M48 24V18Q48 11 55 11H67Q74 11 74 18V24', 7, 'petrol') + fl('petrol', rr(6, 24, 104, 17, 8), 5) + li('M20 31h12', 4.5), 104, 40));

const HAND = f => tu(rr(33, 48, 52, 58, 20), f) + st('M43 64L33 25M57 56L54 12M71 58L77 16M78 72L97 38M42 88L14 66', 17, f);
Z.winken = sitz(0, -2, 0.96, dreh(8, un('creme', HAND, 6) + st('M52 92Q62 90 68 78', 3.6, C.creme[1]) + fl('rot', rr(30, 98, 58, 18, 6), 5)) + st('M108 56Q117 68 112 82M7 32Q9 20 20 13', 6.5, 'gelb'));

Z.plus = dreh(-10, fl('gruen', 'M44 13Q44 7 50 6Q60 4 70 6Q76 7 76 13L75 45L107 44Q113 44 114 50Q116 60 114 70Q113 76 107 76L75 75L76 107Q76 113 70 114Q60 116 50 114Q44 113 44 107L45 75L13 76Q7 76 6 70Q4 60 6 50Q7 44 13 44L45 45z', 9) + li('M54 16V30', 5.5));

Z.keinhandy = sitz(-4, -2, 0.95, dreh(-10, fl('petrol', rr(18, 3, 60, 112, 12), 7) + tu(rr(25, 17, 46, 80, 5)) + tu(rr(27.5, 19.5, 41, 75, 3), 'creme') + tu('M27.5 62L68.5 24V91.500Q68.5 94.5 65.5 94.500H30.500Q27.5 94.5 27.5 91.500z', C.creme[1]) + st('M42 10h12', 4, 'creme')) + st('M66 63L106 103M106 63L66 103', 23) + un('rot', f => st('M66 63L106 103M106 63L66 103', 17, f), 5));

// Stoppschild mit flacher Hand, gross genug für die kleinen Knöpfe
const ACHT = r => Array.from({ length: 8 }, (_, k) => { const a = (22.5 + k * 45) * Math.PI / 180; return `${k ? 'L' : 'M'}${(60 + r * Math.cos(a)).toFixed(1)} ${(60 + r * Math.sin(a)).toFixed(1)}`; }).join('') + 'z', HALT = f => tu('M37 58H85V84Q85 101 68 101H56Q46 101 41 92z', f) + st('M43 62V39M55 62V28M67 62V30M79 66V40', 12.5, f) + st('M44 86L27 67', 13, f);
const GROSS = x => `<g transform="translate(60 61) scale(1.12) translate(-58 -62)">${x}</g>`;
Z.stopp = dreh(7, fl('rot', ACHT(59), 8) + nur(ACHT(59), GROSS(HALT(T) + st('M43 62V39M55 62V28M67 62V30M79 66V40', 18) + st('M44 86L27 67', 18.5) + st('M37 58H85V84Q85 101 68 101H56Q46 101 41 92z', 5.6))) + GROSS(un('creme', HALT, 6) + st('M49 42V58M61 38V58M73 40V58', 3.4)));

const JET = (x, y, r, c, w = 0) => fl(c, kr(x, y, r), r * .16) + `<circle cx="${x}" cy="${y}" r="${(r * .86).toFixed(1)}" fill="none" stroke="${C.creme[0]}" stroke-width="${(r * .28).toFixed(1)}" stroke-dasharray="${(r * .86 * Math.PI / 6).toFixed(2)}" transform="rotate(${w} ${x} ${y})"/>` + fl(c, kr(x, y, +(r * .7).toFixed(1)), r * .14);
Z.team = JET(29, 37, 28, 'blau', 10) + auge(21, 31, 6, 2, 1) + auge(36, 31, 6, 2, 1) + st('M23 43q6 4 11 0', 3.6) + JET(91, 33, 28, 'gelb', 25) + auge(83, 27, 6, -2, 1) + auge(98, 27, 6, -2, 1) + st('M84 39q6 5 12 0', 3.6)
  + nur(kr(29, 37, 28) + kr(91, 33, 28), tu(kr(60, 77, 39.5))) + JET(60, 77, 37, 'rot', 5) + auge(49, 71, 8, 1.5, 0) + auge(70, 71, 8, 1.5, 0) + grins(60, 83, 14);

const RAD = (x, y, r, n, w, z = .24) => { let d = ''; for (let i = 0; i < n; i++) { const a = w + i * 2 * Math.PI / n, s = Math.PI / n, p = (q, b) => `${(x + q * Math.cos(a + b * s)).toFixed(1)} ${(y + q * Math.sin(a + b * s)).toFixed(1)}`; d += `${i ? 'L' : 'M'}${p(r * (1 - z), -.62)}L${p(r * .97, -.44)}Q${p(r * 1.03, 0)} ${p(r * .97, .44)}L${p(r * (1 - z), .62)}Q${p(r * (1 - z), 1)} ${p(r * (1 - z), 1.38)}`; } return d + 'z'; };
Z.zahnrad = sitz(0, -1, 0.96, fl('petrol', RAD(47, 48, 47, 8, .15), 8) + tu(kr(47, 48, 21), C.petrol[1]) + tu(kr(47, 48, 14)) + li('M17 38q3-10 11-15', 5) + auf(RAD(47, 48, 47, 8, .15), 'gelb', RAD(91, 89, 29, 7, .2, .28), 5) + tu(kr(91, 89, 8.5)));

// Themen der Fragen
const FELS = 'M3 107L20 84L30 79L41 51L46 36Q49 28 57 29L75 35Q81 38 79 45L78 53L92 72L101 78L117 107Q119 113 112 113H8Q1 113 3 107z';
Z.berg = sitz(0, 3, 1, st('M61 32L56 4', 5.5) + fl('rot', 'M55 4Q68 -4 80 2T103 0L108 29Q97 33 86 31T62 35z', 4) + tu('M78 7l8-1 1 6 6-1 1 8-6 1 1 6-8 1-1-6-6 1-1-8 6-1z', '#fff') + st('M61 36L55 3', 5.5, 'creme')
  + fl('#6f8fd0', FELS, 0) + nur(FELS, tu('M59 20L54 54L68 78L58 120H130V20z', '#48639f') + tu('M20 20H105V80L92 70L84 82L75 66L66 77L52 64L42 82L33 73L28 60z', '#fff') + tu('M59 20L54 54L62.5 70L66 77L75 66L84 82L92 70L105 80V20z', C.weiss[1])) + st('M22 101l8-10M92 102l-7-11', 4, '#38508a'));

const LAND = 'M20 30C30 18 48 8 58 16C68 24 54 34 50 40C46 48 34 46 34 56C36 64 26 68 20 60C12 50 14 38 20 30zM62 48C72 42 86 44 92 50C100 60 88 74 80 82C74 90 66 88 66 78C64 70 54 66 56 58C57 53 58 50 62 48zM74 14C82 14 92 24 92 30C86 36 78 32 74 26C70 20 70 14 74 14z';
Z.globus = sitz(-3, 2, 0.97, un('rot', f => st('M58 100V108', 12, f) + tu('M32 114Q32 103 46 103H72Q86 103 86 114z', f), 4) + st('M84 6A51 51 0 0 1 28 92', 14) + st('M84 6A51 51 0 0 1 28 92', 8.5, 'gelb') + tu(kr(84, 6, 7), 'gelb') + tu(kr(28, 92, 7), 'gelb')
  + tu(kr(54, 48, 42.5)) + fl('himmel', kr(54, 48, 40), 7) + nur(kr(54, 48, 40), tu(LAND, 'gruen') + tu('M94 48A40 40 0 0 1 24 78A44 44 0 0 0 78 20A40 40 0 0 1 94 48z', '#0b3b63', 'opacity=".28"')) + li('M22 40q3-10 10-16', 5));

const STUFE = rr(2, 99, 116, 15, 4), PODEST = rr(9, 86, 102, 15, 4), SAEULEN = 'M14 48h23v40h-23zM47 50h23v38h-23zM80 90V74L87 68L94 77L103 70V90zM80 50H103V60L96 66L89 58L80 63z';
Z.tempel = fl('creme', STUFE, 5) + auf(STUFE, 'creme', PODEST, 5) + tu('M14 48L103 55V88H14z') + nur(PODEST, st(SAEULEN, 5.4)) + tu(SAEULEN, 'creme') + tu('M29 48h8v40h-8zM62 50h8v38h-8zM95 76L103 70V90H95zM95 50H103V60L96 66L95 65z', C.creme[1])
  + dreh(4, fl('creme', rr(3, 35, 112, 17, 5), 5) + fl('creme', 'M8 34Q2 34 7 29L54 1Q60 -2 66 1L113 29Q118 34 112 34z', 5) + st('M7 35H113', 3) + tu('M25 29L60 8L95 29z', 'rot') + tu('M60 8L95 29H60z', C.rot[1]), 20, 45);

const GLAS = 'M46 14H74V46L104 95Q113 113 94 113H26Q7 113 16 95L46 46z', SCHAUM = 'M43 18C33 16 34 4 43 4C44 -5 57 -8 62 -2C68 -8 80 -5 80 4C89 5 89 17 79 18V36Q79 42 73.5 42T68 36V24Q66 19 62 23Q57 27 53 21L50 18z';
Z.kolben = sitz(10, 0, 0.9, dreh(13, fl('#dcf2fb', GLAS, 0) + nur(GLAS, dreh(-13, tu('M-10 72Q12 64 34 72T78 72T130 72V130H-10z', 'gruen') + tu('M-10 100Q60 118 104 84L130 74V130H-10z', C.gruen[1]) + tu(kr(42, 88, 7) + kr(66, 82, 4.5) + kr(74, 99, 6), '#8fe0ae'))) + st('M56 42L42 65', 5, '#fff')
  + fl('petrol', rr(38, 14, 44, 13, 6), 4) + auf(GLAS + rr(38, 14, 44, 13, 6), 'gruen', SCHAUM, 5)) + fl('gruen', kr(29, 17, 8), 4));

const PF = f => tu(kr(27, 40, 17) + kr(48, 23, 18) + kr(74, 23, 18) + kr(94, 40, 17), f) + tu(el(60, 58, 44, 34), f) + tu(rr(34, 70, 52, 50, 10), f);
Z.pfote = sitz(-3, -4, 0.94, dreh(8, un('weiss', PF, 7) + (s => `<mask id="zpf" maskUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="160">${PF('#fff')}</mask><g mask="url(#zpf)">${s}</g>`)(tu('M20 92Q27 84 34 91T48 91T62 91T76 91T90 91V130H20z', 'orange') + st('M34 104h14M86 108H72', 5.5, C.orange[1])) + tu(sel(27, 41, 8, 10, -20) + sel(48, 24, 8, 10.5, -6) + sel(74, 24, 8, 10.5, 6) + sel(94, 41, 8, 10, 20), 'pink') + fl('pink', 'M60 46C72 46 84 58 84 68C84 78 74 80 68 76Q60 72 52 76C46 80 36 78 36 68C36 58 48 46 60 46z', 5)));

const FUENF = (x, y, r, w) => stern(x, y, r, .81, 5, w);
Z.ball = fl('weiss', kr(60, 60, 53), 11) + nur(kr(60, 60, 53), [0, 1, 2, 3, 4].map(k => { const a = (-100 + k * 72) * Math.PI / 180, p = q => `${(54 + q * Math.cos(a)).toFixed(1)} ${(55 + q * Math.sin(a)).toFixed(1)}`; return st(`M${p(18)}L${p(44)}`, 4.5) + tu(FUENF(54 + 54 * Math.cos(a), 55 + 54 * Math.sin(a), 20, -100 + k * 72 + 180)) }).join('')) + fl('tinte', FUENF(54, 55, 21, -100), 4);

const KAESE = 'M16 34Q60 18 104 34L96 50Q99 64 94 68Q87 70 86 60L77 78Q80 94 74 97Q67 98 68 88L64 104Q60 113 55 104L46 86Q46 78 42 78Q39 79 40 86Q41 92 36 91Q31 90 32 80L31 64z';
Z.pizza = sitz(-6, 3, 1.02, dreh(14, fl('gelb', KAESE, 6) + nur(KAESE, fl('rot', kr(41, 51, 13), 4) + fl('rot', kr(79, 46, 12), 4) + fl('rot', kr(61, 80, 11), 4)) + fl('gruen', 'M52 60C54 50 66 50 72 58C68 68 56 70 52 60z', 3) + st('M14 30Q60 6 106 30', 25) + un(['#e8964a', '#b9652a'], f => st('M14 30Q60 6 106 30', 20, f), 5) + li('M24 22q10-5 20-7', 5), 60, 56));

const BUCH = (x, y, b, h, c, rueck) => fl(c, rr(x, y, b, h, 7), 5) + (rueck > 0 ? tu(`M${x + b} ${y + 6}H${x + 18}Q${x + 11} ${y + h / 2} ${x + 18} ${y + h - 6}H${x + b}z`, 'creme') + st(`M${x + b} ${y + 6}H${x + 18}Q${x + 11} ${y + h / 2} ${x + 18} ${y + h - 6}H${x + b}`, 3) + st(`M${x + 26} ${y + h / 2}H${x + b - 6}`, 3, C.creme[1]) : tu(`M${x} ${y + 6}H${x + b - 18}Q${x + b - 11} ${y + h / 2} ${x + b - 18} ${y + h - 6}H${x}z`, 'creme') + st(`M${x} ${y + 6}H${x + b - 18}Q${x + b - 11} ${y + h / 2} ${x + b - 18} ${y + h - 6}H${x}`, 3) + st(`M${x + 6} ${y + h / 2}H${x + b - 26}`, 3, C.creme[1]));
Z.buecher = sitz(0, -8, 1.06, BUCH(6, 82, 100, 32, 'rot', 1) + st('M16 81.500H106', 3) + BUCH(16, 50, 98, 31, 'petrol', -1) + st('M20 49.500H110', 3) + tu('M34 64H48V96L41 90L34 96z', 'pink') + st('M34 64H48V96L41 90L34 96z', 2.8) + dreh(-13, BUCH(10, 18, 88, 29, 'gelb', 1), 100, 48));

Z.frage = sitz(-4, 1, 0.95, dreh(9, un('pink', f => st('M30 40C28 4 92 2 92 38C92 60 60 54 60 74', 25, f), 7) + fl('rot', kr(60, 104, 13), 4) + li('M33 28q4-9 13-12', 5)));

const BLATT = [[60, 56], [50, 43, 29, 41, 28, 21], [28, 4, 51, 0, 60, 14], [69, 0, 92, 4, 92, 21], [91, 41, 70, 43, 60, 56]], KLEE = (w, g) => BLATT.map((p, k) => { let o = k ? 'C' : 'M'; for (let i = 0; i < p.length; i += 2) { const a = w * Math.PI / 180, x = (p[i] - 60) * g, y = (p[i + 1] - 56) * g; o += `${i ? ' ' : ''}${(58 + x * Math.cos(a) - y * Math.sin(a)).toFixed(1)} ${(54 + x * Math.sin(a) + y * Math.cos(a)).toFixed(1)}`; } return o; }).join('') + 'z';
Z.kleeblatt = sitz(2, 1, 0.95, un([C.gruen[1], '#126337'], f => st('M60 56Q70 92 92 111', 10, f), 3) + [[105, .9], [282, .92], [193, .98], [12, 1.05]].map(([w, g], i, l) => (i ? nur(l.slice(0, i).map(q => KLEE(...q)).join(''), st(KLEE(w, g), 5.4)) : '') + fl('gruen', KLEE(w, g), 6) + dreh(w, st(`M58 ${54 - 12 * g}V${54 - 30 * g}`, 4, C.gruen[1]), 58, 54)).join('') + li('M42 16q3-7 11-7', 5));

// Die Schatzkiste: zu, offen und mit Zähnen. Der Kasten ist in allen drei Zeichnungen derselbe, sie werden beim Öffnen ausgetauscht
const KASTEN = 'M7 62H113L107 107Q106 114 98 114H22Q14 114 13 107z', DECKEL = 'M7 62V46C7 28 20 18 38 17L84 15C102 15 113 28 113 46V62z', MAUL = 'M7 42V34C7 18 19 10 36 9L86 7C103 7 113 17 113 34V42z';
const BESCHLAG = d => nur(d, tu('M22 0H36L39 120H27zM84 0H98L93 120H81z', 'gelb') + tu('M32 0H36L39 120H35zM94 0H98L93 120H89z', C.gelb[1]) + st('M22 0L27 120M36 0L39 120M84 0L81 120M98 0L93 120', 2.8));
const UNTEN = fl('braun', KASTEN, 8) + BESCHLAG(KASTEN), SCHLOSS = tu(rr(45, 53, 30, 33, 8)) + fl('gelb', rr(47.5, 55.5, 25, 28, 6), 5) + tu('M60 62a5.5 5.5 0 0 1 3.5 9.5l1.5 7H55l1.5-7a5.5 5.5 0 0 1 3.5-9.5z');
Z.kiste = UNTEN + fl('braun', DECKEL, 8) + BESCHLAG(DECKEL) + tu('M6 55H114V69H6z') + tu('M7 57.500H113V66H7z', 'gelb') + SCHLOSS + li('M46 26h14', 5);
const OFFEN = 'M9 62V38C9 14 22 4 40 3L82 2C102 2 111 16 111 38V62z', INNEN = 'M18 62V40C18 22 28 13 42 13L80 12C96 12 102 23 102 40V62z';
Z.kisteauf = fl('braun', OFFEN, 6) + nur(OFFEN, tu('M26 0H38V20H26zM83 0H95V20H83z', 'gelb') + st('M26 0V20M38 0V20M83 0V20M95 0V20', 2.8)) + st(INNEN, 3) + tu(INNEN) + nur(INNEN + 'M0 50H120V70H0z', JET(34, 54, 19, 'himmel', 12) + [[88, 53, 19, 'pink', 0], [61, 43, 22, 'gelb', 20], [44, 62, 17, 'rot', 5], [78, 63, 17, 'rot', 28]].map(j => tu(kr(j[0], j[1], j[2] + 2.8)) + JET(...j)).join('')) + tu('M5 59.500H115V65H5z') + UNTEN + SCHLOSS;

const ZUNGE = 'M42 56H76C80 71 79 84 75 92C69 105 48 103 46 91C45 81 42 71 42 56z', OBEN = 'M10 40L20 60L30 40zM30 40L39 56L48 40zM70 40L78 54L86 40zM86 40L98 59L109 40z', HAUER = 'M9 66L15 48L25 66zM25 66L34 51L42 66zM77 66L85 54L93 66zM93 66L104 51L110 66z';
Z.mimik = tu('M9 66V26L111 42V66z') + tu(HAUER, 'creme') + UNTEN + dreh(8, st(OBEN, 5) + tu(OBEN, 'creme') + fl('braun', MAUL, 7) + BESCHLAG(MAUL) + tu('M6 34H114V45H6z') + tu('M7 36.500H113V43H7z', 'gelb') + auge(50, 21, 9, 1, 2) + auge(72, 21, 9, -1, 2) + st('M41 11L56 15.5M83 10L66 15.5', 5), 113, 42)
  + st(ZUNGE, 5.4) + fl('pink', ZUNGE, 6) + st('M60 60Q63 74 60 86', 3.6, C.pink[1]);

module.exports = Z;
