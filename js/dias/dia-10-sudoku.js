/* =====================================================================
   DÍA 10 · Sudoku de dificultad media
   - Se genera a partir de una semilla (js/regalos.js, día 10), así que
     siempre sale el mismo sudoku y tiene una sola solución.
   - Toca una casilla y luego un número del teclado de abajo (o usa el
     teclado de la compu). Los números repetidos se pintan en rojo.
   - Se guarda el avance; al resolverlo bien sale el mensaje final.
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

  /* ---------- Generador ---------- */
  function azar(semilla) {
    let a = semilla >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const FILA = (i) => Math.floor(i / 9);
  const COL = (i) => i % 9;
  const CAJA = (i) => Math.floor(FILA(i) / 3) * 3 + Math.floor(COL(i) / 3);
  const VECINOS = Array.from({ length: 81 }, (_, i) => {
    const s = new Set();
    for (let j = 0; j < 81; j++) {
      if (j !== i && (FILA(j) === FILA(i) || COL(j) === COL(i) || CAJA(j) === CAJA(i))) s.add(j);
    }
    return [...s];
  });

  function candidatos(t, i) {
    const usados = new Set(VECINOS[i].map((j) => t[j]));
    const out = [];
    for (let n = 1; n <= 9; n++) if (!usados.has(n)) out.push(n);
    return out;
  }

  // Cuenta soluciones (se detiene al llegar a "limite")
  function contar(t, limite) {
    let mejor = -1;
    let mejorCand = null;
    for (let i = 0; i < 81; i++) {
      if (t[i]) continue;
      const c = candidatos(t, i);
      if (!c.length) return 0;
      if (!mejorCand || c.length < mejorCand.length) { mejor = i; mejorCand = c; if (c.length === 1) break; }
    }
    if (mejor === -1) return 1;
    let total = 0;
    for (const n of mejorCand) {
      t[mejor] = n;
      total += contar(t, limite - total);
      t[mejor] = 0;
      if (total >= limite) break;
    }
    return total;
  }

  function llenar(t, rnd) {
    const i = t.indexOf(0);
    if (i === -1) return true;
    const c = candidatos(t, i);
    for (let k = c.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [c[k], c[j]] = [c[j], c[k]]; }
    for (const n of c) {
      t[i] = n;
      if (llenar(t, rnd)) return true;
    }
    t[i] = 0;
    return false;
  }

  function generar(semilla, pistas) {
    const rnd = azar(semilla);
    const solucion = new Array(81).fill(0);
    llenar(solucion, rnd);
    const tablero = solucion.slice();
    // Quita números de a pares simétricos mientras siga teniendo una sola solución
    const orden = Array.from({ length: 41 }, (_, i) => i);
    for (let k = orden.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [orden[k], orden[j]] = [orden[j], orden[k]]; }
    let quedan = 81;
    for (const i of orden) {
      if (quedan <= pistas) break;
      const par = 80 - i;
      const a = tablero[i];
      const b = tablero[par];
      tablero[i] = 0;
      tablero[par] = 0;
      if (contar(tablero.slice(), 2) === 1) quedan -= i === par ? 1 : 2;
      else { tablero[i] = a; tablero[par] = b; }
    }
    return { tablero, solucion };
  }

  window.EXPERIENCIAS.sudoku = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-sudoku`;
    const semilla = Number(r.semilla) || 1210;
    const pistas = Math.max(17, Number(r.pistas) || 32);
    const { tablero, solucion } = generar(semilla, pistas);
    const firma = `${semilla}-${pistas}`;

    let guardado = api.leer(CLAVE, null);
    if (!guardado || guardado.firma !== firma || !Array.isArray(guardado.valores)) {
      guardado = { firma, valores: tablero.slice(), completo: false };
    }
    const valores = guardado.valores;
    const guardar = () => api.guardar(CLAVE, guardado);
    let sel = null;

    let celdasHTML = '';
    for (let i = 0; i < 81; i++) {
      const fija = tablero[i] !== 0;
      const borde = `${COL(i) % 3 === 2 && COL(i) !== 8 ? ' b-der' : ''}${FILA(i) % 3 === 2 && FILA(i) !== 8 ? ' b-abajo' : ''}`;
      celdasHTML += `<button type="button" class="sudo__celda${fija ? ' is-fija' : ''}${borde}" data-i="${i}"
        aria-label="Fila ${FILA(i) + 1}, columna ${COL(i) + 1}${fija ? `, ${tablero[i]} fijo` : ''}">${valores[i] || ''}</button>`;
    }

    api.abrirModal({
      icono: '🔢',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Sudoku',
      variante: 'reward',
      ancho: 'wide',
      html: `
        ${r.intro ? `<div class="gift-msg sudo__intro">${api.formatearMensaje(r.intro)}</div>` : ''}
        <div class="sudo">
          <div class="sudo__tablero" role="grid" aria-label="Sudoku">${celdasHTML}</div>
          <div class="sudo__teclado" data-teclado>
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" class="sudo__tecla" data-n="${n}">${n}</button>`).join('')}
            <button type="button" class="sudo__tecla sudo__tecla--borrar" data-n="0" aria-label="Borrar">⌫</button>
          </div>
          <p class="sudo__estado" data-estado aria-live="polite">Toca una casilla vacía y luego un número</p>
        </div>
        <div class="sudo__final" data-final hidden></div>`,
      alCerrar: () => document.removeEventListener('keydown', teclado)
    });

    const cuerpo = api.cuerpo();
    const botones = [...cuerpo.querySelectorAll('.sudo__celda')];
    const estadoEl = cuerpo.querySelector('[data-estado]');

    function pintar() {
      const conflicto = new Set();
      for (let i = 0; i < 81; i++) {
        if (!valores[i]) continue;
        if (VECINOS[i].some((j) => valores[j] === valores[i])) conflicto.add(i);
      }
      const selVal = sel !== null ? valores[sel] : 0;
      botones.forEach((b, i) => {
        b.textContent = valores[i] || '';
        b.classList.toggle('is-sel', i === sel);
        b.classList.toggle('is-zona', sel !== null && i !== sel && VECINOS[sel].includes(i));
        b.classList.toggle('is-igual', !!selVal && i !== sel && valores[i] === selVal);
        b.classList.toggle('is-error', conflicto.has(i) && tablero[i] === 0);
      });
      // Atenúa los números que ya están las 9 veces
      cuerpo.querySelectorAll('.sudo__tecla[data-n]').forEach((t) => {
        const n = Number(t.dataset.n);
        if (n) t.classList.toggle('is-completo', valores.filter((v) => v === n).length >= 9);
      });
      return conflicto.size;
    }

    function escribir(n) {
      if (guardado.completo || sel === null || tablero[sel] !== 0) return;
      valores[sel] = n;
      guardar();
      const conflictos = pintar();
      const llenas = valores.every((v) => v);
      if (llenas && valores.every((v, i) => v === solucion[i])) ganar(true);
      else if (llenas) estadoEl.textContent = conflictos ? 'Hay números repetidos (en rojo), revísalos!!' : 'Algo no cuadra, revisa bien!!';
      else estadoEl.textContent = conflictos ? 'Ojo: hay números repetidos en rojo' : '';
    }

    function ganar(recien) {
      guardado.completo = true;
      guardar();
      sel = null;
      pintar();
      botones.forEach((b) => { b.disabled = true; b.classList.add('is-resuelto'); });
      cuerpo.querySelector('[data-teclado]').hidden = true;
      estadoEl.textContent = '¡¡Sudoku resuelto!!';
      const f = r.final || {};
      const box = cuerpo.querySelector('[data-final]');
      box.innerHTML = `
        <h4 class="quiz__result-title">${esc(f.titulo || '¡Lo resolviste!')}</h4>
        <div class="gift-msg">${api.formatearMensaje(f.mensaje)}</div>`;
      box.hidden = false;
      if (recien) {
        api.lanzarConfeti(160);
        box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }

    botones.forEach((b, i) => b.addEventListener('click', () => { sel = i; pintar(); }));
    cuerpo.querySelectorAll('.sudo__tecla').forEach((t) => t.addEventListener('click', () => escribir(Number(t.dataset.n))));

    function teclado(e) {
      if (guardado.completo) return;
      if (e.target.closest && e.target.closest('.modal--sub')) return;
      if (/^[1-9]$/.test(e.key)) { escribir(Number(e.key)); e.preventDefault(); }
      else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') { escribir(0); e.preventDefault(); }
      else if (sel !== null && e.key.indexOf('Arrow') === 0) {
        const f = FILA(sel) + (e.key === 'ArrowDown') - (e.key === 'ArrowUp');
        const c = COL(sel) + (e.key === 'ArrowRight') - (e.key === 'ArrowLeft');
        if (f >= 0 && f < 9 && c >= 0 && c < 9) { sel = f * 9 + c; pintar(); botones[sel].focus(); }
        e.preventDefault();
      }
    }
    document.addEventListener('keydown', teclado);

    pintar();
    if (guardado.completo) ganar(false);
  };
})();
