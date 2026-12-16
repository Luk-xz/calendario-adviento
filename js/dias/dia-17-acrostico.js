/* =====================================================================
   DÍA 17 · Un acróstico con su apodo
   - Una hoja con las letras del apodo en columna. Se tocan EN ORDEN y
     cada una "escribe" su verso con una campanita.
   - Con todas las letras, la palabra completa brilla y aparece un botón
     para ver el acróstico escrito a mano (una foto con la letra de Luk).
   - El progreso se guarda: cerrar y volver no reinicia nada.
   Versos, firma y foto en js/regalos.js (día 17).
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

  // Sin tildes y en mayúsculas, para comparar la letra con el inicio del verso
  const base = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();

  /* ---------- Sonidos (sin archivos) ---------- */
  function crearAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      return AC ? new AC() : null;
    } catch (e) {
      return null;
    }
  }
  function tono(ac, frec, dur, vol, retraso = 0) {
    if (!ac) return;
    try {
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + 0.01 + retraso;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = 'sine';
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
  // Una nota más aguda por cada letra (escala pentatónica)
  const NOTAS = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5];
  const sLetra = (ac, i) => { const f = NOTAS[i % NOTAS.length]; tono(ac, f, 1.1, 0.12); tono(ac, f * 2, 0.8, 0.03, 0.02); };
  const sFinal = (ac) => [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tono(ac, f, 1.4, 0.08, i * 0.12));
  const sNo = (ac) => tono(ac, 260, 0.2, 0.05);

  window.EXPERIENCIAS.acrostico = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-acrostico`;
    const palabra = String(r.palabra || 'CHERISH').toUpperCase();
    const letras = palabra.split('');
    const versos = r.versos || [];

    // Si el verso empieza con su letra, la letra grande la reemplaza ("C" + "ada noche…")
    const resto = (verso, letra) => {
      const v = String(verso || '').trim();
      return base(v.charAt(0)) === base(letra) ? v.slice(1) : ` ${v}`;
    };

    let estado = api.leer(CLAVE, null);
    if (!estado || typeof estado !== 'object') estado = { reveladas: 0, vioFoto: false };
    estado.reveladas = Math.max(0, Math.min(letras.length, Number(estado.reveladas) || 0));
    const guardar = () => api.guardar(CLAVE, estado);

    let ac = null;
    const sonido = () => { if (!ac) ac = crearAudio(); return ac; };
    const timers = new Set();
    const luego = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };

    api.abrirModal({
      icono: '📝',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Un acróstico para ti',
      variante: 'reward',
      ancho: 'wide',
      html: `
        <div class="acro" data-escena>
          ${r.intro ? `<div class="acro__intro">${api.formatearMensaje(r.intro)}</div>` : ''}
          <article class="acro__hoja" data-hoja>
            <span class="acro__cinta" aria-hidden="true"></span>
            ${r.encabezado ? `<p class="acro__para">${esc(r.encabezado)}</p>` : ''}
            <ol class="acro__lista">
              ${letras.map((l, i) => `
                <li class="acro__fila" style="--i:${i}">
                  <button type="button" class="acro__letra" data-letra="${i}" aria-label="Letra ${esc(l)}">${esc(l)}</button>
                  <span class="acro__verso" data-verso="${i}">${esc(resto(versos[i], l))}</span>
                </li>`).join('')}
            </ol>
            ${r.firma ? `<p class="acro__firma" data-firma>${esc(r.firma)}</p>` : ''}
          </article>
          <p class="acro__pista" data-pista aria-live="polite"></p>
          <div class="acro__final" data-final></div>
        </div>`,
      alCerrar: () => {
        timers.forEach(clearTimeout);
        timers.clear();
        if (ac) { try { ac.close(); } catch (e) { /* nada */ } }
      }
    });

    const raiz = api.cuerpo().querySelector('[data-escena]');
    const hoja = raiz.querySelector('[data-hoja]');
    const pista = raiz.querySelector('[data-pista]');
    const zonaFinal = raiz.querySelector('[data-final]');
    const completo = () => estado.reveladas >= letras.length;

    function pintar() {
      raiz.querySelectorAll('[data-letra]').forEach((b) => {
        const i = Number(b.dataset.letra);
        const hecha = i < estado.reveladas;
        b.classList.toggle('is-encendida', hecha);
        b.classList.toggle('is-siguiente', i === estado.reveladas);
        b.closest('.acro__fila').classList.toggle('is-escrita', hecha);
        b.setAttribute('aria-label', hecha ? `${letras[i]}: ${versos[i] || ''}` : `Letra ${letras[i]}, toca para escribir su verso`);
      });
      hoja.classList.toggle('is-completa', completo());
      if (!completo()) {
        pista.textContent = estado.reveladas === 0
          ? (r.pistaInicio || 'Toca la primera letra')
          : (r.pistaSigue || 'Ahora la siguiente letra');
      } else {
        pista.textContent = '';
      }
    }

    raiz.querySelectorAll('[data-letra]').forEach((b) => {
      b.addEventListener('click', () => {
        const i = Number(b.dataset.letra);
        if (i < estado.reveladas) {
          // Ya escrita: un brillito y suena otra vez
          b.classList.remove('is-brillo');
          void b.offsetWidth;
          b.classList.add('is-brillo');
          sLetra(sonido(), i);
          return;
        }
        if (i > estado.reveladas) {
          sNo(sonido());
          b.classList.remove('is-no');
          void b.offsetWidth;
          b.classList.add('is-no');
          pista.textContent = (r.avisoOrden || 'En orden, primero la {letra}').replace(/\{letra\}/g, letras[estado.reveladas]);
          return;
        }
        estado.reveladas = i + 1;
        guardar();
        sLetra(sonido(), i);
        b.closest('.acro__fila').classList.add('is-recien');
        pintar();
        if (completo()) {
          luego(() => {
            sFinal(sonido());
            hoja.classList.add('is-celebra');
            api.lanzarConfeti(90);
            pintarFinal(true);
          }, 1100);
        }
      });
    });

    /* ---------- Final: la versión escrita a mano ---------- */
    function pintarFinal(recien) {
      zonaFinal.innerHTML = `
        ${r.mensajeFinal ? `<div class="acro__mensaje${recien ? ' is-recien' : ''}">${api.formatearMensaje(r.mensajeFinal)}</div>` : ''}
        ${r.imagen ? `<button type="button" class="btn btn--primary acro__ver" data-ver>${esc(r.botonImagen || 'Ver la versión escrita a mano 📝')}</button>` : ''}
        <div data-foto></div>`;
      const ver = zonaFinal.querySelector('[data-ver]');
      if (!ver) return;
      ver.addEventListener('click', () => {
        ver.hidden = true;
        estado.vioFoto = true;
        guardar();
        mostrarFoto(true);
      });
      if (estado.vioFoto) {
        ver.hidden = true;
        mostrarFoto(false);
      }
    }

    function mostrarFoto(recien) {
      const zona = zonaFinal.querySelector('[data-foto]');
      zona.innerHTML = `
        <figure class="acro__foto${recien ? ' is-recien' : ''}">
          <img src="${esc(r.imagen)}" alt="${esc(r.altImagen || 'El acróstico escrito a mano')}" data-img>
          ${r.pieImagen ? `<figcaption>${esc(r.pieImagen)}</figcaption>` : ''}
        </figure>`;
      // Si todavía no está la foto, sale un aviso en vez de una imagen rota
      zona.querySelector('[data-img]').addEventListener('error', () => {
        zona.innerHTML = `<p class="acro__sinfoto">${esc(r.sinImagen || 'La versión a mano todavía se está escribiendo…')}</p>`;
      });
    }

    pintar();
    if (completo()) pintarFinal(false);
  };
})();
