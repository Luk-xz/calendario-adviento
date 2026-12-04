/* =====================================================================
   DÍA 6 · ¿Qué prefieres? (20 preguntas rápidas)
   - Pantalla de inicio con las reglas.
   - Cada pregunta tiene pocos segundos (barra que se vacía). Si no
     responde a tiempo, cuenta como "muy lenta" y pasa a la siguiente.
   - Cada pregunta tiene 2 opciones (A o B) o 4 (cuadrícula de 2x2).
   - Al final se compara con tus respuestas (campo  yo ) y sale el
     porcentaje de compatibilidad + la lista de coincidencias.
   - El progreso se guarda: si cierra a la mitad, sigue donde se quedó,
     y al terminar queda bloqueado con su resultado.
   Preguntas y mensajes se editan en js/regalos.js (día 6).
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

  window.EXPERIENCIAS.prefieres = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-prefieres`;
    const preguntas = r.preguntas || [];
    const total = preguntas.length;
    const segundos = Number(r.segundos) || 6;

    // Respuesta guardada: índice de la opción (0, 1, 2…), 'x' si se acabó el tiempo, null si falta
    const valida = (v, i) => v === null || v === 'x' || (Number.isInteger(v) && v >= 0 && v < preguntas[i].opciones.length);
    let estado = api.leer(CLAVE, null);
    if (!estado || !Array.isArray(estado.respuestas) || estado.respuestas.length !== total || !estado.respuestas.every(valida)) {
      estado = { respuestas: preguntas.map(() => null) };
    }
    const guardar = () => api.guardar(CLAVE, estado);
    const pendiente = () => estado.respuestas.findIndex((x) => x === null);
    const coincide = (i) => estado.respuestas[i] === Number(preguntas[i].yo) - 1;
    const coincidencias = () => preguntas.filter((_, i) => coincide(i)).length;

    /* ---------- Escena y limpieza ---------- */
    const timers = new Set();
    function luego(fn, ms) {
      const t = setTimeout(() => { timers.delete(t); fn(); }, ms);
      timers.add(t);
    }
    function limpiar() {
      timers.forEach(clearTimeout);
      timers.clear();
    }

    api.abrirModal({
      icono: '⚖️',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || '¿Qué prefieres?',
      variante: 'reward',
      ancho: 'wide',
      html: '<div class="wyr" data-escena></div>',
      alCerrar: limpiar
    });
    const escena = api.cuerpo().querySelector('[data-escena]');

    function pintar(html) {
      limpiar();
      escena.innerHTML = html;
    }

    /* ---------- Inicio ---------- */
    function inicio() {
      const sigue = pendiente();
      const yaEmpezo = sigue > 0;
      pintar(`
        <div class="wyr__intro">
          <div class="wyr__vs" aria-hidden="true"><span>A</span><b>o</b><span>B</span></div>
          <div class="gift-msg">${api.formatearMensaje(r.intro)}</div>
          <div class="modal__actions">
            <button type="button" class="btn btn--primary" data-accion="empezar">
              ${yaEmpezo ? `Seguir desde la pregunta ${sigue + 1} →` : '¡Empezar! ⏱️'}
            </button>
          </div>
        </div>`);
      escena.querySelector('[data-accion="empezar"]').addEventListener('click', () => pregunta(pendiente()));
    }

    /* ---------- Una pregunta ---------- */
    function pregunta(i) {
      const q = preguntas[i];
      const ops = q.opciones;
      const tarjeta = (o, k) => `
        <button type="button" class="wyr__op wyr__op--${k + 1}" data-op="${k}">
          <span class="wyr__emoji" aria-hidden="true">${esc(o[0] || '')}</span>
          <span class="wyr__texto">${esc(o[1] || '')}</span>
        </button>`;
      const opcionesHTML = ops.length === 2
        ? `${tarjeta(ops[0], 0)}<span class="wyr__o" aria-hidden="true">o</span>${tarjeta(ops[1], 1)}`
        : ops.map(tarjeta).join('');
      pintar(`
        <div class="wyr__juego">
          <div class="wyr__top">
            <span class="gift-step">Pregunta ${i + 1} de ${total}</span>
            <div class="wyr__timer" aria-hidden="true"><span style="animation-duration:${segundos}s"></span></div>
          </div>
          <p class="wyr__q">¿Qué prefieres?</p>
          <div class="wyr__opciones${ops.length === 2 ? '' : ' wyr__opciones--grid'}">${opcionesHTML}</div>
          <p class="wyr__aviso" data-aviso aria-live="polite"></p>
        </div>`);

      let listo = false;
      function responder(valor, boton) {
        if (listo) return;
        listo = true;
        limpiar();
        estado.respuestas[i] = valor;
        guardar();
        escena.querySelectorAll('.wyr__op').forEach((b) => {
          b.disabled = true;
          if (b === boton) b.classList.add('is-elegida');
          else b.classList.add('is-descartada');
        });
        escena.querySelector('.wyr__timer').classList.add('is-parado');
        if (valor === 'x') {
          const aviso = escena.querySelector('[data-aviso]');
          aviso.textContent = '¡Muy lenta! 🐢';
          aviso.classList.add('is-visible');
        }
        luego(siguiente, valor === 'x' ? 1000 : 550);
      }

      escena.querySelectorAll('.wyr__op').forEach((b) => {
        b.addEventListener('click', () => responder(Number(b.dataset.op), b));
      });
      luego(() => responder('x', null), segundos * 1000);
    }

    function siguiente() {
      const p = pendiente();
      if (p === -1) resultado(true);
      else pregunta(p);
    }

    /* ---------- Resultado ---------- */
    function resultado(recien) {
      const n = coincidencias();
      const pct = Math.round((n / (total || 1)) * 100);
      const res = (r.resultados || []).slice().sort((a, b) => b.desde - a.desde).find((x) => n >= x.desde) || {};
      const lentas = estado.respuestas.filter((x) => x === 'x').length;
      const elegido = (q, v) => (q.opciones[v] ? q.opciones[v].join(' ') : '🐢 Muy lenta');

      pintar(`
        <div class="wyr__resultado">
          <p class="wyr__score"><b>${n}</b>/${total}</p>
          <p class="wyr__sub">coincidencias conmigo</p>
          <div class="wyr__medidor" role="img" aria-label="${pct}% de compatibilidad">
            <span style="--pct:${pct}%"></span>
            <b>${pct}% compatibles</b>
          </div>
          <div class="quiz__result">
            <h4 class="quiz__result-title">${esc(res.titulo || '¡Listo!')}</h4>
            <div class="gift-msg">${api.formatearMensaje(res.mensaje)}</div>
          </div>
          ${lentas ? `<p class="wyr__lentas">🐢 Te ganó el tiempo en ${lentas} ${lentas === 1 ? 'pregunta' : 'preguntas'}</p>` : ''}
          <details class="wyr__detalle">
            <summary>Ver qué elegimos cada uno</summary>
            <ol class="wyr__lista">
              ${preguntas.map((q, i) => `
                <li class="${coincide(i) ? 'is-igual' : 'is-distinto'}">
                  <span class="wyr__lista-q">${q.opciones.map((o) => esc(o[1])).join(' <i>o</i> ')}</span>
                  <span class="wyr__lista-r"><small>Tú</small> ${esc(elegido(q, estado.respuestas[i]))}</span>
                  <span class="wyr__lista-r"><small>Yo</small> ${esc(elegido(q, Number(q.yo) - 1))}</span>
                  <b class="wyr__lista-m" aria-label="${coincide(i) ? 'Coincidimos' : 'No coincidimos'}">${coincide(i) ? '✓' : '✗'}</b>
                </li>`).join('')}
            </ol>
          </details>
          ${r.nota ? `<p class="wyr__nota">${esc(r.nota)}</p>` : ''}
          <p class="quiz__lock">🔒 Ya jugaste, este es tu resultado final.</p>
          <div class="modal__actions">
            <button type="button" class="btn btn--ghost" data-close>Cerrar</button>
          </div>
        </div>`);
      if (recien) api.lanzarConfeti(pct >= 60 ? 140 : 50);
    }

    /* ---------- Empezar donde se quedó ---------- */
    if (pendiente() === -1) resultado(false);
    else inicio();
  };
})();
