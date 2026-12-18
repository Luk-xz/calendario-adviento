/* =====================================================================
   DÍA 19 · Nota de voz en un cassette noventero
   - Un cassette dibujado (SVG) con su etiqueta escrita a mano. Al darle
     play los carretes giran y la cinta pasa del carrete izquierdo al
     derecho según avanza el audio (como uno de verdad).
   - Botones de walkman: retroceder 10 s, play/pausa, stop (rebobina) y
     adelantar 10 s, más una barrita para moverse.
   - Si falta el archivo de audio, lo avisa.
   Audio y textos en js/regalos.js (día 19). Audio en assets/regalos/dia-19/.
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
  const R_MIN = 9;   // carrete vacío
  const R_MAX = 21;  // carrete lleno

  const ICONO = {
    atras: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 6v12l-8-6zM20 6v12l-8-6z" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
    pausa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/></svg>',
    stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/></svg>',
    adelante: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6v12l8-6zM13 6v12l8-6z" fill="currentColor"/></svg>'
  };

  const carrete = (cx) => `
    <g class="cas__carrete" style="transform-origin:${cx}px 62px">
      <circle cx="${cx}" cy="62" r="8" fill="#fff"/>
      <g stroke="${INK}" stroke-width="2.2" stroke-linecap="round">
        <path d="M${cx} 55.5 v3 M${cx} 65.5 v3 M${cx - 6.5} 62 h3 M${cx + 3.5} 62 h3"/>
      </g>
      <circle cx="${cx}" cy="62" r="2.4" fill="${INK}"/>
    </g>`;

  const reloj = (s) => {
    if (!isFinite(s) || s < 0) s = 0;
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  };

  window.EXPERIENCIAS.cassette = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const audio = new Audio();
    audio.preload = 'auto';
    audio.src = r.audio || '';

    api.abrirModal({
      icono: '📼',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Una nota de voz',
      variante: 'reward',
      ancho: 'wide',
      html: `
        <div class="cas">
          ${r.intro ? `<div class="cas__intro">${api.formatearMensaje(r.intro)}</div>` : ''}
          <div class="cas__walkman">
            <svg class="cas__svg" viewBox="0 0 200 128" role="img" aria-label="Cassette: ${esc(r.etiqueta || 'nota de voz')}">
              <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
                <rect x="4" y="4" width="192" height="120" rx="12" fill="#B9A6E3"/>
                <rect x="16" y="14" width="168" height="76" rx="6" fill="#FFF7F5"/>
                <rect x="16" y="14" width="168" height="14" rx="6" fill="#DE5B7B" stroke="none"/>
                <rect x="16" y="24" width="168" height="5" fill="#F2C94C" stroke="none"/>
                <rect x="16" y="14" width="168" height="76" rx="6" fill="none"/>
                <rect x="50" y="46" width="100" height="32" rx="16" fill="#4A3A5C"/>
              </g>
              <clipPath id="casVentana"><rect x="51.5" y="47.5" width="97" height="29" rx="14.5"/></clipPath>
              <g clip-path="url(#casVentana)">
                <circle class="cas__cinta" data-cinta="i" cx="72" cy="62" r="${R_MAX}" fill="#6B4E3D"/>
                <circle class="cas__cinta" data-cinta="d" cx="128" cy="62" r="${R_MIN}" fill="#6B4E3D"/>
              </g>
              ${carrete(72)}
              ${carrete(128)}
              <text x="100" y="42" text-anchor="middle" class="cas__etiqueta">${esc(r.etiqueta || 'Para ti ♡')}</text>
              <text x="24" y="86" class="cas__lado">${esc(r.lado || 'A')}</text>
              <text x="176" y="86" text-anchor="end" class="cas__min">${esc(r.marca || '90 MIN')}</text>
              <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
                <path d="M44 124 l8 -22 h96 l8 22" fill="#D9CCF2"/>
              </g>
              <g fill="${INK}">
                <circle cx="70" cy="114" r="4"/><circle cx="130" cy="114" r="4"/>
                <circle cx="12" cy="12" r="2.6"/><circle cx="188" cy="12" r="2.6"/>
                <circle cx="12" cy="116" r="2.6"/><circle cx="188" cy="116" r="2.6"/>
              </g>
            </svg>
            <div class="cas__tiempo"><span data-actual>0:00</span><input type="range" class="cas__barra" min="0" max="100" step="0.1" value="0" aria-label="Avanzar o retroceder la nota de voz" data-barra><span data-total>0:00</span></div>
            <div class="cas__botones">
              <button type="button" class="cas__btn" data-accion="atras" aria-label="Retroceder 10 segundos">${ICONO.atras}</button>
              <button type="button" class="cas__btn cas__btn--play" data-accion="play" aria-label="Reproducir">${ICONO.play}</button>
              <button type="button" class="cas__btn" data-accion="stop" aria-label="Detener y rebobinar">${ICONO.stop}</button>
              <button type="button" class="cas__btn" data-accion="adelante" aria-label="Adelantar 10 segundos">${ICONO.adelante}</button>
            </div>
          </div>
          <p class="cas__error" data-error hidden>${esc(r.sinAudio || 'La nota de voz todavía se está grabando… vuelve en un ratito')}</p>
          ${r.nota ? `<p class="modal__hint">${esc(r.nota)}</p>` : ''}
        </div>
        <div class="modal__actions">
          <button type="button" class="btn btn--primary" data-close>Cerrar 💗</button>
        </div>`,
      alCerrar: () => { audio.pause(); audio.removeAttribute('src'); audio.load(); }
    });

    const cuerpo = api.cuerpo();
    const raiz = cuerpo.querySelector('.cas');
    const btnPlay = cuerpo.querySelector('[data-accion="play"]');
    const barra = cuerpo.querySelector('[data-barra]');
    const txtActual = cuerpo.querySelector('[data-actual]');
    const txtTotal = cuerpo.querySelector('[data-total]');
    const cintaI = cuerpo.querySelector('[data-cinta="i"]');
    const cintaD = cuerpo.querySelector('[data-cinta="d"]');
    let arrastrando = false;

    const duracion = () => (isFinite(audio.duration) ? audio.duration : 0);

    function pintar() {
      const d = duracion();
      const t = audio.currentTime || 0;
      const p = d ? Math.min(1, t / d) : 0;
      // La cinta pasa de un carrete al otro (área constante, como una de verdad)
      const area = R_MAX * R_MAX - R_MIN * R_MIN;
      cintaI.setAttribute('r', Math.sqrt(R_MIN * R_MIN + area * (1 - p)).toFixed(2));
      cintaD.setAttribute('r', Math.sqrt(R_MIN * R_MIN + area * p).toFixed(2));
      txtActual.textContent = reloj(t);
      if (!arrastrando) barra.value = String(p * 100);
    }

    function pintarPlay() {
      const sonando = !audio.paused;
      raiz.classList.toggle('is-playing', sonando);
      btnPlay.innerHTML = sonando ? ICONO.pausa : ICONO.play;
      btnPlay.setAttribute('aria-label', sonando ? 'Pausar' : 'Reproducir');
    }

    const irA = (t) => {
      const d = duracion();
      if (!d) return;
      audio.currentTime = Math.min(Math.max(t, 0), d - 0.05);
      pintar();
    };

    cuerpo.querySelector('.cas__botones').addEventListener('click', (e) => {
      const b = e.target.closest('[data-accion]');
      if (!b) return;
      b.classList.remove('is-clack');
      void b.offsetWidth;
      b.classList.add('is-clack');
      const a = b.dataset.accion;
      if (a === 'play') {
        if (audio.paused) audio.play().catch(() => {});
        else audio.pause();
      } else if (a === 'stop') {
        audio.pause();
        irA(0);
      } else if (a === 'atras') {
        irA(audio.currentTime - 10);
      } else if (a === 'adelante') {
        irA(audio.currentTime + 10);
      }
    });

    barra.addEventListener('input', () => {
      arrastrando = true;
      const d = duracion();
      if (d) txtActual.textContent = reloj((Number(barra.value) / 100) * d);
    });
    barra.addEventListener('change', () => {
      arrastrando = false;
      irA((Number(barra.value) / 100) * duracion());
    });

    audio.addEventListener('loadedmetadata', () => { txtTotal.textContent = reloj(audio.duration); pintar(); });
    audio.addEventListener('timeupdate', pintar);
    audio.addEventListener('play', pintarPlay);
    audio.addEventListener('pause', pintarPlay);
    audio.addEventListener('ended', () => { pintarPlay(); pintar(); });
    audio.addEventListener('error', () => {
      if (!audio.getAttribute('src')) return;
      cuerpo.querySelector('[data-error]').hidden = false;
      raiz.classList.add('is-sin-audio');
    });
    if (!r.audio) {
      cuerpo.querySelector('[data-error]').hidden = false;
      raiz.classList.add('is-sin-audio');
    }
    pintar();
  };
})();
