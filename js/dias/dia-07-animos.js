/* =====================================================================
   DÍA 7 · Carta especial + paquete de ánimos para los exámenes
   - Arriba una carta (la escribes en js/regalos.js, día 7).
   - Abajo un sobre por cada día de exámenes. Cada sobre se abre su día
     a las 7:00 a.m. (hora Perú), igual que las casillas del calendario;
     en modo prueba están todos abiertos.
   - Los sobres ya leídos quedan marcados y se pueden volver a leer.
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

  const DIAS_SEMANA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

  window.EXPERIENCIAS.animos = function ({ dia, regalo: r, api }) {
    const esc = api.escapar;
    const CLAVE = `dia-${dia}-animos`;
    const anio = (window.CONFIG && window.CONFIG.anio) || new Date().getFullYear();
    const carta = r.carta || {};
    const paquete = r.paquete || {};
    const sobres = (r.sobres || []).slice().sort((a, b) => a.dia - b.dia);

    let leidos = api.leer(CLAVE, []);
    if (!Array.isArray(leidos)) leidos = [];

    const diaSemana = (d) => DIAS_SEMANA[new Date(Date.UTC(anio, 11, d, 12)).getUTCDay()];
    const corto = (d) => diaSemana(d).slice(0, 3);
    // Agrupa por semana (una fila por semana)
    const semanas = [];
    sobres.forEach((s) => {
      const lunes = s.dia - ((new Date(Date.UTC(anio, 11, s.dia, 12)).getUTCDay() + 6) % 7);
      let grupo = semanas.find((g) => g.lunes === lunes);
      if (!grupo) semanas.push((grupo = { lunes, sobres: [] }));
      grupo.sobres.push(s);
    });

    function sobreHTML(s) {
      const abierto = api.estaDesbloqueado(s.dia);
      const leido = leidos.indexOf(s.dia) !== -1;
      const estado = leido ? 'is-leido' : abierto ? 'is-listo' : 'is-cerrado';
      const etiqueta = leido ? 'Leído' : abierto ? '¡Ábreme!' : 'Cerrado';
      return `
        <button type="button" class="sobre ${estado}" data-dia="${s.dia}"
          aria-label="Sobre del ${diaSemana(s.dia)} ${s.dia}: ${etiqueta}">
          <span class="sobre__cuerpo" aria-hidden="true">
            <span class="sobre__solapa"></span>
            <span class="sobre__sello">${leido ? '✓' : abierto ? '♥' : '🔒'}</span>
          </span>
          <span class="sobre__fecha"><small>${corto(s.dia)}</small>${s.dia}</span>
          <span class="sobre__estado">${etiqueta}</span>
        </button>`;
    }

    function contador() {
      const n = sobres.filter((s) => leidos.indexOf(s.dia) !== -1).length;
      return `Has abierto ${n} de ${sobres.length} sobres`;
    }

    api.abrirModal({
      icono: '💌',
      etiqueta: `Casilla ${dia}`,
      titulo: r.titulo || 'Ánimos para tus exámenes',
      variante: 'reward',
      ancho: 'wide',
      html: `
        <article class="carta-animo">
          <span class="carta-animo__cinta" aria-hidden="true"></span>
          ${carta.para ? `<p class="carta-animo__para">${esc(carta.para)}</p>` : ''}
          <div class="carta-animo__texto">${api.formatearMensaje(carta.mensaje)}</div>
          ${carta.firma ? `<p class="carta-animo__firma">${esc(carta.firma)}</p>` : ''}
        </article>

        <section class="animos" aria-labelledby="animosTitulo">
          <h4 class="animos__titulo" id="animosTitulo">💌 ${esc(paquete.titulo || 'Paquete de ánimos')}</h4>
          ${paquete.texto ? `<p class="animos__texto">${esc(paquete.texto)}</p>` : ''}
          <p class="animos__contador" data-contador>${contador()}</p>
          ${semanas.map((g, i) => `
            <div class="animos__semana">
              <p class="animos__semana-tit">Semana ${i + 1}</p>
              <div class="animos__sobres">${g.sobres.map(sobreHTML).join('')}</div>
            </div>`).join('')}
          <p class="animos__aviso" data-aviso role="status" aria-live="polite"></p>
        </section>

        <div class="modal__actions">
          <button type="button" class="btn btn--primary" data-close>Cerrar</button>
        </div>`
    });

    const cuerpo = api.cuerpo();
    const aviso = cuerpo.querySelector('[data-aviso]');
    let timerAviso = null;

    function avisar(texto) {
      aviso.textContent = texto;
      aviso.classList.remove('is-visible');
      void aviso.offsetWidth;
      aviso.classList.add('is-visible');
      clearTimeout(timerAviso);
      timerAviso = setTimeout(() => aviso.classList.remove('is-visible'), 4000);
    }

    cuerpo.querySelectorAll('.sobre').forEach((b) => {
      b.addEventListener('click', () => {
        const d = Number(b.dataset.dia);
        const s = sobres.find((x) => x.dia === d);
        if (!api.estaDesbloqueado(d)) {
          b.classList.remove('is-sacudir');
          void b.offsetWidth;
          b.classList.add('is-sacudir');
          const falta = api.horaDesbloqueo(d) - api.ahora();
          avisar(`Este sobre se abre el ${diaSemana(d)} ${d} a las 7:00 a.m. (faltan ${api.textoRestante(falta)}). Nada de adelantarse, chismosita!!`);
          return;
        }
        if (leidos.indexOf(d) === -1) {
          leidos.push(d);
          api.guardar(CLAVE, leidos);
          b.outerHTML = sobreHTML(s);
          const nuevo = cuerpo.querySelector(`.sobre[data-dia="${d}"]`);
          nuevo.addEventListener('click', () => leer(s));
          cuerpo.querySelector('[data-contador]').textContent = contador();
          if (leidos.length === sobres.length) api.lanzarConfeti(120);
        }
        leer(s);
      });
    });

    function leer(s) {
      api.abrirSubmodal({
        titulo: `Ánimos del ${diaSemana(s.dia)} ${s.dia}`,
        variante: 'reward',
        html: `
          <div class="animo-sobre" aria-hidden="true">
            <span class="animo-sobre__solapa"></span>
            <span class="animo-sobre__sello">♥</span>
          </div>
          <div class="animo-papel">${api.formatearMensaje(s.mensaje)}</div>
          <div class="modal__actions">
            <button type="button" class="btn btn--primary" data-close-sub>A darlo todo!!</button>
          </div>`
      });
    }
  };
})();
