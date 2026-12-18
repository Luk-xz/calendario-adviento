/* =====================================================================
   DÍA 18 · Máquina expendedora (Pastrula-Matic)
   - Saldo = los lynpesos que le sobraron en el restaurante del día 5
     (se calcula con su pedido guardado) + un bono de regalo, o un saldo
     fijo si el día tiene  saldoFijo  (así solo alcanza para algunas cosas).
   - Marca el código en el teclado (A1, B2…) o toca el producto, y OK.
     La espiral gira, el producto cae a la bandeja y se toca para sacarlo:
     ahí sale lo que trae. Cada producto se compra una sola vez.
   - Lo que puede traer un producto (contenido.tipo):
       texto     → un mensaje
       vale      → un vale canjeable (ticket con número de serie)
       figurita  → una figurita de álbum con sus estadísticas
       gashapon  → una cápsula sorpresa: sale un premio al azar de la
                   lista (se sortea una sola vez y queda guardado)
       bateria   → una batería que se carga al 100% + un mensaje
       audio     → un audio opcional + una lista de razones (si el archivo
                   no existe, el reproductor se esconde)
       mente     → un escáner: barra que carga y pensamientos con su %
       etiqueta  → octógonos "ALTO EN…" + tabla de información nutricional
   - La PRIMERA compra se atasca (si  atasco: true ): hay que sacudir la
     máquina 3 veces para que caiga. Clásico.
   - Dibujos chibi propios (no reutiliza los del menú del día 5).
   Todo se guarda: cerrar y volver a abrir no cambia nada.
   Productos, precios y textos en js/regalos.js (día 18).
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
   · Lo privado del día 5 (secreto y anécdota) NO va aquí.
   ===================================================================== */
(function () {
  'use strict';

  window.EXPERIENCIAS = window.EXPERIENCIAS || {};

  const LETRAS = ['A', 'B', 'C', 'D'];
  const NUMEROS = ['1', '2', '3'];

  /* ---------- Sonidos (sin archivos) ---------- */
  function crearAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      return AC ? new AC() : null;
    } catch (e) {
      return null;
    }
  }
  function tono(ac, frec, dur, vol, tipo) {
    if (!ac) return;
    try {
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + 0.01;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = tipo || 'square';
      o.frequency.setValueAtTime(frec, t);
      if (tipo === 'sine') o.frequency.exponentialRampToValueAtTime(frec * 0.4, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    } catch (e) { /* sin sonido */ }
  }
  const bip = (ac) => tono(ac, 1320, 0.07, 0.05);
  const error = (ac) => { tono(ac, 220, 0.18, 0.06); setTimeout(() => tono(ac, 180, 0.22, 0.06), 160); };
  const clunk = (ac) => tono(ac, 150, 0.28, 0.35, 'sine');
  const zumbido = (ac) => tono(ac, 90, 0.9, 0.04, 'sawtooth');

  /* ---------- Dibujos de los productos (SVG, estilo chibi) ---------- */
  const INK = '#4A3A5C';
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
  const corazon = (x, y, s, color) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 4 c-3 -5 -10 -2 -7 3 l7 7 l7 -7 c3 -5 -4 -8 -7 -3z" fill="${color}" stroke-width="${2 / s}"/>`;

  const PRODUCTOS = {
    lata: `
      <ellipse cx="50" cy="90" rx="26" ry="5" fill="#EEE7FA"/>
      <path d="M28 20 h44 v62 a6 5 0 0 1 -6 5 h-32 a6 5 0 0 1 -6 -5 z" fill="#F2A0AB"/>
      <rect x="28" y="32" width="44" height="26" fill="#FFF7F5"/>
      ${corazon(50, 38, 1.1, '#DE5B7B')}
      <ellipse cx="50" cy="20" rx="22" ry="5" fill="#E4E0EC"/>
      <path d="M48 19 h10" fill="none" stroke-width="3.5"/>
      ${cara(50, 70, .8)}`,
    vale: `
      <path d="M10 30 h80 v12 a8 8 0 0 0 0 16 v12 h-80 v-12 a8 8 0 0 0 0 -16 z" fill="#F9D3DC"/>
      <path d="M68 32 v36" fill="none" stroke-dasharray="3 4" stroke-width="2"/>
      ${corazon(79, 44, .8, '#DE5B7B')}
      <text x="39" y="44" text-anchor="middle" font-size="11" font-weight="700" font-family="Quicksand, sans-serif" fill="${INK}" stroke="none">VALE</text>
      ${cara(39, 57, .75)}`,
    sobre: `
      <path d="M26 12 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 v66 l-4 5 l-4 -5 l-4 5 l-4 -5 l-4 5 l-4 -5 l-4 5 l-4 -5 l-4 5 l-4 -5 l-4 5 l-4 -5 z" fill="#D9CCF2"/>
      <path d="M30 22 l14 56" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>
      <path d="M58 24 l3 8 l8 1 l-6 5 l2 8 l-7 -4 l-7 4 l2 -8 l-6 -5 l8 -1 z" fill="#F2C94C" stroke-width="2.2"/>
      <text x="50" y="58" text-anchor="middle" font-size="8" font-weight="700" font-family="Quicksand, sans-serif" fill="${INK}" stroke="none">FIGURITAS</text>
      ${cara(50, 70, .75)}`,
    bateria: `
      <ellipse cx="50" cy="90" rx="24" ry="5" fill="#EEE7FA"/>
      <rect x="42" y="10" width="16" height="8" rx="2" fill="#E4E0EC"/>
      <rect x="30" y="17" width="40" height="68" rx="7" fill="#fff"/>
      <rect x="35" y="22" width="30" height="58" rx="4" fill="#A6D8B9" stroke="none"/>
      <path d="M53 28 l-12 20 h9 l-4 16 l13 -21 h-9 z" fill="#F7D774" stroke-width="2.4"/>
      ${cara(50, 70, .7)}`,
    gashapon: `
      <ellipse cx="50" cy="90" rx="28" ry="5" fill="#EEE7FA"/>
      <path d="M18 52 a32 32 0 0 1 64 0 z" fill="#D9CCF2"/>
      <path d="M30 34 c4 -8 12 -12 20 -12" fill="none" stroke="#fff" stroke-width="4"/>
      <path d="M44 36 h12 v12 h-12 z" fill="#F7D774" stroke-width="2.2"/>
      <path d="M50 36 v12" fill="none" stroke="#DE5B7B" stroke-width="2.4"/>
      <path d="M18 52 h64 a32 32 0 0 1 -64 0 z" fill="#F2A0AB"/>
      <rect x="16" y="49" width="68" height="7" rx="3.5" fill="#fff"/>
      ${cara(50, 68, .85)}`,
    spray: `
      <ellipse cx="46" cy="90" rx="24" ry="5" fill="#EEE7FA"/>
      <path d="M30 36 h32 v48 a4 4 0 0 1 -4 4 h-24 a4 4 0 0 1 -4 -4 z" fill="#F7D774"/>
      <path d="M34 36 c0 -8 4 -12 12 -12 c8 0 12 4 12 12 z" fill="#E4E0EC"/>
      <rect x="40" y="14" width="12" height="10" rx="2" fill="#DE5B7B"/>
      <path d="M52 18 h6" fill="none"/>
      <g fill="#B9A6E3" stroke="none"><circle cx="66" cy="14" r="2.6"/><circle cx="74" cy="20" r="2"/><circle cx="72" cy="10" r="2"/><circle cx="82" cy="14" r="2.4"/><circle cx="80" cy="24" r="1.8"/></g>
      <rect x="30" y="48" width="32" height="12" fill="#fff" stroke-width="2.4"/>
      <path d="M36 54 h20" fill="none" stroke="#86C59E" stroke-width="3"/>
      ${cara(46, 72, .75)}`,
    nube: `
      <circle cx="22" cy="86" r="4" fill="#fff"/>
      <circle cx="32" cy="76" r="6" fill="#fff"/>
      <path d="M24 60 c-12 0 -14 -18 -2 -20 c-2 -14 16 -20 24 -10 c6 -12 26 -10 26 4 c14 -2 18 16 6 20 c2 10 -10 14 -16 8 c-6 8 -22 8 -26 0 c-4 2 -10 2 -12 -2 z" fill="#FFF7F5"/>
      ${corazon(40, 34, .9, '#DE5B7B')}
      ${corazon(60, 30, .7, '#F2A0AB')}
      ${corazon(72, 42, .55, '#DE5B7B')}
      ${cara(50, 52, .8)}`,
    caja: `
      <ellipse cx="50" cy="90" rx="34" ry="6" fill="#EEE7FA"/>
      <path d="M18 36 l32 -14 l32 14 l-32 14 z" fill="#C9B7EE"/>
      <path d="M18 36 v40 l32 12 v-38 z" fill="#B9A6E3"/>
      <path d="M82 36 v40 l-32 12 v-38 z" fill="#D9CCF2"/>
      <path d="M34 29 l32 14 v12" fill="none" stroke="#F7D774" stroke-width="6"/>
      <path d="M34 29 l32 14 v12" fill="none" stroke-width="1.5"/>
      <text x="66" y="76" text-anchor="middle" font-size="18" font-weight="700" font-family="Quicksand, sans-serif" fill="#fff" stroke="${INK}" stroke-width="1.2">?</text>
      ${cara(33, 62, .65)}`,
    cuento: `
      <ellipse cx="50" cy="90" rx="36" ry="5" fill="#EEE7FA"/>
      <path d="M50 30 c-10 -6 -26 -6 -36 -2 v50 c10 -4 26 -4 36 2 z" fill="#FFF7F5"/>
      <path d="M50 30 c10 -6 26 -6 36 -2 v50 c-10 -4 -26 -4 -36 2 z" fill="#D9CCF2"/>
      <path d="M50 30 v50" fill="none"/>
      <path d="M72 36 a10 10 0 1 0 8 15 a7 7 0 1 1 -8 -15 z" fill="#F7D774" stroke-width="2.2"/>
      <g fill="#fff" stroke="none"><circle cx="62" cy="40" r="1.8"/><circle cx="66" cy="62" r="1.6"/><circle cx="78" cy="66" r="1.8"/></g>
      ${cara(32, 56, .7)}`,
    musica: `
      <ellipse cx="50" cy="90" rx="30" ry="5" fill="#EEE7FA"/>
      <path d="M40 72 V24 M74 62 V16" fill="none" stroke-width="4"/>
      <path d="M40 24 l34 -8 v10 l-34 8 z" fill="#DE5B7B"/>
      <ellipse cx="30" cy="72" rx="12" ry="9" fill="#F2A0AB"/>
      <ellipse cx="64" cy="62" rx="12" ry="9" fill="#F2A0AB"/>
      ${cara(30, 73, .55)}
      ${cara(64, 63, .55)}`,
    foto: `
      <ellipse cx="50" cy="90" rx="30" ry="5" fill="#EEE7FA"/>
      <g transform="rotate(-6 50 49)">
        <rect x="20" y="12" width="60" height="72" rx="4" fill="#fff"/>
        <rect x="27" y="19" width="46" height="44" fill="#D9CCF2"/>
      </g>
      ${corazon(41, 33, 1.1, '#DE5B7B')}
      ${corazon(59, 31, 1.1, '#F2A0AB')}
      ${cara(51, 74, .6)}`,
    pc: `
      <ellipse cx="50" cy="90" rx="28" ry="5" fill="#EEE7FA"/>
      <path d="M44 72 l-4 12 h20 l-4 -12" fill="#E4E0EC"/>
      <rect x="12" y="16" width="76" height="56" rx="6" fill="#B9A6E3"/>
      <rect x="18" y="22" width="64" height="42" rx="3" fill="#FFF7F5"/>
      <path d="M62 32 v17 l4 -4 l3.5 7 l3.5 -1.6 l-3.5 -7 h5.5 z" fill="#fff" stroke-width="2"/>
      ${cara(38, 46, .75)}`,
    playlist: `
      <ellipse cx="50" cy="90" rx="24" ry="5" fill="#EEE7FA"/>
      <rect x="28" y="8" width="44" height="78" rx="8" fill="#B9A6E3"/>
      <rect x="32" y="16" width="36" height="60" rx="3" fill="#FFF7F5"/>
      <g stroke-width="2"><rect x="36" y="21" width="8" height="8" rx="2" fill="#F2A0AB"/><rect x="36" y="33" width="8" height="8" rx="2" fill="#A6D8B9"/><rect x="36" y="45" width="8" height="8" rx="2" fill="#F7D774"/></g>
      <path d="M48 25 h15 M48 37 h11 M48 49 h14" fill="none" stroke-width="2.4"/>
      ${cara(50, 66, .6)}`,
    audio: `
      <ellipse cx="44" cy="90" rx="28" ry="5" fill="#EEE7FA"/>
      <rect x="22" y="20" width="42" height="64" rx="8" fill="#A6D8B9"/>
      <circle cx="43" cy="39" r="10" fill="#FFF7F5"/>
      <circle cx="43" cy="39" r="3.5" fill="${INK}" stroke="none"/>
      <path d="M72 32 q7 9 0 18 M80 25 q12 16 0 32" fill="none"/>
      ${cara(43, 66, .7)}`
  };
  const svgProducto = (k) =>
    `<svg class="comida" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${PRODUCTOS[k] || PRODUCTOS.caja}</g></svg>`;

  window.EXPERIENCIAS.maquina = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-maquina`;
    const productos = (r.productos || []).filter((p) => p && p.codigo);
    const porCod = (c) => productos.find((p) => p.codigo === c);
    const moneda = r.moneda || 'lynpesos';
    const dibujo = (p) => (p.dibujo
      ? svgProducto(p.dibujo)
      : `<span class="vm__emoji" aria-hidden="true">${esc(p.emoji || '📦')}</span>`);

    /* ---------- Lo que le sobró en el restaurante del día 5 ---------- */
    const dia5 = (window.REGALOS || {})[5] || {};
    const menu5 = api.leer('dia-5-menu', null);
    const precio5 = (id) => ((dia5.platos || []).find((p) => p.id === id) || {}).precio || 0;
    const sobro5 = menu5 && Array.isArray(menu5.pedido)
      ? Math.max(0, (Number(dia5.saldo) || 0) - menu5.pedido.reduce((s, id) => s + precio5(id), 0))
      : 0;

    /* ---------- Estado guardado ---------- */
    let estado = api.leer(CLAVE, null);
    if (!estado || !Array.isArray(estado.compras)) {
      // saldoFijo: la máquina da siempre ese saldo (sin contar lo del día 5)
      const fijo = Number(r.saldoFijo) > 0;
      estado = {
        base: fijo ? Number(r.saldoFijo) : sobro5 + (Number(r.bonus) || 0),
        sobro5: fijo ? 0 : sobro5,
        compras: [], extras: {}, vistos: {}, atascado: null, atascoHecho: false, bandeja: null
      };
    }
    estado.extras = estado.extras || {};
    estado.vistos = estado.vistos || {};
    const guardar = () => api.guardar(CLAVE, estado);
    const gastado = () => estado.compras.reduce((s, c) => s + ((porCod(c) || {}).precio || 0), 0);
    const saldo = () => estado.base - gastado();

    /* ---------- Limpieza ---------- */
    let ac = null;
    const timers = new Set();
    const luego = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };
    const sonido = () => { if (!ac) ac = crearAudio(); return ac; };

    const filas = [];
    for (let i = 0; i < productos.length; i += 3) filas.push(productos.slice(i, i + 3));

    api.abrirModal({
      icono: '🥤',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Máquina expendedora',
      variante: 'reward',
      ancho: 'wide',
      html: `
        <div class="vm" data-escena>
          ${r.intro ? `<div class="vm__intro">${api.formatearMensaje(String((!estado.sobro5 && r.introSinSobra) || r.intro)
            .replace(/\{bonus\}/g, String(Number(r.bonus) || 0))
            .replace(/\{sobro\}/g, String(estado.sobro5 || 0)))}</div>` : ''}
          <div class="vm__maquina" data-maquina>
            <div class="vm__letrero"><span>${esc(r.maquina || 'Pastrula-Matic')}</span></div>
            <div class="vm__cuerpo">
              <div class="vm__vidrio">
                ${filas.map((fila) => `
                  <div class="vm__fila">
                    ${fila.map((p) => `
                      <button type="button" class="vm__slot" data-cod="${esc(p.codigo)}" aria-label="${esc(p.codigo)}: ${esc(p.nombre)}${p.agotado ? ' (agotado)' : `, ${p.precio} ${esc(moneda)}`}">
                        <span class="vm__prod">${dibujo(p)}</span>
                        ${p.agotado ? '<span class="vm__agotado">AGOTADO</span>' : ''}
                        <span class="vm__espiral" aria-hidden="true"></span>
                        <span class="vm__etq"><b>${esc(p.codigo)}</b>${p.agotado ? '' : ` <span class="moneda" aria-hidden="true"></span>${p.precio}`}</span>
                      </button>`).join('')}
                  </div>`).join('')}
                <span class="vm__reflejo" aria-hidden="true"></span>
              </div>
              <div class="vm__panel">
                <div class="vm__lcd" aria-live="polite">
                  <span class="vm__lcd1" data-lcd1></span>
                  <span class="vm__lcd2" data-lcd2></span>
                </div>
                <div class="vm__teclado">
                  ${LETRAS.concat(NUMEROS).map((k) => `<button type="button" class="vm__tecla" data-k="${k}">${k}</button>`).join('')}
                  <button type="button" class="vm__tecla vm__tecla--borrar" data-k="BORRAR" aria-label="Borrar">⌫</button>
                  <button type="button" class="vm__tecla vm__tecla--ok" data-k="OK">OK</button>
                </div>
                <div class="vm__ranura" aria-hidden="true"><span></span></div>
              </div>
            </div>
            <div class="vm__bandeja" data-bandeja>
              <span class="vm__bandeja-txt" aria-hidden="true">EMPUJE</span>
            </div>
          </div>
          <div class="vm__acciones">
            <button type="button" class="btn btn--primary vm__sacudir" data-sacudir hidden>¡Sacudir la máquina!</button>
          </div>
          <p class="vm__hint" data-hint></p>
          <div class="vm__compras" data-compras></div>
          <div data-final></div>
        </div>`,
      alCerrar: () => {
        timers.forEach(clearTimeout);
        timers.clear();
        if (ac) { try { ac.close(); } catch (e) { /* nada */ } }
      }
    });

    const raiz = api.cuerpo().querySelector('[data-escena]');
    const maquina = raiz.querySelector('[data-maquina]');
    const lcd1 = raiz.querySelector('[data-lcd1]');
    const lcd2 = raiz.querySelector('[data-lcd2]');
    const bandeja = raiz.querySelector('[data-bandeja]');
    const hint = raiz.querySelector('[data-hint]');
    const btnSacudir = raiz.querySelector('[data-sacudir]');
    const zonaCompras = raiz.querySelector('[data-compras]');
    const zonaFinal = raiz.querySelector('[data-final]');
    const slot = (c) => raiz.querySelector(`.vm__slot[data-cod="${c}"]`);

    let codigo = '';
    let ocupado = false;
    let sacudidas = 0;

    /* ---------- Pantallita ---------- */
    function pantalla(l1, l2, tipo) {
      lcd1.textContent = l1;
      lcd2.textContent = l2 === undefined ? `SALDO L$ ${saldo()}` : l2;
      lcd1.parentElement.className = `vm__lcd${tipo ? ` vm__lcd--${tipo}` : ''}`;
    }
    const pantallaInicio = () => pantalla(codigo ? `CÓDIGO: ${codigo}_` : 'MARCA UN CÓDIGO');
    const pista = (txt) => { hint.textContent = txt || ''; };

    function pintarSlots() {
      productos.forEach((p) => {
        const s = slot(p.codigo);
        if (!s) return;
        const vendido = estado.compras.indexOf(p.codigo) !== -1 && estado.atascado !== p.codigo;
        s.classList.toggle('is-vendido', vendido);
        s.classList.toggle('is-agotado', !!p.agotado);
        s.classList.toggle('is-atascado', estado.atascado === p.codigo);
        s.classList.toggle('is-elegido', codigo === p.codigo);
      });
    }

    /* ---------- Bandeja y compras ---------- */
    function pintarBandeja(recien) {
      const viejo = bandeja.querySelector('[data-sacar]');
      if (viejo) viejo.remove();
      const p = estado.bandeja && porCod(estado.bandeja);
      if (!p) return;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `vm__caido${recien ? ' is-recien' : ''}`;
      b.dataset.sacar = '';
      b.setAttribute('aria-label', `Sacar ${p.nombre}`);
      b.innerHTML = `${dibujo(p)}<span class="vm__caido-txt">¡Sácalo!</span>`;
      b.addEventListener('click', () => sacar(p));
      bandeja.appendChild(b);
    }

    function pintarCompras() {
      const vistas = estado.compras.filter((c) => estado.vistos[c]);
      zonaCompras.innerHTML = vistas.length
        ? `<p class="vm__compras-tit">Tus compras (toca para verlas otra vez)</p>
           <div class="vm__chips">${vistas.map((c) => {
             const p = porCod(c);
             return p ? `<button type="button" class="vm__chip" data-ver="${esc(c)}">${dibujo(p)}<span>${esc(p.nombre)}</span></button>` : '';
           }).join('')}</div>`
        : '';
      zonaCompras.querySelectorAll('[data-ver]').forEach((b) => b.addEventListener('click', () => mostrar(porCod(b.dataset.ver))));
    }

    // ¿Queda algo que todavía pueda comprar?
    const puedeComprarAlgo = () => productos.some((p) => !p.agotado && estado.compras.indexOf(p.codigo) === -1 && p.precio <= saldo());

    function revisarFinal(recien) {
      if (estado.bandeja || estado.atascado || puedeComprarAlgo() || !estado.compras.length) {
        zonaFinal.innerHTML = '';
        return;
      }
      const f = r.final || {};
      zonaFinal.innerHTML = `
        <div class="vm__final${recien ? ' is-recien' : ''}">
          <p class="vm__final-tit">${esc(f.titulo || '¡Gracias por su compra!')}</p>
          <div class="reward__text">${api.formatearMensaje(f.mensaje)}</div>
          ${saldo() > 0 ? `<p class="vm__vuelto">Te sobraron ${saldo()} ${esc(moneda)}. La máquina no da vuelto, se los queda de propina JAJAJ</p>` : ''}
        </div>
        <div class="modal__actions">
          <button type="button" class="btn btn--primary" data-close>Cerrar 💗</button>
        </div>`;
      if (recien) luego(() => api.lanzarConfeti(60), 300);
    }

    /* ---------- Teclado ---------- */
    function tecla(k) {
      if (ocupado) return;
      bip(sonido());
      if (k === 'BORRAR') {
        codigo = '';
      } else if (k === 'OK') {
        comprar();
        return;
      } else if (LETRAS.indexOf(k) !== -1) {
        codigo = k;
      } else if (codigo.length === 1) {
        codigo += k;
      } else {
        codigo = '';
        pantalla('PRIMERO UNA LETRA', '(A, B, C o D)', 'error');
        pintarSlots();
        return;
      }
      describir();
    }

    // Muestra en la pantallita lo que tiene marcado
    function describir() {
      pintarSlots();
      const p = codigo.length === 2 && porCod(codigo);
      if (!p) {
        pantallaInicio();
        pista(codigo.length === 2 ? '' : r.pista || 'Marca un código con el teclado o toca un producto.');
        return;
      }
      if (p.agotado) {
        pantalla(`${p.codigo} AGOTADO`, ':\'v', 'error');
        pista(`${p.nombre}: ${p.agotado}`);
        return;
      }
      pantalla(`${p.codigo} · L$ ${p.precio}`, 'PRESIONA OK');
      pista(`${p.nombre}: ${p.desc || ''}`);
    }

    function comprar() {
      const p = codigo.length === 2 ? porCod(codigo) : null;
      const falla = (l1, l2, txt) => { error(sonido()); pantalla(l1, l2, 'error'); if (txt) pista(txt); reiniciarAnim(maquina.querySelector('.vm__lcd'), 'is-parpadea'); };
      if (!p) return falla('CÓDIGO INVÁLIDO', 'INTENTA OTRA VEZ');
      if (p.agotado) return falla(`${p.codigo} AGOTADO`, ':\'v', `${p.nombre}: ${p.agotado}`);
      if (estado.compras.indexOf(p.codigo) !== -1) return falla('YA LO COMPRASTE', 'ELIGE OTRO');
      if (estado.bandeja || estado.atascado) return falla('SACA TU PRODUCTO', 'PRIMERO');
      if (p.precio > saldo()) return falla('NO TE ALCANZA :\'v', `TIENES L$ ${saldo()}`, `Te faltan ${p.precio - saldo()} ${moneda}.`);

      // Se compra
      estado.compras.push(p.codigo);
      // Cápsula sorpresa: el premio se sortea una sola vez y queda guardado
      if ((p.contenido || {}).tipo === 'gashapon') {
        const n = (p.contenido.premios || []).length;
        estado.extras[p.codigo] = { premio: Math.floor(Math.random() * Math.max(1, n)) };
      }
      const seAtasca = r.atasco !== false && !estado.atascoHecho;
      if (seAtasca) estado.atascado = p.codigo;
      else estado.bandeja = p.codigo;
      guardar();
      codigo = '';
      ocupado = true;
      zumbido(sonido());
      pantalla('PREPARANDO…', `SALDO L$ ${saldo()}`);
      pista('');

      const s = slot(p.codigo);
      s.classList.remove('is-elegido');
      s.classList.add(seAtasca ? 'is-atascando' : 'is-cayendo');
      luego(() => {
        if (seAtasca) {
          s.classList.remove('is-atascando');
          pintarSlots();
          atasco(true);
        } else {
          caer(s);
        }
      }, seAtasca ? 1000 : 1100);
    }

    function caer(s) {
      s.classList.remove('is-cayendo');
      pintarSlots();
      clunk(sonido());
      reiniciarAnim(maquina, 'is-golpe');
      pintarBandeja(true);
      pantalla('¡LISTO!', 'SÁCALO DE ABAJO', 'ok');
      pista('Toca tu producto en la bandeja para sacarlo.');
      ocupado = false;
    }

    /* ---------- Atasco: hay que sacudir la máquina ---------- */
    function atasco(recien) {
      ocupado = true;
      btnSacudir.hidden = false;
      pantalla('¡¡SE ATASCÓ!!', 'SACÚDELA x3', 'error');
      pista(r.textoAtasco || 'El producto se quedó colgando… sacude la máquina para que caiga!!');
      if (recien) {
        error(sonido());
        btnSacudir.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    function sacudir() {
      if (!estado.atascado) return;
      sacudidas++;
      reiniciarAnim(maquina, 'is-sacudida');
      clunk(sonido());
      const s = slot(estado.atascado);
      reiniciarAnim(s, 'is-tambalea');
      if (sacudidas < 3) {
        pantalla(`SACUDIDA ${sacudidas}/3`, 'MÁS FUERTE!!', 'error');
        return;
      }
      btnSacudir.hidden = true;
      sacudidas = 0;
      pantalla('¡¡AHÍ VA!!', '');
      const cod = estado.atascado;
      estado.atascado = null;
      estado.atascoHecho = true;
      estado.bandeja = cod;
      guardar();
      s.classList.add('is-cayendo');
      luego(() => caer(s), 700);
    }

    /* ---------- Sacar y ver el producto ---------- */
    function sacar(p) {
      estado.bandeja = null;
      estado.vistos[p.codigo] = true;
      guardar();
      pintarBandeja(false);
      pintarCompras();
      pantallaInicio();
      pista('');
      mostrar(p);
      revisarFinal(true);
    }

    function mostrar(p) {
      if (!p) return;
      const c = p.contenido || {};
      const extra = estado.extras[p.codigo] || {};
      const msg = c.mensaje ? `<div class="gift-msg">${api.formatearMensaje(c.mensaje)}</div>` : '';
      let html = '';
      let conDibujo = true;
      if (c.tipo === 'vale') {
        conDibujo = false;
        html = `
          <div class="vale">
            <div class="vale__cuerpo">
              <p class="vale__marca">${esc(r.maquina || 'Pastrula-Matic')} · ${esc(c.serie || 'N.º 000001')}</p>
              <p class="vale__tit">${esc(c.titulo || 'VALE')}</p>
              <p class="vale__det">${esc(c.detalle || '')}</p>
              ${c.condicion ? `<p class="vale__cond">${esc(c.condicion)}</p>` : ''}
            </div>
            <div class="vale__talon" aria-hidden="true"><span>CANJEABLE</span><b>♥</b></div>
          </div>
          ${c.nota ? `<p class="vale__nota">${esc(c.nota)}</p>` : ''}`;
      } else if (c.tipo === 'figurita') {
        conDibujo = false;
        html = `
          <div class="figu">
            <span class="figu__brillo" aria-hidden="true"></span>
            <div class="figu__top"><span>${esc(c.numero || '#001')}</span><span>${esc(c.rareza || '')}</span></div>
            <div class="figu__img">${c.imagen
              ? `<img src="${esc(c.imagen)}" alt="${esc(c.nombre || '')}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'figu__estrella',textContent:'★'}))">`
              : '<span class="figu__estrella" aria-hidden="true">★</span>'}</div>
            <p class="figu__nombre">${esc(c.nombre || '')}</p>
            ${c.clase ? `<p class="figu__clase">${esc(c.clase)}</p>` : ''}
            <ul class="figu__stats">${(c.stats || []).map(([nom, val]) => `
              <li><span>${esc(nom)}</span><i style="--v:${Math.max(0, Math.min(100, Number(val) || 0))}%"></i><b>${esc(String(val))}</b></li>`).join('')}
            </ul>
            ${c.habilidad ? `<p class="figu__hab"><b>Habilidad especial:</b> ${esc(c.habilidad)}</p>` : ''}
            ${c.pie ? `<p class="figu__pie">${esc(c.pie)}</p>` : ''}
          </div>`;
      } else if (c.tipo === 'gashapon') {
        conDibujo = false;
        const premio = (c.premios || [])[extra.premio] || '';
        html = `
          <div class="gacha">
            <div class="gacha__bola" aria-hidden="true"><span class="gacha__mitad gacha__mitad--arriba"></span><span class="gacha__mitad gacha__mitad--abajo"></span></div>
            <div class="gacha__papel"><small>${esc(c.titulo || 'Te salió:')}</small><p>${esc(premio)}</p></div>
          </div>
          ${msg}`;
      } else if (c.tipo === 'bateria') {
        conDibujo = false;
        html = `
          <div class="bat" aria-hidden="true">
            <div class="bat__cuerpo"><span class="bat__carga"></span><b class="bat__pct">100%</b></div>
            <span class="bat__tapa"></span>
          </div>
          ${c.estado ? `<p class="bat__estado">${esc(c.estado)}</p>` : ''}
          ${msg}`;
      } else if (c.tipo === 'audio') {
        // El audio es opcional: si el archivo no existe, el reproductor se esconde
        // y queda la lista de razones (o la nota sinAudio si no hay razones).
        const razones = (c.razones || []).filter(Boolean);
        const sinAudio = esc(c.sinAudio || 'el audio todavía está en camino osiosi');
        html = `
          ${c.titulo && !razones.length ? `<p class="razones__tit">${esc(c.titulo)}</p>` : ''}
          ${c.audio ? `<audio class="vm-audio" controls preload="metadata" src="${esc(c.audio)}"
            onerror="this.hidden=true;var n=this.nextElementSibling;if(n&&n.classList.contains('vm-audio__falta'))n.hidden=false"></audio>` : ''}
          ${razones.length ? '' : `<p class="vm-audio__falta"${c.audio ? ' hidden' : ''}>${sinAudio}</p>`}
          ${razones.length ? `
            <div class="razones">
              <p class="razones__tit">${esc(c.titulo || `${razones.length} razones por las que me encantas`)}</p>
              <ol class="razones__lista">${razones.map((t, i) => `
                <li style="--i:${i}"><span class="razones__num" aria-hidden="true">${i + 1}</span><p>${esc(t)}</p></li>`).join('')}
              </ol>
            </div>` : ''}
          ${msg}`;
      } else if (c.tipo === 'etiqueta') {
        // Octógonos de advertencia + tabla nutricional, como en el empaque de verdad
        html = `
          ${(c.sellos || []).length ? `
            <div class="octos">${c.sellos.map((s, i) => `
              <div class="octo" style="--i:${i}"><b>${esc(s)}</b><small>${esc(c.selloPie || 'Consumir sin moderación')}</small></div>`).join('')}
            </div>` : ''}
          <div class="etiq">
            <p class="etiq__tit">${esc(c.titulo || 'Información nutricional')}</p>
            ${c.porcion ? `<p class="etiq__porcion">${esc(c.porcion)}</p>` : ''}
            <div class="etiq__cab"><span>${esc(c.cabecera || 'Cantidad por lata')}</span><span>% VD*</span></div>
            <ul class="etiq__filas">${(c.filas || []).map(([t, v], i) => `
              <li style="--i:${i}"><span>${esc(t)}</span><b>${esc(String(v))}</b></li>`).join('')}
            </ul>
            ${c.ingredientes ? `<p class="etiq__ing"><b>Ingredientes:</b> ${esc(c.ingredientes)}</p>` : ''}
            ${c.advertencia ? `<p class="etiq__adv"><b>Advertencia:</b> ${esc(c.advertencia)}</p>` : ''}
            ${c.pie ? `<p class="etiq__pie">${esc(c.pie)}</p>` : ''}
          </div>
          ${msg}`;
      } else if (c.tipo === 'mente') {
        // Escáner: la barra se llena y después salen los pensamientos con su porcentaje
        html = `
          <div class="mente">
            <div class="mente__scan" aria-hidden="true"><span class="mente__barra"></span></div>
            <p class="mente__txt"><span class="mente__cargando">${esc(c.escaneo || 'Escaneando…')}</span><span class="mente__listo">${esc(c.listo || 'Escaneo completo ✔')}</span></p>
            <ul class="mente__lista">${(c.pensamientos || []).map(([t, v], i) => `
              <li style="--i:${i}"><span>${esc(t)}</span><i style="--v:${Math.max(0, Math.min(100, Number(v) || 0))}%"></i><b>${esc(String(v))}%</b></li>`).join('')}
            </ul>
            ${c.conclusion ? `<p class="mente__conc" style="--i:${(c.pensamientos || []).length}">${esc(c.conclusion)}</p>` : ''}
          </div>
          ${msg ? `<div class="mente__msg" style="--i:${(c.pensamientos || []).length + 1}">${msg}</div>` : ''}`;
      } else {
        html = msg;
      }
      api.abrirSubmodal({
        titulo: p.nombre,
        variante: 'reward',
        html: `
          ${conDibujo ? `<div class="comido__img">${dibujo(p)}</div>` : ''}
          ${html}
          <div class="modal__actions">
            <button type="button" class="btn btn--primary" data-close-sub>Seguir comprando 🥤</button>
          </div>`
      });
    }

    function reiniciarAnim(el, clase) {
      if (!el) return;
      el.classList.remove(clase);
      void el.offsetWidth;
      el.classList.add(clase);
    }

    /* ---------- Eventos ---------- */
    raiz.querySelector('.vm__teclado').addEventListener('click', (e) => {
      const b = e.target.closest('[data-k]');
      if (b) tecla(b.dataset.k);
    });
    raiz.querySelector('.vm__vidrio').addEventListener('click', (e) => {
      const s = e.target.closest('.vm__slot');
      if (!s || ocupado) return;
      bip(sonido());
      codigo = s.dataset.cod;
      describir();
    });
    btnSacudir.addEventListener('click', sacudir);

    /* ---------- Empezar donde se quedó ---------- */
    pintarSlots();
    pintarBandeja(false);
    pintarCompras();
    if (estado.atascado) atasco(false);
    else if (estado.bandeja) { pantalla('¡LISTO!', 'SÁCALO DE ABAJO', 'ok'); pista('Toca tu producto en la bandeja para sacarlo.'); }
    else { pantallaInicio(); pista(r.pista || 'Marca un código con el teclado o toca un producto.'); }
    revisarFinal(false);
  };
})();
