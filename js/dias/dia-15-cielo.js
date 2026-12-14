/* =====================================================================
   DÍA 15 · El cielo en nuestros días
   - Una luna al centro y un deslizador con 4 fechas: al moverlo, la
     sombra de la luna cambia de fase de forma fluida (time-lapse).
   - 5 estrellas alrededor: al tocarlas se unen en una constelación,
     suena una campanita y sale una tarjeta con un texto.
   - Con las 5 descubiertas aparece "Juntar nuestras lunas": las 4 lunas
     juntas, el mensaje final y un botón que arma un fondo de pantalla
     (1080×1920) y lo descarga.
   - Botón de música ambiental (sintetizada o un MP3 si se pone en audio).
   - El progreso se guarda: cerrar y volver no reinicia nada.
   Fechas, fases y textos en js/regalos.js (día 15).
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

  /* ---------- Textura de la luna (la usan el SVG y el canvas) ----------
     Coordenadas para una luna de radio 80 centrada en (100, 100). */
  const MARES = [
    [80, 78, 24, 17, -20], [113, 70, 17, 12, 15], [122, 101, 19, 15, 0],
    [93, 113, 15, 10, 10], [68, 107, 12, 9, -10], [104, 92, 10, 7, 30]
  ];
  const CRATERES = [
    [131, 136, 7], [86, 141, 5], [141, 84, 4.5], [60, 88, 4], [106, 129, 3.5],
    [118, 50, 4], [72, 58, 3], [151, 113, 3], [97, 88, 2.5], [128, 120, 2.5],
    [62, 128, 3], [145, 140, 2.2], [90, 60, 2]
  ];

  // Posiciones (en %) de las 5 estrellas alrededor de la luna
  const POS_ESTRELLAS = [[16, 20], [82, 15], [90, 62], [52, 90], [9, 70]];

  // Pseudoaleatorio con semilla: el cielo de fondo siempre sale igual
  function azar(semilla) {
    let s = semilla >>> 0;
    return () => {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Forma de la parte iluminada (luna creciente: la luz viene por la derecha)
  function caminoFase(k, cx = 100, cy = 100, R = 80) {
    k = Math.max(0, Math.min(1, k));
    const rx = Math.max(0.01, R * Math.abs(1 - 2 * k));
    const barrido = k < 0.5 ? 0 : 1;
    return `M ${cx} ${cy - R} A ${R} ${R} 0 0 1 ${cx} ${cy + R} A ${rx.toFixed(2)} ${R} 0 0 ${barrido} ${cx} ${cy - R} Z`;
  }

  function svgLuna(id, k) {
    return `
      <svg class="luna" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <radialGradient id="${id}-halo">
            <stop offset="55%" stop-color="#EDE7FF" stop-opacity=".45"/>
            <stop offset="100%" stop-color="#EDE7FF" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="${id}-sup" cx="40%" cy="36%" r="70%">
            <stop offset="0%" stop-color="#FBF8F1"/>
            <stop offset="55%" stop-color="#E6E1D5"/>
            <stop offset="100%" stop-color="#BDB6A6"/>
          </radialGradient>
          <radialGradient id="${id}-cr" cx="45%" cy="40%">
            <stop offset="0%" stop-color="#B9B2A3"/>
            <stop offset="70%" stop-color="#C9C2B3"/>
            <stop offset="100%" stop-color="#EFEBE2"/>
          </radialGradient>
          <radialGradient id="${id}-borde">
            <stop offset="70%" stop-color="#000" stop-opacity="0"/>
            <stop offset="100%" stop-color="#2A2440" stop-opacity=".28"/>
          </radialGradient>
          <filter id="${id}-suave" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="1.6"/>
          </filter>
          <mask id="${id}-mascara">
            <path data-fase fill="#fff" filter="url(#${id}-suave)" d="${caminoFase(k)}"/>
          </mask>
          <g id="${id}-tex">
            <circle cx="100" cy="100" r="80" fill="url(#${id}-sup)"/>
            ${MARES.map(([x, y, rx, ry, rot]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="#A39C8C" opacity=".32"/>`).join('')}
            ${CRATERES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id}-cr)" opacity=".75"/>`).join('')}
            <circle cx="100" cy="100" r="80" fill="url(#${id}-borde)"/>
          </g>
        </defs>
        <circle data-halo cx="100" cy="100" r="99" fill="url(#${id}-halo)" opacity="${(0.2 + 0.8 * k).toFixed(2)}"/>
        <circle cx="100" cy="100" r="80" fill="#1A2133"/>
        <use href="#${id}-tex" xlink:href="#${id}-tex" opacity=".1"/>
        <use href="#${id}-tex" xlink:href="#${id}-tex" mask="url(#${id}-mascara)"/>
      </svg>`;
  }

  /* ---------- Sonidos con Web Audio (sin archivos) ---------- */
  function crearSonido(urlMusica) {
    let ctx = null;
    let musica = null;    // { parar() } de la música sintetizada
    let mp3 = null;
    let sonando = false;

    function contexto() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }

    // Campanita: nota base + un armónico suave que se apagan solos
    const NOTAS = [659.25, 783.99, 880, 987.77, 1174.66];
    function campanita(i) {
      const c = contexto();
      if (!c) return;
      const t = c.currentTime;
      const f = NOTAS[i % NOTAS.length];
      [[f, 0.16], [f * 2, 0.05], [f * 3.01, 0.02]].forEach(([freq, vol]) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = 'sine';
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
        o.connect(g).connect(c.destination);
        o.start(t);
        o.stop(t + 1.9);
      });
    }

    // Música ambiental: un acorde suave que "respira"
    function sintetizar() {
      const c = contexto();
      if (!c) return null;
      const t = c.currentTime;
      const salida = c.createGain();
      salida.gain.setValueAtTime(0.0001, t);
      salida.gain.exponentialRampToValueAtTime(0.06, t + 2.5);
      const filtro = c.createBiquadFilter();
      filtro.type = 'lowpass';
      filtro.frequency.value = 900;
      filtro.connect(salida).connect(c.destination);

      const nodos = [];
      [130.81, 196, 246.94, 329.63, 392].forEach((freq, i) => {
        [-4, 4].forEach((desafine) => {
          const o = c.createOscillator();
          o.type = i % 2 ? 'sine' : 'triangle';
          o.frequency.value = freq;
          o.detune.value = desafine;
          const g = c.createGain();
          g.gain.value = 0.12;
          const lfo = c.createOscillator();
          const lfoG = c.createGain();
          lfo.frequency.value = 0.05 + i * 0.03;
          lfoG.gain.value = 0.08;
          lfo.connect(lfoG).connect(g.gain);
          o.connect(g).connect(filtro);
          o.start(t);
          lfo.start(t);
          nodos.push(o, lfo);
        });
      });
      return {
        parar() {
          const ahora = c.currentTime;
          salida.gain.cancelScheduledValues(ahora);
          salida.gain.setValueAtTime(salida.gain.value || 0.06, ahora);
          salida.gain.exponentialRampToValueAtTime(0.0001, ahora + 1.2);
          nodos.forEach((n) => { try { n.stop(ahora + 1.3); } catch (e) { /* nada */ } });
        }
      };
    }

    function alternar() {
      sonando = !sonando;
      if (urlMusica) {
        if (!mp3) {
          mp3 = new Audio(urlMusica);
          mp3.loop = true;
          mp3.volume = 0.5;
        }
        if (sonando) mp3.play().catch(() => { sonando = false; });
        else mp3.pause();
      } else if (sonando) {
        musica = sintetizar();
        if (!musica) sonando = false;
      } else if (musica) {
        musica.parar();
        musica = null;
      }
      return sonando;
    }

    function cerrar() {
      if (mp3) { mp3.pause(); mp3 = null; }
      if (musica) { musica.parar(); musica = null; }
      sonando = false;
      if (ctx) {
        const c = ctx;
        ctx = null;
        setTimeout(() => c.close().catch(() => {}), 1500);
      }
    }

    return { campanita, alternar, cerrar };
  }

  /* ---------- Fondo de pantalla en canvas (1080×1920) ---------- */
  function pintarLunaCanvas(g, cx, cy, R, k) {
    const s = R / 80;
    // Halo
    const halo = g.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.5);
    halo.addColorStop(0, `rgba(237, 231, 255, ${0.1 + 0.3 * k})`);
    halo.addColorStop(1, 'rgba(237, 231, 255, 0)');
    g.fillStyle = halo;
    g.beginPath();
    g.arc(cx, cy, R * 1.5, 0, Math.PI * 2);
    g.fill();

    const textura = (alfa) => {
      g.save();
      g.globalAlpha = alfa;
      g.translate(cx - 100 * s, cy - 100 * s);
      g.scale(s, s);
      const sup = g.createRadialGradient(92, 84, 0, 100, 100, 80);
      sup.addColorStop(0, '#FBF8F1');
      sup.addColorStop(0.55, '#E6E1D5');
      sup.addColorStop(1, '#BDB6A6');
      g.fillStyle = sup;
      g.beginPath();
      g.arc(100, 100, 80, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(163, 156, 140, .32)';
      MARES.forEach(([x, y, rx, ry, rot]) => {
        g.beginPath();
        g.ellipse(x, y, rx, ry, (rot * Math.PI) / 180, 0, Math.PI * 2);
        g.fill();
      });
      CRATERES.forEach(([x, y, r]) => {
        const cr = g.createRadialGradient(x - r * 0.2, y - r * 0.2, 0, x, y, r);
        cr.addColorStop(0, 'rgba(185, 178, 163, .8)');
        cr.addColorStop(0.7, 'rgba(201, 194, 179, .8)');
        cr.addColorStop(1, 'rgba(239, 235, 226, .8)');
        g.fillStyle = cr;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.fill();
      });
      const borde = g.createRadialGradient(100, 100, 56, 100, 100, 80);
      borde.addColorStop(0, 'rgba(42, 36, 64, 0)');
      borde.addColorStop(1, 'rgba(42, 36, 64, .28)');
      g.fillStyle = borde;
      g.beginPath();
      g.arc(100, 100, 80, 0, Math.PI * 2);
      g.fill();
      g.restore();
    };

    // Lado oscuro (con un poquito de luz de la Tierra)
    g.fillStyle = '#1A2133';
    g.beginPath();
    g.arc(cx, cy, R, 0, Math.PI * 2);
    g.fill();
    textura(0.1);

    // Lado iluminado
    const rx = Math.max(0.01, R * Math.abs(1 - 2 * k));
    g.save();
    g.beginPath();
    g.arc(cx, cy, R, -Math.PI / 2, Math.PI / 2, false);
    g.ellipse(cx, cy, rx, R, 0, Math.PI / 2, -Math.PI / 2, k < 0.5);
    g.closePath();
    g.clip();
    textura(1);
    g.restore();
  }

  async function crearFondo(lunas, firma) {
    const W = 1080;
    const H = 1920;
    const lienzo = document.createElement('canvas');
    lienzo.width = W;
    lienzo.height = H;
    const g = lienzo.getContext('2d');

    try {
      await Promise.all([
        document.fonts.load('700 96px "Dancing Script"'),
        document.fonts.load('500 44px "Quicksand"')
      ]);
    } catch (e) { /* si no carga, usa la fuente de respaldo */ }

    const fondo = g.createLinearGradient(0, 0, 0, H);
    fondo.addColorStop(0, '#060913');
    fondo.addColorStop(1, '#0F172A');
    g.fillStyle = fondo;
    g.fillRect(0, 0, W, H);

    // Brillo lila muy suave arriba
    const neb = g.createRadialGradient(W * 0.7, H * 0.2, 0, W * 0.7, H * 0.2, W * 0.9);
    neb.addColorStop(0, 'rgba(160, 140, 230, .12)');
    neb.addColorStop(1, 'rgba(160, 140, 230, 0)');
    g.fillStyle = neb;
    g.fillRect(0, 0, W, H);

    // Estrellas
    const r = azar(1505);
    for (let i = 0; i < 260; i++) {
      const x = r() * W;
      const y = r() * H;
      const t = r();
      g.fillStyle = `rgba(255, 255, 255, ${0.25 + r() * 0.6})`;
      g.beginPath();
      g.arc(x, y, t < 0.9 ? 1 + r() * 1.6 : 2.6 + r() * 1.4, 0, Math.PI * 2);
      g.fill();
    }

    // Las lunas en columna con su fecha al lado
    const R = 150;
    const arriba = 260;
    const paso = (H - 480 - arriba) / Math.max(1, lunas.length - 1);
    const cx = W * 0.4;
    lunas.forEach((l, i) => {
      const cy = arriba + i * paso;
      pintarLunaCanvas(g, cx, cy, R, l.k);
      g.fillStyle = 'rgba(231, 236, 247, .92)';
      g.font = '500 44px "Quicksand", system-ui, sans-serif';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText(l.corta, cx + R + 60, cy - 14);
      g.fillStyle = 'rgba(203, 184, 255, .75)';
      g.font = '500 30px "Quicksand", system-ui, sans-serif';
      g.fillText(`${Math.round(l.k * 100)}%`, cx + R + 60, cy + 34);
    });

    // Firma
    g.textAlign = 'center';
    g.fillStyle = 'rgba(231, 236, 247, .85)';
    g.font = '700 84px "Dancing Script", cursive';
    g.fillText(firma, W / 2, H - 200);
    g.fillStyle = 'rgba(203, 184, 255, .5)';
    g.fillRect(W / 2 - 60, H - 135, 120, 2);

    return lienzo;
  }

  window.EXPERIENCIAS.cielo = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-cielo`;
    const lunas = (r.lunas || []).map((l) => Object.assign({}, l, { k: Math.max(0, Math.min(1, (Number(l.iluminacion) || 0) / 100)) }));
    if (!lunas.length) lunas.push({ fecha: '', fase: '', subtitulo: '', corta: '', k: 1 });
    const razones = (r.razones || []).slice(0, POS_ESTRELLAS.length);
    const TOTAL = razones.length || POS_ESTRELLAS.length;
    const MAXV = (lunas.length - 1) * 100;

    let estado = api.leer(CLAVE, null);
    if (!estado || !Array.isArray(estado.estrellas)) estado = { estrellas: [], juntadas: false };
    estado.estrellas = estado.estrellas.filter((i) => i >= 0 && i < TOTAL);
    // Hasta qué fecha del deslizador llegó (se avanza de una en una, sin saltarse ninguna)
    estado.alcanzado = Math.max(0, Math.min(lunas.length - 1, Number(estado.alcanzado) || 0));
    const ULTIMA = lunas.length - 1;
    const rellenarAviso = (txt, l) => String(txt || '').replace(/\{fecha\}/g, (l && l.fecha) || '');
    const guardar = () => api.guardar(CLAVE, estado);

    const sonido = crearSonido(r.audio || '');
    const timers = [];
    let raf = 0;
    let urlFondo = '';

    const rnd = azar(15);
    const polvo = Array.from({ length: 46 }, () => {
      const grande = rnd() > 0.85;
      return `<span class="cielo__polvo${grande ? ' cielo__polvo--g' : ''}" style="left:${(rnd() * 100).toFixed(1)}%;top:${(rnd() * 100).toFixed(1)}%;--d:${(rnd() * 5).toFixed(2)}s;--t:${(2.5 + rnd() * 3).toFixed(2)}s"></span>`;
    }).join('');

    api.abrirModal({
      icono: '🌙',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'El cielo en nuestros días',
      variante: 'cielo',
      ancho: 'wide',
      html: `
        <div class="cielo" data-cielo>
          <div class="cielo__polvos" aria-hidden="true">${polvo}</div>
          <button type="button" class="cielo__musica" data-musica aria-pressed="false" aria-label="Activar música">
            <span aria-hidden="true">♪</span>
          </button>
          <div class="cielo__vista" data-vista></div>
        </div>`,
      alCerrar: () => {
        timers.splice(0).forEach(clearTimeout);
        cancelAnimationFrame(raf);
        sonido.cerrar();
        if (urlFondo) URL.revokeObjectURL(urlFondo);
      }
    });

    const cuerpo = api.cuerpo();
    const vista = cuerpo.querySelector('[data-vista]');
    const botonMusica = cuerpo.querySelector('[data-musica]');

    botonMusica.addEventListener('click', () => {
      const on = sonido.alternar();
      botonMusica.classList.toggle('is-on', on);
      botonMusica.setAttribute('aria-pressed', String(on));
      botonMusica.setAttribute('aria-label', on ? 'Silenciar música' : 'Activar música');
    });

    function cambiarVista(pintar) {
      vista.classList.add('is-saliendo');
      timers.push(setTimeout(() => {
        cancelAnimationFrame(raf);
        pintar();
        vista.classList.remove('is-saliendo');
        cuerpo.closest('.modal__dialog').scrollTo({ top: 0, behavior: 'smooth' });
      }, 380));
    }

    /* ================= Vista 1: la luna, el deslizador y las estrellas ================= */
    function vistaCielo() {
      vista.innerHTML = `
        ${r.intro ? `<div class="cielo__intro">${api.formatearMensaje(r.intro)}</div>` : ''}
        <p class="cielo__cuenta" data-cuenta></p>
        <div class="cielo__mapa">
          <svg class="cielo__lineas" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" data-lineas></svg>
          <div class="cielo__luna" data-luna>${svgLuna('luna15', lunas[0].k)}</div>
          ${POS_ESTRELLAS.slice(0, TOTAL).map(([x, y], i) => `
            <button type="button" class="estrella" data-estrella="${i}" style="left:${x}%;top:${y}%;--d:${(i * 0.37).toFixed(2)}s" aria-label="Estrella ${i + 1}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l2.6 7.1 7.4.3-5.8 4.6 2 7.2L12 16.6l-6.2 4.1 2-7.2L2 8.9l7.4-.3z"/></svg>
            </button>`).join('')}
        </div>
        <div class="cielo__info" data-info aria-live="polite">
          <p class="cielo__fecha" data-fecha></p>
          <p class="cielo__fase" data-fase-txt></p>
          <p class="cielo__sub" data-sub></p>
        </div>
        <div class="cielo__slider" style="--n:${lunas.length}">
          <input type="range" min="0" max="${MAXV}" step="1" value="0" data-rango aria-label="Fecha del cielo">
          <div class="cielo__marcas">
            ${lunas.map((l, i) => `<button type="button" class="cielo__marca" data-marca="${i}" style="--p:${lunas.length > 1 ? (i / (lunas.length - 1)) * 100 : 50}%"><span>${esc(l.marca || l.corta || l.fecha)}</span></button>`).join('')}
          </div>
        </div>
        <p class="cielo__aviso" data-aviso aria-live="polite"></p>
        <div class="cielo__razon" data-razon hidden></div>
        <div class="cielo__final" data-zona-final></div>`;

      const fase = vista.querySelector('[data-fase-txt]');
      const info = vista.querySelector('[data-info]');
      const rango = vista.querySelector('[data-rango]');
      const lineas = vista.querySelector('[data-lineas]');
      const razon = vista.querySelector('[data-razon]');
      const cuenta = vista.querySelector('[data-cuenta]');
      const zonaFinal = vista.querySelector('[data-zona-final]');
      const svg = vista.querySelector('[data-luna] svg');
      const pathFase = svg.querySelector('[data-fase]');
      const halo = svg.querySelector('[data-halo]');

      /* ----- Fase de la luna: el dibujo persigue el valor del deslizador ----- */
      const kEn = (v) => {
        const p = Math.max(0, Math.min(lunas.length - 1, v / 100));
        const a = Math.floor(p);
        const b = Math.min(lunas.length - 1, a + 1);
        return lunas[a].k + (lunas[b].k - lunas[a].k) * (p - a);
      };
      let kVisto = lunas[0].k;
      let indice = -1;
      let animando = null;

      function dibujar() {
        const objetivo = kEn(Number(rango.value));
        kVisto += (objetivo - kVisto) * 0.18;
        if (Math.abs(objetivo - kVisto) < 0.001) kVisto = objetivo;
        pathFase.setAttribute('d', caminoFase(kVisto));
        halo.setAttribute('opacity', (0.2 + 0.8 * kVisto).toFixed(3));
        if (kVisto !== objetivo || animando) raf = requestAnimationFrame(dibujar);
        else raf = 0;
      }
      const redibujar = () => { if (!raf) raf = requestAnimationFrame(dibujar); };

      function mostrarTexto(i) {
        if (i === indice) return;
        const primera = indice === -1;
        indice = i;
        const l = lunas[i];
        const poner = () => {
          vista.querySelector('[data-fecha]').textContent = l.fecha || '';
          fase.textContent = l.fase || '';
          vista.querySelector('[data-sub]').textContent = l.subtitulo || '';
          info.classList.remove('is-cambiando');
        };
        vista.querySelectorAll('[data-marca]').forEach((m, j) => m.classList.toggle('is-activa', j === i));
        if (primera) { poner(); return; }
        info.classList.add('is-cambiando');
        timers.push(setTimeout(() => { if (indice === i) poner(); else info.classList.remove('is-cambiando'); }, 180));
      }

      /* ----- Avanzar de fecha en fecha: no se puede saltar ninguna ----- */
      const aviso = vista.querySelector('[data-aviso]');
      const limite = () => Math.min(MAXV, (estado.alcanzado + 1) * 100);

      function avisar() {
        const sig = lunas[Math.min(ULTIMA, estado.alcanzado + 1)];
        aviso.textContent = rellenarAviso(r.avisoOrden || 'una fecha a la vez osiosi, primero pasa por el {fecha}', sig);
        aviso.classList.remove('is-sacude');
        void aviso.offsetWidth;
        aviso.classList.add('is-sacude');
      }

      function pintarMarcas() {
        vista.querySelectorAll('[data-marca]').forEach((m, j) => {
          m.classList.toggle('is-bloqueada', j > estado.alcanzado + 1);
          m.classList.toggle('is-visitada', j <= estado.alcanzado);
        });
      }

      function llegar(i) {
        if (i <= estado.alcanzado) return;
        estado.alcanzado = i;
        guardar();
        aviso.textContent = '';
        pintarMarcas();
        pintarBotonFinal();
      }

      function pintarSlider() {
        if (Number(rango.value) > limite()) {
          rango.value = String(limite());
          avisar();
        }
        const v = Number(rango.value);
        rango.style.setProperty('--pct', `${MAXV ? (v / MAXV) * 100 : 0}%`);
        mostrarTexto(Math.round(v / 100));
        redibujar();
      }

      // "Snap": se desliza solito hasta la fecha más cercana
      function irA(destino) {
        const desde = Number(rango.value);
        const inicio = performance.now();
        const dur = 420 + Math.abs(destino - desde) * 1.2;
        animando = true;
        const paso = (t) => {
          const x = Math.min(1, (t - inicio) / dur);
          const e = 1 - Math.pow(1 - x, 3);
          rango.value = String(Math.round(desde + (destino - desde) * e));
          pintarSlider();
          if (x < 1) requestAnimationFrame(paso);
          else { animando = null; redibujar(); llegar(Math.round(destino / 100)); }
        };
        requestAnimationFrame(paso);
      }

      rango.addEventListener('input', pintarSlider);
      rango.addEventListener('change', () => irA(Math.round(Number(rango.value) / 100) * 100));
      vista.querySelectorAll('[data-marca]').forEach((m) => {
        m.addEventListener('click', () => {
          const i = Number(m.dataset.marca);
          if (i > estado.alcanzado + 1) { avisar(); return; }
          irA(i * 100);
        });
      });

      /* ----- Estrellas y constelación ----- */
      function pintarLineas(animarUltima) {
        const pts = estado.estrellas.map((i) => POS_ESTRELLAS[i]);
        lineas.innerHTML = pts.slice(1).map((p, j) => {
          const a = pts[j];
          const largo = Math.hypot(p[0] - a[0], p[1] - a[1]).toFixed(1);
          const nueva = animarUltima && j === pts.length - 2;
          return `<line x1="${a[0]}" y1="${a[1]}" x2="${p[0]}" y2="${p[1]}"${nueva ? ` class="is-nueva" style="--l:${largo}"` : ''}/>`;
        }).join('');
      }

      function pintarEstrellas() {
        vista.querySelectorAll('[data-estrella]').forEach((b) => {
          const i = Number(b.dataset.estrella);
          const hecha = estado.estrellas.includes(i);
          b.classList.toggle('is-descubierta', hecha);
          b.setAttribute('aria-label', `Estrella ${i + 1}${hecha ? ' (descubierta)' : ''}`);
        });
        cuenta.innerHTML = `Estrellas descubiertas: <b>${estado.estrellas.length} / ${TOTAL}</b>`;
        pintarBotonFinal();
      }

      function mostrarRazon(i) {
        const n = estado.estrellas.indexOf(i) + 1;
        razon.hidden = false;
        razon.classList.remove('is-entrando');
        void razon.offsetWidth;
        razon.classList.add('is-entrando');
        razon.innerHTML = `
          <button type="button" class="cielo__razon-x" data-cerrar-razon aria-label="Cerrar">×</button>
          <p class="cielo__razon-n">✦ Razón ${n} de ${TOTAL}</p>
          <div class="cielo__razon-txt">${api.formatearMensaje(razones[i] || '')}</div>`;
        razon.querySelector('[data-cerrar-razon]').addEventListener('click', () => { razon.hidden = true; });
      }

      vista.querySelectorAll('[data-estrella]').forEach((b) => {
        b.addEventListener('click', () => {
          const i = Number(b.dataset.estrella);
          const nueva = !estado.estrellas.includes(i);
          sonido.campanita(nueva ? estado.estrellas.length : i);
          if (nueva) {
            estado.estrellas.push(i);
            guardar();
            pintarLineas(true);
            b.classList.add('is-chispa');
            timers.push(setTimeout(() => b.classList.remove('is-chispa'), 700));
          }
          pintarEstrellas();
          mostrarRazon(i);
        });
      });

      // "Juntar nuestras lunas" sale con las 5 estrellas y después de llegar a la última fecha
      let pistaActual = null;
      function pintarBotonFinal() {
        const faltanEstrellas = TOTAL - estado.estrellas.length;
        const llegoAlFinal = estado.alcanzado >= ULTIMA;
        if (faltanEstrellas > 0 || !llegoAlFinal) {
          let pista = '';
          if (faltanEstrellas <= 0) pista = rellenarAviso(r.pistaFecha || 'ya tienes las 5 estrellas!! ahora viaja con la rayita hasta el {fecha}', lunas[ULTIMA]);
          else if (llegoAlFinal) pista = (r.pistaEstrellas || 'te faltan {n} estrellas por descubrir ✨').replace(/\{n\}/g, String(faltanEstrellas));
          if (pista !== pistaActual) {
            pistaActual = pista;
            zonaFinal.innerHTML = pista ? `<p class="cielo__pista">${esc(pista)}</p>` : '';
          }
          return;
        }
        if (pistaActual === 'listo') return;
        pistaActual = 'listo';
        zonaFinal.innerHTML = `
          <button type="button" class="btn btn--primary cielo__juntar" data-juntar>${esc(r.botonJuntar || 'Juntar nuestras lunas')}</button>`;
        zonaFinal.querySelector('[data-juntar]').addEventListener('click', () => {
          estado.juntadas = true;
          guardar();
          cambiarVista(() => vistaLunas(true));
        });
      }

      pintarMarcas();
      pintarLineas(false);
      pintarEstrellas();
      pintarSlider();
    }

    /* ================= Vista 2: las 4 lunas juntas ================= */
    function vistaLunas(recien) {
      const tarjeta = (l, i) => `
        <figure class="lunita" style="--i:${i}">
          <div class="lunita__dibujo">${svgLuna(`lunita15-${i}`, l.k)}</div>
          <figcaption>
            <b>${esc(l.corta || l.fecha)}</b>
            <span>${esc(l.fase || '')}</span>
            <small>${esc(l.subtitulo || '')}</small>
          </figcaption>
        </figure>`;
      const gemelas = lunas.slice(0, 2);
      const resto = lunas.slice(2);
      vista.innerHTML = `
        <div class="lunas">
          ${gemelas.length === 2 ? `
            <div class="lunas__gemelas">
              <p class="lunas__etiqueta">${esc(r.etiquetaGemelas || 'casi la misma luna')}</p>
              <div class="lunas__fila">${gemelas.map(tarjeta).join('')}</div>
            </div>` : gemelas.map(tarjeta).join('')}
          <div class="lunas__fila">${resto.map((l, j) => tarjeta(l, j + 2)).join('')}</div>
        </div>
        <div class="cielo__mensaje">${api.formatearMensaje(r.mensajeFinal || '')}</div>
        <div class="cielo__acciones">
          <button type="button" class="btn btn--primary cielo__guardar" data-fondo>${esc(r.botonFondo || 'Guardar nuestro cielo (Fondo de pantalla)')}</button>
          <button type="button" class="cielo__volver" data-volver>← ver las estrellas otra vez</button>
        </div>
        <div class="cielo__preview" data-preview></div>`;

      if (recien) api.lanzarConfeti(70);

      vista.querySelector('[data-volver]').addEventListener('click', () => cambiarVista(vistaCielo));
      const boton = vista.querySelector('[data-fondo]');
      const preview = vista.querySelector('[data-preview]');
      boton.addEventListener('click', async () => {
        if (boton.disabled) return;
        boton.disabled = true;
        const texto = boton.textContent;
        boton.textContent = 'Pintando el cielo…';
        try {
          const lienzo = await crearFondo(lunas, r.firma || 'Camelia & Cherish');
          const blob = await new Promise((ok) => lienzo.toBlob(ok, 'image/png'));
          if (!blob) throw new Error('sin imagen');
          if (urlFondo) URL.revokeObjectURL(urlFondo);
          urlFondo = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = urlFondo;
          a.download = r.archivoFondo || 'nuestro-cielo.png';
          document.body.appendChild(a);
          a.click();
          a.remove();
          preview.innerHTML = `
            <img src="${urlFondo}" alt="Fondo de pantalla con nuestras 4 lunas">
            <p>¿no se descargó? mantén presionada la imagen y dale a "guardar" 📲</p>`;
        } catch (e) {
          preview.innerHTML = '<p>uy, no se pudo pintar el cielo :\'v intenta otra vez</p>';
        }
        boton.textContent = texto;
        boton.disabled = false;
      });
    }

    if (estado.juntadas && estado.estrellas.length >= TOTAL) vistaLunas();
    else vistaCielo();
  };
})();
