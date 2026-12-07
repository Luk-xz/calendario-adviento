/* =====================================================================
   DÍA 11 · Raspa y gana
   - Cada tarjeta tiene 3 monedas para raspar (con el dedo o el mouse).
   - 3 Lyns (hamsters) = premio mayor: vale por 1 día de hacer lo que
     ella quiera. La probabilidad de cada tarjeta se configura en
     regalos.js (probabilidades); si la lista sube hasta 1, siempre gana.
   - 3 iguales de otro símbolo = premio de consuelo; 2 Lyns = "casi";
     lo demás = nada. En todos esos casos puede pedir otra tarjeta.
   - El resultado de cada tarjeta se decide al crearla y se guarda, así
     que cerrar y volver a abrir no cambia nada.
   Símbolos, probabilidades y mensajes en js/regalos.js (día 11).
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

  const azar = (lista) => lista[Math.floor(Math.random() * lista.length)];

  window.EXPERIENCIAS.raspa = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-raspa`;
    const simbolos = r.simbolos || {};
    const claves = Object.keys(simbolos);
    const ganador = r.ganador || claves[0];
    const otros = claves.filter((k) => k !== ganador);
    const probs = r.probabilidades && r.probabilidades.length ? r.probabilidades : [1];

    let estado = api.leer(CLAVE, null);
    if (!estado || !Array.isArray(estado.simbolos)) estado = null;
    const guardar = () => api.guardar(CLAVE, estado);

    /* ---------- Decide la tarjeta nueva ---------- */
    function nuevaTarjeta(numero) {
      const p = probs[Math.min(numero - 1, probs.length - 1)];
      let s;
      if (Math.random() < p) {
        s = [ganador, ganador, ganador];
      } else {
        const tiro = Math.random();
        if (tiro < 0.3 && otros.length) {
          const k = azar(otros);
          s = [k, k, k];
        } else if (tiro < 0.55 && otros.length) {
          s = [ganador, ganador, azar(otros)];
        } else {
          do {
            s = [azar(claves), azar(claves), azar(claves)];
          } while ((s[0] === s[1] && s[1] === s[2]) || s.filter((x) => x === ganador).length > 1);
        }
        // Mezcla el orden de las monedas
        for (let k = 2; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [s[k], s[j]] = [s[j], s[k]]; }
      }
      estado = { numero, simbolos: s, raspadas: [false, false, false], gano: estado ? estado.gano : false, frase: Math.floor(Math.random() * 1000) };
      guardar();
    }

    function resultado() {
      const s = estado.simbolos;
      if (s.every((x) => x === ganador)) return { tipo: 'gano' };
      if (s[0] === s[1] && s[1] === s[2]) return { tipo: 'consuelo', texto: (r.consuelo || {})[s[0]] || '¡¡3 iguales!! pero no son Lyns, otra vez!!' };
      if (s.filter((x) => x === ganador).length === 2) return { tipo: 'casi', texto: r.casi || '¡¡Casi!!' };
      const nada = r.nada && r.nada.length ? r.nada : ['Nada… otra vez!!'];
      return { tipo: 'nada', texto: nada[estado.frase % nada.length] };
    }

    const limpiezas = [];
    api.abrirModal({
      icono: '🪙',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Raspa y gana',
      variante: 'reward',
      ancho: 'wide',
      html: '<div class="raspa" data-escena></div>',
      alCerrar: () => limpiezas.splice(0).forEach((fn) => fn())
    });
    const escena = api.cuerpo().querySelector('[data-escena]');

    /* ---------- Pinta la tarjeta ---------- */
    function pintar() {
      limpiezas.splice(0).forEach((fn) => fn());
      const s = estado.simbolos;
      escena.innerHTML = `
        <div class="raspa__tarjeta">
          <div class="raspa__cab">
            <span class="raspa__marca">Lynpesos de la suerte</span>
            <span class="raspa__num">Tarjeta n.º ${estado.numero}</span>
          </div>
          <p class="raspa__intro">${r.intro || ''}</p>
          <div class="raspa__monedas">
            ${s.map((k, i) => `
              <div class="moneda-r${estado.raspadas[i] ? ' is-raspada' : ''}" data-i="${i}">
                <div class="moneda-r__premio">
                  <span class="moneda-r__emoji" aria-hidden="true">${esc((simbolos[k] || {}).emoji || '?')}</span>
                  <span class="moneda-r__nombre">${esc((simbolos[k] || {}).nombre || k)}</span>
                </div>
                ${estado.raspadas[i] ? '' : `<canvas class="moneda-r__capa" aria-label="Moneda ${i + 1} para raspar" role="img"></canvas>`}
              </div>`).join('')}
          </div>
          <button type="button" class="raspa__floja" data-accion="destapar"${estado.raspadas.every(Boolean) ? ' hidden' : ''}>¿Flojera de raspar? Destapar todo</button>
        </div>
        <div class="raspa__resultado" data-resultado aria-live="polite"></div>`;

      escena.querySelectorAll('.moneda-r').forEach((m) => {
        const canvas = m.querySelector('canvas');
        if (canvas) prepararMoneda(canvas, () => revelar(Number(m.dataset.i)));
      });
      escena.querySelector('[data-accion="destapar"]').addEventListener('click', () => {
        [0, 1, 2].forEach((i) => revelar(i));
      });
      if (estado.raspadas.every(Boolean)) mostrarResultado(false);
    }

    function revelar(i) {
      if (estado.raspadas[i]) return;
      estado.raspadas[i] = true;
      guardar();
      const m = escena.querySelector(`.moneda-r[data-i="${i}"]`);
      m.classList.add('is-raspada');
      const c = m.querySelector('canvas');
      if (c) setTimeout(() => c.remove(), 450);
      if (estado.raspadas.every(Boolean)) {
        escena.querySelector('[data-accion="destapar"]').hidden = true;
        setTimeout(() => mostrarResultado(true), 500);
      }
    }

    function mostrarResultado(recien) {
      const res = resultado();
      const box = escena.querySelector('[data-resultado]');
      if (!box) return;
      if (res.tipo === 'gano') {
        estado.gano = true;
        guardar();
        const v = r.vale || {};
        escena.querySelectorAll('.moneda-r').forEach((m) => m.classList.add('is-ganadora'));
        box.innerHTML = `
          <h4 class="quiz__result-title">¡¡3 Lyns seguidos!! GANASTE</h4>
          <div class="coupon raspa__vale">
            <p class="coupon__kicker">🎟️ Vale por</p>
            <p class="coupon__title">${esc(v.titulo || 'Premio mayor')}</p>
            <p class="coupon__fine">${esc(v.detalle || '')}</p>
          </div>
          <div class="gift-msg">${api.formatearMensaje(v.mensaje)}</div>`;
        if (recien) api.lanzarConfeti(200);
      } else {
        box.innerHTML = `
          <p class="raspa__msg raspa__msg--${res.tipo}">${esc(res.texto)}</p>
          <div class="modal__actions">
            <button type="button" class="btn btn--primary" data-accion="otra">Otra tarjeta 🪙</button>
          </div>`;
        box.querySelector('[data-accion="otra"]').addEventListener('click', () => {
          nuevaTarjeta(estado.numero + 1);
          pintar();
        });
        if (recien && res.tipo === 'consuelo') api.lanzarConfeti(40);
      }
      if (recien) box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    /* ---------- Capa dorada que se raspa ---------- */
    function prepararMoneda(canvas, alTerminar) {
      const lado = canvas.clientWidth || 96;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = lado * dpr;
      canvas.height = lado * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);

      // Moneda dorada con "L$"
      const g = ctx.createRadialGradient(lado * 0.35, lado * 0.3, lado * 0.05, lado / 2, lado / 2, lado / 2);
      g.addColorStop(0, '#FFF3C4');
      g.addColorStop(0.5, '#F2C94C');
      g.addColorStop(1, '#C9962A');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, lado, lado);
      ctx.strokeStyle = 'rgba(122, 82, 10, .45)';
      ctx.lineWidth = lado * 0.04;
      ctx.beginPath();
      ctx.arc(lado / 2, lado / 2, lado * 0.38, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(122, 82, 10, .6)';
      ctx.font = `700 ${lado * 0.3}px Quicksand, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('L$', lado / 2, lado / 2 - lado * 0.03);
      ctx.font = `700 ${lado * 0.09}px Quicksand, sans-serif`;
      ctx.fillText('RASPA', lado / 2, lado * 0.74);

      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = lado * 0.24;

      let raspando = false;
      let ultimo = null;
      let trazos = 0;
      let listo = false;

      const punto = (e) => {
        const rc = canvas.getBoundingClientRect();
        return { x: (e.clientX - rc.left) * (lado / rc.width), y: (e.clientY - rc.top) * (lado / rc.height) };
      };

      function porcentaje() {
        const datos = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let vacios = 0;
        let total = 0;
        for (let i = 3; i < datos.length; i += 4 * 16) { total++; if (datos[i] < 128) vacios++; }
        return vacios / total;
      }

      function raspar(e) {
        const p = punto(e);
        ctx.beginPath();
        ctx.moveTo((ultimo || p).x, (ultimo || p).y);
        ctx.lineTo(p.x + 0.01, p.y);
        ctx.stroke();
        ultimo = p;
        if (++trazos % 6 === 0 && !listo && porcentaje() > 0.5) {
          listo = true;
          alTerminar();
        }
      }

      function bajar(e) {
        if (listo) return;
        raspando = true;
        ultimo = null;
        try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* nada */ }
        raspar(e);
        e.preventDefault();
      }
      function mover(e) { if (raspando && !listo) raspar(e); }
      function subir() {
        raspando = false;
        ultimo = null;
        if (!listo && porcentaje() > 0.5) { listo = true; alTerminar(); }
      }

      canvas.addEventListener('pointerdown', bajar);
      canvas.addEventListener('pointermove', mover);
      canvas.addEventListener('pointerup', subir);
      canvas.addEventListener('pointercancel', subir);
      limpiezas.push(() => {
        canvas.removeEventListener('pointerdown', bajar);
        canvas.removeEventListener('pointermove', mover);
        canvas.removeEventListener('pointerup', subir);
        canvas.removeEventListener('pointercancel', subir);
      });
    }

    /* ---------- Empezar donde se quedó ---------- */
    if (!estado) nuevaTarjeta(1);
    pintar();
  };
})();
