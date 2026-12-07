/* =====================================================================
   DÍA 9 · Crucigrama personalizado
   - Solo se escriben palabras + pistas en js/regalos.js (día 9); el
     tablero se arma solo buscando dónde se cruzan (siempre igual).
   - Toca una casilla para escribir; tocarla otra vez cambia entre
     horizontal y vertical. También se puede tocar una pista.
   - Las tildes no importan (á = a), la Ñ sí cuenta.
   - Mensaje secreto (opcional): cada palabra con  secreta: n  marca una
     casilla con un corazón numerado; esas letras llenan la fila del
     mensaje (mensajeSecreto) que se revela al completar el crucigrama.
   - Se guarda lo que va escribiendo; al completarlo bien sale el final.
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

  // Mayúsculas, sin tildes (pero respetando la Ñ) y solo letras
  function normalizar(txt) {
    return String(txt || '')
      .toUpperCase()
      .replace(/Ñ/g, '\u0001')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/\u0001/g, 'Ñ')
      .replace(/[^A-ZÑ]/g, '');
  }

  /* ---------- Arma el tablero a partir de la lista de palabras ---------- */
  function armar(lista) {
    const palabras = lista
      .map((p, i) => ({ texto: normalizar(p.respuesta), pista: p.pista || '', orden: i, secreta: Number(p.secreta) || 0 }))
      .filter((p) => p.texto.length > 1)
      .sort((a, b) => b.texto.length - a.texto.length || a.orden - b.orden);

    const letras = new Map(); // "f,c" → letra
    const sentidos = new Map(); // "f,c" → "h" / "v" / "hv"
    const colocadas = [];
    const k = (f, c) => `${f},${c}`;

    function cabe(p, f, c, dir) {
      const df = dir === 'v' ? 1 : 0;
      const dc = dir === 'h' ? 1 : 0;
      if (letras.has(k(f - df, c - dc)) || letras.has(k(f + df * p.length, c + dc * p.length))) return -1;
      let cruces = 0;
      for (let i = 0; i < p.length; i++) {
        const ff = f + df * i;
        const cc = c + dc * i;
        const actual = letras.get(k(ff, cc));
        if (actual) {
          if (actual !== p[i] || (sentidos.get(k(ff, cc)) || '').includes(dir)) return -1;
          cruces++;
        } else if (dir === 'h' ? letras.has(k(ff - 1, cc)) || letras.has(k(ff + 1, cc))
                               : letras.has(k(ff, cc - 1)) || letras.has(k(ff, cc + 1))) {
          return -1;
        }
      }
      return cruces;
    }

    function poner(p, f, c, dir) {
      for (let i = 0; i < p.texto.length; i++) {
        const ff = f + (dir === 'v' ? i : 0);
        const cc = c + (dir === 'h' ? i : 0);
        letras.set(k(ff, cc), p.texto[i]);
        sentidos.set(k(ff, cc), (sentidos.get(k(ff, cc)) || '') + dir);
      }
      colocadas.push(Object.assign({}, p, { f, c, dir }));
    }

    function limites(extra) {
      let f0 = Infinity, f1 = -Infinity, c0 = Infinity, c1 = -Infinity;
      const ver = (f, c) => { f0 = Math.min(f0, f); f1 = Math.max(f1, f); c0 = Math.min(c0, c); c1 = Math.max(c1, c); };
      letras.forEach((_, key) => { const [f, c] = key.split(',').map(Number); ver(f, c); });
      if (extra) {
        ver(extra.f, extra.c);
        ver(extra.f + (extra.dir === 'v' ? extra.n - 1 : 0), extra.c + (extra.dir === 'h' ? extra.n - 1 : 0));
      }
      return { f0, f1, c0, c1 };
    }

    palabras.forEach((p, idx) => {
      if (idx === 0) { poner(p, 0, 0, 'h'); return; }
      let mejor = null;
      letras.forEach((letra, key) => {
        const [f, c] = key.split(',').map(Number);
        for (let i = 0; i < p.texto.length; i++) {
          if (p.texto[i] !== letra) continue;
          ['h', 'v'].forEach((dir) => {
            const sf = dir === 'v' ? f - i : f;
            const sc = dir === 'h' ? c - i : c;
            const cruces = cabe(p.texto, sf, sc, dir);
            if (cruces < 1) return;
            const l = limites({ f: sf, c: sc, dir, n: p.texto.length });
            const alto = l.f1 - l.f0 + 1;
            const ancho = l.c1 - l.c0 + 1;
            // Más cruces y tablero más cuadrado y chico = mejor
            const puntaje = cruces * 100 - alto * ancho - Math.abs(alto - ancho) * 3;
            if (!mejor || puntaje > mejor.puntaje) mejor = { f: sf, c: sc, dir, puntaje };
          });
        }
      });
      if (mejor) {
        poner(p, mejor.f, mejor.c, mejor.dir);
      } else {
        // No cruza con nada: va suelta debajo
        const l = limites();
        if (cabe(p.texto, l.f1 + 2, l.c0, 'h') >= 0) poner(p, l.f1 + 2, l.c0, 'h');
        else console.warn('Crucigrama: no se pudo colocar', p.texto);
      }
    });

    // Mueve todo para empezar en 0,0 y numera
    const l = limites();
    colocadas.forEach((p) => { p.f -= l.f0; p.c -= l.c0; });
    const filas = l.f1 - l.f0 + 1;
    const cols = l.c1 - l.c0 + 1;
    const inicios = [...new Set(colocadas.map((p) => p.f * cols + p.c))].sort((a, b) => a - b);
    colocadas.forEach((p) => { p.num = inicios.indexOf(p.f * cols + p.c) + 1; });
    colocadas.sort((a, b) => a.num - b.num);
    return { palabras: colocadas, filas, cols };
  }

  window.EXPERIENCIAS.crucigrama = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-crucigrama`;
    const tablero = armar(r.palabras || []);
    const { filas, cols, palabras } = tablero;

    // Celdas: índice → { letra correcta, palabras a las que pertenece }
    const celdas = new Map();
    palabras.forEach((p, pi) => {
      for (let i = 0; i < p.texto.length; i++) {
        const idx = (p.f + (p.dir === 'v' ? i : 0)) * cols + (p.c + (p.dir === 'h' ? i : 0));
        const cel = celdas.get(idx) || { letra: p.texto[i], palabras: {} };
        cel.palabras[p.dir] = pi;
        celdas.set(idx, cel);
      }
    });
    const numeros = new Map(palabras.map((p) => [p.f * cols + p.c, p.num]));

    // Mensaje secreto: casilla de cada palabra que lleva la letra n.º "secreta"
    const mensaje = String(r.mensajeSecreto || '');
    const letrasMensaje = normalizar(mensaje);
    const secretas = new Map(); // idx de casilla → posición en el mensaje (1, 2, 3…)
    palabras.forEach((p) => {
      if (!p.secreta) return;
      const buscada = letrasMensaje[p.secreta - 1];
      for (let i = 0; i < p.texto.length; i++) {
        const idx = (p.f + (p.dir === 'v' ? i : 0)) * cols + (p.c + (p.dir === 'h' ? i : 0));
        if (p.texto[i] === buscada && !secretas.has(idx)) { secretas.set(idx, p.secreta); return; }
      }
      console.warn('Crucigrama: la palabra', p.texto, 'no tiene la letra', buscada);
    });
    const casillaDe = new Map([...secretas].map(([idx, n]) => [n, idx]));
    const firma = palabras.map((p) => `${p.texto}${p.f}${p.c}${p.dir}`).join('|');

    let guardado = api.leer(CLAVE, null);
    if (!guardado || guardado.firma !== firma) guardado = { firma, letras: {}, completo: false };
    const guardar = () => api.guardar(CLAVE, guardado);

    const celdasDe = (pi) => {
      const p = palabras[pi];
      return Array.from({ length: p.texto.length }, (_, i) => (p.f + (p.dir === 'v' ? i : 0)) * cols + (p.c + (p.dir === 'h' ? i : 0)));
    };

    function filaMensaje() {
      let n = 0;
      return mensaje.split(/(\s+)/).filter(Boolean).map((trozo) => {
        if (/^\s+$/.test(trozo)) return '<span class="cruci__hueco"></span>';
        return `<span class="cruci__grupo">${normalizar(trozo).split('').map(() => {
          n++;
          return `<span class="cruci__letra" data-pos="${n}"><small>${n}</small><b></b></span>`;
        }).join('')}</span>`;
      }).join('');
    }

    function pintarMensaje() {
      cuerpo.querySelectorAll('.cruci__letra').forEach((el) => {
        const n = Number(el.dataset.pos);
        const idx = casillaDe.get(n);
        const v = idx === undefined ? '' : guardado.letras[idx] || '';
        el.querySelector('b').textContent = v;
        el.classList.toggle('is-llena', !!v);
      });
    }

    const pistasHTML = (dir) => palabras
      .map((p, pi) => (p.dir === dir ? `<li><button type="button" class="cruci__pista" data-palabra="${pi}"><b>${p.num}</b> ${esc(p.pista)} <small>(${p.texto.length})</small></button></li>` : ''))
      .join('');

    let html = '';
    for (let idx = 0; idx < filas * cols; idx++) {
      const cel = celdas.get(idx);
      if (!cel) { html += '<span class="cruci__vacia" aria-hidden="true"></span>'; continue; }
      const num = numeros.get(idx);
      html += `
        <label class="cruci__celda${secretas.has(idx) ? ' is-secreta' : ''}" data-idx="${idx}">
          ${num ? `<span class="cruci__num" aria-hidden="true">${num}</span>` : ''}
          ${secretas.has(idx) ? `<span class="cruci__sec" aria-hidden="true">${secretas.get(idx)}</span>` : ''}
          <input class="cruci__input" data-idx="${idx}" maxlength="2" autocomplete="off" autocorrect="off"
            autocapitalize="characters" spellcheck="false" inputmode="text" aria-label="Casilla ${Math.floor(idx / cols) + 1}-${idx % cols + 1}"
            value="${esc(guardado.letras[idx] || '')}">
        </label>`;
    }

    api.abrirModal({
      icono: '✏️',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Crucigrama',
      variante: 'reward',
      ancho: 'wide',
      html: `
        ${r.intro ? `<div class="gift-msg cruci__intro">${api.formatearMensaje(r.intro)}</div>` : ''}
        <p class="cruci__actual" data-actual aria-live="polite">Toca una casilla para empezar</p>
        <div class="cruci__tablero" style="--cols:${cols}">${html}</div>
        ${secretas.size ? `
          <div class="cruci__mensaje" data-mensaje>
            <p class="cruci__mensaje-tit">♥ Mensaje secreto</p>
            <div class="cruci__mensaje-fila">${filaMensaje()}</div>
            <p class="cruci__mensaje-ayuda">Las letras de las casillas con corazón van llenando este mensaje</p>
          </div>` : ''}
        <div class="cruci__pistas">
          <section><h4>Horizontales →</h4><ol>${pistasHTML('h')}</ol></section>
          <section><h4>Verticales ↓</h4><ol>${pistasHTML('v')}</ol></section>
        </div>
        <p class="cruci__estado" data-estado aria-live="polite"></p>
        <div class="modal__actions">
          <button type="button" class="btn btn--ghost" data-accion="comprobar">Comprobar</button>
        </div>
        <div class="cruci__final" data-final hidden></div>`
    });

    const cuerpo = api.cuerpo();
    const inputs = new Map([...cuerpo.querySelectorAll('.cruci__input')].map((el) => [Number(el.dataset.idx), el]));
    const actual = cuerpo.querySelector('[data-actual]');
    const estadoEl = cuerpo.querySelector('[data-estado]');
    let dir = 'h';
    let palabraActiva = null;

    function resaltar(idx) {
      const cel = celdas.get(idx);
      if (!cel) return;
      if (cel.palabras[dir] === undefined) dir = dir === 'h' ? 'v' : 'h';
      palabraActiva = cel.palabras[dir];
      const enPalabra = new Set(celdasDe(palabraActiva));
      cuerpo.querySelectorAll('.cruci__celda').forEach((el) => {
        const i = Number(el.dataset.idx);
        el.classList.toggle('is-palabra', enPalabra.has(i));
        el.classList.toggle('is-activa', i === idx);
      });
      cuerpo.querySelectorAll('.cruci__pista').forEach((b) => b.classList.toggle('is-activa', Number(b.dataset.palabra) === palabraActiva));
      const p = palabras[palabraActiva];
      actual.innerHTML = `<b>${p.num} ${p.dir === 'h' ? 'Horizontal' : 'Vertical'}:</b> ${esc(p.pista)}`;
    }

    function mover(idx, paso) {
      const lista = celdasDe(palabraActiva);
      const pos = lista.indexOf(idx) + paso;
      if (pos >= 0 && pos < lista.length) inputs.get(lista[pos]).focus();
    }

    function revisarCompleto() {
      const todo = [...celdas.entries()].every(([i, cel]) => (guardado.letras[i] || '') === cel.letra);
      if (todo) ganar(true);
    }

    function ganar(recien) {
      const f = r.final || {};
      guardado.completo = true;
      guardar();
      inputs.forEach((el) => { el.readOnly = true; el.closest('.cruci__celda').classList.add('is-bien'); });
      pintarMensaje();
      const caja = cuerpo.querySelector('[data-mensaje]');
      if (caja) caja.classList.add('is-revelado');
      const box = cuerpo.querySelector('[data-final]');
      const cupon = f.cupon || null;
      box.innerHTML = `
        <h4 class="quiz__result-title">${esc(f.titulo || '¡Completo!')}</h4>
        <div class="gift-msg">${api.formatearMensaje(f.mensaje)}</div>
        ${cupon ? `
          <div class="coupon">
            <p class="coupon__kicker">🎟️ Vale por</p>
            <p class="coupon__title">${esc(cupon.titulo || '')}</p>
            <p class="coupon__fine">${esc(cupon.detalle || '')}</p>
          </div>
          <p class="cruci__captura">Mándame captura de este vale para cobrarlo!!</p>` : ''}`;
      box.hidden = false;
      cuerpo.querySelector('[data-accion="comprobar"]').hidden = true;
      estadoEl.textContent = '';
      actual.textContent = '¡Todo correcto!';
      if (recien) {
        api.lanzarConfeti(140);
        box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }

    let ultimoFoco = null;
    inputs.forEach((el, idx) => {
      el.addEventListener('focus', () => {
        resaltar(idx);
        el.select(); // así lo que escriba reemplaza la letra que había
      });
      // Tocar la misma casilla otra vez cambia de dirección
      el.addEventListener('pointerdown', () => {
        if (ultimoFoco === idx && document.activeElement === el) {
          const cel = celdas.get(idx);
          const otra = dir === 'h' ? 'v' : 'h';
          if (cel.palabras[otra] !== undefined) { dir = otra; resaltar(idx); }
        }
        ultimoFoco = idx;
      });
      el.addEventListener('input', () => {
        const letra = normalizar(el.value).slice(-1);
        el.value = letra;
        guardado.letras[idx] = letra;
        el.closest('.cruci__celda').classList.remove('is-mal');
        guardar();
        if (secretas.has(idx)) pintarMensaje();
        if (letra) { mover(idx, 1); revisarCompleto(); }
      });
      el.addEventListener('keydown', (e) => {
        const f = Math.floor(idx / cols);
        const c = idx % cols;
        const ir = (ff, cc) => { const d = inputs.get(ff * cols + cc); if (d) { e.preventDefault(); d.focus(); } };
        if (e.key === 'Backspace' && !el.value) { e.preventDefault(); mover(idx, -1); }
        else if (e.key === 'ArrowRight') { dir = 'h'; ir(f, c + 1); }
        else if (e.key === 'ArrowLeft') { dir = 'h'; ir(f, c - 1); }
        else if (e.key === 'ArrowDown') { dir = 'v'; ir(f + 1, c); }
        else if (e.key === 'ArrowUp') { dir = 'v'; ir(f - 1, c); }
      });
    });

    cuerpo.querySelectorAll('.cruci__pista').forEach((b) => {
      b.addEventListener('click', () => {
        const pi = Number(b.dataset.palabra);
        dir = palabras[pi].dir;
        const lista = celdasDe(pi);
        const vacia = lista.find((i) => !guardado.letras[i]);
        inputs.get(vacia === undefined ? lista[0] : vacia).focus();
      });
    });

    cuerpo.querySelector('[data-accion="comprobar"]').addEventListener('click', () => {
      let malas = 0;
      let vacias = 0;
      celdas.forEach((cel, i) => {
        const v = guardado.letras[i] || '';
        const caja = inputs.get(i).closest('.cruci__celda');
        if (!v) vacias++;
        else if (v !== cel.letra) { malas++; caja.classList.add('is-mal'); }
      });
      if (!malas && !vacias) { ganar(true); return; }
      estadoEl.textContent = malas
        ? `Hay ${malas} ${malas === 1 ? 'letra que no va' : 'letras que no van'} (en rojo)${vacias ? ` y faltan ${vacias}` : ''}.`
        : `Vas bien!! Solo faltan ${vacias} ${vacias === 1 ? 'letra' : 'letras'}.`;
    });

    pintarMensaje();
    if (guardado.completo) ganar(false);
  };
})();
