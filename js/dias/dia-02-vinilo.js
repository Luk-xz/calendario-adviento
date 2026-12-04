/* =====================================================================
   DÍA 2 · Canción en vinilo
   Disco que gira con la música. No suena hasta tocar play o el disco.
   Se puede arrastrar (girar) para
   adelantar o retroceder, usar la barra o los botones de ±10 s.
   Letra sincronizada debajo (toca una línea para saltar ahí).
   Canción, letra y mensaje se editan en js/regalos.js (día 2).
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

  const GRADOS_POR_SEGUNDO = 90; // una vuelta del disco = 4 segundos de canción

  const ICONO = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
    pausa: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1.2" fill="currentColor"/><rect x="13.5" y="5.5" width="4" height="13" rx="1.2" fill="currentColor"/></svg>',
    atras: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 6 4 12l7 6zM20 6l-7 6 7 6z" fill="currentColor"/></svg>',
    adelante: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m13 6 7 6-7 6zM4 6l7 6-7 6z" fill="currentColor"/></svg>'
  };

  const reloj = (s) => {
    if (!isFinite(s) || s < 0) s = 0;
    const m = Math.floor(s / 60);
    return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  };

  window.EXPERIENCIAS.vinilo = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const c = r.cancion || {};
    const letra = (r.letra || []).slice().sort((a, b) => a[0] - b[0]);

    const portada = c.portada ? ` style="background-image:url('${esc(c.portada)}')"` : '';

    api.abrirModal({
      icono: '🎶',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Una canción para ti',
      variante: 'reward',
      ancho: 'wide',
      html: `
        <div class="vinyl">
          <div class="vinyl__deck">
            <div class="vinyl__disc" tabindex="0" role="slider"
                 aria-label="Disco: gíralo para adelantar o retroceder la canción"
                 aria-valuemin="0" aria-valuemax="0" aria-valuenow="0">
              <div class="vinyl__label${c.portada ? ' has-cover' : ''}"${portada}>
                <span>${esc(c.titulo || '')}</span>
                <small>${esc(c.artista || '')}</small>
              </div>
              <span class="vinyl__hole"></span>
            </div>
            <span class="vinyl__shine" aria-hidden="true"></span>
            <span class="vinyl__arm" aria-hidden="true"></span>
          </div>

          <div>
            <p class="vinyl__song">${esc(c.titulo || '')}</p>
            <p class="vinyl__artist">${esc(c.artista || '')}</p>
          </div>

          <div class="vinyl__progress">
            <span data-actual>0:00</span>
            <input class="vinyl__range" type="range" min="0" max="1000" step="1" value="0" aria-label="Posición de la canción">
            <span data-total>0:00</span>
          </div>

          <div class="vinyl__controls">
            <button type="button" class="vinyl__btn" data-accion="atras" aria-label="Retroceder 10 segundos">${ICONO.atras}</button>
            <button type="button" class="vinyl__btn vinyl__play" data-accion="play" aria-label="Reproducir">${ICONO.play}</button>
            <button type="button" class="vinyl__btn" data-accion="adelante" aria-label="Adelantar 10 segundos">${ICONO.adelante}</button>
          </div>

          <p class="vinyl__hint">💿 Gira el disco con el dedo (o el mouse) para adelantar o retroceder</p>
          <p class="vinyl__error" hidden>No encuentro la canción!! Coloca el archivo en <code>${esc(c.audio || '')}</code></p>

          ${letra.length ? `<div class="vinyl__lyrics">${letra
            .map(([t, linea], i) => `<p class="vinyl__line" data-i="${i}" data-t="${Number(t) || 0}">${esc(linea)}</p>`)
            .join('')}</div>` : ''}

          <div class="gift-msg">${api.formatearMensaje(r.mensaje)}</div>
        </div>`,
      alCerrar: limpiar
    });

    const cuerpo = api.cuerpo();
    const raiz = cuerpo.querySelector('.vinyl');
    const disco = cuerpo.querySelector('.vinyl__disc');
    const rango = cuerpo.querySelector('.vinyl__range');
    const btnPlay = cuerpo.querySelector('[data-accion="play"]');
    const txtActual = cuerpo.querySelector('[data-actual]');
    const txtTotal = cuerpo.querySelector('[data-total]');
    const cajaLetra = cuerpo.querySelector('.vinyl__lyrics');
    const lineas = cajaLetra ? Array.from(cajaLetra.querySelectorAll('.vinyl__line')) : [];

    const audio = new Audio();
    audio.preload = 'auto'; // carga completa: duración exacta y adelantar más fluido
    audio.src = c.audio || '';

    let raf = null;
    let girando = false;
    let usandoRango = false;
    let anguloPrevio = 0;
    let anguloExtra = 0;
    let lineaActual = -1;
    let sonabaAntes = false;
    let giroTotal = 0;

    const duracion = () => (isFinite(audio.duration) ? audio.duration : 0);
    const irA = (t) => {
      const d = duracion();
      if (!d) return;
      audio.currentTime = Math.min(Math.max(t, 0), d - 0.05);
      pintar();
    };

    function pintarPlay() {
      const sonando = !audio.paused;
      raiz.classList.toggle('is-playing', sonando);
      btnPlay.innerHTML = sonando ? ICONO.pausa : ICONO.play;
      btnPlay.setAttribute('aria-label', sonando ? 'Pausar' : 'Reproducir');
    }

    function alternar() {
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
    }

    function actualizarLetra(t) {
      if (!lineas.length) return;
      let idx = -1;
      for (let i = 0; i < lineas.length; i++) {
        if (Number(lineas[i].dataset.t) <= t) idx = i;
        else break;
      }
      if (idx === lineaActual) return;
      if (lineaActual >= 0) lineas[lineaActual].classList.remove('is-current');
      lineaActual = idx;
      if (idx >= 0) {
        const el = lineas[idx];
        el.classList.add('is-current');
        cajaLetra.scrollTop = el.offsetTop - cajaLetra.clientHeight / 2 + el.clientHeight / 2;
      }
    }

    function pintar() {
      const t = audio.currentTime || 0;
      const d = duracion();
      disco.style.transform = `rotate(${t * GRADOS_POR_SEGUNDO + anguloExtra}deg)`;
      txtActual.textContent = reloj(t);
      if (d && !usandoRango) rango.value = String(Math.round((t / d) * 1000));
      disco.setAttribute('aria-valuenow', String(Math.floor(t)));
      actualizarLetra(t);
    }

    function bucle() {
      pintar();
      raf = requestAnimationFrame(bucle);
    }

    /* ---------- Arrastrar el disco ---------- */
    const anguloPuntero = (e) => {
      const rect = disco.getBoundingClientRect();
      return Math.atan2(e.clientY - (rect.top + rect.height / 2), e.clientX - (rect.left + rect.width / 2)) * 180 / Math.PI;
    };

    disco.addEventListener('pointerdown', (e) => {
      girando = true;
      giroTotal = 0;
      sonabaAntes = !audio.paused;
      audio.pause();
      anguloPrevio = anguloPuntero(e);
      disco.setPointerCapture(e.pointerId);
      raiz.classList.add('is-scratching');
    });
    disco.addEventListener('pointermove', (e) => {
      if (!girando) return;
      const a = anguloPuntero(e);
      let delta = a - anguloPrevio;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      anguloPrevio = a;
      giroTotal += Math.abs(delta);
      if (duracion()) irA(audio.currentTime + delta / GRADOS_POR_SEGUNDO);
      else { anguloExtra += delta; pintar(); } // sin canción cargada, al menos gira
    });
    const soltar = () => {
      if (!girando) return;
      girando = false;
      raiz.classList.remove('is-scratching');
      // Toque sin girar = play/pausa; si se giró, sigue como estaba
      const fueToque = giroTotal < 4;
      const debeSonar = fueToque ? !sonabaAntes : sonabaAntes;
      if (debeSonar) audio.play().catch(() => {});
    };
    disco.addEventListener('pointerup', soltar);
    disco.addEventListener('pointercancel', soltar);

    disco.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); irA(audio.currentTime + 5); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); irA(audio.currentTime - 5); }
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); alternar(); }
    });

    /* ---------- Barra y botones ---------- */
    rango.addEventListener('pointerdown', () => { usandoRango = true; });
    rango.addEventListener('input', () => {
      usandoRango = true;
      irA((Number(rango.value) / 1000) * duracion());
    });
    rango.addEventListener('change', () => { usandoRango = false; });
    rango.addEventListener('pointerup', () => { usandoRango = false; });

    cuerpo.querySelector('.vinyl__controls').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-accion]');
      if (!btn) return;
      if (btn.dataset.accion === 'play') alternar();
      if (btn.dataset.accion === 'atras') irA(audio.currentTime - 10);
      if (btn.dataset.accion === 'adelante') irA(audio.currentTime + 10);
    });

    lineas.forEach((el) => el.addEventListener('click', () => {
      irA(Number(el.dataset.t));
      if (audio.paused) audio.play().catch(() => {});
    }));

    /* ---------- Audio ---------- */
    audio.addEventListener('loadedmetadata', () => {
      txtTotal.textContent = reloj(audio.duration);
      disco.setAttribute('aria-valuemax', String(Math.floor(audio.duration)));
    });
    audio.addEventListener('timeupdate', pintar);
    audio.addEventListener('play', pintarPlay);
    audio.addEventListener('pause', pintarPlay);
    audio.addEventListener('ended', pintarPlay);
    audio.addEventListener('error', () => {
      if (!c.audio) return;
      cuerpo.querySelector('.vinyl__error').hidden = false;
    });

    function limpiar() {
      cancelAnimationFrame(raf);
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }

    raf = requestAnimationFrame(bucle);
    // No empieza sola: suena al tocar el botón de play o el disco
  };
})();
