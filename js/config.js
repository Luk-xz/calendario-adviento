/* =====================================================================
   CONFIGURACIÓN DEL CALENDARIO
   Todo lo que quieras personalizar (textos, fecha, hora) está aquí.
   ---------------------------------------------------------------------
   REGLAS DEL PROYECTO (para futuros chats · detalle en el archivo de reglas local)
   · Responder en español. Commits Conventional Commits en español, uno
     por día, SOLO a nombre de Luk-xz: nunca coautores ni otro
     contribuidor en commits, PRs ni archivos. No hacer push sin que lo pida.
   · Cada cambio se copia a la carpeta -Prueba (sincronizar-prueba.bat);
     lo único distinto entre las dos es modoPrueba en js/config.js.
   · Sin emojis de caras, ojos ni personas: usar !!, JAJAJ, :v, :'v.
   · Tono de broma y cariñoso; los textos personales los escribe Luk.
   · modoPrueba va en false en esta carpeta y en true SOLO en -Prueba.
   · Desbloqueo a las 7:00 a.m. hora Perú (la 24, a medianoche). Los mensajes de bloqueo son
     chistosos y distintos; apodos: Rosa, Meli, Pastrula, Chiquilla,
     Melilyn, Babosha.
   ===================================================================== */
window.CONFIG = {
  /* ---------- Modo prueba ----------
     true  → todas las casillas abiertas sin importar la fecha (carpeta de prueba)
     false → funcionamiento normal por fecha (carpeta que se publica) */
  modoPrueba: false,

  /* ---------- Fecha y hora ---------- */
  anio: 2026,                    // Año del calendario (diciembre de este año)
  horaDesbloqueo: 7,             // Cada casilla se abre a las 7:00 a.m.…
  horasEspeciales: { 24: 0 },    // Excepción: la 24 se abre a las 12:00 a.m. (medianoche del 23 al 24)
  offsetUTC: -5,                 // …hora de Perú (UTC-5, sin horario de verano)
  zonaHoraria: "America/Lima",   // Para mostrar las fechas en hora peruana
  diasEspeciales: [12, 24],      // Casillas doradas

  /* ---------- Header: frases que van rotando ----------
     Lo que va entre *asteriscos* se pinta en color camelia. */
  intervaloFrasesMs: 3200,
  frasesHeader: [
    "Navidad con *Rosa*",
    "Navidad con la *Pastrula*",
    "Navidad con *Meli*",
    "Adviento con mi *Chiquilla*",
    "24 días con *Melilyn*",
    "Diciembre con la *Babosha*",
    "Cuenta regresiva con *Rosa*",
    "Sorpresas para *Meli*",
    "El adviento de la *Pastrula*",
    "Regalitos para mi *Chiquilla*",
    "Navidad con *Melilyn*",
    "Navidad con la *Babosha*"
  ],

  /* Apodos que se usan al azar en los mensajes ({nombre}) */
  apodos: ["Rosa", "Meli", "Pastrula", "Chiquilla", "Melilyn", "Babosha"],

  /* ---------- Mensajes cuando intenta abrir antes de tiempo ----------
     {t}      → se reemplaza por el tiempo que falta (se actualiza en vivo)
     {nombre} → se reemplaza por un apodo al azar */
  mensajesBloqueo: {
    1:  "¡EY EY EY! 🛑 Ni Papá Noel abre sus regalos antes de tiempo. Faltan {t} para esta sorpresa.",
    2:  "Los elfos todavía están envolviendo esto con mucho amor (y demasiada cinta scotch xd). Vuelve en {t}. 🎁",
    3:  "Esta casilla está más cerrada que tambo a medianoche. Abre en {t}. 🏪",
    4:  "Paciencia, {nombre}. Lo bueno se hace esperar… aparte de mi, exactamente {t}. 👑",
    5:  "🚨 Intento de apertura no autorizado. Nivel de curiosidad: EXTREMO. Faltan {t}.",
    6:  "Doki dice que no. Y Doki nunca miente. Faltan {t}. 🐾",
    7:  "¿Tan rápido? Ni el rappi llega así. Espera {t}. 🛵",
    8:  "Esta sorpresa sigue en el horno 🍪 Sácala en {t}, si no, se quema.",
    9:  "Dicen que si la abres antes se convierte en bodrio. Es ciencia. Faltan {t}. 🪨",
    10: "Shhh… la casilla está durmiendo. Despiértala en {t}. 💤",
    11: "Te vi intentando hacer trampa, {nombre}!! Faltan {t}, chismosita.",
    12: "¡Uyyy, la dorada! ✨ Como es especial, se hace esperar más bonito: faltan {t}.",
    13: "El oscar está vigilando esta casilla. Mejor espera {t}. 💚",
    14: "Hoy no, {nombre}. Pero en {t}, sí. 📆",
    15: "Error 404: paciencia no encontrada 💻 Reintentar en {t}.",
    16: "Esta casilla tiene horario de atención: abre en {t}. ☕",
    17: "Ni con ojitos de cachorrito se abre antes, oye Faltan {t}.",
    18: "El trineo todavía no aterriza. Tiempo estimado de llegada: {t}.",
    19: "Casi casi… pero no. Faltan {t}. 🤏",
    20: "Las galletas de jengibre se escaparon con este regalo 🍪 Prometen devolverlo en {t}.",
    21: "Abrirla antes trae 7 años de un cafecito riquito riquito en bucle 🎶 Faltan {t}.",
    22: "Ya casi es Navidad, {nombre}, ¡aguanta un poquito más! Faltan {t}. 🎄",
    23: "Tan cerca y a la vez tan lejos… Faltan {t} para la víspera de Nochebuena. 🌟",
    24: "¡¿La de Nochebuena?! Es la más especial de todas. Faltan {t}, y te prometo que valdrá la  mi amor. 💛"
  },

  /* Si insiste en la misma casilla, salen estos (al azar) */
  mensajesInsistencia: [
    "¿Otra vez ? Sigue cerrada. Faltan {t}.",
    "Presionar más fuerte no la abre más rápido, {nombre}. Faltan {t}!!",
    "Voy a acusarte con Papá Noel Todavía faltan {t}.",
    "Nivel de migajerismo: legendario 🏆 Faltan {t}.",
    "Ya te dije que no carajo… bueno, en {t} sí.",
    "Esta casilla ya te conoce y te dice: «paciencia». Faltan {t}!!",
    "Si sigues tocando, los elfos van a cobrar por hora Faltan {t}.",
    "Respira hondo, {nombre}… inhala… exhala… faltan {t}!!",
    "Ni insistiendo 100 veces (sí, estoy contando). Faltan {t}."
  ],

  titulosBloqueo: [
    "¡Todavía no!",
    "¡Alto ahí!",
    "Casilla bloqueada",
    "Nop, nop, nop",
    "¡Paciencia!",
    "Aún no es el día",
    "¿A dónde vas tan rápido?"
  ],

  iconosBloqueo: ["🔒", "⏳", "🛑", "🚫", "❌", "⛔"],

  botonesBloqueo: [
    "Está bien, esperaré",
    "Ok, me aguanto",
    "Ya pues, ya",
    "Entendido, OK",
    "Volveré…",
    "HMM, NOSE"
  ],

  /* ---------- Redes sociales (footer) ---------- */
  bromaRedesTitulo: "Ya conoces todas, ¿qué haces acá?",
  bromasRedes: [
    "Ya me tienes en {red}, me conoces de memoria y aun así le das clic",
    "¿Vas a stalkearme otra vez en {red}? Te estoy viendo",
    "Spoiler: en {red} todo sigue igual que siempre",
    "No te hagas, que tienes mi {red} en favoritos"
  ]
};
