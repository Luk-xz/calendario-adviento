/* =====================================================================
   DÍA 22 · Un dibujo hecho por Luk · "La galería"
   - Una mini galería a oscuras: primero se prenden los reflectores,
     después se jala el cordón y la tela del caballete se cae.
   - Debajo del cuadro hay una cartela de museo (título, técnica, autor…).
   - Tocando el cuadro se ve en grande; también se puede descargar.
   - Al final ella deja su "crítica de arte" (gotitas + reacción). Se
     publica una sola vez y queda guardada para que Luk la vea.
   - Si todavía no está la imagen, sale un aviso.
   Imagen y textos en js/regalos.js (día 22). Imagen en assets/regalos/dia-22/.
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

  // Reflector que cuelga del techo
  // Ícono para ampliar el rompecabezas (cuatro esquinitas)
  const ICONO_AMPLIAR = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`;

  const REFLECTOR = `
    <svg viewBox="0 0 40 46" aria-hidden="true" focusable="false">
      <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        <path d="M20 0 v10" fill="none"/>
        <path d="M8 16 a12 10 0 0 1 24 0 l4 18 h-32 z" fill="#5B4A8C"/>
        <ellipse class="reflector__foco" cx="20" cy="34" rx="14" ry="4"/>
      </g>
    </svg>`;

  // Para la crítica: cada "estrella" es una gotita de pintura
  const GOTA = `
    <svg viewBox="0 0 30 34" aria-hidden="true" focusable="false">
      <path d="M15 2 C15 2 4 15 4 22 a11 11 0 0 0 22 0 C26 15 15 2 15 2 Z" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="11" cy="21" rx="2.4" ry="3.6" fill="#fff" opacity=".7"/>
    </svg>`;

  // Pixel art: dos cuartos, una misma llamada (160 × 100 píxeles)
  function crearPixelArt() {
    const W = 160, H = 100;
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    const R = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(a, b, w, h); };
    const P = (a, b, c) => R(a, b, 1, 1, c);
    const E = (cx, cy, rx, ry, c) => {
      g.fillStyle = c;
      for (let j = -ry; j <= ry; j++) {
        const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j / (ry + 0.5)) ** 2)));
        g.fillRect(cx - w, cy + j, w * 2 + 1, 1);
      }
    };
    const EO = (cx, cy, rx, ry, c, o) => { E(cx, cy, rx + 1, ry + 1, o || K); E(cx, cy, rx, ry, c); };
    const L = (x0, y0, x1, y1, c, grosor) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
      for (let i = 0; i <= n; i++) {
        const px = Math.round(x0 + (x1 - x0) * i / n), py = Math.round(y0 + (y1 - y0) * i / n);
        R(px, py, grosor || 1, grosor || 1, c);
      }
    };
    const luz = (cx, cy, rx, ry, c, a) => { g.globalAlpha = a; E(cx, cy, rx, ry, c); g.globalAlpha = 1; };
    const sprite = (filas, x0, y0, pal) => filas.forEach((fila, j) => [...fila].forEach((ch, i) => { if (ch !== '.') P(x0 + i, y0 + j, pal[ch]); }));
    const K = '#1E1822';

    // Letras de 5 de alto
    const LETRAS = {
      M: ['10001', '11011', '10101', '10001', '10001'], E: ['111', '100', '110', '100', '111'],
      L: ['100', '100', '100', '100', '111'], I: ['111', '010', '010', '010', '111'],
      U: ['101', '101', '101', '101', '111'], K: ['101', '101', '110', '101', '101'],
      '♥': ['01010', '11111', '11111', '01110', '00100'], ' ': ['0', '0', '0', '0', '0']
    };
    const texto = (t, x0, y0, c, cc) => {
      let px = x0;
      for (const ch of t) {
        const f = LETRAS[ch];
        f.forEach((fila, j) => [...fila].forEach((v, i) => { if (v === '1') P(px + i, y0 + j, ch === '♥' ? cc : c); }));
        px += f[0].length + 1;
      }
      return px;
    };

    /* ---------- Su cuarto (izquierda) ---------- */
    R(0, 0, 79, 84, '#EADCF3');
    for (let j = 4; j < 80; j += 8) for (let i = (j % 16 ? 4 : 0); i < 79; i += 8) P(i, j, '#F6EDFA');
    R(0, 82, 79, 2, '#FFF7F5');
    R(0, 84, 79, 16, '#C98A5A');
    for (let j = 88; j < 100; j += 4) R(0, j, 79, 1, '#B07A4E');
    for (let i = 6; i < 79; i += 14) R(i, 85, 1, 3, '#B07A4E');
    // Ventana con la luna
    R(5, 11, 24, 26, K); R(6, 12, 22, 24, '#FFFFFF'); R(7, 13, 20, 22, '#3B3A73'); R(7, 26, 20, 9, '#4C4887');
    E(22, 18, 3, 3, '#FFF4C2'); E(24, 17, 3, 3, '#3B3A73');
    [[10, 16], [13, 29], [25, 30], [9, 23], [19, 27]].forEach(([a, b]) => P(a, b, '#FFFFFF'));
    R(16, 13, 2, 22, '#FFFFFF'); R(7, 23, 20, 2, '#FFFFFF');
    R(2, 9, 30, 1, '#8A5A3C');
    R(2, 10, 5, 29, '#F2A0AB'); R(4, 10, 1, 29, '#E07A90'); R(27, 10, 5, 29, '#F2A0AB'); R(29, 10, 1, 29, '#E07A90');
    // Lucecitas
    for (let i = 0; i < 58; i++) P(i, 3 + Math.round(2 * Math.sin(i / 58 * Math.PI)), '#6B5A7A');
    ['#DE5B7B', '#86C59E', '#F2C94C', '#B9A6E3'].forEach((c, k) => {
      for (let i = 3 + k * 7; i < 58; i += 28) { const y = 4 + Math.round(2 * Math.sin(i / 58 * Math.PI)); R(i, y, 2, 2, c); luz(i, y + 1, 2, 2, c, 0.25); }
    });
    // Póster de camelia
    R(34, 13, 13, 17, K); R(35, 14, 11, 15, '#FFF7F5');
    E(40, 19, 3, 3, '#DE5B7B'); E(40, 19, 1, 1, '#F7D774'); R(40, 23, 1, 4, '#5E9C77'); P(41, 25, '#86C59E'); P(42, 24, '#86C59E');
    // Repisa con libros y plantita
    R(50, 31, 24, 2, '#B07A4E');
    R(52, 24, 3, 7, '#DE5B7B'); R(55, 25, 2, 6, '#86C59E'); R(57, 23, 3, 8, '#B9A6E3'); R(60, 26, 2, 5, '#F2C94C');
    R(66, 27, 4, 4, '#C98A5A'); E(68, 25, 3, 2, '#86C59E'); P(68, 22, '#5E9C77');
    // Cama
    R(0, 66, 22, 18, '#FFFFFF'); R(0, 68, 21, 10, '#F2A0AB'); R(0, 77, 21, 1, '#E07A90');
    [[4, 71], [11, 73], [17, 70]].forEach(([a, b]) => { P(a, b, '#FFF7F5'); P(a + 1, b, '#FFF7F5'); });
    E(5, 66, 4, 2, '#FFF7F5'); R(21, 64, 2, 20, '#E9D2C0');
    // Silla
    R(31, 47, 4, 19, '#9C7BC9'); R(32, 48, 2, 17, '#B9A6E3');
    R(31, 67, 13, 2, '#7B6BC9'); R(36, 69, 3, 11, '#5B4A8C'); R(32, 80, 11, 1, '#5B4A8C'); P(32, 81, K); P(42, 81, K);
    // Ella: cuerpo y piernas (debajo del escritorio)
    // Ella: piernas (debajo del escritorio)
    R(41, 66, 12, 3, '#3A3442'); R(50, 68, 3, 13, '#3A3442'); R(49, 81, 5, 2, '#FFFFFF');
    // Su espalda inclinada hacia el escritorio
    EO(41, 61, 4, 4, '#2D2833', '#3B1F2B'); R(38, 58, 3, 1, '#46404F');
    // Escritorio
    R(28, 62, 50, 3, '#F3E6D8'); R(28, 65, 50, 1, '#C9B39A'); R(30, 66, 2, 17, '#C9B39A'); R(74, 66, 2, 17, '#C9B39A');
    // Ella recostada sobre sus brazos, mirando hacia su laptop (se quedó dormidita): pelo rojizo hasta los hombros, ganchito de corazón, lentes redonditos
    sprite([
      '.....kkkkkkk......',
      '...kkHHmmmHHkk....',
      '..kHHmmHHHHRHRHk..',
      '.kHHHHHHHHHRRRHHk.',
      '.kHHHHdHHHdHRHHHk.',
      '.kHHHHHHHdHHHHHk..',
      '.kHHHHSHHSSHHSSo..',
      '.kHHHHSSGGSSGGSo..',
      '.kHHHHSGEEGGEEGo..',
      '.kHHHHSSGGSSGGSo..',
      '.kHHHHHSbSSSbSo...',
      '.kHHHHHHSSMSSo....',
      '.kHHHHHHHoSSo.....',
      '.kHHHHqqqqqqqqqqq.',
      'qWHHWwwwwwwwwwwWSq',
      'qWWHWWWWWWWWWWWWSq',
      '.qqqqqqqqqqqqqqqq.'
    ], 39, 45, { k: '#3E1620', H: '#7E2C36', m: '#A8484A', d: '#5E2029', R: '#D42F45', S: '#F7D3BC', o: '#C08A76', G: '#C2AEC6', E: '#4A2A33', b: '#F6BDBF', M: '#B04A57', q: '#1C1820', W: '#2D2833', w: '#46404F' });
    // Zzz
    const zeta = (a, b, c) => { R(a, b, 5, 1, c); P(a + 3, b + 1, c); P(a + 2, b + 2, c); P(a + 1, b + 3, c); R(a, b + 4, 5, 1, c); };
    zeta(57, 40, '#7B6BC9'); zeta(63, 35, '#B9A6E3');

    /* ---------- Tu cuarto (derecha) ---------- */
    R(81, 0, 79, 84, '#C7CFEE');
    for (let j = 4; j < 80; j += 8) for (let i = 84 + (j % 16 ? 4 : 0); i < 160; i += 8) P(i, j, '#D6DCF4');
    R(81, 82, 79, 2, '#F4F6FF');
    R(81, 84, 79, 16, '#A8744C');
    for (let j = 88; j < 100; j += 4) R(81, j, 79, 1, '#8E603C');
    for (let i = 88; i < 160; i += 14) R(i, 85, 1, 3, '#8E603C');
    // Tira de luces rosada
    R(81, 1, 79, 1, '#DE5B7B'); g.globalAlpha = 0.25; R(81, 2, 79, 3, '#DE5B7B'); g.globalAlpha = 1;
    // Ventana con la misma luna
    R(131, 11, 24, 26, K); R(132, 12, 22, 24, '#FFFFFF'); R(133, 13, 20, 22, '#3B3A73'); R(133, 26, 20, 9, '#4C4887');
    E(139, 18, 3, 3, '#FFF4C2'); E(141, 17, 3, 3, '#3B3A73');
    [[146, 16], [150, 25], [136, 30], [148, 31]].forEach(([a, b]) => P(a, b, '#FFFFFF'));
    R(142, 13, 2, 22, '#FFFFFF'); R(133, 23, 20, 2, '#FFFFFF');
    R(128, 9, 30, 1, '#5B5F7A');
    R(128, 10, 5, 29, '#8E9BD0'); R(130, 10, 1, 29, '#7584BF'); R(153, 10, 5, 29, '#8E9BD0'); R(155, 10, 1, 29, '#7584BF');
    // Póster con corazón y estrellita
    R(111, 12, 14, 18, K); R(112, 13, 12, 16, '#2E3150');
    texto('♥', 115, 17, '#DE5B7B', '#DE5B7B');
    [[113, 15], [122, 26], [121, 15], [114, 26]].forEach(([a, b]) => P(a, b, '#F7D774'));
    // Repisa con Lyn de peluche y trofeo
    R(84, 31, 22, 2, '#6B5A7A');
    E(89, 28, 3, 2, '#F2B27A'); P(87, 25, '#F2B27A'); P(91, 25, '#F2B27A'); P(88, 28, K); P(90, 28, K); E(89, 30, 1, 0, '#FFF1DE');
    R(97, 26, 4, 3, '#F2C94C'); R(98, 29, 2, 1, '#E0A93A'); R(97, 30, 4, 1, '#E0A93A');
    // PC con luces
    R(124, 44, 7, 18, '#2A2233'); R(125, 45, 5, 16, '#34303F');
    E(127, 49, 1, 1, '#DE5B7B'); E(127, 54, 1, 1, '#86C59E'); R(125, 58, 5, 1, '#B9A6E3');
    // Silla gamer
    R(119, 38, 7, 29, K); R(120, 39, 5, 27, '#2A2233'); R(121, 39, 2, 27, '#DE5B7B');
    R(106, 66, 19, 3, '#2A2233'); R(114, 69, 3, 11, '#2A2233'); R(109, 80, 13, 1, '#2A2233'); P(109, 81, K); P(121, 81, K);
    // Él: piernas (debajo del escritorio)
    R(106, 66, 12, 3, '#2E3140'); R(105, 68, 3, 13, '#2E3140'); R(103, 81, 6, 2, '#F4F6FF');
    // Él sentado mirando su laptop y sonriendo: pelo negro con mechones y pelito parado, casaca gris de cuello alto
    sprite([
      '.........kk.......',
      '........kNNk......',
      '....kkk.kNk.......',
      '...kNNNkkNkkkk....',
      '..kNNnnNNNNNNNk...',
      '.kNNnhhnNNNNNNNk..',
      '.kNnhhNNNNNNNNNNk.',
      'kNNNNNNNNNNNNNNNNk',
      'kNNNNNNNNNNNNNNNNk',
      'kNNkNNNNkNNNNNNNNk',
      '.kNSNNkNSSNNNNNNk.',
      '.kSSSNSSSSSSNNNNk.',
      '.oSESSSESSSoSNNNk.',
      '.oSESSSESSsoSNNNk.',
      '.oBSSSSSBSsoNNNk..',
      '..oSSMMSSsoNNNk...',
      '...ooSSSsokkkk....',
      '.....qlllllq......',
      '....qGllzllGq.....',
      '...qGGGGzGGGgq....',
      'qqqqqGGGzGGGGgq...',
      'qSSlllGgzGGGGgq...',
      'qSSgggqqzGGGGgq...',
      '.qqqqq.qzGGGGgq...',
      '.......qzGGGGgq...'
    ], 102, 38, { k: '#1A1626', N: '#2E2A3D', n: '#454060', h: '#6B6590', o: '#7A4A40', S: '#F5CFB5', s: '#E2A98F', E: '#2A2030', B: '#EE9C9C', M: '#B85A5A', q: '#3E3E48', G: '#82828D', g: '#64646E', l: '#A4A4AE', z: '#C8C8D0' });
    // Escritorio gamer con luz rosada
    R(82, 62, 49, 3, '#3A3442'); R(82, 65, 49, 1, '#DE5B7B'); g.globalAlpha = 0.3; R(82, 66, 49, 2, '#DE5B7B'); g.globalAlpha = 1;
    R(84, 66, 2, 17, '#2A2233'); R(127, 66, 2, 17, '#2A2233');
    // Doki dormido en su alfombra
    E(143, 88, 13, 3, '#7F98D6'); E(143, 88, 11, 2, '#AFC2EE');
    EO(146, 85, 7, 3, '#D9A066'); E(147, 84, 4, 1, '#E8BA80');
    P(154, 83, '#D9A066'); P(155, 82, '#D9A066'); P(155, 81, '#D9A066');
    EO(137, 84, 4, 3, '#D9A066');
    E(133, 86, 2, 1, '#EBC9A0'); P(131, 86, K); P(131, 85, K);
    E(139, 84, 1, 3, '#B97A44');
    P(135, 84, K); P(136, 84, K);
    zeta(138, 75, '#7584BF');

    /* ---------- La llamada: las dos laptops ---------- */
    const laptop = (x0, y0, marco, base, mini) => {
      R(x0 - 1, y0 - 1, 19, 14, K); R(x0, y0, 17, 12, marco);
      R(x0 + 1, y0 + 1, 15, 10, '#2B2D31'); R(x0 + 1, y0 + 1, 15, 1, '#1E1F22');
      const cx = x0 + 8, cy = y0 + 6;
      E(cx, cy, 4, 4, '#3BA55D'); E(cx, cy, 3, 3, '#5865F2');
      mini(cx - 2, cy - 2);
      P(x0 + 5, y0 + 10, '#4E5058'); P(x0 + 8, y0 + 10, '#ED4245'); P(x0 + 11, y0 + 10, '#4E5058');
      // Teclado de la laptop visto de frente
      R(x0 - 3, y0 + 13, 23, 2, K); R(x0 - 2, y0 + 13, 21, 1, base); R(cx - 2, y0 + 14, 5, 1, marco);
      luz(cx, cy + 5, 9, 7, '#BFD4FF', 0.12);
    };
    // En la laptop de ella se ve Luk sonriendo; en la de él, Rosa dormida
    laptop(59, 47, '#F3E9F2', '#D9CCF2', (x, y) => sprite([
      'NNNNN',
      'NSSSN',
      'SESES',
      'SSMSS',
      '.GGG.'
    ], x, y, { N: '#25222E', S: '#F7D6C4', E: '#2B2238', M: '#D9707E', G: '#74747D' }));
    laptop(84, 47, '#5A5470', '#8A82A6', (x, y) => sprite([
      'HHHHH',
      'HSSSH',
      'GDGDG',
      'HSMSH',
      '.WWW.'
    ], x, y, { H: '#9E4A4F', S: '#F7D6C4', D: '#4A2A33', G: '#B5A8BC', M: '#C0606A', W: '#4A4253' }));
    P(97, 49, '#FFFFFF'); P(98, 48, '#FFFFFF');

    /* ---------- La línea del medio ---------- */
    R(78, 0, 4, 100, '#FFF7F5'); R(78, 0, 1, 100, K); R(81, 0, 1, 100, K);
    for (let i = 77; i <= 83; i += 2) P(i, 47, '#F08CA0');
    texto('♥', 78, 44, '#DE5B7B', '#DE5B7B');
    // Cartelito de arriba
    R(60, 0, 40, 10, K); R(61, 1, 38, 8, '#FFF7F5');
    const fin = texto('MELI♥LUK', 62, 2, '#4A3A5C', '#DE5B7B');
    void fin;
    return cv;
  }

  // Sonidos sin archivos
  function crearAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      return AC ? new AC() : null;
    } catch (e) { return null; }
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
  const clic = (ac) => { tono(ac, 180, 0.06, 0.12, 'square'); tono(ac, 120, 0.08, 0.08, 'square', 0.05); };
  const fwoosh = (ac) => [600, 480, 360, 260].forEach((f, i) => tono(ac, f, 0.18, 0.04, 'triangle', i * 0.06));
  const tada = (ac) => [523, 659, 784, 1047].forEach((f, i) => tono(ac, f, 0.4, 0.06, 'triangle', 0.25 + i * 0.1));

  window.EXPERIENCIAS.dibujo = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-dibujo`;

    // Antes se guardaba solo "true" (destapado); ahora es un objeto
    let estado = api.leer(CLAVE, null);
    if (estado === true) estado = { luces: true, destapado: true };
    if (!estado || typeof estado !== 'object') estado = {};
    estado.luces = !!estado.luces || !!estado.destapado;
    estado.destapado = !!estado.destapado;
    const guardar = () => api.guardar(CLAVE, estado);


    // Pixel art hecho en el código (sin archivo) y rompecabezas
    const conPixel = !!r.pixelart;
    let fuente = r.imagen || '';
    if (conPixel) {
      const chico = crearPixelArt();
      const grande = document.createElement('canvas');
      grande.width = chico.width * 8;
      grande.height = chico.height * 8;
      const gg = grande.getContext('2d');
      gg.imageSmoothingEnabled = false;
      gg.drawImage(chico, 0, 0, grande.width, grande.height);
      fuente = grande.toDataURL('image/png');
    }
    const rc = r.rompecabezas || null;
    const conRompe = !!rc;
    const COLS = conRompe ? Math.max(2, rc.columnas || 5) : 1;
    const FILAS = conRompe ? Math.max(2, rc.filas || 4) : 1;
    const PIEZAS = COLS * FILAS;
    if (conRompe && !estado.armado) {
      const ok = Array.isArray(estado.orden) && estado.orden.length === PIEZAS && estado.orden.slice().sort((x, y) => x - y).every((v, i) => v === i);
      if (!ok) estado.orden = null;
    }
    estado.movs = Number(estado.movs) || 0;
    function mezclar() {
      // Mezcla bien mezclada: casi ninguna pieza en su lugar
      let o;
      do {
        o = Array.from({ length: PIEZAS }, (_, i) => i);
        for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
      } while (o.filter((v, i) => v === i).length > 1);
      return o;
    }
    const falta = () => conRompe && estado.destapado && !estado.armado;
    const c = r.cartela || {};
    const reacciones = (r.reacciones || []).filter(Boolean);

    let ac = null;
    const sonido = () => { if (!ac) ac = crearAudio(); return ac; };
    const timers = new Set();
    const luego = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };

    api.abrirModal({
      icono: '🎨',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Un dibujo para ti',
      variante: 'reward',
      ancho: 'wide',
      html: `
        <div class="atelier" data-atelier>
          ${r.intro ? `<div class="atelier__intro">${api.formatearMensaje(r.intro)}</div>` : ''}
          <div class="galeria">
            <span class="galeria__reflector galeria__reflector--i" aria-hidden="true"><i class="galeria__haz"></i>${REFLECTOR}</span>
            <span class="galeria__reflector galeria__reflector--d" aria-hidden="true"><i class="galeria__haz"></i>${REFLECTOR}</span>
            <p class="galeria__letrero">${esc(r.galeria || 'Galería Luk · sala única')}</p>
            <div class="caballete">
              <span class="caballete__pata caballete__pata--i" aria-hidden="true"></span>
              <span class="caballete__pata caballete__pata--d" aria-hidden="true"></span>
              <span class="caballete__pata caballete__pata--t" aria-hidden="true"></span>
              <div class="cuadro${conPixel ? ' is-pixel' : ''}" data-ver>
                <img src="${esc(fuente)}" alt="${esc(r.altImagen || 'Dibujo hecho por Luk')}" data-img>
                <span class="cuadro__falta" data-falta hidden>${esc(r.sinImagen || 'el dibujo todavía se está secando… vuelve en un ratito')}</span>
                ${conRompe ? `<div class="rompe" data-rompe style="--cols:${COLS};--filas:${FILAS}" hidden></div><img class="rompe__vistazo" src="${esc(fuente)}" alt="" data-vistazo hidden>
                <button type="button" class="rompe__ampliar" data-ampliar aria-label="${esc(r.botonAmpliar || 'Ampliar el rompecabezas')}" title="${esc(r.botonAmpliar || 'Ampliar el rompecabezas')}">${ICONO_AMPLIAR}</button>` : ''}
              </div>
              <span class="caballete__repisa" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="tela" aria-hidden="true"></span>
              <span class="atelier__brillos" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
            </div>
            <span class="galeria__cuerda" aria-hidden="true"></span>
            <button type="button" class="galeria__cordon" data-cordon aria-label="${esc(r.boton || 'Jalar el cordón')}" disabled></button>
            <span class="galeria__piso" aria-hidden="true"></span>
            <span class="galeria__oscuro" aria-hidden="true"></span>
          </div>
          <div class="cartela">
            <p class="cartela__titulo">${esc(c.titulo || 'Sin título')}</p>
            <p class="cartela__autor">${esc(c.autor || 'Luk')}${c.anio ? `, ${esc(c.anio)}` : ''}</p>
            ${c.tecnica ? `<p class="cartela__dato">${esc(c.tecnica)}</p>` : ''}
            ${c.valor ? `<p class="cartela__dato"><b>Valor:</b> ${esc(c.valor)}</p>` : ''}
            ${c.nota ? `<p class="cartela__nota">${esc(c.nota)}</p>` : ''}
          </div>
          <p class="atelier__pista" data-pista aria-live="polite"></p>
          <div class="atelier__abajo" data-abajo></div>
        </div>`,
      alCerrar: () => {
        cerrarAmplio();
        timers.forEach(clearTimeout);
        timers.clear();
        if (ac) { try { ac.close(); } catch (e) { /* nada */ } }
      }
    });

    const cuerpo = api.cuerpo();
    const atelier = cuerpo.querySelector('[data-atelier]');
    const abajo = cuerpo.querySelector('[data-abajo]');
    const pista = cuerpo.querySelector('[data-pista]');
    const cuadro = cuerpo.querySelector('[data-ver]');
    const cordon = cuerpo.querySelector('[data-cordon]');
    const img = cuerpo.querySelector('[data-img]');
    const tablero = cuerpo.querySelector('[data-rompe]');
    const vistazo = cuerpo.querySelector('[data-vistazo]');

    img.addEventListener('error', () => {
      img.hidden = true;
      cuerpo.querySelector('[data-falta]').hidden = false;
      const d = abajo.querySelector('a[download]');
      if (d) d.remove();
    });
    if (!fuente) img.dispatchEvent(new Event('error'));

    function pintar() {
      atelier.classList.toggle('is-luces', estado.luces);
      atelier.classList.toggle('is-destapado', estado.destapado);
      cordon.disabled = !estado.luces || estado.destapado;
      atelier.classList.toggle('is-rompe', falta());
      cuadro.classList.toggle('is-zoom', estado.destapado && !falta() && !img.hidden);
      if (tablero) tablero.hidden = !falta();

      if (!estado.luces) {
        pista.textContent = r.pistaLuces || 'la galería está a oscuras…';
        abajo.innerHTML = `
          <div class="modal__actions">
            <button type="button" class="btn btn--primary" data-luces>${esc(r.botonLuces || 'Prender las luces 💡')}</button>
          </div>`;
        abajo.querySelector('[data-luces]').addEventListener('click', prender);
        return;
      }
      if (!estado.destapado) {
        pista.textContent = r.pistaCordon || 'jala el cordón dorado para quitar la tela';
        abajo.innerHTML = `
          <div class="modal__actions">
            <button type="button" class="btn btn--primary" data-destapar>${esc(r.boton || 'Jalar el cordón')}</button>
          </div>`;
        abajo.querySelector('[data-destapar]').addEventListener('click', destapar);
        return;
      }
      if (falta()) {
        if (!estado.orden) { estado.orden = mezclar(); guardar(); }
        pintarTablero();
        pista.textContent = r.pistaRompe || 'al caer la tela la obra se desarmó… toca dos piezas para cambiarlas de lugar';
        abajo.innerHTML = `
          <p class="rompe__cuenta" data-cuenta></p>
          <div class="modal__actions">
            <button type="button" class="btn btn--ghost" data-mirar>${esc(r.botonVistazo || 'Ver la obra un ratito 🖼️')}</button>
          </div>`;
        pintarCuenta();
        abajo.querySelector('[data-mirar]').addEventListener('click', mirar);
        return;
      }
      pista.textContent = img.hidden ? '' : (r.pistaZoom || 'toca el cuadro para verlo en grande');
      abajo.innerHTML = `
        ${r.pie ? `<p class="atelier__pie">${esc(r.pie)}</p>` : ''}
        ${r.mensaje ? `<div class="reward__text atelier__msg">${api.formatearMensaje(r.mensaje)}</div>` : ''}
        <div class="critica" data-critica></div>
        <div class="modal__actions">
          ${fuente && !img.hidden ? `<a class="btn btn--ghost" href="${esc(fuente)}" download="${esc(r.archivo || 'dibujo.jpg')}" target="_blank" rel="noopener">Descargar ⬇️</a>` : ''}
          <button type="button" class="btn btn--primary" data-close>Cerrar 💗</button>
        </div>`;
      pintarCritica();
    }

    // Crítica de arte: gotitas de pintura (1 a 5) + una reacción
    const borrador = { estrellas: 0, reaccion: '' };
    function pintarCritica(recien) {
      const zona = abajo.querySelector('[data-critica]');
      if (!zona) return;
      const cr = estado.critica;
      if (cr && cr.estrellas) {
        zona.innerHTML = `
          <div class="critica__resena${recien ? ' is-recien' : ''}">
            <p class="critica__tit">${esc(r.criticaHecha || 'Reseña de la crítica')}</p>
            <p class="critica__gotas" aria-label="${cr.estrellas} de 5">${Array.from({ length: 5 }, (_, k) => `<span class="critica__gota${k < cr.estrellas ? ' is-llena' : ''}">${GOTA}</span>`).join('')}</p>
            ${cr.reaccion ? `<p class="critica__frase">“${esc(cr.reaccion)}”</p>` : ''}
            <p class="critica__firma">— ${esc(r.criticaFirma || 'Rosa, crítica de arte')}</p>
          </div>`;
        return;
      }
      zona.innerHTML = `
        <div class="critica__caja">
          <p class="critica__tit">${esc(r.criticaTitulo || '¿Qué opina la crítica?')}</p>
          <div class="critica__gotas" role="radiogroup" aria-label="Calificación">
            ${Array.from({ length: 5 }, (_, k) => `<button type="button" class="critica__gota${k < borrador.estrellas ? ' is-llena' : ''}" data-gota="${k + 1}" role="radio" aria-checked="${k + 1 === borrador.estrellas}" aria-label="${k + 1} de 5">${GOTA}</button>`).join('')}
          </div>
          ${reacciones.length ? `<div class="critica__chips">${reacciones.map((t) => `<button type="button" class="critica__chip${t === borrador.reaccion ? ' is-on' : ''}" data-reaccion="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''}
          <button type="button" class="btn btn--primary critica__publicar" data-publicar ${borrador.estrellas ? '' : 'disabled'}>${esc(r.criticaBoton || 'Publicar mi crítica')}</button>
          <p class="critica__aviso">${esc(r.criticaAviso || 'ojo: una vez publicada, queda para siempre en la galería')}</p>
        </div>`;
      zona.querySelectorAll('[data-gota]').forEach((b) => b.addEventListener('click', () => {
        borrador.estrellas = Number(b.dataset.gota);
        tono(sonido(), 400 + borrador.estrellas * 90, 0.15, 0.06, 'triangle');
        pintarCritica();
      }));
      zona.querySelectorAll('[data-reaccion]').forEach((b) => b.addEventListener('click', () => {
        borrador.reaccion = borrador.reaccion === b.dataset.reaccion ? '' : b.dataset.reaccion;
        pintarCritica();
      }));
      zona.querySelector('[data-publicar]').addEventListener('click', () => {
        if (!borrador.estrellas) return;
        estado.critica = { estrellas: borrador.estrellas, reaccion: borrador.reaccion, cuando: api.ahora() };
        guardar();
        tada(sonido());
        api.lanzarConfeti(50);
        pintarCritica(true);
      });
    }

    function prender() {
      estado.luces = true;
      guardar();
      clic(sonido());
      abajo.innerHTML = '';
      atelier.classList.add('is-luces');
      luego(pintar, 700);
    }

    let destapando = false;
    function destapar() {
      if (destapando || estado.destapado) return;
      destapando = true;
      estado.destapado = true;
      guardar();
      fwoosh(sonido());
      atelier.classList.add('is-jalando');
      abajo.innerHTML = '';
      pista.textContent = '';
      luego(() => atelier.classList.add('is-destapando'), 350);
      luego(() => {
        atelier.classList.remove('is-jalando', 'is-destapando');
        pintar();
        if (falta()) { [392, 330, 262].forEach((fr, i) => tono(sonido(), fr, 0.18, 0.06, 'triangle', i * 0.12)); return; }
        tada(sonido());
        api.lanzarConfeti(70);
      }, 1300);
    }
    cordon.addEventListener('click', destapar);

    /* ---------- Rompecabezas: toca dos piezas para cambiarlas ---------- */
    let elegida = -1;
    const enSuLugar = (pos) => estado.orden[pos] === pos;
    function pintarCuenta() {
      if (!estado.orden) return;
      const bien = estado.orden.filter((v, i) => v === i).length;
      const texto = `${bien}/${PIEZAS} piezas en su lugar · ${estado.movs} movimientos`;
      const n = abajo.querySelector('[data-cuenta]');
      if (n) n.textContent = texto;
      if (amplio) amplio.querySelector('[data-cuenta-amplio]').textContent = texto;
    }
    function pintarTablero() {
      if (!tablero || !estado.orden) return;
      tablero.innerHTML = estado.orden.map((pieza, pos) => {
        const x = (pieza % COLS) * (100 / (COLS - 1));
        const y = Math.floor(pieza / COLS) * (100 / (FILAS - 1));
        return `<button type="button" class="rompe__pieza${enSuLugar(pos) ? ' is-bien' : ''}${pos === elegida ? ' is-elegida' : ''}" data-pos="${pos}"
          style="background-position:${x}% ${y}%" aria-label="Pieza ${pos + 1}${enSuLugar(pos) ? ' (en su lugar)' : ''}"></button>`;
      }).join('');
    }
    function tocarPieza(pos) {
      if (!falta() || enSuLugar(pos)) return;
      if (elegida === -1) { elegida = pos; tono(sonido(), 520, 0.08, 0.05, 'triangle'); pintarTablero(); return; }
      if (elegida === pos) { elegida = -1; pintarTablero(); return; }
      const a = elegida;
      elegida = -1;
      [estado.orden[a], estado.orden[pos]] = [estado.orden[pos], estado.orden[a]];
      estado.movs++;
      const acerto = enSuLugar(a) || enSuLugar(pos);
      tono(sonido(), acerto ? 880 : 400, 0.12, 0.06, 'triangle');
      if (acerto) tono(sonido(), 1175, 0.15, 0.05, 'triangle', 0.08);
      if (estado.orden.every((v, i) => v === i)) {
        estado.armado = true;
        guardar();
        pintarTablero();
        tablero.classList.add('is-completo');
        luego(() => {
          tablero.classList.remove('is-completo');
          cerrarAmplio();
          pintar();
          tada(sonido());
          api.lanzarConfeti(90);
          pista.textContent = (r.pistaArmado || '¡la armaste en {movs} movimientos!').replace('{movs}', String(estado.movs));
        }, 900);
        return;
      }
      guardar();
      pintarTablero();
      [a, pos].forEach((p) => { const b = tablero.querySelector(`[data-pos="${p}"]`); if (b) b.classList.add('is-cambia'); });
      pintarCuenta();
    }
    if (tablero) tablero.style.setProperty('--img', `url("${fuente}")`);
    if (tablero) tablero.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pos]');
      if (b) { e.stopPropagation(); tocarPieza(Number(b.dataset.pos)); }
    });
    // Mirar la obra completa un ratito (como pista)
    function mirar() {
      const v = amplio ? amplio.querySelector('[data-vistazo-amplio]') : vistazo;
      if (!v) return;
      v.hidden = false;
      luego(() => { v.hidden = true; }, 1500);
    }

    // Rompecabezas en grande: el mismo tablero se pasa a una vista a pantalla completa
    let amplio = null;
    const alTeclado = (e) => { if (e.key === 'Escape' && amplio) { e.stopPropagation(); cerrarAmplio(); } };
    function abrirAmplio() {
      if (amplio || !tablero || !falta()) return;
      amplio = document.createElement('div');
      amplio.className = 'rompe-amplio';
      amplio.setAttribute('role', 'dialog');
      amplio.setAttribute('aria-modal', 'true');
      amplio.setAttribute('aria-label', r.botonAmpliar || 'Rompecabezas en grande');
      amplio.innerHTML = `
        <div class="rompe-amplio__caja">
          <div class="rompe-amplio__marco${conPixel ? ' is-pixel' : ''}" data-marco>
            <img class="rompe__vistazo" src="${esc(fuente)}" alt="" data-vistazo-amplio hidden>
          </div>
          <p class="rompe__cuenta rompe-amplio__cuenta" data-cuenta-amplio></p>
          <p class="rompe-amplio__giro">${esc(r.pistaGirar || 'gira el celular para verlo más grande')}</p>
          <div class="rompe-amplio__botones">
            <button type="button" class="btn btn--ghost" data-mirar-amplio>${esc(r.botonVistazo || 'Ver la obra un ratito 🖼️')}</button>
            <button type="button" class="btn btn--primary" data-cerrar-amplio>${esc(r.botonCerrarAmplio || 'Listo')}</button>
          </div>
        </div>`;
      amplio.querySelector('[data-marco]').prepend(tablero);
      amplio.querySelector('[data-cerrar-amplio]').addEventListener('click', cerrarAmplio);
      amplio.querySelector('[data-mirar-amplio]').addEventListener('click', mirar);
      document.body.appendChild(amplio);
      document.addEventListener('keydown', alTeclado, true);
      pintarCuenta();
      amplio.querySelector('[data-cerrar-amplio]').focus({ preventScroll: true });
    }
    function cerrarAmplio() {
      if (!amplio) return;
      if (tablero) cuadro.insertBefore(tablero, vistazo);
      amplio.remove();
      amplio = null;
      document.removeEventListener('keydown', alTeclado, true);
      const b = cuerpo.querySelector('[data-ampliar]');
      if (b) b.focus({ preventScroll: true });
    }
    const botonAmpliar = cuerpo.querySelector('[data-ampliar]');
    if (botonAmpliar) botonAmpliar.addEventListener('click', (e) => { e.stopPropagation(); abrirAmplio(); });

    cuadro.addEventListener('click', () => {
      if (!estado.destapado || falta() || img.hidden) return;
      api.abrirSubmodal({
        titulo: c.titulo || r.pie || 'Tu dibujo',
        variante: 'reward',
        ancho: 'wide',
        html: `
          <img class="reward__img atelier__grande${conPixel ? ' is-pixel' : ''}" src="${esc(fuente)}" alt="${esc(r.altImagen || 'Dibujo hecho por Luk')}">
          <div class="modal__actions"><button type="button" class="btn btn--primary" data-close-sub>Listo</button></div>`
      });
    });

    pintar();
  };
})();
