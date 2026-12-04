/* =====================================================================
   DÍA 3 · Quiz "¿Cuánto me conoces?" (10 preguntas)
   - Una pregunta a la vez, un solo intento por pregunta.
   - Al confirmar se ve si acertó (y un dato curioso si lo hay).
   - Al final: si llega al mínimo de aciertos → premio; si no → las gracias.
   - El progreso se guarda: si cierra a la mitad, sigue donde se quedó,
     y al terminar el quiz queda bloqueado.
   Preguntas, opciones y mensajes se editan en js/regalos.js (día 3).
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

  window.EXPERIENCIAS.quiz = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-quiz10`;
    const preguntas = r.preguntas || [];
    const total = preguntas.length;
    const minimo = r.minimoParaGanar || total;

    let estado = api.leer(CLAVE, null);
    if (!estado || !Array.isArray(estado.respuestas) || estado.respuestas.length !== total) {
      estado = { respuestas: preguntas.map(() => null) };
    }

    const esCorrecta = (qi, i) => !!(preguntas[qi].opciones[i] && preguntas[qi].opciones[i].correcta);
    const puntaje = () => estado.respuestas.filter((resp, qi) => resp !== null && esCorrecta(qi, resp)).length;
    const siguientePendiente = () => estado.respuestas.findIndex((x) => x === null);
    const conImagenes = (q) => q.opciones.some((o) => o.imagen || o.icono);

    const base = { etiqueta: `Casilla ${dia}`, titulo: r.titulo || '¿Cuánto me conoces?', variante: 'reward', ancho: 'wide' };

    /* ---------- Piezas ---------- */
    function puntos(actual) {
      return `<div class="quiz__dots" aria-hidden="true">${preguntas.map((_, qi) => {
        const resp = estado.respuestas[qi];
        let c = 'quiz__dot';
        if (resp !== null) c += esCorrecta(qi, resp) ? ' is-ok' : ' is-bad';
        else if (qi === actual) c += ' is-now';
        return `<span class="${c}"></span>`;
      }).join('')}</div>`;
    }

    function opcion(q, o, i) {
      const visual = conImagenes(q);
      const media = visual ? `
        <span class="quiz__media" style="--c:${esc(o.color || '#CDBDF0')}">
          <span class="quiz__cover${o.icono ? ' is-icon' : ''}">${esc(o.icono || o.nombre)}</span>
          ${o.imagen ? `<img src="${esc(o.imagen)}" alt="">` : ''}
        </span>` : '';
      return `
        <button type="button" class="quiz__opt${visual ? '' : ' quiz__opt--texto'}" data-i="${i}" aria-pressed="false">
          ${media}
          <span class="quiz__name">${esc(o.nombre)}</span>
        </button>`;
    }

    // Pinta ✓ / ✗ en las opciones de una pregunta ya respondida
    function marcar(cuerpo, qi) {
      const resp = estado.respuestas[qi];
      cuerpo.querySelectorAll('.quiz__opt').forEach((b) => {
        const i = Number(b.dataset.i);
        b.disabled = true;
        b.classList.remove('is-selected');
        let marca = '';
        if (i === resp) {
          b.classList.add(esCorrecta(qi, i) ? 'is-correct' : 'is-wrong');
          marca = esCorrecta(qi, i) ? '✓' : '✗';
        } else if (esCorrecta(qi, i) && r.revelarRespuesta !== false) {
          b.classList.add('is-correct');
          marca = '✓';
        }
        if (marca) b.insertAdjacentHTML('beforeend', `<b class="quiz__mark" aria-hidden="true">${marca}</b>`);
      });
    }

    /* ---------- Una pregunta ---------- */
    function pregunta(qi) {
      const q = preguntas[qi];
      let seleccion = null;

      api.abrirModal(Object.assign({}, base, {
        icono: '❓',
        html: `
          <div class="quiz__top">
            <span class="gift-step">Pregunta ${qi + 1} de ${total}</span>
            ${puntos(qi)}
          </div>
          <p class="quiz__q">${esc(q.pregunta)}</p>
          <div class="quiz__grid">${q.opciones.map((o, i) => opcion(q, o, i)).join('')}</div>
          <div class="quiz__feedback" hidden></div>
          ${qi === 0 ? '<p class="quiz__warning">⚠️ Solo tienes <b>un intento</b> por pregunta, piénsalo bien!!</p>' : ''}
          <div class="modal__actions">
            <button type="button" class="btn btn--primary" data-accion="confirmar" disabled>Elige una opción</button>
          </div>`
      }));

      const cuerpo = api.cuerpo();
      const opts = cuerpo.querySelectorAll('.quiz__opt');
      const boton = cuerpo.querySelector('[data-accion="confirmar"]');

      // Si falta una imagen, se queda la portada de color con el nombre
      cuerpo.querySelectorAll('.quiz__media img').forEach((img) => {
        img.addEventListener('error', () => img.remove());
      });

      opts.forEach((b) => b.addEventListener('click', () => {
        seleccion = Number(b.dataset.i);
        opts.forEach((x) => {
          const activa = x === b;
          x.classList.toggle('is-selected', activa);
          x.setAttribute('aria-pressed', String(activa));
        });
        boton.disabled = false;
        boton.textContent = '¡Esa es mi respuesta!';
      }));

      boton.addEventListener('click', function confirmar() {
        if (seleccion === null) return;
        boton.removeEventListener('click', confirmar);
        estado.respuestas[qi] = seleccion;
        api.guardar(CLAVE, estado);

        const bien = esCorrecta(qi, seleccion);
        marcar(cuerpo, qi);
        cuerpo.querySelector('.quiz__dots').outerHTML = puntos(-1);

        const correcta = q.opciones.find((o) => o.correcta);
        const fb = cuerpo.querySelector('.quiz__feedback');
        fb.className = `quiz__feedback ${bien ? 'is-ok' : 'is-bad'}`;
        fb.innerHTML = `
          <p class="quiz__verdict">${bien ? '¡¡Correcto!!' : `Nop!! ${r.revelarRespuesta !== false && correcta ? `Era: <b>${esc(correcta.nombre)}</b>` : ''}`}</p>
          ${q.dato ? `<p class="quiz__dato">${esc(q.dato)}</p>` : ''}`;
        fb.hidden = false;
        if (bien) api.lanzarConfeti(30);

        const ultima = siguientePendiente() === -1;
        boton.textContent = ultima ? 'Ver mi resultado!!' : 'Siguiente pregunta →';
        boton.addEventListener('click', () => (ultima ? resultado(true) : pregunta(siguientePendiente())));
        fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
    }

    /* ---------- Resultado final ---------- */
    function resultado(recien) {
      const nota = puntaje();
      const gano = nota >= minimo;
      const g = r.gano || {};
      const p = r.perdio || {};
      const cupon = g.cupon || {};

      api.abrirModal(Object.assign({}, base, {
        icono: gano ? '🏆' : '🙏',
        variante: gano ? 'gold' : 'reward',
        html: `
          <p class="quiz__score"><b>${nota}</b>/${total}</p>
          ${puntos(-1)}
          <p class="quiz__needed">Necesitabas ${minimo} o más para ganar</p>
          <div class="quiz__result">
            <h4 class="quiz__result-title">${esc(gano ? g.titulo || '¡Ganaste!' : p.titulo || 'Casi!!')}</h4>
            <div class="gift-msg">${api.formatearMensaje(gano ? g.mensaje : p.mensaje)}</div>
            ${gano ? `
              <div class="coupon">
                <p class="coupon__kicker">🎟️ Vale por</p>
                <p class="coupon__title">${esc(cupon.titulo || '')}</p>
                <p class="coupon__fine">${esc(cupon.detalle || '')}</p>
              </div>` : ''}
            <p class="quiz__lock">🔒 Ya usaste tu intento. El quiz quedó bloqueado.</p>
          </div>
          <div class="modal__actions">
            <button type="button" class="btn btn--ghost" data-close>Cerrar</button>
          </div>`
      }));
      if (gano && recien) api.lanzarConfeti(160);
    }

    const pendiente = siguientePendiente();
    if (pendiente === -1) resultado(false);
    else pregunta(pendiente);
  };
})();
