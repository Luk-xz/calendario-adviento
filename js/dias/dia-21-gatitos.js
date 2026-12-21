/* =====================================================================
   DÍA 21 · El día más largo del año (los gatitos navideños)
   - Dos gatitos redonditos (diseño propio, todo en SVG) en una escena de
     nieve. Parpadean, respiran y mueven la cola solos.
   - Panel de acciones: cada una es un "momento" (abrazo, patita, beso,
     llamada de vasitos, separarse, muñeco de nieve, chocolate, guerra de
     nieve, deseo, regalo). Cada momento se pega en el álbum.
   - Solsticio: la escena empieza de día y con cada momento el sol baja;
     con los 10 se hace de noche y sale "la foto de los dos" (wallpaper
     1080×1920 con la ropa que ella eligió).
   - Reencuentro: con candado hasta r.reencuentro (hora Perú). Vacío = "pronto".
   - Extras: sonrojarse (razones), pasar automáticamente, música de cajita
     (Jingle Bells, dominio público), pausa, contador de abrazos, vestidor,
     mimos (tocar a un gatito), Lyns que se asoman, Doki en la guerra de
     nieve y un mensaje secreto con doble toque en la luna.
   Todo se guarda en dia-21-gatitos (álbum, abrazos, deseos, muñeco, ropa).
   Textos en js/regalos.js (día 21).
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

  const INK = '#4A3A5C';
  const W = 400;
  const H = 300;
  const SUELO = 262;
  const X0 = { crema: 112, gris: 288 };
  const DIR = { crema: 1, gris: -1 }; // hacia dónde está el otro
  const PIEL = {
    crema: { cuerpo: '#F4E3C6', panza: '#FFF8EC', oreja: '#F6B7C1' },
    gris: { cuerpo: '#8C8697', panza: '#DEDAE5', oreja: '#E8A3B0' }
  };
  const COLORES = [['#E05A6A', 'Rojo'], ['#6DBB8E', 'Verde'], ['#DE5B7B', 'Camelia'], ['#A08BD6', 'Lavanda'], ['#F2B84B', 'Dorado']];
  const CABEZAS = [['gorro', 'Gorro navideño'], ['orejeras', 'Orejeras'], ['astas', 'Astas de reno'], ['lazo', 'Moñito'], ['nada', 'Nada']];
  const CUELLOS = [['bufanda', 'Bufanda'], ['sueter', 'Suéter'], ['nada', 'Nada']];
  const ROPA_INICIAL = {
    crema: { cabeza: 'gorro', cuello: 'bufanda', color: '#6DBB8E' },
    gris: { cabeza: 'orejeras', cuello: 'sueter', color: '#E05A6A' }
  };
  const CUERPO = 'M-38 0 C-47 -16 -46 -54 -30 -68 C-19 -78 19 -78 30 -68 C46 -54 47 -16 38 0 Z';

  const ACCIONES = [
    { id: 'abrazo', ico: '💞', nom: 'Abrazarse' },
    { id: 'patita', ico: '🧤', nom: 'Agarrarse de la patita' },
    { id: 'beso', ico: '🌿', nom: 'Besarse' },
    { id: 'llamada', ico: '📞', nom: 'Llamada de vasitos' },
    { id: 'separarse', ico: '💧', nom: 'Separarse' },
    { id: 'muneco', ico: '🥕', nom: 'Armar un muñeco de nieve' },
    { id: 'chocolate', ico: '☕', nom: 'Chocolate caliente' },
    { id: 'nieve', ico: '❄️', nom: 'Guerra de bolas de nieve' },
    { id: 'deseo', ico: '🌠', nom: 'Pedir un deseo' },
    { id: 'regalo', ico: '🎁', nom: 'Abrir el regalo' },
    { id: 'reencuentro', ico: '🔒', nom: 'Reencuentro' }
  ];
  const ALBUM = ACCIONES.filter((a) => a.id !== 'reencuentro').map((a) => a.id);
  const AUTO = ['abrazo', 'patita', 'chocolate', 'beso', 'llamada', 'separarse'];

  /* ---------- Piezas del muñeco de nieve (coordenadas del muñeco) ---------- */
  const PIEZAS = [
    { id: 'base', nom: 'Bola grande', vb: '-26 -48 52 52', svg: `<circle cx="0" cy="-22" r="23" fill="#fff" stroke="${INK}" stroke-width="3"/>` },
    { id: 'medio', nom: 'Bola mediana', vb: '-20 -76 40 40', svg: `<circle cx="0" cy="-56" r="17" fill="#fff" stroke="${INK}" stroke-width="3"/>` },
    { id: 'cabeza', nom: 'Cabeza', vb: '-16 -100 32 32', svg: `<circle cx="0" cy="-84" r="13" fill="#fff" stroke="${INK}" stroke-width="3"/>` },
    { id: 'ojos', nom: 'Ojitos de carbón', vb: '-10 -93 20 18', svg: `<circle cx="-4.5" cy="-87" r="2.1" fill="${INK}"/><circle cx="4.5" cy="-87" r="2.1" fill="${INK}"/><path d="M-4 -79.5 q4 3 8 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>` },
    { id: 'nariz', nom: 'Zanahoria', vb: '-4 -90 20 14', svg: `<path d="M0 -85.5 l13 2.5 l-13 2.5 Z" fill="#F29A4A" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` },
    { id: 'bufanda', nom: 'Bufanda', vb: '-17 -77 34 26', svg: `<path d="M-14 -73 q14 6 28 0 v6 q-14 6 -28 0 Z" fill="#DE5B7B" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M6 -68 l2 14 l6 -1 l-1 -13 Z" fill="#DE5B7B" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>` },
    { id: 'brazos', nom: 'Bracitos de rama', vb: '-35 -76 70 22', svg: `<path d="M-16 -60 l-16 -10 M-26 -66 l-3 -6 M16 -60 l16 -10 M26 -66 l3 -6" fill="none" stroke="#8A5A3C" stroke-width="3" stroke-linecap="round"/>` },
    { id: 'sombrero', nom: 'Sombrero', vb: '-18 -114 36 24', svg: `<rect x="-11" y="-112" width="22" height="16" rx="2" fill="#3B3150" stroke="${INK}" stroke-width="2.4"/><rect x="-16" y="-98" width="32" height="5" rx="2" fill="#3B3150" stroke="${INK}" stroke-width="2.4"/><rect x="-11" y="-104" width="22" height="4" fill="#E05A6A"/>` }
  ];

  /* ---------- Música: Jingle Bells (dominio público) en cajita ---------- */
  const MELODIA = [
    [76, 1], [76, 1], [76, 2], [76, 1], [76, 1], [76, 2], [76, 1], [79, 1], [72, 1.5], [74, 0.5], [76, 4],
    [77, 1], [77, 1], [77, 1.5], [77, 0.5], [77, 1], [76, 1], [76, 1], [76, 0.5], [76, 0.5],
    [76, 1], [74, 1], [74, 1], [76, 1], [74, 2], [79, 2],
    [76, 1], [76, 1], [76, 2], [76, 1], [76, 1], [76, 2], [76, 1], [79, 1], [72, 1.5], [74, 0.5], [76, 4],
    [77, 1], [77, 1], [77, 1.5], [77, 0.5], [77, 1], [76, 1], [76, 1], [76, 0.5], [76, 0.5],
    [79, 1], [79, 1], [77, 1], [74, 1], [72, 4]
  ];
  const PULSO = 0.36;
  const frec = (n) => 440 * Math.pow(2, (n - 69) / 12);

  // Aleatorio con semilla (para que las estrellas salgan siempre igual)
  function semilla(s) {
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  const corazon = (x, y, s, color) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M0 4 c-3 -5 -10 -2 -7 3 l7 7 l7 -7 c3 -5 -4 -8 -7 -3z" fill="${color}" stroke="${INK}" stroke-width="${2 / s}"/>`;

  /* ---------- Un gatito ----------
     o.escena = true → con todas las variantes (las muestra el CSS).
     Si no, solo lo elegido (para la foto, donde no hay CSS). */
  function gatoSVG(id, o) {
    const p = PIEL[id];
    const d = DIR[id];
    const s = -d; // la cola va del lado de afuera
    const esc = !!o.escena;
    const ropa = esc ? `var(--ropa-${id})` : o.ropa.color;
    const parte = (tipo, valor, svg) => {
      if (esc) return `<g class="acc" data-${tipo}="${valor}">${svg}</g>`;
      return o.ropa[tipo] === valor ? svg : '';
    };
    const ojos = (k, svg) => (esc || o.ojos === k ? `<g class="ojos ojos--${k}">${svg}</g>` : '');
    const boca = (k, svg) => (esc || o.boca === k ? `<g class="boca boca--${k}">${svg}</g>` : '');
    let zig = '';
    for (let x = -46, i = 0; x <= 46; x += 6, i++) zig += `${i ? 'L' : 'M'}${x} ${i % 2 ? -27 : -32} `;
    const cola = `M${s * 33} -9 C${s * 55} -10 ${s * 62} -34 ${s * 49} -46`;
    const extra = esc ? `
      <g class="gato__patita"><ellipse cx="${d * 36}" cy="-24" rx="7.5" ry="5.5" fill="${p.cuerpo}" stroke="${INK}" stroke-width="2.6"/></g>
      <g class="gato__taza">
        <g class="vapor" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9">
          <path d="M${d * 12 - 3} -36 q-3 -5 0 -9 q3 -5 0 -9"/><path class="v2" d="M${d * 12 + 4} -37 q-3 -5 0 -9 q3 -5 0 -9"/>
        </g>
        <path d="M${d * 12 + 8} -27 q7 0 7 5 q0 5 -8 5" fill="none" stroke="${INK}" stroke-width="2.4"/>
        <path d="M${d * 12 - 8} -31 h16 l-2 17 h-12 Z" fill="#fff" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="${d * 12 - 6.5}" y="-30" width="13" height="4" fill="#8A5A3C"/>
        ${corazon(d * 12, -25, 0.45, '#DE5B7B')}
      </g>
      <g class="gato__vasito"><path d="M${d * 26} -50 l${d * 15} -6 v18 l${-d * 15} -6 Z" fill="#F7D774" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/></g>
      <g class="gato__lagrimas">
        <path class="lagrima" d="M-13 -46 q-3.5 5 0 7.5 q3.5 -2.5 0 -7.5Z" fill="#8FD0F2" stroke="${INK}" stroke-width="1.2"/>
        <path class="lagrima l2" d="M13 -46 q-3.5 5 0 7.5 q3.5 -2.5 0 -7.5Z" fill="#8FD0F2" stroke="${INK}" stroke-width="1.2"/>
      </g>
      <g class="gato__tryhard">
        <path d="M-33 -66 Q0 -73 33 -66 L33 -59 Q0 -66 -33 -59 Z" fill="#E05A6A" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M${-d * 31} -63 l${-d * 13} -6 l${-d * 1} 9 Z M${-d * 31} -62 l${-d * 12} 6 l${d * 3} 5 Z" fill="#E05A6A" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M-19 -58.5 l9 3.5 M19 -58.5 l-9 3.5" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <g class="gato__zzz" fill="${INK}" font-weight="800" font-family="Quicksand, sans-serif">
        <text x="${s * 26}" y="-88" font-size="10">z</text><text x="${s * 34}" y="-98" font-size="13">z</text><text x="${s * 44}" y="-110" font-size="16">Z</text>
      </g>` : '';
    return `
      <g class="gato__inclina"><g class="gato__respira">
        <g class="gato__cola">
          <path d="${cola}" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
          <path d="${cola}" fill="none" stroke="${p.cuerpo}" stroke-width="6.5" stroke-linecap="round"/>
        </g>
        <path d="M-30 -62 L-27 -88 L-10 -74 Z" fill="${p.cuerpo}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M30 -62 L27 -88 L10 -74 Z" fill="${p.cuerpo}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M-25.5 -67 L-24.5 -81 L-15 -73 Z" fill="${p.oreja}"/>
        <path d="M25.5 -67 L24.5 -81 L15 -73 Z" fill="${p.oreja}"/>
        <path d="${CUERPO}" fill="${p.cuerpo}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M-25 -4 C-31 -20 -27 -42 0 -44 C27 -42 31 -20 25 -4 Z" fill="${p.panza}"/>
        ${parte('cuello', 'sueter', `
          <g clip-path="url(#${o.clip})">
            <rect x="-50" y="-34" width="100" height="40" style="fill:${ropa}"/>
            <path d="${zig}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M0 -22 v12 M-5.2 -19 l10.4 6 M-5.2 -13 l10.4 -6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
          </g>
          <path d="${CUERPO}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`)}
        ${parte('cuello', 'bufanda', `
          <path d="M-35 -41 Q0 -32 35 -41 L36 -32 Q0 -23 -36 -32 Z" style="fill:${ropa}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M${d * 17} -31 l${d * 2} 21 l${d * 10} -1 l${-d * 1} -22 Z" style="fill:${ropa}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M${d * 20} -10 v4 M${d * 24} -10 v4 M${d * 28} -11 v4" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`)}
        <ellipse cx="-11" cy="-6" rx="7.5" ry="5.5" fill="${p.cuerpo}" stroke="${INK}" stroke-width="2.6"/>
        <ellipse cx="11" cy="-6" rx="7.5" ry="5.5" fill="${p.cuerpo}" stroke="${INK}" stroke-width="2.6"/>
        <g class="rubor">
          <ellipse cx="-22" cy="-42" rx="6" ry="3.4" fill="#F29CAD" opacity=".8"/>
          <ellipse cx="22" cy="-42" rx="6" ry="3.4" fill="#F29CAD" opacity=".8"/>
        </g>
        ${ojos('abiertos', `<circle cx="-13" cy="-50" r="3.6" fill="${INK}"/><circle cx="13" cy="-50" r="3.6" fill="${INK}"/><circle cx="-11.8" cy="-51.4" r="1.2" fill="#fff"/><circle cx="14.2" cy="-51.4" r="1.2" fill="#fff"/>`)}
        ${ojos('felices', `<path d="M-17.5 -48.5 q4.5 -6 9 0 M8.5 -48.5 q4.5 -6 9 0" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`)}
        ${ojos('cerrados', `<path d="M-17.5 -51 q4.5 5 9 0 M8.5 -51 q4.5 5 9 0" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`)}
        ${ojos('llora', `<path d="M-18 -51 q5 -3 10 1 M8 -50 q5 -4 10 -1" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`)}
        ${ojos('sorpresa', `<circle cx="-13" cy="-50" r="4.6" fill="#fff" stroke="${INK}" stroke-width="2.4"/><circle cx="13" cy="-50" r="4.6" fill="#fff" stroke="${INK}" stroke-width="2.4"/><circle cx="-13" cy="-50" r="1.6" fill="${INK}"/><circle cx="13" cy="-50" r="1.6" fill="${INK}"/>`)}
        <path d="M-2.4 -45.5 h4.8 l-2.4 2.6 Z" fill="#E88A9A"/>
        ${boca('normal', `<path d="M-5.5 -41.5 q2.75 3.2 5.5 0 q2.75 3.2 5.5 0" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`)}
        ${boca('beso', `<path d="M-1.5 -43 q4.5 1.6 0 3.2 q4.5 1.6 0 3.2" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`)}
        ${boca('abierta', `<path d="M-4 -42 q4 6 8 0 Z" fill="#E88A9A" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`)}
        <path d="M-29 -47 l-13 -2 M-29 -42 l-12 3 M29 -47 l13 -2 M29 -42 l12 3" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
        ${parte('cabeza', 'gorro', `
          <path d="M-27 -70 C-22 -98 8 -112 32 -97 C21 -93 19 -84 25 -70 Z" fill="#E05A6A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <rect x="-31" y="-77" width="61" height="11" rx="5.5" fill="#fff" stroke="${INK}" stroke-width="2.6"/>
          <circle cx="33" cy="-97" r="6.5" fill="#fff" stroke="${INK}" stroke-width="2.6"/>`)}
        ${parte('cabeza', 'orejeras', `
          <path d="M-28 -78 C-26 -106 26 -106 28 -78" fill="none" stroke="${INK}" stroke-width="7.5" stroke-linecap="round"/>
          <path d="M-28 -78 C-26 -106 26 -106 28 -78" fill="none" style="stroke:${ropa}" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="-28" cy="-78" r="10" style="fill:${ropa}" stroke="${INK}" stroke-width="2.6"/>
          <circle cx="28" cy="-78" r="10" style="fill:${ropa}" stroke="${INK}" stroke-width="2.6"/>
          <circle cx="-30" cy="-81" r="3.5" fill="#fff" opacity=".55"/><circle cx="26" cy="-81" r="3.5" fill="#fff" opacity=".55"/>`)}
        ${parte('cabeza', 'astas', `
          <g fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M-14 -75 C-17 -88 -24 -96 -29 -104 M-21 -89 l-10 -2 M-25 -97 l4 -8 M14 -75 C17 -88 24 -96 29 -104 M21 -89 l10 -2 M25 -97 l-4 -8" stroke="${INK}" stroke-width="7.5"/>
            <path d="M-14 -75 C-17 -88 -24 -96 -29 -104 M-21 -89 l-10 -2 M-25 -97 l4 -8 M14 -75 C17 -88 24 -96 29 -104 M21 -89 l10 -2 M25 -97 l-4 -8" stroke="#A9744E" stroke-width="4"/>
          </g>`)}
        ${parte('cabeza', 'lazo', `
          <path d="M16 -76 l-13 -8 v16 Z M16 -76 l13 -8 v16 Z" style="fill:${ropa}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="16" cy="-76" r="3.8" style="fill:${ropa}" stroke="${INK}" stroke-width="2.2"/>`)}
        ${extra}
      </g></g>`;
  }

  // Árbol abstracto (sirve para la escena y para la foto)
  function arbolSVG(x, y, luces) {
    const r = semilla(7);
    const COL = ['#F7D774', '#F29CAD', '#9FD8F2', '#FFFFFF', '#F2A65A'];
    let l = '';
    if (luces) {
      const filas = [[y - 108, 14], [y - 82, 24], [y - 56, 32], [y - 30, 40]];
      filas.forEach(([yy, ancho], f) => {
        const n = 2 + f;
        for (let i = 0; i < n; i++) {
          const xx = x - ancho + (2 * ancho * (i + 0.5)) / n + (r() - 0.5) * 4;
          l += `<circle class="luz" cx="${xx.toFixed(1)}" cy="${(yy + (r() - 0.5) * 6).toFixed(1)}" r="2.6" fill="${COL[(i + f) % COL.length]}" style="animation-delay:${(r() * 2).toFixed(2)}s"/>`;
        }
      });
    }
    return `
      <rect x="${x - 6}" y="${y - 16}" width="12" height="18" rx="2" fill="#8A5A3C" stroke="${INK}" stroke-width="2.6"/>
      <path d="M${x} ${y - 98} L${x + 44} ${y - 14} L${x - 44} ${y - 14} Z" fill="#4F9E74" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${x} ${y - 112} L${x + 36} ${y - 44} L${x - 36} ${y - 44} Z" fill="#5FAF84" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${x} ${y - 124} L${x + 26} ${y - 74} L${x - 26} ${y - 74} Z" fill="#6DBB8E" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${x - 30} ${y - 44} q30 10 60 -2 M${x - 22} ${y - 74} q22 8 44 -2" fill="none" stroke="#F7D774" stroke-width="2.4" stroke-dasharray="1 5" stroke-linecap="round"/>
      <g class="luces">${l}</g>
      <path class="arbol__estrella" d="M${x} ${y - 138} l3.5 7.5 l8 .8 l-6 5.3 l1.8 8 l-7.3 -4.2 l-7.3 4.2 l1.8 -8 l-6 -5.3 l8 -.8 z" fill="#F7D774" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
  }

  window.EXPERIENCIAS.gatitos = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-gatitos`;
    const C = window.CONFIG || {};
    const modoPrueba = C.modoPrueba === true;
    const reducir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const uid = 'g21' + Math.random().toString(36).slice(2, 7);
    const nombres = Object.assign({ crema: 'Rosa', gris: 'Luk' }, r.nombres || {});
    const razones = (r.razones || []).filter(Boolean);
    const km = Number(r.km) || 0;

    // Fecha del reencuentro (hora Perú)
    let reencuentro = 0;
    const mf = String(r.reencuentro || '').match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:T(\d{1,2}):(\d{2}))?/);
    if (mf) reencuentro = Date.UTC(+mf[1], +mf[2] - 1, +mf[3], (+mf[4] || 0) - (C.offsetUTC || -5), +mf[5] || 0);
    const desbloqueado = () => modoPrueba || (reencuentro && api.ahora() >= reencuentro);

    /* ---------- Estado guardado ---------- */
    let estado = api.leer(CLAVE, null);
    if (!estado || !Array.isArray(estado.hechos)) estado = {};
    estado = {
      hechos: Array.isArray(estado.hechos) ? estado.hechos : [],
      abrazos: Number(estado.abrazos) || 0,
      deseos: Array.isArray(estado.deseos) ? estado.deseos : [],
      muneco: Math.min(PIEZAS.length, Number(estado.muneco) || 0),
      partidas: Number(estado.partidas) || 0,
      ropa: {
        crema: Object.assign({}, ROPA_INICIAL.crema, (estado.ropa || {}).crema),
        gris: Object.assign({}, ROPA_INICIAL.gris, (estado.ropa || {}).gris)
      },
      fin: !!estado.fin
    };
    const guardar = () => api.guardar(CLAVE, estado);
    const progreso = () => ALBUM.filter((id) => estado.hechos.indexOf(id) !== -1).length;

    /* ---------- Limpieza ---------- */
    let vivo = true;
    let raf = 0;
    let ac = null;
    const intervalos = new Set();
    const limpiar = () => {
      vivo = false;
      cancelAnimationFrame(raf);
      intervalos.forEach((t) => clearInterval(t));
      musica(false);
      if (audioLlamada) { audioLlamada.pause(); audioLlamada = null; }
      window.removeEventListener('pointermove', moverArrastre);
      window.removeEventListener('pointerup', soltarArrastre);
      if (ac && ac.close) { try { ac.close(); } catch (e) { /* nada */ } }
    };

    /* ---------- Sonidos (Web Audio, sin archivos) ---------- */
    const audio = () => {
      if (!ac) {
        const A = window.AudioContext || window.webkitAudioContext;
        if (!A) return null;
        try { ac = new A(); } catch (e) { return null; }
      }
      if (ac.state === 'suspended') ac.resume();
      return ac;
    };
    function tono(f, dur, vol, tipo, f2, cuando) {
      const a = audio();
      if (!a) return;
      const t = a.currentTime + (cuando || 0);
      const o = a.createOscillator();
      const g = a.createGain();
      o.type = tipo || 'sine';
      o.frequency.setValueAtTime(f, t);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.06, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(a.destination);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
    let ultimoRonroneo = 0;
    const SON = {
      pop: () => tono(520, 0.15, 0.07, 'sine', 900),
      chin: () => { tono(2100, 0.5, 0.05); tono(2650, 0.45, 0.035, 'sine', null, 0.02); },
      campana: () => { tono(1318, 0.8, 0.05); tono(1975, 0.6, 0.03, 'sine', null, 0.01); },
      magia: () => [784, 988, 1175, 1568].forEach((f, i) => tono(f, 0.35, 0.045, 'sine', null, i * 0.07)),
      roto: () => tono(330, 0.6, 0.06, 'triangle', 110),
      lanzar: () => tono(900, 0.18, 0.035, 'triangle', 300),
      golpe: () => tono(170, 0.14, 0.08, 'sine', 70),
      squeak: () => { tono(1600, 0.1, 0.05, 'sine', 2500); tono(1700, 0.1, 0.045, 'sine', 2700, 0.13); },
      guau: () => { tono(330, 0.14, 0.07, 'square', 170); tono(310, 0.16, 0.07, 'square', 150, 0.22); },
      fuego: () => tono(240, 0.45, 0.05, 'sawtooth', 60),
      ronroneo: () => {
        const ahora = Date.now();
        if (ahora - ultimoRonroneo < 900) return;
        ultimoRonroneo = ahora;
        const a = audio();
        if (!a) return;
        const t = a.currentTime;
        const o = a.createOscillator();
        const lfo = a.createOscillator();
        const lg = a.createGain();
        const g = a.createGain();
        const f = a.createBiquadFilter();
        o.type = 'sawtooth';
        o.frequency.value = 46;
        lfo.frequency.value = 23;
        lg.gain.value = 0.035;
        f.type = 'lowpass';
        f.frequency.value = 280;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.05, t + 0.12);
        g.gain.linearRampToValueAtTime(0.0001, t + 1);
        lfo.connect(lg).connect(g.gain);
        o.connect(f).connect(g).connect(a.destination);
        o.start(t); lfo.start(t);
        o.stop(t + 1.05); lfo.stop(t + 1.05);
      }
    };
    const vibrar = (ms) => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* nada */ } };

    let musicaOn = false;
    let gm = null;
    let timerMusica = 0;
    function cajita(dest, n, t, dur) {
      const a = ac;
      const o = a.createOscillator();
      const o2 = a.createOscillator();
      const g = a.createGain();
      const g2 = a.createGain();
      o.type = 'sine';
      o2.type = 'triangle';
      o.frequency.value = frec(n);
      o2.frequency.value = frec(n) * 2;
      g2.gain.value = 0.18;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.06, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.35, dur * 1.5));
      o.connect(g);
      o2.connect(g2).connect(g);
      g.connect(dest);
      o.start(t); o2.start(t);
      o.stop(t + dur * 1.5 + 0.1); o2.stop(t + dur * 1.5 + 0.1);
    }
    function musica(on) {
      musicaOn = on;
      clearTimeout(timerMusica);
      if (gm && ac) { gm.gain.setTargetAtTime(0, ac.currentTime, 0.08); gm = null; }
      if (!on) return;
      const a = audio();
      if (!a) return;
      const g = a.createGain();
      g.gain.value = 1;
      g.connect(a.destination);
      gm = g;
      let t = a.currentTime + 0.1;
      const vuelta = () => {
        if (!musicaOn || gm !== g || !vivo) return;
        let tt = Math.max(t, a.currentTime + 0.05);
        let pulsos = 0;
        MELODIA.forEach(([n, b]) => {
          cajita(g, n, tt, b * PULSO);
          if (pulsos % 2 === 0) cajita(g, pulsos % 4 === 0 ? 48 : 55, tt, PULSO * 1.6);
          pulsos += b;
          tt += b * PULSO;
        });
        t = tt + PULSO * 2;
        timerMusica = setTimeout(vuelta, Math.max(200, (t - a.currentTime - 1.2) * 1000));
      };
      vuelta();
    }

    /* ---------- Escena ---------- */
    const rnd = semilla(21);
    let estrellas = '';
    for (let i = 0; i < 26; i++) {
      estrellas += `<circle class="titila" cx="${(rnd() * W).toFixed(1)}" cy="${(rnd() * 140).toFixed(1)}" r="${(0.6 + rnd() * 1.2).toFixed(2)}" fill="#fff" style="animation-delay:${(rnd() * 3).toFixed(2)}s"/>`;
    }
    const munecoSVG = (puestas, escena) => PIEZAS.map((p, i) => (escena
      ? `<g class="pieza${i < puestas ? ' is-puesta' : ''}" data-pieza="${i}">${p.svg}</g>`
      : (i < puestas ? p.svg : ''))).join('');
    const clips = `<clipPath id="${uid}-cc"><path d="${CUERPO}"/></clipPath><clipPath id="${uid}-cg"><path d="${CUERPO}"/></clipPath>`;

    const escenaSVG = `
      <svg class="gat__svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Dos gatitos en una noche de nieve" data-svg>
        <defs>
          <linearGradient id="${uid}-dia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FCBEF"/><stop offset="1" stop-color="#E3F4FB"/></linearGradient>
          <linearGradient id="${uid}-tarde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8C6CB8"/><stop offset=".55" stop-color="#F29E8E"/><stop offset="1" stop-color="#FCD7AE"/></linearGradient>
          <linearGradient id="${uid}-noche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17132F"/><stop offset="1" stop-color="#3A2F66"/></linearGradient>
          <radialGradient id="${uid}-sol"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".45" stop-color="#FFD86B"/><stop offset="1" stop-color="#FFD86B" stop-opacity="0"/></radialGradient>
          <linearGradient id="${uid}-aurora" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7FE0B8" stop-opacity="0"/><stop offset=".35" stop-color="#7FE0B8" stop-opacity=".75"/><stop offset=".7" stop-color="#C9A6F2" stop-opacity=".65"/><stop offset="1" stop-color="#C9A6F2" stop-opacity="0"/></linearGradient>
          <linearGradient id="${uid}-fugaz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
          ${clips}
        </defs>
        <rect width="${W}" height="${H}" fill="url(#${uid}-dia)" data-cielo="dia"/>
        <rect width="${W}" height="${H}" fill="url(#${uid}-tarde)" data-cielo="tarde" opacity="0"/>
        <rect width="${W}" height="${H}" fill="url(#${uid}-noche)" data-cielo="noche" opacity="0"/>
        <g data-estrellas opacity="0">${estrellas}</g>
        <path class="aurora" data-aurora opacity="0" d="M-20 70 C60 30 120 95 200 55 C280 15 330 80 420 40 L420 72 C330 110 280 48 200 88 C120 128 60 62 -20 102 Z" fill="url(#${uid}-aurora)"/>
        <g data-sol><circle r="30" fill="url(#${uid}-sol)"/><circle r="13" fill="#FFD86B" stroke="#F2B84B" stroke-width="2"/></g>
        <g class="luna" data-luna opacity="0" transform="translate(150 46)">
          <circle r="22" fill="#FFF3C4" opacity=".18"/>
          <circle r="15" fill="#FFF3C4" stroke="#E9D9A0" stroke-width="1.5"/>
          <circle cx="-5" cy="-4" r="3" fill="#EBDDAA"/><circle cx="5" cy="5" r="2.2" fill="#EBDDAA"/><circle cx="6" cy="-6" r="1.4" fill="#EBDDAA"/>
          <circle r="26" fill="transparent" data-luna-toque/>
        </g>
        <g class="fugaz" data-fugaz>
          <path d="M0 0 L64 -20" stroke="url(#${uid}-fugaz)" stroke-width="3" stroke-linecap="round"/>
          <path d="M0 -6 l1.8 4.2 l4.2 1.8 l-4.2 1.8 l-1.8 4.2 l-1.8 -4.2 l-4.2 -1.8 l4.2 -1.8 z" fill="#FFF3C4"/>
          <line x1="-10" y1="4" x2="70" y2="-22" stroke="transparent" stroke-width="34" stroke-linecap="round" data-fugaz-toque/>
        </g>
        <path d="M0 214 Q70 182 150 206 T300 196 T400 204 V300 H0 Z" fill="#E7E2F3"/>
        <g transform="translate(206 196)">
          <path d="M-4 0 V-26 l30 -18 l30 18 V0 Z" fill="#F1C9B5" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-10 -24 l36 -24 l36 24" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-10 -24 l36 -24 l36 24" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="38" y="-56" width="8" height="14" fill="#C98F76" stroke="${INK}" stroke-width="2.2"/>
          <g class="humo" fill="#fff" opacity=".8"><circle cx="42" cy="-62" r="3"/><circle cx="45" cy="-70" r="4"/><circle cx="41" cy="-79" r="5"/></g>
          <rect x="18" y="-18" width="14" height="13" rx="2" fill="#FFE29A" stroke="${INK}" stroke-width="2.2" class="ventana"/>
          <path d="M25 -18 v13 M18 -11.5 h14" stroke="${INK}" stroke-width="1.6"/>
        </g>
        ${arbolSVG(48, 250, false)}
        <path d="M0 238 Q100 226 200 236 T400 232 V300 H0 Z" fill="#F4F1FB"/>
        <g class="lyn" data-lyn style="transform:translate(-80px,252px)">
          <g class="lyn__cuerpo">
            <circle cx="-7.5" cy="-16" r="3.8" fill="#E7B888" stroke="${INK}" stroke-width="2"/><circle cx="7.5" cy="-16" r="3.8" fill="#E7B888" stroke="${INK}" stroke-width="2"/>
            <ellipse cy="-6" rx="12" ry="11" fill="#E7B888" stroke="${INK}" stroke-width="2.4"/>
            <ellipse cy="-1" rx="7" ry="4.5" fill="#FFF3E6"/>
            <circle cx="-4.5" cy="-8" r="1.7" fill="${INK}"/><circle cx="4.5" cy="-8" r="1.7" fill="${INK}"/>
            <ellipse cx="-8" cy="-4" rx="2.8" ry="1.7" fill="#F29CAD"/><ellipse cx="8" cy="-4" rx="2.8" ry="1.7" fill="#F29CAD"/>
            <path d="M-1.5 -5 h3 l-1.5 1.6 Z" fill="#E88A9A"/>
          </g>
          <rect x="-16" y="-30" width="32" height="30" fill="transparent" data-lyn-toque/>
        </g>
        <path d="M0 252 Q50 246 100 252 T200 252 T300 250 T400 252 V300 H0 Z" fill="#fff"/>
        <path d="M0 252 Q50 246 100 252 T200 252 T300 250 T400 252" fill="none" stroke="#D9D2EC" stroke-width="2"/>
        <g data-muneco transform="translate(362 262) scale(.85)">
          <g class="muneco__fantasma" fill="none" stroke="#B9A6E3" stroke-width="2" stroke-dasharray="4 5">
            <circle cx="0" cy="-22" r="23"/><circle cx="0" cy="-56" r="17"/><circle cx="0" cy="-84" r="13"/>
          </g>
          <g class="muneco__piezas">${munecoSVG(estado.muneco, true)}</g>
          <rect x="-40" y="-120" width="80" height="124" fill="transparent" data-muneco-zona/>
        </g>
        <g class="frasco" data-frasco transform="translate(26 266)">
          <path d="M-13 0 h26 q4 0 4 -4 v-22 q0 -6 -5 -8 v-4 h-24 v4 q-5 2 -5 8 v22 q0 4 4 4 Z" fill="#E8F2FF" fill-opacity=".75" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <rect x="-12" y="-43" width="24" height="6" rx="2" fill="#C9A27C" stroke="${INK}" stroke-width="2.2"/>
          <g data-frasco-estrellas></g>
          <path d="M-9 -28 v18" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
          <rect x="-20" y="-48" width="40" height="50" fill="transparent" data-frasco-toque/>
        </g>
        <rect y="120" width="${W}" height="${H - 120}" fill="#1B1530" opacity="0" data-tinte pointer-events="none"/>
        <g class="arbol-luces" data-luces>${arbolSVG(48, 250, true).replace(/^[\s\S]*?(<g class="luces">)/, '$1')}</g>
        <g class="muerdago" data-muerdago>
          <path d="M200 -10 V60" stroke="#C9A27C" stroke-width="2"/>
          <g transform="translate(200 66)">
            <ellipse rx="11" ry="5" transform="rotate(-28) translate(-9 0)" fill="#6DBB8E" stroke="${INK}" stroke-width="2"/>
            <ellipse rx="11" ry="5" transform="rotate(28) translate(9 0)" fill="#6DBB8E" stroke="${INK}" stroke-width="2"/>
            <ellipse rx="10" ry="4.5" transform="rotate(-70) translate(-9 0)" fill="#5FAF84" stroke="${INK}" stroke-width="2"/>
            <circle cx="-3" cy="4" r="3.2" fill="#E05A6A" stroke="${INK}" stroke-width="1.6"/><circle cx="3" cy="5" r="3.2" fill="#E05A6A" stroke="${INK}" stroke-width="1.6"/><circle cx="0" cy="0" r="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>
          </g>
        </g>
        <g class="cora" data-corazon style="transform:translate(200px,140px)">
          <path class="cora__izq" d="M0 6 C-4 0 -16 -6 -16 -14 C-16 -22 -6 -24 0 -16 L-3 -8 L2 -2 Z" fill="#DE5B7B" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <path class="cora__der" d="M0 -16 C6 -24 16 -22 16 -14 C16 -6 4 0 0 6 L2 -2 L-3 -8 Z" fill="#DE5B7B" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
        </g>
        <g class="distancia" data-distancia>
          <line data-linea y1="222" y2="222" stroke="${INK}" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>
          <text data-km x="200" y="214" text-anchor="middle" font-size="10" font-weight="800" font-family="Quicksand, sans-serif" fill="${INK}" stroke="#fff" stroke-width="3" paint-order="stroke"></text>
        </g>
        <g class="monton" data-monton><path d="M138 264 Q200 214 262 264 Z" fill="#fff" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M160 250 q10 -8 20 -4 M214 246 q10 -4 18 4" fill="none" stroke="#D9D2EC" stroke-width="2"/></g>
        <g class="regalo" data-regalo style="transform:translate(200px,262px)">
          <g class="regalo__sacude">
            <g class="regalo__caja"><rect x="-20" y="-34" width="40" height="34" rx="3" fill="#DE5B7B" stroke="${INK}" stroke-width="3"/><rect x="-4" y="-34" width="8" height="34" fill="#F7D774"/></g>
            <g class="regalo__tapa"><rect x="-23" y="-43" width="46" height="10" rx="3" fill="#E87C97" stroke="${INK}" stroke-width="3"/><rect x="-4" y="-43" width="8" height="10" fill="#F7D774"/>
              <path d="M0 -43 c-8 -12 -18 -6 -10 0 Z M0 -43 c8 -12 18 -6 10 0 Z" fill="#F7D774" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/></g>
          </g>
          <rect x="-30" y="-60" width="60" height="62" fill="transparent" data-regalo-toque/>
        </g>
        <g class="gato gato--crema" data-gato="crema" data-cara="abiertos" style="transform:translate(${X0.crema}px,${SUELO}px)">${gatoSVG('crema', { escena: true, clip: `${uid}-cc` })}<rect x="-46" y="-112" width="92" height="114" fill="transparent" data-gato-toque/><text class="gato__nombre" y="-119" fill="#C9406A">${esc(nombres.crema)}</text></g>
        <g class="gato gato--gris" data-gato="gris" data-cara="abiertos" style="transform:translate(${X0.gris}px,${SUELO}px)">${gatoSVG('gris', { escena: true, clip: `${uid}-cg` })}<rect x="-46" y="-112" width="92" height="114" fill="transparent" data-gato-toque/><text class="gato__nombre" y="-119" fill="#5B4A8C">${esc(nombres.gris)}</text></g>
        <g class="doki" data-doki>
          <g transform="translate(0 262)">
            <path d="M16 -18 q10 -10 8 -20" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M16 -18 q10 -10 8 -20" fill="none" stroke="#C08A5C" stroke-width="3" stroke-linecap="round"/>
            <path d="M-12 -4 v4 M-4 -4 v4 M6 -4 v4 M13 -4 v4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
            <ellipse cx="0" cy="-14" rx="18" ry="11" fill="#C08A5C" stroke="${INK}" stroke-width="2.6"/>
            <ellipse cx="2" cy="-10" rx="9" ry="5" fill="#F2DCC2"/>
            <circle cx="-19" cy="-27" r="11" fill="#C08A5C" stroke="${INK}" stroke-width="2.6"/>
            <path d="M-14 -36 q8 0 7 13 q-6 -2 -7 -13 Z" fill="#8A5A3C" stroke="${INK}" stroke-width="2.2"/>
            <ellipse cx="-27" cy="-24" rx="6" ry="4.5" fill="#F2DCC2" stroke="${INK}" stroke-width="2"/>
            <circle cx="-31" cy="-26" r="1.8" fill="${INK}"/><circle cx="-21" cy="-30" r="1.8" fill="${INK}"/>
            <circle cx="-33" cy="-19" r="4.5" fill="#fff" stroke="${INK}" stroke-width="2"/>
          </g>
        </g>
        <g data-fx></g>
        <g data-nieve></g>
      </svg>`;

    const accionesHTML = ACCIONES.map((a) => `
      <button type="button" class="gat__accion${a.id === 'reencuentro' ? ' gat__accion--candado' : ''}" role="radio" aria-checked="false" data-accion="${a.id}">
        <span class="gat__radio" aria-hidden="true"></span>
        <span class="gat__ico" aria-hidden="true">${a.ico}</span>
        <span class="gat__nom">${esc(a.nom)}</span>
        <span class="gat__check" aria-hidden="true">✔</span>
      </button>`).join('');

    api.abrirModal({
      icono: '🐾',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'El día más largo del año',
      variante: 'reward',
      ancho: 'wide',
      html: `
        <div class="gat" data-raiz>
          ${r.subtitulo ? `<p class="gat__sub">${esc(r.subtitulo)}</p>` : ''}
          ${r.intro ? `<div class="gat__intro">${api.formatearMensaje(r.intro)}</div>` : ''}
          <div class="gat__vestidor-panel" data-vestidor hidden></div>
          <div class="gat__escena" data-escena style="--ropa-crema:${esc(estado.ropa.crema.color)};--ropa-gris:${esc(estado.ropa.gris.color)}">
            ${escenaSVG}
            <div class="gat__barra">
              <span class="gat__abrazos" title="Abrazos dados">🤍 <b data-abrazos>${estado.abrazos}</b> <span data-abrazos-txt>${estado.abrazos === 1 ? 'abrazo' : 'abrazos'}</span></span>
              <span class="gat__botones">
                <button type="button" class="gat__mini" data-vestir aria-pressed="false" aria-label="Vestidor">🧣</button>
                <button type="button" class="gat__mini" data-musica aria-pressed="false" aria-label="Música navideña">♪</button>
                <button type="button" class="gat__mini" data-pausa aria-pressed="false" aria-label="Pausar">❚❚</button>
              </span>
            </div>
            <div class="gat__marcador" data-marcador hidden></div>
            <p class="gat__razon" data-razon hidden></p>
            <div class="gat__burbujas" data-burbujas></div>
            <div class="gat__capa" data-capa hidden></div>
          </div>
          <div class="gat__piezas" data-piezas hidden></div>
          <div class="gat__panel" role="radiogroup" aria-label="¿Qué hacen los gatitos?">${accionesHTML}</div>
          <div class="gat__extras">
            <label class="gat__switch"><input type="checkbox" data-sonrojo><span class="gat__pista" aria-hidden="true"></span>Sonrojarse</label>
            <label class="gat__switch"><input type="checkbox" data-auto><span class="gat__pista" aria-hidden="true"></span>Pasar automáticamente</label>
            <button type="button" class="gat__vestir" data-vestir aria-pressed="false">🧣 Vestidor</button>
          </div>
          <div class="gat__album">
            <p class="gat__album-tit">Álbum de momentos <b data-progreso></b></p>
            <div class="gat__fotos" data-fotos></div>
            <button type="button" class="btn btn--primary gat__foto-btn" data-foto hidden>📸 La foto de los dos</button>
          </div>
          <div class="modal__actions">
            <button type="button" class="btn btn--ghost" data-close>Cerrar 💗</button>
          </div>
        </div>`,
      alCerrar: limpiar
    });

    const raiz = api.cuerpo().querySelector('[data-raiz]');
    const $ = (s) => raiz.querySelector(s);
    const $$ = (s) => Array.from(raiz.querySelectorAll(s));
    const escena = $('[data-escena]');
    const svg = $('[data-svg]');
    const fx = $('[data-fx]');
    const capa = $('[data-capa]');
    const capaBurbujas = $('[data-burbujas]');
    const gatos = { crema: $('[data-gato="crema"]'), gris: $('[data-gato="gris"]') };
    const inclinas = { crema: gatos.crema.querySelector('.gato__inclina'), gris: gatos.gris.querySelector('.gato__inclina') };
    const pos = { crema: X0.crema, gris: X0.gris };
    const NS = 'http://www.w3.org/2000/svg';

    /* ---------- Reloj de la escena (se pausa con el botón) ---------- */
    let pausa = false;
    const esperas = [];
    const espera = (ms) => new Promise((ok) => { esperas.push({ r: ms, ok }); });
    const proyectiles = [];
    const copos = [];
    const nieveG = $('[data-nieve]');
    const NCOPOS = reducir ? 10 : 34;
    for (let i = 0; i < NCOPOS; i++) {
      const c = document.createElementNS(NS, 'circle');
      const k = { x: Math.random() * W, y: Math.random() * H, r: 0.8 + Math.random() * 1.9, v: 8 + Math.random() * 16, f: Math.random() * 6, el: c };
      c.setAttribute('r', k.r.toFixed(2));
      c.setAttribute('fill', '#fff');
      c.setAttribute('opacity', (0.55 + Math.random() * 0.4).toFixed(2));
      nieveG.appendChild(c);
      copos.push(k);
    }
    const linea = $('[data-linea]');
    const kmTxt = $('[data-km]');
    const xActual = (id) => {
      try { return new DOMMatrixReadOnly(getComputedStyle(gatos[id]).transform).m41; } catch (e) { return pos[id]; }
    };
    let ult = performance.now();
    let tiempo = 0;
    function tick(t) {
      if (!vivo) return;
      raf = requestAnimationFrame(tick);
      const dt = Math.min(100, t - ult);
      ult = t;
      if (pausa) return;
      tiempo += dt;
      for (let i = esperas.length - 1; i >= 0; i--) {
        const e = esperas[i];
        e.r -= dt;
        if (e.r <= 0) { esperas.splice(i, 1); e.ok(); }
      }
      const s = dt / 1000;
      copos.forEach((k) => {
        k.y += k.v * s;
        k.f += s;
        if (k.y > H + 4) { k.y = -4; k.x = Math.random() * W; }
        k.el.setAttribute('cx', (k.x + Math.sin(k.f) * 6).toFixed(1));
        k.el.setAttribute('cy', k.y.toFixed(1));
      });
      for (let i = proyectiles.length - 1; i >= 0; i--) {
        const p = proyectiles[i];
        p.t += dt;
        const u = Math.min(1, p.t / p.dur);
        const x = p.x0 + (p.x1 - p.x0) * u;
        const y = p.y0 + (p.y1 - p.y0) * u - p.alto * Math.sin(Math.PI * u);
        p.el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        if (u >= 1) { proyectiles.splice(i, 1); p.el.remove(); if (p.fin) p.fin(); }
      }
      // Línea punteada entre los gatitos
      const xc = xActual('crema') + 44;
      const xg = xActual('gris') - 44;
      const hueco = xg - xc;
      linea.setAttribute('x1', xc.toFixed(1));
      linea.setAttribute('x2', xg.toFixed(1));
      linea.style.opacity = hueco > 26 ? 1 : 0;
      const xm = ((xc + xg) / 2).toFixed(1);
      kmTxt.querySelectorAll('tspan').forEach((ts) => ts.setAttribute('x', xm));
      kmTxt.style.opacity = hueco > 60 ? 1 : 0;
    }
    raf = requestAnimationFrame(tick);

    /* ---------- Ayudas de animación ---------- */
    function mover(id, x, ms) {
      ms = ms === undefined ? 900 : ms;
      pos[id] = x;
      gatos[id].style.transition = ms ? `transform ${ms}ms cubic-bezier(.45,.05,.3,1)` : 'none';
      gatos[id].style.transform = `translate(${x}px,${SUELO}px)`;
      return espera(ms);
    }
    const mover2 = (xc, xg, ms) => Promise.all([mover('crema', xc, ms), mover('gris', xg, ms)]);
    function inclinar(id, deg, ms) {
      inclinas[id].style.transition = `transform ${ms || 450}ms cubic-bezier(.3,1.4,.5,1)`;
      inclinas[id].style.transform = deg ? `rotate(${deg}deg)` : '';
    }
    const cara = (id, c) => { gatos[id].dataset.cara = c; };
    const caras = (c) => { cara('crema', c); cara('gris', c); };
    const ESTADOS_GATO = ['is-patita', 'is-taza', 'is-vasito', 'is-corre', 'is-abraza', 'is-tryhard'];
    function reiniciarGatos() {
      caras('abiertos');
      ['crema', 'gris'].forEach((id) => {
        inclinar(id, 0);
        ESTADOS_GATO.forEach((c) => gatos[id].classList.remove(c));
      });
    }
    const volver = () => { reiniciarGatos(); return mover2(X0.crema, X0.gris, 800); };

    function fxAdd(html, ms) {
      const g = document.createElementNS(NS, 'g');
      g.innerHTML = html;
      fx.appendChild(g);
      if (ms) espera(ms).then(() => g.remove());
      return g;
    }
    function corazones(x, y, n) {
      let h = '';
      for (let i = 0; i < n; i++) {
        const dx = (Math.random() - 0.5) * 70;
        const s = 0.8 + Math.random() * 0.8;
        const col = ['#DE5B7B', '#F29CAD', '#E05A6A'][i % 3];
        h += `<g transform="translate(${(x + dx * 0.3).toFixed(1)} ${y})"><g class="fx-cora" style="--dx:${dx.toFixed(0)}px;animation-delay:${(i * 0.09).toFixed(2)}s">${corazon(0, 0, s, col)}</g></g>`;
      }
      fxAdd(h, 2200);
    }
    function destello(x, y, color) {
      let h = '';
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        h += `<circle class="fx-chispa" r="2.4" fill="${color || '#F7D774'}" style="--dx:${(Math.cos(a) * 26).toFixed(1)}px;--dy:${(Math.sin(a) * 26).toFixed(1)}px"/>`;
      }
      h += `<path class="fx-brillo" d="M0 -14 l3 11 l11 3 l-11 3 l-3 11 l-3 -11 l-11 -3 l11 -3 z" fill="#FFF3C4" stroke="${INK}" stroke-width="1.6"/>`;
      fxAdd(`<g transform="translate(${x} ${y})">${h}</g>`, 1200);
    }
    function fuego(x, y) {
      const COL = ['#F7D774', '#F29CAD', '#9FD8F2', '#B9F2CF', '#C9A6F2'];
      const col = COL[Math.floor(Math.random() * COL.length)];
      let h = '';
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        h += `<circle class="fx-fuego" r="2.2" fill="${col}" style="--dx:${(Math.cos(a) * 34).toFixed(1)}px;--dy:${(Math.sin(a) * 34).toFixed(1)}px"/>`;
      }
      fxAdd(`<g transform="translate(${x} ${y})">${h}<circle class="fx-flash" r="10" fill="#fff"/></g>`, 1600);
      SON.fuego();
    }
    function burbuja(x, y, texto, ms, clase) {
      const b = document.createElement('div');
      b.className = 'gat__burbuja' + (clase ? ' ' + clase : '');
      b.textContent = texto;
      b.style.left = Math.max(14, Math.min(86, (x / W) * 100)) + '%';
      b.style.top = (y / H) * 100 + '%';
      capaBurbujas.appendChild(b);
      espera(ms || 2200).then(() => { b.classList.add('is-sale'); setTimeout(() => b.remove(), 400); });
      return b;
    }
    const cabeza = (id) => [pos[id], SUELO - 128];
    let timerRazon = 0;
    function mostrarRazon(texto) {
      const el = $('[data-razon]');
      el.textContent = texto;
      el.hidden = false;
      el.classList.remove('is-entra');
      void el.offsetWidth;
      el.classList.add('is-entra');
      clearTimeout(timerRazon);
      timerRazon = setTimeout(() => { el.hidden = true; }, 5200);
    }
    let indiceRazon = 0;
    const siguienteRazon = () => (razones.length ? razones[indiceRazon++ % razones.length] : '');

    // Tarjeta sobre la escena: se cierra con su botón (o sola en modo automático)
    function tarjeta(o) {
      return new Promise((ok) => {
        capa.innerHTML = `
          <div class="gat__tarjeta" role="dialog" aria-label="${esc(o.titulo || 'Mensaje')}">
            ${o.titulo ? `<p class="gat__tarjeta-tit">${esc(o.titulo)}</p>` : ''}
            <div class="gat__tarjeta-cuerpo">${o.html || ''}</div>
            <button type="button" class="btn btn--primary gat__seguir">${esc(o.boton || 'Seguir 💗')}</button>
          </div>`;
        capa.hidden = false;
        let cerrada = false;
        const fin = () => {
          if (cerrada) return;
          cerrada = true;
          if (o.antes) o.antes(capa);
          capa.hidden = true;
          capa.innerHTML = '';
          ok();
        };
        capa.querySelector('.gat__seguir').addEventListener('click', fin);
        if (o.extra) o.extra(capa, fin, () => cerrada);
        if (autoModo) espera(o.auto || 4200).then(fin);
      });
    }

    /* ---------- Cielo del solsticio y km ---------- */
    const suave = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    function pintarCielo(fase) {
      const dia = 1 - suave(0.15, 0.55, fase);
      const noche = suave(0.55, 0.95, fase);
      $('[data-cielo="tarde"]').setAttribute('opacity', (1 - dia).toFixed(3));
      $('[data-cielo="noche"]').setAttribute('opacity', noche.toFixed(3));
      $('[data-estrellas]').setAttribute('opacity', noche.toFixed(3));
      $('[data-aurora]').setAttribute('opacity', (noche * 0.85).toFixed(3));
      $('[data-luna]').setAttribute('opacity', suave(0.45, 0.85, fase).toFixed(3));
      $('[data-tinte]').setAttribute('opacity', (noche * 0.36).toFixed(3));
      const sol = $('[data-sol]');
      sol.setAttribute('transform', `translate(${(300 + 70 * fase).toFixed(1)} ${(42 + 200 * Math.pow(fase, 1.25)).toFixed(1)})`);
      sol.setAttribute('opacity', (1 - suave(0.7, 0.92, fase)).toFixed(3));
      escena.classList.toggle('is-noche', noche > 0.5);
      escena.style.setProperty('--noche', noche.toFixed(3));
    }
    function pintarKm() {
      const n = progreso();
      let t;
      if (!km) t = 'muchos km nos separan';
      else if (n >= ALBUM.length) t = '0 km en el corazón';
      else t = `${Math.round(km * (1 - n / ALBUM.length)).toLocaleString('es-PE')} km nos separan`;
      const [a, b] = t.split(/ (?=nos |en el )/);
      kmTxt.innerHTML = `<tspan x="200">${esc(a)}</tspan><tspan x="200" dy="21">${esc(b || '')}</tspan>`;
    }

    /* ---------- Álbum, frasco y abrazos ---------- */
    function pintarAlbum() {
      const n = progreso();
      $('[data-progreso]').textContent = `${n}/${ALBUM.length}`;
      $('[data-fotos]').innerHTML = ALBUM.map((id) => {
        const a = ACCIONES.find((x) => x.id === id);
        const ok = estado.hechos.indexOf(id) !== -1;
        return `<div class="gat__polaroid${ok ? ' is-hecha' : ''}" title="${esc(a.nom)}"><span aria-hidden="true">${ok ? a.ico : '?'}</span><small>${ok ? esc(a.nom) : '…'}</small></div>`;
      }).join('');
      $('[data-foto]').hidden = n < ALBUM.length;
      $$('[data-accion]').forEach((b) => {
        const id = b.dataset.accion;
        b.classList.toggle('is-hecha', estado.hechos.indexOf(id) !== -1);
        if (id === 'reencuentro') {
          b.classList.toggle('is-libre', !!desbloqueado());
          b.querySelector('.gat__ico').textContent = desbloqueado() ? '💫' : '🔒';
        }
      });
      pintarCielo(n / ALBUM.length);
      pintarKm();
    }
    function pintarFrasco() {
      const n = estado.deseos.length;
      const r2 = semilla(5);
      let h = '';
      for (let i = 0; i < Math.min(n, 14); i++) {
        const x = -9 + r2() * 18;
        const y = -6 - r2() * 26;
        h += `<path class="frasco__estrella" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(.55)" d="M0 -6 l1.8 4.2 l4.2 1.8 l-4.2 1.8 l-1.8 4.2 l-1.8 -4.2 l-4.2 -1.8 l4.2 -1.8 z" fill="#F7D774" style="animation-delay:${(i * 0.3).toFixed(1)}s"/>`;
      }
      $('[data-frasco-estrellas]').innerHTML = h;
    }
    function pintarAbrazos() {
      $('[data-abrazos]').textContent = estado.abrazos;
      $('[data-abrazos-txt]').textContent = estado.abrazos === 1 ? 'abrazo' : 'abrazos';
    }
    function aplicarRopa() {
      ['crema', 'gris'].forEach((id) => {
        gatos[id].dataset.cabeza = estado.ropa[id].cabeza;
        gatos[id].dataset.cuello = estado.ropa[id].cuello;
        escena.style.setProperty(`--ropa-${id}`, estado.ropa[id].color);
      });
    }

    /* ---------- Las acciones ---------- */
    let audioLlamada = null;
    let resolverMuneco = null;
    let resolverFugaz = null;
    let resolverRegalo = null;
    const juego = { activo: false, mios: 0, suyos: 0, ultimo: 0, tryhard: false, enVuelo: 0 };

    const A = {
      async abrazo() {
        await mover2(166, 234, 900);
        caras('felices');
        inclinar('crema', 8);
        inclinar('gris', -8);
        gatos.crema.classList.add('is-abraza');
        gatos.gris.classList.add('is-abraza');
        SON.ronroneo();
        vibrar(30);
        corazones(200, 168, 7);
        estado.abrazos++;
        guardar();
        pintarAbrazos();
        burbuja(200, 128, `abrazo n.º ${estado.abrazos} 🤍`, 2400);
        await espera(1500);
        corazones(200, 160, 5);
        await espera(1300);
        await volver();
      },
      async patita() {
        await mover2(150, 250, 900);
        gatos.crema.classList.add('is-patita');
        gatos.gris.classList.add('is-patita');
        await espera(550);
        caras('felices');
        destello(200, 238);
        SON.magia();
        await espera(700);
        await tarjeta({ titulo: 'Un recuerdo 🐾', html: `<div class="gat__texto">${api.formatearMensaje(r.recuerdo || '')}</div>`, auto: 5000 });
        await volver();
      },
      async beso() {
        $('[data-muerdago]').classList.add('is-baja');
        SON.campana();
        await espera(900);
        await mover2(172, 228, 900);
        cara('crema', 'beso');
        cara('gris', 'beso');
        inclinar('crema', 11);
        inclinar('gris', -11);
        await espera(400);
        fxAdd(`<g transform="translate(200 150)"><g class="fx-pop">${corazon(0, 0, 2.2, '#DE5B7B')}</g></g>`, 1600);
        SON.pop();
        await espera(1100);
        const texto = String(r.mensajeBeso || '');
        await tarjeta({
          titulo: 'Bajo el muérdago 🌿',
          html: '<p class="gat__texto gat__maquina" data-escribe></p>',
          auto: 3000 + texto.length * 45,
          extra: async (c, fin, cerrada) => {
            const p = c.querySelector('[data-escribe]');
            if (reducir) { p.textContent = texto; return; }
            for (let i = 1; i <= texto.length; i++) {
              if (cerrada()) return;
              p.textContent = texto.slice(0, i);
              await espera(38);
            }
            p.classList.add('is-listo');
          }
        });
        $('[data-muerdago]').classList.remove('is-baja');
        await volver();
      },
      async llamada() {
        gatos.crema.classList.add('is-vasito');
        gatos.gris.classList.add('is-vasito');
        SON.pop();
        await espera(400);
        const xa = pos.crema + 41;
        const xb = pos.gris - 41;
        const cuerda = fxAdd(`<path class="fx-cuerda" d="M${xa} ${SUELO - 47} Q200 ${SUELO - 30} ${xb} ${SUELO - 47}" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="3 3"/>`);
        const hayAudio = !autoModo && r.audioLlamada ? await new Promise((ok) => {
          const a = new Audio();
          let listo = false;
          const fin = (v) => { if (!listo) { listo = true; ok(v ? a : null); } };
          a.preload = 'metadata';
          a.addEventListener('loadedmetadata', () => fin(true));
          a.addEventListener('error', () => fin(false));
          setTimeout(() => fin(false), 2500);
          a.src = r.audioLlamada;
        }) : null;
        cuerda.classList.add('is-vibra');
        if (hayAudio) {
          audioLlamada = null;
          await tarjeta({
            titulo: `📞 Llamada de ${nombres.gris}`,
            html: '<p class="gat__texto">ring ring… contesta pastrula</p><audio class="gat__audio" controls preload="auto"></audio>',
            boton: 'Colgar 💗',
            extra: (c, fin) => {
              const el = c.querySelector('audio');
              el.src = r.audioLlamada;
              el.play().catch(() => {});
              el.addEventListener('ended', fin);
            },
            antes: (c) => { const el = c.querySelector('audio'); if (el) el.pause(); }
          });
          audioLlamada = null;
        } else {
          const lineas = (r.llamadaSinAudio || []).filter((l) => l && l[1]);
          for (const [quien, texto] of lineas) {
            const id = quien === 'gris' ? 'gris' : 'crema';
            cara(id, 'abierta');
            const [x, y] = cabeza(id);
            burbuja(x, y, texto, 1900);
            SON.pop();
            await espera(2000);
            cara(id, 'felices');
          }
        }
        cuerda.remove();
        await volver();
      },
      async separarse() {
        caras('llora');
        await mover2(36, 364, 1600);
        const cora = $('[data-corazon]');
        cora.classList.add('is-ve');
        await espera(600);
        cora.classList.add('is-roto');
        SON.roto();
        vibrar(60);
        await espera(3000);
        cora.classList.remove('is-roto');
        cora.classList.add('is-repara');
        SON.magia();
        destello(200, 132, '#F29CAD');
        caras('felices');
        await espera(900);
        const listo = desbloqueado() && !modoPrueba;
        await tarjeta({
          titulo: '',
          html: `<p class="gat__falta">${esc(r.peroFaltaPoco || 'pero falta poco')}</p>
            ${reencuentro ? '<p class="gat__cuenta" data-cuenta></p>' : `<p class="gat__texto">${esc(r.sinFecha || '')}</p>`}`,
          auto: 4500,
          extra: (c) => {
            const el = c.querySelector('[data-cuenta]');
            if (!el) return;
            const pinta = () => {
              const falta = reencuentro - api.ahora();
              el.textContent = listo || falta <= 0 ? '¡ya llegó el día!' : api.textoRestante(falta);
            };
            pinta();
            const t = setInterval(() => { if (!el.isConnected) { clearInterval(t); intervalos.delete(t); return; } pinta(); }, 1000);
            intervalos.add(t);
          }
        });
        cora.classList.remove('is-ve', 'is-repara');
        await volver();
      },
      async muneco() {
        if (estado.muneco >= PIEZAS.length) {
          const m = $('[data-muneco]');
          m.classList.remove('is-baila');
          void m.getBoundingClientRect();
          m.classList.add('is-baila');
          SON.campana();
          const razon = siguienteRazon();
          if (razon) mostrarRazon(razon);
          await espera(2400);
          m.classList.remove('is-baila');
          return;
        }
        escena.classList.add('is-armando');
        pintarPiezas();
        $('[data-piezas]').hidden = false;
        burbuja(300, 120, 'arrastra las piezas al muñeco (o tócalas) ⛄', 3200, 'is-grande');
        await new Promise((ok) => { resolverMuneco = ok; });
        resolverMuneco = null;
        $('[data-piezas]').hidden = true;
        escena.classList.remove('is-armando');
        corazones(362, 150, 6);
        SON.magia();
        await espera(1200);
      },
      async chocolate() {
        gatos.crema.classList.add('is-taza');
        gatos.gris.classList.add('is-taza');
        SON.pop();
        await espera(700);
        await mover2(158, 242, 900);
        inclinar('crema', 6);
        inclinar('gris', -6);
        await espera(350);
        SON.chin();
        destello(200, 232);
        caras('felices');
        burbuja(200, 126, r.brindis || 'Salud por nosotros', 2800, 'is-grande');
        corazones(200, 170, 4);
        await espera(2800);
        await volver();
      },
      async nieve() {
        // La primera partida Luk juega tranqui (y pierde por 1). En la revancha: tryhard.
        const tryhard = estado.partidas > 0;
        juego.tryhard = tryhard;
        juego.activo = true;
        juego.mios = 0;
        juego.suyos = 0;
        juego.enVuelo = 0;
        const marcador = $('[data-marcador]');
        marcador.hidden = false;
        const [xl, yl] = cabeza('gris');
        if (tryhard) {
          gatos.gris.classList.add('is-tryhard');
          burbuja(xl, yl, r.nieveRevancha || 'revancha. modo tryhard: ON 🔥', 1800, 'is-grande');
        } else {
          burbuja(xl, yl, 'te voy a ganar, pastrula', 1800);
        }
        await espera(1300);
        burbuja(200, 110, '¡toca la pantalla para lanzarle bolas de nieve! ❄️', 2600, 'is-grande');
        const FRASES = tryhard
          ? (r.nieveTryhard && r.nieveTryhard.length ? r.nieveTryhard
            : ['EZ', 'GG ez JAJAJ', '¿eso es todo, pastrula?', 'combo x3!!', 'no me ganas ni en Roblox', 'diff', 'modo competitivo, sorry', 'apuntaste a la luna?'])
          : ['toma!!', 'uy, casi', 'ya verás', 'eso dolió JAJAJ'];
        let resta = 12000;
        let doki = false;
        let paso = 0;
        while (resta > 0 && vivo) {
          marcador.innerHTML = `${esc(nombres.crema)} ${juego.mios} · ${Math.ceil(resta / 1000)} s · ${juego.suyos} ${esc(nombres.gris)}`;
          await espera(250);
          resta -= 250;
          paso++;
          if (tryhard) {
            if (Math.random() < 0.45) lanzar('gris');
            // Ráfaga de 3 cada 2 segundos
            if (paso % 8 === 0) [0, 130, 260].forEach((ms) => setTimeout(() => lanzar('gris'), ms));
          } else if (Math.random() < 0.3 || juego.suyos + juego.enVuelo < juego.mios - 1) {
            lanzar('gris');
          }
          if (paso % 12 === 6) {
            const [x, y] = cabeza('gris');
            burbuja(x, y, FRASES[Math.floor(Math.random() * FRASES.length)], 1300);
          }
          if (!doki && resta < 7000) { doki = true; dokiCorre(); }
        }
        juego.activo = false;
        gatos.gris.classList.remove('is-tryhard');
        marcador.hidden = true;
        await espera(700);
        // Por si una bola de ella llegó tarde: en la primera, Luk pierde justo por 1
        if (!tryhard && juego.mios > 0) juego.suyos = juego.mios - 1;
        // La revancha se activa solo si ya le pegó al menos una vez
        if (juego.mios > 0 || tryhard) { estado.partidas++; guardar(); }
        await mover2(182, 218, 700);
        caras('felices');
        inclinar('crema', -22, 600);
        inclinar('gris', 22, 600);
        $('[data-monton]').classList.add('is-crece');
        SON.golpe();
        burbuja(150, 150, 'JAJAJAJA', 2000);
        await espera(500);
        burbuja(250, 140, 'JAJAJAJ', 2000);
        await espera(1800);
        const primera = !tryhard && juego.mios > 0;
        if (primera) {
          burbuja(250, 140, r.nievePerdioLuk || 'perdí por 1… exijo revancha!!', 2400, 'is-grande');
          await espera(2200);
        }
        const gana = primera ? (r.nievePrimera || '¡ganaste por 1!')
          : juego.mios > juego.suyos ? (r.nieveGanas || '¡le ganaste al tryhard!')
          : juego.mios < juego.suyos ? (r.nievePierdes || 'te ganó un tryhard… pero fue trampa JAJAJ') : '¡empate técnico!';
        const pista = primera ? `<p class="gat__texto"><small>${esc(nombres.gris)} quiere la revancha: vuelve a tocar "Guerra de bolas de nieve"… si te atreves</small></p>` : '';
        await tarjeta({
          titulo: gana,
          html: `<p class="gat__texto">le diste <b>${juego.mios}</b> ${juego.mios === 1 ? 'bolazo' : 'bolazos'} a ${esc(nombres.gris)} y te cayeron <b>${juego.suyos}</b>.</p>${pista}${r.nieveFinal ? `<div class="gat__texto">${api.formatearMensaje(r.nieveFinal)}</div>` : ''}`,
          auto: primera ? 6500 : 4000
        });
        $('[data-monton]').classList.remove('is-crece');
        await volver();
      },
      async deseo() {
        const fugaz = $('[data-fugaz]');
        fugaz.classList.add('is-activa');
        burbuja(200, 96, '¡una estrella fugaz! tócala y pide un deseo', 3400, 'is-grande');
        await new Promise((ok) => { resolverFugaz = ok; });
        resolverFugaz = null;
        fugaz.classList.remove('is-activa');
        destello(230, 58, '#FFF3C4');
        SON.magia();
        let texto = '';
        await tarjeta({
          titulo: '🌠 Tu deseo',
          html: `<label class="gat__deseo-lbl" for="${uid}-deseo">Escribe tu deseo y lo guardo en el frasco</label>
            <textarea class="gat__deseo" id="${uid}-deseo" maxlength="140" rows="3" placeholder="deseo que…"></textarea>`,
          boton: 'Guardar en el frasco ✨',
          extra: (c) => {
            const ta = c.querySelector('textarea');
            ta.addEventListener('input', () => { texto = ta.value; });
            setTimeout(() => { try { ta.focus({ preventScroll: true }); } catch (e) { /* nada */ } }, 150);
          }
        });
        texto = texto.trim();
        if (texto) {
          await new Promise((ok) => {
            const el = document.createElementNS(NS, 'path');
            el.setAttribute('d', 'M0 -7 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z');
            el.setAttribute('fill', '#F7D774');
            el.setAttribute('stroke', INK);
            el.setAttribute('stroke-width', '1.4');
            fx.appendChild(el);
            proyectiles.push({ el, x0: 230, y0: 60, x1: 26, y1: 242, alto: 40, t: 0, dur: 1000, fin: ok });
          });
          estado.deseos.push({ t: texto.slice(0, 140), f: api.ahora() });
          estado.deseos = estado.deseos.slice(-40);
          guardar();
          pintarFrasco();
          SON.campana();
          burbuja(78, 192, 'guardado en el frasco ✨', 2200);
          await espera(1200);
        }
      },
      async regalo() {
        const g = $('[data-regalo]');
        g.classList.add('is-ve', 'is-sacude');
        SON.pop();
        burbuja(200, 190, 'tócalo para abrirlo 🎁', 3000);
        await new Promise((ok) => { resolverRegalo = ok; });
        resolverRegalo = null;
        g.classList.remove('is-sacude');
        g.classList.add('is-abierto');
        SON.magia();
        destello(200, 214);
        api.lanzarConfeti(70);
        await espera(1000);
        const k = r.carta || {};
        api.abrirSubmodal({
          icono: '💌',
          titulo: k.titulo || 'Una carta para ti',
          variante: 'reward',
          html: `
            <article class="carta-animo gat__carta">
              <span class="carta-animo__cinta" aria-hidden="true"></span>
              ${k.para ? `<p class="carta-animo__para">${esc(k.para)}</p>` : ''}
              <div class="carta-animo__texto">${api.formatearMensaje(k.mensaje || '')}</div>
              ${k.firma ? `<p class="carta-animo__firma">${esc(k.firma)}</p>` : ''}
            </article>
            <div class="modal__actions"><button type="button" class="btn btn--primary" data-close-sub>Cerrar 💗</button></div>`
        });
        await espera(800);
        g.classList.remove('is-ve', 'is-abierto');
      },
      async reencuentro() {
        if (!desbloqueado()) {
          const b = $('[data-accion="reencuentro"]');
          b.classList.remove('is-tiembla');
          void b.offsetWidth;
          b.classList.add('is-tiembla');
          SON.golpe();
          const txt = reencuentro
            ? `se desbloquea el ${api.formatearFecha ? api.formatearFecha(reencuentro) : new Date(reencuentro).toLocaleDateString('es-PE')} 🔒`
            : (r.reencuentroBloqueado || 'todavía no… pero falta poco 🔒');
          burbuja(200, 120, txt, 2600, 'is-grande');
          await espera(600);
          return false;
        }
        await mover2(-40, 440, 0);
        await espera(60);
        caras('felices');
        gatos.crema.classList.add('is-corre');
        gatos.gris.classList.add('is-corre');
        await mover2(166, 234, 1700);
        gatos.crema.classList.remove('is-corre');
        gatos.gris.classList.remove('is-corre');
        inclinar('crema', 9);
        inclinar('gris', -9);
        gatos.crema.classList.add('is-abraza');
        gatos.gris.classList.add('is-abraza');
        SON.ronroneo();
        corazones(200, 168, 9);
        api.lanzarConfeti(120);
        burbuja(200, 116, r.reencuentroTexto || '¡por fin juntos!', 3600, 'is-grande');
        for (let i = 0; i < 7; i++) {
          fuego(60 + Math.random() * 280, 30 + Math.random() * 80);
          await espera(380);
        }
        await espera(1800);
        await volver();
        return true;
      }
    };

    /* ---------- Guerra de nieve: lanzar bolas ---------- */
    function lanzar(quien) {
      if (!juego.activo) return;
      const otro = quien === 'crema' ? 'gris' : 'crema';
      const d = DIR[quien];
      const el = document.createElementNS(NS, 'circle');
      el.setAttribute('r', '5');
      el.setAttribute('fill', '#fff');
      el.setAttribute('stroke', INK);
      el.setAttribute('stroke-width', '1.8');
      fx.appendChild(el);
      SON.lanzar();
      // Primera partida: Luk solo le pega si va perdiendo por más de 1 (pierde por 1).
      // Desde la revancha, modo tryhard: casi nunca falla y lanza más rápido.
      const esLuk = quien === 'gris';
      const tryhard = esLuk && juego.tryhard;
      const acierta = esLuk && !tryhard
        ? juego.suyos + juego.enVuelo < juego.mios - 1
        : Math.random() < (tryhard ? 0.93 : 0.8);
      if (esLuk && acierta) juego.enVuelo++;
      const x1 = pos[otro] + (acierta ? (Math.random() - 0.5) * 30 : -d * 60);
      const y1 = acierta ? SUELO - 40 - Math.random() * 30 : SUELO - 4;
      proyectiles.push({
        el, x0: pos[quien] + d * 22, y0: SUELO - 60, x1, y1, alto: tryhard ? 30 : 46, t: 0, dur: tryhard ? 460 : 650,
        fin: () => {
          fxAdd(`<g transform="translate(${x1.toFixed(1)} ${y1.toFixed(1)})"><g class="fx-splat"><circle r="7" fill="#fff" stroke="${INK}" stroke-width="1.6"/><circle cx="-8" cy="-3" r="3" fill="#fff"/><circle cx="7" cy="-5" r="2.6" fill="#fff"/><circle cx="5" cy="6" r="2.2" fill="#fff"/></g></g>`, 700);
          if (!acierta) return;
          if (esLuk) juego.enVuelo = Math.max(0, juego.enVuelo - 1);
          SON.golpe();
          if (quien === 'crema') juego.mios++; else juego.suyos++;
          const antes = gatos[otro].dataset.cara;
          cara(otro, 'sorpresa');
          setTimeout(() => { if (gatos[otro].dataset.cara === 'sorpresa') cara(otro, antes === 'sorpresa' ? 'abiertos' : antes); }, 450);
        }
      });
    }
    async function dokiCorre() {
      const d = $('[data-doki]');
      d.classList.add('is-corre');
      SON.guau();
      await espera(700);
      burbuja(200, 196, 'Doki se robó una bola!! JAJAJAJ', 2200);
      await espera(2000);
      d.classList.remove('is-corre');
    }

    /* ---------- Muñeco de nieve: arrastrar o tocar las piezas ---------- */
    function pintarPiezas() {
      $('[data-piezas]').innerHTML = `
        <p class="gat__piezas-tit">Arma el muñeco: cada pieza trae una razón</p>
        <div class="gat__piezas-fila">${PIEZAS.map((p, i) => `
          <button type="button" class="gat__pieza${i < estado.muneco ? ' is-usada' : ''}${i === estado.muneco ? ' is-siguiente' : ''}" data-p="${i}" ${i !== estado.muneco ? 'disabled' : ''} aria-label="${esc(p.nom)}">
            <svg viewBox="${p.vb}" aria-hidden="true">${p.svg}</svg><small>${esc(p.nom)}</small>
          </button>`).join('')}
        </div>`;
    }
    function colocar(i) {
      if (i !== estado.muneco) return;
      estado.muneco = i + 1;
      guardar();
      const pieza = $(`[data-pieza="${i}"]`);
      if (pieza) pieza.classList.add('is-puesta', 'is-pop');
      SON.pop();
      vibrar(15);
      const razon = razones.length ? razones[i % razones.length] : '';
      if (razon) mostrarRazon(`Razón ${i + 1}: ${razon}`);
      pintarPiezas();
      if (estado.muneco >= PIEZAS.length && resolverMuneco) setTimeout(() => { if (resolverMuneco) resolverMuneco(); }, 1400);
    }
    let arrastre = null;
    function moverArrastre(e) {
      if (!arrastre) return;
      const dx = e.clientX - arrastre.x0;
      const dy = e.clientY - arrastre.y0;
      if (!arrastre.movio && Math.hypot(dx, dy) > 6) {
        arrastre.movio = true;
        arrastre.fantasma = arrastre.boton.querySelector('svg').cloneNode(true);
        arrastre.fantasma.classList.add('gat__fantasma');
        document.body.appendChild(arrastre.fantasma);
      }
      if (arrastre.fantasma) {
        arrastre.fantasma.style.left = e.clientX + 'px';
        arrastre.fantasma.style.top = e.clientY + 'px';
      }
    }
    function soltarArrastre(e) {
      if (!arrastre) return;
      const a = arrastre;
      arrastre = null;
      window.removeEventListener('pointermove', moverArrastre);
      window.removeEventListener('pointerup', soltarArrastre);
      if (a.fantasma) a.fantasma.remove();
      if (!a.movio) { colocar(a.i); return; }
      const zona = $('[data-muneco-zona]').getBoundingClientRect();
      const m = 30;
      if (e.clientX > zona.left - m && e.clientX < zona.right + m && e.clientY > zona.top - m && e.clientY < zona.bottom + m) colocar(a.i);
      else burbuja(362, 150, 'acá, en el muñeco!!', 1500);
    }
    $('[data-piezas]').addEventListener('pointerdown', (e) => {
      const b = e.target.closest('[data-p]');
      if (!b || b.disabled) return;
      e.preventDefault();
      arrastre = { i: Number(b.dataset.p), boton: b, x0: e.clientX, y0: e.clientY, movio: false, fantasma: null };
      window.addEventListener('pointermove', moverArrastre);
      window.addEventListener('pointerup', soltarArrastre);
    });

    /* ---------- Ejecutar acciones ---------- */
    let ocupado = false;
    let autoModo = false;
    function marcarActiva(id) {
      $$('[data-accion]').forEach((b) => {
        const on = b.dataset.accion === id;
        b.classList.toggle('is-activa', on);
        b.setAttribute('aria-checked', String(on));
      });
    }
    async function ejecutar(id) {
      if (ocupado || !vivo || !A[id]) return;
      ocupado = true;
      escena.classList.add('is-ocupada');
      marcarActiva(id);
      let hecho = true;
      try {
        const res = await A[id]();
        if (res === false) hecho = false;
      } catch (e) { /* si algo falla, la escena sigue */ }
      if (!vivo) return;
      reiniciarGatos();
      marcarActiva(null);
      escena.classList.remove('is-ocupada');
      ocupado = false;
      if (hecho && estado.hechos.indexOf(id) === -1) {
        estado.hechos.push(id);
        guardar();
        pintarAlbum();
        if (ALBUM.indexOf(id) !== -1) burbuja(200, 60, `momento ${progreso()}/${ALBUM.length} en el álbum 📷`, 2000);
        if (progreso() >= ALBUM.length && !estado.fin) {
          estado.fin = true;
          guardar();
          setTimeout(celebrarFin, 900);
        }
      }
    }
    async function modoAuto() {
      autoModo = true;
      for (const id of AUTO) {
        if (!autoModo || !vivo) break;
        await ejecutar(id);
        await espera(500);
      }
      autoModo = false;
      const sw = $('[data-auto]');
      if (sw) sw.checked = false;
    }

    function celebrarFin() {
      if (!vivo) return;
      // Si la carta del regalo (u otra ventanita) sigue abierta, espera a que la cierre
      const abierta = document.querySelector('.modal--sub.is-open');
      if (abierta) { setTimeout(celebrarFin, 700); return; }
      api.lanzarConfeti(120);
      SON.magia();
      api.abrirSubmodal({
        icono: '🌙',
        titulo: r.finTitulo || 'El día más largo del año por fin terminó',
        variante: 'reward',
        html: `
          <div class="reward__text">${api.formatearMensaje(r.finMensaje || '')}</div>
          <div class="modal__actions">
            <button type="button" class="btn btn--primary" data-foto-sub>📸 La foto de los dos</button>
            <button type="button" class="btn btn--ghost" data-close-sub>Ahora no</button>
          </div>`
      });
      const sub = api.cuerpoSub && api.cuerpoSub();
      const b = sub && sub.querySelector('[data-foto-sub]');
      if (b) b.addEventListener('click', abrirFoto);
    }

    /* ---------- La foto de los dos (wallpaper 1080×1920) ---------- */
    function fotoSVG() {
      const VH = 711;
      const r3 = semilla(33);
      let est = '';
      for (let i = 0; i < 60; i++) est += `<circle cx="${(r3() * 400).toFixed(1)}" cy="${(r3() * 420).toFixed(1)}" r="${(0.6 + r3() * 1.4).toFixed(2)}" fill="#fff" opacity="${(0.4 + r3() * 0.6).toFixed(2)}"/>`;
      let copitos = '';
      for (let i = 0; i < 70; i++) copitos += `<circle cx="${(r3() * 400).toFixed(1)}" cy="${(r3() * VH).toFixed(1)}" r="${(0.8 + r3() * 2).toFixed(2)}" fill="#fff" opacity="${(0.5 + r3() * 0.45).toFixed(2)}"/>`;
      const ojos = 'felices';
      const ropaC = estado.ropa.crema;
      const ropaG = estado.ropa.gris;
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ${VH}" width="1080" height="1920">
        <defs>
          <linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120F27"/><stop offset=".6" stop-color="#2E2556"/><stop offset="1" stop-color="#4A3C7C"/></linearGradient>
          <linearGradient id="au" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7FE0B8" stop-opacity="0"/><stop offset=".35" stop-color="#7FE0B8" stop-opacity=".6"/><stop offset=".7" stop-color="#C9A6F2" stop-opacity=".55"/><stop offset="1" stop-color="#C9A6F2" stop-opacity="0"/></linearGradient>
          <radialGradient id="lu"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".45"/><stop offset="1" stop-color="#FFF3C4" stop-opacity="0"/></radialGradient>
          <clipPath id="fc"><path d="${CUERPO}"/></clipPath><clipPath id="fg"><path d="${CUERPO}"/></clipPath>
        </defs>
        <rect width="400" height="${VH}" fill="url(#n)"/>
        ${est}
        <path d="M-20 230 C60 180 120 260 200 210 C280 160 330 240 420 190 L420 230 C330 280 280 200 200 250 C120 300 60 220 -20 270 Z" fill="url(#au)"/>
        <circle cx="300" cy="120" r="70" fill="url(#lu)"/>
        <circle cx="300" cy="120" r="30" fill="#FFF3C4" stroke="#E9D9A0" stroke-width="2"/>
        <circle cx="290" cy="112" r="6" fill="#EBDDAA"/><circle cx="310" cy="130" r="4.4" fill="#EBDDAA"/><circle cx="312" cy="108" r="2.8" fill="#EBDDAA"/>
        <path d="M0 520 Q80 490 160 512 T320 500 T400 508 V${VH} H0 Z" fill="#DCD5F0"/>
        <path d="M0 580 Q100 566 200 578 T400 572 V${VH} H0 Z" fill="#F4F1FB"/>
        <g>${arbolSVG(62, 590, true).replace(/class="luz"/g, '')}</g>
        ${estado.muneco ? `<g transform="translate(350 600) scale(1.05)">${munecoSVG(estado.muneco, false)}</g>` : ''}
        <path d="M0 610 Q50 602 100 610 T200 610 T300 606 T400 610 V${VH} H0 Z" fill="#fff"/>
        <g transform="translate(200 486)">${corazon(0, 0, 2.6, '#DE5B7B')}</g>
        <g transform="translate(148 652) scale(1.36) rotate(6)">${gatoSVG('crema', { ropa: ropaC, ojos, boca: 'normal', clip: 'fc' })}</g>
        <g transform="translate(252 652) scale(1.36) rotate(-6)">${gatoSVG('gris', { ropa: ropaG, ojos, boca: 'normal', clip: 'fg' })}</g>
        ${copitos}
      </svg>`;
    }
    async function crearFoto() {
      const svgTxt = fotoSVG();
      const url = URL.createObjectURL(new Blob([svgTxt], { type: 'image/svg+xml;charset=utf-8' }));
      try {
        const img = await new Promise((ok, ko) => {
          const i = new Image();
          i.onload = () => ok(i);
          i.onerror = ko;
          i.src = url;
        });
        const lienzo = document.createElement('canvas');
        lienzo.width = 1080;
        lienzo.height = 1920;
        const ctx = lienzo.getContext('2d');
        ctx.drawImage(img, 0, 0, 1080, 1920);
        try { await document.fonts.load('700 90px "Dancing Script"'); await document.fonts.load('700 40px Quicksand'); } catch (e) { /* sin fuentes */ }
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFF7F5';
        ctx.shadowColor = 'rgba(0,0,0,.35)';
        ctx.shadowBlur = 18;
        ctx.font = '700 92px "Dancing Script", cursive';
        ctx.fillText(r.fotoTitulo || 'el día más largo del año', 540, 1080);
        ctx.font = '600 40px Quicksand, sans-serif';
        ctx.fillStyle = '#EEE7FA';
        ctx.fillText(r.fotoSub || 'y aun así no me alcanza para estar contigo', 540, 1150);
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#4A3A5C';
        ctx.font = '700 52px "Dancing Script", cursive';
        ctx.fillText(`${nombres.crema} & ${nombres.gris}`, 540, 1835);
        ctx.font = '600 30px Quicksand, sans-serif';
        ctx.fillText(r.fotoFecha || '21 · 12 · 2026', 540, 1880);
        return lienzo;
      } finally {
        URL.revokeObjectURL(url);
      }
    }
    let urlFoto = '';
    async function abrirFoto() {
      api.abrirSubmodal({
        icono: '📸',
        titulo: 'La foto de los dos',
        variante: 'reward',
        html: `
          <div class="gat__foto" data-foto-zona><p class="modal__hint">Pintando la foto…</p></div>
          <div class="modal__actions"><button type="button" class="btn btn--ghost" data-close-sub>Cerrar 💗</button></div>`
      });
      const zona = api.cuerpoSub && api.cuerpoSub().querySelector('[data-foto-zona]');
      try {
        const lienzo = await crearFoto();
        const blob = await new Promise((ok) => lienzo.toBlob(ok, 'image/png'));
        if (!blob) throw new Error('sin imagen');
        if (urlFoto) URL.revokeObjectURL(urlFoto);
        urlFoto = URL.createObjectURL(blob);
        if (!zona || !zona.isConnected) return;
        zona.innerHTML = `
          <img src="${urlFoto}" alt="Wallpaper de los dos gatitos">
          <p class="modal__hint">para ponerla de fondo de pantalla 📲 ¿no se descarga? mantén presionada la imagen y dale a "guardar"</p>
          <a class="btn btn--primary" href="${urlFoto}" download="${esc(r.archivoFoto || 'los-dos-gatitos.png')}">Descargar ⬇️</a>`;
      } catch (e) {
        if (zona) zona.innerHTML = '<p class="modal__hint">uy, no se pudo pintar la foto :\'v intenta otra vez</p>';
      }
    }

    /* ---------- Vestidor ---------- */
    // Panel encima del escenario: lo que se elige se ve en vivo en los gatitos
    const panelVest = $('[data-vestidor]');
    function pintarVestidor() {
      const fila = (id, tipo, lista) => lista.map(([v, nom]) => `
        <button type="button" class="gat__chip${estado.ropa[id][tipo] === v ? ' is-on' : ''}" data-ropa="${id}" data-tipo="${tipo}" data-valor="${v}" aria-pressed="${estado.ropa[id][tipo] === v}">${esc(nom.split(' ')[0])}</button>`).join('');
      const colores = (id) => COLORES.map(([c, nom]) => `
        <button type="button" class="gat__color${estado.ropa[id].color === c ? ' is-on' : ''}" style="--c:${c}" data-ropa="${id}" data-tipo="color" data-valor="${c}" aria-label="${esc(nom)}" aria-pressed="${estado.ropa[id].color === c}"></button>`).join('');
      const bloque = (id) => `
        <section class="gat__vest gat__vest--${id}">
          <p class="gat__vest-tit">${esc(nombres[id])}</p>
          <p class="gat__vest-sub">Cabeza</p><div class="gat__chips">${fila(id, 'cabeza', CABEZAS)}</div>
          <p class="gat__vest-sub">Cuello</p><div class="gat__chips">${fila(id, 'cuello', CUELLOS)}</div>
          <p class="gat__vest-sub">Color</p><div class="gat__chips">${colores(id)}</div>
        </section>`;
      panelVest.innerHTML = `
        <div class="gat__vest-cabecera">
          <p class="gat__vest-titulo">🧣 Vestidor <small>mira abajo cómo les queda</small></p>
          <button type="button" class="gat__mini gat__vest-cerrar" data-vest-cerrar aria-label="Cerrar el vestidor">✓</button>
        </div>
        <div class="gat__vestidor">${bloque('crema')}${bloque('gris')}</div>`;
    }
    function abrirVestidor(abrir) {
      const ver = typeof abrir === 'boolean' ? abrir : panelVest.hidden;
      if (ver) pintarVestidor();
      panelVest.hidden = !ver;
      raiz.querySelectorAll('[data-vestir]').forEach((b) => b.setAttribute('aria-pressed', String(ver)));
      SON.pop();
      if (ver) requestAnimationFrame(() => panelVest.scrollIntoView({ block: 'start', behavior: reducir ? 'auto' : 'smooth' }));
    }
    panelVest.addEventListener('click', (e) => {
      if (e.target.closest('[data-vest-cerrar]')) { abrirVestidor(false); return; }
      const b = e.target.closest('[data-ropa]');
      if (!b) return;
      const { ropa: id, tipo, valor } = b.dataset;
      estado.ropa[id][tipo] = valor;
      guardar();
      aplicarRopa();
      SON.pop();
      panelVest.querySelectorAll(`[data-ropa="${id}"][data-tipo="${tipo}"]`).forEach((x) => {
        x.classList.toggle('is-on', x === b);
        x.setAttribute('aria-pressed', String(x === b));
      });
      // El gatito da un saltito con brillitos para que se note el cambio
      const g = gatos[id];
      g.classList.remove('is-rebota');
      void g.getBoundingClientRect();
      g.classList.add('is-rebota');
      destello(pos[id], SUELO - 80, tipo === 'color' ? valor : '#F7D774');
    });

    /* ---------- Toques en la escena ---------- */
    const mimos = { crema: [], gris: [] };
    let ultimaLuna = 0;
    svg.addEventListener('pointerdown', (e) => {
      if (pausa) return;
      const t = e.target;
      if (t.closest('[data-fugaz-toque]') && resolverFugaz) { resolverFugaz(); return; }
      if (t.closest('[data-regalo-toque]') && resolverRegalo) { resolverRegalo(); return; }
      if (juego.activo) {
        const ahora = Date.now();
        if (ahora - juego.ultimo > 170) { juego.ultimo = ahora; lanzar('crema'); }
        return;
      }
      if (t.closest('[data-luna-toque]')) {
        const ahora = Date.now();
        if (ahora - ultimaLuna < 450) {
          ultimaLuna = 0;
          SON.campana();
          api.abrirSubmodal({
            icono: '🌙',
            titulo: r.secretoTitulo || 'Mensaje secreto',
            variante: 'reward',
            html: `<div class="reward__text">${api.formatearMensaje(r.mensajeSecreto || '')}</div>
              <div class="modal__actions"><button type="button" class="btn btn--primary" data-close-sub>Shhh 🤫</button></div>`
          });
        } else ultimaLuna = ahora;
        return;
      }
      if (t.closest('[data-lyn-toque]')) {
        SON.squeak();
        burbuja(lynX, 200, 'un Lyn salvaje apareció!!', 1800);
        return;
      }
      if (t.closest('[data-frasco-toque]')) {
        if (!estado.deseos.length) { burbuja(78, 192, 'el frasco está vacío… pide un deseo 🌠', 2000); return; }
        api.abrirSubmodal({
          icono: '✨',
          titulo: 'Frasco de deseos',
          variante: 'reward',
          html: `<ul class="gat__deseos">${estado.deseos.map((d) => `<li>${esc(d.t)}</li>`).join('')}</ul>
            <div class="modal__actions"><button type="button" class="btn btn--primary" data-close-sub>Cerrar 💗</button></div>`
        });
        return;
      }
      const g = t.closest('[data-gato]');
      if (g && !ocupado) {
        const id = g.dataset.gato;
        const ahora = Date.now();
        mimos[id] = mimos[id].filter((x) => ahora - x < 2500);
        mimos[id].push(ahora);
        SON.ronroneo();
        vibrar(15);
        g.classList.remove('is-rebota');
        void g.getBoundingClientRect();
        g.classList.add('is-rebota');
        corazones(pos[id], SUELO - 100, 2);
        if (mimos[id].length >= 6) {
          mimos[id] = [];
          cara(id, 'cerrados');
          g.classList.add('is-duerme');
          burbuja(pos[id], SUELO - 118, 'se hizo el dormido JAJAJ', 2400);
          setTimeout(() => { g.classList.remove('is-duerme'); if (!ocupado) cara(id, 'abiertos'); }, 3200);
        } else {
          cara(id, 'felices');
          setTimeout(() => { if (!ocupado && !g.classList.contains('is-duerme')) cara(id, 'abiertos'); }, 700);
        }
      }
    });

    // Los Lyns se asoman de vez en cuando
    let lynX = 250;
    (async () => {
      const lyn = $('[data-lyn]');
      const SITIOS = [152, 248, 326, 196];
      let k = 0;
      while (vivo) {
        await espera(9000 + Math.random() * 6000);
        if (!vivo) break;
        if (ocupado) continue;
        lynX = SITIOS[k++ % SITIOS.length];
        lyn.style.transform = `translate(${lynX}px,252px)`;
        lyn.classList.remove('is-asoma');
        void lyn.getBoundingClientRect();
        lyn.classList.add('is-asoma');
      }
    })();

    /* ---------- Controles ---------- */
    $('.gat__panel').addEventListener('click', (e) => {
      const b = e.target.closest('[data-accion]');
      if (!b) return;
      if (autoModo) { burbuja(200, 60, 'apaga el modo automático primero', 1800); return; }
      if (ocupado) { burbuja(200, 60, 'espera, que están ocupados JAJAJ', 1500); return; }
      ejecutar(b.dataset.accion);
    });
    $('[data-sonrojo]').addEventListener('change', (e) => {
      escena.classList.toggle('is-sonrojo', e.target.checked);
      if (e.target.checked) {
        const razon = siguienteRazon();
        if (razon) mostrarRazon(razon);
        SON.pop();
      }
    });
    $('[data-auto]').addEventListener('change', (e) => {
      if (e.target.checked) {
        if (ocupado) { e.target.checked = false; return; }
        modoAuto();
      } else autoModo = false;
    });
    raiz.querySelectorAll('[data-vestir]').forEach((b) => b.addEventListener('click', () => abrirVestidor()));
    $('[data-foto]').addEventListener('click', abrirFoto);
    $('[data-musica]').addEventListener('click', (e) => {
      const on = !musicaOn;
      musica(on && !pausa);
      musicaOn = on;
      e.currentTarget.setAttribute('aria-pressed', String(on));
      e.currentTarget.classList.toggle('is-on', on);
    });
    $('[data-pausa]').addEventListener('click', (e) => {
      pausa = !pausa;
      escena.classList.toggle('is-pausa', pausa);
      const b = e.currentTarget;
      b.textContent = pausa ? '▶' : '❚❚';
      b.setAttribute('aria-label', pausa ? 'Seguir' : 'Pausar');
      b.setAttribute('aria-pressed', String(pausa));
      const queria = musicaOn;
      if (queria) { musica(!pausa); musicaOn = true; }
      if (audioLlamada) { if (pausa) audioLlamada.pause(); }
      const au = capa.querySelector('audio');
      if (au && pausa) au.pause();
    });

    /* ---------- Inicio ---------- */
    aplicarRopa();
    pintarAlbum();
    pintarFrasco();
  };
})();
