// Canciones de ¡Canta!
// Solo canciones tradicionales de dominio público, melodías clásicas con letra propia y temas originales.
// Formato de cada línea: { e: emoji, c: acordes por compás ("F-C" = medio compás cada uno), n: notas }
// Notas separadas por "|": "NOTA DURACIÓN SÍLABA". Duración en pulsos. "R 1" = silencio.
// Sílaba terminada en "-" se pega a la siguiente (misma palabra). NOTA con "*" = nota dorada (vale doble).
(function () {
  const L = (e, c, n) => ({ e, c, n });

  // ---- Estrellita (tradicional) ----
  const est1 = L('⭐', 'C F-C', 'C4 1 Es-|C4 1 tre-|G4 1 lli-|G4 1 ta,|A4 1 ¿dón-|A4 1 de es-|G4 2 tás?');
  const est2 = L('🤔', 'F-C G-C', 'F4 1 Me|F4 1 pre-|E4 1 gun-|E4 1 to|D4 1 quién|D4 1 se-|C4 2 rás.');
  const est3 = L('🌌', 'C-F C-G', 'G4 1 En|G4 1 el|F4 1 cie-|F4 1 lo|E4 1 y en|E4 1 el|D4 2 mar,');
  const est4 = L('💎', 'C-F C-G', 'G4 1 un|G4 1 dia-|F4 1 man-|F4 1 te|E4 1 de|E4 1 ver-|D4* 2 dad.');

  // ---- Martinillo (tradicional) ----
  const mar1 = L('🧔', 'C C', 'C4 1 Mar-|D4 1 ti-|E4 1 ni-|C4 1 llo,|C4 1 Mar-|D4 1 ti-|E4 1 ni-|C4 1 llo,');
  const mar2 = L('❓', 'C C', 'E4 1 ¿dón-|F4 1 de es-|G4 2 tás?|E4 1 ¿dón-|F4 1 de es-|G4 2 tás?');
  const mar3 = L('🔔', 'C C', 'G4 .5 To-|A4 .5 ca|G4 .5 la|F4 .5 cam-|E4 1 pa-|C4 1 na,|G4 .5 to-|A4 .5 ca|G4 .5 la|F4 .5 cam-|E4 1 pa-|C4 1 na,');
  const mar4 = L('🛎️', 'C C', 'C4 1 din,|G3 1 don,|C4* 2 dan,|C4 1 din,|G3 1 don,|C4* 2 dan.');

  // ---- Feliz cumpleaños (tradicional) ----
  const cum = [
    L('🎂', 'C G', 'G4 .75 Que|G4 .25 los|A4 1 cum-|G4 1 plas|C5 1 fe-|B4 2 liz,'),
    L('🎈', 'G C', 'G4 .75 que|G4 .25 los|A4 1 cum-|G4 1 plas|D5 1 fe-|C5 2 liz,'),
    L('🎁', 'C F', 'G4 .75 que|G4 .25 los|G5 1 cum-|E5 1 plas|C5 1 un|B4 1 mon-|A4 1 tón,'),
    L('🥳', 'C-G C', 'F5 .75 que|F5 .25 los|E5 1 cum-|C5 1 plas|D5 1 fe-|C5* 3 liz.'),
  ];
  const cumOtra = cum.slice(0, 3).concat([L('🥳', 'C-G C', 'F5 .75 que|F5 .25 los|E5 1 cum-|C5 1 plas|D5 1 fe-|C5 2 liz.')]);

  // ---- La granja (melodía tradicional, letra propia) ----
  const gr1 = L('🏡', 'G C-G', 'G4 1 La|G4 1 gran-|G4 1 ja|D4 1 de|E4 1 mi a-|E4 1 bue-|D4 2 la,');
  const gr2 = L('🎶', 'G-D G', 'B4 1 ¡i-|B4 1 a,|A4 1 i-|A4 1 a,|G4* 4 o!');
  const grV = (e, linea) => L(e, 'G C-G', linea);
  const gr3 = grV('🐄', 'G4 1 y|G4 1 tam-|G4 1 bién|D4 1 hay u-|E4 1 na|E4 1 va-|D4 2 ca,');
  const gr5 = L('🐮', 'G G', 'G4 1 ¡Mu,|G4 1 mu,|G4 .5 a-|G4 1.5 cá!|G4 1 ¡Mu,|G4 1 mu,|G4 .5 a-|G4 1.5 llá!');
  const gr6 = L('🐄', 'G D-G', 'G4 .5 Mu|G4 .5 por|G4 .5 a-|G4 .5 quí,|G4 .5 mu|G4 .5 por|G4 .5 a-|G4 .5 llá,|D4 1 ¡mu,|E4 1 mu,|F#4 1 mu,|G4 1 mu!');
  const gr7 = grV('🦆', 'G4 1 y|G4 1 tam-|G4 1 bién|D4 1 hay un|E4 1 pa-|E4 1 ti-|D4 2 to,');
  const gr8 = L('🦆', 'G G', 'G4 1 ¡Cuac,|G4 1 cuac,|G4 .5 a-|G4 1.5 cá!|G4 1 ¡Cuac,|G4 1 cuac,|G4 .5 a-|G4 1.5 llá!');
  const gr9 = L('🦆', 'G D-G', 'G4 .5 Cuac|G4 .5 por|G4 .5 a-|G4 .5 quí,|G4 .5 cuac|G4 .5 por|G4 .5 a-|G4 .5 llá,|D4 1 ¡cuac,|E4 1 cuac,|F#4 1 cuac,|G4 1 cuac!');

  // ---- Himno de la alegría (Beethoven, letra propia) ----
  const him1 = L('🎵', 'C G', 'E4 1 Can-|E4 1 to|F4 1 fuer-|G4 1 te,|G4 1 can-|F4 1 to a-|E4 1 le-|D4 1 gre,');
  const him2 = L('❤️', 'C G', 'C4 1 can-|C4 1 to|D4 1 con|E4 1 el|E4 1.5 co-|D4 .5 ra-|D4 2 zón.');
  const him3 = L('🔔', 'C G', 'E4 1 Sue-|E4 1 nan|F4 1 to-|G4 1 das|G4 1 las|F4 1 cam-|E4 1 pa-|D4 1 nas');
  const him4 = L('🎤', 'C G-C', 'C4 1 y|C4 1 se|D4 1 pren-|E4 1 de|D4 1.5 mi|C4 .5 can-|C4 2 ción.');
  const him5 = L('🌞', 'G C', 'D4 1 Ba-|D4 1 jo el|E4 1 sol|C4 1 y|D4 1 ba-|E4 .5 jo|F4 .5 la|E4 1 lu-|C4 1 na');
  const him6 = L('🌙', 'G C-G', 'D4 1 can-|E4 .5 ta-|F4 .5 mos|E4 1 to-|D4 1 dos,|C4 1 ¡qué|D4 1 lin-|G3* 2 do!');
  const him8 = L('💖', 'C G-C', 'C4 1 can-|C4 1 to|D4 1 con|E4 1 el|D4 1.5 co-|C4 .5 ra-|C4* 2 zón.');

  // ---- Campanitas (melodía navideña clásica, letra propia) ----
  const cam1 = L('🔔', 'C C', 'E4 1 Cam-|E4 1 pa-|E4 2 nas,|E4 1 cam-|E4 1 pa-|E4 2 nas,');
  const cam2 = L('🎄', 'C C', 'E4 1 sue-|G4 1 nan|C4 1.5 sin|D4 .5 pa-|E4* 4 rar,');
  const cam3 = L('✨', 'F C', 'F4 1 con|F4 1 lu-|F4 1.5 ces|F4 .5 de|F4 1 co-|E4 1 lo-|E4 1 res|E4 .5 en|E4 .5 la');
  const cam4 = L('🏠', 'D G', 'E4 1 ca-|D4 1 sa y|D4 1 en|E4 1 mi|D4 2 ciu-|G4 2 dad.');
  const cam7 = L('🎅', 'F C', 'F4 1 Can-|F4 1 te-|F4 1 mos|F4 1 to-|F4 1 dos|E4 1 jun-|E4 1 tos:|E4 .5 ¡jo,|E4 .5 jo!');
  const cam8 = L('🎁', 'G C', 'G4 1 ¡Fe-|G4 1 liz|F4 1 Na-|D4 1 vi-|C4* 4 dad!');

  // ---- Chicle de frutilla (original) ----
  const ch1 = L('🍬', 'C G', 'E4 .5 Chi-|G4 .5 cle|G4 .5 de|A4 .5 fru-|G4 .5 ti-|E4 .5 lla,|R 1|D4 .5 glo-|D4 .5 bo|E4 .5 de|F4 .5 co-|D4 2 lor,');
  const ch2 = L('😮‍💨', 'Am F', 'C5 .5 lo|B4 .5 so-|A4 1 plo,|C5 .5 lo|B4 .5 so-|A4 1 plo|A4 .5 ¡y|G4 .5 se|F4 .5 ha-|F4 .5 ce un|E4 .5 ba-|F4 1.5 lón!');
  const ch3 = L('🎈', 'C G', 'G4 .5 Su-|A4 .5 be,|G4 .5 su-|A4 .5 be,|G4 .5 su-|A4 .5 be,|G4 .5 su-|A4 .5 be|B4 1 sin|C5 1 pa-|D5 2 rar...');
  const ch4 = L('🤭', 'Am F', 'E5* 1 ¡PLOP!|C5 .5 se|B4 .5 me|A4 .5 pe-|G4 .5 gó|R 1|A4 .5 en|A4 .5 la|C5 1 na-|G4 .5 riz,|A4 .5 ¡ja,|G4 1 ja!');
  const ch5 = L('🍓', 'C G', 'E5 .5 ¡Chi-|E5 .5 cle,|D5 .5 chi-|C5 .5 cle,|E5 .5 chi-|E5 .5 cle|D5 .5 de|C5 .5 fru-|B4 .5 ti-|D5 1.5 lla!|R 2');
  const ch6 = L('🌸', 'Am F', 'C5 .5 Ro-|C5 .5 sa|B4 .5 co-|A4 .5 mo el|C5 1 al-|B4 1 go-|A4* 2 dón,|R 2');
  const ch8 = L('🏆', 'Am F-G C', 'A4 .5 ¡mi|C5 .5 chi-|C5 .5 cle|B4 .5 de|A4 .5 fru-|B4 .5 ti-|C5 1 lla es|R 1|A4 1 lo|B4 2 me-|C5* 4 jor!');

  // ---- ¡Canta! (original, el tema del juego) ----
  const ca1 = L('💡', 'Am F', 'E4 .5 Pren-|E4 .5 do|E4 .5 la|A4 1.5 luz,|R 1|C5 .5 a-|B4 .5 ga-|A4 .5 rro el|C5 1.5 mic,|R 1');
  const ca2 = L('💓', 'C G', 'G4 .5 la-|G4 .5 te el|E4 .5 co-|G4 .5 ra-|C5 2 zón,|B4 .5 ¡tic,|R .5|B4 .5 tic,|R .5|D5 1 tic!|R 1');
  const ca3 = L('😌', 'Am F', 'E4 .5 Cie-|E4 .5 rro|E4 .5 los|G4 .5 o-|A4 2 jos,|A4 .5 res-|A4 .5 pi-|G4 .5 ro|F4 .5 hon-|A4 2 do');
  const ca4 = L('🌍', 'C G', 'E4 .5 y el|G4 .5 mun-|G4 .5 do en-|G4 .5 te-|C5 .5 ro|B4 .5 se|A4 .5 po-|G4 .5 ne a|A4 1 can-|B4 2 tar.|R 1');
  const ca5 = L('🎤', 'C G', 'E5 1 ¡Can-|C5 1 ta,|E5 1 can-|C5 1 ta,|D5 .5 sol-|D5 .5 tá|B4 1 la|D5* 2 voz!');
  const ca6 = L('⭐', 'Am F', 'E5 1 ¡Can-|C5 1 ta,|E5 1 can-|C5 .5 ta,|C5 .5 que|C5 .5 sos|C5 .5 u-|A4 1 na es-|C5 1 tre-|A4 1 lla!');
  const ca7 = L('🔥', 'C G', 'G4 .5 Más|C5 1 al-|C5 .5 to,|G4 .5 más|D5 1 fuer-|D5 .5 te,|B4 .5 que|D5 1 bri-|D5 .5 lle|B4 .5 la|D5 1 no-|B4 .5 che,');
  const ca8 = L('🌟', 'F G C', 'A4 1 ¡can-|G4 1 ta|A4 .5 con-|C5 1 mi-|A4 .5 go,|B4 2 can-|D5 2 ta|C5* 4 hoy!');

  window.CANTA_SONGS = [
    { id: 'estrellita', title: 'Estrellita', e: '⭐', by: 'Tradicional', meter: 4, bpm: 96, style: 'suave', stage: 0, lvl: 1, color: '#ffd84d',
      lines: [est1, est2, est3, est4, est1, est2] },
    { id: 'martinillo', title: 'Martinillo', e: '🔔', by: 'Tradicional', meter: 4, bpm: 104, style: 'pop', stage: 0, lvl: 1, color: '#7be0ff',
      lines: [mar1, mar2, mar3, mar4, mar1, mar2, mar3, mar4] },
    { id: 'cumple', title: 'Feliz cumpleaños', e: '🎂', by: 'Tradicional', meter: 3, bpm: 112, pickup: 1, style: 'vals', stage: 0, lvl: 1, color: '#ff8fc8',
      lines: cumOtra.concat(cum) },
    { id: 'granja', title: 'La granja', e: '🐄', by: 'Melodía tradicional · letra ¡Canta!', meter: 4, bpm: 120, style: 'fiesta', stage: 0, lvl: 1, color: '#8ff0a4',
      lines: [gr1, gr2, gr3, gr2, gr5, gr6, gr1, gr2, gr7, gr2, gr8, gr9, gr1, gr2] },
    { id: 'campanitas', title: 'Campanitas', e: '🎄', by: 'Melodía clásica · letra ¡Canta!', meter: 4, bpm: 124, style: 'fiesta', stage: 1, lvl: 2, color: '#ff6b6b',
      lines: [cam1, cam2, cam3, cam4, cam1, cam2, cam7, cam8] },
    { id: 'alegria', title: 'Himno de la alegría', e: '🎻', by: 'Beethoven · letra ¡Canta!', meter: 4, bpm: 100, style: 'suave', stage: 1, lvl: 2, color: '#b99cff',
      lines: [him1, him2, him3, him4, him5, him6, him1, him8] },
    { id: 'chicle', title: 'Chicle de frutilla', e: '🍬', by: 'Original ¡Canta!', meter: 4, bpm: 112, style: 'pop', stage: 2, lvl: 3, color: '#ff4fa3',
      lines: [ch1, ch2, ch3, ch4, ch5, ch6, ch5, ch8] },
    { id: 'canta', title: '¡Canta!', e: '🎤', by: 'Original ¡Canta!', meter: 4, bpm: 104, style: 'pop', stage: 3, lvl: 4, color: '#29d6ff',
      lines: [ca1, ca2, ca3, ca4, ca5, ca6, ca7, ca8, ca5, ca6, ca7, ca8] },
  ];
})();
