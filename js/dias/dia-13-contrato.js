/* =====================================================================
   DÍA 13 · Contador de novios + contrato de noviazgo
   - Arriba: un contador en vivo (días, horas, min, seg) desde la hora
     EXACTA en que tocó SÍ en el día 12 (clave dia-12-propuesta).
     Si todavía no respondió el día 12, la manda para allá.
   - Abajo: el contrato con sus cláusulas. Luk ya firmó; ella firma con
     el dedo (o el mouse) en el recuadro. La firma se guarda como trazos
     (no como imagen, para que no pese) y una vez firmado no se cambia.
   Cláusulas y textos en js/regalos.js (día 13).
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

  const ANCHO = 300; // tamaño lógico del recuadro de firma
  const ALTO = 110;
  const MAX_TEXTO = 15000; // el servidor acepta hasta 20 000 caracteres por clave

  const rutaFirma = (trazos) =>
    trazos.map((t) => (t.length === 1
      ? `M${t[0][0]} ${t[0][1]}l.1 0`
      : `M${t.map((p) => `${p[0]} ${p[1]}`).join('L')}`)).join('');

  window.EXPERIENCIAS.contrato = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-contrato`;
    const diaPropuesta = r.diaPropuesta || 12;
    const propuesta = api.leer(`dia-${diaPropuesta}-propuesta`, null);
    const desde = propuesta && typeof propuesta.si === 'number' ? propuesta.si : null;
    const c = r.contrato || {};
    const cont = r.contador || {};
    const final = r.final || {};

    let firma = api.leer(CLAVE, null);
    if (!firma || !Array.isArray(firma.trazos)) firma = null;

    const limpiezas = [];
    api.abrirModal({
      icono: '📜',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Ya es oficial',
      variante: 'reward',
      ancho: 'wide',
      html: '<div class="contrato-dia" data-escena></div>',
      alCerrar: () => limpiezas.splice(0).forEach((fn) => fn())
    });
    const escena = api.cuerpo().querySelector('[data-escena]');

    /* ---------- Si todavía no hay "sí", no hay contador ni contrato ---------- */
    if (!desde) {
      escena.innerHTML = `
        <div class="novios novios--vacio">
          <p class="novios__tit">${esc(cont.sinFecha || 'Todavía no hay fecha…')}</p>
          <div class="modal__actions">
            <button type="button" class="btn btn--primary" data-open-day="${diaPropuesta}">Ir a la casilla ${diaPropuesta} ✨</button>
          </div>
        </div>`;
      return;
    }

    const fechaTxt = api.formatearFechaExacta(desde);
    const nos = propuesta.nos || 0;
    const rellenar = (txt) => String(txt || '')
      .replace(/\{fecha\}/g, `<b>${esc(fechaTxt)}</b>`)
      .replace(/\{n\}/g, `<b>${nos}</b>`);
    const dato = nos > 0 ? c.datoNo : c.datoSinNo;

    escena.innerHTML = `
      <section class="novios">
        <p class="novios__tit">${esc(cont.titulo || 'Somos novios desde hace')}</p>
        <div class="countdown novios__cd" data-cd>
          ${[['d', 'días'], ['h', 'horas'], ['m', 'min'], ['s', 'seg']].map(([u, label]) => `
            <div class="countdown__unit"><span class="countdown__value" data-u="${u}">00</span><span class="countdown__label">${label}</span></div>`).join('')}
        </div>
        <p class="novios__desde">desde el <b>${esc(fechaTxt)}</b> (hora Perú)</p>
        ${cont.nota ? `<p class="modal__hint">${esc(cont.nota)}</p>` : ''}
      </section>

      <article class="contrato" data-contrato>
        <span class="contrato__sello" aria-hidden="true">💗</span>
        ${c.encabezado ? `<p class="contrato__kicker">${esc(c.encabezado)}</p>` : ''}
        <h4 class="contrato__titulo">${esc(c.titulo || 'Contrato de noviazgo')}</h4>
        ${c.partes ? `<div class="contrato__partes">${api.formatearMensaje(rellenar(c.partes))}</div>` : ''}
        <ol class="contrato__clausulas">
          ${(c.clausulas || []).map((t) => `<li>${rellenar(t)}</li>`).join('')}
        </ol>
        ${c.multa ? `<p class="contrato__multa">${rellenar(c.multa)}</p>` : ''}
        ${dato ? `<p class="contrato__dato">📌 ${rellenar(dato)}</p>` : ''}
        <div class="contrato__firmas">
          <div class="contrato__firma">
            <span class="contrato__firma-luk">${esc(c.firmaLuk || 'Luk')}</span>
            <span class="contrato__rol">${esc(c.rolLuk || 'el novio')}</span>
          </div>
          <div class="contrato__firma" data-firma-ella></div>
        </div>
        <div data-firma-zona></div>
      </article>
      <div data-final></div>`;

    /* ---------- Contador en vivo ---------- */
    const cd = escena.querySelector('[data-cd]');
    function tick() {
      const p = api.partes(api.ahora() - desde);
      cd.querySelectorAll('[data-u]').forEach((el) => {
        const v = el.dataset.u === 'd' ? String(p.d) : String(p[el.dataset.u]).padStart(2, '0');
        if (el.textContent !== v) el.textContent = v;
      });
    }
    tick();
    const intervalo = setInterval(tick, 1000);
    limpiezas.push(() => clearInterval(intervalo));

    const huecoElla = escena.querySelector('[data-firma-ella]');
    const zonaFirma = escena.querySelector('[data-firma-zona]');
    const zonaFinal = escena.querySelector('[data-final]');

    /* ---------- Ya firmado ---------- */
    function pintarFirmado(recien) {
      huecoElla.innerHTML = `
        <svg class="contrato__trazo" viewBox="0 0 ${ANCHO} ${ALTO}" aria-label="Firma de ella" role="img">
          <path d="${rutaFirma(firma.trazos)}"/>
        </svg>
        <span class="contrato__rol">${esc(c.rolElla || 'la novia')}</span>`;
      zonaFirma.innerHTML = `
        <p class="contrato__fecha">Firmado el ${esc(api.formatearFechaExacta(firma.fecha))}</p>
        <span class="contrato__estampa${recien ? ' is-recien' : ''}" aria-hidden="true">FIRMADO 💗</span>`;
      zonaFinal.innerHTML = `
        ${final.mensaje ? `<div class="contrato__final${recien ? ' is-recien' : ''}">
          ${final.titulo ? `<p class="contrato__final-tit">${esc(final.titulo)}</p>` : ''}
          <div class="reward__text">${api.formatearMensaje(final.mensaje)}</div>
        </div>` : ''}
        <div class="modal__actions">
          <button type="button" class="btn btn--primary" data-close>Cerrar 💗</button>
        </div>`;
    }

    /* ---------- Por firmar: recuadro para dibujar la firma ---------- */
    function pintarPorFirmar() {
      huecoElla.innerHTML = `
        <span class="contrato__firma-vacia">${esc(c.aquiFirma || 'aquí va tu firma')}</span>
        <span class="contrato__rol">${esc(c.rolElla || 'la novia')}</span>`;
      zonaFirma.innerHTML = `
        <p class="contrato__instr">${esc(c.instrucciones || 'Firma con tu dedo en el recuadro:')}</p>
        <svg class="firma-pad" viewBox="0 0 ${ANCHO} ${ALTO}" data-pad aria-label="Recuadro para firmar" role="img">
          <line x1="16" y1="${ALTO - 22}" x2="${ANCHO - 16}" y2="${ALTO - 22}" class="firma-pad__linea"/>
          <path data-path/>
        </svg>
        ${c.aviso ? `<p class="modal__hint">${esc(c.aviso)}</p>` : ''}
        <div class="modal__actions">
          <button type="button" class="btn btn--ghost" data-borrar disabled>Borrar</button>
          <button type="button" class="btn btn--primary" data-firmar disabled>Firmar contrato 🖋️</button>
        </div>`;
      zonaFinal.innerHTML = '';

      const pad = zonaFirma.querySelector('[data-pad]');
      const path = zonaFirma.querySelector('[data-path]');
      const btnBorrar = zonaFirma.querySelector('[data-borrar]');
      const btnFirmar = zonaFirma.querySelector('[data-firmar]');
      let trazos = [];
      let actual = null;

      const punto = (e) => {
        const b = pad.getBoundingClientRect();
        const x = Math.min(ANCHO, Math.max(0, ((e.clientX - b.left) / b.width) * ANCHO));
        const y = Math.min(ALTO, Math.max(0, ((e.clientY - b.top) / b.height) * ALTO));
        return [Math.round(x), Math.round(y)];
      };
      const dibujar = () => path.setAttribute('d', rutaFirma(trazos));
      const actualizar = () => {
        const puntos = trazos.reduce((n, t) => n + t.length, 0);
        btnBorrar.disabled = !trazos.length;
        btnFirmar.disabled = puntos < 6;
      };

      pad.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        try { pad.setPointerCapture(e.pointerId); } catch (err) { /* nada */ }
        actual = [punto(e)];
        trazos.push(actual);
        dibujar();
      });
      pad.addEventListener('pointermove', (e) => {
        if (!actual) return;
        const p = punto(e);
        const u = actual[actual.length - 1];
        if (Math.abs(p[0] - u[0]) + Math.abs(p[1] - u[1]) < 2) return;
        actual.push(p);
        dibujar();
      });
      const soltar = () => { actual = null; actualizar(); };
      pad.addEventListener('pointerup', soltar);
      pad.addEventListener('pointercancel', soltar);

      btnBorrar.addEventListener('click', () => {
        trazos = [];
        dibujar();
        actualizar();
      });

      btnFirmar.addEventListener('click', () => {
        // Si la firma es muy larga, se aligera quitando puntos intermedios
        let t = trazos;
        for (let k = 0; k < 8 && JSON.stringify(t).length > MAX_TEXTO; k++) {
          t = t.map((s) => (s.length > 2 ? s.filter((_, i) => i % 2 === 0 || i === s.length - 1) : s));
        }
        while (t.length > 1 && JSON.stringify(t).length > MAX_TEXTO) t = t.slice(0, -1);
        firma = { trazos: t, fecha: api.ahora() };
        api.guardar(CLAVE, firma);
        api.lanzarConfeti(120);
        pintarFirmado(true);
      });
    }

    if (firma) pintarFirmado(false);
    else pintarPorFirmar();
  };
})();
