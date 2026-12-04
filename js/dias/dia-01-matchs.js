/* =====================================================================
   DÍA 1 · Matchs
   Paso 1: matchs de Roblox  →  Paso 2: matchs de perfil  →  Final
   En cada paso puede elegir el que más le guste o "seguir buscando".
   Los textos e imágenes se editan en js/regalos.js (día 1).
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

  window.EXPERIENCIAS.matches = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-matchs`;
    const roblox = r.roblox || { imagenes: [] };
    const perfiles = r.perfiles || { pares: [] };
    const final = r.final || {};
    const estado = { iRoblox: 0, iPerfil: 0 };

    const base = { icono: '💞', etiqueta: `Casilla ${dia}`, variante: 'reward', ancho: 'wide' };

    function enlazar(acciones) {
      api.cuerpo().querySelectorAll('[data-accion]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const fn = acciones[btn.dataset.accion];
          if (fn) fn();
        });
      });
    }

    // Desliza la tarjeta hacia afuera y luego pinta la siguiente
    function siguiente(despues) {
      const card = api.cuerpo().querySelector('.match__card');
      if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return despues();
      card.classList.add('is-leaving');
      setTimeout(despues, 280);
    }

    const botones = (textoElegir) => `
      <div class="modal__actions">
        <button type="button" class="btn btn--ghost" data-accion="seguir">Seguir buscando 🔍</button>
        <button type="button" class="btn btn--primary" data-accion="elegir">${esc(textoElegir)}</button>
      </div>`;

    /* ---------- Paso 1: Roblox ---------- */
    function pasoRoblox() {
      const imgs = roblox.imagenes;
      const i = estado.iRoblox;
      api.abrirModal(Object.assign({}, base, {
        titulo: roblox.titulo || 'Matchs de Roblox',
        html: `
          <span class="gift-step">Paso 1 de 2</span>
          <div class="match__stage">
            <figure class="match__card">
              <img src="${esc(imgs[i])}" alt="Match de Roblox ${i + 1}">
            </figure>
          </div>
          <p class="match__count">${i + 1} / ${imgs.length}</p>
          <div class="gift-msg">${api.formatearMensaje(roblox.mensaje)}</div>
          ${botones('¡Este me gusta! 💗')}`
      }));
      enlazar({
        seguir: () => siguiente(() => {
          estado.iRoblox = (i + 1) % imgs.length;
          pasoRoblox();
        }),
        elegir: () => {
          estado.eleccionRoblox = i;
          api.lanzarConfeti(40);
          pasoPerfiles();
        }
      });
    }

    /* ---------- Paso 2: perfiles ---------- */
    const parHtml = (par, n) => `
      <figure class="match__card match__card--pair">
        <img src="${esc(par[0])}" alt="Match de perfil ${n}, mitad izquierda">
        <img src="${esc(par[1])}" alt="Match de perfil ${n}, mitad derecha">
        <span class="match__heart" aria-hidden="true">♥</span>
      </figure>`;

    function pasoPerfiles() {
      const pares = perfiles.pares;
      const i = estado.iPerfil;
      api.abrirModal(Object.assign({}, base, {
        icono: '💘',
        titulo: perfiles.titulo || 'Matchs de perfil',
        html: `
          <span class="gift-step">Paso 2 de 2</span>
          <div class="match__stage">${parHtml(pares[i], i + 1)}</div>
          <p class="match__count">${i + 1} / ${pares.length}</p>
          <div class="gift-msg">${api.formatearMensaje(perfiles.mensaje)}</div>
          ${botones('¡Este es el nuestro! 💗')}`
      }));
      enlazar({
        seguir: () => siguiente(() => {
          estado.iPerfil = (i + 1) % pares.length;
          pasoPerfiles();
        }),
        elegir: () => {
          const eleccion = { roblox: estado.eleccionRoblox, perfil: i };
          api.guardar(CLAVE, eleccion);
          api.lanzarConfeti(110);
          pasoFinal(eleccion);
        }
      });
    }

    /* ---------- Final: lo que eligió ---------- */
    function pasoFinal(eleccion) {
      const imgRoblox = roblox.imagenes[eleccion.roblox] || roblox.imagenes[0];
      const par = perfiles.pares[eleccion.perfil] || perfiles.pares[0];
      api.abrirModal(Object.assign({}, base, {
        icono: '💗',
        titulo: final.titulo || '¡Ya tenemos match!',
        html: `
          <div class="match__final">
            <figure class="match__card match__card--small">
              <img src="${esc(imgRoblox)}" alt="Match de Roblox elegido">
            </figure>
            ${parHtml(par, eleccion.perfil + 1)}
          </div>
          <div class="gift-msg">${api.formatearMensaje(final.mensaje)}</div>
          <div class="modal__actions">
            <button type="button" class="btn btn--ghost" data-accion="otra">Elegir de nuevo 🔄</button>
            <button type="button" class="btn btn--primary" data-close>Cerrar 💗</button>
          </div>`
      }));
      enlazar({
        otra: () => {
          estado.iRoblox = 0;
          estado.iPerfil = 0;
          pasoRoblox();
        }
      });
    }

    const guardado = api.leer(CLAVE, null);
    if (guardado && typeof guardado.perfil === 'number') pasoFinal(guardado);
    else pasoRoblox();
  };
})();
