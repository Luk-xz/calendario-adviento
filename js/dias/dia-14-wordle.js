/* =====================================================================
   DÍA 14 · Wordle del apodo + regalo de "feliz lunes"
   - Adivina la palabra secreta (un apodo) en 6 intentos, como Wordle:
     verde = letra en su lugar, amarillo = está pero en otro lugar,
     gris = no está. Se escribe con el teclado de la pantalla o el de
     la compu. No revisa diccionario: vale cualquier palabra del largo.
   - Gane o pierda, al terminar aparece una cajita con su regalo de
     lunes (una tarjeta con dibujito y mensaje).
   - Cada intento se guarda: cerrar y volver a abrir no reinicia nada.
   Palabra, textos y regalo en js/regalos.js (día 14).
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

  // Mayúsculas sin tildes ni espacios, pero respetando la Ñ
  const normalizar = (txt) => String(txt || '')
    .toUpperCase()
    .replace(/Ñ/g, '\u0001')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\u0001/g, 'Ñ')
    .replace(/[^A-ZÑ]/g, '');

  const FILAS_TECLADO = ['QWERTYUIOP', 'ASDFGHJKLÑ', '>ZXCVBNM<'];
  const PRIORIDAD = { no: 1, casi: 2, ok: 3 };

  window.EXPERIENCIAS.wordle = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-wordle`;
    const PALABRA = normalizar(r.palabra) || 'AMOR';
    const N = PALABRA.length;
    const MAX = r.intentos || 6;
    const apodo = r.apodo || (PALABRA.charAt(0) + PALABRA.slice(1).toLowerCase());
    const rellenar = (txt) => String(txt || '')
      .replace(/\{n\}/g, String(N))
      .replace(/\{palabra\}/g, PALABRA)
      .replace(/\{apodo\}/g, apodo);
    const regaloLunes = r.regalo || {};

    let estado = api.leer(CLAVE, null);
    if (!estado || !Array.isArray(estado.intentos)) estado = { intentos: [], fin: false, gano: false, abierto: false };
    const guardar = () => api.guardar(CLAVE, estado);

    let actual = '';
    let ocupado = false;
    const timers = [];
    const limpiezas = [() => timers.splice(0).forEach(clearTimeout)];

    api.abrirModal({
      icono: '🔤',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Adivina la palabra',
      variante: 'reward',
      ancho: 'wide',
      html: `
        <div class="wordle" data-escena>
          ${r.intro ? `<div class="wordle__intro">${api.formatearMensaje(rellenar(r.intro))}</div>` : ''}
          <div class="wordle__grid" style="--n:${N}" data-grid>
            ${Array.from({ length: MAX }, (_, f) => `
              <div class="wordle__fila" data-fila="${f}">
                ${Array.from({ length: N }, (_, i) => `<span class="wordle__celda" style="--i:${i}"></span>`).join('')}
              </div>`).join('')}
          </div>
          <p class="wordle__msg" data-msg aria-live="polite"></p>
          <div class="wordle__teclado" data-teclado>
            ${FILAS_TECLADO.map((fila) => `
              <div class="wordle__tfila">
                ${fila.split('').map((k) => {
                  if (k === '>') return '<button type="button" class="wordle__tecla wordle__tecla--ancha" data-k="ENTER">ENVIAR</button>';
                  if (k === '<') return '<button type="button" class="wordle__tecla wordle__tecla--ancha" data-k="BORRAR" aria-label="Borrar">⌫</button>';
                  return `<button type="button" class="wordle__tecla" data-k="${k}">${k}</button>`;
                }).join('')}
              </div>`).join('')}
          </div>
        </div>
        <div data-regalo></div>`,
      alCerrar: () => limpiezas.splice(0).forEach((fn) => fn())
    });

    const cuerpo = api.cuerpo();
    const filas = Array.from(cuerpo.querySelectorAll('[data-fila]'));
    const msg = cuerpo.querySelector('[data-msg]');
    const teclado = cuerpo.querySelector('[data-teclado]');
    const zonaRegalo = cuerpo.querySelector('[data-regalo]');

    /* ---------- Lógica de Wordle (con letras repetidas bien contadas) ---------- */
    function evaluar(intento) {
      const res = Array(N).fill('no');
      const quedan = {};
      for (let i = 0; i < N; i++) {
        if (intento[i] === PALABRA[i]) res[i] = 'ok';
        else quedan[PALABRA[i]] = (quedan[PALABRA[i]] || 0) + 1;
      }
      for (let i = 0; i < N; i++) {
        if (res[i] !== 'ok' && quedan[intento[i]] > 0) {
          res[i] = 'casi';
          quedan[intento[i]]--;
        }
      }
      return res;
    }

    function pintarFila(f, letras, resultado, animar) {
      const celdas = filas[f].querySelectorAll('.wordle__celda');
      celdas.forEach((c, i) => {
        c.textContent = letras[i] || '';
        c.classList.toggle('is-llena', !!letras[i]);
        if (resultado) {
          c.classList.add(`is-${resultado[i]}`);
          if (animar) c.classList.add('is-revelando');
        }
      });
    }

    function pintarTeclado() {
      const mejor = {};
      estado.intentos.forEach((p) => {
        evaluar(p).forEach((res, i) => {
          if (!mejor[p[i]] || PRIORIDAD[res] > PRIORIDAD[mejor[p[i]]]) mejor[p[i]] = res;
        });
      });
      teclado.querySelectorAll('[data-k]').forEach((b) => {
        const k = b.dataset.k;
        b.classList.remove('is-ok', 'is-casi', 'is-no');
        if (mejor[k]) b.classList.add(`is-${mejor[k]}`);
      });
    }

    function aviso(texto, tipo) {
      msg.textContent = texto || '';
      msg.className = `wordle__msg${tipo ? ` wordle__msg--${tipo}` : ''}`;
    }

    function sacudir(f) {
      filas[f].classList.remove('is-sacude');
      void filas[f].offsetWidth;
      filas[f].classList.add('is-sacude');
    }

    /* ---------- Escribir ---------- */
    function tecla(k) {
      if (estado.fin || ocupado) return;
      const f = estado.intentos.length;
      if (k === 'BORRAR') {
        actual = actual.slice(0, -1);
      } else if (k === 'ENTER') {
        enviar();
        return;
      } else if (actual.length < N) {
        actual += k;
      }
      aviso('');
      pintarFila(f, actual.split(''), null, false);
    }

    function enviar() {
      const f = estado.intentos.length;
      if (actual.length < N) {
        aviso(rellenar(r.faltan || 'Faltan letras: son {n}!!'), 'error');
        sacudir(f);
        return;
      }
      const intento = actual;
      actual = '';
      estado.intentos.push(intento);
      const gano = intento === PALABRA;
      if (gano || estado.intentos.length >= MAX) {
        estado.fin = true;
        estado.gano = gano;
      }
      guardar();

      ocupado = true;
      pintarFila(f, intento.split(''), evaluar(intento), true);
      timers.push(setTimeout(() => {
        ocupado = false;
        pintarTeclado();
        if (estado.fin) terminar(true);
      }, N * 150 + 550));
    }

    /* ---------- Fin del juego y regalo ---------- */
    function terminar(recien) {
      teclado.hidden = true;
      if (estado.gano) {
        aviso(rellenar(r.ganaste || '¡¡Adivinaste!! era {palabra}'), 'bien');
        const f = estado.intentos.length - 1;
        if (recien) {
          filas[f].classList.add('is-gano');
          api.lanzarConfeti(90);
        }
      } else {
        aviso(rellenar(r.perdiste || 'Era {palabra}!!'), 'casi');
      }
      timers.push(setTimeout(pintarRegalo, recien ? 900 : 0));
    }

    function pintarRegalo() {
      if (!estado.abierto) {
        zonaRegalo.innerHTML = `
          <button type="button" class="caja-lunes" data-abrir aria-label="Abrir tu regalo de lunes">
            <span class="caja-lunes__tapa" aria-hidden="true"></span>
            <span class="caja-lunes__caja" aria-hidden="true"></span>
            <span class="caja-lunes__txt">${esc(regaloLunes.boton || 'Toca tu regalo de lunes 🎁')}</span>
          </button>`;
        const caja = zonaRegalo.querySelector('[data-abrir]');
        caja.addEventListener('click', () => {
          if (caja.classList.contains('is-abriendo')) return;
          caja.classList.add('is-abriendo');
          estado.abierto = true;
          guardar();
          timers.push(setTimeout(() => {
            pintarTarjeta(true);
            api.lanzarConfeti(70);
          }, 650));
        });
        return;
      }
      pintarTarjeta(false);
    }

    function pintarTarjeta(recien) {
      zonaRegalo.innerHTML = `
        <article class="lunes${recien ? ' is-recien' : ''}">
          <div class="lunes__cielo" aria-hidden="true">
            <span class="lunes__nube lunes__nube--1"></span>
            <span class="lunes__nube lunes__nube--2"></span>
            <span class="lunes__sol">
              <span class="lunes__ojo lunes__ojo--i"></span><span class="lunes__ojo lunes__ojo--d"></span>
              <span class="lunes__cachete lunes__cachete--i"></span><span class="lunes__cachete lunes__cachete--d"></span>
              <span class="lunes__boca"></span>
            </span>
            <span class="lunes__taza">☕<i>💗</i><i>💗</i><i>💗</i></span>
          </div>
          <p class="lunes__tit">${esc(rellenar(regaloLunes.titulo || '¡Feliz lunes, {apodo}!'))}</p>
          <div class="lunes__txt">${api.formatearMensaje(rellenar(regaloLunes.mensaje))}</div>
          ${regaloLunes.firma ? `<p class="lunes__firma">${esc(regaloLunes.firma)}</p>` : ''}
        </article>
        <div class="modal__actions">
          <button type="button" class="btn btn--primary" data-close>Cerrar 💗</button>
        </div>`;
    }

    /* ---------- Teclados ---------- */
    teclado.addEventListener('click', (e) => {
      const b = e.target.closest('[data-k]');
      if (b) tecla(b.dataset.k);
    });

    const alTeclear = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || estado.fin) return;
      if (e.key === 'Enter') { e.preventDefault(); tecla('ENTER'); return; }
      if (e.key === 'Backspace') { e.preventDefault(); tecla('BORRAR'); return; }
      const k = e.key && e.key.length === 1 ? normalizar(e.key) : '';
      if (k.length === 1) { e.preventDefault(); tecla(k); }
    };
    document.addEventListener('keydown', alTeclear);
    limpiezas.push(() => document.removeEventListener('keydown', alTeclear));

    /* ---------- Estado guardado ---------- */
    estado.intentos.forEach((p, f) => pintarFila(f, p.split(''), evaluar(p), false));
    pintarTeclado();
    if (estado.fin) terminar(false);
  };
})();
