/* =====================================================================
   DÍA 16 · Lectura de Tarot
   - Una tarotista chibi detrás de su mesa, con una nube de texto donde
     todo lo que dice sale escrito letra por letra (tocar la nube lo
     completa al instante).
   - Se toca el mazo: se baraja y reparte 3 cartas (Pasado, Presente,
     Futuro) que se voltean EN ORDEN con un giro 3D. Cada una trae su
     lectura y un mensaje. Tocar una carta ya volteada la vuelve a leer.
   - Con las 3 volteadas sale "Ver conclusión del oráculo": brillo en
     las manos de la tarotista y el veredicto final.
   - El progreso se guarda: cerrar y volver no reinicia nada.
   Diálogos y cartas en js/regalos.js (día 16).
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
  const ROMANOS = ['I', 'II', 'III'];

  /* ---------- Dibujos (SVG, estilo chibi como el menú y la máquina) ---------- */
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

  // Estrellita de 4 puntas
  const chispa = (x, y, s = 1, color = '#F2C94C') =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -6 C1 -1.5 1.5 -1 6 0 C1.5 1 1 1.5 0 6 C-1 1.5 -1.5 1 -6 0 C-1.5 -1 -1 -1.5 0 -6 Z" fill="${color}" stroke="none"/>`;

  const TAROTISTA = `
    <svg class="vidente" viewBox="0 0 160 152" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="tarot-bola" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="45%" stop-color="#EEE7FA"/>
          <stop offset="100%" stop-color="#B9A6E3"/>
        </radialGradient>
        <radialGradient id="tarot-sombra" cx="50%" cy="62%" r="60%">
          <stop offset="0%" stop-color="#0B0814"/>
          <stop offset="70%" stop-color="#1A1430"/>
          <stop offset="100%" stop-color="#2E2450"/>
        </radialGradient>
      </defs>
      <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        <g class="vidente__cuerpo">
          <!-- Capa -->
          <path d="M22 140 C20 98 34 62 80 58 C126 62 140 98 138 140 Z" fill="#9C88DB"/>
          <!-- Capucha -->
          <g class="vidente__cabeza">
            <path d="M40 86 C36 50 56 26 80 24 C92 18 104 8 116 12 C108 16 104 24 106 32 C118 44 124 64 120 86 C112 96 48 96 40 86 Z" fill="#9C88DB"/>
            <path d="M52 84 C50 62 62 46 80 46 C98 46 110 62 108 84 C100 92 60 92 52 84 Z" fill="url(#tarot-sombra)"/>
            <g class="vidente__ojos" stroke="none">
              <path d="M66 72 q5 -4 10 0 q-5 3 -10 0 z" fill="#FFF3B0"/>
              <path d="M84 72 q5 -4 10 0 q-5 3 -10 0 z" fill="#FFF3B0"/>
            </g>
            ${chispa(62, 36, .9)}${chispa(98, 40, .7)}${chispa(112, 64, .8)}${chispa(48, 64, .6)}${chispa(117, 12, .75)}
          </g>
          <!-- Cuello con broche de luna -->
          <path d="M66 98 C72 104 88 104 94 98" fill="none" stroke-width="2.5"/>
          <path d="M80 102 a6 6 0 1 0 5 9 a4.6 4.6 0 1 1 -5 -9 z" fill="#F2C94C" stroke-width="2"/>
        </g>
        <!-- Mesa -->
        <path d="M2 126 h156 v24 H2 z" fill="#C4436A"/>
        <path d="M2 126 h156" fill="none" stroke="#F2C94C" stroke-width="2.5" stroke-dasharray="1 7"/>
        <!-- Bola de cristal -->
        <path d="M68 128 h24 l-3 -7 h-18 z" fill="#F2C94C" stroke-width="2.5"/>
        <circle class="vidente__bola" cx="80" cy="108" r="15" fill="url(#tarot-bola)"/>
        <path d="M72 102 c2 -3 5 -4 8 -4" fill="none" stroke="#fff" stroke-width="2.5"/>
        <!-- Manos -->
        <g class="vidente__manos">
          <path d="M34 128 c0 -9 8 -12 14 -10 c5 2 7 7 6 12 z" fill="#2E2450"/>
          <path d="M106 130 c-1 -5 1 -10 6 -12 c6 -2 14 1 14 10 z" fill="#2E2450"/>
          <path d="M28 130 c2 -10 6 -14 12 -15" fill="none" stroke="#5E4B8F" stroke-width="6"/>
          <path d="M132 130 c-2 -10 -6 -14 -12 -15" fill="none" stroke="#5E4B8F" stroke-width="6"/>
        </g>
        <g class="vidente__magia">
          ${chispa(42, 108, 1.1, '#FFF3B0')}${chispa(118, 106, 1.2, '#FFF3B0')}${chispa(60, 96, .8, '#fff')}${chispa(100, 92, .9, '#fff')}${chispa(80, 84, 1, '#FFF3B0')}
        </g>
      </g>
    </svg>`;

  // Ilustraciones de las cartas (viewBox 0 0 100 100)
  const DIBUJOS = {
    estrella: `
      <path d="M8 86 c10 -6 18 6 28 0 s18 6 28 0 s18 6 28 0 v10 H8 z" fill="#BFE3F2"/>
      <path d="M50 10 L59 37 L88 38 L65 55 L73 83 L50 67 L27 83 L35 55 L12 38 L41 37 Z" fill="#F7D774"/>
      ${cara(50, 50, .72)}
      ${chispa(16, 18, .9)}${chispa(85, 16, .8)}${chispa(88, 64, .6)}${chispa(12, 62, .6)}`,
    sol: `
      <g fill="none" stroke="#F2C94C" stroke-width="5">
        <path d="M50 6 v12 M50 82 v12 M6 50 h12 M82 50 h12 M19 19 l8 8 M73 73 l8 8 M81 19 l-8 8 M27 73 l-8 8"/>
      </g>
      <circle cx="50" cy="50" r="27" fill="#FCE38A"/>
      ${cara(50, 52, .82)}
      <path d="M6 88 c0 -8 12 -10 16 -4 c4 -8 18 -6 18 4 z" fill="#fff" stroke-width="2.5"/>
      <path d="M62 92 c0 -7 10 -9 14 -4 c4 -7 16 -5 16 4 z" fill="#fff" stroke-width="2.5"/>`,
    enamorados: `
      <ellipse cx="50" cy="90" rx="44" ry="6" fill="#EEE7FA"/>
      <!-- Lyn de la izquierda -->
      <circle cx="22" cy="48" r="7" fill="#F4C9A0"/>
      <ellipse cx="30" cy="68" rx="19" ry="21" fill="#F4C9A0"/>
      <ellipse cx="30" cy="74" rx="11" ry="12" fill="#FFF3E6" stroke="none"/>
      ${cara(30, 63, .62)}
      <!-- Lyn de la derecha -->
      <circle cx="78" cy="48" r="7" fill="#E8B07E"/>
      <ellipse cx="70" cy="68" rx="19" ry="21" fill="#E8B07E"/>
      <ellipse cx="70" cy="74" rx="11" ry="12" fill="#FFF3E6" stroke="none"/>
      ${cara(70, 63, .62)}
      <!-- Corazón -->
      <path class="tcarta__latido" d="M50 32 c-4 -9 -18 -7 -16 4 c1 7 10 12 16 18 c6 -6 15 -11 16 -18 c2 -11 -12 -13 -16 -4 z" fill="#DE5B7B"/>
      ${chispa(14, 16, .7)}${chispa(86, 18, .7)}`
  };
  const svgCarta = (k) => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${DIBUJOS[k] || DIBUJOS.estrella}</g></svg>`;

  const DORSO = `
    <svg viewBox="0 0 60 90" aria-hidden="true" focusable="false">
      <g stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <circle cx="30" cy="45" r="13" fill="#F7D774"/>
        <circle cx="35" cy="41" r="11" fill="#6F5AA8" stroke="none"/>
        ${chispa(30, 18, .8)}${chispa(30, 72, .8)}${chispa(14, 30, .5)}${chispa(46, 60, .5)}
      </g>
    </svg>`;

  /* ---------- Sonidos (sin archivos) ---------- */
  function crearAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      return AC ? new AC() : null;
    } catch (e) {
      return null;
    }
  }
  function tono(ac, frec, dur, vol, tipo, retraso = 0) {
    if (!ac) return;
    try {
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + 0.01 + retraso;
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
  const sBarajar = (ac) => { for (let i = 0; i < 9; i++) tono(ac, 1700 + (i % 3) * 250, 0.03, 0.025, 'square', i * 0.085); };
  const sRepartir = (ac) => [0, 0.16, 0.32].forEach((d) => tono(ac, 900, 0.05, 0.03, 'triangle', d));
  const sVoltear = (ac) => { tono(ac, 523.25, 0.9, 0.12, 'sine'); tono(ac, 783.99, 1.1, 0.08, 'sine', 0.09); tono(ac, 1046.5, 1.3, 0.05, 'sine', 0.18); };
  const sNo = (ac) => tono(ac, 260, 0.2, 0.05, 'triangle');
  const sMagia = (ac) => [659.25, 783.99, 987.77, 1318.5, 1567.98].forEach((f, i) => tono(ac, f, 1.2, 0.07, 'sine', i * 0.11));

  window.EXPERIENCIAS.tarot = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-tarot`;
    const D = r.dialogos || {};
    const cartas = (r.cartas || []).slice(0, 3);
    const N = cartas.length;

    let estado = api.leer(CLAVE, null);
    if (!estado || typeof estado !== 'object') estado = { barajado: false, reveladas: 0, conclusion: false };
    estado.reveladas = Math.max(0, Math.min(N, Number(estado.reveladas) || 0));
    const guardar = () => api.guardar(CLAVE, estado);

    let ac = null;
    const sonido = () => { if (!ac) ac = crearAudio(); return ac; };
    const timers = new Set();
    const luego = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };
    let escritura = null; // { completar() }

    api.abrirModal({
      icono: '🔮',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Lectura de Tarot',
      variante: 'reward',
      ancho: 'wide',
      html: `
        <div class="tarot" data-escena>
          ${r.intro ? `<div class="tarot__intro">${api.formatearMensaje(r.intro)}</div>` : ''}
          <div class="tarot__carpa">
            <div class="tarot__letrero"><span>${esc(r.letrero || 'Tarot de Medianoche')}</span></div>
            <div class="tarot__arriba">
              <div class="tarot__vidente" data-vidente>${TAROTISTA}</div>
              <div class="tarot__nube" data-nube role="status" aria-live="polite" tabindex="0" title="Toca para ver todo el texto"></div>
            </div>
            <div class="tarot__mesa" data-mesa></div>
          </div>
          <div class="tarot__sig" data-sig aria-live="polite"></div>
          <div class="tarot__acciones" data-acciones></div>
        </div>`,
      alCerrar: () => {
        timers.forEach(clearTimeout);
        timers.clear();
        if (escritura) escritura.cancelar();
        if (ac) { try { ac.close(); } catch (e) { /* nada */ } }
      }
    });

    const raiz = api.cuerpo().querySelector('[data-escena]');
    const nube = raiz.querySelector('[data-nube]');
    const vidente = raiz.querySelector('[data-vidente]');
    const mesa = raiz.querySelector('[data-mesa]');
    const zonaSig = raiz.querySelector('[data-sig]');
    const acciones = raiz.querySelector('[data-acciones]');

    /* ---------- Nube de texto con efecto de máquina de escribir ---------- */
    function decir(html) {
      if (escritura) escritura.cancelar();
      nube.innerHTML = html;
      nube.classList.remove('is-nueva');
      void nube.offsetWidth;
      nube.classList.add('is-nueva');

      // Se guardan los textos y se vacían; luego se van llenando de a pocos
      const nodos = [];
      const recorrer = document.createTreeWalker(nube, NodeFilter.SHOW_TEXT);
      while (recorrer.nextNode()) {
        const n = recorrer.currentNode;
        if (n.nodeValue.trim()) { nodos.push([n, n.nodeValue]); n.nodeValue = ''; }
      }
      const total = nodos.reduce((s, [, t]) => s + t.length, 0);
      const porPaso = Math.max(1, Math.ceil(total / 160)); // textos largos van más rápido
      let i = 0;
      let k = 0;
      let timer = 0;
      nube.classList.add('is-escribiendo');

      const terminar = () => {
        clearInterval(timer);
        nodos.forEach(([n, t]) => { n.nodeValue = t; });
        nube.classList.remove('is-escribiendo');
        escritura = null;
      };
      timer = setInterval(() => {
        let quedan = porPaso;
        while (quedan > 0 && i < nodos.length) {
          const [n, t] = nodos[i];
          const toma = Math.min(quedan, t.length - k);
          k += toma;
          quedan -= toma;
          n.nodeValue = t.slice(0, k);
          if (k >= t.length) { i++; k = 0; }
        }
        if (i >= nodos.length) terminar();
      }, 22);
      escritura = { completar: terminar, cancelar: () => clearInterval(timer) };
    }
    const completar = () => { if (escritura) escritura.completar(); };
    nube.addEventListener('click', completar);
    nube.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); completar(); } });

    const frase = (txt) => `<div class="nube__dice">${api.formatearMensaje(String(txt || ''))}</div>`;
    const rellenar = (txt, c) => String(txt || '').replace(/\{posicion\}/g, c ? c.posicion || '' : '');

    function lectura(c) {
      return `
        ${frase(c.lectura)}
        ${c.mensaje ? `
          <p class="nube__de">${esc(r.deParte || 'Mensaje de Camelia')}</p>
          <div class="nube__msg">${api.formatearMensaje(c.mensaje)}</div>` : ''}`;
    }

    /* ---------- Mazo ---------- */
    function pintarMazo() {
      mesa.innerHTML = `
        <button type="button" class="mazo" data-mazo aria-label="Barajar el mazo">
          <span class="mazo__carta"><span class="tcarta__dorso">${DORSO}</span></span>
          <span class="mazo__carta"><span class="tcarta__dorso">${DORSO}</span></span>
          <span class="mazo__carta"><span class="tcarta__dorso">${DORSO}</span></span>
          <span class="mazo__txt">${esc(r.textoMazo || 'Toca para barajar')}</span>
        </button>`;
      const mazo = mesa.querySelector('[data-mazo]');
      mazo.addEventListener('click', () => {
        if (mazo.classList.contains('is-barajando')) return;
        completar();
        mazo.classList.add('is-barajando');
        sBarajar(sonido());
        decir(frase(D.barajando || 'Mmm… las cartas se están mezclando…'));
        luego(() => {
          estado.barajado = true;
          guardar();
          sRepartir(sonido());
          pintarCartas(true);
          decir(frase(D.mesa));
        }, 1300);
      });
    }

    /* ---------- Las 3 cartas ---------- */
    function pintarCartas(repartiendo) {
      mesa.innerHTML = `
        <div class="tirada${repartiendo ? ' is-repartiendo' : ''}">
          ${cartas.map((c, i) => `
            <div class="tirada__pos" style="--i:${i}">
              <p class="tirada__etq">${ROMANOS[i]} · ${esc(c.posicion || '')}</p>
              <button type="button" class="tcarta" data-carta="${i}" aria-label="Carta ${ROMANOS[i]}: ${esc(c.posicion || '')}">
                <span class="tcarta__giro">
                  <span class="tcarta__cara tcarta__cara--atras"><span class="tcarta__dorso">${DORSO}</span></span>
                  <span class="tcarta__cara tcarta__cara--frente">
                    <span class="tcarta__num">${esc(c.numero || '')}</span>
                    <span class="tcarta__dibujo">${svgCarta(c.dibujo)}</span>
                    <span class="tcarta__nombre">${esc(c.nombre || '')}</span>
                  </span>
                </span>
              </button>
            </div>`).join('')}
        </div>`;
      mesa.querySelectorAll('[data-carta]').forEach((b) => b.addEventListener('click', () => tocarCarta(Number(b.dataset.carta))));
      pintarEstadoCartas();
    }

    function pintarEstadoCartas(resaltar = -1) {
      mesa.querySelectorAll('[data-carta]').forEach((b) => {
        const i = Number(b.dataset.carta);
        const c = cartas[i];
        b.classList.toggle('is-volteada', i < estado.reveladas);
        b.classList.toggle('is-siguiente', i === estado.reveladas);
        b.classList.toggle('is-resaltada', i === resaltar);
        b.setAttribute('aria-label', i < estado.reveladas
          ? `Carta ${ROMANOS[i]}, ${c.posicion}: ${c.numero} ${c.nombre}. Toca para leerla otra vez`
          : `Carta ${ROMANOS[i]}: ${c.posicion}, boca abajo`);
      });
      pintarAcciones();
    }

    function mostrarSignificado(i) {
      const c = cartas[i];
      zonaSig.innerHTML = `
        <p class="tarot__sig-tit">${esc(c.numero || '')} · ${esc(c.nombre || '')} <span>(${esc(c.posicion || '')})</span></p>
        <p class="tarot__sig-txt">${esc(c.significado || '')}</p>`;
      zonaSig.classList.remove('is-nueva');
      void zonaSig.offsetWidth;
      zonaSig.classList.add('is-nueva');
    }

    function tocarCarta(i) {
      if (i < estado.reveladas) {
        // Ya volteada: se resalta y se vuelve a leer
        pintarEstadoCartas(i);
        mostrarSignificado(i);
        decir(lectura(cartas[i]));
        return;
      }
      if (i > estado.reveladas) {
        sNo(sonido());
        const b = mesa.querySelector(`[data-carta="${i}"]`);
        b.classList.remove('is-no');
        void b.offsetWidth;
        b.classList.add('is-no');
        decir(frase(rellenar(D.orden || 'Paciencia, Cherish… primero la carta del {posicion}.', cartas[estado.reveladas])));
        return;
      }
      estado.reveladas = i + 1;
      guardar();
      sVoltear(sonido());
      pintarEstadoCartas(i);
      mostrarSignificado(i);
      decir(lectura(cartas[i]));
      if (estado.reveladas === N) api.lanzarConfeti(40);
    }

    /* ---------- Conclusión ---------- */
    function pintarAcciones() {
      if (estado.reveladas < N || acciones.childElementCount) return;
      acciones.innerHTML = `<button type="button" class="btn btn--ghost tarot__conclusion" data-conclusion>${esc(r.botonConclusion || 'Ver conclusión del oráculo')}</button>`;
      acciones.querySelector('[data-conclusion]').addEventListener('click', () => {
        mesa.querySelectorAll('[data-carta]').forEach((b) => b.classList.remove('is-resaltada'));
        vidente.classList.remove('is-magia');
        void vidente.offsetWidth;
        vidente.classList.add('is-magia');
        sMagia(sonido());
        const primera = !estado.conclusion;
        estado.conclusion = true;
        guardar();
        zonaSig.innerHTML = '';
        decir(frase(D.conclusion));
        if (primera) luego(() => api.lanzarConfeti(90), 500);
      });
    }

    /* ---------- Arranque según lo guardado ---------- */
    if (!estado.barajado) {
      pintarMazo();
      decir(frase(D.inicio));
    } else {
      pintarCartas(false);
      if (estado.conclusion) decir(frase(D.conclusion));
      else if (estado.reveladas >= N) decir(frase(D.todas || D.mesa));
      else decir(frase(D.mesa));
    }
  };
})();
