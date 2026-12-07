/* =====================================================================
   DÍA 7 · Carta especial de ánimos para los exámenes
   - Una carta en papel rayado (se escribe en js/regalos.js, día 7).
   - Las frases de ánimo de cada día de examen ya no van aquí: salen
     debajo del regalo de cada día (campo  animo  en regalos.js, lo
     pinta app.js).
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

  window.EXPERIENCIAS.animos = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const carta = r.carta || {};

    api.abrirModal({
      icono: '💌',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Ánimos para tus exámenes',
      variante: 'reward',
      ancho: 'wide',
      html: `
        <article class="carta-animo">
          <span class="carta-animo__cinta" aria-hidden="true"></span>
          ${carta.para ? `<p class="carta-animo__para">${esc(carta.para)}</p>` : ''}
          <div class="carta-animo__texto">${api.formatearMensaje(carta.mensaje)}</div>
          ${carta.firma ? `<p class="carta-animo__firma">${esc(carta.firma)}</p>` : ''}
        </article>
        <div class="modal__actions">
          <button type="button" class="btn btn--primary" data-close>Cerrar 💗</button>
        </div>`
    });
  };
})();
