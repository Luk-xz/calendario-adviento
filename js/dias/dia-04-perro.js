/* =====================================================================
   DÍA 4 · Fotos del perro + anécdotas
   Dos fotos tipo polaroid y un botón que abre las anécdotas en otra
   pantalla superpuesta (con su propia X para cerrar).
   Fotos, textos y anécdotas se editan en js/regalos.js (día 4).
   ===================================================================== */
(function () {
  'use strict';

  window.EXPERIENCIAS = window.EXPERIENCIAS || {};

  window.EXPERIENCIAS.perro = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const fotos = r.fotos || [];
    const anecdotas = r.anecdotas || [];
    const nombre = r.nombrePerro || 'mi perro';

    api.abrirModal({
      icono: '🐾',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || `Te presento a ${nombre}`,
      variante: 'reward',
      ancho: 'wide',
      html: `
        <div class="dog__photos">
          ${fotos.map((f, i) => `
            <figure class="polaroid">
              <div class="polaroid__img">
                <img src="${esc(f.imagen)}" alt="${esc(f.pie || `${nombre}, foto ${i + 1}`)}">
              </div>
              <figcaption>${esc(f.pie || '')}</figcaption>
            </figure>`).join('')}
        </div>
        <div class="gift-msg">${api.formatearMensaje(r.mensaje)}</div>
        ${anecdotas.length ? `
          <div class="modal__actions">
            <button type="button" class="btn btn--primary" data-accion="anecdotas">📖 Ver anécdotas de ${esc(nombre)}</button>
          </div>` : ''}`
    });

    const cuerpo = api.cuerpo();

    // Si aún no pusiste la foto, se ve un recuadro de ejemplo en lugar de una imagen rota
    cuerpo.querySelectorAll('.polaroid__img img').forEach((img, i) => {
      img.addEventListener('error', () => {
        const ph = document.createElement('div');
        ph.className = 'polaroid__placeholder';
        ph.innerHTML = `<span aria-hidden="true">🐾</span>✏️ Foto ${i + 1}<small>${esc(fotos[i] && fotos[i].imagen || '')}</small>`;
        img.replaceWith(ph);
      });
    });

    const btn = cuerpo.querySelector('[data-accion="anecdotas"]');
    if (btn) btn.addEventListener('click', () => mostrarAnecdota(0));

    /* ---------- Anécdotas (segunda capa) ---------- */
    function mostrarAnecdota(i) {
      const a = anecdotas[i];
      const total = anecdotas.length;
      api.abrirSubmodal({
        icono: '🐾',
        titulo: `Anécdotas de ${nombre}`,
        variante: 'reward',
        html: `
          <article class="story">
            <h4 class="story__title">${esc(a.titulo || '')}</h4>
            <div class="story__text">${api.formatearMensaje(a.texto)}</div>
          </article>
          ${total > 1 ? `
            <div class="story__nav">
              <button type="button" class="btn btn--ghost" data-paso="-1" ${i === 0 ? 'disabled' : ''} aria-label="Anécdota anterior">←</button>
              <span class="story__count">${i + 1} / ${total}</span>
              <button type="button" class="btn btn--ghost" data-paso="1" ${i === total - 1 ? 'disabled' : ''} aria-label="Siguiente anécdota">→</button>
            </div>` : ''}`
      });
      api.cuerpoSub().querySelectorAll('[data-paso]').forEach((b) => {
        b.addEventListener('click', () => mostrarAnecdota(i + Number(b.dataset.paso)));
      });
    }
  };
})();
