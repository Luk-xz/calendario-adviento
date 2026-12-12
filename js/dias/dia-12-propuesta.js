/* =====================================================================
   DÍA 12 · Carta especial con pregunta (casilla dorada)
   - Primero un sobre con sello: al tocarlo se abre y sale la carta.
   - Debajo de la carta va la pregunta con dos botones: SÍ y NO.
   - El NO nunca funciona: cada vez que lo toca (o en PC, apenas pasa
     el mouse) se escapa a otro lugar, sale una frase distinta (la lista
     se repite sin fin) y el SÍ crece un poquito.
   - Al tocar SÍ se guarda la hora EXACTA (con segundos) y cuántas veces
     intentó el NO. El día 13 usa esa hora (clave dia-12-propuesta).
     Una vez respondido queda así para siempre.
   Textos en js/regalos.js (día 12).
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

  window.EXPERIENCIAS.propuesta = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-propuesta`;
    const carta = r.carta || {};
    const frasesNo = r.respuestasNo && r.respuestasNo.length ? r.respuestasNo : ['¿segura?'];
    const final = r.final || {};

    let estado = api.leer(CLAVE, null);
    if (!estado || typeof estado.si !== 'number') estado = null;

    const timers = [];
    api.abrirModal({
      icono: '💌',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Una carta para ti',
      variante: 'gold',
      ancho: 'wide',
      html: '<div class="propuesta" data-escena></div>',
      alCerrar: () => timers.splice(0).forEach(clearTimeout)
    });
    const escena = api.cuerpo().querySelector('[data-escena]');

    /* ---------- 1. Sobre cerrado ---------- */
    function pintarSobre() {
      escena.innerHTML = `
        <button type="button" class="sobre" data-sobre aria-label="Abrir la carta">
          <span class="sobre__fondo" aria-hidden="true"></span>
          <span class="sobre__papel" aria-hidden="true"></span>
          <span class="sobre__frente" aria-hidden="true"></span>
          <span class="sobre__tapa" aria-hidden="true"></span>
          <span class="sobre__sello" aria-hidden="true">💗</span>
        </button>
        <p class="sobre__hint">${esc(r.sobre || 'Toca el sobre para abrirlo')}</p>`;
      const sobre = escena.querySelector('[data-sobre]');
      sobre.addEventListener('click', () => {
        if (sobre.classList.contains('is-abierto')) return;
        sobre.classList.add('is-abierto');
        timers.push(setTimeout(() => pintarCarta(), 900));
      });
    }

    /* ---------- 2. Carta + pregunta (o la respuesta, si ya dijo que sí) ---------- */
    function pintarCarta() {
      escena.innerHTML = `
        <article class="carta-animo propuesta__carta">
          <span class="carta-animo__cinta" aria-hidden="true"></span>
          ${carta.para ? `<p class="carta-animo__para">${esc(carta.para)}</p>` : ''}
          <div class="carta-animo__texto">${api.formatearMensaje(carta.mensaje)}</div>
          ${carta.firma ? `<p class="carta-animo__firma">${esc(carta.firma)}</p>` : ''}
        </article>
        <div class="propuesta__abajo" data-abajo></div>`;
      if (estado) pintarRespuesta(false);
      else pintarPregunta();
    }

    function pintarPregunta() {
      const abajo = escena.querySelector('[data-abajo]');
      abajo.innerHTML = `
        <div class="propuesta__pregunta">
          <p class="propuesta__titulo">${esc(r.pregunta || '¿Quieres ser mi novia?')}</p>
          <div class="propuesta__zona" data-zona>
            <button type="button" class="btn propuesta__si" data-si>SÍ 💗</button>
            <button type="button" class="btn propuesta__no" data-no>NO</button>
          </div>
          <p class="propuesta__burbuja" data-burbuja aria-live="polite" hidden></p>
        </div>`;

      const zona = abajo.querySelector('[data-zona]');
      const si = abajo.querySelector('[data-si]');
      const no = abajo.querySelector('[data-no]');
      const burbuja = abajo.querySelector('[data-burbuja]');
      let nos = 0;
      let ultimaHuida = 0;

      // El NO se escapa a un lugar al azar de la zona, sin taparse con el SÍ
      function huir() {
        const t = Date.now();
        if (t - ultimaHuida < 250) return;
        ultimaHuida = t;
        nos++;

        burbuja.hidden = false;
        burbuja.textContent = frasesNo[(nos - 1) % frasesNo.length].replace(/\{n\}/g, String(nos));
        burbuja.classList.remove('is-nueva');
        void burbuja.offsetWidth;
        burbuja.classList.add('is-nueva');

        si.style.setProperty('--crece', String(Math.min(1 + nos * 0.07, 1.7)));
        no.style.setProperty('--encoge', String(Math.max(1 - nos * 0.03, 0.75)));

        no.classList.add('is-suelto'); // antes de medir: al soltarlo el SÍ se re-centra
        const z = zona.getBoundingClientRect();
        const s = si.getBoundingClientRect();
        const w = no.offsetWidth;
        const h = no.offsetHeight;
        const libre = { x: Math.max(0, z.width - w), y: Math.max(0, z.height - h) };
        let x = 0;
        let y = 0;
        for (let i = 0; i < 30; i++) {
          x = Math.random() * libre.x;
          y = Math.random() * libre.y;
          const choca =
            x < s.right - z.left + 10 && x + w > s.left - z.left - 10 &&
            y < s.bottom - z.top + 10 && y + h > s.top - z.top - 10;
          if (!choca) break;
        }
        no.style.left = `${Math.round(x)}px`;
        no.style.top = `${Math.round(y)}px`;
      }

      no.addEventListener('click', (e) => { e.preventDefault(); huir(); });
      no.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') huir(); });

      si.addEventListener('click', () => {
        estado = { si: api.ahora(), nos };
        api.guardar(CLAVE, estado);
        api.lanzarConfeti(80);
        pintarRespuesta(true);
      });
    }

    function pintarRespuesta(recien) {
      const abajo = escena.querySelector('[data-abajo]');
      abajo.innerHTML = `
        <div class="propuesta__respuesta${recien ? ' is-recien' : ''}">
          <p class="propuesta__grito">${esc(final.titulo || 'Dijiste que sí')}</p>
          <div class="reward__text">${api.formatearMensaje(final.mensaje)}</div>
          <p class="propuesta__registro">Quedó registrado: <b>${esc(api.formatearFechaExacta(estado.si))}</b> (hora Perú)</p>
          ${final.nota ? `<p class="modal__hint">${esc(final.nota)}</p>` : ''}
        </div>
        <div class="modal__actions">
          <button type="button" class="btn btn--primary" data-close>Cerrar 💗</button>
        </div>`;
      if (recien) abajo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (estado) pintarCarta();
    else pintarSobre();
  };
})();
