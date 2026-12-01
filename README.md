# ¡Canta! 🎤

Karaoke familiar que también enseña a afinar: el micrófono detecta la nota que cantás y te dice **⬆️ más alto**, **⬇️ más bajo** o **✅ ¡así!**. Cada nota acertada suma puntos, fans y monedas. Parte del proyecto de juegos familiares (índice: https://pf-juegos.vercel.app). En línea: https://canta-dun.vercel.app

## Cómo se juega
- **Solo (celu o compu):** el micrófono y la música son del mismo aparato. Funciona sin internet.
- **Tele + celus:** la tele muestra el juego y pone la música; cada celu escanea el QR y es **el micrófono** de su dueño (manda solo la nota detectada, no el audio). Si alguien no tiene celu, se le pasa uno ("🔄 Cambiar micrófono").
- Control remoto: todo se maneja con los **números** (insignias amarillas); 0 = acción principal, volver = pausa/atrás. El celu también tiene un teclado "🔢 Control".

## Modos
- 🎤 **Karaoke** — solo o por turnos, con podio.
- ⚔️ **Duelo** — dos a la vez, cada uno con su micrófono, carriles separados.
- 🎯 **Copiá la nota** — suena una nota y hay que cantarla igual (45 s). Ideal para entrenar el oído.
- 🙌 **¡Repetí!** — la estrella (voz sintetizada con formantes) canta una frase y el público la repite, como en un recital ("¡Eeeh-oh!"). 8 rondas que se alargan; solo puntúan las respuestas.
- 🎼 **Compositor** — elegís instrumento, tarareás sobre un metrónomo (4 golpes + hasta 8 compases) y se guarda cada nota con su tiempo (cuantizado a semicorcheas, "✨ Afinar" la lleva a la escala que mejor queda). Suena con **muestras grabadas de instrumentos reales** (piano, guitarra, violín, flauta, trompeta, saxo, bandoneón, marimba, coro), hasta 4 pistas, "🎙️ Mi tarareo" para comparar, descarga en WAV y "🎤 ¡Cantarla!" la convierte en canción de karaoke. Se guarda una composición por cantante.

Dificultades: 🐣 Fácil (tolerancia de 2 semitonos, más lento), ⭐ Normal, 🔥 Difícil, 🌟 Estrella (se abre en "La tele"). Vale cantar en cualquier octava. "🎚️ Buscar mi tono" acomoda la canción a la voz de cada uno.

## Carrera de estrella
Fans (según los mejores puntajes) → escenarios: 🚿 Ducha → 🎪 Plaza → 🎭 Teatro → 📺 Tele → 🏟️ Estadio. Cada escenario abre canciones nuevas. 📀 Disco de oro (4⭐) y 💿 platino (5⭐). Monedas para el 👗 Camarín (accesorios).

## Canciones
Solo tradicionales de dominio público, melodías clásicas con letra propia y temas originales (`songs.js`). Formato documentado al principio del archivo; `node` puede validar que cada línea complete sus compases.

## Créditos
Instrumentos: FluidR3 GM (Frank Wen), vía midi-js-soundfonts de Benjamin Gleitzman — Creative Commons Attribution 3.0. Archivos en `inst/` (notas Do, Mi♭, Fa♯ y La de cada octava; el resto se obtiene cambiando la velocidad).

## Técnica
- `index.html` todo en uno; `songs.js` canciones; `sw.js` sin internet.
- Detección de tono YIN (submuestreo a ~24 kHz, ventana de 1024) cada 33 ms, mediana de 3.
- Acompañamiento sintetizado con Web Audio (bajo, acordes, batería, guía de melodía opcional).
- PeerJS con prefijo `canta-pf-`; integra `?hub=CODE` del índice.
