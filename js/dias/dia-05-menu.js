/* =====================================================================
   DÍA 5 · Menú del día en el restaurante "Los Pastrulos"
   1. Fachada del restaurante con el botón "Ingresar" en la puerta.
   2. Carta sostenida por dos manos que siguen al mouse / al dedo.
      Primero se ve la parte de atrás (negra) con el nombre y la
      advertencia; la flecha la voltea y aparece el menú con casillas.
   3. Confirmar → la carta baja, una mano toca el timbre y la cocina
      tarda 1 minuto (si cierra, el tiempo sigue corriendo).
   4. La comida llega a la mesa: "haz click para comer" → se muerde
      y sale lo que contiene cada plato.
   El pedido queda guardado: no se puede volver a pedir.
   Platos, precios y textos se editan en js/regalos.js (día 5).
   ---------------------------------------------------------------------
   REGLAS DEL PROYECTO (para futuros chats · detalle en el archivo de reglas local)
   · Responder en español. Commits Conventional Commits en español, uno
     por día, SOLO a nombre de Luk-xz: nunca coautores ni otro
     contribuidor en commits, PRs ni archivos. No hacer push sin que lo pida.
   · Cada cambio se copia a la carpeta -Prueba (sincronizar-prueba.bat);
     lo único distinto entre las dos es modoPrueba en js/config.js.
   · Sin emojis de caras, ojos ni personas: usar !!, JAJAJ, :v, :'v, 7w7.
   · Tono de broma y cariñoso; los textos personales los escribe Luk.
   · El contenido (textos, fotos, precios…) se edita en js/regalos.js,
     no aquí. Animaciones caricaturescas y que funcione en celular.
   ===================================================================== */
(function () {
  'use strict';

  window.EXPERIENCIAS = window.EXPERIENCIAS || {};

  const INK = '#4A3A5C';

  /* ---------- Dibujos (todo SVG, estilo chibi) ---------- */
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

  const COMIDAS = {
    cafe: `
      <ellipse cx="50" cy="86" rx="38" ry="7" fill="#EEE7FA"/>
      <path d="M76 47 c15 0 15 23 -3 23" fill="none" stroke-width="8"/>
      <path d="M76 47 c15 0 15 23 -3 23" fill="none" stroke="#F9D3DC" stroke-width="3"/>
      <path d="M22 40 h56 v20 c0 14 -10 24 -24 24 h-8 c-14 0 -24 -10 -24 -24 z" fill="#F9D3DC"/>
      <ellipse cx="50" cy="40" rx="28" ry="6" fill="#8B5A3C"/>
      <path d="M40 29 c-5 -5 5 -9 0 -15 M58 29 c-5 -5 5 -9 0 -15" fill="none" stroke="#B9A6E3"/>
      ${cara(50, 60)}`,
    galleta: `
      <path d="M12 64 C14 34 40 26 50 40 C60 26 86 34 88 64 C74 56 60 60 50 74 C40 60 26 56 12 64 Z" fill="#F4C46A"/>
      <path d="M50 64 V74" fill="none"/>
      <path d="M53 70 l27 6 l-2 8 l-27 -6 z" fill="#fff" stroke-width="2.5"/>
      <path d="M58 75 h10" stroke="#DE5B7B" stroke-width="2"/>
      ${cara(50, 50, .85)}`,
    papas: `
      <g fill="#F7D774">
        <rect x="30" y="20" width="8" height="34" rx="2" transform="rotate(-10 34 37)"/>
        <rect x="40" y="13" width="8" height="40" rx="2" transform="rotate(-3 44 33)"/>
        <rect x="51" y="15" width="8" height="38" rx="2" transform="rotate(4 55 34)"/>
        <rect x="61" y="22" width="8" height="32" rx="2" transform="rotate(11 65 38)"/>
      </g>
      <path d="M23 44 L77 44 L68 88 L32 88 Z" fill="#F2A0AB"/>
      <path d="M23 44 Q50 54 77 44" fill="none"/>
      ${cara(50, 67)}`,
    macaron: `
      <path d="M16 56 C16 32 30 24 50 24 C70 24 84 32 84 56 Z" fill="#F7B7C8"/>
      <rect x="18" y="55" width="64" height="10" rx="5" fill="#fff"/>
      <path d="M16 64 H84 C84 80 70 86 50 86 C30 86 16 80 16 64 Z" fill="#F7B7C8"/>
      <path d="M44 16 c-4 -5 -11 0 -6 5 l6 5 l6 -5 c5 -5 -2 -10 -6 -5z" fill="#DE5B7B" stroke-width="2.5"/>
      ${cara(50, 42)}`,
    torta: `
      <ellipse cx="50" cy="86" rx="40" ry="7" fill="#EEE7FA"/>
      <path d="M21 52 h58 v26 a6 6 0 0 1 -6 6 h-46 a6 6 0 0 1 -6 -6 z" fill="#FCEBB0"/>
      <path d="M18 52 c0 -6 4 -10 10 -10 h44 c6 0 10 4 10 10 c0 5 -5 5 -5 10 c0 6 -9 6 -9 0 c0 -4 -9 -4 -9 0 c0 6 -9 6 -9 0 c0 -4 -9 -4 -9 0 c0 6 -9 6 -9 0 c0 -4 -9 -4 -9 0 c-5 0 -5 -5 -5 -10 z" fill="#F7B7C8"/>
      <path d="M50 26 c-7 0 -9 8 -6 12 c2 3 4 4 6 5 c2 -1 4 -2 6 -5 c3 -4 1 -12 -6 -12z" fill="#E86A7E"/>
      <path d="M44 26 l6 -5 l6 5" fill="#86C59E" stroke-width="2.5"/>
      ${cara(50, 72, .85)}`,
    hamburguesa: `
      <path d="M20 70 h60 v6 a8 8 0 0 1 -8 8 h-44 a8 8 0 0 1 -8 -8 z" fill="#E9B26A"/>
      <rect x="16" y="58" width="68" height="13" rx="6.5" fill="#8B5A3C"/>
      <path d="M18 57 h64 l-8 8 l-6 -4 l-8 7 l-6 -5 l-8 6 l-8 -6 l-8 6 l-6 -5 z" fill="#F7D774"/>
      <path d="M16 55 q5 -6 10 0 q5 -6 10 0 q5 -6 10 0 q5 -6 10 0 q5 -6 10 0 q5 -6 10 0 q4 -5 8 0" fill="none" stroke="#86C59E" stroke-width="5"/>
      <path d="M16 52 C16 28 32 18 50 18 C68 18 84 28 84 52 Z" fill="#F0BE78"/>
      <g fill="#fff" stroke="none">
        <ellipse cx="33" cy="31" rx="2.5" ry="1.4" transform="rotate(-30 33 31)"/>
        <ellipse cx="50" cy="24" rx="2.5" ry="1.4"/>
        <ellipse cx="67" cy="31" rx="2.5" ry="1.4" transform="rotate(30 67 31)"/>
      </g>
      ${cara(50, 40, .9)}`,
    jugo: `
      <path d="M58 32 L70 8 L78 10" fill="none" stroke-width="8"/>
      <path d="M58 32 L70 8 L78 10" fill="none" stroke="#DE5B7B" stroke-width="3.5"/>
      <path d="M26 30 h48 l-6 54 a6 6 0 0 1 -6 5 h-24 a6 6 0 0 1 -6 -5 z" fill="#F4F1FF"/>
      <path d="M29.5 42 h41 l-4.6 40.5 a4 4 0 0 1 -4 3.5 h-23.8 a4 4 0 0 1 -4 -3.5 z" fill="#F7B267" stroke="none"/>
      <circle cx="28" cy="30" r="11" fill="#F7B267"/>
      <circle cx="28" cy="30" r="6.5" fill="#FCD9A8" stroke-width="1.8"/>
      <path d="M28 23.5 v13 M21.5 30 h13" stroke-width="1.5"/>
      ${cara(50, 62)}`,
    frappe: `
      <path d="M55 34 L66 4" fill="none" stroke-width="8"/>
      <path d="M55 34 L66 4" fill="none" stroke="#86C59E" stroke-width="3.5"/>
      <path d="M28 40 c-4 -10 6 -16 12 -12 c2 -10 18 -10 20 0 c6 -4 16 2 12 12 z" fill="#fff"/>
      <path d="M36 33 q4 3 8 0 q4 3 8 0 q4 3 8 0" fill="none" stroke="#C98A5A" stroke-width="2.5"/>
      <path d="M26 40 h48 l-6 44 a6 6 0 0 1 -6 5 h-24 a6 6 0 0 1 -6 -5 z" fill="#D9B08C"/>
      <path d="M28.2 56 H71.8 L69.9 72 H30.1 Z" fill="#B9A6E3" stroke-width="2.5"/>
      <rect x="23" y="37" width="54" height="7" rx="3.5" fill="#F9D3DC"/>
      ${cara(50, 63, .9)}`,
    alitas: `
      <circle cx="83" cy="73" r="6.5" fill="#fff"/>
      <circle cx="73" cy="83" r="6.5" fill="#fff"/>
      <path d="M58 58 L78 78" fill="none" stroke-width="13"/>
      <path d="M58 58 L78 78" fill="none" stroke="#fff" stroke-width="7"/>
      <path d="M20 46 C16 26 34 14 50 18 C68 22 76 40 66 60 C60 70 46 72 36 68 C26 64 22 56 20 46 Z" fill="#E8894A"/>
      <g fill="#D46F35" stroke="none">
        <ellipse cx="34" cy="28" rx="3" ry="2"/>
        <ellipse cx="60" cy="30" rx="2.5" ry="1.8"/>
        <ellipse cx="56" cy="60" rx="3" ry="2"/>
      </g>
      ${cara(45, 44)}`,
    cloche: `
      <ellipse cx="50" cy="76" rx="42" ry="9" fill="#fff"/>
      <path d="M16 74 C16 44 32 30 50 30 C68 30 84 44 84 74 Z" fill="#D9CCF2"/>
      <path d="M27 60 C29 50 35 43 41 40" fill="none" stroke="#fff" stroke-width="4"/>
      <circle cx="50" cy="26" r="6" fill="#F2C94C"/>
      <path d="M68 52 c-3 -4 -9 0 -5 4 l5 4 l5 -4 c4 -4 -2 -8 -5 -4z" fill="#DE5B7B" stroke-width="2"/>
      ${cara(48, 58)}`
  };

  const svgComida = (k) =>
    `<svg class="comida" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${COMIDAS[k] || COMIDAS.cloche}</g></svg>`;

  // Mano izquierda tipo guante de caricatura (la derecha es la misma, volteada)
  const MANO = `
    <svg viewBox="0 0 80 110" aria-hidden="true" focusable="false">
      <g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
        <path d="M24 86 h32 v21 h-32 z" fill="#fff"/>
        <path d="M22 82 C14 66 12 44 16 28 C18 18 30 18 30 28 L31 36 C30 14 46 12 46 30 C46 14 61 14 61 32 C63 22 74 26 71 38 C68 56 66 70 58 82 Z" fill="#fff"/>
        <path d="M62 60 C72 54 80 46 77 39 C74 33 66 38 63 46" fill="#fff"/>
        <path d="M31 36 v10 M46 30 v13 M61 32 v11" fill="none" stroke-width="2.5"/>
        <path d="M32 64 v8 M41 63 v10 M50 64 v8" fill="none" stroke-width="2" opacity=".45"/>
        <rect x="19" y="80" width="42" height="10" rx="5" fill="#F9D3DC"/>
      </g>
    </svg>`;

  const TIMBRE = `
    <svg viewBox="0 0 100 80" aria-hidden="true" focusable="false">
      <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        <g class="timbre__boton">
          <rect x="46" y="14" width="8" height="13" fill="#F2C94C"/>
          <ellipse cx="50" cy="13" rx="9" ry="4" fill="#F2C94C"/>
        </g>
        <rect x="12" y="62" width="76" height="10" rx="5" fill="#B9A6E3"/>
        <path d="M20 62 C20 36 34 26 50 26 C66 26 80 36 80 62 Z" fill="#F2C94C"/>
        <path d="M30 52 C31 44 36 38 42 35" fill="none" stroke="#fff" stroke-width="4"/>
      </g>
    </svg>`;

  const GORRO = `
    <svg viewBox="0 0 100 90" aria-hidden="true" focusable="false">
      <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        <path d="M28 60 C14 58 12 36 28 34 C28 18 46 12 54 22 C62 12 82 18 78 36 C92 38 88 60 72 60 Z" fill="#fff"/>
        <rect x="28" y="58" width="44" height="18" rx="4" fill="#fff"/>
        <path d="M40 61 v12 M50 61 v12 M60 61 v12" fill="none" stroke-width="2"/>
      </g>
    </svg>`;

  const CUBIERTOS = `
    <svg viewBox="0 0 60 60" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#F2C94C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 8 v12 M24 8 v12 M30 8 v12 M18 20 q0 7 6 7 q6 0 6 -7 M24 27 v25"/>
        <path d="M42 52 V8 c8 4 10 18 4 26 h-4"/>
      </g>
    </svg>`;

  /* ---------- Sonido del timbre (sin archivos) ---------- */
  function crearAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      return AC ? new AC() : null;
    } catch (e) {
      return null;
    }
  }

  function ding(ac) {
    if (!ac) return;
    try {
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + 0.02;
      [[1568, 0.22], [3136, 0.06], [2093, 0.09]].forEach(([f, vol]) => {
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
        o.connect(g);
        g.connect(ac.destination);
        o.start(t);
        o.stop(t + 1.9);
      });
      setTimeout(() => { try { ac.close(); } catch (e) { /* nada */ } }, 2400);
    } catch (e) { /* sin sonido */ }
  }

  window.EXPERIENCIAS.menu = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-menu`;
    const platos = r.platos || [];
    const porId = (id) => platos.find((p) => p.id === id);
    const saldo = Number(r.saldo) || 0;
    const moneda = r.moneda || 'monedas';
    const espera = (r.esperaSegundos === undefined ? 60 : Number(r.esperaSegundos)) * 1000;
    const exclusivos = r.exclusivos || [];
    const nombreResto = r.restaurante || 'Los Pastrulos';
    // Solo en la carpeta de prueba (config.js → modoPrueba: true) aparece "Saltar espera"
    const modoPrueba = !!(window.CONFIG && window.CONFIG.modoPrueba);

    let estado = api.leer(CLAVE, null);
    if (!estado || !Array.isArray(estado.pedido)) estado = { pedido: null, hora: 0, comidos: {} };
    estado.comidos = estado.comidos || {};
    if (estado.pedido) estado.pedido = estado.pedido.filter((id) => porId(id));
    const guardar = () => api.guardar(CLAVE, estado);

    /* ---------- Escenas y limpieza ---------- */
    let limpiezas = [];
    const timers = new Set();
    function luego(fn, ms) {
      const t = setTimeout(() => { timers.delete(t); fn(); }, ms);
      timers.add(t);
    }
    function limpiarEscena() {
      limpiezas.forEach((fn) => fn());
      limpiezas = [];
      timers.forEach(clearTimeout);
      timers.clear();
    }

    api.abrirModal({
      icono: '🍽️',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Menú del día',
      variante: 'reward',
      ancho: 'resto',
      html: '<div class="resto-escena" data-escena></div>',
      alCerrar: limpiarEscena
    });

    const escena = api.cuerpo().querySelector('[data-escena]');
    const dialogo = escena.closest('.modal__dialog');

    function pintar(html, clase) {
      limpiarEscena();
      escena.className = `resto-escena ${clase}`;
      escena.innerHTML = html;
      if (dialogo) dialogo.scrollTop = 0;
    }

    const precioHTML = (n) => `<span class="moneda" aria-hidden="true"></span>${n} ${esc(moneda)}`;

    /* ================= 1. FACHADA ================= */
    function fachada() {
      pintar(`
        <div class="resto">
          <div class="resto__cielo" aria-hidden="true">
            <span class="resto__luna"></span><i></i><i></i><i></i><i></i>
          </div>
          <div class="resto__edificio">
            <div class="resto__letrero"><span>${esc(nombreResto)}</span></div>
            <div class="resto__toldo" aria-hidden="true"></div>
            <div class="resto__frente">
              <div class="resto__ventana" aria-hidden="true"><span class="resto__corazon">♥</span></div>
              <div class="resto__puerta">
                <span class="resto__abierto" aria-hidden="true">ABIERTO</span>
                <div class="resto__hoja" aria-hidden="true"><span class="resto__vidrio"></span><span class="resto__pomo"></span></div>
                <button type="button" class="btn btn--primary resto__entrar" data-accion="entrar">Ingresar</button>
              </div>
              <div class="resto__ventana" aria-hidden="true"><span class="resto__corazon">♥</span></div>
            </div>
          </div>
          <div class="resto__vereda" aria-hidden="true"><span class="resto__maceta"></span><span class="resto__maceta"></span></div>
        </div>
        <p class="resto__bienvenida">Hoy invita la casa: tienes <b>${saldo} ${esc(moneda)}</b> para pedir lo que quieras</p>`, 'is-fachada');

      const btn = escena.querySelector('[data-accion="entrar"]');
      btn.addEventListener('click', () => {
        btn.disabled = true;
        escena.querySelector('.resto').classList.add('is-entrando');
        luego(carta, 1000);
      });
    }

    /* ================= 2. CARTA ================= */
    function itemHTML(p) {
      const exclusivo = exclusivos.indexOf(p.id) !== -1;
      return `
        <li>
          <label class="plato" data-id="${p.id}">
            <input type="checkbox" class="plato__input" value="${p.id}">
            <span class="plato__img">${svgComida(p.comida)}</span>
            <span class="plato__info">
              <span class="plato__nombre"><span class="plato__num">${p.id}.</span> ${esc(p.nombre)}</span>
              <span class="plato__desc">${esc(p.desc || '')}</span>
              <span class="plato__precio">${precioHTML(p.precio)}</span>
              ${exclusivo ? `<span class="plato__tag">Solo uno: ${exclusivos.join(' o ')}</span>` : ''}
            </span>
            <span class="plato__check" aria-hidden="true"></span>
          </label>
        </li>`;
    }

    function carta() {
      const sel = new Set();
      const gastado = () => [...sel].reduce((s, id) => s + porId(id).precio, 0);

      pintar(`
        <div class="carta-wrap">
          <div class="carta">
            <div class="carta__inner">
              <section class="carta__cara carta__atras">
                <p class="carta__bienvenida">Bienvenida a</p>
                <h4 class="carta__nombre">${esc(nombreResto)}</h4>
                <span class="carta__emblema">${CUBIERTOS}</span>
                <div class="carta__aviso">
                  <p class="carta__aviso-tit">⚠️ Advertencia</p>
                  <p>${r.advertencia || ''}</p>
                </div>
                <button type="button" class="carta__flecha" data-accion="voltear" aria-label="Voltear la carta y ver el menú">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </button>
                <small class="carta__pista">Toca la flecha para ver el menú</small>
              </section>
              <section class="carta__cara carta__frente" inert>
                <header class="carta__cab">
                  <p class="carta__cab-nombre">${esc(nombreResto)}</p>
                  <p class="carta__cab-sub">· Menú del día ·</p>
                </header>
                <ul class="carta__lista">${platos.map(itemHTML).join('')}</ul>
                <footer class="carta__pie">
                  <p class="carta__toast" data-toast role="status" aria-live="polite"></p>
                  <p class="carta__saldo">Te quedan <b data-quedan>${saldo}</b> ${esc(moneda)} <span>· Total: <b data-total>0</b></span></p>
                  <button type="button" class="btn btn--primary carta__confirmar" data-accion="confirmar" disabled>Elige algo del menú</button>
                </footer>
              </section>
            </div>
          </div>
          <div class="mano mano--izq" aria-hidden="true">${MANO}</div>
          <div class="mano mano--der" aria-hidden="true">${MANO}</div>
        </div>`, 'is-carta');

      const wrap = escena.querySelector('.carta-wrap');
      const cartaEl = escena.querySelector('.carta');
      const atras = escena.querySelector('.carta__atras');
      const frente = escena.querySelector('.carta__frente');
      const lista = escena.querySelector('.carta__lista');
      const toast = escena.querySelector('[data-toast]');
      const btnConfirmar = escena.querySelector('[data-accion="confirmar"]');

      seguirPuntero(wrap);

      // Voltear la carta
      escena.querySelector('[data-accion="voltear"]').addEventListener('click', () => {
        cartaEl.classList.add('is-volteada');
        atras.setAttribute('inert', '');
        frente.removeAttribute('inert');
        luego(() => {
          cartaEl.classList.add('is-lista');
          const primero = frente.querySelector('.plato__input');
          if (primero) primero.focus({ preventScroll: true });
        }, 800);
      });

      // Avisos cortos
      let timerToast = null;
      function avisar(texto) {
        toast.textContent = texto;
        toast.classList.remove('is-visible');
        void toast.offsetWidth;
        toast.classList.add('is-visible');
        clearTimeout(timerToast);
        timerToast = setTimeout(() => toast.classList.remove('is-visible'), 2600);
      }
      limpiezas.push(() => clearTimeout(timerToast));

      function actualizar() {
        const total = gastado();
        const quedan = saldo - total;
        escena.querySelector('[data-quedan]').textContent = quedan;
        escena.querySelector('[data-total]').textContent = total;
        btnConfirmar.disabled = sel.size === 0;
        btnConfirmar.textContent = sel.size ? `Confirmar pedido (${sel.size})` : 'Elige algo del menú';
        const exclusivoElegido = [...sel].find((id) => exclusivos.indexOf(id) !== -1);
        lista.querySelectorAll('.plato').forEach((el) => {
          const id = Number(el.dataset.id);
          const elegido = sel.has(id);
          el.classList.toggle('is-elegido', elegido);
          el.classList.toggle('is-caro', !elegido && porId(id).precio > quedan);
          el.classList.toggle('is-bloqueado', !elegido && exclusivoElegido !== undefined && exclusivos.indexOf(id) !== -1);
        });
      }

      lista.addEventListener('change', (e) => {
        const inp = e.target.closest('.plato__input');
        if (!inp) return;
        const id = Number(inp.value);
        const p = porId(id);
        if (inp.checked) {
          const otro = exclusivos.indexOf(id) !== -1 && [...sel].find((x) => x !== id && exclusivos.indexOf(x) !== -1);
          if (otro) {
            inp.checked = false;
            avisar(`Solo puedes uno: ${porId(otro).nombre} o ${p.nombre}, no seas golosa!!`);
            return;
          }
          if (gastado() + p.precio > saldo) {
            inp.checked = false;
            avisar(`No te alcanzaaa :'v Te quedan ${saldo - gastado()} ${moneda}`);
            return;
          }
          sel.add(id);
        } else {
          sel.delete(id);
        }
        actualizar();
      });

      btnConfirmar.addEventListener('click', () => {
        if (!sel.size) return;
        const elegidos = platos.filter((p) => sel.has(p.id));
        const total = gastado();
        api.abrirSubmodal({
          icono: '🧾',
          titulo: '¿Confirmas tu pedido?',
          variante: 'reward',
          html: `
            ${ticketHTML(elegidos)}
            <p class="ticket__nota">Ojo!! después de confirmar ya no se puede cambiar</p>
            <div class="modal__actions">
              <button type="button" class="btn btn--ghost" data-close-sub>Cambiar algo</button>
              <button type="button" class="btn btn--primary" data-accion="pedir">¡Sí, pedir! 🛎️</button>
            </div>`
        });
        api.cuerpoSub().querySelector('[data-accion="pedir"]').addEventListener('click', () => {
          const ac = crearAudio(); // se crea con el toque para que suene en celular
          api.cerrarSubmodal();
          estado = { pedido: elegidos.map((p) => p.id), hora: Date.now(), comidos: {}, total };
          guardar();
          wrap.classList.add('is-bajando');
          luego(() => esperar(ac), 850);
        });
      });

      actualizar();
    }

    /* Las manos miran hacia el mouse o el dedo */
    function seguirPuntero(wrap) {
      const manos = [...wrap.querySelectorAll('.mano')];
      let raf = 0;
      let ultimo = null;
      let timerQuieto = null;
      let timerToque = null;

      function aplicar() {
        raf = 0;
        if (!ultimo) return;
        const base = wrap.getBoundingClientRect();
        manos.forEach((m) => {
          // Pivote en la muñeca (sin contar la transformación actual)
          const px = base.left + m.offsetLeft + m.offsetWidth / 2;
          const py = base.top + m.offsetTop + m.offsetHeight;
          const dx = ultimo.x - px;
          const dy = ultimo.y - py;
          const ang = Math.max(-38, Math.min(38, Math.atan2(dx, -dy) * 180 / Math.PI));
          const d = Math.hypot(dx, dy) || 1;
          const k = Math.min(16, d * 0.06) / d;
          m.style.setProperty('--rot', `${ang.toFixed(1)}deg`);
          m.style.setProperty('--tx', `${(dx * k).toFixed(1)}px`);
          m.style.setProperty('--ty', `${(dy * k).toFixed(1)}px`);
        });
      }

      function reposo() {
        manos.forEach((m) => {
          m.style.removeProperty('--rot');
          m.style.removeProperty('--tx');
          m.style.removeProperty('--ty');
        });
      }

      function mover(e) {
        ultimo = { x: e.clientX, y: e.clientY };
        if (!raf) raf = requestAnimationFrame(aplicar);
        clearTimeout(timerQuieto);
        timerQuieto = setTimeout(reposo, 2500);
      }

      function tocar(e) {
        mover(e);
        manos.forEach((m) => m.classList.add('is-toque'));
        clearTimeout(timerToque);
        timerToque = setTimeout(() => manos.forEach((m) => m.classList.remove('is-toque')), 220);
      }

      window.addEventListener('pointermove', mover, { passive: true });
      window.addEventListener('pointerdown', tocar, { passive: true });
      limpiezas.push(() => {
        window.removeEventListener('pointermove', mover);
        window.removeEventListener('pointerdown', tocar);
        cancelAnimationFrame(raf);
        clearTimeout(timerQuieto);
        clearTimeout(timerToque);
      });
    }

    function ticketHTML(lista) {
      const total = lista.reduce((s, p) => s + p.precio, 0);
      return `
        <div class="ticket">
          <p class="ticket__cab">${esc(nombreResto)} · Pedido</p>
          <ul class="ticket__lista">
            ${lista.map((p) => `<li><span>${esc(p.nombre)}</span><b>${p.precio}</b></li>`).join('')}
          </ul>
          <p class="ticket__total"><span>Total</span><b>${total} ${esc(moneda)}</b></p>
          <p class="ticket__vuelto">Te quedan ${saldo - total} ${esc(moneda)}</p>
        </div>`;
    }

    /* ================= 3. TIMBRE + ESPERA ================= */
    function esperar(ac) {
      const conTimbre = ac !== undefined;
      const pedido = estado.pedido.map(porId);

      pintar(`
        <div class="espera">
          <div class="espera__mesa">
            <div class="timbre${conTimbre ? ' is-sonando' : ''}">
              ${conTimbre ? `<div class="timbre__mano" aria-hidden="true">${MANO}</div>` : ''}
              ${TIMBRE}
              <span class="timbre__ding" aria-hidden="true">¡Ding!</span>
            </div>
          </div>
          <div class="espera__cocina">
            <span class="espera__gorro">${GORRO}</span>
            <p class="espera__titulo">${conTimbre ? '¡Pedido enviado a la cocina!' : 'Tu pedido se está preparando…'}</p>
            <p class="espera__texto">El chef está cocinando con mucho amor, espérate un ratito</p>
            <div class="espera__barra" role="progressbar" aria-label="Preparando tu pedido" aria-valuemin="0" aria-valuemax="100"><span data-barra></span></div>
            <p class="espera__tiempo">Llega en <b data-seg>…</b></p>
            ${modoPrueba ? '<button type="button" class="btn btn--ghost espera__saltar" data-accion="saltar">⏩ Saltar espera (solo prueba)</button>' : ''}
          </div>
          ${ticketHTML(pedido)}
        </div>`, 'is-espera');

      if (conTimbre) luego(() => ding(ac), 650);

      const saltar = escena.querySelector('[data-accion="saltar"]');
      if (saltar) {
        saltar.addEventListener('click', () => {
          estado.hora = Date.now() - espera;
          guardar();
          mesa(true);
        });
      }

      const barra = escena.querySelector('[data-barra]');
      const barraWrap = escena.querySelector('.espera__barra');
      const seg = escena.querySelector('[data-seg]');
      (function tick() {
        const resta = estado.hora + espera - Date.now();
        if (resta <= 0) {
          mesa(true);
          return;
        }
        const pct = Math.min(100, Math.max(0, 100 - (resta / espera) * 100));
        barra.style.width = `${pct}%`;
        barraWrap.setAttribute('aria-valuenow', String(Math.round(pct)));
        const s = Math.ceil(resta / 1000);
        seg.textContent = s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} min` : `${s} s`;
        luego(tick, 250);
      })();
    }

    /* ================= 4. MESA ================= */
    function mesa(recien) {
      const pedido = estado.pedido.map(porId);
      pintar(`
        <div class="mesa">
          <p class="mesa__titulo">${recien ? '¡Llegó tu pedido! 🛎️' : 'Tu mesa'}</p>
          <div class="mesa__mantel">
            ${pedido.map((p, i) => `
              <button type="button" class="plato-mesa${estado.comidos[p.id] ? ' is-comido' : ''}" data-id="${p.id}" style="--i:${i}">
                <span class="plato-mesa__plato">
                  <span class="plato-mesa__comida">${svgComida(p.comida)}</span>
                  <span class="plato-mesa__migas" aria-hidden="true"></span>
                  <span class="plato-mesa__nam" aria-hidden="true">¡Ñam!</span>
                </span>
                <span class="plato-mesa__nombre">${esc(p.nombre)}</span>
                <span class="plato-mesa__estado">${estado.comidos[p.id] ? 'Ver otra vez' : 'Sin probar'}</span>
              </button>`).join('')}
          </div>
          <p class="mesa__hint">👆 Haz click para comer</p>
          <div class="mesa__final" data-final hidden></div>
        </div>`, `is-mesa${recien ? ' is-recien' : ''}`);

      if (recien) api.lanzarConfeti(40);

      let comiendo = false;
      escena.querySelectorAll('.plato-mesa').forEach((b) => {
        b.addEventListener('click', () => {
          if (comiendo) return;
          const p = porId(Number(b.dataset.id));
          if (estado.comidos[p.id]) {
            mostrarContenido(p);
            return;
          }
          comiendo = true;
          estado.comidos[p.id] = elegirExtra(p);
          guardar();
          b.classList.add('is-mordiendo');
          luego(() => {
            b.classList.remove('is-mordiendo');
            b.classList.add('is-comido');
            b.querySelector('.plato-mesa__estado').textContent = 'Ver otra vez';
          }, 650);
          luego(() => {
            comiendo = false;
            mostrarContenido(p);
            revisarFinal(true);
          }, 950);
        });
      });

      revisarFinal(false);
    }

    // Fortuna y cumplido salen al azar una vez y quedan guardados
    function elegirExtra(p) {
      const c = p.contenido || {};
      const lista = c.tipo === 'fortuna' ? r.fortunas : c.tipo === 'cumplido' ? r.cumplidos : null;
      if (lista && lista.length) return { frase: Math.floor(Math.random() * lista.length) };
      return { ok: true };
    }

    function revisarFinal(recien) {
      const todo = estado.pedido.every((id) => estado.comidos[id]);
      const box = escena.querySelector('[data-final]');
      if (!todo || !box) return;
      const f = r.final || {};
      const vuelto = saldo - estado.pedido.reduce((s, id) => s + porId(id).precio, 0);
      box.innerHTML = `
        <p class="mesa__final-tit">${esc(f.titulo || '¡Gracias por venir!')}</p>
        <div class="mesa__final-msg">${api.formatearMensaje(f.mensaje)}</div>
        ${vuelto > 0 ? `<p class="mesa__vuelto">Te sobraron ${vuelto} ${esc(moneda)}… ¿propina para el chef? 7w7</p>` : ''}`;
      box.hidden = false;
      escena.querySelector('.mesa__hint').textContent = '🍽️ Ya comiste todo, puedes volver a ver cada plato';
      if (recien) luego(() => api.lanzarConfeti(70), 400);
    }

    /* ---------- Lo que trae cada plato ---------- */
    function mostrarContenido(p) {
      const c = p.contenido || {};
      const extra = estado.comidos[p.id] || {};
      let html = '';
      let ancho = '';

      if (c.tipo === 'fortuna') {
        const frase = (r.fortunas || [])[extra.frase] || '';
        html = `
          <div class="fortuna">
            <div class="fortuna__papel">
              <small>Tu fortuna de hoy dice:</small>
              <p>${esc(frase)}</p>
            </div>
          </div>`;
      } else if (c.tipo === 'cumplido') {
        const frase = (r.cumplidos || [])[extra.frase] || '';
        html = `<p class="cumplido">${esc(frase)}</p>`;
      } else if (c.tipo === 'animo') {
        const lineas = Number(c.lineasVacias) || 50;
        html = `
          <div class="gift-msg animo">
            ${api.formatearMensaje(c.antes)}
            <div class="animo__espacio" style="height:${lineas * 1.6}em" aria-hidden="true"></div>
            ${api.formatearMensaje(c.despues)}
          </div>`;
      } else if (c.tipo === 'diploma') {
        ancho = 'wide';
        html = `
          <div class="diploma">
            <div class="diploma__marco">
              <p class="diploma__encabezado">${esc(c.encabezado || nombreResto)}</p>
              <h4 class="diploma__titulo">${esc(c.titulo || 'Diploma')}</h4>
              <p class="diploma__otorga">Se otorga el presente reconocimiento a</p>
              <p class="diploma__nombre">${esc(c.otorgadoA || '')}</p>
              <p class="diploma__texto">${esc(c.texto || '')}</p>
              <p class="diploma__distincion">« ${esc(c.distincion || '')} »</p>
              <p class="diploma__dedicatoria">${esc(c.dedicatoria || '')}</p>
              <div class="diploma__pie">
                <div class="diploma__firma">
                  <span class="diploma__rubrica">${esc(c.firma || '')}</span>
                  <span class="diploma__linea"></span>
                  <small>${esc(c.cargo || '')}</small>
                </div>
                <div class="diploma__sello" aria-hidden="true"><span>♥</span></div>
                <div class="diploma__firma">
                  <span class="diploma__rubrica diploma__rubrica--fecha">${esc(c.fecha || '')}</span>
                  <span class="diploma__linea"></span>
                  <small>Fecha</small>
                </div>
              </div>
            </div>
          </div>`;
      } else {
        html = `<div class="gift-msg">${api.formatearMensaje(c.mensaje)}</div>`;
      }

      api.abrirSubmodal({
        titulo: p.nombre,
        variante: 'reward',
        ancho,
        html: `
          <div class="comido__img">${svgComida(p.comida)}</div>
          ${html}
          <div class="modal__actions">
            <button type="button" class="btn btn--primary" data-close-sub>Seguir comiendo 🍴</button>
          </div>`
      });
    }

    /* ---------- Empezar donde se quedó ---------- */
    if (!estado.pedido || !estado.pedido.length) fachada();
    else if (Date.now() < estado.hora + espera) esperar();
    else mesa(false);
  };
})();
