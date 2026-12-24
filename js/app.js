/* =====================================================================
   CALENDARIO DE ADVIENTO — Lógica principal
   ---------------------------------------------------------------------
   REGLAS DEL PROYECTO (para futuros chats · detalle en el archivo de reglas local)
   · Responder en español. Commits Conventional Commits en español, uno
     por día, SOLO a nombre de Luk-xz: nunca coautores ni otro
     contribuidor en commits, PRs ni archivos. No hacer push sin que lo pida.
   · Cada cambio se copia a la carpeta -Prueba (sincronizar-prueba.bat);
     lo único distinto entre las dos es modoPrueba en js/config.js.
   · Sin emojis de caras, ojos ni personas: usar !!, JAJAJ, :v, :'v.
   · Tono de broma y cariñoso; los textos personales los escribe Luk.
   · 12 y 24 son especiales (doradas), la 24 va al centro; cada casilla
     abre a las 7:00 a.m. hora Perú.
   · Un regalo interactivo nuevo = archivo en js/dias/ + tipo en
     regalos.js + ruta en SCRIPTS_DIAS + bloque CSS "Día X".
   · El progreso es COMPARTIDO para todos (servidor de Netlify): los
     regalos guardan solo con api.guardar/api.leer. No jugar en la página
     publicada para probar: se bloquea para ella. Probar en -Prueba.
   ===================================================================== */
(function () {
  'use strict';

  const C = window.CONFIG;
  const REGALOS = window.REGALOS || {};
  const TOTAL_DIAS = 24;
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const $$ = (sel, raiz = document) => Array.from(raiz.querySelectorAll(sel));

  /* Colores de cada casilla, elegidos a mano para que en escritorio
     no queden dos iguales juntas (12 y 24 son doradas). */
  const COLORES = {
    1: 'green-3', 2: 'green-2', 3: 'green-1', 4: 'green-1', 5: 'red-1', 6: 'green-1',
    7: 'red-2', 8: 'red-3', 9: 'green-2', 10: 'red-2', 11: 'red-1', 13: 'red-2',
    14: 'green-3', 15: 'green-1', 16: 'red-3', 17: 'red-3', 18: 'red-1', 19: 'green-2',
    20: 'red-2', 21: 'green-1', 22: 'green-3', 23: 'red-1'
  };

  const ICONOS = {
    candado: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* ===================================================================
     TIEMPO (todo se calcula en hora de Perú, UTC-5)
     =================================================================== */
  const esEntornoLocal =
    location.protocol === 'file:' ||
    ['localhost', '127.0.0.1', '::1', '[::1]'].includes(location.hostname);
  const params = new URLSearchParams(location.search);

  // Modo prueba (solo en tu computadora): ?simular=2026-12-12T07:00
  let desfase = 0;
  let fechaSimulada = null;
  if (esEntornoLocal && params.has('simular')) {
    const m = (params.get('simular') || '').match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](\d{1,2}):(\d{2}))?/);
    if (m) {
      fechaSimulada = Date.UTC(+m[1], +m[2] - 1, +m[3], (+m[4] || 0) - C.offsetUTC, +m[5] || 0);
      desfase = fechaSimulada - Date.now();
    }
  }

  const ahora = () => Date.now() + desfase;
  const horaDe = (dia) => (C.horasEspeciales && typeof C.horasEspeciales[dia] === 'number' ? C.horasEspeciales[dia] : C.horaDesbloqueo);
  const horaDesbloqueo = (dia) => Date.UTC(C.anio, 11, dia, horaDe(dia) - C.offsetUTC, 0, 0);
  const modoPrueba = C.modoPrueba === true;
  const estaDesbloqueado = (dia) => modoPrueba || ahora() >= horaDesbloqueo(dia);
  const esEspecial = (dia) => C.diasEspeciales.includes(dia);

  // Último día desbloqueado (0 = todavía no empieza)
  function ultimoDesbloqueado() {
    let ultimo = 0;
    for (let d = 1; d <= TOTAL_DIAS; d++) if (estaDesbloqueado(d)) ultimo = d;
    return ultimo;
  }

  const pad = (n) => String(n).padStart(2, '0');

  function partes(ms) {
    const t = Math.max(0, Math.floor(ms / 1000));
    return {
      d: Math.floor(t / 86400),
      h: Math.floor((t % 86400) / 3600),
      m: Math.floor((t % 3600) / 60),
      s: t % 60
    };
  }

  // "2 días y 04:12:09" o "04:12:09"
  function textoRestante(ms) {
    const p = partes(ms);
    const reloj = `${pad(p.h)}:${pad(p.m)}:${pad(p.s)}`;
    if (p.d === 0) return reloj;
    return `${p.d} ${p.d === 1 ? 'día' : 'días'} y ${reloj}`;
  }

  let formateador = null;
  try {
    formateador = new Intl.DateTimeFormat('es-PE', {
      timeZone: C.zonaHoraria,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      hour: 'numeric',
      minute: '2-digit'
    });
  } catch (e) { /* navegador muy antiguo */ }
  // Une "7:00 a. m." con espacios irrompibles para que no se parta en dos líneas
  const formatearFecha = (ms) =>
    (formateador ? formateador.format(new Date(ms)) : new Date(ms).toLocaleString())
      .replace(/\s*([ap])\.\s*m\./g, ' $1. m.');

  // Con año y segundos: "sábado, 12 de diciembre de 2026, 7:03:15 a. m."
  let formateadorExacto = null;
  try {
    formateadorExacto = new Intl.DateTimeFormat('es-PE', {
      timeZone: C.zonaHoraria,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit'
    });
  } catch (e) { /* navegador muy antiguo */ }
  const formatearFechaExacta = (ms) =>
    (formateadorExacto ? formateadorExacto.format(new Date(ms)) : new Date(ms).toLocaleString())
      .replace(/\s*([ap])\.\s*m\./g, ' $1. m.');

  /* ===================================================================
     PROGRESO COMPARTIDO
     Todo lo que se hace en la página (casillas abiertas, respuestas,
     juegos…) se guarda en el servidor (netlify/functions/estado.mjs),
     así vale para todos los dispositivos: si un juego ya se terminó,
     nadie más puede volver a intentarlo.
     - Se copia en localStorage para que la página funcione al instante.
     - Al cargar y antes de abrir cada casilla se trae lo del servidor
       (lo del servidor manda).
     - En la compu (file:// o localhost, ej. la carpeta -Prueba) no hay
       servidor: todo queda solo en ese navegador, como antes.
     =================================================================== */
  const PREFIJO = `adviento-${C.anio}-`;
  const URL_ESTADO = esEntornoLocal ? null : '/api/estado';
  const CLAVE_PENDIENTES = `${PREFIJO}_pendientes`; // cambios que aún no se pudieron subir (no se sincroniza)
  const pendientes = new Map();

  const leerLocal = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const escribirLocal = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* modo privado */ } };

  try {
    Object.entries(JSON.parse(leerLocal(CLAVE_PENDIENTES) || '{}')).forEach(([k, v]) => pendientes.set(k, v));
  } catch (e) { /* nada pendiente */ }

  let timerSubida = null;
  function guardarCompartido(clave, texto) {
    escribirLocal(clave, texto);
    if (!URL_ESTADO) return;
    pendientes.set(clave, texto);
    escribirLocal(CLAVE_PENDIENTES, JSON.stringify(Object.fromEntries(pendientes)));
    clearTimeout(timerSubida);
    timerSubida = setTimeout(subirPendientes, 400);
  }

  async function subirPendientes() {
    if (!URL_ESTADO || !pendientes.size) return;
    clearTimeout(timerSubida);
    const lote = Object.fromEntries(pendientes);
    try {
      const r = await fetch(URL_ESTADO, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cambios: lote }),
        keepalive: true
      });
      if (!r.ok) return;
      Object.entries(lote).forEach(([k, v]) => { if (pendientes.get(k) === v) pendientes.delete(k); });
      escribirLocal(CLAVE_PENDIENTES, JSON.stringify(Object.fromEntries(pendientes)));
    } catch (e) { /* sin internet: se reintenta en la próxima sincronización */ }
  }

  // Trae el progreso del servidor; devuelve true si lo logró
  async function traerCompartido(esperaMax = 4000) {
    if (!URL_ESTADO) return false;
    await subirPendientes();
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const t = setTimeout(() => { if (ctrl) ctrl.abort(); }, esperaMax);
    try {
      const r = await fetch(URL_ESTADO, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined });
      if (!r.ok) return false;
      const datos = await r.json();
      const remoto = datos || {};
      Object.entries(remoto).forEach(([k, v]) => {
        if (k.indexOf(PREFIJO) === 0 && typeof v === 'string' && !pendientes.has(k)) escribirLocal(k, v);
      });
      // Lo que este navegador tenía guardado de antes y el servidor todavía no, se sube
      let faltan = false;
      try {
        Object.keys(localStorage).forEach((k) => {
          if (k.indexOf(PREFIJO) === 0 && k !== CLAVE_PENDIENTES && !(k in remoto) && !pendientes.has(k)) {
            pendientes.set(k, localStorage.getItem(k));
            faltan = true;
          }
        });
      } catch (e) { /* sin almacenamiento */ }
      if (faltan) subirPendientes();
      // Casillas abiertas: se juntan las de este navegador con las del servidor
      const delServidor = leerAbiertos();
      delServidor.forEach((d) => abiertos.add(d));
      if (abiertos.size > delServidor.size) guardarAbiertos();
      return true;
    } catch (e) {
      return false;
    } finally {
      clearTimeout(t);
    }
  }

  /* ===================================================================
     CASILLAS ABIERTAS
     =================================================================== */
  const CLAVE = `adviento-${C.anio}-abiertos`;

  if (esEntornoLocal && params.has('reiniciar')) {
    // Borra casillas abiertas y el progreso de los regalos interactivos (quiz, matchs…)
    try {
      Object.keys(localStorage)
        .filter((k) => k.indexOf(`adviento-${C.anio}-`) === 0)
        .forEach((k) => localStorage.removeItem(k));
    } catch (e) { /* sin almacenamiento */ }
  }

  function leerAbiertos() {
    try {
      const v = JSON.parse(localStorage.getItem(CLAVE) || '[]');
      return new Set(Array.isArray(v) ? v : []);
    } catch (e) {
      return new Set();
    }
  }

  function guardarAbiertos() {
    guardarCompartido(CLAVE, JSON.stringify(Array.from(abiertos)));
  }

  const abiertos = leerAbiertos();

  /* ===================================================================
     UTILIDADES
     =================================================================== */
  const escapar = (txt) =>
    String(txt).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function aleatorio(lista, evitar) {
    if (!lista || !lista.length) return '';
    if (lista.length === 1) return lista[0];
    let x;
    do { x = lista[Math.floor(Math.random() * lista.length)]; } while (x === evitar);
    return x;
  }

  // Los mensajes los escribes tú en regalos.js, por eso se permite HTML sencillo.
  function formatearMensaje(texto, porDefecto = '') {
    const m = (texto || '').trim();
    if (!m) return porDefecto ? `<p>${escapar(porDefecto)}</p>` : '';
    if (/<[a-z][\s\S]*>/i.test(m)) return m;
    return `<p>${escapar(m).replace(/\n/g, '<br>')}</p>`;
  }

  function reiniciarAnimacion(el, clase) {
    if (!el) return;
    el.classList.remove(clase);
    void el.offsetWidth; // fuerza reflow para reiniciar la animación
    el.classList.add(clase);
    const fin = (e) => {
      if (e.target !== el) return;
      el.classList.remove(clase);
      el.removeEventListener('animationend', fin);
    };
    el.addEventListener('animationend', fin);
  }

  /* ===================================================================
     HEADER: menú móvil, sombra al hacer scroll y link activo
     =================================================================== */
  function iniciarHeader() {
    const header = $('#header');
    const toggle = $('#navToggle');
    const nav = $('#nav');

    const alScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    alScroll();
    window.addEventListener('scroll', alScroll, { passive: true });

    const cerrarMenu = () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú');
    };

    toggle.addEventListener('click', () => {
      const abierto = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(abierto));
      toggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });
    $$('.nav__link').forEach((a) => a.addEventListener('click', cerrarMenu));
    document.addEventListener('click', (e) => { if (!header.contains(e.target)) cerrarMenu(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarMenu(); });

    if ('IntersectionObserver' in window) {
      const links = new Map($$('.nav__link').map((a) => [a.getAttribute('href').slice(1), a]));
      const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          links.forEach((a) => a.classList.remove('is-active'));
          const link = links.get(entrada.target.id);
          if (link) link.classList.add('is-active');
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      links.forEach((_, id) => {
        const seccion = document.getElementById(id);
        if (seccion) observador.observe(seccion);
      });
    }
  }

  /* Nombre rotativo del header ("Navidad con *Rosa*" → nombre resaltado) */
  function iniciarRotador() {
    const el = $('#brandRotator');
    const frases = C.frasesHeader || [];
    if (!el || !frases.length) return;

    const pintar = (frase) => {
      el.textContent = '';
      frase.split('*').forEach((parte, i) => {
        if (!parte) return;
        if (i % 2) {
          const em = document.createElement('em');
          em.textContent = parte;
          el.appendChild(em);
        } else {
          el.appendChild(document.createTextNode(parte));
        }
      });
    };

    let i = 0;
    pintar(frases[0]);
    setInterval(() => {
      if (document.hidden) return;
      el.classList.add('is-out');
      setTimeout(() => {
        i = (i + 1) % frases.length;
        pintar(frases[i]);
        el.classList.remove('is-out');
        el.classList.add('is-pre');
        void el.offsetWidth;
        el.classList.remove('is-pre');
      }, 350);
    }, C.intervaloFrasesMs || 3200);
  }

  /* ===================================================================
     CALENDARIO
     =================================================================== */
  const botones = [];

  function crearCalendario() {
    const grid = $('#advent');
    const frag = document.createDocumentFragment();

    for (let dia = 1; dia <= TOTAL_DIAS; dia++) {
      const especial = esEspecial(dia);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `day ${especial ? 'day--gold' : `day--${COLORES[dia] || (dia % 2 ? 'red-1' : 'green-1')}`}`;
      b.dataset.day = String(dia);
      b.style.gridArea = `d${dia}`;
      b.innerHTML =
        (especial ? '<span class="day__shine" aria-hidden="true"></span>' : '') +
        `<span class="day__tag" aria-hidden="true"><span class="day__num">${dia}</span></span>` +
        '<span class="day__badge" aria-hidden="true"></span>' +
        (especial ? `<span class="day__label" aria-hidden="true">${dia === TOTAL_DIAS ? 'Nochebuena' : 'Especial'}</span>` : '');
      b.addEventListener('click', () => alTocarDia(dia));
      botones.push(b);
      frag.appendChild(b);
    }
    grid.appendChild(frag);
  }

  function actualizarCalendario() {
    const ultimo = ultimoDesbloqueado();

    botones.forEach((b, idx) => {
      const dia = idx + 1;
      const libre = dia <= ultimo;
      const abierto = libre && abiertos.has(dia);
      const badge = $('.day__badge', b);

      b.classList.toggle('is-locked', !libre);
      b.classList.toggle('is-available', libre && !abierto);
      b.classList.toggle('is-opened', abierto);

      let estado;
      if (!libre) {
        badge.innerHTML = ICONOS.candado;
        estado = `bloqueada, se abre el ${formatearFecha(horaDesbloqueo(dia))}`;
      } else if (!abierto) {
        badge.textContent = '¡Ábreme!';
        estado = 'disponible, ¡ábrela!';
      } else {
        badge.innerHTML = ICONOS.check;
        estado = 'ya abierta';
      }
      b.setAttribute('aria-label', `Casilla ${dia}${esEspecial(dia) ? ' (especial)' : ''}: ${estado}`);
    });

    actualizarProgreso(ultimo);
  }

  function actualizarProgreso(ultimo) {
    const n = Array.from(abiertos).filter((d) => d >= 1 && d <= ultimo).length;
    $('#progressText').textContent = `Has abierto ${n} de ${TOTAL_DIAS} casillas`;
    $('#progressFill').style.width = `${(n / TOTAL_DIAS) * 100}%`;
    $('#progressBar').setAttribute('aria-valuenow', String(n));
  }

  // Antes de abrir trae lo último del servidor, por si se jugó en otro dispositivo
  let abriendo = false;
  async function alTocarDia(dia) {
    if (!estaDesbloqueado(dia)) {
      mostrarBloqueo(dia);
      return;
    }
    if (abriendo) return;
    abriendo = true;
    const b = botones[dia - 1];
    if (URL_ESTADO) b.classList.add('is-cargando');
    try {
      await traerCompartido(2500);
    } finally {
      b.classList.remove('is-cargando');
      abriendo = false;
    }
    abrirRegalo(dia);
  }

  /* ---------- Casilla bloqueada: mensaje chistoso + cuenta regresiva ---------- */
  const intentos = {};
  let ultimoMensaje = null;

  function mostrarBloqueo(dia) {
    intentos[dia] = (intentos[dia] || 0) + 1;
    reiniciarAnimacion(botones[dia - 1], 'is-shaking');

    const plantilla = intentos[dia] === 1
      ? (C.mensajesBloqueo[dia] || aleatorio(C.mensajesInsistencia))
      : aleatorio(C.mensajesInsistencia, ultimoMensaje);
    ultimoMensaje = plantilla;

    const apodo = escapar(aleatorio(C.apodos));
    const mensaje = escapar(plantilla)
      .replace(/\{nombre\}/g, apodo)
      .replace(/\{t\}/g, '<strong data-restante></strong>');

    const contador = intentos[dia] > 1
      ? `<p class="modal__attempts">Intento n.º ${intentos[dia]}!!</p>`
      : '';

    abrirModal({
      icono: aleatorio(C.iconosBloqueo),
      etiqueta: `Casilla ${dia}`,
      titulo: aleatorio(C.titulosBloqueo),
      variante: esEspecial(dia) ? 'gold' : '',
      diaBloqueado: dia,
      html: `
        <p class="modal__msg">${mensaje}</p>
        <div class="countdown countdown--modal" data-countdown>${plantillaCountdown()}</div>
        <p class="modal__hint">🔓 Se abre el ${escapar(formatearFecha(horaDesbloqueo(dia)))} (hora Perú)</p>
        ${contador}
        <div class="modal__actions">
          <button type="button" class="btn btn--primary" data-close>${escapar(aleatorio(C.botonesBloqueo))}</button>
        </div>`
    });
  }

  /* ---------- Casilla desbloqueada: mostrar el regalo ---------- */
  function abrirRegalo(dia) {
    const esNuevo = !abiertos.has(dia);
    abiertos.add(dia);
    guardarAbiertos();
    reiniciarAnimacion(botones[dia - 1], 'is-popping');
    actualizarCalendario();
    actualizarHero();

    const r = REGALOS[dia] || {};
    const especial = esEspecial(dia);
    animoModal = r.animo || ''; // frase de ánimo que va debajo del regalo (días de examen)

    // Regalos interactivos (matchs, vinilo, quiz…): cada uno vive en js/dias/
    const experiencia = r.tipo && window.EXPERIENCIAS && window.EXPERIENCIAS[r.tipo];
    if (experiencia) {
      experiencia({ dia, regalo: r, especial, esNuevo, api: API });
      if (especial) lanzarConfeti(150);
      return;
    }

    let html = '';

    if (r.imagen) {
      html += `<img class="reward__img" src="${escapar(r.imagen)}" alt="${escapar(r.altImagen || `Regalo del día ${dia}`)}">`;
    }

    html += `<div class="reward__text">${formatearMensaje(r.mensaje, 'Tu sorpresa de hoy está en camino… 💗')}</div>`;

    const acciones = [];
    if (r.enlace) {
      acciones.push(`<a class="btn btn--primary" href="${escapar(r.enlace)}" target="_blank" rel="noopener noreferrer">${escapar(r.textoEnlace || 'Ver mi regalo 🎁')}</a>`);
    }
    acciones.push(`<button type="button" class="btn ${r.enlace ? 'btn--ghost' : 'btn--primary'}" data-close>Cerrar 💗</button>`);
    html += `<div class="modal__actions">${acciones.join('')}</div>`;

    abrirModal({
      icono: especial ? (dia === TOTAL_DIAS ? '🌟' : '✨') : '🎁',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || `Día ${dia}`,
      variante: especial ? 'gold' : 'reward',
      html,
      animo: animoModal
    });

    if (especial) lanzarConfeti(150);
    else if (esNuevo) lanzarConfeti(60);
  }

  /* ===================================================================
     CUENTAS REGRESIVAS
     =================================================================== */
  function plantillaCountdown() {
    const unidades = [['d', 'días'], ['h', 'horas'], ['m', 'min'], ['s', 'seg']];
    return unidades
      .map(([u, label]) => `<div class="countdown__unit"><span class="countdown__value" data-unit="${u}">00</span><span class="countdown__label">${label}</span></div>`)
      .join('');
  }

  function pintarCountdown(contenedor, ms) {
    const p = partes(ms);
    $$('[data-unit]', contenedor).forEach((el) => {
      const v = pad(p[el.dataset.unit]);
      if (el.textContent !== v) el.textContent = v;
    });
  }

  function actualizarHero() {
    const ultimo = ultimoDesbloqueado();
    const proximo = ultimo < TOTAL_DIAS ? ultimo + 1 : null;
    const titulo = $('#countdownTitle');
    const cd = $('#heroCountdown');
    const aviso = $('#heroNotice');

    if (proximo) {
      const t = proximo === 1 ? 'El calendario empieza en' : `La casilla ${proximo} se abre en`;
      if (titulo.textContent !== t) titulo.textContent = t;
      cd.hidden = false;
      pintarCountdown(cd, horaDesbloqueo(proximo) - ahora());
    } else {
      titulo.textContent = '¡Todas las casillas están abiertas!';
      cd.hidden = true;
    }

    let texto;
    if (ultimo === 0) texto = 'La primera sorpresa llega el 1 de diciembre a las 7:00 a.m. 🎄';
    else if (!abiertos.has(ultimo)) texto = `🎁 ¡La casilla ${ultimo} ya está lista para ti!`;
    else if (proximo) texto = horaDe(proximo) === C.horaDesbloqueo
      ? '💗 Ya abriste la sorpresa de hoy. ¡Vuelve mañana a las 7:00 a.m.!'
      : `💗 Ya abriste la sorpresa de hoy. La última se abre esta noche a las 12 en punto 🎄`;
    else texto = '🎄 ¡Feliz Navidad! Gracias por abrir cada casilla conmigo.';
    if (aviso.textContent !== texto) aviso.textContent = texto;
  }

  /* ===================================================================
     MENSAJE EMERGENTE (modal)
     =================================================================== */
  const modal = $('#modal');
  const dialogo = $('.modal__dialog', modal);
  let focoPrevio = null;
  let timerCierre = null;
  let diaModal = null;
  let limpiezaModal = null; // función que corre al cerrar (ej. detener la música)

  const clasesDialogo = (variante, ancho) =>
    ['modal__dialog', variante && `modal__dialog--${variante}`, ancho && `modal__dialog--${ancho}`]
      .filter(Boolean)
      .join(' ');

  function ejecutarLimpieza() {
    if (!limpiezaModal) return;
    const fn = limpiezaModal;
    limpiezaModal = null;
    try { fn(); } catch (e) { /* nada */ }
  }

  function abrirModal({ icono = '', etiqueta = '', titulo = '', html = '', variante = '', ancho = '', diaBloqueado = null, alCerrar = null, animo = '' }) {
    clearTimeout(timerCierre);
    if (modal.hidden) focoPrevio = document.activeElement;
    ejecutarLimpieza();
    cerrarSubmodal(true);

    $('#modalIcon').textContent = icono;
    reiniciarAnimacion($('#modalIcon'), 'is-bouncing');
    $('#modalKicker').textContent = etiqueta;
    $('#modalTitle').textContent = titulo;
    $('#modalBody').innerHTML = html;
    pintarAnimo(animo);
    dialogo.className = clasesDialogo(variante, ancho);
    diaModal = diaBloqueado;
    limpiezaModal = alCerrar;
    actualizarModal();

    modal.hidden = false;
    document.documentElement.classList.add('no-scroll');
    void modal.offsetWidth;
    modal.classList.add('is-open');
    dialogo.scrollTop = 0;
    dialogo.focus({ preventScroll: true });
  }

  // Frase de ánimo debajo del regalo (campo  animo  en regalos.js)
  let animoModal = '';
  function pintarAnimo(texto) {
    const caja = $('#modalAnimo');
    if (!caja) return;
    caja.hidden = !texto;
    caja.innerHTML = texto
      ? `<p class="modal__animo-tit">💌 Para tu examen de hoy</p><div class="modal__animo-txt">${formatearMensaje(texto)}</div>`
      : '';
  }

  function cerrarModal() {
    animoModal = '';
    if (modal.hidden) return;
    ejecutarLimpieza();
    cerrarSubmodal(true);
    modal.classList.remove('is-open');
    diaModal = null;
    document.documentElement.classList.remove('no-scroll');
    timerCierre = setTimeout(() => {
      modal.hidden = true;
      $('#modalBody').innerHTML = '';
      pintarAnimo('');
    }, 260);
    if (focoPrevio && typeof focoPrevio.focus === 'function') focoPrevio.focus({ preventScroll: true });
  }

  /* ---------- Segunda capa superpuesta (ej. anécdotas encima del regalo) ---------- */
  const sub = document.createElement('div');
  sub.className = 'modal modal--sub';
  sub.hidden = true;
  sub.innerHTML = `
    <div class="modal__backdrop" data-close-sub></div>
    <div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="subTitle" tabindex="-1">
      <button class="modal__close" type="button" data-close-sub aria-label="Cerrar">×</button>
      <div class="modal__icon" aria-hidden="true"></div>
      <h3 class="modal__title" id="subTitle"></h3>
      <div class="modal__body"></div>
    </div>`;
  document.body.appendChild(sub);
  const subDialogo = $('.modal__dialog', sub);
  let timerSub = null;
  let focoSub = null;

  function abrirSubmodal({ icono = '', titulo = '', html = '', variante = '', ancho = '' }) {
    clearTimeout(timerSub);
    if (sub.hidden) focoSub = document.activeElement;
    const icon = $('.modal__icon', sub);
    icon.textContent = icono;
    icon.hidden = !icono;
    $('.modal__title', sub).textContent = titulo;
    $('.modal__body', sub).innerHTML = html;
    subDialogo.className = clasesDialogo(variante, ancho);
    sub.hidden = false;
    void sub.offsetWidth;
    sub.classList.add('is-open');
    subDialogo.scrollTop = 0;
    subDialogo.focus({ preventScroll: true });
  }

  function cerrarSubmodal(inmediato) {
    if (sub.hidden) return;
    clearTimeout(timerSub);
    sub.classList.remove('is-open');
    if (inmediato === true) {
      sub.hidden = true;
      return;
    }
    timerSub = setTimeout(() => {
      sub.hidden = true;
      $('.modal__body', sub).innerHTML = '';
    }, 260);
    if (focoSub && typeof focoSub.focus === 'function') focoSub.focus({ preventScroll: true });
  }

  sub.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-sub]')) cerrarSubmodal();
  });

  /* Herramientas que reciben los regalos interactivos de js/dias/ */
  const API = {
    abrirModal: (opciones) => abrirModal(Object.assign({ animo: animoModal }, opciones)),
    cerrarModal,
    abrirSubmodal,
    cerrarSubmodal: () => cerrarSubmodal(),
    cuerpo: () => $('#modalBody'),
    cuerpoSub: () => $('.modal__body', sub),
    escapar,
    aleatorio,
    formatearMensaje,
    lanzarConfeti,
    // Fechas (mismas reglas que las casillas: 7:00 a.m. hora Perú; en modo prueba todo abierto)
    estaDesbloqueado,
    horaDesbloqueo,
    ahora,
    formatearFecha,
    formatearFechaExacta,
    partes,
    textoRestante,
    leer(clave, porDefecto = null) {
      try {
        const v = localStorage.getItem(`adviento-${C.anio}-${clave}`);
        return v === null ? porDefecto : JSON.parse(v);
      } catch (e) {
        return porDefecto;
      }
    },
    guardar(clave, valor) {
      guardarCompartido(`adviento-${C.anio}-${clave}`, JSON.stringify(valor));
    }
  };

  // Actualiza la cuenta regresiva del modal; si llega a 0, avisa que ya se puede abrir.
  function actualizarModal() {
    if (diaModal === null) return;
    const restante = horaDesbloqueo(diaModal) - ahora();

    if (restante <= 0) {
      const dia = diaModal;
      abrirModal({
        icono: '🎉',
        etiqueta: `Casilla ${dia}`,
        titulo: '¡Llegó la hora!',
        variante: esEspecial(dia) ? 'gold' : 'reward',
        html: `
          <p class="modal__msg">La casilla ${dia} acaba de desbloquearse. ¿La abrimos?</p>
          <div class="modal__actions">
            <button type="button" class="btn btn--primary" data-open-day="${dia}">Abrir ahora 🎁</button>
          </div>`
      });
      return;
    }

    const texto = textoRestante(restante);
    $$('[data-restante]', modal).forEach((el) => {
      if (el.textContent !== texto) el.textContent = texto;
    });
    const cd = $('[data-countdown]', modal);
    if (cd) pintarCountdown(cd, restante);
  }

  function iniciarModal() {
    modal.addEventListener('click', (e) => {
      const abrir = e.target.closest('[data-open-day]');
      if (abrir) {
        alTocarDia(Number(abrir.dataset.openDay));
        return;
      }
      if (e.target.closest('[data-close]')) cerrarModal();
    });

    document.addEventListener('keydown', (e) => {
      if (modal.hidden) return;
      const subAbierto = !sub.hidden;
      const activo = subAbierto ? subDialogo : dialogo;
      if (e.key === 'Escape') {
        if (subAbierto) cerrarSubmodal();
        else cerrarModal();
        return;
      }
      if (e.key !== 'Tab') return;
      // Mantiene el foco dentro de la capa visible
      const enfocables = $$('button, [href], input, [tabindex]:not([tabindex="-1"])', activo)
        .filter((el) => !el.disabled && el.offsetParent !== null);
      if (!enfocables.length) return;
      const primero = enfocables[0];
      const ultimo = enfocables[enfocables.length - 1];
      if (e.shiftKey && (document.activeElement === primero || document.activeElement === activo)) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    });
  }

  /* ===================================================================
     REDES SOCIALES: todas te dicen "Ya conoces todas, ¿qué haces acá?"
     =================================================================== */
  function iniciarRedes() {
    $$('[data-joke]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const red = a.dataset.red || 'mis redes';
        const texto = aleatorio(C.bromasRedes).replace(/\{red\}/g, red);
        abrirModal({
          icono: '💬',
          titulo: C.bromaRedesTitulo,
          variante: 'reward',
          html: `
            <p class="modal__msg">${escapar(texto)}</p>
            <div class="modal__actions">
              <a class="btn btn--ghost" href="${escapar(a.href)}" target="_blank" rel="noopener noreferrer" data-close>Ir igual!!</a>
              <button type="button" class="btn btn--primary" data-close>Me atrapaste!!</button>
            </div>`
        });
      });
    });
  }

  /* ===================================================================
     EFECTOS
     =================================================================== */
  function crearNieve() {
    const cont = $('#snow');
    if (!cont || reducirMovimiento) return;
    const cantidad = window.innerWidth < 600 ? 14 : 26;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < cantidad; i++) {
      const s = document.createElement('span');
      const petalo = Math.random() < 0.35;
      const tam = petalo ? 8 + Math.random() * 8 : 4 + Math.random() * 6;
      s.className = petalo ? 'flake flake--petal' : 'flake';
      s.style.cssText =
        `left:${(Math.random() * 100).toFixed(2)}%;` +
        `--size:${tam.toFixed(1)}px;` +
        `--dur:${(10 + Math.random() * 12).toFixed(1)}s;` +
        `--delay:-${(Math.random() * 22).toFixed(1)}s;` +
        `--drift:${Math.round(Math.random() * 90 - 45)}px;` +
        `--op:${(0.45 + Math.random() * 0.4).toFixed(2)}`;
      frag.appendChild(s);
    }
    cont.appendChild(frag);
  }

  function lanzarConfeti(cantidad) {
    if (reducirMovimiento) return;
    const colores = ['#DE5B7B', '#F2C94C', '#B9A6E3', '#A6D8B9', '#F2A0AB', '#FFFFFF', '#E78494'];
    const cont = document.createElement('div');
    cont.className = 'confetti';
    cont.setAttribute('aria-hidden', 'true');

    for (let i = 0; i < cantidad; i++) {
      const p = document.createElement('i');
      const w = 6 + Math.random() * 6;
      p.style.cssText =
        `left:${(Math.random() * 100).toFixed(2)}%;` +
        `width:${w.toFixed(1)}px;height:${(w * (1 + Math.random())).toFixed(1)}px;` +
        `background:${colores[i % colores.length]};` +
        `border-radius:${Math.random() < 0.3 ? '50%' : '2px'};` +
        `--dx:${Math.round(Math.random() * 240 - 120)}px;` +
        `--rot:${Math.round(360 + Math.random() * 720)}deg;` +
        `--dur:${(2.2 + Math.random() * 1.8).toFixed(2)}s;` +
        `--delay:${(Math.random() * 0.5).toFixed(2)}s`;
      cont.appendChild(p);
    }
    document.body.appendChild(cont);
    setTimeout(() => cont.remove(), 5000);
  }

  function mostrarAvisoSimulacion() {
    if (modoPrueba) {
      // Carpeta de prueba: aviso fijo + botón para borrar respuestas (quiz, matchs, abiertas)
      const aviso = document.createElement('div');
      aviso.className = 'sim-banner';
      aviso.innerHTML = '🧪 MODO PRUEBA · todas las casillas abiertas <button type="button" class="sim-banner__btn">🔄 Reiniciar</button>';
      aviso.querySelector('button').addEventListener('click', () => {
        try {
          Object.keys(localStorage)
            .filter((k) => k.indexOf(`adviento-${C.anio}-`) === 0)
            .forEach((k) => localStorage.removeItem(k));
        } catch (e) { /* sin almacenamiento */ }
        location.reload();
      });
      document.body.appendChild(aviso);
      return;
    }
    if (fechaSimulada === null) return;
    const aviso = document.createElement('div');
    aviso.className = 'sim-banner';
    aviso.textContent = `🧪 Modo prueba: simulando ${formatearFecha(fechaSimulada)} (hora Perú)`;
    document.body.appendChild(aviso);
  }

  /* ===================================================================
     INICIO
     =================================================================== */
  let conteoPrevio = -1;

  function tick() {
    const ultimo = ultimoDesbloqueado();
    if (ultimo !== conteoPrevio) {
      conteoPrevio = ultimo;
      actualizarCalendario();
    }
    actualizarHero();
    actualizarModal();
  }

  // Regalos interactivos: un archivo por día en js/dias/
  const SCRIPTS_DIAS = [
    'js/dias/dia-01-matchs.js',
    'js/dias/dia-02-vinilo.js',
    'js/dias/dia-03-quiz.js',
    'js/dias/dia-04-perro.js',
    'js/dias/dia-05-menu.js',
    'js/dias/dia-06-prefieres.js',
    'js/dias/dia-07-animos.js',
    'js/dias/dia-09-crucigrama.js',
    'js/dias/dia-10-sudoku.js',
    'js/dias/dia-11-raspa.js',
    'js/dias/dia-12-propuesta.js',
    'js/dias/dia-13-contrato.js',
    'js/dias/dia-14-wordle.js',
    'js/dias/dia-15-cielo.js',
    'js/dias/dia-16-tarot.js',
    'js/dias/dia-17-acrostico.js',
    'js/dias/dia-18-maquina.js',
    'js/dias/dia-19-cassette.js',
    'js/dias/dia-20-capsula.js',
    'js/dias/dia-21-gatitos.js',
    'js/dias/dia-22-dibujo.js',
    'js/dias/dia-23-canasta.js',
    'js/dias/dia-24-arbol.js'
  ];

  function cargarExperiencias() {
    SCRIPTS_DIAS.forEach((src) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      document.body.appendChild(s);
    });
  }

  // Trae el progreso del servidor y actualiza el tablero
  async function sincronizar() {
    if (await traerCompartido()) {
      actualizarCalendario();
      actualizarHero();
    }
  }

  function iniciar() {
    cargarExperiencias();
    const year = $('#year');
    if (year) year.textContent = String(C.anio);

    iniciarHeader();
    iniciarRotador();
    crearCalendario();
    iniciarModal();
    iniciarRedes();
    crearNieve();
    mostrarAvisoSimulacion();

    tick();
    setInterval(tick, 1000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) { tick(); sincronizar(); }
      else subirPendientes();
    });
    sincronizar();
  }

  iniciar();
})();
