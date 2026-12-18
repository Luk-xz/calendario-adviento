/* =====================================================================
   DÍA 20 · Cápsula del tiempo (se abre el 20 de diciembre de 2027)
   - Ella responde unas preguntas sobre lo que espera del 2027 y sella
     la cápsula (con confirmación). Animación: el papel cae dentro, se
     cierra la tapa, sale el candado y la cápsula se entierra.
   - Una vez sellada NADIE la puede leer en la página hasta la fecha de
     apertura (r.abre, hora Perú): ni ella ni Luk. Solo se ve la cápsula
     enterrada y la cuenta regresiva. Desde esa fecha sale el botón para
     desenterrarla y leer las respuestas.
   - Lo escrito se guarda cifrado (no se lee a simple vista) en la clave
     dia-20-capsula. Al publicar, estado.mjs además la guarda una sola vez
     y no entrega el contenido hasta la fecha de apertura.
   - Lo que escribe antes de sellar NO se guarda en ningún lado (solo
     queda en memoria mientras la página esté abierta).
   - Solo con modoPrueba: botón para ver cómo se abre (sin esperar un año).
   Preguntas y textos en js/regalos.js (día 20).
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

  /* ---------- Cifrado simple (para que no se lea a simple vista) ---------- */
  const LLAVE = 'capsula-del-tiempo-2027';
  function cifrar(texto) {
    const bytes = unescape(encodeURIComponent(texto));
    let out = '';
    for (let i = 0; i < bytes.length; i++) out += String.fromCharCode(bytes.charCodeAt(i) ^ LLAVE.charCodeAt(i % LLAVE.length));
    return btoa(out);
  }
  function descifrar(b64) {
    try {
      const bytes = atob(b64);
      let out = '';
      for (let i = 0; i < bytes.length; i++) out += String.fromCharCode(bytes.charCodeAt(i) ^ LLAVE.charCodeAt(i % LLAVE.length));
      return decodeURIComponent(escape(out));
    } catch (e) {
      return null;
    }
  }

  // Lo que va escribiendo antes de sellar (solo en memoria)
  const borrador = {};

  window.EXPERIENCIAS.capsula = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-capsula`;
    const C = window.CONFIG || {};
    const modoPrueba = C.modoPrueba === true;
    const preguntas = r.preguntas && r.preguntas.length ? r.preguntas : ['¿Qué esperas del próximo año?'];

    const m = String(r.abre || '2027-12-20T07:00').match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:T(\d{1,2}):(\d{2}))?/);
    const abre = Date.UTC(+m[1], +m[2] - 1, +m[3], (+m[4] || 0) - (C.offsetUTC || -5), +m[5] || 0);
    let fechaAbre;
    try {
      fechaAbre = new Intl.DateTimeFormat('es-PE', { timeZone: C.zonaHoraria, day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(abre));
    } catch (e) {
      fechaAbre = `${+m[3]}/${+m[2]}/${m[1]}`;
    }

    let estado = api.leer(CLAVE, null);
    if (!estado || typeof estado.sellada !== 'number') estado = null;

    const limpiezas = [];
    const luego = (fn, ms) => { const t = setTimeout(fn, ms); limpiezas.push(() => clearTimeout(t)); };

    api.abrirModal({
      icono: '⏳',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Cápsula del tiempo',
      variante: 'reward',
      ancho: 'wide',
      html: '<div class="cap" data-escena></div>',
      alCerrar: () => limpiezas.splice(0).forEach((fn) => fn())
    });
    const escena = api.cuerpo().querySelector('[data-escena]');

    const capsulaHTML = (clase) => `
      <div class="capsula ${clase}" aria-hidden="true">
        <span class="capsula__todo">
          <span class="capsula__papel"></span>
          <span class="capsula__base"><b>${esc(String(m[1]))}</b></span>
          <span class="capsula__tapa"><i></i></span>
          <span class="capsula__candado">🔒</span>
        </span>
        <span class="capsula__tierra"></span>
        <span class="capsula__cartel">no abrir hasta<br>${esc(`${m[3]}/${m[2]}/${m[1]}`)}</span>
      </div>`;

    /* ---------- 1. Escribir ---------- */
    function pintarFormulario() {
      escena.innerHTML = `
        ${capsulaHTML('is-abierta')}
        ${r.intro ? `<div class="cap__intro">${api.formatearMensaje(r.intro)}</div>` : ''}
        <form class="cap__form" data-form>
          ${preguntas.map((p, i) => `
            <label class="cap__preg">
              <span>${esc(p)}</span>
              <textarea rows="3" maxlength="1500" data-i="${i}" placeholder="escribe aquí…">${esc(borrador[i] || '')}</textarea>
            </label>`).join('')}
          <p class="modal__hint">${esc(r.aviso || `Cuando la selles, nadie la podrá leer hasta el ${fechaAbre}. Ni tú, ni yo.`)}</p>
          <div class="modal__actions">
            <button type="submit" class="btn btn--primary" data-sellar disabled>Sellar la cápsula 🔒</button>
          </div>
        </form>`;
      const form = escena.querySelector('[data-form]');
      const btn = escena.querySelector('[data-sellar]');
      const revisar = () => { btn.disabled = !preguntas.some((_, i) => (borrador[i] || '').trim()); };
      form.addEventListener('input', (e) => {
        const t = e.target.closest('textarea');
        if (!t) return;
        borrador[t.dataset.i] = t.value;
        revisar();
      });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (btn.disabled) return;
        api.abrirSubmodal({
          icono: '🔒',
          titulo: '¿Sellamos la cápsula?',
          variante: 'reward',
          html: `
            <p class="modal__msg">${esc(r.confirmar || `Después de sellarla ya no se puede cambiar ni leer hasta el ${fechaAbre}.`)}</p>
            <div class="modal__actions">
              <button type="button" class="btn btn--ghost" data-close-sub>Todavía no</button>
              <button type="button" class="btn btn--primary" data-si>Sí, sellar 🔒</button>
            </div>`
        });
        api.cuerpoSub().querySelector('[data-si]').addEventListener('click', () => {
          api.cerrarSubmodal();
          sellar();
        });
      });
      revisar();
    }

    function sellar() {
      const respuestas = preguntas.map((p, i) => ({ p, r: (borrador[i] || '').trim() }));
      estado = { sellada: api.ahora(), c: cifrar(JSON.stringify(respuestas)) };
      api.guardar(CLAVE, estado);
      Object.keys(borrador).forEach((k) => delete borrador[k]);

      escena.innerHTML = `${capsulaHTML('is-abierta is-sellando')}<p class="cap__estado">${esc(r.sellando || 'Sellando…')}</p>`;
      luego(() => pintarEnterrada(true), 3400);
    }

    /* ---------- 2. Enterrada (hasta la fecha) ---------- */
    function pintarEnterrada(recien) {
      if (api.ahora() >= abre) { pintarDesenterrar(); return; }
      escena.innerHTML = `
        ${capsulaHTML(`is-enterrada${recien ? ' is-recien' : ''}`)}
        <p class="cap__titulo">${esc(r.selladaTitulo || 'Cápsula sellada')}</p>
        <p class="cap__estado">Se abre en</p>
        <div class="countdown cap__cd" data-cd>
          ${[['d', 'días'], ['h', 'horas'], ['m', 'min'], ['s', 'seg']].map(([u, l]) => `<div class="countdown__unit"><span class="countdown__value" data-u="${u}">00</span><span class="countdown__label">${l}</span></div>`).join('')}
        </div>
        <p class="modal__hint">Sellada el ${esc(api.formatearFechaExacta(estado.sellada))} · se abre el ${esc(fechaAbre)}</p>
        ${r.selladaMensaje ? `<div class="reward__text cap__msg">${api.formatearMensaje(r.selladaMensaje)}</div>` : ''}
        <div class="modal__actions">
          ${modoPrueba ? '<button type="button" class="btn btn--ghost" data-prueba>⏩ Ver cómo se abre (solo prueba)</button>' : ''}
          <button type="button" class="btn btn--primary" data-close>Cerrar 💗</button>
        </div>`;
      if (recien) api.lanzarConfeti(50);
      const cd = escena.querySelector('[data-cd]');
      const tick = () => {
        const resta = abre - api.ahora();
        if (resta <= 0) { pintarDesenterrar(); return; }
        const p = api.partes(resta);
        cd.querySelectorAll('[data-u]').forEach((el) => {
          const v = el.dataset.u === 'd' ? String(p.d) : String(p[el.dataset.u]).padStart(2, '0');
          if (el.textContent !== v) el.textContent = v;
        });
      };
      tick();
      const iv = setInterval(tick, 1000);
      limpiezas.push(() => clearInterval(iv));
      const prueba = escena.querySelector('[data-prueba]');
      if (prueba) prueba.addEventListener('click', () => pintarDesenterrar());
    }

    /* ---------- 3. Desenterrar y leer (desde la fecha) ---------- */
    function pintarDesenterrar() {
      limpiezas.splice(0).forEach((fn) => fn());
      escena.innerHTML = `
        ${capsulaHTML('is-enterrada')}
        <p class="cap__titulo">${esc(r.listaTitulo || '¡Ya es hora de abrir la cápsula!')}</p>
        <div class="modal__actions">
          <button type="button" class="btn btn--primary" data-cavar>Desenterrar ⛏️</button>
        </div>`;
      escena.querySelector('[data-cavar]').addEventListener('click', () => {
        escena.querySelector('.capsula').className = 'capsula is-desenterrando';
        escena.querySelector('.modal__actions').remove();
        luego(pintarLeida, 2200);
      });
    }

    function pintarLeida() {
      const respuestas = estado && estado.c ? JSON.parse(descifrar(estado.c) || 'null') : null;
      escena.innerHTML = `
        ${capsulaHTML('is-abierta is-vacia')}
        <p class="cap__titulo">${esc(r.leidaTitulo || 'Lo que esperabas del 2027')}</p>
        ${Array.isArray(respuestas) ? `
          <div class="cap__respuestas">
            ${respuestas.filter((x) => x.r).map((x, i) => `
              <article class="cap__resp" style="--i:${i}">
                <p class="cap__resp-p">${esc(x.p)}</p>
                <p class="cap__resp-r">${esc(x.r).replace(/\n/g, '<br>')}</p>
              </article>`).join('')}
          </div>
          <p class="modal__hint">Escrito el ${esc(api.formatearFechaExacta(estado.sellada))}</p>`
        : `<p class="cap__estado">${esc(r.sinContenido || 'La cápsula todavía no llega a este dispositivo, vuelve a abrir la casilla en un ratito.')}</p>`}
        ${r.leidaMensaje ? `<div class="reward__text cap__msg">${api.formatearMensaje(r.leidaMensaje)}</div>` : ''}
        <div class="modal__actions">
          <button type="button" class="btn btn--primary" data-close>Cerrar 💗</button>
        </div>`;
      if (Array.isArray(respuestas)) api.lanzarConfeti(80);
    }

    if (!estado) pintarFormulario();
    else if (api.ahora() >= abre) pintarDesenterrar();
    else pintarEnterrada(false);
  };
})();
