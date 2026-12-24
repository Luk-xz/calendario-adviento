/* =====================================================================
   DÍA 24 · Nochebuena: el árbol de nuestro calendario (casilla dorada)
   - Un árbol de Navidad en 3D hecho de lucecitas (canvas, sin librerías):
     se arma solito al abrir, gira solo y se puede girar con el dedo.
   - Abajo, una bandeja con un adorno por cada día del calendario (1 al 23).
     Al tocar uno, el árbol gira, el adorno vuela a su rama, se prenden más
     luces y sale el recuerdo de ese día. Tocar un adorno colgado lo repite.
   - Con todos colgados aparece la estrella: al ponerla se prende todo,
     hay fuegos artificiales, música de cajita (Noche de paz) y el
     "Feliz Navidad". Después, un sobre que se abre en 3D con la carta.
   - Al final, una impresora saca el recibo con el resumen de todo lo que
     hizo en el calendario (lo lee de lo que guardó cada día).
   - Se guarda qué adornos colgó, si puso la estrella, si abrió la carta y
     si imprimió el resumen.
   - Botón de pantalla completa para verlo en grande en el celular.
   Textos y adornos en js/regalos.js (día 24).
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
     no aquí. Que funcione bien en celular.
   ===================================================================== */
(function () {
  'use strict';

  window.EXPERIENCIAS = window.EXPERIENCIAS || {};

  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, k) => a + (b - a) * k;
  const easeOut = (k) => 1 - Math.pow(1 - k, 3);
  const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const rebote = (k) => 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2);

  // Azar con semilla: el árbol sale siempre igual
  function azar(semilla) {
    let s = semilla >>> 0;
    return () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  /* ---------- Colores ---------- */
  const rgb = (hex) => {
    const h = hex.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  };
  const rgba = (hex, a) => {
    const [r, g, b] = rgb(hex);
    return `rgba(${r},${g},${b},${a})`;
  };
  const mezcla = (h1, h2, k) => {
    const a = rgb(h1);
    const b = rgb(h2);
    return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k))).join(',')})`;
  };

  const VERDES = ['#1E6B4B', '#248257', '#2F9A68', '#3DB27A', '#56C98F', '#7FE0B0', '#A6F0C9'];
  const LUCES = ['#FFE6A6', '#FFC857', '#FF7EA6', '#C9B3FF', '#FF5C72', '#FFF4D6'];
  const PESO_LUZ = [3, 3, 2.2, 1.2, 1, 1.6];
  const GUIRNALDA = ['#FFD36B', '#FFB8D2'];
  const BOLAS = ['#DE5B7B', '#F2C94C', '#9C86E0', '#E0475B', '#3FB28A', '#F59AB8', '#6FA8E8'];
  const ORO = '#F2C94C';

  /* ---------- Sprites: se dibujan una vez y se reutilizan ---------- */
  function lienzo(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }
  function spritePunto(color, n = 24) {
    const c = lienzo(n, n);
    const g = c.getContext('2d');
    const m = n / 2;
    const gr = g.createRadialGradient(m, m, 0, m, m, m);
    gr.addColorStop(0, rgba(color, 1));
    gr.addColorStop(0.55, rgba(color, 0.85));
    gr.addColorStop(1, rgba(color, 0));
    g.fillStyle = gr;
    g.fillRect(0, 0, n, n);
    return c;
  }
  function spriteBrillo(color, n = 64) {
    const c = lienzo(n, n);
    const g = c.getContext('2d');
    const m = n / 2;
    const gr = g.createRadialGradient(m, m, 0, m, m, m);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.12, rgba(color, 1));
    gr.addColorStop(0.3, rgba(color, 0.5));
    gr.addColorStop(0.6, rgba(color, 0.12));
    gr.addColorStop(1, rgba(color, 0));
    g.fillStyle = gr;
    g.fillRect(0, 0, n, n);
    return c;
  }
  function spriteHalo(color, n = 128) {
    const c = lienzo(n, n);
    const g = c.getContext('2d');
    const m = n / 2;
    const gr = g.createRadialGradient(m, m, 0, m, m, m);
    gr.addColorStop(0, rgba(color, 0.6));
    gr.addColorStop(0.35, rgba(color, 0.22));
    gr.addColorStop(1, rgba(color, 0));
    g.fillStyle = gr;
    g.fillRect(0, 0, n, n);
    return c;
  }
  function spriteRayo() {
    const c = lienzo(24, 256);
    const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, 'rgba(255,214,110,0)');
    gr.addColorStop(0.7, 'rgba(255,214,110,.35)');
    gr.addColorStop(1, 'rgba(255,246,210,.95)');
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(12, 0);
    g.lineTo(24, 256);
    g.lineTo(0, 256);
    g.closePath();
    g.fill();
    return c;
  }
  // Destello en cruz (el "tin" de las cosas brillantes)
  function spriteDestello(n = 128) {
    const c = lienzo(n, n);
    const g = c.getContext('2d');
    const m = n / 2;
    const nucleo = g.createRadialGradient(m, m, 0, m, m, m * 0.35);
    nucleo.addColorStop(0, 'rgba(255,255,255,1)');
    nucleo.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = nucleo;
    g.fillRect(0, 0, n, n);
    const linea = (ang, largo, grosor) => {
      g.save();
      g.translate(m, m);
      g.rotate(ang);
      const lg = g.createLinearGradient(-largo, 0, largo, 0);
      lg.addColorStop(0, 'rgba(255,255,255,0)');
      lg.addColorStop(0.5, 'rgba(255,255,255,1)');
      lg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = lg;
      g.beginPath();
      g.ellipse(0, 0, largo, grosor, 0, 0, TAU);
      g.fill();
      g.restore();
    };
    linea(0, m, 2.2);
    linea(Math.PI / 2, m, 2.2);
    linea(Math.PI / 4, m * 0.5, 1.4);
    linea(-Math.PI / 4, m * 0.5, 1.4);
    return c;
  }
  function puntasEstrella(x, y, r1, r2) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 ? r2 : r1;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
    }
    return pts;
  }
  // La estrella de la punta, tallada en facetas para que se vea en 3D
  function spriteEstrella() {
    const n = 200;
    const c = lienzo(n, n);
    const g = c.getContext('2d');
    const m = n / 2;
    const pts = puntasEstrella(m, m, 80, 34);
    const camino = () => {
      g.beginPath();
      pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.closePath();
    };
    g.shadowColor = 'rgba(255,200,90,.95)';
    g.shadowBlur = 22;
    const gr = g.createRadialGradient(m - 18, m - 22, 4, m, m, 86);
    gr.addColorStop(0, '#FFFBE8');
    gr.addColorStop(0.45, '#FFD966');
    gr.addColorStop(1, '#D99A1E');
    g.fillStyle = gr;
    camino();
    g.fill();
    g.shadowBlur = 0;
    for (let i = 0; i < 10; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[(i + 1) % 10];
      g.beginPath();
      g.moveTo(m, m);
      g.lineTo(x1, y1);
      g.lineTo(x2, y2);
      g.closePath();
      g.fillStyle = i % 2 ? 'rgba(255,255,255,.3)' : 'rgba(150,90,0,.17)';
      g.fill();
    }
    g.lineWidth = 3;
    g.lineJoin = 'round';
    g.strokeStyle = '#FFF4C8';
    camino();
    g.stroke();
    g.fillStyle = 'rgba(255,255,255,.85)';
    g.beginPath();
    g.ellipse(m - 16, m - 26, 9, 4.5, -0.6, 0, TAU);
    g.fill();
    return c;
  }
  // Bola de Navidad brillante (con tapita dorada y ganchito)
  function spriteBola(color) {
    const n = 96;
    const c = lienzo(n, n + 8);
    const g = c.getContext('2d');
    const cx = n / 2;
    const cy = n / 2 + 10;
    const r = 36;
    g.strokeStyle = '#EAD9A0';
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(cx, cy - r - 9, 4.5, Math.PI, 0);
    g.stroke();
    const tg = g.createLinearGradient(cx - 8, 0, cx + 8, 0);
    tg.addColorStop(0, '#B8860B');
    tg.addColorStop(0.5, '#FFF0B0');
    tg.addColorStop(1, '#A87400');
    g.fillStyle = tg;
    g.fillRect(cx - 8, cy - r - 6, 16, 9);
    const base = g.createRadialGradient(cx - r * 0.38, cy - r * 0.42, r * 0.06, cx, cy, r);
    base.addColorStop(0, mezcla(color, '#FFFFFF', 0.7));
    base.addColorStop(0.35, mezcla(color, '#FFFFFF', 0.12));
    base.addColorStop(0.75, color);
    base.addColorStop(1, mezcla(color, '#000000', 0.5));
    g.fillStyle = base;
    g.beginPath();
    g.arc(cx, cy, r, 0, TAU);
    g.fill();
    const ref = g.createRadialGradient(cx + r * 0.2, cy + r * 0.62, 0, cx + r * 0.2, cy + r * 0.62, r * 0.55);
    ref.addColorStop(0, 'rgba(255,255,255,.35)');
    ref.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = ref;
    g.beginPath();
    g.arc(cx, cy, r, 0, TAU);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,.92)';
    g.beginPath();
    g.ellipse(cx - r * 0.36, cy - r * 0.44, r * 0.22, r * 0.12, -0.7, 0, TAU);
    g.fill();
    g.beginPath();
    g.arc(cx - r * 0.06, cy - r * 0.64, r * 0.05, 0, TAU);
    g.fill();
    return { c, cx, cy, rb: r };
  }

  /* ---------- Sonido (sin archivos) ---------- */
  function crearAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      return AC ? new AC() : null;
    } catch (e) {
      return null;
    }
  }
  // Nota con varios armónicos que se apagan (campana o cajita de música)
  function nota(a, destino, f, cuando, vol, dur, parciales) {
    parciales.forEach(([m, v]) => {
      try {
        const o = a.createOscillator();
        const g = a.createGain();
        o.type = 'sine';
        o.frequency.value = f * m;
        g.gain.setValueAtTime(0.0001, cuando);
        g.gain.exponentialRampToValueAtTime(vol * v, cuando + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, cuando + dur / Math.sqrt(m));
        o.connect(g);
        g.connect(destino);
        o.start(cuando);
        o.stop(cuando + dur / Math.sqrt(m) + 0.05);
      } catch (e) { /* sin sonido */ }
    });
  }
  const CAMPANA = [[1, 1], [2.76, 0.35], [5.4, 0.12]];
  const CAJITA = [[1, 1], [2, 0.28], [3.01, 0.08]];

  // Noche de paz (dominio público): [frecuencia, tiempos]
  const NOCHE_DE_PAZ = [
    [392, 1.5], [440, 0.5], [392, 1], [329.63, 3],
    [392, 1.5], [440, 0.5], [392, 1], [329.63, 3],
    [587.33, 2], [587.33, 1], [493.88, 3],
    [523.25, 2], [523.25, 1], [392, 3],
    [440, 2], [440, 1], [523.25, 1.5], [493.88, 0.5], [440, 1],
    [392, 1.5], [440, 0.5], [392, 1], [329.63, 3],
    [440, 2], [440, 1], [523.25, 1.5], [493.88, 0.5], [440, 1],
    [392, 1.5], [440, 0.5], [392, 1], [329.63, 3],
    [587.33, 2], [587.33, 1], [698.46, 1.5], [587.33, 0.5], [493.88, 1],
    [523.25, 3], [659.25, 3],
    [523.25, 1.5], [392, 0.5], [329.63, 1], [392, 1.5], [349.23, 0.5], [293.66, 1],
    [261.63, 3]
  ];
  const ACORDES = 'C C C C G G C C F F C C F F C C G G C C C G C'.split(' ');
  const TONOS = { C: [130.81, 164.81, 196], G: [98, 123.47, 146.83], F: [87.31, 110, 130.81] };

  const ICONO_GRANDE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICONO_CHICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  window.EXPERIENCIAS.arbol = function ({ dia, regalo: r, especial, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-arbol`;
    const adornos = (r.adornos || []).filter((a) => a && a.dia);
    const total = adornos.length;
    const porDia = (d) => adornos.find((a) => a.dia === d);
    const carta = r.carta || {};
    const reducir = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    // Dato real del día 12: la hora exacta en que dijo que sí
    let horaSi = 'esa noche';
    try {
      const p12 = api.leer('dia-12-propuesta', null);
      if (p12 && typeof p12.si === 'number') {
        horaSi = `a las ${new Date(p12.si).toLocaleTimeString('es-PE', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Lima' })}`;
      }
    } catch (e) { /* sin hora */ }
    // Dato real del día 22: en cuántos movimientos armó el rompecabezas
    let movsRompe = '';
    try {
      const d22 = api.leer('dia-22-dibujo', null);
      if (d22 && d22.armado && typeof d22.movs === 'number') movsRompe = ` en ${d22.movs} movimientos`;
    } catch (e) { /* sin dato */ }
    // Dato real del día 23: cuántas veces tocó el botón de día malo
    let sos = 'ni una vez';
    try {
      const d23 = api.leer('dia-23-canasta', null);
      const n = d23 && Number(d23.emergencia);
      if (n) sos = n === 1 ? '1 vez' : `${n} veces`;
    } catch (e) { /* sin dato */ }
    const rellenar = (txt) => String(txt || '')
      .replace(/\{horaSi\}/g, horaSi)
      .replace(/\{movs\}/g, movsRompe)
      .replace(/\{sos\}/g, sos);

    /* ---------- Estado guardado ---------- */
    let estado = api.leer(CLAVE, null);
    if (!estado || !Array.isArray(estado.colgados)) estado = { colgados: [], estrella: false, carta: false };
    estado.colgados = estado.colgados.filter((d, i, arr) => porDia(d) && arr.indexOf(d) === i);
    const guardar = () => api.guardar(CLAVE, estado);
    const colgado = (d) => estado.colgados.indexOf(d) !== -1;
    const todos = () => estado.colgados.length >= total;
    const colorDe = (d) => (d === 12 ? ORO : BOLAS[(d * 3) % BOLAS.length]);

    /* ---------- Resumen de todo el calendario ----------
       Cada "dato" lee lo que ella hizo ese día. Si no hay nada guardado,
       devuelve null y esa línea no sale en el recibo. */
    const resumen = r.resumen || {};
    const REG = window.REGALOS || {};
    const LIMA = { timeZone: 'America/Lima' };
    const fechaLarga = (ms) => new Date(ms).toLocaleDateString('es-PE', Object.assign({ day: 'numeric', month: 'long' }, LIMA));
    const horaCorta = (ms) => new Date(ms).toLocaleTimeString('es-PE', Object.assign({ hour: 'numeric', minute: '2-digit' }, LIMA));
    const veces = (n, uno, muchos) => `${n} ${n === 1 ? uno : muchos}`;
    const leerDia = (clave) => { try { return api.leer(clave, null); } catch (e) { return null; } };
    const preguntasDe = (d) => (REG[d] && Array.isArray(REG[d].preguntas) ? REG[d].preguntas : []);
    const DATOS = {
      quiz() {
        const s = leerDia('dia-3-quiz10');
        const pr = preguntasDe(3);
        if (!s || !Array.isArray(s.respuestas) || !pr.length || s.respuestas.some((x) => x === null)) return null;
        const n = s.respuestas.filter((x, i) => pr[i] && pr[i].opciones && pr[i].opciones[x] && pr[i].opciones[x].correcta).length;
        return { n, total: pr.length };
      },
      menu() {
        const s = leerDia('dia-5-menu');
        return s && Array.isArray(s.pedido) && s.pedido.length ? { platos: s.pedido.length } : null;
      },
      prefieres() {
        const s = leerDia('dia-6-prefieres');
        const pr = preguntasDe(6);
        if (!s || !Array.isArray(s.respuestas) || !pr.length || s.respuestas.some((x) => x === null)) return null;
        const n = pr.filter((q, i) => s.respuestas[i] === Number(q.yo) - 1).length;
        return { n, total: pr.length, pct: Math.round((n / pr.length) * 100) };
      },
      crucigrama() { const s = leerDia('dia-9-crucigrama'); return s && s.completo ? {} : null; },
      sudoku() { const s = leerDia('dia-10-sudoku'); return s && s.completo ? {} : null; },
      raspa() { const s = leerDia('dia-11-raspa'); return s && s.gano ? {} : null; },
      si() {
        const s = leerDia('dia-12-propuesta');
        if (!s || typeof s.si !== 'number') return null;
        const nos = Number(s.nos) || 0;
        return { hora: horaCorta(s.si), fecha: fechaLarga(s.si), nos, nosVeces: nos ? veces(nos, 'vez', 'veces') : 'ni una vez' };
      },
      contrato() { const s = leerDia('dia-13-contrato'); return s && typeof s.fecha === 'number' ? { fecha: fechaLarga(s.fecha) } : null; },
      wordle() {
        const s = leerDia('dia-14-wordle');
        return s && s.gano && Array.isArray(s.intentos) ? { intentos: veces(s.intentos.length, 'intento', 'intentos') } : null;
      },
      cielo() {
        const s = leerDia('dia-15-cielo');
        return s && Array.isArray(s.estrellas) && s.estrellas.length ? { estrellas: s.estrellas.length } : null;
      },
      tarot() { const s = leerDia('dia-16-tarot'); return s && s.conclusion ? {} : null; },
      maquina() {
        const s = leerDia('dia-18-maquina');
        if (!s || !Array.isArray(s.compras) || !s.compras.length) return null;
        const prods = (REG[18] && REG[18].productos) || [];
        const nombres = s.compras.map((c) => (prods.find((p) => p.codigo === c) || {}).nombre).filter(Boolean)
          .map((t) => t.charAt(0).toLowerCase() + t.slice(1));
        if (!nombres.length) return null;
        const cosas = nombres.length > 1 ? `${nombres.slice(0, -1).join(', ')} y ${nombres[nombres.length - 1]}` : nombres[0];
        return { cosas, n: nombres.length };
      },
      capsula() { const s = leerDia('dia-20-capsula'); return s && typeof s.sellada === 'number' ? { fecha: fechaLarga(s.sellada) } : null; },
      gatitos() {
        const s = leerDia('dia-21-gatitos');
        if (!s || typeof s !== 'object') return null;
        return {
          partidas: Number(s.partidas) || 0,
          abrazos: Number(s.abrazos) || 0,
          deseos: Array.isArray(s.deseos) ? s.deseos.length : 0
        };
      },
      galeria() {
        const s = leerDia('dia-22-dibujo');
        return s && s.armado && typeof s.movs === 'number' ? { movs: s.movs } : null;
      },
      critica() {
        const s = leerDia('dia-22-dibujo');
        const c = s && s.critica;
        return c && c.estrellas ? { gotitas: c.estrellas, reaccion: c.reaccion || '' } : null;
      },
      emergencia() {
        const s = leerDia('dia-23-canasta');
        return s && typeof s.emergencia === 'number' ? { veces: s.emergencia, vecesTxt: veces(s.emergencia, 'vez', 'veces') } : null;
      },
      adornos() { return { adornos: estado.colgados.length, total }; }
    };
    // Arma las líneas del recibo: {algo} se cambia por el dato real
    function lineasResumen() {
      return (Array.isArray(resumen.lineas) ? resumen.lineas : []).map((l) => {
        let datos = {};
        if (l.dato) {
          try { datos = DATOS[l.dato] ? DATOS[l.dato]() : null; } catch (e) { datos = null; }
          if (!datos) return null;
        }
        let falta = false;
        const llenar = (txt) => String(txt || '').replace(/\{(\w+)\}/g, (m, k) => {
          if (datos[k] === undefined || datos[k] === '') { falta = true; return ''; }
          return String(datos[k]);
        });
        const linea = { dia: l.dia, texto: llenar(l.texto), valor: llenar(l.valor) };
        return falta ? null : linea;
      }).filter(Boolean);
    }
    function pintarRecibo() {
      const lineas = lineasResumen();
      const tot = resumen.total || {};
      const hoy = new Date(api.ahora()).toLocaleDateString('es-PE', Object.assign({ day: '2-digit', month: '2-digit', year: 'numeric' }, LIMA));
      ui.papel.innerHTML = `
        <p class="nb-recibo__tienda">${esc(resumen.titulo || 'Calendario de Adviento')}</p>
        ${resumen.subtitulo ? `<p class="nb-recibo__sub">${esc(resumen.subtitulo)}</p>` : ''}
        <p class="nb-recibo__meta">${resumen.cliente ? `${esc(resumen.cliente)}<br>` : ''}${esc(hoy)} · casillas abiertas: 24/24</p>
        <ul class="nb-recibo__lineas">
          ${lineas.map((l) => `
            <li class="nb-recibo__linea">
              <span class="nb-recibo__texto">${l.dia ? `<b>D${String(l.dia).padStart(2, '0')}</b> ` : ''}${esc(l.texto)}</span>
              <span class="nb-recibo__valor">${esc(l.valor)}</span>
            </li>`).join('')}
        </ul>
        ${tot.valor ? `<p class="nb-recibo__total"><span>${esc(tot.texto || 'TOTAL')}</span><span>${esc(tot.valor)}</span></p>` : ''}
        ${resumen.formaPago ? `<p class="nb-recibo__pago">${esc(resumen.formaPago)}</p>` : ''}
        ${resumen.pie ? `<p class="nb-recibo__pie">${esc(resumen.pie)}</p>` : ''}
        <span class="nb-recibo__barras" aria-hidden="true"></span>
        ${resumen.codigo ? `<p class="nb-recibo__codigo">${esc(resumen.codigo)}</p>` : ''}`;
    }

    /* ---------- Limpieza ---------- */
    const timers = new Set();
    const luego = (fn, ms) => {
      const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
      timers.add(id);
      return id;
    };
    let raf = 0;
    let ro = null;
    let io = null;
    let ac = null;
    let musica = null;
    let tToast = 0;
    let full = false;

    api.abrirModal({
      icono: '🎄',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Feliz Nochebuena',
      variante: especial ? 'gold' : 'reward',
      ancho: 'wide',
      html: `
        <div class="arbol" data-raiz>
          ${r.intro ? `<div class="arbol__intro">${api.formatearMensaje(r.intro)}</div>` : ''}
          <div class="arbol__escena" data-escena>
            <span class="arbol__aurora" aria-hidden="true"></span>
            <canvas class="arbol__lienzo" data-lienzo role="img" aria-label="Árbol de Navidad en 3D con un adorno por cada día del calendario"></canvas>
            <span class="arbol__vineta" aria-hidden="true"></span>
            <span class="arbol__flash" data-flash aria-hidden="true"></span>
            <div class="arbol__arriba">
              <span class="arbol__cuenta" data-cuenta></span>
              <span class="arbol__botones">
                <button type="button" class="arbol__mini" data-musica hidden aria-label="Música">♪</button>
                <button type="button" class="arbol__mini" data-pantalla aria-label="Ver en pantalla completa">${ICONO_GRANDE}</button>
              </span>
            </div>
            <div class="arbol__abajo">
              <div class="arbol__toast" data-toast role="status"></div>
              <div class="arbol__felicita" data-felicita hidden>
                <p class="arbol__feliz">${esc(r.felicitacion || '¡Feliz Navidad!')}</p>
                ${r.subFelicitacion ? `<p class="arbol__sub">${esc(r.subFelicitacion)}</p>` : ''}
              </div>
              <p class="arbol__pista" data-pista></p>
              <div class="arbol__bandeja" data-bandeja></div>
              <button type="button" class="arbol__dorado" data-estrella hidden>${esc(r.botonEstrella || 'Poner la estrella')}</button>
              <button type="button" class="arbol__dorado" data-ir-carta hidden>${esc(r.botonCarta || 'Abrir tu carta')}</button>
            </div>
          </div>
          <section class="arbol__fin" data-fin hidden>
            <div class="nb-sobre" data-sobre>
              <div class="nb-sobre__cuerpo">
                <span class="nb-sobre__atras" aria-hidden="true"></span>
                <span class="nb-sobre__hoja" aria-hidden="true"><span>${esc(carta.para || 'Para ti')}</span></span>
                <svg class="nb-sobre__frente" viewBox="0 0 300 194" preserveAspectRatio="none" aria-hidden="true">
                  <defs><linearGradient id="nbFrente24" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3ECFF"/><stop offset="1" stop-color="#DACCF6"/></linearGradient></defs>
                  <path d="M1.5 1.5 L150 106 L298.5 1.5 L298.5 192.5 L1.5 192.5 Z" fill="url(#nbFrente24)" stroke="#4A3A5C" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
                  <path d="M1.5 192.5 L124 92 M298.5 192.5 L176 92" fill="none" stroke="#B9A6E3" stroke-width="2" vector-effect="non-scaling-stroke"/>
                  <path d="M14 180 H70 M230 180 H286" fill="none" stroke="#F2C94C" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
                </svg>
                <span class="nb-sobre__tapa" aria-hidden="true">
                  <svg class="nb-sobre__cara" viewBox="0 0 300 112" preserveAspectRatio="none">
                    <path d="M1.5 1.5 L150 108 L298.5 1.5 Z" fill="#E7DCFB" stroke="#4A3A5C" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
                    <path d="M34 9 L150 92 L266 9" fill="none" stroke="#F2C94C" stroke-width="2" stroke-dasharray="6 5" vector-effect="non-scaling-stroke"/>
                  </svg>
                  <svg class="nb-sobre__cara nb-sobre__cara--dentro" viewBox="0 0 300 112" preserveAspectRatio="none">
                    <path d="M1.5 110.5 L150 4 L298.5 110.5 Z" fill="#FBF7FF" stroke="#4A3A5C" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
                  </svg>
                </span>
                <button type="button" class="nb-sobre__sello" data-sello aria-label="Abrir la carta"><span>♥</span></button>
              </div>
              <p class="nb-sobre__pista">${esc(r.pistaSobre || 'toca el sello para abrir tu carta')}</p>
            </div>
            <article class="carta-animo nb-carta" data-hoja hidden>
              <span class="carta-animo__cinta" aria-hidden="true"></span>
              ${carta.para ? `<p class="carta-animo__para">${esc(carta.para)}</p>` : ''}
              <div class="carta-animo__texto">${api.formatearMensaje(carta.mensaje)}</div>
              ${carta.firma ? `<p class="carta-animo__firma">${esc(carta.firma)}</p>` : ''}
            </article>
            <section class="nb-recibo" data-recibo hidden>
              <div class="nb-recibo__impresora" aria-hidden="true"><span class="nb-recibo__luz"></span><span class="nb-recibo__ranura"></span></div>
              <div class="nb-recibo__salida"><div class="nb-recibo__papel" data-papel></div></div>
            </section>
            <div class="modal__actions" data-acciones hidden>
              ${Array.isArray(resumen.lineas) && resumen.lineas.length ? `<button type="button" class="btn btn--ghost" data-resumen>${esc(resumen.boton || 'Imprimir el resumen de tu calendario 🧾')}</button>` : ''}
              <button type="button" class="btn btn--primary" data-close>Cerrar 💗</button>
            </div>
          </section>
        </div>`,
      alCerrar: limpiar
    });

    const raiz = api.cuerpo().querySelector('[data-raiz]');
    const escena = raiz.querySelector('[data-escena]');
    const cv = raiz.querySelector('[data-lienzo]');
    const ctx = cv.getContext('2d');
    const el = (s) => raiz.querySelector(s);
    const ui = {
      cuenta: el('[data-cuenta]'),
      musica: el('[data-musica]'),
      pantalla: el('[data-pantalla]'),
      toast: el('[data-toast]'),
      felicita: el('[data-felicita]'),
      pista: el('[data-pista]'),
      bandeja: el('[data-bandeja]'),
      estrella: el('[data-estrella]'),
      irCarta: el('[data-ir-carta]'),
      flash: el('[data-flash]'),
      fin: el('[data-fin]'),
      sobre: el('[data-sobre]'),
      sello: el('[data-sello]'),
      hoja: el('[data-hoja]'),
      acciones: el('[data-acciones]'),
      recibo: el('[data-recibo]'),
      papel: el('[data-papel]'),
      btnResumen: el('[data-resumen]')
    };

    /* ---------- Sprites ---------- */
    const SPR = {
      verdes: VERDES.map((c) => spritePunto(c)),
      luces: LUCES.map((c) => spriteBrillo(c)),
      guirnalda: GUIRNALDA.map((c) => spriteBrillo(c, 48)),
      blanco: spriteBrillo('#FFFFFF', 48),
      halo: spriteHalo('#FFC46B'),
      haloRosa: spriteHalo('#FF8FB5'),
      rayo: spriteRayo(),
      estrella: spriteEstrella(),
      destello: spriteDestello(),
      nieve: spritePunto('#FFFFFF', 32)
    };
    const bolas = {};
    const brillosBola = {};
    const bola = (c) => bolas[c] || (bolas[c] = spriteBola(c));
    const brilloBola = (c) => brillosBola[c] || (brillosBola[c] = spriteBrillo(c, 64));

    /* ---------- Geometría del árbol (unidades: 1 = alto del árbol) ---------- */
    const rnd = azar(2412);
    const R = 0.38;
    const radioSuave = (y) => R * (0.05 + 0.95 * Math.pow(y, 0.9));
    const radio = (y) => radioSuave(y) * (0.78 + 0.22 * ((y * 4.3 + 0.15) % 1)); // pisos de ramas
    const movil0 = (escena.clientWidth || 360) < 560;

    function punto(x, y, z, extra) {
      const a = rnd() * TAU;
      const b = Math.acos(2 * rnd() - 1);
      const d = 0.9 + rnd() * 0.9;
      return Object.assign({
        x, y, z,
        sx: Math.cos(a) * Math.sin(b) * d,
        sy: Math.cos(b) * d * 0.8,
        sz: Math.sin(a) * Math.sin(b) * d,
        d: 0.1 + (y + 0.5) * 1.0 + rnd() * 0.4,
        px: 0, py: 0, pk: 1, pz: 0, e: 1
      }, extra);
    }
    const elegirLuz = () => {
      const tot = PESO_LUZ.reduce((s, p) => s + p, 0);
      let x = rnd() * tot;
      for (let i = 0; i < PESO_LUZ.length; i++) { x -= PESO_LUZ[i]; if (x <= 0) return i; }
      return 0;
    };

    const hojas = [];
    const NH = movil0 ? 1200 : 1800;
    for (let i = 0; i < NH; i++) {
      const y = Math.sqrt(rnd());
      const th = rnd() * TAU;
      const rr = radio(y) * (0.74 + 0.26 * Math.sqrt(rnd()));
      hojas.push(punto(Math.cos(th) * rr, y - 0.5, Math.sin(th) * rr, {
        s: 1.5 + rnd() * 2.1, c: Math.floor(rnd() * VERDES.length), a: 0.6 + rnd() * 0.4
      }));
    }
    // Nieve en las puntas de cada piso de ramas
    const nevadas = [];
    const BORDES = [1, 2, 3, 4].map((k) => (k - 0.15) / 4.3).concat([0.995]);
    for (let i = 0; i < (movil0 ? 170 : 240); i++) {
      const y = BORDES[i % BORDES.length] - rnd() * 0.035;
      const th = rnd() * TAU;
      const rr = radio(y) * (0.93 + 0.09 * rnd());
      nevadas.push(punto(Math.cos(th) * rr, y - 0.5, Math.sin(th) * rr, { s: 1.2 + rnd() * 1.4, a: 0.65 + rnd() * 0.35 }));
    }
    const luces = [];
    const NL = movil0 ? 190 : 260;
    for (let i = 0; i < NL; i++) {
      const y = 0.04 + 0.94 * Math.sqrt((i + rnd()) / NL);
      const th = rnd() * TAU;
      const rr = radio(y) * 1.01;
      luces.push(punto(Math.cos(th) * rr, y - 0.5, Math.sin(th) * rr, {
        c: elegirLuz(), ph: rnd() * TAU, sp: 1.4 + rnd() * 2.6, um: rnd(), s: 0.8 + rnd() * 0.6, yy: y
      }));
    }
    const escarcha = [];
    const NE = movil0 ? 90 : 140;
    for (let i = 0; i < NE; i++) {
      const y = 0.05 + 0.93 * Math.sqrt(rnd());
      const th = rnd() * TAU;
      const rr = radio(y) * 1.02;
      escarcha.push(punto(Math.cos(th) * rr, y - 0.5, Math.sin(th) * rr, { ph: rnd() * TAU, sp: 0.5 + rnd() * 1.3 }));
    }
    const NG = movil0 ? 140 : 200;
    const VUELTAS = 5.2;

    // Lugar de cada adorno: en espiral, del día 1 (arriba) al 23 (abajo)
    const lugares = adornos.map((a, k) => {
      const y = 0.17 + 0.78 * (k + 0.5) / Math.max(1, total);
      const th = k * 2.39996 + 0.5;
      const rr = radioSuave(y) * 0.93;
      return {
        dia: a.dia, th, yy: y,
        x: Math.cos(th) * rr, y: y - 0.5, z: Math.sin(th) * rr,
        col: colorDe(a.dia), grande: a.dia === 12, ph: rnd() * TAU,
        px: 0, py: 0, pk: 1, pz: 0, vis: false, rad: 0
      };
    });
    const lugarDe = (d) => lugares.find((l) => l.dia === d);

    /* ---------- Cámara ---------- */
    let W = 0;
    let H = 0;
    let S = 0;
    let cx = 0;
    let cy = 0;
    let u = 1;
    const DIST = 3;
    const PITCH = 0.17;
    const cp = Math.cos(PITCH);
    const sp = Math.sin(PITCH);
    let ang = 0.4;
    let ca = 1;
    let sa = 0;
    const velBase = reducir ? 0.12 : 0.32;
    let vel = velBase;

    function proy(p, x, y, z) {
      const x1 = x * ca + z * sa;
      const z1 = -x * sa + z * ca;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const k = DIST / (DIST + z2);
      p.px = cx + x1 * S * k;
      p.py = cy + y2 * S * k;
      p.pk = k;
      p.pz = z1;
    }
    const tmp = { px: 0, py: 0, pk: 1, pz: 0 };
    const pEstrella = { px: 0, py: 0, pk: 1, pz: 0 };
    const pBase = { px: 0, py: 0, pk: 1, pz: 0 };

    /* ---------- Fondo: cielo, nieve y bokeh ---------- */
    let cielo = [];
    let nieve = [];
    let bokeh = [];
    function crearFondo() {
      const r2 = Math.random;
      cielo = Array.from({ length: movil0 ? 60 : 95 }, () => ({ x: r2() * W, y: r2() * H * 0.7, s: 0.5 + r2() * 1.3, ph: r2() * TAU, sp: 0.6 + r2() * 2 }));
      nieve = Array.from({ length: movil0 ? 70 : 110 }, (_, i) => {
        const capa = i % 3 === 0 ? 1 : 0;
        return { x: r2() * W, y: r2() * H, r: capa ? 2 + r2() * 1.8 : 0.8 + r2() * 1.1, vy: capa ? 34 + r2() * 22 : 12 + r2() * 14, ph: r2() * TAU, capa };
      });
      bokeh = Array.from({ length: 7 }, () => ({ x: r2() * W, y: r2() * H, r: (22 + r2() * 40) * u, c: Math.floor(r2() * LUCES.length), vx: (r2() - 0.5) * 8, vy: -4 - r2() * 6, ph: r2() * TAU }));
    }

    // Cuerpo del árbol (no cambia al girar porque es redondo): se dibuja una
    // vez por tamaño, con volumen y la sombrita de cada piso de ramas
    let silueta = null;
    function crearSilueta() {
      // se dibuja chiquito y se agranda: así los bordes quedan suaves, como ramas
      const q = 0.42;
      silueta = lienzo(Math.max(1, Math.round(W * q)), Math.max(1, Math.round(H * q)));
      const g = silueta.getContext('2d');
      g.setTransform(q, 0, 0, q, 0, 0);
      const P = (x, y, z) => {
        const y2 = y * cp - z * sp;
        const z2 = y * sp + z * cp;
        const k = DIST / (DIST + z2);
        return [cx + x * S * k, cy + y2 * S * k];
      };
      const fleco = (y, lado) => radio(y) * 0.95 * (1 + 0.06 * Math.sin(y * 95 + lado) + 0.035 * Math.sin(y * 41 + 2 * lado));
      const pts = [];
      for (let i = 0; i <= 260; i++) pts.push(P(fleco(i / 260, 0), i / 260 - 0.5, 0));
      const rb = radio(1) * 0.95;
      for (let i = 0; i <= 40; i++) { const f = (i / 40) * Math.PI; pts.push(P(Math.cos(f) * rb, 0.5, -Math.sin(f) * rb * 0.6)); }
      for (let i = 260; i >= 0; i--) pts.push(P(-fleco(i / 260, 1.7), i / 260 - 0.5, 0));
      const camino = () => {
        g.beginPath();
        pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
        g.closePath();
      };
      const arriba = P(0, -0.5, 0)[1];
      const abajo = P(0, 0.5, -rb)[1];
      const gr = g.createLinearGradient(0, arriba, 0, abajo);
      gr.addColorStop(0, '#38AE78');
      gr.addColorStop(0.5, '#1C6B47');
      gr.addColorStop(1, 'rgba(11,53,36,.8)');
      g.shadowColor = 'rgba(90,230,160,.5)';
      g.shadowBlur = 9;
      g.fillStyle = gr;
      camino();
      g.fill();
      g.shadowBlur = 0;
      g.globalCompositeOperation = 'source-atop';
      const hw = radio(1) * S;
      const hg = g.createLinearGradient(cx - hw, 0, cx + hw, 0);
      hg.addColorStop(0, 'rgba(0,0,0,.5)');
      hg.addColorStop(0.38, 'rgba(255,255,255,.08)');
      hg.addColorStop(0.55, 'rgba(255,255,255,.03)');
      hg.addColorStop(1, 'rgba(0,0,0,.55)');
      g.fillStyle = hg;
      g.fillRect(0, 0, W, H);
      BORDES.slice(0, 4).forEach((yb) => {
        const py = P(0, yb - 0.5, 0)[1];
        const sg = g.createLinearGradient(0, py, 0, py + S * 0.05);
        sg.addColorStop(0, 'rgba(0,12,6,.28)');
        sg.addColorStop(1, 'rgba(0,12,6,0)');
        g.fillStyle = sg;
        g.fillRect(0, py, W, S * 0.05);
      });
    }

    function medir() {
      const rect = escena.getBoundingClientRect();
      W = Math.max(200, rect.width);
      H = Math.max(280, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      S = Math.min(H * 0.58, W * 1.08);
      cx = W / 2;
      cy = H * 0.42;
      u = S / 420;
      crearFondo();
      crearSilueta();
    }

    /* ---------- Partículas: chispas, fuegos, ondas ---------- */
    const chispas = [];
    const chispasCielo = [];
    function chispa(lista, x, y, vx, vy, vida, spr, s, g) {
      if (lista.length > 900) return;
      lista.push({ x, y, vx, vy, v: vida, m: vida, spr, s, g });
    }
    function explotar(lista, x, y, n, sprites, fuerza, gravedad, tam) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * TAU;
        const v = fuerza * (0.25 + 0.75 * Math.random()) * u;
        chispa(lista, x, y, Math.cos(a) * v, Math.sin(a) * v, 0.6 + Math.random() * 1, sprites[i % sprites.length], tam * (0.6 + Math.random() * 0.8), gravedad * u);
      }
    }
    function moverChispas(lista, dt) {
      const fr = 1 - Math.min(0.9, 1.3 * dt);
      for (let i = lista.length - 1; i >= 0; i--) {
        const p = lista[i];
        p.v -= dt;
        if (p.v <= 0) { lista[i] = lista[lista.length - 1]; lista.pop(); continue; }
        p.vx *= fr;
        p.vy = p.vy * fr + p.g * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
    }
    function pintarChispas(lista) {
      ctx.globalCompositeOperation = 'lighter';
      for (const p of lista) {
        const a = p.v / p.m;
        ctx.globalAlpha = Math.min(1, a * 1.4);
        const rad = p.s * u * (0.35 + 0.65 * a);
        ctx.drawImage(p.spr, p.x - rad, p.y - rad, rad * 2, rad * 2);
      }
    }
    let fuegos = [];
    const ondas = [];
    let fugaz = null;
    let proxFugaz = 4 + Math.random() * 5;

    function fuegoArtificial() {
      const x = W * (0.12 + 0.76 * Math.random());
      const y = H * (0.07 + 0.24 * Math.random());
      const c1 = SPR.luces[Math.floor(Math.random() * LUCES.length)];
      const c2 = SPR.luces[Math.floor(Math.random() * LUCES.length)];
      for (let i = 0; i < 64; i++) {
        const a = (i / 64) * TAU;
        const v = (110 + Math.random() * 60) * u;
        chispa(chispasCielo, x, y, Math.cos(a) * v, Math.sin(a) * v, 1.1 + Math.random() * 0.7, i % 3 ? c1 : c2, 6, 55 * u);
      }
      chispa(chispasCielo, x, y, 0, 0, 0.4, SPR.destello, 40, 0);
      sonidoFuego();
    }

    /* ---------- Sonidos ---------- */
    const audio = () => {
      if (!ac) ac = crearAudio();
      if (ac && ac.state === 'suspended') { try { ac.resume(); } catch (e) { /* nada */ } }
      return ac;
    };
    function campana(f, retraso, vol) {
      const a = audio();
      if (!a) return;
      nota(a, a.destination, f, a.currentTime + 0.01 + (retraso || 0), vol || 0.07, 1.8, CAMPANA);
    }
    function sonidoColgar() {
      campana(1318.5, 0, 0.07);
      [2093, 2637, 3136].forEach((f, i) => campana(f, 0.08 + i * 0.06, 0.025));
    }
    function sonidoFuego() {
      const a = ac;
      if (!a) return;
      nota(a, a.destination, 70 + Math.random() * 30, a.currentTime + 0.01, 0.12, 0.5, [[1, 1]]);
    }
    function sonidoSubida() {
      const a = audio();
      if (!a) return;
      try {
        const t0 = a.currentTime + 0.01;
        const o = a.createOscillator();
        const g = a.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(300, t0);
        o.frequency.exponentialRampToValueAtTime(1500, t0 + 1.2);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.05, t0 + 0.3);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.3);
        o.connect(g);
        g.connect(a.destination);
        o.start(t0);
        o.stop(t0 + 1.4);
      } catch (e) { /* nada */ }
      [1568, 1760, 2093, 2349, 2637].forEach((f, i) => campana(f, 0.2 + i * 0.18, 0.02));
    }
    function sonidoEstrella() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => campana(f, i * 0.05, 0.06));
      campana(130.81, 0, 0.08);
    }
    function tocarMusica() {
      const a = audio();
      if (!a) return;
      pararMusica();
      const master = a.createGain();
      master.gain.value = 0.9;
      master.connect(a.destination);
      const beat = 0.6;
      const t0 = a.currentTime + 0.15;
      let tt = t0;
      NOCHE_DE_PAZ.forEach(([f, d]) => { nota(a, master, f * 2, tt, 0.07, 1.6, CAJITA); tt += d * beat; });
      ACORDES.forEach((c, m) => {
        const [r1, r3, r5] = TONOS[c];
        const tm = t0 + m * 3 * beat;
        nota(a, master, r1, tm, 0.06, 2.4, [[1, 1], [2, 0.2]]);
        nota(a, master, r3 * 2, tm + beat, 0.022, 1.2, [[1, 1]]);
        nota(a, master, r5 * 2, tm + 2 * beat, 0.022, 1.2, [[1, 1]]);
      });
      const fin = luego(() => { if (musica && musica.master === master) pararMusica(); }, (tt - a.currentTime + 1.6) * 1000);
      musica = { master, fin };
      ui.musica.classList.add('is-sonando');
      ui.musica.setAttribute('aria-label', 'Parar la música');
    }
    function pararMusica() {
      if (!musica) return;
      const m = musica.master;
      try {
        m.gain.setTargetAtTime(0.0001, ac.currentTime, 0.08);
        setTimeout(() => { try { m.disconnect(); } catch (e) { /* nada */ } }, 500);
      } catch (e) { /* nada */ }
      clearTimeout(musica.fin);
      musica = null;
      ui.musica.classList.remove('is-sonando');
      ui.musica.setAttribute('aria-label', 'Tocar la música');
    }

    /* ---------- Escena en movimiento ---------- */
    let t = 0;
    let ultimo = performance.now();
    let visible = true;
    let calidad = 1;
    let muestras = 0;
    let nMuestras = 0;
    let introListo = reducir;
    let fiesta = !!estado.estrella;
    let tFiesta = -99;
    let estrellaArriba = !!estado.estrella;
    let brillo = 0;
    let brilloObjetivo = 0;
    let vuelo = null;
    let vueloEstrella = null;
    let arrastre = null;

    const calcularBrillo = () => {
      brilloObjetivo = fiesta ? 1 : (total ? estado.colgados.length / total : 1) * 0.92;
    };
    calcularBrillo();
    if (reducir) t = 4;

    const introGlobal = () => clamp(t / 2.2, 0, 1);
    const apareceLugar = (l) => (reducir ? 1 : rebote(clamp((t - 1.3 - l.yy * 0.9) / 0.55, 0, 1)));

    function actualizar(dt) {
      if (vuelo) {
        const e = clamp((t - vuelo.t0) / vuelo.dur, 0, 1);
        ang = lerp(vuelo.a0, vuelo.a1, easeInOut(Math.min(1, e * 1.15)));
      } else if (!(arrastre && arrastre.movio)) {
        vel += (velBase - vel) * Math.min(1, dt * (t - tFiesta < 4 ? 0.5 : 1.4));
        ang += vel * dt;
      }
      ca = Math.cos(ang);
      sa = Math.sin(ang);
      brillo += (brilloObjetivo - brillo) * Math.min(1, dt * (introListo ? 1.6 : 0.9));
      if (!introListo && t > 3.4) introListo = true;

      moverChispas(chispas, dt);
      moverChispas(chispasCielo, dt);
      while (fuegos.length && fuegos[0] <= t) { fuegos.shift(); fuegoArtificial(); }
      for (let i = ondas.length - 1; i >= 0; i--) if (t - ondas[i] > 1.2) ondas.splice(i, 1);

      if (!fugaz && t > proxFugaz && !reducir) {
        fugaz = { x: W * (0.05 + 0.45 * Math.random()), y: H * (0.03 + 0.18 * Math.random()), vx: (340 + Math.random() * 160) * u, vy: (110 + Math.random() * 60) * u, v: 0.9 };
        proxFugaz = t + 6 + Math.random() * 7;
      }
      if (fugaz) {
        fugaz.x += fugaz.vx * dt;
        fugaz.y += fugaz.vy * dt;
        fugaz.v -= dt;
        if (fugaz.v <= 0) fugaz = null;
      }
      for (const n of nieve) {
        n.y += n.vy * dt * (n.capa ? 1 : 0.8);
        n.x += Math.sin(t * 0.7 + n.ph) * 12 * dt;
        if (n.y > H + 6) { n.y = -6; n.x = Math.random() * W; }
      }
      for (const b of bokeh) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.y < -b.r) { b.y = H + b.r; b.x = Math.random() * W; }
      }
    }

    function pintarCielo() {
      ctx.globalCompositeOperation = 'lighter';
      for (const s of cielo) {
        ctx.globalAlpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.sp + s.ph));
        const rad = s.s * 2.2;
        ctx.drawImage(SPR.blanco, s.x - rad, s.y - rad, rad * 2, rad * 2);
      }
      if (fugaz) {
        const a = clamp(fugaz.v / 0.9, 0, 1);
        const largo = 0.22;
        const g = ctx.createLinearGradient(fugaz.x, fugaz.y, fugaz.x - fugaz.vx * largo, fugaz.y - fugaz.vy * largo);
        g.addColorStop(0, `rgba(255,255,255,${0.9 * a})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.globalAlpha = 1;
        ctx.strokeStyle = g;
        ctx.lineWidth = 2 * u;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(fugaz.x, fugaz.y);
        ctx.lineTo(fugaz.x - fugaz.vx * largo, fugaz.y - fugaz.vy * largo);
        ctx.stroke();
        ctx.globalAlpha = a;
        ctx.drawImage(SPR.destello, fugaz.x - 10 * u, fugaz.y - 10 * u, 20 * u, 20 * u);
      }
    }

    function pintarNieve(capa) {
      ctx.globalCompositeOperation = 'source-over';
      for (const n of nieve) {
        if (n.capa !== capa) continue;
        ctx.globalAlpha = capa ? 0.75 : 0.45;
        const rad = n.r * (capa ? 1.4 : 1.2);
        ctx.drawImage(SPR.nieve, n.x - rad, n.y - rad, rad * 2, rad * 2);
      }
    }

    function pintarBokeh() {
      ctx.globalCompositeOperation = 'lighter';
      for (const b of bokeh) {
        ctx.globalAlpha = (0.05 + 0.04 * Math.sin(t * 0.8 + b.ph)) * (0.4 + 0.6 * brillo);
        ctx.drawImage(SPR.luces[b.c], b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
      }
    }

    function pintarSuelo() {
      proy(pBase, 0, 0.5, 0);
      const by = pBase.py;
      const ig = introGlobal();
      // luz cálida que el árbol tira sobre la nieve
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = (0.2 + 0.5 * brillo) * ig;
      ctx.drawImage(SPR.halo, cx - S * 0.75, by - S * 0.2, S * 1.5, S * 0.42);
      // montoncito de nieve
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = ig;
      const g = ctx.createRadialGradient(cx, by + S * 0.03, S * 0.02, cx, by + S * 0.03, S * 0.5);
      g.addColorStop(0, 'rgba(255,255,255,.9)');
      g.addColorStop(0.45, 'rgba(226,218,250,.55)');
      g.addColorStop(1, 'rgba(226,218,250,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cx, by + S * 0.035, S * 0.5, S * 0.075, 0, 0, TAU);
      ctx.fill();
      // tronco
      const tw = S * 0.07;
      const tg = ctx.createLinearGradient(cx - tw / 2, 0, cx + tw / 2, 0);
      tg.addColorStop(0, '#3A2418');
      tg.addColorStop(0.45, '#8B5A3C');
      tg.addColorStop(1, '#2E1C12');
      ctx.fillStyle = tg;
      ctx.fillRect(cx - tw / 2, by - S * 0.03, tw, S * 0.065);
    }

    // Regalitos al pie del árbol
    const REGALOS = [
      { dx: -0.21, w: 0.11, h: 0.075, dy: 0.02, c: '#DE5B7B', cinta: '#F2C94C' },
      { dx: 0.22, w: 0.095, h: 0.095, dy: 0.022, c: '#9C86E0', cinta: '#FFB8D2' },
      { dx: 0.06, w: 0.085, h: 0.06, dy: 0.05, c: '#F2C94C', cinta: '#E0475B' },
      { dx: -0.07, w: 0.07, h: 0.05, dy: 0.06, c: '#3FB28A', cinta: '#FFF4D6' }
    ];
    function pintarRegalos() {
      const by = pBase.py;
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = introGlobal();
      ctx.lineWidth = Math.max(1, 1.2 * u);
      ctx.strokeStyle = 'rgba(25,12,40,.55)';
      for (const g of REGALOS) {
        const w = g.w * S;
        const h = g.h * S;
        const x = cx + g.dx * S;
        const y = by + g.dy * S;
        const cuerpo = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
        cuerpo.addColorStop(0, mezcla(g.c, '#FFFFFF', 0.25));
        cuerpo.addColorStop(0.5, g.c);
        cuerpo.addColorStop(1, mezcla(g.c, '#000000', 0.3));
        ctx.fillStyle = cuerpo;
        ctx.fillRect(x - w / 2, y - h, w, h);
        ctx.strokeRect(x - w / 2, y - h, w, h);
        ctx.fillStyle = mezcla(g.c, '#FFFFFF', 0.2);
        ctx.fillRect(x - w * 0.56, y - h - h * 0.22, w * 1.12, h * 0.24);
        ctx.strokeRect(x - w * 0.56, y - h - h * 0.22, w * 1.12, h * 0.24);
        ctx.fillStyle = g.cinta;
        ctx.fillRect(x - w * 0.08, y - h - h * 0.22, w * 0.16, h * 1.22);
        ctx.beginPath();
        ctx.ellipse(x - w * 0.15, y - h - h * 0.34, w * 0.15, h * 0.14, -0.5, 0, TAU);
        ctx.ellipse(x + w * 0.15, y - h - h * 0.34, w * 0.15, h * 0.14, 0.5, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,.22)';
        ctx.fillRect(x - w * 0.42, y - h * 0.9, w * 0.12, h * 0.75);
      }
    }

    function pintarBola(col, x, y, rad, alpha, num, f, ph) {
      const spr = bola(col);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.3 * alpha * (0.4 + 0.6 * brillo);
      const gr = rad * 2.8;
      ctx.drawImage(brilloBola(col), x - gr, y - gr, gr * 2, gr * 2);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = alpha;
      const k = rad / spr.rb;
      ctx.drawImage(spr.c, x - spr.cx * k, y - spr.cy * k, spr.c.width * k, spr.c.height * k);
      if (num && rad > 6) {
        ctx.font = `700 ${Math.max(7, Math.round(rad * 0.95))}px Quicksand, system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = Math.max(1.5, rad * 0.2);
        ctx.strokeStyle = 'rgba(40,20,50,.55)';
        ctx.strokeText(num, x, y + rad * 0.06);
        ctx.fillStyle = 'rgba(255,255,255,.96)';
        ctx.fillText(num, x, y + rad * 0.06);
      }
      if (f > 0.5) {
        const fl = Math.pow(Math.max(0, Math.sin(t * 1.1 + ph)), 14);
        if (fl > 0.03) {
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = fl;
          const d = rad * (0.4 + 1.8 * fl);
          ctx.drawImage(SPR.destello, x - rad * 0.38 - d, y - rad * 0.44 - d, d * 2, d * 2);
        }
      }
    }

    function proyectarTodo() {
      const intro = !introListo;
      const proyectar = (lista, paso) => {
        for (let i = 0; i < lista.length; i += paso) {
          const p = lista[i];
          if (intro) {
            const e = easeOut(clamp((t - p.d) / 1.4, 0, 1));
            p.e = e;
            proy(p, lerp(p.sx, p.x, e), lerp(p.sy, p.y, e), lerp(p.sz, p.z, e));
          } else {
            p.e = 1;
            proy(p, p.x, p.y, p.z);
          }
        }
      };
      proyectar(hojas, calidad);
      proyectar(nevadas, 1);
      proyectar(luces, 1);
      proyectar(escarcha, 1);
      lugares.forEach((l) => { l.vis = false; });
    }

    // Una mitad del árbol: primero la de atrás y luego la de adelante
    function pintarMitad(frente) {
      const lado = (pz) => (pz < 0) === frente;
      const prof = (pz) => clamp(0.5 - pz / (2 * R), 0, 1);

      ctx.globalCompositeOperation = 'source-over';
      const luzHojas = 0.72 + 0.28 * brillo;
      const gordo = calidad > 1 ? 1.25 : 1;
      for (let i = 0; i < hojas.length; i += calidad) {
        const p = hojas[i];
        if (!lado(p.pz)) continue;
        ctx.globalAlpha = p.a * (0.22 + 0.78 * prof(p.pz)) * luzHojas * p.e;
        const rad = p.s * u * p.pk * gordo;
        ctx.drawImage(SPR.verdes[p.c], p.px - rad, p.py - rad, rad * 2, rad * 2);
      }
      for (const p of nevadas) {
        if (!lado(p.pz)) continue;
        ctx.globalAlpha = p.a * (0.25 + 0.75 * prof(p.pz)) * p.e;
        const rad = p.s * u * p.pk;
        ctx.drawImage(SPR.nieve, p.px - rad, p.py - rad, rad * 2, rad * 2);
      }

      ctx.globalCompositeOperation = 'lighter';
      for (const p of escarcha) {
        if (!lado(p.pz)) continue;
        const fl = Math.pow(Math.max(0, Math.sin(t * p.sp + p.ph)), 10);
        if (fl < 0.02) continue;
        ctx.globalAlpha = fl * (0.3 + 0.7 * brillo) * p.e * (0.3 + 0.7 * prof(p.pz));
        const rad = (3 + 5 * fl) * u * p.pk;
        ctx.drawImage(SPR.destello, p.px - rad, p.py - rad, rad * 2, rad * 2);
      }

      const nivel = fiesta ? 1.2 : 0.06 + 0.94 * brillo;
      for (const p of luces) {
        if (!lado(p.pz)) continue;
        const on = clamp((nivel - p.um) * 8, 0, 1) * p.e;
        if (on <= 0.01) continue;
        let tw = 0.62 + 0.38 * Math.sin(t * p.sp + p.ph);
        if (fiesta) tw *= 0.6 + 0.4 * Math.sin(t * 3 - p.yy * 11);
        ctx.globalAlpha = clamp(on * tw * (0.3 + 0.7 * prof(p.pz)), 0, 1);
        const rad = (7.5 + 6.5 * tw) * p.s * u * p.pk;
        ctx.drawImage(SPR.luces[p.c], p.px - rad, p.py - rad, rad * 2, rad * 2);
      }

      const gA = clamp((brillo - 0.2) / 0.5, 0, 1) * introGlobal();
      if (gA > 0.01) {
        const paso = calidad > 2 ? 2 : 1;
        for (let g = 0; g < 2; g++) {
          for (let i = 0; i < NG; i += paso) {
            const uu = (i / NG + t * 0.02) % 1;
            const y = 0.03 + 0.95 * uu;
            const th = g * Math.PI + uu * VUELTAS * TAU;
            const rr = radioSuave(y) * 1.02;
            proy(tmp, Math.cos(th) * rr, y - 0.5, Math.sin(th) * rr);
            if (!lado(tmp.pz)) continue;
            ctx.globalAlpha = gA * (0.25 + 0.75 * prof(tmp.pz)) * (0.75 + 0.25 * Math.sin(t * 6 + i * 0.7));
            const rad = 4.4 * u * tmp.pk;
            ctx.drawImage(SPR.guirnalda[g], tmp.px - rad, tmp.py - rad, rad * 2, rad * 2);
          }
        }
      }

      for (const l of lugares) {
        if (!colgado(l.dia) || (vuelo && vuelo.dia === l.dia)) continue;
        proy(l, l.x, l.y, l.z);
        if (!lado(l.pz)) continue;
        const ap = apareceLugar(l);
        if (ap <= 0.01) continue;
        const f = prof(l.pz);
        const rad = (l.grande ? 0.03 : 0.023) * S * l.pk * ap;
        pintarBola(l.col, l.px, l.py, rad, 0.45 + 0.55 * f, frente && f > 0.55 ? String(l.dia) : '', f, l.ph);
        l.vis = frente;
        l.rad = rad;
      }
    }

    function pintarEstrella(x, y, escalaE, alpha) {
      const tam = 0.075 * S * escalaE;
      ctx.globalCompositeOperation = 'lighter';
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(t * 0.25);
      for (let i = 0; i < 12; i++) {
        const largo = tam * (2.4 + 1.2 * Math.sin(t * 2 + i * 1.7)) * (fiesta ? 1.25 : 1);
        ctx.rotate(TAU / 12);
        ctx.globalAlpha = (i % 2 ? 0.12 : 0.2) * alpha;
        ctx.drawImage(SPR.rayo, -tam * 0.16, -largo, tam * 0.32, largo);
      }
      ctx.restore();
      ctx.globalAlpha = 0.9 * alpha;
      ctx.drawImage(SPR.halo, x - tam * 3.4, y - tam * 3.4, tam * 6.8, tam * 6.8);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = alpha;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.sin(t * 1.2) * 0.08);
      const sc = 1 + 0.05 * Math.sin(t * 3);
      ctx.drawImage(SPR.estrella, -tam * 1.25 * sc, -tam * 1.25 * sc, tam * 2.5 * sc, tam * 2.5 * sc);
      ctx.restore();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = (0.45 + 0.3 * Math.sin(t * 2.3)) * alpha;
      ctx.drawImage(SPR.destello, x - tam * 1.8, y - tam * 1.8, tam * 3.6, tam * 3.6);
    }

    function pintarPunta() {
      proy(pEstrella, 0, -0.55, 0);
      if (estrellaArriba) {
        pintarEstrella(pEstrella.px, pEstrella.py, reducir ? 1 : rebote(clamp((t - 2.2) / 0.8, 0, 1)), introGlobal());
      } else if (todos() && !vueloEstrella) {
        // lugar vacío de la estrella, latiendo
        const a = 0.35 + 0.25 * Math.sin(t * 3);
        const tam = 0.075 * S;
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = a * 0.6;
        ctx.drawImage(SPR.halo, pEstrella.px - tam * 2, pEstrella.py - tam * 2, tam * 4, tam * 4);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = a + 0.2;
        ctx.save();
        ctx.setLineDash([4 * u, 4 * u]);
        ctx.lineWidth = 2 * u;
        ctx.strokeStyle = '#FFE7A0';
        ctx.beginPath();
        puntasEstrella(pEstrella.px, pEstrella.py, tam, tam * 0.43).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }
    }

    function pintarVuelos() {
      if (vuelo) {
        const l = vuelo.lugar;
        proy(l, l.x, l.y, l.z);
        const e = clamp((t - vuelo.t0) / vuelo.dur, 0, 1);
        const k = easeInOut(e);
        const mx = (vuelo.sx + l.px) / 2;
        const my = Math.min(vuelo.sy, l.py) - S * 0.2;
        const x = (1 - k) * (1 - k) * vuelo.sx + 2 * (1 - k) * k * mx + k * k * l.px;
        const y = (1 - k) * (1 - k) * vuelo.sy + 2 * (1 - k) * k * my + k * k * l.py;
        const rad = (l.grande ? 0.03 : 0.023) * S * l.pk * (1 + 0.9 * Math.sin(Math.PI * k));
        pintarBola(l.col, x, y, rad, 1, String(l.dia), 1, 0);
        chispa(chispas, x, y, (Math.random() - 0.5) * 50 * u, (Math.random() - 0.5) * 50 * u + 15 * u, 0.55, SPR.luces[1], 3, 20);
        if (e >= 1) aterrizar();
      }
      if (vueloEstrella) {
        proy(pEstrella, 0, -0.55, 0);
        const e = clamp((t - vueloEstrella.t0) / vueloEstrella.dur, 0, 1);
        const k = easeOut(e);
        const x = cx + Math.sin(e * Math.PI * 2) * W * 0.2 * (1 - e) + (pEstrella.px - cx) * k;
        const y = lerp(H + 40, pEstrella.py, k);
        pintarEstrella(x, y, 0.6 + 0.6 * Math.sin(Math.PI * e) + 0.4 * e, 1);
        for (let i = 0; i < 3; i++) chispa(chispas, x, y, (Math.random() - 0.5) * 80 * u, 40 * u + Math.random() * 60 * u, 0.8, SPR.luces[i % 2], 3.5, 40);
        if (e >= 1) celebrar();
      }
    }

    function pintarOndas() {
      if (!ondas.length) return;
      ctx.globalCompositeOperation = 'lighter';
      for (const t0 of ondas) {
        if (t < t0) continue;
        const e = clamp((t - t0) / 1.2, 0, 1);
        ctx.globalAlpha = (1 - e) * 0.75;
        ctx.strokeStyle = '#FFD780';
        ctx.lineWidth = (1 - e) * 9 * u + 1;
        ctx.beginPath();
        ctx.arc(pEstrella.px, pEstrella.py, easeOut(e) * S * 1.1, 0, TAU);
        ctx.stroke();
      }
    }

    function pintar() {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, W, H);
      pintarCielo();
      pintarChispas(chispasCielo);
      pintarNieve(0);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = (0.12 + 0.32 * brillo) * introGlobal();
      ctx.drawImage(SPR.halo, cx - S * 0.68, cy - S * 0.62, S * 1.36, S * 1.3);
      if (fiesta) {
        ctx.globalAlpha = 0.12 + 0.06 * Math.sin(t * 1.5);
        ctx.drawImage(SPR.haloRosa, cx - S * 0.9, cy - S * 0.8, S * 1.8, S * 1.6);
      }
      pintarSuelo();
      proyectarTodo();
      pintarMitad(false);
      // el cuerpo del árbol tapa un poco lo de atrás: así se siente la profundidad
      if (silueta) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = (0.52 + 0.18 * brillo) * introGlobal();
        ctx.drawImage(silueta, 0, 0, W, H);
      }
      pintarMitad(true);
      pintarRegalos();
      pintarPunta();
      pintarVuelos();
      pintarOndas();
      pintarChispas(chispas);
      pintarNieve(1);
      pintarBokeh();
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }

    function cuadro(ahoraMs) {
      raf = requestAnimationFrame(cuadro);
      const dt = Math.min(0.05, Math.max(0, (ahoraMs - ultimo) / 1000));
      ultimo = ahoraMs;
      if (!visible && !full) return;
      t += dt;
      // Si el celular va lento, se dibujan menos hojitas
      muestras += dt;
      nMuestras++;
      if (nMuestras >= 90) {
        if (muestras / nMuestras > 0.028 && calidad < 3) calidad++;
        muestras = 0;
        nMuestras = 0;
      }
      actualizar(dt);
      pintar();
    }

    /* ---------- Colgar adornos ---------- */
    function colgar(d, boton) {
      if (vuelo || vueloEstrella || colgado(d)) return;
      const l = lugarDe(d);
      if (!l) return;
      const br = boton.getBoundingClientRect();
      const er = escena.getBoundingClientRect();
      estado.colgados.push(d);
      guardar();
      // el árbol gira para recibir el adorno de frente
      const meta = l.th + Math.PI / 2 + 0.3;
      const a1 = meta + TAU * Math.round((ang - meta) / TAU);
      vuelo = { dia: d, lugar: l, sx: br.left + br.width / 2 - er.left, sy: br.top + br.height / 2 - er.top, t0: t, dur: reducir ? 0.5 : 1.05, a0: ang, a1 };
      campana(880, 0, 0.03);
      boton.disabled = true;
      boton.classList.add('is-sale');
      luego(() => { boton.remove(); pintarUI(); }, 320);
    }

    function aterrizar() {
      const l = vuelo.lugar;
      vuelo = null;
      vel = velBase;
      proy(l, l.x, l.y, l.z);
      explotar(chispas, l.px, l.py, 34, [SPR.luces[1], SPR.blanco, brilloBola(l.col)], 160, 60, 5.5);
      chispa(chispas, l.px, l.py, 0, 0, 0.5, SPR.destello, 34, 0);
      calcularBrillo();
      sonidoColgar();
      recuerdo(l.dia);
      pintarUI();
    }

    function recuerdo(d) {
      const a = porDia(d);
      if (!a) return;
      ui.toast.innerHTML = `
        <span class="arbol__toast-ico" aria-hidden="true">${esc(a.icono || '✨')}</span>
        <span class="arbol__toast-txt-wrap">
          <span class="arbol__toast-tit">Día ${d} · ${esc(a.nombre)}</span>
          <span class="arbol__toast-txt">${esc(rellenar(a.recuerdo))}</span>
        </span>`;
      ui.toast.classList.remove('is-visible');
      void ui.toast.offsetWidth;
      ui.toast.classList.add('is-visible');
      clearTimeout(tToast);
      // los recuerdos largos se quedan más tiempo para que alcance a leerlos
      const largo = rellenar(a.recuerdo).length;
      tToast = luego(() => ui.toast.classList.remove('is-visible'), Math.max(5200, largo * 65));
    }

    /* ---------- La estrella ---------- */
    function ponerEstrella() {
      if (vueloEstrella || estrellaArriba || !todos()) return;
      estado.estrella = true;
      guardar();
      ui.toast.classList.remove('is-visible');
      vueloEstrella = { t0: t, dur: reducir ? 0.6 : 1.5 };
      sonidoSubida();
      pintarUI();
    }

    function celebrar() {
      vueloEstrella = null;
      estrellaArriba = true;
      fiesta = true;
      tFiesta = t;
      calcularBrillo();
      brillo = Math.max(brillo, 0.95);
      proy(pEstrella, 0, -0.55, 0);
      sonidoEstrella();
      if (!reducir) {
        vel = 3.4;
        ondas.push(t, t + 0.18);
        explotar(chispas, pEstrella.px, pEstrella.py, 170, [SPR.luces[1], SPR.luces[0], SPR.blanco, SPR.luces[2]], 300, 120, 8);
        chispa(chispas, pEstrella.px, pEstrella.py, 0, 0, 0.9, SPR.destello, 110, 0);
        fuegos = Array.from({ length: 8 }, (_, i) => t + 0.6 + i * 0.5 + Math.random() * 0.3);
        ui.flash.classList.remove('is-on');
        void ui.flash.offsetWidth;
        ui.flash.classList.add('is-on');
      }
      luego(() => api.lanzarConfeti(110), 700);
      luego(() => tocarMusica(), 1400);
      luego(() => pintarUI(), 650);
    }

    /* ---------- Interfaz de encima ---------- */
    function pintarBandeja() {
      ui.bandeja.innerHTML = adornos.filter((a) => !colgado(a.dia)).map((a, i) => `
        <button type="button" class="arbol__adorno" data-dia="${a.dia}" style="--c:${colorDe(a.dia)};--i:${i}" aria-label="Colgar el adorno del día ${a.dia}: ${esc(a.nombre)}">
          <span class="arbol__adorno-ico" aria-hidden="true">${esc(a.icono || '✨')}</span>
          <span class="arbol__adorno-num" aria-hidden="true">${a.dia}</span>
        </button>`).join('');
    }

    function pintarUI() {
      const n = estado.colgados.length;
      ui.cuenta.textContent = estrellaArriba ? '★ Árbol completo' : `Adornos ${n}/${total}`;
      ui.bandeja.hidden = todos();
      ui.estrella.hidden = !(todos() && !estrellaArriba && !vueloEstrella);
      ui.felicita.hidden = !estrellaArriba;
      ui.irCarta.hidden = !estrellaArriba;
      ui.musica.hidden = !estrellaArriba;
      if (n < total) ui.pista.textContent = n ? (r.pistaGirar || 'Arrastra el árbol para girarlo') : (r.pistaAdornos || 'Toca un adorno para colgarlo');
      else if (!estrellaArriba) ui.pista.textContent = vueloEstrella ? '' : (r.pistaEstrella || 'Falta la estrella');
      else ui.pista.textContent = '';
      if (estrellaArriba) {
        ui.fin.hidden = false;
        if (estado.carta) {
          ui.sobre.hidden = true;
          ui.hoja.hidden = false;
          ui.acciones.hidden = false;
          if (estado.resumen && ui.recibo.hidden) mostrarRecibo(false);
        }
      }
    }

    /* ---------- Recibo con el resumen ---------- */
    function ticImpresora(retraso) {
      const a = audio();
      if (!a) return;
      try {
        const o = a.createOscillator();
        const g = a.createGain();
        const t = a.currentTime + 0.01 + retraso;
        o.type = 'square';
        o.frequency.value = 150 + Math.random() * 70;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.025, t + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
        o.connect(g);
        g.connect(a.destination);
        o.start(t);
        o.stop(t + 0.07);
      } catch (e) { /* sin sonido */ }
    }
    function mostrarRecibo(animado) {
      pintarRecibo();
      ui.recibo.hidden = false;
      if (ui.btnResumen) ui.btnResumen.hidden = true;
      if (!animado || reducir) return;
      ui.recibo.classList.remove('is-imprimiendo');
      void ui.recibo.offsetWidth;
      ui.recibo.classList.add('is-imprimiendo');
      for (let i = 0; i < 30; i++) ticImpresora(0.35 + i * 0.1);
      luego(() => campana(1568, 0, 0.06), 3500);
      luego(() => ui.recibo.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    }
    function imprimirResumen() {
      estado.resumen = true;
      guardar();
      mostrarRecibo(true);
    }

    /* ---------- Sobre y carta ---------- */
    function abrirSobre() {
      if (ui.sobre.classList.contains('is-abierto')) return;
      ui.sobre.classList.add('is-abierto');
      campana(1046.5, 0, 0.05);
      campana(1568, 0.5, 0.04);
      luego(() => ui.sobre.classList.add('is-sale'), 1900);
      luego(() => {
        ui.sobre.hidden = true;
        ui.hoja.hidden = false;
        ui.hoja.classList.add('is-desplegando');
        ui.acciones.hidden = false;
        ui.acciones.classList.add('is-recien');
        estado.carta = true;
        guardar();
        ui.hoja.scrollIntoView({ behavior: reducir ? 'auto' : 'smooth', block: 'start' });
      }, 2450);
    }

    function irACarta() {
      if (full) pantallaCompleta(false);
      ui.fin.hidden = false;
      luego(() => (estado.carta ? ui.hoja : ui.sobre).scrollIntoView({ behavior: reducir ? 'auto' : 'smooth', block: 'center' }), 60);
    }

    /* ---------- Pantalla completa ---------- */
    function pantallaCompleta(on) {
      full = on;
      escena.classList.toggle('is-full', on);
      ui.pantalla.innerHTML = on ? ICONO_CHICO : ICONO_GRANDE;
      ui.pantalla.setAttribute('aria-label', on ? 'Salir de pantalla completa' : 'Ver en pantalla completa');
      luego(medir, 30);
    }
    function alTeclado(e) {
      if (full && e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        pantallaCompleta(false);
      }
    }

    /* ---------- Girar con el dedo y tocar ---------- */
    function tocar(x, y) {
      // ¿la estrella?
      if (estrellaArriba && Math.hypot(x - pEstrella.px, y - pEstrella.py) < 0.1 * S) {
        explotar(chispas, pEstrella.px, pEstrella.py, 50, [SPR.luces[1], SPR.blanco], 200, 90, 3.6);
        campana(1568, 0, 0.05);
        campana(2093, 0.08, 0.04);
        return;
      }
      // ¿un adorno? (el más cercano de los de adelante)
      let mejor = null;
      let dMin = Infinity;
      for (const l of lugares) {
        if (!l.vis) continue;
        const d = Math.hypot(x - l.px, y - l.py);
        if (d < l.rad * 1.7 + 8 && d < dMin) { dMin = d; mejor = l; }
      }
      if (mejor) {
        explotar(chispas, mejor.px, mejor.py, 18, [SPR.blanco, brilloBola(mejor.col)], 110, 40, 3);
        campana(1318.5, 0, 0.05);
        recuerdo(mejor.dia);
        return;
      }
      // en cualquier otro lado: chispitas y una notita
      explotar(chispas, x, y, 14, [SPR.luces[Math.floor(Math.random() * LUCES.length)], SPR.blanco], 90, 30, 2.6);
      const NOTAS = [1046.5, 1174.7, 1318.5, 1568, 1760, 2093];
      campana(NOTAS[Math.floor(Math.random() * NOTAS.length)], 0, 0.035);
    }

    cv.addEventListener('pointerdown', (e) => {
      audio();
      arrastre = { id: e.pointerId, x: e.clientX, x0: e.clientX, y0: e.clientY, tt: performance.now(), v: 0, movio: false };
    });
    cv.addEventListener('pointermove', (e) => {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      if (!arrastre.movio && Math.abs(e.clientX - arrastre.x0) > 6) {
        arrastre.movio = true;
        try { cv.setPointerCapture(e.pointerId); } catch (err) { /* nada */ }
      }
      if (!arrastre.movio || vuelo) { arrastre.x = e.clientX; return; }
      const ahora = performance.now();
      const dx = e.clientX - arrastre.x;
      const giro = (dx / Math.max(120, S)) * 3.2;
      ang += giro;
      arrastre.v = giro / Math.max(0.008, (ahora - arrastre.tt) / 1000);
      arrastre.x = e.clientX;
      arrastre.tt = ahora;
    });
    const soltar = (e) => {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      if (!arrastre.movio && e.type === 'pointerup') {
        const rc = cv.getBoundingClientRect();
        tocar(e.clientX - rc.left, e.clientY - rc.top);
      } else if (arrastre.movio && performance.now() - arrastre.tt < 120) {
        vel = clamp(arrastre.v, -7, 7);
      }
      arrastre = null;
    };
    cv.addEventListener('pointerup', soltar);
    cv.addEventListener('pointercancel', soltar);

    ui.bandeja.addEventListener('click', (e) => {
      const b = e.target.closest('[data-dia]');
      if (b) colgar(Number(b.dataset.dia), b);
    });
    // En compu, la rueda del mouse mueve la bandeja de costado
    ui.bandeja.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        ui.bandeja.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    }, { passive: false });
    ui.estrella.addEventListener('click', ponerEstrella);
    ui.irCarta.addEventListener('click', irACarta);
    ui.musica.addEventListener('click', () => (musica ? pararMusica() : tocarMusica()));
    ui.pantalla.addEventListener('click', () => pantallaCompleta(!full));
    ui.toast.addEventListener('click', () => ui.toast.classList.remove('is-visible'));
    ui.sello.addEventListener('click', abrirSobre);
    if (ui.btnResumen) ui.btnResumen.addEventListener('click', imprimirResumen);
    document.addEventListener('keydown', alTeclado, true);

    /* ---------- Empezar ---------- */
    medir();
    if (window.ResizeObserver) {
      ro = new ResizeObserver(() => { medir(); ca = Math.cos(ang); sa = Math.sin(ang); pintar(); });
      ro.observe(escena);
    } else {
      window.addEventListener('resize', medir);
    }
    if (window.IntersectionObserver) {
      io = new IntersectionObserver((ent) => { visible = ent[0].isIntersecting; });
      io.observe(escena);
    }
    pintarBandeja();
    pintarUI();
    ultimo = performance.now();
    raf = requestAnimationFrame(cuadro);

    function limpiar() {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      timers.clear();
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', medir);
      if (io) io.disconnect();
      document.removeEventListener('keydown', alTeclado, true);
      pararMusica();
      if (ac) { try { ac.close(); } catch (e) { /* nada */ } }
    }
  };
})();
