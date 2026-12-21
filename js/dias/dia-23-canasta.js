/* =====================================================================
   DÍA 23 · Tu canasta navideña
   - Una canasta dibujada (SVG). Cada toque saca un regalito envuelto que
     salta a la mesa de abajo. Al tocarlo se desenvuelve y sale lo que trae.
   - Cada regalito puede tener su propio "tipo": wrapped (pantallas tipo
     historia, con canción), chat (grandes éxitos del chat), mision (lista),
     tarot (carta que se voltea),
     rasca (rasca y gana), emergencia (botón para días malos, se puede usar
     siempre) y fortuna (galleta que se rompe). Sin tipo: dibujo + mensaje.
   - Se guarda cuántos sacó, cuáles abrió y lo que hizo en cada uno.
   Regalitos y textos en js/regalos.js (día 23).
   ---------------------------------------------------------------------
   REGLAS DEL PROYECTO (para futuros chats · detalle en el archivo de reglas local)
   · Responder en español. Commits Conventional Commits en español, uno
     por día, SOLO a nombre de Luk-xz: nunca coautores ni otro
     contribuidor en commits, PRs ni archivos. No hacer push sin que lo pida.
   · Cada cambio se copia a la carpeta -Prueba (sincronizar-prueba.bat);
     lo único distinto entre las dos es modoPrueba en js/config.js.
   · Sin emojis de caras, ojos ni personas: usar !!, JAJAJ, :v, :'v.
   · Tono de broma y cariñoso; los textos personales los escribe Luk.
   · El contenido (textos, fotos, precios…) se edita en js/regalos.js,
     no aquí. Animaciones caricaturescas y que funcione en celular.
   ===================================================================== */
(function () {
  'use strict';

  window.EXPERIENCIAS = window.EXPERIENCIAS || {};

  const INK = '#4A3A5C';

  /* ---------- Dibujos (SVG, estilo chibi) ---------- */
  const cara = (x, y, s = 1) => `
    <g transform="translate(${x} ${y}) scale(${s})" stroke="none">
      <ellipse cx="-8" cy="0" rx="2.6" ry="3.2" fill="${INK}"/>
      <ellipse cx="8" cy="0" rx="2.6" ry="3.2" fill="${INK}"/>
      <circle cx="-7.2" cy="-1.2" r=".95" fill="#fff"/>
      <circle cx="8.8" cy="-1.2" r=".95" fill="#fff"/>
      <ellipse cx="-13.5" cy="5" rx="3.8" ry="2.2" fill="#F48FA8" opacity=".75"/>
      <ellipse cx="13.5" cy="5" rx="3.8" ry="2.2" fill="#F48FA8" opacity=".75"/>
      <path d="M-3.5 3.8 q3.5 3.8 7 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    </g>`;

  const COSAS = {
    paneton: `
      <ellipse cx="50" cy="88" rx="36" ry="6" fill="#EEE7FA"/>
      <path d="M22 48 h56 v34 a4 4 0 0 1 -4 4 h-48 a4 4 0 0 1 -4 -4 z" fill="#FCEBB0"/>
      <path d="M22 56 h56 M22 78 h56" fill="none" stroke="#DE5B7B" stroke-width="3"/>
      <path d="M16 50 C16 24 32 14 50 14 C68 14 84 24 84 50 C84 54 80 55 78 53 L22 53 C20 55 16 54 16 50 Z" fill="#C98A5A"/>
      <g fill="#7A4B32" stroke="none">
        <ellipse cx="34" cy="32" rx="3" ry="2.2"/><ellipse cx="52" cy="24" rx="3" ry="2.2"/>
        <ellipse cx="66" cy="36" rx="3" ry="2.2"/><ellipse cx="44" cy="42" rx="2.6" ry="2"/>
      </g>
      <g fill="#E86A7E" stroke="none"><circle cx="58" cy="44" r="2.4"/><circle cx="28" cy="44" r="2.2"/></g>
      ${cara(50, 67, .85)}`,
    chocolate: `
      <ellipse cx="50" cy="88" rx="36" ry="6" fill="#EEE7FA"/>
      <path d="M76 48 c15 0 15 23 -3 23" fill="none" stroke-width="8"/>
      <path d="M76 48 c15 0 15 23 -3 23" fill="none" stroke="#F2A0AB" stroke-width="3"/>
      <path d="M22 41 h56 v20 c0 14 -10 24 -24 24 h-8 c-14 0 -24 -10 -24 -24 z" fill="#F2A0AB"/>
      <g fill="#fff" stroke="none"><circle cx="30" cy="54" r="2.2"/><circle cx="70" cy="56" r="2.2"/><circle cx="36" cy="76" r="2"/><circle cx="66" cy="74" r="2"/></g>
      <ellipse cx="50" cy="41" rx="28" ry="6" fill="#7A4B32"/>
      <rect x="36" y="34" width="9" height="7" rx="2" fill="#fff" stroke-width="2"/>
      <rect x="52" y="33" width="9" height="7" rx="2" fill="#fff" stroke-width="2" transform="rotate(12 56 36)"/>
      <path d="M40 27 c-5 -5 5 -9 0 -15 M58 27 c-5 -5 5 -9 0 -15" fill="none" stroke="#B9A6E3"/>
      ${cara(50, 63)}`,
    leche: `
      <ellipse cx="50" cy="88" rx="30" ry="6" fill="#EEE7FA"/>
      <path d="M26 24 h48 v58 a6 4 0 0 1 -6 4 h-36 a6 4 0 0 1 -6 -4 z" fill="#E4E0EC"/>
      <rect x="26" y="34" width="48" height="40" fill="#fff"/>
      <path d="M26 34 h48 v10 h-48 z" fill="#E86A7E" stroke-width="2.5"/>
      <path d="M26 64 h48 v10 h-48 z" fill="#8FB8E8" stroke-width="2.5"/>
      <ellipse cx="50" cy="24" rx="24" ry="5" fill="#F4F1FF"/>
      <text x="50" y="42" text-anchor="middle" font-size="7.5" font-weight="700" font-family="Quicksand, sans-serif" fill="#fff" stroke="none">LECHE</text>
      ${cara(50, 55, .8)}`,
    duraznos: `
      <ellipse cx="50" cy="88" rx="32" ry="6" fill="#EEE7FA"/>
      <path d="M22 38 h56 v44 a6 4 0 0 1 -6 4 h-44 a6 4 0 0 1 -6 -4 z" fill="#E4E0EC"/>
      <rect x="22" y="46" width="56" height="30" fill="#F7B267"/>
      <ellipse cx="50" cy="38" rx="28" ry="6" fill="#F4F1FF"/>
      <circle cx="66" cy="22" r="10" fill="#F7A072"/>
      <path d="M66 13 q-2 9 0 18" fill="none" stroke-width="2"/>
      <path d="M68 12 c6 -6 12 -3 12 -1 c-5 3 -9 3 -12 1z" fill="#86C59E" stroke-width="2"/>
      ${cara(50, 60, .85)}`,
    galleta: `
      <ellipse cx="50" cy="88" rx="34" ry="6" fill="#EEE7FA"/>
      <path d="M50 10 L61 36 L89 38 L67 56 L75 84 L50 68 L25 84 L33 56 L11 38 L39 36 Z" fill="#E9B26A"/>
      <path d="M50 19 L58 39 L79 41 L63 54 L69 75 L50 63 L31 75 L37 54 L21 41 L42 39 Z" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 4"/>
      <g fill="#DE5B7B" stroke="none"><circle cx="50" cy="30" r="2.6"/><circle cx="36" cy="66" r="2.2"/><circle cx="64" cy="66" r="2.2"/></g>
      ${cara(50, 50, .85)}`,
    sidra: `
      <ellipse cx="50" cy="90" rx="26" ry="5" fill="#EEE7FA"/>
      <path d="M43 8 h14 v18 c0 6 13 10 13 24 v34 a5 5 0 0 1 -5 5 h-30 a5 5 0 0 1 -5 -5 v-34 c0 -14 13 -18 13 -24 z" fill="#86C59E"/>
      <path d="M42 6 h16 v14 c0 3 -16 3 -16 0 z" fill="#F2C94C"/>
      <rect x="33" y="50" width="34" height="26" rx="4" fill="#FFF7F5"/>
      <path d="M38 22 c-4 8 -10 12 -10 26" fill="none" stroke="#C7E8D3" stroke-width="3"/>
      ${cara(50, 61, .75)}`,
    baston: `
      <path d="M42 90 V34 a14 14 0 0 1 28 0 v6" fill="none" stroke-width="16"/>
      <path d="M42 90 V34 a14 14 0 0 1 28 0 v6" fill="none" stroke="#fff" stroke-width="10"/>
      <path d="M42 90 V34 a14 14 0 0 1 28 0 v6" fill="none" stroke="#E86A7E" stroke-width="10" stroke-dasharray="6 7" stroke-linecap="butt"/>
      <path d="M30 70 c-6 -6 4 -12 8 -6 c4 -6 14 0 8 6 l-8 7 z" fill="#86C59E" stroke-width="2.5"/>
      <circle cx="38" cy="66" r="3.2" fill="#DE5B7B" stroke-width="2"/>
      ${cara(56, 50, .7)}`,
    gorro: `
      <ellipse cx="48" cy="88" rx="38" ry="6" fill="#EEE7FA"/>
      <path d="M18 70 C22 40 40 18 66 18 C82 18 88 30 84 44 C80 36 72 34 68 40 C76 50 78 60 80 70 Z" fill="#E86A7E"/>
      <circle cx="86" cy="46" r="9" fill="#fff"/>
      <rect x="12" y="66" width="74" height="18" rx="9" fill="#fff"/>
      <g fill="#EEE7FA" stroke="none"><circle cx="24" cy="75" r="3"/><circle cx="42" cy="73" r="3"/><circle cx="60" cy="76" r="3"/><circle cx="76" cy="73" r="3"/></g>
      ${cara(46, 52, .85)}`,
    cartas: `
      <ellipse cx="50" cy="90" rx="34" ry="5" fill="#EEE7FA"/>
      <rect x="22" y="22" width="42" height="64" rx="5" fill="#5B4A8C" transform="rotate(-12 43 54)"/>
      <rect x="36" y="20" width="42" height="64" rx="5" fill="#3A2F4E" transform="rotate(10 57 52)"/>
      <g transform="rotate(10 57 52)">
        <rect x="40" y="24" width="34" height="56" rx="3" fill="none" stroke="#E2B65A" stroke-width="2"/>
        <path d="M57 38 l3.5 8 l8.5 1 l-6.5 5.5 l2 8.5 l-7.5 -4.5 l-7.5 4.5 l2 -8.5 l-6.5 -5.5 l8.5 -1 z" fill="#E2B65A" stroke-width="2"/>
        <circle cx="57" cy="70" r="3" fill="#F2A0AB" stroke="none"/>
      </g>`,
    sobre: `
      <ellipse cx="50" cy="88" rx="38" ry="6" fill="#EEE7FA"/>
      <rect x="12" y="30" width="76" height="52" rx="5" fill="#F2C94C"/>
      <path d="M12 34 L50 62 L88 34" fill="none"/>
      <path d="M12 80 L40 56 M88 80 L60 56" fill="none" stroke="#C99A2E" stroke-width="2.5"/>
      <circle cx="50" cy="60" r="10" fill="#DE5B7B"/>
      <path d="M50 65 c-7 -5 -7 -10 -3.5 -10.5 c2 -.3 3.5 1.5 3.5 2.5 c0 -1 1.5 -2.8 3.5 -2.5 c3.5 .5 3.5 5.5 -3.5 10.5 z" fill="#fff" stroke="none"/>
      <text x="50" y="25" text-anchor="middle" font-size="9" font-weight="800" font-family="Quicksand, sans-serif" fill="${INK}" stroke="none">L$</text>`,
    peluche: `
      <ellipse cx="50" cy="90" rx="34" ry="6" fill="#EEE7FA"/>
      <circle cx="28" cy="26" r="10" fill="#F2B27A"/><circle cx="72" cy="26" r="10" fill="#F2B27A"/>
      <circle cx="28" cy="26" r="5" fill="#F9D3DC" stroke="none"/><circle cx="72" cy="26" r="5" fill="#F9D3DC" stroke="none"/>
      <path d="M50 18 C80 18 88 44 86 64 C84 82 70 88 50 88 C30 88 16 82 14 64 C12 44 20 18 50 18 Z" fill="#F2B27A"/>
      <path d="M50 44 C66 44 72 56 70 70 C68 82 60 86 50 86 C40 86 32 82 30 70 C28 56 34 44 50 44 Z" fill="#FFF1DE" stroke="none"/>
      <path d="M38 78 c3 6 9 6 10 2 M62 78 c-3 6 -9 6 -10 2" fill="none" stroke-width="2.5"/>
      <path d="M44 22 l3 3 l3 -3 l3 3 l3 -3" fill="none" stroke="#DE5B7B" stroke-width="2"/>
      ${cara(50, 44, .9)}`,
    fortuna: `
      <ellipse cx="50" cy="88" rx="36" ry="6" fill="#EEE7FA"/>
      <path d="M14 64 C14 34 40 22 54 30 C66 22 90 34 86 62 C78 54 64 52 54 60 C42 52 24 54 14 64 Z" fill="#F0BE78"/>
      <path d="M54 30 C50 42 50 52 54 60" fill="none" stroke="#C98A5A" stroke-width="2.5"/>
      <path d="M56 58 l26 16 l-4 6 l-26 -15 z" fill="#fff" stroke-width="2.5"/>
      <path d="M62 66 h10 M64 70 h8" fill="none" stroke="#DE5B7B" stroke-width="1.8"/>
      ${cara(34, 46, .7)}`
  };

  /* ---------- Cartas de tarot coleccionables ---------- */
  const ILUS_TAROT = {
    reina: `
      <circle cx="60" cy="74" r="34" fill="#F7B267" opacity=".35" stroke="none"/>
      <g stroke="#E2B65A" stroke-width="2" fill="none" opacity=".7"><path d="M60 26 v-8 M60 122 v8 M12 74 h-8 M108 74 h8 M27 41 l-6 -6 M93 41 l6 -6 M27 107 l-6 6 M93 107 l6 6"/></g>
      <path d="M30 60 l8 -22 l12 14 l10 -20 l10 20 l12 -14 l8 22 z" fill="#F2C94C"/>
      <rect x="30" y="58" width="60" height="10" rx="3" fill="#F2C94C"/>
      <g fill="#DE5B7B" stroke-width="1.6"><circle cx="38" cy="38" r="3.2"/><circle cx="60" cy="32" r="3.6"/><circle cx="82" cy="38" r="3.2"/></g>
      <path d="M66 78 l-16 56" fill="none" stroke="#8A5A3C" stroke-width="7"/>
      <path d="M66 78 l-16 56" fill="none" stroke="#B07A50" stroke-width="3"/>
      <path d="M62 88 c8 -8 16 -4 14 2 c-6 2 -10 2 -14 -2 z M56 108 c-8 -8 -16 -4 -14 2 c6 2 10 2 14 -2 z" fill="#86C59E" stroke-width="1.8"/>
      <g transform="translate(88 116)"><g fill="#F2C94C" stroke-width="1.6">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="0" cy="-9" rx="4" ry="7" transform="rotate(${a})"/>`).join('')}</g><circle r="6" fill="#8A5A3C" stroke-width="1.6"/></g>`,
    amantes: `
      <circle cx="60" cy="50" r="22" fill="#F7D774" stroke="none" opacity=".85"/>
      <g stroke="#F7D774" stroke-width="2.4" opacity=".8">${Array.from({ length: 12 }, (_, i) => `<path d="M60 50 m0 -28 v-8" transform="rotate(${i * 30} 60 50)"/>`).join('')}</g>
      <path d="M60 60 c-14 -10 -14 -22 -7 -23 c4 -.6 7 3 7 5 c0 -2 3 -5.6 7 -5 c7 1 7 13 -7 23 z" fill="#DE5B7B" stroke-width="2"/>
      <g transform="translate(36 118)">
        <circle cx="-10" cy="-26" r="6" fill="#F2B27A" stroke-width="2"/><circle cx="10" cy="-26" r="6" fill="#F2B27A" stroke-width="2"/>
        <ellipse cx="0" cy="-8" rx="20" ry="19" fill="#F2B27A" stroke-width="2.4"/>
        <ellipse cx="0" cy="-2" rx="12" ry="10" fill="#FFF1DE" stroke="none"/>
        <circle cx="-6" cy="-12" r="2" fill="${INK}" stroke="none"/><circle cx="6" cy="-12" r="2" fill="${INK}" stroke="none"/>
        <ellipse cx="-11" cy="-6" rx="3" ry="1.8" fill="#F48FA8" stroke="none"/><ellipse cx="11" cy="-6" rx="3" ry="1.8" fill="#F48FA8" stroke="none"/>
        <path d="M-2 -7 q2 2 4 0" fill="none" stroke-width="1.6"/>
      </g>
      <g transform="translate(84 118)">
        <circle cx="-10" cy="-26" r="6" fill="#D8D0E4" stroke-width="2"/><circle cx="10" cy="-26" r="6" fill="#D8D0E4" stroke-width="2"/>
        <ellipse cx="0" cy="-8" rx="20" ry="19" fill="#D8D0E4" stroke-width="2.4"/>
        <ellipse cx="0" cy="-2" rx="12" ry="10" fill="#fff" stroke="none"/>
        <circle cx="-6" cy="-12" r="2" fill="${INK}" stroke="none"/><circle cx="6" cy="-12" r="2" fill="${INK}" stroke="none"/>
        <ellipse cx="-11" cy="-6" rx="3" ry="1.8" fill="#F48FA8" stroke="none"/><ellipse cx="11" cy="-6" rx="3" ry="1.8" fill="#F48FA8" stroke="none"/>
        <path d="M-2 -7 q2 2 4 0" fill="none" stroke-width="1.6"/>
      </g>
      <path d="M52 108 q8 -6 16 0" fill="none" stroke="#DE5B7B" stroke-width="2.4" stroke-dasharray="2 4"/>`,
    rey: `
      <circle cx="60" cy="74" r="34" fill="#E86A7E" opacity=".3" stroke="none"/>
      <path d="M26 64 l6 -30 l14 16 l14 -24 l14 24 l14 -16 l6 30 z" fill="#F2C94C"/>
      <rect x="26" y="62" width="68" height="12" rx="3" fill="#F2C94C"/>
      <g fill="#DE5B7B" stroke-width="1.6"><circle cx="46" cy="68" r="3"/><circle cx="60" cy="68" r="3.4"/><circle cx="74" cy="68" r="3"/></g>
      <circle cx="60" cy="26" r="4" fill="#DE5B7B" stroke-width="1.6"/>
      <path d="M56 82 l12 54" fill="none" stroke="#8A5A3C" stroke-width="8"/>
      <path d="M56 82 l12 54" fill="none" stroke="#B07A50" stroke-width="3.4"/>
      <path d="M60 96 c-9 -8 -17 -3 -15 3 c6 2 11 2 15 -3 z M66 116 c9 -8 17 -3 15 3 c-6 2 -11 2 -15 -3 z" fill="#86C59E" stroke-width="1.8"/>
      <path d="M54 84 c-6 -8 0 -12 2 -18 c4 6 10 8 6 18 z" fill="#F7B267" stroke-width="1.8"/>
      <path d="M56 84 c-2 -4 0 -6 1 -9 c2 3 4 5 2 9 z" fill="#F7D774" stroke="none"/>`
  };
  const svgTarot = (k) => `
    <svg viewBox="0 0 120 150" aria-hidden="true" focusable="false"><g stroke="${INK}" stroke-linejoin="round" stroke-linecap="round">${ILUS_TAROT[k] || ILUS_TAROT.amantes}</g></svg>`;


  /* ---------- Stickers del Wrapped ---------- */
  const ICONOS_WR = {
    regalo: `
      <rect x="14" y="34" width="52" height="36" rx="5" fill="#fff"/>
      <path d="M40 34 v36" fill="none" stroke="#DE5B7B" stroke-width="8"/>
      <rect x="10" y="24" width="60" height="12" rx="4" fill="#fff"/>
      <path d="M40 24 c-14 -16 -26 -4 -14 0 z M40 24 c14 -16 26 -4 14 0 z" fill="#DE5B7B"/>
      <path d="M66 10 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" fill="#F7D774" stroke-width="2"/>`,
    corazon: `
      <path d="M40 70 C10 50 6 30 18 20 C28 12 38 18 40 26 C42 18 52 12 62 20 C74 30 70 50 40 70 Z" fill="#fff"/>
      ${cara(40, 38, .8)}`,
    chat: `
      <path d="M8 14 h40 a6 6 0 0 1 6 6 v18 a6 6 0 0 1 -6 6 h-26 l-10 8 v-8 h-4 a6 6 0 0 1 -6 -6 v-18 a6 6 0 0 1 6 -6 z" fill="#fff"/>
      <path d="M72 34 h-30 a6 6 0 0 0 -6 6 v14 a6 6 0 0 0 6 6 h20 l9 7 v-7 h1 a6 6 0 0 0 6 -6 v-14 a6 6 0 0 0 -6 -6 z" fill="#F7D774"/>
      <g fill="${INK}" stroke="none"><circle cx="20" cy="29" r="2.6"/><circle cx="30" cy="29" r="2.6"/><circle cx="40" cy="29" r="2.6"/></g>`,
    llamada: `
      <path d="M18 52 v-12 a22 22 0 0 1 44 0 v12" fill="none" stroke-width="6"/>
      <path d="M18 52 v-12 a22 22 0 0 1 44 0 v12" fill="none" stroke="#fff" stroke-width="2"/>
      <rect x="10" y="44" width="16" height="22" rx="6" fill="#fff"/>
      <rect x="54" y="44" width="16" height="22" rx="6" fill="#fff"/>
      <path d="M33 20 l2 -6 M47 20 l-2 -6 M40 18 v-7" fill="none" stroke="#F7D774" stroke-width="3"/>`,
    palabra: `
      <path d="M10 16 h60 a6 6 0 0 1 6 6 v28 a6 6 0 0 1 -6 6 h-34 l-14 12 v-12 h-12 a6 6 0 0 1 -6 -6 v-28 a6 6 0 0 1 6 -6 z" fill="#fff"/>
      <text x="40" y="44" text-anchor="middle" font-size="20" font-weight="800" font-family="Quicksand, sans-serif" fill="#DE5B7B" stroke="none">!!</text>`,
    carta: `
      <rect x="10" y="20" width="60" height="42" rx="5" fill="#fff"/>
      <path d="M10 24 L40 46 L70 24" fill="none"/>
      <path d="M40 54 c-7 -5 -7 -10 -3.5 -10.5 c2 -.3 3.5 1.5 3.5 2.5 c0 -1 1.5 -2.8 3.5 -2.5 c3.5 .5 3.5 5.5 -3.5 10.5 z" fill="#DE5B7B" stroke-width="2"/>`,
    juego: `
      <path d="M20 26 h40 c10 0 14 10 14 22 c0 10 -4 16 -10 16 c-6 0 -8 -8 -14 -8 h-20 c-6 0 -8 8 -14 8 c-6 0 -10 -6 -10 -16 c0 -12 4 -22 14 -22 z" fill="#fff"/>
      <path d="M24 38 v12 M18 44 h12" fill="none" stroke-width="3.4"/>
      <circle cx="54" cy="40" r="3.6" fill="#DE5B7B" stroke-width="2"/><circle cx="62" cy="48" r="3.6" fill="#86C59E" stroke-width="2"/>`,
    medalla: `
      <path d="M28 8 l8 24 h8 l8 -24 z" fill="#B9A6E3"/>
      <circle cx="40" cy="48" r="22" fill="#F7D774"/>
      <circle cx="40" cy="48" r="14" fill="#fff" stroke-width="2"/>
      <path d="M40 39 l2.8 6 l6.4 .8 l-4.8 4.4 l1.3 6.4 l-5.7 -3.2 l-5.7 3.2 l1.3 -6.4 l-4.8 -4.4 l6.4 -.8 z" fill="#F7D774" stroke-width="2"/>`,
    estrella: `
      <path d="M40 6 L50 28 L74 30 L56 46 L62 70 L40 57 L18 70 L24 46 L6 30 L30 28 Z" fill="#F7D774"/>
      ${cara(40, 40, .75)}`
  };
  const ICONOS_WR_ORDEN = ['regalo', 'corazon', 'chat', 'llamada', 'palabra', '', 'carta', 'juego', 'medalla', 'estrella'];
  const svgWr = (k) =>
    `<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${ICONOS_WR[k]}</g></svg>`;
  const svgCosa = (k) =>
    `<svg class="cosa" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${COSAS[k] || COSAS.paneton}</g></svg>`;

  // Papel de regalo: rojos y verdes pastel (como las casillas del calendario)
  const PAPELES = [
    ['#F2A0AB', '#86C59E'], ['#A8D8B9', '#DE5B7B'], ['#D9CCF2', '#E86A7E'], ['#F9D3DC', '#5E9C77'],
    ['#F7D774', '#DE5B7B'], ['#C7E8D3', '#E86A7E'], ['#F2A0AB', '#F2C94C'], ['#B9A6E3', '#F2C94C']
  ];

  function svgRegalito(i) {
    const [papel, cinta] = PAPELES[i % PAPELES.length];
    return `
      <svg class="regalito__svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
          <rect x="18" y="44" width="64" height="46" rx="5" fill="${papel}"/>
          <path d="M50 44 v46" fill="none" stroke="${cinta}" stroke-width="9"/>
          <path d="M50 44 v46" fill="none"/>
          <g fill="#fff" stroke="none" opacity=".6"><circle cx="30" cy="58" r="2.5"/><circle cx="70" cy="76" r="2.5"/><circle cx="66" cy="56" r="2"/><circle cx="32" cy="80" r="2"/></g>
          <g class="regalito__tapa">
            <rect x="12" y="32" width="76" height="14" rx="4" fill="${papel}"/>
            <path d="M50 32 v14" fill="none" stroke="${cinta}" stroke-width="9"/>
            <path d="M50 32 c-18 -20 -30 -6 -18 0 c6 3 12 1 18 0 z M50 32 c18 -20 30 -6 18 0 c-6 3 -12 1 -18 0 z" fill="${cinta}"/>
            <circle cx="50" cy="31" r="5" fill="${cinta}"/>
          </g>
        </g>
      </svg>`;
  }

  // La canasta: asa con moño, mimbre y cositas asomando
  const CANASTA = `
    <svg class="canasta__svg" viewBox="0 0 220 190" aria-hidden="true" focusable="false">
      <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        <defs>
          <pattern id="cn23-cuadros" width="10" height="10" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="#fff" stroke="none"/>
            <rect width="5" height="10" fill="#F2A0AB" opacity=".55" stroke="none"/>
            <rect width="10" height="5" fill="#F2A0AB" opacity=".55" stroke="none"/>
          </pattern>
          <pattern id="cn23-mimbre" width="20" height="16" patternUnits="userSpaceOnUse">
            <rect width="20" height="16" fill="#E9B26A" stroke="none"/>
            <path d="M1 4 q4.5 -4 9 0 M11 12 q4.5 -4 9 0 M-9 12 q4.5 -4 9 0" fill="none" stroke="#C98A5A" stroke-width="2.2" stroke-linecap="round"/>
          </pattern>
        </defs>
        <ellipse cx="110" cy="178" rx="84" ry="8" fill="rgba(74,58,92,.12)" stroke="none"/>
        <path d="M44 92 C44 20 176 20 176 92" fill="none" stroke-width="13"/>
        <path d="M44 92 C44 20 176 20 176 92" fill="none" stroke="#E9B26A" stroke-width="7"/>
        <path d="M44 92 C44 20 176 20 176 92" fill="none" stroke="#F2A0AB" stroke-width="7" stroke-dasharray="5 9" stroke-linecap="butt"/>
        <g class="canasta__asoma">
          <path d="M70 96 C70 64 84 56 98 56 C112 56 126 64 126 96 Z" fill="#C98A5A"/>
          <g fill="#7A4B32" stroke="none"><ellipse cx="86" cy="72" rx="3" ry="2"/><ellipse cx="104" cy="66" rx="3" ry="2"/><ellipse cx="112" cy="80" rx="3" ry="2"/></g>
          <path d="M138 96 V58 h10 v-12 h8 v12 h10 v38 z" fill="#86C59E"/>
          <rect x="146" y="40" width="12" height="9" rx="2" fill="#F2C94C"/>
          <path d="M58 96 V60 a9 9 0 0 1 18 0" fill="none" stroke-width="10"/>
          <path d="M58 96 V60 a9 9 0 0 1 18 0" fill="none" stroke="#fff" stroke-width="5"/>
          <path d="M58 96 V60 a9 9 0 0 1 18 0" fill="none" stroke="#E86A7E" stroke-width="5" stroke-dasharray="4 5" stroke-linecap="butt"/>
        </g>
        <path d="M26 92 h168 l-16 76 a8 8 0 0 1 -8 6 h-120 a8 8 0 0 1 -8 -6 z" fill="url(#cn23-mimbre)"/>
        <path d="M26 92 h168 l-16 76 a8 8 0 0 1 -8 6 h-120 a8 8 0 0 1 -8 -6 z" fill="none"/>
        <rect x="20" y="86" width="180" height="16" rx="8" fill="#F0BE78"/>
        <path d="M30 94 l8 -6 M44 94 l8 -6 M58 94 l8 -6 M72 94 l8 -6 M86 94 l8 -6 M100 94 l8 -6 M114 94 l8 -6 M128 94 l8 -6 M142 94 l8 -6 M156 94 l8 -6 M170 94 l8 -6 M184 94 l8 -6" fill="none" stroke="#C98A5A" stroke-width="2"/>
        <path d="M18 92 h62 l-10 12 l-8 -6 l-8 14 l-8 -10 l-8 18 l-8 -14 l-8 10 z" fill="url(#cn23-cuadros)"/>
        <path d="M202 92 h-62 l10 12 l8 -6 l8 14 l8 -10 l8 18 l8 -14 l8 10 z" fill="url(#cn23-cuadros)"/>
        <rect x="80" y="120" width="60" height="38" rx="10" fill="#FFF7F5"/>
        ${cara(110, 137, .95)}
        <g class="canasta__etiqueta">
          <path d="M168 44 C176 54 182 62 186 70" fill="none" stroke-width="2"/>
          <g transform="rotate(14 196 86)">
            <path d="M178 72 h30 a4 4 0 0 1 4 4 v20 a4 4 0 0 1 -4 4 h-30 l-8 -14 z" fill="#fff"/>
            <circle cx="179" cy="86" r="2.2" fill="#EEE7FA" stroke-width="1.6"/>
            <text x="195" y="91" text-anchor="middle" font-size="12" font-weight="700" font-family="Dancing Script, cursive" fill="#DE5B7B" stroke="none">Rosa</text>
          </g>
        </g>
        <g class="canasta__mono">
          <path d="M110 30 c-26 -22 -40 2 -22 8 c8 3 16 0 22 -8 z M110 30 c26 -22 40 2 22 8 c-8 3 -16 0 -22 -8 z" fill="#DE5B7B"/>
          <path d="M108 32 l-10 22 M112 32 l10 22" fill="none" stroke="#DE5B7B" stroke-width="5"/>
          <circle cx="110" cy="31" r="6.5" fill="#C4436A"/>
        </g>
        <g class="canasta__acebo">
          <path d="M14 98 c-4 -10 8 -14 12 -6 M14 98 c8 4 14 -2 12 -6" fill="#86C59E" stroke-width="2.5"/>
          <path d="M40 98 c4 -10 -8 -14 -12 -6 M40 98 c-8 4 -14 -2 -12 -6" fill="#5E9C77" stroke-width="2.5"/>
          <g fill="#E86A7E" stroke-width="2"><circle cx="23" cy="102" r="4"/><circle cx="31" cy="102" r="4"/><circle cx="27" cy="96" r="4"/></g>
        </g>
      </g>
    </svg>`;

  // Guirnalda: una lucecita por regalito, se prende al abrirlo
  const COLORES_LUZ = ['#E86A7E', '#86C59E', '#F2C94C', '#B9A6E3'];
  function svgGuirnalda(n) {
    const pos = Array.from({ length: n }, (_, i) => {
      const x = 320 * (i + 0.5) / n;
      const t = x / 320;
      return [x, 6 + 112 * t * (1 - t)];
    });
    return `
      <svg class="cn-guirnalda" viewBox="0 0 320 54" aria-hidden="true" focusable="false">
        <path d="M-4 6 Q160 62 324 6" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
        ${pos.map(([x, y], i) => `
          <g class="cn-luz" data-luz="${i}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${i % 2 ? 8 : -8})" style="--luz:${COLORES_LUZ[i % COLORES_LUZ.length]}">
            <rect x="-3.5" y="-3" width="7" height="6" rx="1.5" fill="#B7A9C9" stroke="${INK}" stroke-width="1.8"/>
            <ellipse class="cn-luz__foco" cx="0" cy="10" rx="6" ry="8" stroke="${INK}" stroke-width="2"/>
            <ellipse cx="-2" cy="7" rx="1.6" ry="2.6" fill="#fff" opacity=".7"/>
          </g>`).join('')}
      </svg>`;
  }

  /* ---------- Sonidos (sin archivos) ---------- */
  function crearAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      return AC ? new AC() : null;
    } catch (e) {
      return null;
    }
  }
  function tono(ac, frec, dur, vol, tipo, retraso) {
    if (!ac) return;
    try {
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + 0.01 + (retraso || 0);
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = tipo || 'sine';
      o.frequency.setValueAtTime(frec, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    } catch (e) { /* sin sonido */ }
  }
  // Cascabeles: notas agudas cortitas
  const cascabel = (ac) => [2093, 2637, 2349].forEach((f, i) => tono(ac, f, 0.25, 0.05, 'triangle', i * 0.06));
  const pop = (ac) => tono(ac, 520, 0.12, 0.08, 'square');
  const tada = (ac) => [784, 988, 1175, 1568].forEach((f, i) => tono(ac, f, 0.35, 0.06, 'triangle', i * 0.09));
  const nada = (ac) => tono(ac, 196, 0.2, 0.06, 'sine');

  window.EXPERIENCIAS.canasta = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-canasta`;
    const lista = (r.regalitos || []).filter((x) => x && x.nombre);
    const total = lista.length;

    let estado = api.leer(CLAVE, null);
    if (!estado || typeof estado.sacados !== 'number') estado = { sacados: 0, abiertos: [] };
    estado.abiertos = Array.isArray(estado.abiertos) ? estado.abiertos : [];
    estado.sacados = Math.min(total, Math.max(0, estado.sacados));
    estado.mision = Array.isArray(estado.mision) ? estado.mision : [];
    estado.rascado = !!estado.rascado;
    estado.emergencia = Number(estado.emergencia) || 0;
    estado.galleta = !!estado.galleta;
    const guardar = () => api.guardar(CLAVE, estado);
    const abierto = (i) => estado.abiertos.indexOf(i) !== -1;

    let ac = null;
    const sonido = () => { if (!ac) ac = crearAudio(); return ac; };
    const timers = new Set();
    const luego = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };

    api.abrirModal({
      icono: '🧺',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Tu canasta navideña',
      variante: 'reward',
      ancho: 'wide',
      html: `
        <div class="canasta" data-escena>
          ${r.intro ? `<div class="canasta__intro">${api.formatearMensaje(r.intro)}</div>` : ''}
          <div class="canasta__escena">
            ${svgGuirnalda(total)}
            <span class="canasta__nieve" aria-hidden="true">${Array.from({ length: 14 }, () =>
              `<i style="--x:${Math.round(Math.random() * 100)}%;--d:${(Math.random() * 6).toFixed(1)}s;--t:${(5 + Math.random() * 4).toFixed(1)}s;--s:${(4 + Math.random() * 5).toFixed(0)}px"></i>`).join('')}</span>
            <span class="canasta__ventana" aria-hidden="true"><i></i></span>
            <button type="button" class="canasta__btn" data-canasta aria-label="Sacar un regalito de la canasta">${CANASTA}</button>
            <div class="canasta__mantel" aria-hidden="true"></div>
            <p class="canasta__cuenta" data-cuenta></p>
          </div>
          <p class="canasta__pista" data-pista aria-live="polite"></p>
          <div class="canasta__repisa" data-mesa></div>
          <div data-final></div>
        </div>`,
      alCerrar: () => {
        apagarAudios();
        timers.forEach(clearTimeout);
        timers.clear();
        if (ac) { try { ac.close(); } catch (e) { /* nada */ } }
      }
    });

    const raiz = api.cuerpo().querySelector('[data-escena]');
    const btnCanasta = raiz.querySelector('[data-canasta]');
    const cuenta = raiz.querySelector('[data-cuenta]');
    const pista = raiz.querySelector('[data-pista]');
    const mesa = raiz.querySelector('[data-mesa]');
    const zonaFinal = raiz.querySelector('[data-final]');

    function reiniciarAnim(el, clase) {
      if (!el) return;
      el.classList.remove(clase);
      void el.offsetWidth;
      el.classList.add(clase);
    }

    function pintarCuenta() {
      cuenta.textContent = `${estado.abiertos.length}/${total} abiertos`;
      btnCanasta.classList.toggle('is-vacia', estado.sacados >= total);
      raiz.querySelectorAll('[data-luz]').forEach((l) => l.classList.toggle('is-on', abierto(Number(l.dataset.luz))));
      raiz.querySelector('.cn-guirnalda').classList.toggle('is-fiesta', total > 0 && estado.abiertos.length >= total);
      const quedanCerrados = estado.sacados > estado.abiertos.length;
      if (estado.sacados < total) pista.textContent = estado.sacados && quedanCerrados ? `${r.pistaRegalo || 'Toca el regalito para abrirlo'} · o saca otro de la canasta` : (r.pistaCanasta || 'Toca la canasta');
      else pista.textContent = quedanCerrados ? (r.pistaRegalo || 'Toca el regalito para abrirlo') : '';
    }

    // Un lugar de la repisa: hueco vacío, regalito envuelto o la cosa ya abierta
    function lugar(i, recien) {
      const x = lista[i];
      if (i >= estado.sacados) {
        const h = document.createElement('span');
        h.className = 'cn-hueco';
        h.dataset.slot = String(i);
        h.setAttribute('aria-hidden', 'true');
        h.textContent = String(i + 1);
        return h;
      }
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.i = String(i);
      b.dataset.slot = String(i);
      if (abierto(i)) {
        b.className = 'regalito is-abierto';
        b.style.setProperty('--luz', COLORES_LUZ[i % COLORES_LUZ.length]);
        b.setAttribute('aria-label', `${x.nombre} (ver otra vez)`);
        b.innerHTML = `<span class="regalito__num">${i + 1}</span><span class="regalito__img">${svgCosa(x.dibujo)}</span><span class="regalito__nombre">${esc(x.nombre)}</span>`;
      } else {
        b.className = `regalito${recien ? ' is-sale' : ''}`;
        b.style.setProperty('--r', `${(i % 2 ? 1 : -1) * (3 + (i % 3) * 2)}deg`);
        b.setAttribute('aria-label', `Regalito ${i + 1} sin abrir`);
        b.innerHTML = svgRegalito(i);
      }
      return b;
    }

    // La repisa: estantes de 4, con un hueco numerado por regalito
    function pintarMesa() {
      mesa.innerHTML = '';
      for (let f = 0; f < total; f += 4) {
        const estante = document.createElement('div');
        estante.className = 'cn-estante';
        for (let i = f; i < Math.min(total, f + 4); i++) estante.appendChild(lugar(i, false));
        mesa.appendChild(estante);
      }
    }

    function pintarFinal(recien) {
      if (!total || estado.abiertos.length < total) { zonaFinal.innerHTML = ''; return; }
      zonaFinal.innerHTML = `
        <div class="canasta__final${recien ? ' is-recien' : ''}">
          <p class="canasta__final-tit">${esc(r.finalTitulo || '¡Canasta completa!')}</p>
          <div class="reward__text">${api.formatearMensaje(r.finalMensaje)}</div>
        </div>
        <div class="modal__actions">
          <button type="button" class="btn btn--primary" data-close>Cerrar 💗</button>
        </div>`;
      if (recien) { tada(sonido()); luego(() => api.lanzarConfeti(90), 250); }
    }

    function sacar() {
      reiniciarAnim(btnCanasta, 'is-sacude');
      if (estado.sacados >= total) {
        nada(sonido());
        pista.textContent = r.vacia || 'ya no queda nada';
        return;
      }
      cascabel(sonido());
      const i = estado.sacados;
      estado.sacados++;
      guardar();
      const hueco = mesa.querySelector(`[data-slot="${i}"]`);
      if (hueco) hueco.replaceWith(lugar(i, true));
      pintarCuenta();
    }

    /* ---------- Lo que trae cada regalito ---------- */
    const botonSeguir = () => `
      <div class="modal__actions">
        <button type="button" class="btn btn--primary" data-close-sub>${estado.abiertos.length < total ? 'Seguir abriendo 🎁' : 'Listo 💗'}</button>
      </div>`;
    const sub = () => api.cuerpoSub && api.cuerpoSub();

    // Días de novios (para el Wrapped): desde la fecha "desde" (hora Perú)
    // o, si no está, desde el SÍ del día 12
    function diasJuntos() {
      const m = String(r.desde || '').match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
      let ini = m ? Date.UTC(+m[1], +m[2] - 1, +m[3], 5, 0) : null;
      if (ini === null) {
        const p = api.leer('dia-12-propuesta', null);
        if (p && typeof p.si === 'number') ini = p.si;
      }
      if (ini === null) return null;
      return Math.max(0, Math.floor((api.ahora() - ini) / 86400000));
    }
    // Audios de los regalitos: se apagan al cerrar
    const audios = new Set();
    const apagarAudios = () => audios.forEach((a) => { try { a.pause(); } catch (e) { /* nada */ } });
    const rellenar = (t) => {
      const d = diasJuntos();
      return String(t || '').replace(/\{dias\}/g, d === null ? 'muchos' : String(d));
    };

    // 1 · Wrapped: pantallas tipo historia, se pasan tocando
    function verWrapped(x) {
      const pantallas = (x.pantallas || []).filter((p) => p && (p.grande || p.texto || p.tipo === 'resumen'));
      if (!pantallas.length) return verSimple(x);
      let n = 0;
      api.abrirSubmodal({
        titulo: x.nombre,
        variante: 'reward',
        html: `
          <div class="wr" data-wr>
            <div class="wr__barras">${pantallas.map(() => '<span><i></i></span>').join('')}</div>
            <div class="wr__pantalla" data-wr-p aria-live="polite"></div>
            <button type="button" class="wr__zona wr__zona--atras" data-wr-atras aria-label="Anterior"></button>
            <button type="button" class="wr__zona wr__zona--sigue" data-wr-sigue aria-label="Siguiente"></button>
          </div>
          <p class="modal__hint">toca a la derecha para seguir, a la izquierda para volver</p>
          ${botonSeguir()}`
      });
      const c = sub();
      if (!c) return;
      const caja = c.querySelector('[data-wr]');
      const zona = c.querySelector('[data-wr-p]');
      const barras = c.querySelectorAll('.wr__barras span');
      // Pantalla con canción: botón de play y letra sincronizada
      let audio = null;
      function cancion(p) {
        const linea = zona.querySelector('[data-wr-letra]');
        const btn = zona.querySelector('[data-wr-play]');
        const letra = (p.letra || []).filter((l) => Array.isArray(l) && l[1]);
        audio = new Audio(p.audio);
        audio.preload = 'auto';
        audios.add(audio);
        const pintarBtn = () => {
          btn.textContent = audio.paused ? '▶' : '❚❚';
          btn.setAttribute('aria-label', audio.paused ? 'Reproducir la canción' : 'Pausar la canción');
          caja.classList.toggle('is-sonando', !audio.paused);
        };
        btn.addEventListener('click', () => {
          if (audio.paused) audio.play().catch(() => { linea.textContent = 'no se pudo reproducir :\'v'; });
          else audio.pause();
        });
        audio.addEventListener('play', pintarBtn);
        audio.addEventListener('pause', pintarBtn);
        audio.addEventListener('ended', pintarBtn);
        audio.addEventListener('error', () => { btn.disabled = true; linea.textContent = 'falta el archivo de la canción'; });
        let actual = -1;
        audio.addEventListener('timeupdate', () => {
          // Si cerraron la ventanita, la canción se apaga
          if (!caja.isConnected || !document.querySelector('.modal--sub.is-open')) { audio.pause(); return; }
          let k = -1;
          for (let j = 0; j < letra.length; j++) if (audio.currentTime >= letra[j][0]) k = j;
          if (k !== actual) {
            actual = k;
            linea.textContent = k >= 0 ? letra[k][1] : '♪';
            reiniciarAnim(linea, 'is-entra');
          }
        });
      }
      // Números que suben solitos (78.713, 222, los días…)
      let rafNum = 0;
      function contar(el) {
        const m = el.textContent.match(/^(\d{1,3}(?:\.\d{3})+|\d+)/);
        if (!m || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
        const meta = Number(m[1].replace(/\./g, ''));
        const resto = el.textContent.slice(m[1].length);
        const fmt = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        const t0 = performance.now();
        const paso = (t) => {
          const k = Math.min(1, (t - t0) / 1200);
          el.textContent = fmt(Math.round(meta * (1 - Math.pow(1 - k, 3)))) + resto;
          if (k < 1 && el.isConnected) rafNum = requestAnimationFrame(paso);
        };
        cancelAnimationFrame(rafNum);
        rafNum = requestAnimationFrame(paso);
      }
      // Figuritas que flotan en el fondo, distintas en cada pantalla
      const FORMAS = ['wr__f--bola', 'wr__f--aro', 'wr__f--estrella', 'wr__f--corazon', 'wr__f--rayita'];
      const fondoFormas = () => Array.from({ length: 6 }, (_, k) =>
        `<i class="wr__f ${FORMAS[(k + n) % FORMAS.length]}" style="--x:${(8 + Math.random() * 84).toFixed(0)}%;--y:${(6 + Math.random() * 86).toFixed(0)}%;--d:${(Math.random() * -6).toFixed(1)}s;--g:${(Math.random() * 60 - 30).toFixed(0)}deg"></i>`).join('');
      const resumen = () => {
        const tiles = pantallas.filter((q) => Array.isArray(q.resumen) && q.resumen[0]);
        return `<div class="wr__tiles">${tiles.map((q, k) => `
          <div class="wr__tile" style="--k:${k}"><b>${esc(rellenar(q.resumen[0]))}</b><span>${esc(q.resumen[1] || '')}</span></div>`).join('')}</div>`;
      };
      function pintar() {
        if (audio) { audio.pause(); audios.delete(audio); audio = null; }
        const p = pantallas[n];
        const esResumen = p.tipo === 'resumen';
        caja.style.setProperty('--wr-fondo', p.fondo || ['#DE5B7B', '#7B6BC9', '#3E8E6A', '#E9A23B', '#C9406A', '#5B4A8C'][n % 6]);
        caja.dataset.patron = String(n % 3);
        caja.classList.toggle('is-resumen', esResumen);
        const icono = p.audio ? '' : (p.icono === undefined ? ICONOS_WR_ORDEN[n % ICONOS_WR_ORDEN.length] : p.icono);
        zona.innerHTML = `
          <span class="wr__fondo" aria-hidden="true">${fondoFormas()}</span>
          ${icono && ICONOS_WR[icono] ? `<span class="wr__sticker" aria-hidden="true">${svgWr(icono)}</span>` : ''}
          ${p.audio ? `<span class="wr__disco" aria-hidden="true"><i></i></span>` : ''}
          ${p.arriba ? `<p class="wr__arriba">${esc(rellenar(p.arriba))}</p>` : ''}
          ${p.grande ? `<p class="wr__grande" data-wr-grande>${esc(rellenar(p.grande))}</p>` : ''}
          ${p.artista ? `<p class="wr__artista">${esc(p.artista)}</p>` : ''}
          ${p.audio ? `
            <div class="wr__musica">
              <button type="button" class="wr__play" data-wr-play aria-label="Reproducir la canción">▶</button>
              <p class="wr__letra" data-wr-letra>♪</p>
            </div>` : ''}
          ${esResumen ? resumen() : ''}
          ${p.texto ? `<div class="wr__texto">${api.formatearMensaje(rellenar(p.texto))}</div>` : ''}
          <p class="wr__num">${n + 1}/${pantallas.length}</p>`;
        reiniciarAnim(zona, 'is-entra');
        barras.forEach((b, k) => b.classList.toggle('is-llena', k <= n));
        const g = zona.querySelector('[data-wr-grande]');
        if (g) contar(g);
        if (p.audio) cancion(p);
        if (esResumen) { tada(sonido()); luego(() => api.lanzarConfeti(60), 300); }
      }
      c.querySelector('[data-wr-sigue]').addEventListener('click', () => { if (n < pantallas.length - 1) { n++; pop(sonido()); pintar(); } else { tada(sonido()); api.lanzarConfeti(50); } });
      c.querySelector('[data-wr-atras]').addEventListener('click', () => { if (n > 0) { n--; pintar(); } });
      pintar();
    }

    // 2 · Grandes éxitos de nuestro chat: mensajes que van apareciendo como en Discord
    function verChat(x) {
      const msgs = (x.mensajes || []).filter((m) => m && m.texto);
      const nom = Object.assign({ yo: 'Luk', ella: 'Rosa' }, x.nombres || {});
      api.abrirSubmodal({
        titulo: x.nombre,
        variante: 'reward',
        html: `
          ${x.mensaje ? `<div class="gift-msg">${api.formatearMensaje(x.mensaje)}</div>` : ''}
          <div class="dc" data-dc>
            <div class="dc__cabecera"><span class="dc__arroba">@</span>${esc(nom.ella)} <span class="dc__sep">·</span> <small>${esc(x.canal || 'grandes éxitos')}</small></div>
            <div class="dc__lista" data-dc-lista aria-live="polite"></div>
            <div class="dc__escribe" data-dc-escribe hidden><span class="dc__puntos"><i></i><i></i><i></i></span> <b data-dc-quien></b> está escribiendo…</div>
          </div>
          <div class="dc__botones">
            <button type="button" class="btn btn--ghost" data-dc-rapido>Saltar ⏩</button>
          </div>
          ${botonSeguir()}`
      });
      const c = sub();
      if (!c) return;
      const lista = c.querySelector('[data-dc-lista]');
      const escribe = c.querySelector('[data-dc-escribe]');
      const quien = c.querySelector('[data-dc-quien]');
      const btnRapido = c.querySelector('[data-dc-rapido]');
      let k = 0;
      let rapido = false;
      let ultimoDe = null;
      const fila = (m) => {
        const de = m.de === 'yo' ? 'yo' : 'ella';
        const junta = ultimoDe === de && !m.fecha;
        ultimoDe = de;
        const el = document.createElement('div');
        el.className = `dc__msg dc__msg--${de}${junta ? ' is-junta' : ''}`;
        el.innerHTML = `
          ${junta ? '' : (x.fotos && x.fotos[de] ? `<img class="dc__avatar" src="${esc(x.fotos[de])}" alt="" aria-hidden="true">` : `<span class="dc__avatar" aria-hidden="true">${esc(nom[de].charAt(0))}</span>`)}
          <div class="dc__cuerpo">
            ${junta ? '' : `<p class="dc__nombre">${esc(nom[de])} ${m.fecha ? `<small>${esc(m.fecha)}</small>` : ''}</p>`}
            <p class="dc__texto">${esc(m.texto)}</p>
          </div>`;
        return el;
      };
      function final() {
        escribe.hidden = true;
        btnRapido.hidden = true;
        if (x.cierre) {
          const f = document.createElement('p');
          f.className = 'dc__cierre';
          f.textContent = x.cierre;
          lista.appendChild(f);
          lista.scrollTop = lista.scrollHeight;
        }
        tada(sonido());
      }
      function siguiente() {
        if (!c.isConnected || !lista.isConnected) return;
        if (k >= msgs.length) { final(); return; }
        const m = msgs[k];
        if (rapido) {
          while (k < msgs.length) lista.appendChild(fila(msgs[k++]));
          lista.scrollTop = lista.scrollHeight;
          final();
          return;
        }
        escribe.hidden = false;
        quien.textContent = nom[m.de === 'yo' ? 'yo' : 'ella'];
        lista.scrollTop = lista.scrollHeight;
        const espera = Math.min(2200, 650 + m.texto.length * 22);
        luego(() => {
          if (rapido) { siguiente(); return; }
          escribe.hidden = true;
          lista.appendChild(fila(m));
          lista.scrollTop = lista.scrollHeight;
          pop(sonido());
          k++;
          luego(siguiente, 500);
        }, espera);
      }
      btnRapido.addEventListener('click', () => { rapido = true; });
      luego(siguiente, 600);
    }

    // 2 · Misión secreta de Nochebuena: lista que se va marcando
    function verMision(x) {
      const misiones = (x.misiones || []).filter(Boolean);
      const hecha = (k) => estado.mision.indexOf(k) !== -1;
      api.abrirSubmodal({
        titulo: x.nombre,
        variante: 'reward',
        html: `
          <div class="mis" data-mis>
            <p class="mis__sello">ULTRA SECRETO</p>
            ${x.mensaje ? `<div class="mis__intro">${api.formatearMensaje(x.mensaje)}</div>` : ''}
            <ol class="mis__lista">${misiones.map((m, k) => `
              <li><label class="mis__item${hecha(k) ? ' is-hecha' : ''}"><input type="checkbox" data-mis-k="${k}" ${hecha(k) ? 'checked' : ''}><span class="mis__caja" aria-hidden="true"></span><span>${esc(m)}</span></label></li>`).join('')}</ol>
            <p class="mis__cumplida" data-mis-ok ${misiones.length && misiones.every((_, k) => hecha(k)) ? '' : 'hidden'}>${esc(x.cumplida || 'MISIÓN CUMPLIDA')}</p>
          </div>
          ${botonSeguir()}`
      });
      const c = sub();
      if (!c) return;
      c.querySelector('[data-mis]').addEventListener('change', (e) => {
        const k = Number(e.target.dataset.misK);
        if (Number.isNaN(k)) return;
        estado.mision = estado.mision.filter((v) => v !== k);
        if (e.target.checked) estado.mision.push(k);
        e.target.closest('.mis__item').classList.toggle('is-hecha', e.target.checked);
        guardar();
        pop(sonido());
        const ok = misiones.every((_, j) => hecha(j));
        const sello = c.querySelector('[data-mis-ok]');
        if (ok && sello.hidden) { sello.hidden = false; tada(sonido()); api.lanzarConfeti(60); }
        else if (!ok) sello.hidden = true;
      });
    }

    // 3 a 5 · Cartas de tarot: se voltean al tocarlas
    function verTarot(x) {
      const cartas = lista.map((y, k) => ({ y, k })).filter((o) => o.y.tipo === 'tarot');
      const todas = cartas.every((o) => abierto(o.k));
      const ultima = cartas.length && cartas[cartas.length - 1].y === x;
      api.abrirSubmodal({
        titulo: x.nombre,
        variante: 'reward',
        html: `
          <button type="button" class="tc23" data-tc aria-label="Voltear la carta">
            <span class="tc23__giro">
              <span class="tc23__cara tc23__dorso" aria-hidden="true">
                <svg viewBox="0 0 100 160"><g fill="none" stroke="#E2B65A" stroke-width="2"><rect x="8" y="8" width="84" height="144" rx="6"/><circle cx="50" cy="80" r="26"/><circle cx="50" cy="80" r="16"/></g><path d="M50 66 l4 9 l10 1 l-7.5 6.5 l2.5 10 l-9 -5.5 l-9 5.5 l2.5 -10 l-7.5 -6.5 l10 -1 z" fill="#E2B65A"/><g fill="#E2B65A"><circle cx="20" cy="20" r="2"/><circle cx="80" cy="20" r="2"/><circle cx="20" cy="140" r="2"/><circle cx="80" cy="140" r="2"/></g></svg>
              </span>
              <span class="tc23__cara tc23__frente tc23--${esc(x.carta || 'amantes')}">
                <span class="tc23__num">${esc(x.numero || '')}</span>
                <span class="tc23__ilus">${svgTarot(x.carta)}</span>
                <span class="tc23__nom">${esc(x.nombreCarta || x.nombre)}</span>
                <span class="tc23__brillo" aria-hidden="true"></span>
              </span>
            </span>
          </button>
          <p class="modal__hint" data-tc-pista>toca la carta para voltearla</p>
          <div class="tc23__msg" data-tc-msg hidden>${api.formatearMensaje(x.mensaje)}</div>
          ${ultima && todas ? `
            <div class="tc23__tirada" data-tc-tirada hidden>
              <p class="tc23__tirada-tit">${esc(r.tiradaTitulo || 'La tirada completa')}</p>
              <div class="tc23__fila">${cartas.map((o) => `<span class="tc23__mini tc23--${esc(o.y.carta)}">${svgTarot(o.y.carta)}<small>${esc(o.y.nombreCarta || o.y.nombre)}</small></span>`).join('')}</div>
              ${r.tiradaFrase ? `<p class="tc23__frase">${esc(r.tiradaFrase)}</p>` : ''}
            </div>` : ''}
          ${botonSeguir()}`
      });
      const c = sub();
      if (!c) return;
      const carta = c.querySelector('[data-tc]');
      carta.addEventListener('click', () => {
        if (carta.classList.contains('is-volteada')) return;
        carta.classList.add('is-volteada');
        tada(sonido());
        c.querySelector('[data-tc-pista]').hidden = true;
        luego(() => {
          c.querySelector('[data-tc-msg]').hidden = false;
          const t = c.querySelector('[data-tc-tirada]');
          if (t) { t.hidden = false; api.lanzarConfeti(80); }
        }, 700);
      });
    }

    // 6 · Rasca y gana
    function verRasca(x) {
      api.abrirSubmodal({
        titulo: x.nombre,
        variante: 'reward',
        html: `
          ${x.mensaje ? `<div class="gift-msg">${api.formatearMensaje(x.mensaje)}</div>` : ''}
          <div class="rasca${estado.rascado ? ' is-rascado' : ''}" data-rasca>
            <div class="rasca__premio">
              <span class="rasca__mini">${esc(x.etiquetaPremio || 'te salió')}</span>
              <strong>${esc(x.premio || '✏️ el premio')}</strong>
            </div>
            <canvas class="rasca__capa" data-rasca-capa aria-label="Raspa con el dedo para descubrir el premio"></canvas>
          </div>
          <p class="modal__hint" data-rasca-pista ${estado.rascado ? 'hidden' : ''}>raspa con el dedo 👆</p>
          <div class="rasca__captura" data-rasca-fin ${estado.rascado ? '' : 'hidden'}>${api.formatearMensaje(x.captura || '<p>mándame captura de lo que te salió 📸</p>')}</div>
          ${botonSeguir()}`
      });
      const c = sub();
      if (!c || estado.rascado) return;
      const caja = c.querySelector('[data-rasca]');
      const cv = c.querySelector('[data-rasca-capa]');
      const ctx = cv.getContext('2d');
      const rect = { width: caja.offsetWidth, height: caja.offsetHeight };
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.max(1, Math.round(rect.width * dpr));
      cv.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.scale(dpr, dpr);
      const g = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      g.addColorStop(0, '#C9C3D6'); g.addColorStop(0.5, '#EEEAF5'); g.addColorStop(1, '#B9B2C9');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = '#8A819C';
      ctx.font = '800 16px Quicksand, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('RASCA AQUÍ ✦', rect.width / 2, rect.height / 2 + 6);
      ctx.globalCompositeOperation = 'destination-out';
      let rascando = false;
      let ultimo = null;
      let toques = 0;
      const punto = (e) => { const b = cv.getBoundingClientRect(); const k = rect.width / (b.width || 1); return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; };
      function raspar(e) {
        const [px, py] = punto(e);
        ctx.lineWidth = 34;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(...(ultimo || [px, py]));
        ctx.lineTo(px, py);
        ctx.stroke();
        ultimo = [px, py];
        if (++toques % 12 === 0) revisar();
      }
      function revisar() {
        let claros = 0, n = 0;
        try {
          const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
          for (let k = 3; k < d.length; k += 4 * 37) { n++; if (d[k] < 40) claros++; }
        } catch (e) { claros = n = 1; }
        if (n && claros / n > 0.5) terminar();
      }
      function terminar() {
        if (estado.rascado) return;
        estado.rascado = true;
        guardar();
        caja.classList.add('is-rascado');
        c.querySelector('[data-rasca-pista]').hidden = true;
        c.querySelector('[data-rasca-fin]').hidden = false;
        tada(sonido());
        api.lanzarConfeti(90);
      }
      cv.addEventListener('pointerdown', (e) => { rascando = true; ultimo = null; try { cv.setPointerCapture(e.pointerId); } catch (er) { /* nada */ } raspar(e); });
      cv.addEventListener('pointermove', (e) => { if (rascando) raspar(e); });
      const soltar = () => { rascando = false; ultimo = null; revisar(); };
      cv.addEventListener('pointerup', soltar);
      cv.addEventListener('pointercancel', soltar);
    }

    // 7 · Botón de emergencia para días malos (se puede volver a usar siempre)
    function verEmergencia(x) {
      const mensajes = (x.mensajes || []).filter(Boolean);
      api.abrirSubmodal({
        titulo: x.nombre,
        variante: 'reward',
        html: `
          ${x.mensaje ? `<div class="gift-msg">${api.formatearMensaje(x.mensaje)}</div>` : ''}
          <div class="sos">
            <span class="sos__aro" aria-hidden="true"></span>
            <button type="button" class="sos__btn" data-sos><span>${esc(x.boton || 'APRETAR EN CASO DE DÍA MALO')}</span></button>
          </div>
          <div class="sos__nota" data-sos-nota hidden></div>
          <p class="modal__hint">${esc(x.pie || 'funciona todas las veces que lo necesites, también en 2027')}</p>
          ${botonSeguir()}`
      });
      const c = sub();
      if (!c) return;
      const btn = c.querySelector('[data-sos]');
      const nota = c.querySelector('[data-sos-nota]');
      btn.addEventListener('click', () => {
        if (!mensajes.length) return;
        const m = mensajes[estado.emergencia % mensajes.length];
        estado.emergencia++;
        guardar();
        reiniciarAnim(btn, 'is-pulsado');
        cascabel(sonido());
        nota.hidden = false;
        nota.innerHTML = `<span class="sos__num">mensaje #${estado.emergencia}</span>${api.formatearMensaje(m)}`;
        reiniciarAnim(nota, 'is-entra');
      });
    }

    // 8 · Galleta de la fortuna con la pista del día 24
    function verFortuna(x) {
      api.abrirSubmodal({
        titulo: x.nombre,
        variante: 'reward',
        html: `
          <button type="button" class="fort${estado.galleta ? ' is-rota' : ''}" data-fort aria-label="Romper la galleta">
            <svg viewBox="0 0 200 130" aria-hidden="true">
              <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
                <g class="fort__papel"><rect x="50" y="58" width="100" height="22" rx="3" fill="#fff"/><path d="M62 66 h60 M62 72 h40" stroke="#DE5B7B" stroke-width="2"/></g>
                <g class="fort__izq"><path d="M100 40 C80 20 30 30 26 76 C40 64 70 62 100 84 Z" fill="#F0BE78"/><path d="M60 50 c-8 6 -14 14 -16 22" fill="none" stroke="#C98A5A" stroke-width="2"/></g>
                <g class="fort__der"><path d="M100 40 C120 20 170 30 174 76 C160 64 130 62 100 84 Z" fill="#F0BE78"/><path d="M140 50 c8 6 14 14 16 22" fill="none" stroke="#C98A5A" stroke-width="2"/></g>
              </g>
            </svg>
          </button>
          <p class="modal__hint" data-fort-pista ${estado.galleta ? 'hidden' : ''}>tócala para romperla</p>
          <div class="fort__mensaje" data-fort-msg ${estado.galleta ? '' : 'hidden'}>${api.formatearMensaje(x.pista || x.mensaje)}</div>
          ${botonSeguir()}`
      });
      const c = sub();
      if (!c) return;
      const g = c.querySelector('[data-fort]');
      g.addEventListener('click', () => {
        if (g.classList.contains('is-rota')) return;
        g.classList.add('is-rota');
        pop(sonido());
        estado.galleta = true;
        guardar();
        c.querySelector('[data-fort-pista]').hidden = true;
        luego(() => { c.querySelector('[data-fort-msg]').hidden = false; tada(sonido()); }, 650);
      });
    }

    function verSimple(x) {
      api.abrirSubmodal({
        titulo: x.nombre,
        variante: 'reward',
        html: `
          <div class="comido__img canasta__cosa">${svgCosa(x.dibujo)}</div>
          <div class="gift-msg">${api.formatearMensaje(x.mensaje)}</div>
          ${botonSeguir()}`
      });
    }

    const VISTAS = { wrapped: verWrapped, chat: verChat, mision: verMision, tarot: verTarot, rasca: verRasca, emergencia: verEmergencia, fortuna: verFortuna };
    function ver(i) {
      const x = lista[i];
      (VISTAS[x.tipo] || verSimple)(x);
    }

    let abriendo = false;
    function abrir(b) {
      const i = Number(b.dataset.i);
      if (abierto(i)) { ver(i); return; }
      if (abriendo) return;
      abriendo = true;
      pop(sonido());
      b.classList.remove('is-sale');
      b.classList.add('is-abriendo');
      estado.abiertos.push(i);
      guardar();
      luego(() => {
        abriendo = false;
        b.replaceWith(lugar(i, false));
        pintarCuenta();
        ver(i);
        pintarFinal(estado.abiertos.length === total);
      }, 650);
    }

    btnCanasta.addEventListener('click', sacar);
    mesa.addEventListener('click', (e) => {
      const b = e.target.closest('.regalito');
      if (b) abrir(b);
    });

    pintarMesa();
    pintarCuenta();
    pintarFinal(false);
  };
})();
