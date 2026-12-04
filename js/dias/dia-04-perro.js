/* =====================================================================
   FOTOS + ANÉCDOTAS (días 4 y 8)
   Dos fotos tipo polaroid y un botón que abre las anécdotas en otra
   pantalla superpuesta (con su propia X para cerrar).
   - tipo "perro" → día 4, Doki
   - tipo "fotos" → día 8, fotos de bebé
   Fotos, textos y anécdotas se editan en js/regalos.js.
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

  function fotosConAnecdotas(def) {
    return function ({ dia, regalo: r, api }) {
      const esc = api.escapar;
      const fotos = r.fotos || [];
      const anecdotas = r.anecdotas || [];
      const nombre = r.nombrePerro || r.nombre || def.nombre;
      const icono = r.icono || def.icono;
      const boton = r.botonAnecdotas || def.boton(nombre);
      const tituloAnecdotas = r.tituloAnecdotas || def.tituloAnecdotas(nombre);

      api.abrirModal({
        icono,
        etiqueta: `Casilla ${dia}`,
        titulo: r.titulo || def.titulo(nombre),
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
              <button type="button" class="btn btn--primary" data-accion="anecdotas">📖 ${esc(boton)}</button>
            </div>` : ''}`
      });

      const cuerpo = api.cuerpo();

      // Si aún no pusiste la foto, se ve un recuadro de ejemplo en lugar de una imagen rota
      cuerpo.querySelectorAll('.polaroid__img img').forEach((img, i) => {
        img.addEventListener('error', () => {
          const ph = document.createElement('div');
          ph.className = 'polaroid__placeholder';
          ph.innerHTML = `<span aria-hidden="true">${esc(icono)}</span>✏️ Foto ${i + 1}<small>${esc(fotos[i] && fotos[i].imagen || '')}</small>`;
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
          icono,
          titulo: tituloAnecdotas,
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
  }

  window.EXPERIENCIAS.perro = fotosConAnecdotas({
    nombre: 'mi perro',
    icono: '🐾',
    titulo: (n) => `Te presento a ${n}`,
    boton: (n) => `Ver anécdotas de ${n}`,
    tituloAnecdotas: (n) => `Anécdotas de ${n}`
  });

  window.EXPERIENCIAS.fotos = fotosConAnecdotas({
    nombre: 'mini Luk',
    icono: '🍼',
    titulo: () => 'Fotos de cuando era bebé',
    boton: () => 'Ver anécdotas de cuando era niño',
    tituloAnecdotas: () => 'Anécdotas de mini Luk'
  });
})();
