/* =====================================================================
   REGALOS DE CADA DÍA  ✏️
   ---------------------------------------------------------------------
   Rellena cada casilla con lo que quieras regalar ese día:
     titulo      → título del mensaje emergente
     mensaje     → texto del regalo. Acepta HTML sencillo:
                   <p>…</p>, <b>…</b>, <i>…</i>, <br>
     imagen      → (opcional) ruta a una foto, ej: "assets/regalos/dia-01.jpg"
     enlace      → (opcional) link a una canción, video, cupón, etc.
     textoEnlace → (opcional) texto del botón del enlace
   Los días 12 y 24 son los especiales (dorados).
   ---------------------------------------------------------------------
   REGLAS DEL PROYECTO (para futuros chats · detalle en el archivo de reglas local)
   · Responder en español. Commits Conventional Commits en español, uno
     por día, SOLO a nombre de Luk-xz: nunca coautores ni otro
     contribuidor en commits, PRs ni archivos. No hacer push sin que lo pida.
   · Cada cambio se copia a la carpeta -Prueba (sincronizar-prueba.bat);
     lo único distinto entre las dos es modoPrueba en js/config.js.
   · Sin emojis de caras, ojos ni personas: usar !!, JAJAJ, :v, :'v.
   · Tono de broma y cariñoso; los textos personales los escribe Luk.
   · Este archivo lo edita Luk: respetar sus textos tal cual (solo
     corregir typos obvios). ✏️ = texto de ejemplo; buscar
     "FALTA COMPLETAR" para ver lo pendiente.
   · Lo privado del día 5 (secreto y anécdota) no se reutiliza en otros días.
   ===================================================================== */
window.REGALOS = {
  /* Día 1 · Matchs (js/dias/dia-01-matchs.js)
     Primero elige un match de Roblox, luego uno de perfil. */
  1: {
    tipo: "matches",
    titulo: "Día 1 · Nuestros matchs 💞",
    roblox: {
      titulo: "Matchs de Roblox",
      mensaje: "<p>Elige un match de roblox para ponérnoslo, encontré estos, pero avísame si no para seguir buscando otros más.</p>",
      imagenes: [
        "assets/regalos/dia-01/roblox-1.jpg",
        "assets/regalos/dia-01/roblox-2.jpg",
        "assets/regalos/dia-01/roblox-3.jpg",
        "assets/regalos/dia-01/roblox-4.jpg",
        "assets/regalos/dia-01/roblox-5.jpg"
      ]
    },
    perfiles: {
      titulo: "Matchs de perfil",
      mensaje: "<p>Elige uno de los matchs para ponernos en discord o en donde tú quieras amor.</p>",
      // Cada par: [mitad izquierda, mitad derecha]
      pares: [
        ["assets/regalos/dia-01/perfil-1a.jpg", "assets/regalos/dia-01/perfil-1b.jpg"],
        ["assets/regalos/dia-01/perfil-2a.jpg", "assets/regalos/dia-01/perfil-2b.jpg"],
        ["assets/regalos/dia-01/perfil-3a.jpg", "assets/regalos/dia-01/perfil-3b.jpg"],
        ["assets/regalos/dia-01/perfil-4a.jpg", "assets/regalos/dia-01/perfil-4b.jpg"]
      ]
    },
    final: {
      titulo: "¡Ya tenemos match! 💗",
      mensaje: "<p>Mándame una captura de qué escogiste para ponernos los matchs o si quieres buscamos otros JSJKJS</p>"
    }
  },
  /* Día 2 · Canción en vinilo (js/dias/dia-02-vinilo.js) */
  2: {
    tipo: "vinilo",
    titulo: "Día 2 · Una canción para ti 🎶",
    cancion: {
      titulo: "Last Night on Earth",
      artista: "Green Day",
      audio: "assets/regalos/dia-02/last-night-on-earth.mp3", // archivo de la canción
      portada: ""                                             // ✏️ opcional: imagen redonda del centro del disco
    },
    // ✏️ Letra sincronizada: [segundo en el que aparece la línea, "texto de la línea"]
    letra: [
      [17.4, "I text a postcard sent to you"],
      [21.8, "Did it go through?"],
      [25.5, "Sendin' all my love to you"],
      [33.4, "You are the moonlight of my life"],
      [38.1, "Every night"],
      [42, "Givin' all my love to you"],
      [49.3, "My beatin' heart belongs to you"],
      [57.2, "I walked for miles 'til I found you"],
      [65.4, "I'm here to honour you"],
      [69.3, "If I lose everything in the fire"],
      [74.4, "I'm sendin' all my love to you"],
      [93.5, "With every breath that I am worth"],
      [97.9, "Here on Earth"],
      [101.6, "I'm sendin' all my love to you"],
      [109.1, "So if you dare to second-guess"],
      [113.8, "You can rest"],
      [117.6, "Assured that all my love's for you"],
      [125.4, "My beatin' heart belongs to you"],
      [133.2, "I walked for miles 'til I found you"],
      [141.4, "I'm here to honour you"],
      [145.5, "If I lose everything in the fire"],
      [150.5, "I'm sendin' all my love to you"],
      [185.7, "My beatin' heart belongs to you"],
      [193.3, "I walked for miles 'til I found you"],
      [201.4, "I'm here to honour you"],
      [205, "If I lose everything in the fire"],
      [210.8, "Did I ever make it through?"]
    ],
    mensaje: "<p>Te quise dedicar esta canción porque siento que describe exactamente lo que tú significas para mí, Rosa. Siento que la canción está como para dirigirlo al amor de tu vida, y como creo que tú te estás convirtiendo en ello para mí, me di el gusto de mostrarte cómo me siento contigo a mi lado, cada frase me hace pensar en ti la verdad, siento que la letra queda perfecta como para darte esto de regalo en este día.. bueno.. Es mi forma de decirte que mi corazón te pertenece y está dispuesto a amarte con locura y que, pase lo que pase siempre estaré allí para ti, pastrula.</p>"
  },
  /* Día 3 · Quiz "¿Cuánto me conoces?" (js/dias/dia-03-quiz.js)
     10 preguntas, un intento por pregunta. Marca con  correcta: true  la buena.
     Cada opción puede llevar:
       imagen → foto (si el archivo no existe, se ve una portada de color)
       icono  → emoji grande para la portada
       color  → color de la portada
     dato   → (opcional) dato curioso que sale después de responder */
  3: {
    tipo: "quiz",
    titulo: "Día 3 · ¿Cuánto me conoces?",
    minimoParaGanar: 8,     // aciertos necesarios para el premio
    revelarRespuesta: true, // si falla, mostrar cuál era la correcta
    preguntas: [
      {
        pregunta: "¿Dónde vivo?",
        opciones: [
          { nombre: "Ica", correcta: true },
          { nombre: "Huancayo" },
          { nombre: "Lima" },
          { nombre: "Kazajistán" }
        ]
      },
      {
        pregunta: "¿Cuál es mi comida favorita?",
        opciones: [
          { nombre: "Saltado de carne", imagen: "assets/regalos/dia-03/saltado.jpg" },
          { nombre: "Pollo a la brasa", imagen: "assets/regalos/dia-03/pollo-a-la-brasa.jpg" },
          { nombre: "Puré de papa", imagen: "assets/regalos/dia-03/pure-de-papa.jpg", correcta: true },
          { nombre: "Tallarines a la huancaína", imagen: "assets/regalos/dia-03/tallarines.jpg" }
        ]
      },
      {
        pregunta: "¿Qué país me gustaría conocer o donde viviría?",
        opciones: [
          { nombre: "Colombia", imagen: "assets/regalos/dia-03/pais-colombia.jpg" },
          { nombre: "Brasil", imagen: "assets/regalos/dia-03/pais-brasil.jpg", correcta: true },
          { nombre: "Japón", imagen: "assets/regalos/dia-03/pais-japon.jpg" },
          { nombre: "Países Bajos", imagen: "assets/regalos/dia-03/pais-paises-bajos.jpg" }
        ]
      },
      {
        pregunta: "¿Qué manga/anime me gusta más?",
        // ✏️ Guarda las portadas con estos nombres en assets/regalos/dia-03/
        opciones: [
          { nombre: "Re:Zero", imagen: "assets/regalos/dia-03/anime-rezero.jpg", color: "#B9A6E3", correcta: true },
          { nombre: "Blue Lock", imagen: "assets/regalos/dia-03/anime-bluelock.jpg", color: "#8FB3E8" },
          { nombre: "Jujutsu Kaisen", imagen: "assets/regalos/dia-03/anime-jujutsu.jpg", color: "#9AA3BD" },
          { nombre: "Solo Leveling", imagen: "assets/regalos/dia-03/anime-sololevel.jpg", color: "#8C96D9" }
        ]
      },
      {
        pregunta: "¿Dónde me gusta más pasar el rato?",
        opciones: [
          { nombre: "En una cafetería", imagen: "assets/regalos/dia-03/lugar-cafeteria.jpg", icono: "☕", color: "#E8C4A8" },
          { nombre: "En la biblioteca", imagen: "assets/regalos/dia-03/lugar-biblioteca.jpg", icono: "📚", color: "#CDBDF0", correcta: true },
          { nombre: "En mi cuarto", imagen: "assets/regalos/dia-03/lugar-cuarto.jpg", icono: "🛏️", color: "#F2C1CB" },
          { nombre: "Al aire libre", imagen: "assets/regalos/dia-03/lugar-aire-libre.jpg", icono: "🌳", color: "#A6D8B9" }
        ]
      },
      {
        pregunta: "¿Cuántas hermanas tengo?",
        opciones: [
          { nombre: "1" },
          { nombre: "2", correcta: true },
          { nombre: "0" },
          { nombre: "100" }
        ]
      },
      {
        pregunta: "¿Cuál es mi juego favorito?",
        // ✏️ Guarda las portadas con estos nombres en assets/regalos/dia-03/
        opciones: [
          { nombre: "Cuphead", imagen: "assets/regalos/dia-03/juego-cuphead.jpg", color: "#F2B880" },
          { nombre: "Hollow Knight", imagen: "assets/regalos/dia-03/juego-hollowknight.jpg", color: "#A9B4C8", correcta: true },
          { nombre: "Stardew Valley", imagen: "assets/regalos/dia-03/juego-stardew.jpg", color: "#A6D8B9" },
          { nombre: "Valorant", imagen: "assets/regalos/dia-03/juego-valorant.jpg", color: "#F2A0AB" }
        ]
      },
      {
        pregunta: "¿Cuántos cursos llevo actualmente en la universidad?",
        opciones: [
          { nombre: "5" },
          { nombre: "4" },
          { nombre: "7" },
          { nombre: "6", correcta: true }
        ],
        dato: "Dato curioso: ahora llevo 6, ¡¡pero antes llevaba 7!!"
      },
      {
        pregunta: "¿Cuántas mascotas he tenido en mi vida?",
        opciones: [
          { nombre: "2", correcta: true },
          { nombre: "6" },
          { nombre: "1" },
          { nombre: "4" }
        ],
        dato: "Fueron 2: Hachiko (que en paz descanse) y Doki."
      },
      {
        pregunta: "¿Quién es la persona que más amo?",
        opciones: [
          { nombre: "Kingpan (Reilly)", imagen: "assets/regalos/dia-03/persona-king.jpg" },
          { nombre: "Oscar", imagen: "assets/regalos/dia-03/persona-oscar.jpg", correcta: true },
          { nombre: "Yo mismo", imagen: "assets/regalos/dia-03/persona-yo.jpg" },
          { nombre: "Tú", imagen: "assets/regalos/dia-03/persona-rosa.jpg" }
        ]
      }
    ],
    gano: {
      titulo: "¡¡SÍ ME CONOCES!!",
      mensaje: "<p>FELICIDADES PASTRULA</p>",
      cupon: {
        titulo: "ganaste un abrazote mio",
        detalle: "Canjeable cuando quieras · No caduca · Incluye compañía 💗"
      }
    },
    perdio: {
      titulo: "Casi casi… pero no!!",
      mensaje: "<p>Bueno… te ganaste mis gracias por participar 🙏 JAJAJ</p>"
    }
  },
  /* Día 4 · Fotos del perro + anécdotas (js/dias/dia-04-perro.js)
     Guarda las fotos en assets/regalos/dia-04/ con estos nombres. */
  4: {
    tipo: "perro",
    titulo: "Día 4 · Te presento a Doki!!",
    nombrePerro: "Doki", // ✏️ nombre de tu perro
    fotos: [
      { imagen: "assets/regalos/dia-04/perro-1.jpg", pie: "doki puto" },
      { imagen: "assets/regalos/dia-04/perro-2.jpg", pie: "doki gay" }
    ],
    mensaje: "<p>Ya por fin, acá lo tienes después de 1 semana amor :v</p>",
    // ✏️ Agrega o quita anécdotas libremente
    anecdotas: [
      { titulo: "Anécdota 1", texto: "<p>El pastrulo este me la pasa mordiéndome todo el rato y ya me cansé de eso :'v, parece una rata pero igual no sé por qué es así si nada le hago ok</p>" },
      { titulo: "Anécdota 2", texto: "<p>Es demasiado juguetón y tiene mucha mucha energía JDAKJDAJ de verdad que a veces es odioso y sí, puede ser porque está pequeño aún pero igual es demasiado molestoso como para aguantarlo al gay este, creo que se la agarra más conmigo, no sé</p>" },
      { titulo: "Anécdota 3", texto: "<p>Para ser pequeño tiene una barba bien maciza :v, aunque no sé si se note pero se ve un poco, parece viejito cuando en verdad seguro que tiene como 5 meses o algo así, pero se ve demasiado viejo para su tamaño JDAKDJSJ, además de que le ladra a todo mundo, no se fía de nadie este kbron</p>" }
    ]
  },
  /* Día 5 · Menú del día en el restaurante "Los Pastrulos" (js/dias/dia-05-menu.js)
     Fachada → carta (atrás negra con la advertencia, adelante el menú) →
     pedido → timbre → 1 minuto de espera → comida en la mesa → clic para comer.
     Cada plato:
       comida    → dibujo chibi (cafe, galleta, papas, macaron, torta,
                   hamburguesa, jugo, frappe, alitas, cloche)
       contenido → qué sale al comerlo:
                   { tipo: "texto", mensaje }       texto fijo (HTML sencillo)
                   { tipo: "fortuna" }              frase al azar de  fortunas
                   { tipo: "cumplido" }             frase al azar de  cumplidos
                   { tipo: "animo", antes, despues } con ~50 líneas vacías en medio
                   { tipo: "diploma", ... }         diploma de mención honorífica */
  5: {
    tipo: "menu",
    titulo: "Día 5 · Menú del día",
    restaurante: "Los Pastrulos",
    moneda: "lynpesos",
    saldo: 67,
    esperaSegundos: 60,   // lo que tarda en llegar el pedido
    exclusivos: [9, 10],  // de estos solo se puede pedir uno
    advertencia: "Tienes <b>67 lynpesos</b> para gastar. Puedes pedir todo lo que quieras mientras te alcance, pero de las <b>Alitas de adelanto futuro (9)</b> y el <b>Plato fuerte secreto (10)</b> solo puedes escoger <b>UNO</b>: no se pueden pedir los dos a la vez. Y ojo: una vez confirmado el pedido ya no se puede cambiar.",
    platos: [
      {
        id: 1, nombre: "Café de los buenos días", precio: 10, comida: "cafe",
        desc: "Un cafecito calientito para empezar bien el día.",
        contenido: { tipo: "texto", mensaje: "<p>BUENOS DÍAS a lo más pastrula de las pastrulas, a la más más más fastidiosha de todas, este cafecito solo te desea los buenos días a ti y que espera que te vaya bien todo hoy en clases y así, viste viste viste, y si no tienes clases ps te jodes, no sé JAJAJAJ, en fin, solo quiero desearte los buenos días mi chiquilla yyy que la pases muy bien hoy, ya veremos si podremos jugar hoy (espero que sí) solo recuerda comer bien, báñate, y no seas tan floja, levántate temprano de tu cama, ¿sí?, te amo mucho</p>" }
      },
      {
        id: 2, nombre: "Galleta de la fortuna", precio: 10, comida: "galleta",
        desc: "Un mini horóscopo inventado: lo que te toca hoy.",
        contenido: { tipo: "fortuna" }
      },
      {
        id: 3, nombre: "Aperitivo de dato curioso", precio: 10, comida: "papas",
        desc: "Una historia corta contada a mi estilo.",
        contenido: { tipo: "texto", mensaje: "<p><b>Este dato curioso es único omg, ¿por qué pagas por algo así?</b></p><p>Bueno, te cuento que una vez cuando estaba en primaria, en receso mi mamá me había mandado como el desayuno, me fui ahí con mi pan todo feliz a verle a mi hermana que iba en 6to creo yy de la nada pasa un chico de ese año también corriendo y yo andaba caminando con mi pan en mi mano porque quería comer con mi hermana, y este me tumba el pan :,v y ni me pide perdón el puto ese, creo que me puse a llorar de la nada y se lo dije a mi hermana y me compró otro pan, yo feliz feliz y me quedé ahí en el receso con mi hermana, yey</p><p>estaba en 2ndo ok yy en ese tiempo sí me llevaba con mi hermana obvio JAJAJAJ.</p>" }
      },
      {
        id: 4, nombre: "Bocadito de cumplido directo", precio: 10, comida: "macaron",
        desc: "Un cumplido directo, sin filtro.",
        contenido: { tipo: "cumplido" }
      },
      {
        id: 5, nombre: "Torta de tres palabras", precio: 15, comida: "torta",
        desc: "Te respondo lo que me cuentes con solo 3 palabras.",
        contenido: { tipo: "texto", mensaje: "<p><b>te respondo algo que me cuentes hoy usando solo 3 palabras!!</b></p><p>(mándame captura de que te salió esto, si no, no cuenta)</p>" }
      },
      {
        id: 6, nombre: "Hamburguesa de ánimo", precio: 15, comida: "hamburguesa",
        desc: "Para cuando el día viene pesado.",
        contenido: {
          tipo: "animo",
          antes: "<p>OYE OYE OYE pediste esta hamburguesa de ánimo.</p><p><b>ANIMOOOOS, muchas gracias</b></p>",
          lineasVacias: 50,
          despues: "<p><b>MENTIRAAA</b>, amor suerte en todo, yo sé que lo lograrás, deja de ser tan flojita y levántate de la cama oye te vas a pudrir allí creo yo JAJAJAJA, sal cuando puedas, sé feliz, haz lo que te gusta y que nadie apague tu brillo, ningún examen ni nadie ok!!, yo sé que tú puedes, solo que te falta algo de voluntad, pero igual tú eres una MEONA y vas a poder con todo!!!</p>"
        }
      },
      {
        id: 7, nombre: "Jugo especial de mención honorífica", precio: 20, comida: "jugo",
        desc: "Un reconocimiento oficial, solo para ti.",
        contenido: {
          tipo: "diploma",
          encabezado: "Restaurante Los Pastrulos",
          titulo: "Diploma de Mención Honorífica",
          otorgadoA: "La más pastrula de todas",
          texto: "Por su destacada trayectoria en el noble arte de ser fastidiosha, por robarse el corazón de este servidor sin pedir permiso y por hacer que cada día sea más bonito solo con existir, se le confiere con todos los honores el título de",
          distincion: "Pastrula Honoris Causa",
          dedicatoria: "Con amor, admiración y un poquito de miedo a tus mordidas.",
          firma: "Luk",
          cargo: "Fundador, chef y novio oficial",
          fecha: "5 de diciembre de 2026"
        }
      },
      {
        id: 8, nombre: "Frappe de capricho virtual", precio: 20, comida: "frappe",
        desc: "Hoy te sigo la corriente en lo que quieras.",
        contenido: { tipo: "texto", mensaje: "<p>Dime un capricho que hayas querido cumplir obvio yo te lo cumplo osiosi</p>" }
      },
      {
        id: 9, nombre: "Alitas de adelanto futuro", precio: 30, comida: "alitas",
        desc: "Una pista de un regalo que se viene más adelante.",
        contenido: { tipo: "texto", mensaje: "<p>capaz en un regalo de estos se viene tu apodo, no sé JAJAJAJ, imagínateeee</p>" }
      },
      {
        id: 10, nombre: "Plato fuerte secreto", precio: 35, comida: "cloche",
        desc: "Un secreto mío que no le he contado a cualquiera.",
        contenido: { tipo: "texto", mensaje: "<p>Un secreto mío y que me da vergüenza contar es que yo antes tenía un problema para comer, te digo hace como 3 o 4 años, tipo intentaba comer y me daba asco todo o comía muy poco y luego me daba asco, recuerdo cuando me pasó por primera vez, fue bien raro y después creo que tardé como más de un año en recuperarme de eso, por que cuando me recuperé fui de a pocos, luego no me gustaba comer fuera o que otras personas me vieran, me seguía dando asco, pero poco a poco se me fue pasando el miedo la verdad, nunca supe lo que me pasó, porque fue de la nada.. aunque lo mismo me pasaba cuando simplemente iba a clases, como que me daba asco de la nada estar ahí en un lugar que no fuera mi casa, no sé por qué siempre me puse así, pero felizmente ya se me pasó.</p><p>sé que puede ser un secreto no tan bueno que digamos pero sí me da vergüenza contar y creo que solo te lo he contado a ti (si es que ves esto obvio)</p>" }
      }
    ],
    // ✏️ Galleta de la fortuna: sale una al azar (buenas y malas)
    fortunas: [
      "la galleta dice que hoy vas a estar más fastidiosha que nunca… o sea normal, nada nuevo JAJAJAJ",
      "hoy te vas a levantar temprano. MENTIRA, ni la galleta se lo cree JAJAJAJ",
      "hoy doki va a ir a tu casa a morderte los tobillos, el kbron ya sabe dónde vives ok",
      "hoy te va a tocar un match de roblox horrible y te lo vas a tener que poner igual JAJAJAJ",
      "la galleta dice que hoy ganas en todo… menos contra mí, ahí pierdes como siempre osiosi",
      "hoy vas a decir «ya voy» y no vas a ir, viste viste viste, la galleta te conoce",
      "fortuna del día: te vas a bañar. bueno… capaz, no sé, la galleta tampoco está segura",
      "hoy vas a abrir la refri 5 veces buscando algo que no existe, y vas a volver a la cama",
      "nivel de meona hoy: legendario 🏆 ni la galleta puede contigo",
      "hoy alguien te va a extrañar demasiado… se llama Luk y es medio tonto, cuídalo",
      "la galleta dice que hoy eres la más linda de todas. la galleta está comprada pero igual es verdad",
      "hoy vas a tener suerte en todo amor, la galleta te quiere (pero yo más, no le hagas caso)",
      "hoy te toca abrazo obligatorio, si no lo cobras la galleta se pone a llorar",
      "cuidado: hoy hay 99% de probabilidad de chismear. el otro 1% es para dormir",
      "hoy vas a reprobar… no mentira JAJAJAJ, vas a aprobar todo pastrula, pero estudia ok",
      "la galleta se rompió mal y solo dice: «deja de ser tan flojita». sorry, yo no fui",
      "fortuna: hoy vas a pensar en mí como 300 veces. si son menos te jodes, la galleta no miente",
      "hoy vas a querer jugar conmigo y yo voy a decir que sí. eso no es fortuna, es spoiler",
      "la galleta dice que hoy tu cama te va a extrañar… ah no, si nunca te levantas JAJAJAJ"
    ],
    // ✏️ Bocadito de cumplido: sale uno al azar
    cumplidos: [
      "Oye, ¿eres panadera? Porque tu papá es un bombón JAJAJAJ",
      "Quisiera ser kk de paloma para caerte en la cabeza y que digas: «ay, qué suerte» 🍀",
      "¿Te dolió cuando te caíste del cielo? Porque yo me caí de la cama cuando te vi.",
      "¿Eres Google? Porque tienes todo lo que busco.",
      "Quisiera ser piojo para perderme en tu cabello.",
      "Ojalá fueras puré de papa, para comerte todos los días (es mi comida favorita, tómalo como cumplido).",
      "Si fueras un zancudo, te dejaría picarme todas las noches.",
      "¿Tienes un mapa? Porque me perdí en tus ojos.",
      "Eres como un error 404: no encuentro a nadie como tú.",
      "Si ser bonita fuera delito, tendrías cadena perpetua (y yo sería tu cómplice).",
      "Me gustas más de lo que a ti te gusta tu cama. Y eso ya es decir demasiado.",
      "Eres la skin legendaria que nunca me salió en ningún juego.",
      "Quisiera ser tu wifi para que siempre te conectes a mí.",
      "Mi mamá me dijo que no hablara con extraños, pero tú eres demasiado bonita para ser real, así que no cuentas.",
      "Eres tan linda que hasta Doki dejaría de morderme solo para mirarte.",
      "Eres como Re:Zero: si me muero, vuelvo solo para volver a encontrarte.",
      "Hollow Knight es mi juego favorito, pero tú eres mi persona favorita. Ni se compara."
    ],
    final: {
      titulo: "¡Gracias por comer en Los Pastrulos! 💗",
      mensaje: "<p>Vuelve pronto, la casa siempre te guarda tu mesa.</p>"
    }
  },
  /* Día 6 · ¿Qué prefieres? 20 preguntas rápidas (js/dias/dia-06-prefieres.js)
     Cada pregunta tiene pocos segundos; si no responde, cuenta como "muy lenta".
     Al final se compara con TUS respuestas y sale el % de compatibilidad.
     ✏️ Cada pregunta tiene 2 o 4 opciones: ["emoji", "texto"].
        En  yo  pon el NÚMERO de tu respuesta (1 = la primera, 2 = la segunda…). */
  6: {
    tipo: "prefieres",
    titulo: "Día 6 · ¿Qué prefieres?",
    segundos: 6, // tiempo por pregunta
    intro: "<p>Son <b>20 preguntas rápidas</b> de «¿qué prefieres?». Tienes <b>6 segundos</b> por cada una, así que no lo pienses mucho, responde lo primero que se te venga a la cabeza!!</p><p>Al final vemos en cuántas coincidimos!!</p>",
    preguntas: [
      { opciones: [["💤", "Dormir 12 horas"], ["🛏️", "Dormir todo el día"]], yo: 1 },
      { opciones: [["🍗", "Pollo a la brasa"], ["🥔", "Puré de papa"], ["🍣", "Makis"], ["🍚", "Arroz con atún y papas"]], yo: 2 },
      { opciones: [["🪑", "Llamada sentada"], ["🛏️", "Llamada acostada"]], yo: 1 },
      { opciones: [["🐶", "Perros"], ["🐱", "Gatos"], ["🐹", "Hamsters"], ["🐺", "Nahuales"]], yo: 2 },
      { opciones: [["🏖️", "Playa"], ["🏔️", "Montaña"]], yo: 2 },
      { opciones: [["☀️", "Verano"], ["❄️", "Invierno"], ["🍂", "Otoño"], ["🌸", "Primavera"]], yo: 2 },
      { opciones: [["🕷️", "Película de terror"], ["💕", "Película romántica"]], yo: 1 },
      { opciones: [["🍫", "Dulce"], ["🍟", "Salado"]], yo: 2 },
      { opciones: [["🐾", "Que Doki te muerda"], ["⏰", "Que te despierten a las 5 a.m."]], yo: 1 },
      { opciones: [["📞", "Llamada"], ["💬", "Mensajes"]], yo: 2 },
      { opciones: [["🍥", "Anime"], ["📺", "Series"]], yo: 1 },
      { opciones: [["☕", "Café"], ["🥤", "Frappe"], ["🧃", "Jugo"], ["💧", "Agua"]], yo: 1 },
      { opciones: [["🌫️", "Ser invisible"], ["🕊️", "Poder volar"]], yo: 2 },
      { opciones: [["🌅", "La mañana"], ["🌙", "La noche"]], yo: 2 },
      { opciones: [["🌴", "Viajar a Brasil"], ["🗾", "Viajar a Japón"], ["🧀", "Viajar a Suiza"], ["🥘", "Viajar a España"]], yo: 1 },
      { opciones: [["🍕", "Pizza"], ["🍔", "McPollo"], ["🍗", "Popeyes"], ["🥨", "Churros"]], yo: 1 },
      { opciones: [["🏆", "Ganarme siempre en los juegos"], ["🤝", "Jugar siempre en mi equipo"]], yo: 2 },
      { opciones: [["🍳", "Cocinar tú"], ["🍲", "Que cocine yo"]], yo: 2 },
      { opciones: [["🧸", "Un abrazo"], ["😘", "Un beso"]], yo: 1 },
      { opciones: [["🛏️", "Quedarte en tu cama todo el día"], ["💗", "Pasar el día conmigo"]], yo: 2 }
    ],
    // ⚠️ FALTA COMPLETAR: confirmar que TODAS las respuestas "yo" sean las tuyas (ya cambiaste la 3, 4, 5 y 10).
    // Según cuántas coincidan (de mayor a menor)
    resultados: [
      { desde: 17, titulo: "¡¡Almas gemelas!! 💞", mensaje: "<p>Ya está, confirmado: estamos hechos el uno para el otro. Ni la galleta de la fortuna lo vio venir JAJAJAJ</p>" },
      { desde: 12, titulo: "Súper compatibles 💗", mensaje: "<p>Coincidimos en casi todo, y en lo que no… pues te convenzo después osiosi</p>" },
      { desde: 7, titulo: "Polos opuestos que se atraen 🧲", mensaje: "<p>No coincidimos tanto pero igual te quiero, pastrula. Así es más divertido.</p>" },
      { desde: 0, titulo: "¿¿Segura que me conoces?? :'v", mensaje: "<p>Casi no coincidimos en nada JAJAJAJ, igual te amo, pero vamos a tener que hablar seriamente.</p>" }
    ],
    nota: "Mándame captura de tu resultado!! 📸"
  },
  /* Día 7 · Carta especial de ánimos para los exámenes (js/dias/dia-07-animos.js)
     Desde el día 8 hasta el 18 (sin sábados ni domingos), cada regalo trae
     debajo una frase de ánimo para su examen: es el campo  animo  de cada día. */
  7: {
    tipo: "animos",
    titulo: "Día 7 · Ánimos para tus exámenes juash juash",
    carta: {
      para: "Para la pastrula más chambeadora,",
      mensaje: "<p>Hola rosa, quería solo desearte éxitos en tus exámenes aunque sean virtuales JADKADJSDJ, porque aunque puedan ser algo pesaditos, estaré para ti apoyándote en todo, ya que sé que te esfuerzas mucho en que todo salga bien y confío en que lo lograrás, sé que este mensaje no pueda ser el más alentador, pero lo intento ok, y aunque no lo veas tan necesario para mí sí lo es y quiero dejarte en claro que estoy a tu lado en cualquier cosa, me importas mucho y obvio que te apoyaré y te daré ánimos para que te vaya bien en cualquier cosa, ya sea esto o otras cosas similares, solo quiero que tengas en cuenta ello.</p><p>Te quiero mucho y yo sé que esa cabecita floja tiene algo de qué esforzarse esta vez JJAJAJ, bueno solo eso, ya sabes que después vamos a comersh alguito rico ahí bien pro JKDAJS te esperaré con ansias para sí comer esta vez casi juntos ok.</p><p>Te quiero mucho rosa, y a partir de ahora habrá un pequeño mensajito acerca de tus exámenes en cada regalito, porque quiero ok JAJAJ.</p>",
      firma: "— Luk 💗"
    }
  },
  /* Día 8 · Fotos de bebé + anécdotas (mismo formato que el día 4, js/dias/dia-04-perro.js)
     Guarda las fotos en assets/regalos/dia-08/ con estos nombres. */
  8: {
    // 💌 Frase de ánimo para su examen de hoy (sale debajo del regalo)
    animo: "<p>segundo día y como lo dije ayer acá tienes otro mensajito motivacional. hoy te toca darlo todo esforzarte otra vesh amor, nada de quedarte en la cama 5 min más o hacer tus exámenes acostada eh, levántate, toma tu desayuno y a romperle la cara al profesor JADKADJS.</p><p>confío en ti más que en mí mismo osiosi</p>",
    tipo: "fotos",
    titulo: "Día 8 · Mini Luk Lukote!!",
    fotos: [
      { imagen: "assets/regalos/dia-08/bebe-1.jpg", pie: "cuando me dicen que hay examen sorpresa" },
      { imagen: "assets/regalos/dia-08/bebe-2.jpg", pie: "cuando me dices que sí a jugar" }
    ],
    // ⚠️ OPCIONAL: los pies de foto son de ejemplo, cámbialos si quieres.
    mensaje: "<p> Este soy yo de pequeño, tengo más fotos pero estas son las mejores según yo.</p>",
    // ✏️ Escribe tus anécdotas chistosas de cuando eras niño (agrega o quita libremente)
    anecdotas: [
      { titulo: "Anécdota 1", texto: "Me contaron una vez que de bebé cuando ni siquiera tenía consciencia mi papá me tiró de la cama bien feo con una madera :,v yyy yo lloré así bien macizo oye, de verdad, seguro por eso estoy como estoy, así bien tonto de verdad, pero creo que por poco me matan, así me dijeron pq sí tenía ahí como unos 4 o 5 meses de nacido.. joder si hubiera estado consciente le hubiera dicho ya ahí mil y una cosas pero no me podía defender :d" },
      { titulo: "Anécdota 2", texto: "Un día en año nuevo creo o en navidad no me acuerdo bien estaba jugando con mis primos así como a encender chispitas, que son como un cerrillo que lo prendes por arriba y se va como que gastando, pero este botaba chispas y era más grande, la cosa es que como era bien tonto a los 5 años se me ocurrió la grandiosa idea obvio de agarrar la parte de la chispa con mi mano y pues me quemé, de eso sí me acuerdo pq soy consciente de que estuve como llorando casi toda la noche por ese dolor, es que sí fue bien feíto, hasta me dejó una cicatriz o dos en la mano JADKJDS" },
      { titulo: "Anécdota 3", texto: "Por último, no sé si esto sea anécdota o no, pero siempre hacía berrinches como para no ir a la iglesia la verdad, nunca me gustó ir y de pequeño obvio que me obligaban a ir a mí, no sé qué hacía, lloraba y todo porque de verdad me aburría, pero cuando iba sí trataba de hacer lo que hacen todos en una iglesia obvio, es que no sé si sabes pero soy de otra religión a la católica y pues en la iglesia a la que iba era como algo pequeñita y casi todos se conocían entre sí, la cosa es que no es que me la quedaba así de molesto ahí tampoco, yo sí trataba de hacer todo ya ahí orar y acoplarme, solo lo único malo fue que nunca me gustó como que me obligaran a ir a un lugar que yo no quería ir, y ahora que tengo la oportunidad no voy igual porque de verdad no lo veo necesario.. no sé.." }
    ]
  },
  /* Día 9 · Crucigrama personalizado (js/dias/dia-09-crucigrama.js)
     Solo pon las palabras y sus pistas: el crucigrama se arma SOLO
     (busca dónde cruzar las palabras). Las tildes no importan.
     Mensaje secreto: cada palabra con  secreta: n  aporta la letra n.º n
     de  mensajeSecreto  (se marca con un corazón en el tablero). */
  9: {
    // 💌 Frase de ánimo para su examen de hoy (sale debajo del regalo)
    animo: "<p>OMG sigues resistiendo babosha!! espero que ayer te haya ido excelente tonta, hoy es otro día y otro examen. recuerda que tú eres la más meona de la clase y vas a poder obviamente amor JADKDJSJK, yo estaré aquí para ti si es que me necesitas, que te vaya de maravilla!.</p>",
    tipo: "crucigrama",
    titulo: "Día 9 · Crucigrama de nosotros",
    intro: "<p>Un crucigrama de cosas nuestras!! Toca una casilla y escribe; si la vuelves a tocar cambias entre horizontal y vertical.</p><p>Ojo con las casillas con corazón: esconden un mensaje secreto ♥</p>",
    mensajeSecreto: "TE AMO ROSA",
    palabras: [
      { respuesta: "CAMELIA", pista: "Apodo que tengo hecho por ti", secreta: 4 },        // M
      { respuesta: "JUNIO", pista: "Mes donde nos conocimos", secreta: 5 },               // O
      { respuesta: "PASTRULA", pista: "Insulto chistoso que te digo cada que puedo", secreta: 3 }, // A
      { respuesta: "APOLO", pista: "Nombre de uno de tus perros", secreta: 7 },           // O
      { respuesta: "HAMSTER", pista: "Mascota que tuviste (no el nombre)", secreta: 9 },  // A
      { respuesta: "DIEZYSIETE", pista: "Hace cuánto tiempo nos conocemos (en letras y todo junto)", secreta: 2 }, // E
      { respuesta: "MARISCOS", pista: "Tipo de platillo que más detesto", secreta: 8 },   // S
      { respuesta: "TAIYO", pista: "Uno de los muchos autoapodos que te pusiste", secreta: 1 }, // T
      { respuesta: "ALBERTO", pista: "Cómo se llamaba mi otra cuenta anterior, solo el nombre", secreta: 6 } // R
    ],
    final: {
      titulo: "¡¡Crucigrama completo!!",
      mensaje: "", // ✏️ (opcional) mensaje extra que sale al terminar, debajo del mensaje secreto
      // Premio: cupón que sale al completar el crucigrama
      cupon: {
        titulo: "Una pregunta comodín",
        detalle: "Me puedes preguntar lo que quieras, cualquier cosa · Yo no me puedo escapar · Canjeable cuando quieras"
      }
    }
  },
  /* Día 10 · Sudoku de dificultad media (js/dias/dia-10-sudoku.js)
     El sudoku se genera solo a partir de la "semilla" (siempre sale el mismo).
     Si quieres otro sudoku distinto, cambia la semilla por cualquier número. */
  10: {
    // 💌 Frase de ánimo para su examen de hoy (sale debajo del regalo)
    animo: "<p>oye meona, ya casi terminas tus exámenes de la semana wuju!! sé que debes estar cansada y con ganas de ahí dormir todo el día de seguro, pero aguanta un poquito más que lo estás haciendo bien, la nena la nena puede con sus exámenes!!</p><p>después me cuentas cómo te fue ok, si te salió bien lo celebramos y si no, igual te escucho todo lo que quieras.</p>",
    tipo: "sudoku",
    titulo: "Día 10 · Sudoku",
    semilla: 1210,
    pistas: 32, // números que ya vienen puestos (menos = más difícil; 32 ≈ medio)
    intro: "<p>Completa el sudoku: cada fila, columna y cuadrito de 3×3 tiene que tener los números del 1 al 9 sin repetirse. Si al terminar está todo bien, te sale un mensaje!!</p>",
    final: {
      titulo: "¡¡Lo Completaste!!",
      mensaje: "<p>Mándame una captura de pantalla de que te salió este mensaje porque puesh, te tengo una recompensa amor mío.</p>"
    }
  },
  /* Día 11 · Raspa y gana (js/dias/dia-11-raspa.js)
     3 monedas para raspar. Con 3 Lyns (hamsters) gana el vale.
     Los 3 Lyns tienen solo 1% de probabilidad en cada tarjeta (pedido por Luk). */
  11: {
    // 💌 Frase de ánimo para su examen de hoy (sale debajo del regalo)
    animo: "<p>ÚLTIMO DÍA DE LA SEMANA!! dale con todo pastrula, que después de hoy te ganaste tu descanso (estar conmigo obvio JADKADJ), pronto verás lo que te espera mañana, que será muy especial a mi parecer.</p><p>estoy muy orgulloso de ti por toda esta semana, de verdad.</p>",
    tipo: "raspa",
    titulo: "Día 11 · Raspa y gana",
    intro: "Raspa las 3 monedas con el dedo (o el mouse). Si te salen <b>3 Lyns seguidos</b> te ganas el premio mayor!!",
    ganador: "lyn",
    // Probabilidad de que salgan los 3 Lyns en la tarjeta 1, 2, 3… (la última se repite).
    // Ahora: 1% en todas las tarjetas.
    probabilidades: [0.01],
    simbolos: {
      lyn: { emoji: "🐹", nombre: "Lyn" },
      doki: { emoji: "🐶", nombre: "Doki" },
      pure: { emoji: "🥔", nombre: "Puré" },
      control: { emoji: "🎮", nombre: "Control" },
      zzz: { emoji: "💤", nombre: "Zzz" }
    },
    // Si salen 3 iguales que NO son Lyns: premio de consuelo
    consuelo: {
      doki: "¡¡3 Dokis!! te ganaste… 3 mordidas de Doki. ¿felicidades? JAJAJAJ",
      pure: "¡¡3 purés!! te ganaste un puré imaginario, ñam ñam. no se come pero cuenta",
      control: "¡¡3 controles!! te ganaste una partida conmigo, esa sí es real ok, cóbrala",
      zzz: "¡¡3 Zzz!! te ganaste 5 minutitos más en la cama. de nada floja"
    },
    casi: "¡¡2 Lyns!! uyyy casi casi, el tercero se escapó a su rueda. otra vez!!",
    nada: [
      "nada… sigue raspando pastrula",
      "nop, esta tarjeta estaba vacía. la siguiente seguro que sí (no te prometo nada JAJAJ)",
      "ni un Lyn a la vista. los hamsters están durmiendo, despiértalos con otra tarjeta",
      "esta no fue, pero la suerte de meona no falla. otra!!",
      "cero premios, cero Lyns, cero todo. intenta de nuevo osiosi"
    ],
    vale: {
      titulo: "1 día de hacer lo que tú quieras",
      detalle: "Canjeable un día a elección · Yo obedezco sin reclamar · No caduca",
      mensaje: "<p>¡¡GANASTE!! salieron los 3 Lyns, así que ese día mandas tú: lo que quieras hacer, jugar, ver o comer, yo te sigo. mándame captura de este vale para cobrarlo!!</p>"
    }
  },
  /* Día 12 · Carta especial con pregunta (js/dias/dia-12-propuesta.js) · DORADA
     Sobre → carta → pregunta con SÍ y NO. El NO se escapa sin fin y el SÍ
     guarda la hora exacta (la usa el día 13). Una vez respondido, queda así. */
  12: {
    tipo: "propuesta",
    titulo: "Día 12 · Una carta muy especial ✨",
    sobre: "Toca el sobre para abrirlo 💌",
    carta: {
      para: "Para Rosa,",
      mensaje: "<p>hola buenos días, bueno como ya habrás visto hoy el día está marcado en dorado yy la verdad es por una razón muy especial..</p><p>bueno como ya sabes llevamos conociéndonos un tiempo, hemos pasado por momentos divertidos, felices, y también altibajos diría, cosas que nos hicieron distanciarnos un tiempo, y me hicieron ver que no te había apreciado lo suficiente en ese tiempo, sé que me tardé mucho en ver eso y en corresponder tus sentimientos también, pero simplemente para mí ese no era el momento, pero ahora mismo siento diferente la verdad, siento que podemos construir algo juntos, no sé si estamos de la mejor manera o como queremos estar, pero si algo quiero es mejorar cómo nos llevamos cada día, quiero comprenderte, ir más allá de solo un te quiero, quiero elegirte solo a ti, quiero seguir amándote al estilo que sé y demostrarte que esto puede ir a más, (sé que no te gusta que te llame así, pero) Rosa, te amo y quiero algo serio contigo, quiero ser la luz de tu mañana y tu almohada de consuelo, quiero estar para ti en las buenas y en las malas, quiero solo estar contigo y pasar tiempo ya sea hablando de cualquier cosa, que me cuentes tu día, a quién odiamos hoy, de quién nos reímos y sobre qué me cuentas esta vez y así JAJAKSJSS, te amo mucho de verdad, yy no pido que sea perfecto, solo quiero que seamos nosotros mismos amando de la manera que sabemos, darnos detalles como mejor se nos dé y simplemente ser nosotros mismos así pase el tiempo..</p><p>Ahora mismo solo quiero seguir caminando contigo, pero de una manera diferente y si me lo permites quiero pedirte algo bonito y un poco infantil..</p>",
      firma: "— Luk 💗"
    },
    pregunta: "Rosa, ¿quieres ser mi novia?",
    // Frases cuando intenta tocar el NO (se repiten sin fin). {n} = cuántas veces lo intentó.
    respuestasNo: [
      "¿segura? piénsalo bien",
      "ese botón no funciona, prueba con el otro",
      "error 404: el NO no existe",
      "Doki se comió el NO, ups",
      "esa respuesta no está disponible en tu región",
      "respuesta incorrecta, vuelve a intentarlo osiosi",
      "los Lyns votaron y ganó el SÍ",
      "cada NO cuesta 100 lynpesos, ¿tienes? JAJAJAJ",
      "mira lo grande que está el SÍ, eso es una señal",
      "nop, así no funciona esto meona",
      "llevas {n} intentos y el NO sigue sin funcionar, qué raro :v",
      "el NO es infinito, pero mi paciencia también!!"
    ],
    final: {
      titulo: "Dijiste que sí 💗",
      mensaje: "<p>ahora sí es oficial. te amo mucho Rosa.</p>"
    }
  },
  /* Día 13 · Contador de novios + contrato (js/dias/dia-13-contrato.js)
     El contador cuenta desde la hora exacta en que tocó SÍ el día 12.
     En las cláusulas: {fecha} = esa hora exacta, {n} = veces que intentó el NO. */
  13: {
    tipo: "contrato",
    titulo: "Día 13 · Ya es oficial!!",
    contador: {
      titulo: "Somos novios desde hace",
      nota: "y este contador no se detiene nunca juasjuas",
      sinFecha: "Todavía no hay fecha… primero tienes que responder la pregunta de la casilla 12"
    },
    contrato: {
      encabezado: "República del Amor · Notaría Lyn 🐹",
      titulo: "Contrato oficial de noviazgo",
      // ✏️ Cláusulas de ejemplo: cambia, quita o agrega las que quieras
      partes: "<p>Entre <b>Lucas</b> y <b>Rosa</b>, alias Meli, Pastrula, Chiquilla, Melilyn o Babosha, se firma este contrato con las siguientes cláusulas:</p>",
      clausulas: [
        "<b>Vigencia:</b> este contrato empieza el {fecha} y no tiene fecha de vencimiento. No se aceptan devoluciones.",
        "<b>Buenos días:</b> Se darán los buenos días mutuamente, quien lo hace primero gana.",
        "<b>Chismes:</b> ambas partes deben contarse todos los chismes del día con lujo de detalles (solo tú).",
        "<b>Odio compartido:</b> si alguien le cae mal a uno, automáticamente le cae mal al otro.",
        "<b>Discord:</b> Tiene que haber al menos un mensaje en discord todos los días, si no me enojo.",
        "<b>Comida:</b> la comida rica se comparte, si uno dice que le invites, se invita.",
        "<b>Peleas:</b> ninguna pelea dura más de un día, todo se arregla hablando (y con un detallito si hace falta).",
        "<b>Apoyo:</b> en las buenas y en las malas, en los exámenes y en las vacaciones.",
        "<b>Te amo:</b> decir «te amo» no tiene límite diario."
      ],
      multa: "<b>Multa:</b> no cumplir cualquier cláusula se paga con 100 lynpesos (L$) o un abrazo, a elección de la novia.",
      datoNo: "Antes de aceptar, la novia intentó apretar el NO {n} veces. Queda constancia JAJAJAJ.",
      datoSinNo: "La novia aceptó a la primera, sin dudarlo ni un segundo. Queda constancia JJAKDJADJS.",
      firmaLuk: "Lucas",
      rolLuk: "el novio",
      rolElla: "la novia",
      aquiFirma: "aquí va tu firma",
      instrucciones: "Firma con tu dedo (o el mouse) en el recuadro:",
      aviso: "ojo: una vez firmado ya no hay vuelta atrás, como el SÍ de ayer"
    },
    final: {
      titulo: "¡¡Contrato firmado!!",
      // ✏️ Texto de ejemplo
      mensaje: "<p>listo, ahora ya es oficial oficial, con papeles y todo JAJAJAJ. mándame captura de tu firma ok!!</p>"
    }
  },
  /* Día 14 · Wordle del apodo + regalo de "feliz lunes" (js/dias/dia-14-wordle.js)
     La palabra puede tener cualquier largo (mejor de 4 a 8 letras). Las tildes
     no importan y la Ñ sí vale. En los textos: {n} = número de letras,
     {palabra} = la palabra en mayúsculas, {apodo} = cómo se muestra en la tarjeta. */
  14: {
    // 💌 Frase de ánimo para su examen de hoy (sale debajo del regalo)
    animo: "<p>nueva semana de exámenes pastrula, ya sobreviviste a una así que esta también sale. levántate y a darle, nada de 5 minutitos más eh JADKADJ</p>",
    tipo: "wordle",
    titulo: "Día 14 · Adivina el apodo",
    palabra: "CHERISH",
    apodo: "Cherish",
    intentos: 6,
    intro: "<p>Adivina el apodo bonito que te tengo, tiene <b>{n} letras</b>. Tienes 6 intentos: <b>verde</b> = letra en su lugar, <b>amarillo</b> = está pero en otro lugar, <b>gris</b> = no está.</p>",
    faltan: "faltan letras pastrula, son {n}!!",
    ganaste: "¡¡ADIVINASTE!! era {palabra} 💗",
    perdiste: "uyy casi!! era {palabra}, pero igual te ganaste tu regalo osiosi",
    regalo: {
      boton: "Toca tu regalo de lunes 🎁",
      titulo: "¡Feliz lunes, {apodo}!",
      mensaje: "<p>sé que los lunes son feos y que encima hoy tienes examen, pero aquí estoy yo para hacerlo un poquito más bonito. además es tu primer lunes como mi novia :v, así que este lunes cuenta doble.</p><p>tómate tu desayuno y sal a comerte el día y el examen tmb. te amo mucho!!</p>",
      firma: "— Luk 💗"
    }
  },
  /* Día 15 · El cielo en nuestros días (js/dias/dia-15-cielo.js)
     Luna con deslizador de fechas + 5 estrellas + las 4 lunas juntas y fondo de pantalla. */
  15: {
    // 💌 Frase de ánimo para su examen de hoy (sale debajo del regalo)
    animo: "<p>come algo antes del examen ok, que con hambre no se piensa nada. Tú ya estudiaste, así que estate tranquila que todo irá bien.</p>",
    tipo: "cielo",
    titulo: "Día 15 · El cielo en nuestros días",
    // ✏️ Texto de ejemplo
    intro: "<p>mueve la rayita para viajar por el cielo de nuestros días, y toca las 5 estrellas que andan escondidas alrededor de la luna.</p>",
    // Música: vacío = una música suave hecha por la página. Para poner una canción: "assets/regalos/dia-15/cancion.mp3"
    audio: "",
    // Las fechas del deslizador. iluminacion = % de luna iluminada (0 a 100).
    // marca = lo que sale debajo de la rayita · corta = como sale en el fondo de pantalla.
    // Las 2 primeras salen juntas como "casi la misma luna".
    lunas: [
      { fecha: "15 May 2008", marca: "2008", corta: "15.05.2008", fase: "Gibosa Creciente · 82%", iluminacion: 82, subtitulo: "El cielo la noche en que nací" },
      { fecha: "20 Ago 2010", marca: "2010", corta: "20.08.2010", fase: "Gibosa Creciente · 85%", iluminacion: 85, subtitulo: "El cielo la noche en que nació Cherish" },
      { fecha: "12 Dic 2026", marca: "12 dic", corta: "12.12.2026", fase: "Luna Creciente · 14%", iluminacion: 14, subtitulo: "La noche en que empezamos" },
      { fecha: "24 Dic 2026", marca: "24 dic", corta: "24.12.2026", fase: "Luna Llena · 100%", iluminacion: 100, subtitulo: "Nuestra primera Nochebuena de novios" } // ✏️ cámbialo si quieres
    ],
    // Una razón por cada estrella (5)
    // ✏️ Textos de ejemplo: cámbialos por los tuyos
    razones: [
      "<p>porque contigo hasta un día de mierda se siente bonito, y eso es casi imposible.</p>",
      "<p>porque te ríes de mis chistes malos aunque después digas que no dan risa JAJAJAJ</p>",
      "<p>porque siempre te preocupas por mí, aunque me digas baboso cada 5 minutos.</p>",
      "<p>porque eres la pastrula más bonita de todo el universo, y ya revisé el universo entero porsiacaso</p>",
      "<p>porque desde que llegaste el cielo tiene una estrella más. ya sé, muy cursi, pero es verdad..</p>"
    ],
    // La rayita avanza de fecha en fecha (no se puede saltar ninguna). {fecha} = la fecha que sigue
    avisoOrden: "una fecha a la vez ok, primero pasa por el {fecha}",
    // "Juntar nuestras lunas" sale con las 5 estrellas Y después de llegar al 24 dic
    pistaFecha: "ya tienes las 5 estrellas!! ahora viaja con la rayita hasta el {fecha}",
    pistaEstrellas: "te faltan {n} estrellas por descubrir ✨",
    botonJuntar: "Juntar nuestras lunas",
    etiquetaGemelas: "casi la misma luna ✨",
    // ✏️ cámbialo si quieres
    mensajeFinal: "<p>Nacimos bajo casi la misma luna, el 12 de diciembre empezó a crecer la nuestra, y en nuestra primera Nochebuena estará llena. Todo coincide contigo y se ve bonito, Rosa.</p>",
    botonFondo: "Guardar nuestro cielo (Fondo de pantalla)",
    archivoFondo: "nuestro-cielo.png",
    firma: "Camelia & Cherish"
  },
  /* Día 16 · Lectura de Tarot (js/dias/dia-16-tarot.js)
     Tarotista con nube de texto + mazo + 3 cartas que se voltean en orden + conclusión. */
  16: {
    // 💌 Frase de ánimo para su examen de hoy (sale debajo del regalo)
    animo: "<p>mitad de semana ya!! si estás cansada descansa un ratito y sigues nomás, que ya falta poquito para navidad :v</p>",
    tipo: "tarot",
    titulo: "Día 16 · Lectura de Tarot para ti",
    letrero: "Tarot de Medianoche", // ✏️ el cartel de la mesa
    textoMazo: "Toca para barajar",
    deParte: "Mensaje de Camelia",  // sale antes del mensaje personal de cada carta
    // Lo que dice la tarotista en su nube. {posicion} = la carta que toca voltear
    dialogos: {
      inicio: "Bienvenida, Cherish. Las cartas tienen algo que contarte sobre ti y Camelia... Toca el mazo para barajar y descubrir tu tirada.",
      barajando: "Mmm... las cartas se están mezclando, el destino anda chismosito hoy...", // ✏️
      mesa: "El destino está sobre la mesa. Toca cada carta en orden para revelar lo que dice.",
      orden: "Paciencia, Cherish... primero la carta del {posicion}, las cartas no se saltan JAJAJ", // ✏️
      todas: "Las tres cartas ya hablaron. Toca cualquiera para leerla otra vez, o pídeme la conclusión del oráculo.", // ✏️
      conclusion: "Las cartas son claras, Cherish: lo que empezó el 12 de diciembre tiene brillo propio, y ni la distancia podrá apagarlo. Feliz día 16."
    },
    botonConclusion: "Ver conclusión del oráculo",
    // Las 3 cartas, en orden. dibujo: estrella, sol o enamorados
    cartas: [
      {
        posicion: "Pasado", numero: "XVII", nombre: "La Estrella", dibujo: "estrella",
        significado: "Esperanza, calma y encontrar una luz que guía en medio de la noche.",
        lectura: "La Estrella habla de un encuentro que trajo calma y luz...",
        mensaje: "Desde que empezamos a hablar, te volviste mi lugar favorito. Llegaste justo cuando más falta me hacía alguien como tú, Rosa."
      },
      {
        posicion: "Presente", numero: "XIX", nombre: "El Sol", dibujo: "sol",
        significado: "Alegría genuina, calidez y disfrutar el momento.",
        lectura: "El Sol ilumina su presente con pura calidez...",
        mensaje: "Hoy eres lo mejor de mis días, me encanta tu risa, cómo me entiendes y cada momento que compartimos juntos."
      },
      {
        posicion: "Futuro", numero: "VI", nombre: "Los Enamorados", dibujo: "enamorados",
        significado: "Unión, sintonía y elegir el mismo camino.",
        lectura: "Los Enamorados marcan un vínculo que trasciende cualquier distancia...",
        mensaje: "Lo que viene para nosotros es seguir haciendo crecer esto que empezó el 12 de diciembre, pasar estas fechas más juntos que nunca, mil llamadas hasta tarde, dormir en ellas, y guardar todas las ganas para cuando por fin podamos abrazarnos."
      }
    ]
  },
  /* Día 17 · Acróstico con su apodo (js/dias/dia-17-acrostico.js)
     Las letras se tocan en orden y cada una escribe su verso. Al final, la foto
     del acróstico escrito a mano. Cada verso empieza con su letra: la letra
     grande de la izquierda la reemplaza solita ("C" + "ada noche…"). */
  17: {
    // 💌 Frase de ánimo para su examen de hoy (sale debajo del regalo)
    animo: "<p>penúltimo día meona!! hoy le das y mañana es el último. después me cuentas cómo te fue ok.</p>",
    tipo: "acrostico",
    titulo: "Día 17 · Un acróstico para Cherish",
    palabra: "CHERISH",
    intro: "<p>te escribí algo con tu apodo. toca cada letra en orden para que se vaya escribiendo.</p>",
    encabezado: "Para cherish,",
    // Versos: uno por letra, en orden (cada uno empieza con su letra).
    // Iguales a la versión escrita a mano de la foto.
    versos: [
      "Cada noche, aunque estemos lejos, tu voz es lo último que quiero escuchar.",
      "Hiciste del 12 mi fecha favorita del año.",
      "Eres mi lugar tranquilo, mi risa favorita y mi persona preferida.",
      "Riendo contigo hasta tarde fue que descubrí que la distancia no era un impedimento para querer.",
      "Imposible se me hace no sonreír cuando veo tu nombre a través de la pantalla.",
      "Sigo eligiéndote cada día, y lo voy a seguir haciendo.",
      "Hasta que por fin pueda abrazarte, aquí voy a estar, mi cherish."
    ],
    pistaInicio: "Toca la primera letra ✨",
    pistaSigue: "Ahora la siguiente letra",
    avisoOrden: "en orden pastrula, primero la {letra}",
    mensajeFinal: "<p>y esta vez lo escribí a mano también, para que tengas mi letra contigo.</p>",
    // Foto del acróstico escrito a mano (JPG de 1000 px de ancho)
    imagen: "assets/regalos/dia-17/acrostico.jpg",
    altImagen: "El acróstico de CHERISH escrito a mano",
    botonImagen: "Ver la versión escrita a mano 📝",
    pieImagen: "con mi letra, aunque no sea la más bonita",
    sinImagen: "la versión a mano todavía se está escribiendo… vuelve en un ratito"
  },
  /* Día 18 · Máquina expendedora Pastrula-Matic (js/dias/dia-18-maquina.js)
     saldoFijo = lynpesos que da la máquina (con todo a 10, alcanza para 3 cosas).
     Cada producto se compra una vez. La PRIMERA compra se atasca y hay que sacudir la máquina.
     Productos (3 por fila, el código es letra + número):
       dibujo    → lata, vale, sobre, bateria, gashapon, spray, nube, caja,
                   cuento, musica, foto, pc, playlist, audio
       emoji     → en vez de  dibujo , un emoji (para los agotados, por ejemplo)
       agotado   → si lo tiene, sale AGOTADO y no se puede comprar (el texto es la excusa)
       contenido → { tipo: "texto", mensaje }
                   · { tipo: "vale", titulo, detalle, condicion, serie, nota }
                   · { tipo: "figurita", nombre, numero, rareza, clase, stats, habilidad, pie, imagen }
                   · { tipo: "etiqueta", sellos, titulo, porcion, filas, ingredientes, advertencia, pie }
                   · { tipo: "mente", escaneo, listo, pensamientos: [[texto, %]], conclusion }
                   · { tipo: "audio", audio, titulo, razones (opcional), mensaje }
                   · { tipo: "gashapon", premios: [...] }  (sale uno al azar, una sola vez)
                   · { tipo: "bateria", estado, mensaje } */
  18: {
    // 💌 Frase de ánimo para su examen de hoy (sale debajo del regalo)
    animo: "<p>ÚLTIMO DÍA DE EXÁMENES!! hoy terminas y ya eres libre para dormir y fastidiarme todo lo que quieras JADKADJ. dale con todo amor, te amo.</p>",
    tipo: "maquina",
    titulo: "Día 18 · Máquina expendedora",
    maquina: "Pastrula-Matic",
    moneda: "lynpesos",
    // Saldo fijo: todo cuesta 10, así que solo le alcanza para 3 cosas
    // (si cambias los precios, revisa que siga alcanzando solo para 3)
    saldoFijo: 30,
    atasco: true,
    // ✏️ Textos de ejemplo
    intro: "<p>por terminar tus exámenes apareció una máquina nueva solo para ti: la <b>Pastrula-Matic</b>. te regalo <b>30 lynpesos</b>, que alcanzan solo para <b>3 cosas</b>, así que elige bien. marca el código (o toca el producto) y dale <b>OK</b>.</p>",
    pista: "Marca un código con el teclado o toca un producto.",
    textoAtasco: "nooo se atascó!! sacude la máquina para que caiga (clásico)",
    // ✏️ Productos y textos de ejemplo
    productos: [
      {
        codigo: "A1", nombre: "Lata de Te Extraño concentrado", precio: 10, dibujo: "lata",
        desc: "100% concentrado, no tomar de un solo sorbo",
        contenido: {
          tipo: "etiqueta",
          // ✏️ Textos de ejemplo
          sellos: ["ALTO EN EXTRAÑARTE", "ALTO EN CARIÑO"],
          selloPie: "Consumir sin moderación",
          titulo: "Información nutricional",
          porcion: "Porción: 1 lata (o 3 si es domingo) · Porciones por envase: infinitas",
          cabecera: "Cantidad por lata",
          filas: [
            ["Extrañarte", "1000%"],
            ["Ganas de llamarte", "850%"],
            ["Abrazos pendientes", "9999 mg"],
            ["Celos de Doki", "15%"],
            ["Paciencia para esperar tu mensaje", "2%"],
            ["Azúcar", "toda (eres tú)"]
          ],
          ingredientes: "agua de Discord, notas de voz de buenas noches, fotos tuyas guardadas en secreto, extracto concentrado de \"contéstame\" y un Lyn (no le digas a nadie).",
          advertencia: "no mezclar con distancia. puede causar ganas de llamarte a las 3 a. m. y sonrisas sin motivo en público. si los síntomas persisten, llamar a Luk.",
          pie: "Vence: nunca · Lote: P4STRUL4 · Hecho en Perú con puro cariño",
          mensaje: "<p>✏️ yo también me tomé una hoy, así que estamos iguales JAJAJ.</p>"
        }
      },
      {
        codigo: "A2", nombre: "Vale por cuento para dormir", precio: 10, dibujo: "cuento",
        desc: "para las noches que no te puedes dormir",
        contenido: {
          tipo: "vale", serie: "N.º 000001",
          titulo: "VALE POR UN CUENTO PARA DORMIR",
          detalle: "te cuento un cuento por llamada hasta que te quedes dormida (inventado por mí, con final feliz garantizado).",
          condicion: "Canjeable cualquier noche. Si te duermes a la mitad, el final te lo debo.",
          nota: "tómale captura para cobrármelo 📸"
        }
      },
      {
        codigo: "A3", nombre: "Sobre de figuritas edición limitada", precio: 10, dibujo: "sobre",
        desc: "trae 1 figurita brillante. dicen que es la más rara del álbum",
        contenido: {
          tipo: "figurita",
          numero: "#001 / 001", rareza: "LEGENDARIA ✦",
          nombre: "Pastrula", clase: "Tipo: fastidiosha · Nivel 100",
          // Imagen de la figurita (vacío = sale una estrella)
          imagen: "assets/regalos/dia-18/figurita.jpg",
          stats: [["Ternura", 100], ["Fastidiar", 99], ["Dormir", 100], ["Puntualidad", 12]],
          habilidad: "Mirada fastidiosa, que deja a luk todo atontado.",
          pie: "Edición única en el mundo. Luk ya la tiene, pero igual la quiere repetida."
        }
      },
      {
        codigo: "B1", nombre: "Cupón de canción dedicada", precio: 10, dibujo: "musica",
        desc: "una canción elegida por mí, solo para ti",
        contenido: {
          tipo: "vale", serie: "N.º 000002",
          titulo: "CUPÓN POR 1 CANCIÓN DEDICADA",
          detalle: "si lo canjeas, yo elijo una canción que me haga pensar en ti y te la dedico.",
          condicion: "La canción la elijo yo y es sorpresa. Válido una vez.",
          nota: "tómale captura para cobrármelo 📸"
        }
      },
      {
        codigo: "B2", nombre: "Vale por foto de perfil compartida", precio: 10, dibujo: "foto",
        desc: "yo elijo, tú solo la pones",
        contenido: {
          tipo: "vale", serie: "N.º 000003",
          titulo: "VALE POR FOTO DE PERFIL ELEGIDA POR LUK",
          detalle: "cuando tú quieras, yo te elijo tu próxima foto de perfil.",
          condicion: "Canjeable cuando quieras. No se vale cambiarla al día siguiente.",
          nota: "tómale captura para usarlo 📸"
        }
      },
      {
        codigo: "B3", nombre: "Audio sorpresa", precio: 10, dibujo: "audio",
        desc: "dale play con volumen (o con audífonos, chismosita)",
        contenido: {
          tipo: "audio",
          // Audio de Luk con las 5 razones. Si además quieres mostrarlas escritas,
          // agrega  razones: ["…", "…"]  y salen numeradas debajo del reproductor.
          audio: "assets/regalos/dia-18/audio-sorpresa.mp3",
          titulo: "5 razones por las que me encantas",
          mensaje: "<p>✏️ y podría seguir, pero la máquina solo tenía espacio para 5 :v</p>"
        }
      },
      {
        codigo: "C1", nombre: "Vale por controlar mi PC", precio: 10, dibujo: "pc",
        desc: "poder absoluto, úsalo con responsabilidad",
        contenido: {
          tipo: "vale", serie: "N.º 000004",
          titulo: "VALE POR CONTROLAR MI PC",
          detalle: "te doy el control de mi PC por Discord por 30 minutos: puedes jugar, cambiarme el fondo o lo que quieras.",
          condicion: "Prohibido borrar cosas. Lo demás vale (creo).",
          nota: "tómale captura para cobrármelo 📸"
        }
      },
      {
        codigo: "C2", nombre: "Lector de mente de Luk", precio: 10, dibujo: "nube",
        desc: "tecnología de punta: escanea lo que estoy pensando ahora mismo",
        contenido: {
          tipo: "mente",
          escaneo: "Conectando con la cabeza de Luk…",
          listo: "Escaneo completo ✔ (no había mucho)",
          // ✏️ Pensamientos de ejemplo: [qué piensa, porcentaje]
          pensamientos: [
            ["En ti", 68],
            ["En ti, pero dormida", 12],
            ["Qué voy a comer", 9],
            ["Si ya me contestaste", 7],
            ["Ser un tonoto", 3],
            ["Otras cosas", 1]
          ],
          conclusion: "Diagnóstico: Luk está enamorado niveles fuera de este mundo de ti. No tiene cura (y tampoco la quiere).",
          mensaje: "<p>✏️ la máquina no miente, pastrula :v</p>"
        }
      },
      {
        codigo: "C3", nombre: "Vale anti-pelea", precio: 10, dibujo: "vale",
        desc: "el más poderoso de toda la máquina",
        contenido: {
          tipo: "vale", serie: "N.º 000005",
          titulo: "VALE POR GANAR UNA DISCUSIÓN",
          detalle: "se usa diciendo \"uso mi vale\" y ganas al toque, sin argumentos.",
          condicion: "Válido una sola vez. Luk no puede pedir revancha.",
          nota: "guárdalo bien, este vale oro 📸"
        }
      },
      {
        codigo: "D1", nombre: "Vale por playlist personalizada", precio: 10, dibujo: "playlist",
        desc: "hecha a mano, canción por canción",
        contenido: {
          tipo: "vale", serie: "N.º 000006",
          titulo: "VALE POR UNA PLAYLIST PERSONALIZADA",
          detalle: "te armo una playlist solo para ti, con canciones que me recuerdan a ti y una portada hecha por mí.",
          condicion: "Tú le pones el nombre. Sin canciones tristes (bueno, solo una).",
          nota: "tómale captura para cobrármelo 📸"
        }
      },
      {
        codigo: "D2", nombre: "Sopa de Doki", emoji: "🍲",
        agotado: "Doki se la comió toda, como siempre"
      },
      {
        codigo: "D3", nombre: "Lyn enlatado", emoji: "🐹",
        agotado: "los Lyns se escaparon de la lata, ahora andan en su rueda"
      }
    ],
    final: {
      titulo: "¡Gracias por su compra!",
      mensaje: "<p>se te acabaron los lynpesos!! lo demás se queda en la máquina (te dije que eligieras bien JAJAJ). disfruta tus vacaciones pastrula, te las ganaste.</p>"
    }
  },
  /* Día 19 · Nota de voz en un cassette noventero (js/dias/dia-19-cassette.js)
     Guarda el audio en assets/regalos/dia-19/ (mp3 o m4a; si es m4a cambia la ruta). */
  19: {
    tipo: "cassette",
    titulo: "Día 19 · Una nota de voz",
    audio: "assets/regalos/dia-19/nota-de-voz.mp3",
    etiqueta: "Para Rosa ♡",      // lo escrito en la etiqueta del cassette
    lado: "A",
    marca: "90 MIN",
    // ✏️ Texto de ejemplo
    intro: "<p>te grabé algo, a la antigua. dale play 📼</p>",
    sinAudio: "la nota de voz todavía se está grabando… vuelve en un ratito"
  },
  /* Día 20 · Cápsula del tiempo (js/dias/dia-20-capsula.js)
     Ella responde, la sella y nadie la puede leer en la página hasta  abre  (hora Perú):
     ni ella ni Luk. Lo escrito se guarda cifrado. */
  20: {
    tipo: "capsula",
    titulo: "Día 20 · Cápsula del tiempo",
    abre: "2027-12-20T07:00",
    // ✏️ Textos y preguntas de ejemplo
    intro: "<p>esta es una cápsula del tiempo: escribe qué esperas del 2027 y la sellamos. se abre recién el <b>20 de diciembre de 2027</b>, y ni yo la puedo ver antes, prometido.</p>",
    preguntas: [
      "¿Qué esperas del 2027?",
      "Algo que quieras lograr el próximo año",
      "Algo que quieras que hagamos juntos",
      "Un mensajito para la Rosa del 20 de diciembre de 2027"
    ],
    selladaTitulo: "Cápsula sellada y enterrada",
    selladaMensaje: "<p>listo, quedó enterrada. nos vemos en un año para abrirla juntos osiosi</p>",
    leidaTitulo: "Lo que esperabas del 2027",
    leidaMensaje: "<p>¿se cumplió? cuéntame todo!!</p>"
  },
  /* Día 21 · El día más largo del año (js/dias/dia-21-gatitos.js)
     Dos gatitos navideños (uno crema y uno gris) en una noche con nieve.
     Abajo hay un panel con momentos para hacer juntos: abrazo, patitas, beso bajo
     el muérdago, llamada por latitas, separarse, muñeco de nieve, chocolate,
     guerra de nieve, deseo a una estrella fugaz y un regalo. Cada momento llena
     el álbum y, con los 10, sale "la foto de los dos" para descargar.
     El "Reencuentro" queda con candado hasta la fecha de "reencuentro".
     Toques escondidos: tocar a los gatitos (acariciar), doble toque a la luna,
     el hamster que se asoma y el frasco de deseos.
     Audio opcional de la llamada: assets/regalos/dia-21/llamada.mp3
     (si no está, salen las burbujas de "llamadaSinAudio"). */
  21: {
    tipo: "gatitos",
    titulo: "Día 21 · El día más largo del año",
    subtitulo: "y aun así no me alcanza para estar contigo",
    // ✏️ Texto de ejemplo
    intro: "<p>hoy es el solsticio: el día con más horas de luz del año acá. y aun así no me alcanzan para estar contigo, así que te hice estos gatitos para que pasen el día juntos por nosotros JAJAJAJ</p>",
    // ✏️ ¿Quién es quién? crema = el del gorrito rojo, gris = el de las orejeras
    nombres: { crema: "Rosa", gris: "Luk" },
    // ⚠️ FALTA COMPLETAR: los km que los separan (solo el número)
    km: 1000,
    // ⚠️ FALTA COMPLETAR: fecha y hora (Perú) en que se ven, ej. "2027-01-15T18:00".
    // Vacío = el reencuentro sale como "pronto" y la cuenta regresiva no aparece.
    reencuentro: "",
    audioLlamada: "assets/regalos/dia-21/llamada.mp3",
    // ✏️ Si no hay audio, la llamada por latitas sale con estas burbujas
    llamadaSinAudio: [
      ["gris", "¿aló? ¿me escuchas?"],
      ["crema", "fuerte y claro, pastrulo"],
      ["gris", "te extraño muchote"],
      ["crema", "yo más, mi camelia"]
    ],
    // ✏️ Un recuerdo para "Tomados de la patita"
    recuerdo: "<p>¿te acuerdas de la primera vez que nos quedamos hablando hasta tarde? yo sí, y me acuerdo muy bien cuando me dijiste que me querías</p>",
    // ✏️ Lo que se escribe letra por letra en el beso bajo el muérdago
    mensajeBeso: "dicen que si dos se paran bajo el muérdago se tienen que dar un beso… yo no me invento las reglas JAJAJAJ",
    // ✏️ Razones (salen al decorar, con "Sonrojarse" y en algunos momentos)
    razones: [
      "porque me haces reír hasta cuando estás fastidiosha",
      "porque eres la única que me aguanta en Discord a las 3 a.m.",
      "porque tu risa es mi canción favorita",
      "porque me cuidas aunque estés lejos",
      "porque eres mi chismosita favorita",
      "porque contigo hasta Roblox es romántico",
      "porque me haces querer ser mejor",
      "porque eres babosha y eso me encanta",
      "porque siempre estás, aunque sea por pantalla",
      "porque eres tú, y con eso basta"
    ],
    brindis: "Salud por nosotros!!",
    // ✏️ Separarse: el corazón se rompe, se arregla y sale esto con la cuenta regresiva
    peroFaltaPoco: "pero falta poco",
    sinFecha: "todavía no sé el día exacto, pero ya está más cerca que ayer",
    reencuentroBloqueado: "todavía no… este se abre el día que nos veamos 🔒",
    reencuentroTexto: "¡por fin juntos!",
    // ✏️ Guerra de bolas de nieve: la primera vez Luk (el gris) pierde por 1 y pide revancha.
    // Desde la segunda se pone la vincha y es un tryhard.
    nievePrimera: "¡ganaste por 1!",
    nievePerdioLuk: "perdí por 1… exijo revancha!!",
    nieveRevancha: "revancha. modo tryhard: ON 🔥",
    // Las frases que va diciendo en modo tryhard:
    nieveTryhard: ["EZ", "GG ez JAJAJ", "¿eso es todo, pastrula?", "combo x3!!", "no me ganas ni en blade", "diff", "modo competitivo, sorry", "apuntaste a la luna?"],
    nieveGanas: "¡le ganaste al tryhard!",
    nievePierdes: "te ganó un tryhard… pero fue trampa JAJAJ",
    nieveFinal: "",
    // ✏️ La carta que sale del regalo
    carta: {
      titulo: "Una carta para ti",
      para: "Para mi pastrula,",
      mensaje: "<p>Mi amor hola, se que no acostumbro a dejarte estos mensajitos, pero aqui estamos, bueno solo pasaba a decir que la verdad este regalo si me costo varios dias hacer JADKADJADJ, tiene muchas cosas ok, tambien que lo hice pensando en los dos y craneando mucho sobre que cosas ponerle a esta interfaz, y cosas así, lo hice por que te quiero y te amo mucho y espero que de verdad te haya gustado este regalo, por que lo hice pensando en ti y en especial tambien en este día por que sabes que hoy es el día mas largo del año y quisiera que tu fueras mi día mas largo de toda mi vida! te amo un monto cherish!!.</p>",
      firma: "— Luk 💗"
    },
    // ✏️ Doble toque a la luna
    secretoTitulo: "Mensaje secreto 🌙",
    mensajeSecreto: "<p>encontraste el secreto de la luna: es la misma que vemos los dos, así que esta noche, cuando la mires, yo también la estaré mirando junto a tí.</p>",
    // ✏️ Al completar el álbum
    finTitulo: "¡Completaste el álbum!",
    finMensaje: "<p>diez momentitos juntos. ya tienes la foto de los dos para tu fondo de pantalla, babosha</p>",
    fotoTitulo: "el día más largo del año",
    fotoSub: "y aun así no me alcanza para estar contigo",
    fotoFecha: "21 · 12 · 2026",
    archivoFoto: "los-dos-gatitos.png"
  },
  /* Día 22 · Un dibujo hecho por Luk (js/dias/dia-22-dibujo.js)
     Una mini galería a oscuras: ella prende las luces, jala el cordón y se cae
     la tela del caballete… y la obra está desarmada: es un rompecabezas
     (toca dos piezas para cambiarlas). Al armarlo sale la cartela de museo y
     su "crítica de arte" (gotitas + reacción), que queda guardada para Luk.
     pixelart: true → la obra es el pixel art que está dibujado en el código.
     Si prefieres una imagen, quita pixelart y pon la ruta en imagen. */
  22: {
    tipo: "dibujo",
    titulo: "Día 22 · Un dibujo hecho por mí",
    pixelart: true,
    imagen: "",
    archivo: "meli-y-luk.png",
    rompecabezas: { columnas: 8, filas: 5 },
    // ✏️ Textos de ejemplo
    intro: "<p>hoy te quise hacer un pequeño rompecabezas pixel art (es que es el unico arte que se me da bien) juas juas.</p>",
    galeria: "Galería Luk · sala única",
    botonLuces: "Prender las luces 💡",
    pistaLuces: "la galería está a oscuras…",
    boton: "Jalar el cordón",
    pistaCordon: "jala el cordón dorado para quitar la tela",
    pistaRompe: "al caer la tela la obra se desarmó :'v toca dos piezas para cambiarlas de lugar",
    botonVistazo: "Ver la obra un ratito 🖼️",
    pistaArmado: "¡la armaste en {movs} movimientos! toca el cuadro para verlo en grande",
    pistaZoom: "toca el cuadro para verlo en grande",
    // ✏️ La cartela de museo que va debajo del cuadro
    cartela: {
      titulo: "Dos cuartos, una llamada",
      autor: "Luk",
      anio: "2026",
      tecnica: "pixel art, 160 × 100 píxeles puestos uno por uno",
      valor: "incalculable (no se vende)",
      nota: "tú dormida en llamada y yo mirándote, como casi todas las noches"
    },
    pie: "obra original de Luk, críticas solo de mi chiquilla",
    mensaje: "<p>no soy picasso pero le puse mucho cariño ok JAJAJAJ</p>",
    // La crítica de arte que deja ella (se publica una sola vez)
    criticaTitulo: "¿qué opina la crítica?",
    reacciones: ["obra maestra", "yo no me duermo en llamada :v", "Doki salió igualito", "lo voy a poner de fondo", "quiero uno cada mes"],
    criticaFirma: "Rosa, crítica de arte",
    sinImagen: "el dibujo todavía se está secando… vuelve en un ratito"
  },
  /* Día 23 · Canasta navideña (js/dias/dia-23-canasta.js)
     Cada toque a la canasta saca un regalito envuelto; al tocar el regalito
     se abre y sale lo que trae. Salen en orden (uno por toque).
     Cada regalito tiene un "tipo":
       wrapped    → pantallas tipo historia. {dias} = días de novios desde "desde".
                    Una pantalla con  audio  y  letra  es un reproductor con la letra sincronizada.
       chat       → "grandes éxitos" del chat: los mensajes van apareciendo como en Discord.
                    de: "ella" o "yo"; fecha es opcional.
       mision     → lista de misiones que ella va marcando (ahora no se usa).
       tarot      → carta coleccionable que se voltea (carta: reina | amantes | rey).
                    Después de la última carta sale la tirada completa con "tiradaFrase".
       rasca      → rasca y gana con el premio.
       emergencia → botón para días malos: cada vez que lo aprieta sale el siguiente mensaje.
       fortuna    → galleta de la fortuna con la pista del día 24.
     dibujo (lo que se ve en la mesa): paneton, chocolate, leche, duraznos, galleta,
     sidra, baston, gorro, cartas, sobre, peluche, fortuna */
  23: {
    tipo: "canasta",
    titulo: "Día 23 · Tu canasta navideña",
    // ✏️ Texto de ejemplo
    intro: "<p>mañana es Nochebuena y toda chamba que se respete da su canasta navideña, así que aquí está la tuya JAJAJ. pero ojo: por fuera parece canasta normal, por dentro no tanto. toca la canasta para sacar un regalito y tócalo para abrirlo.</p>",
    pistaCanasta: "Toca la canasta 🎄",
    pistaRegalo: "Toca el regalito para abrirlo",
    vacia: "ya no queda nada, golosa",
    desde: "2026-12-12",
    regalitos: [
      {
        tipo: "wrapped", dibujo: "paneton", nombre: "Un panetón… o tu Wrapped 2026",
        pantallas: [
          { icono: "regalo", arriba: "tu año con Luk", grande: "Wrapped 2026", texto: "<p>no es Spotify, es mejor osiosi</p>" },
          { icono: "corazon", resumen: ["{dias}", "días de novios"], arriba: "llevamos", grande: "{dias} días de novios", texto: "<p>desde el 12 de diciembre, cuando dijiste que sí en este mismo calendario</p>" },
          { icono: "chat", resumen: ["78.713", "mensajes"], arriba: "este año nos mandamos", grande: "78.713 mensajes", texto: "<p>y la mitad son JAJAJAJ</p>" },
          { icono: "llamada", resumen: ["222 h", "en llamada"], arriba: "nos llamamos 125 veces y fueron", grande: "222 horas en llamada", texto: "<p>más de 9 días seguidos hablando, solo este año</p>" },
          { icono: "palabra", resumen: ["pastrula", "palabra del año"], arriba: "la palabra del año", grande: "pastrula", texto: "<p>dicha con mucho amor (y a veces de fastidio)</p>" },
          {
            resumen: ["YEBBA'S HEARTBREAK", "nuestra canción"], arriba: "la canción que te dedico", grande: "YEBBA'S HEARTBREAK", artista: "YEBBA",
            audio: "assets/regalos/dia-02/heartbreak.aac",
            letra: [
              [0, "How much better can I show my love for you"],
              [6.1, "Than say \"I do, I do, I do\"?"],
              [16.8, "I do, I do, I do"],
              [24.9, "You may not know right where you're going, but"],
              [29.4, "I do, I do, I do"],
              [33.1, "And all the times you wasn't chosen, well, I'll make it up to you"],
              [41, "All of the feelings you're not showing"],
              [45.5, "When your river's overflowing, mmm"],
              [51.5, "It's the truth, swear to you"],
              [54.7, "I do, I do, I do, I do, I do"],
              [58.1, "And all that you are, I do"],
              [71.3, "My single line of stars in noon"],
              [78.6, "Reflection of the very moon, I do"],
              [86.2, "I do, I do, I do"],
              [96.7, "Show my love for you"],
              [103.6, "Can I show my love for you?"]
            ]
          },
          { icono: "carta", arriba: "por qué esa canción", texto: "<p>Me gustó esta canción, me acuerdo que la pusiste en tus historias hace algunas semanas, pero me hizo recordar tanto a ti que no me la saqué de la cabeza ok, de verdad solo quiero construir algo contigo, quiero que lo sepas, con estos presentes que te estoy dando y los que siguen, de verdad que te volviste alguien importante para mi vida y necesitaba expresartelo de alguna manera amor JDAKSJ, pastrulaaaa.</p>" },
          { icono: "juego", resumen: ["Roblox", "juego del año"], arriba: "el juego del año", grande: "Roblox", texto: "<p>donde te dejé ganar varias veces (mentira)</p>" },
          { icono: "medalla", arriba: "tu logro del año", grande: "sobreviviste a tus exámenes", texto: "<p>todos, uno por uno. estoy muy orgulloso de ti</p>" },
          { icono: "estrella", arriba: "y mi persona favorita del año es…", grande: "tú, obvio 💗", texto: "<p>este año y los que vienen</p>" },
          // Pantalla final: junta solo los datos que tienen "resumen"
          { tipo: "resumen", icono: "", arriba: "Wrapped 2026 · Luk 💗 Rosa", grande: "nuestro año en resumen" }
        ]
      },
      {
        tipo: "chat", dibujo: "sidra", nombre: "Una sidra… con los grandes éxitos de nuestro chat",
        mensaje: "<p>para brindar por las 78.713 veces que nos escribimos este año. estos son los grandes éxitos, desde el principio:</p>",
        nombres: { yo: "Luk", ella: "Rosa" },
        fotos: { yo: "assets/regalos/dia-23/avatar-luk.jpg", ella: "assets/regalos/dia-23/avatar-rosa.jpg" },
        canal: "grandes éxitos",
        // Mensajes reales del chat, tal cual. de: "ella" o "yo"; fecha (opcional) sale al lado del nombre.
        mensajes: [
          { de: "yo", texto: "meli que paso", fecha: "06/07/2025" },
          { de: "yo", texto: "tienes toda la razon melilyn", fecha: "26/09/2025" },
          { de: "ella", texto: "te quería defir", fecha: "30/09/2025" },
          { de: "ella", texto: "que" },
          { de: "ella", texto: "me gustas" },
          { de: "yo", texto: "tan seco" },
          { de: "yo", texto: "oye yo siempre que me quedo en llamada de madrugada me da pena cortar", fecha: "06/10/2025" },
          { de: "yo", texto: "y me quedo" },
          { de: "yo", texto: "hasta q la otra persona se despierte" },
          { de: "ella", texto: "mañana dormiremos juntos", fecha: "09/10/2025" },
          { de: "ella", texto: "promesa" },
          { de: "yo", texto: "yo si cumplo" },
          { de: "ella", texto: "no pares, siempre puedes hablarme de cm te sientes, y si no es así pues igual me quedare", fecha: "10/10/2025" },
          { de: "ella", texto: "gracias luckilyn, hoy también rezaré por ti", fecha: "14/10/2025" },
          { de: "yo", texto: "Feliz año nuevo", fecha: "01/01/2026" },
          { de: "ella", texto: "feliz año lukitas" },
          { de: "ella", texto: "apapacho" },
          { de: "yo", texto: "Esq si me gusta hablar contigo", fecha: "14/01/2026" },
          { de: "ella", texto: "anda duerme lucash", fecha: "20/01/2026" },
          { de: "ella", texto: "a mi lo que mas me gustaba hacer llamada contigo", fecha: "04/05/2026" },
          { de: "ella", texto: "era poder hablar" },
          { de: "ella", texto: "Hola lucas, feliz cumpleaños", fecha: "15/05/2026" },
          { de: "ella", texto: "ya me tengo que ir mi lucas, ten un bonito día y suerte hoy, te quiero mucho y confío en ti", fecha: "14/10/2026" },
          { de: "yo", texto: "asi toda envidiosa te quiero, fijate", fecha: "16/10/2026" },
          { de: "ella", texto: "así todo odioso te quiero más" },
          { de: "yo", texto: "Yo me quedo aquí contigo", fecha: "17/10/2026" },
          { de: "ella", texto: "si fueramos novios q dia nos lo pidiriamos?", fecha: "20/10/2026" },
          { de: "yo", texto: "Yo te amo muchototototototootototototototototootototote mas", fecha: "25/11/2026" },
          { de: "ella", texto: "yo te amo muchomuchomuchisisisisisisisisisisisiisissiistototorototototootototototototmaassss que tú" },
          { de: "ella", texto: "amor tú eres el hombre que yo amo", fecha: "26/11/2026" },
          { de: "yo", texto: "…me siento feliz de tenerte a mi lado, y aunque se que nos tardamos lo nuestro en correspondernos, prefiero que haya sido así, para tener un amor mas puro y sincero como lo tenemos ahorita…", fecha: "28/11/2026" },
          { de: "ella", texto: "te amo desde el año pasado", fecha: "05/12/2026" },
          { de: "ella", texto: "…realmente quería hacerlo solo para ti y con mi verdadera letra. Espero te guste, amor mío. Te ama Rosa.", fecha: "09/12/2026" },
          { de: "yo", texto: "tu eres el amor de mi vida oye", fecha: "13/12/2026" },
          { de: "ella", texto: "…para mí de verdad estás siendo alguien muy importante en mi vida y espero que sea así siempre amor", fecha: "17/12/2026" },
          { de: "yo", texto: "…quiero que tengas en claro una cosa, no te voy a dejar sola nunca…" },
          { de: "yo", texto: "de verdad que me encanta ser tu novio", fecha: "20/12/2026" },
          { de: "ella", texto: "feliz 1 semana de novios amor" }
        ],
        cierre: "y seguimos escribiendo…"
      },
      {
        tipo: "tarot", dibujo: "cartas", carta: "reina", numero: "REINA", nombreCarta: "Reina de Bastos",
        nombre: "Una carta: la Reina de Bastos",
        // ✏️ Texto de ejemplo
        mensaje: "<p>esta eres tú: intensa, imparable, con toda la chispa del mundo. la reina que manda en mi cabeza las 24 horas del día, los 7 días de la semana (y ni pide permiso).</p>"
      },
      {
        tipo: "tarot", dibujo: "cartas", carta: "amantes", numero: "VI", nombreCarta: "Los Amantes",
        nombre: "Una carta: Los Amantes",
        // ✏️ Texto de ejemplo
        mensaje: "<p>ya te había salido en el tarot del día 16 y volvió a salir, así que ya es oficial. somos nosotros: nos elegimos todos los días, sin importar los kilómetros.</p>"
      },
      {
        tipo: "tarot", dibujo: "cartas", carta: "rey", numero: "REY", nombreCarta: "Rey de Bastos",
        nombre: "Una carta: el Rey de Bastos",
        // ✏️ Texto de ejemplo (la promesa es tuya)
        mensaje: "<p>y este soy yo, el que te acompaña. porque la mejor forma de amar es con Rey y Reina de Bastos: el equipo perfecto. y te prometo quedarme contigo a pesar de todo, de verdad que siento que te quiero muchisimo y te amo mucho más, de verdad no es necesario hacer un amarre para que me quede a tu lado cherish JAJADKADJS, pero bueno, esa es mi promesa de aquí en más.</p>"
      },
      {
        tipo: "rasca", dibujo: "sobre", nombre: "Un sobre de gratificación navideña",
        mensaje: "<p>toda canasta que se respete trae su gratificación. raspa a ver qué te tocó:</p>",
        etiquetaPremio: "te ganaste",
        premio: "Vale por un regalo secreto 🎁",
        captura: "<p>mándame una captura de este vale 📸 y yo me encargo del resto</p>"
      },
      {
        tipo: "emergencia", dibujo: "peluche", nombre: "Un Lyn de peluche (con botón)",
        mensaje: "<p>este Lyn de peluche tiene un botón secreto. es para los días malos: cada vez que lo aprietes te sale un mensajito mío.</p>",
        boton: "APRETAR EN CASO DE DÍA MALO",
        pie: "funciona todas las veces que lo necesites, también en 2027",
        // ✏️ Escribe los tuyos (mientras más, mejor; cuando se acaban vuelven a empezar)
        mensajes: [
          "respira, toma agüita y acuérdate que eres la más fuerte que conozco",
          "si alguien te hizo pasar un mal día, avísame que mando a Doki",
          "hoy no tiene que salir todo bien. con que estés bien tú, basta",
          "llámame, aunque sea para quedarnos callados en Discord",
          "eres mi persona favorita incluso en tus días feos (sobre todo en esos)",
          "levántate de tu cama… o no, quédate y te hago compañía por llamada",
          "un día malo no es una vida mala, pastrula",
          "te quiero muchote. eso no cambia ni en los días malos"
        ]
      },
      {
        tipo: "fortuna", dibujo: "fortuna", nombre: "Una galleta de la fortuna",
        // ⚠️ FALTA COMPLETAR: la pista para el día 24
        pista: "<p>✏️ tu fortuna dice: mañana algo va a brillar… y vas a tener que armarlo tú. (pista para el día 24)</p>"
      }
    ],
    tiradaTitulo: "La tirada completa",
    tiradaFrase: "la mejor forma de amar es con Rey y Reina de Bastos",
    finalTitulo: "¡Canasta completa!",
    finalMensaje: "<p>se acabó la canasta, pero mañana es Nochebuena y todavía queda la casilla dorada ✨</p>"
  },
  /* Día 24 · Nochebuena (casilla dorada): el árbol de nuestro calendario (js/dias/dia-24-arbol.js)
     Árbol de Navidad en 3D hecho de lucecitas. Cada adorno es un día del
     calendario: al colgarlo sale su recuerdo. Con todos colgados se pone la
     estrella (se prende todo, fuegos artificiales y música de cajita) y al
     final sale el sobre con la carta.
     adornos: uno por día → dia, icono (sin caras), nombre, recuerdo.
     En un recuerdo, {horaSi} se cambia por la hora exacta en que dijo que sí
     el día 12 (por ejemplo "a las 9:41 p. m."; si no hay dato, "esa noche")
     y {movs} por los movimientos con que armó el rompecabezas del día 22
     (por ejemplo " en 35 movimientos"; si no hay dato, nada) y {sos} por las
     veces que tocó el botón de día malo del día 23 (por ejemplo "9 veces"). */
  24: {
    tipo: "arbol",
    titulo: "Día 24 · ¡Feliz Nochebuena! 🌟",
    // ✏️ Textos de ejemplo
    intro: "<p>último regalo del calendario!! este árbol está apagado porque le faltan sus adornos, y cada adorno es uno de los días que abriste. cuélgalos todos y después ponle la estrella ✨</p>",
    pistaAdornos: "Toca un adorno para colgarlo ✨",
    pistaGirar: "Arrastra el árbol para girarlo · toca un adorno para recordarlo",
    pistaEstrella: "Ya están todos… falta lo más importante",
    botonEstrella: "Poner la estrella ⭐",
    felicitacion: "¡Feliz Navidad, Rosa!",
    subFelicitacion: "nuestra primera Navidad de novios",
    botonCarta: "Abrir tu carta 💌",
    pistaSobre: "toca el sello para abrir tu carta",
    /* Resumen de todo el calendario: después de la carta sale una impresora
       que saca un recibo con lo que ella hizo de verdad en cada día.
       dato → de dónde sale el número; {algo} se cambia solo por ese dato.
       Si ese día no tiene nada guardado (no jugó), la línea no sale.
       Datos que hay: quiz {n} {total} · menu {platos} · prefieres {n} {total} {pct}
       · crucigrama · sudoku · raspa · si {hora} {fecha} {nos} {nosVeces}
       · contrato {fecha} · wordle {intentos} · cielo {estrellas} · tarot
       · maquina {cosas} {n} · capsula {fecha} · gatitos {partidas} {abrazos} {deseos}
       · galeria {movs} · critica {gotitas} {reaccion} · emergencia {veces} {vecesTxt}
       · adornos {adornos} {total}. Una línea sin dato sale siempre. */
    // ✏️ Textos de ejemplo
    resumen: {
      boton: "Imprimir el resumen de tu calendario 🧾",
      titulo: "Calendario 2026",
      subtitulo: "resumen de todo lo que hiciste",
      cliente: "clienta: Rosa · atendió: Luk",
      lineas: [
        { dia: 5, texto: "Platos pedidos en Los Pastrulos", dato: "menu", valor: "{platos}" },
        { dia: 13, texto: "Contratos de novios firmados", dato: "contrato", valor: "1 (sin letra chiquita)" },
        { dia: 16, texto: "Tu futuro según el tarot", dato: "tarot", valor: "brillante" },
        { dia: 18, texto: "Exámenes terminados", valor: "todos!!" },
        { dia: 20, texto: "Cápsula del tiempo", dato: "capsula", valor: "sellada hasta 2027" },
        { dia: 21, texto: "Guerras de bolas de nieve", dato: "gatitos", valor: "{partidas}" },
        { dia: 21, texto: "Abrazos de gatitos", dato: "gatitos", valor: "{abrazos}" },
        { dia: 24, texto: "Adornos en nuestro árbol", dato: "adornos", valor: "{adornos}/{total}" },
        { texto: "Horas en llamada este año", valor: "más de 222" },
        { texto: "Veces que te dormiste en llamada", valor: "incontables :v" },
        { texto: "Mordidas de Doki recibidas", valor: "0 (por ahora)" },
        { texto: "Nivel de pastrulez", valor: "100 %" },
        { texto: "Lo que te quiero", valor: "no entra en este recibo" }
      ],
      total: { texto: "Total", valor: "24 días juntitos" },
      formaPago: "forma de pago: puro cariño · vuelto: más cariño",
      pie: "gracias por abrir cada casilla. vuelva siempre (pero solo conmigo)",
      codigo: "MELI ♥ LUK · 2026"
    },
    // ✏️ Recuerdos de ejemplo: cámbialos con lo que tú quieras decirle de cada día
    adornos: [
      { dia: 1, icono: "💞", nombre: "Nuestros matchs", recuerdo: "el primer regalo de todos: elegiste el match 2 de Roblox y el match 2 de perfil. el mismo número en los dos… ¿coincidencia? no creo." },
      { dia: 2, icono: "🎶", nombre: "Una canción para ti", recuerdo: "Last Night on Earth, de Green Day. cada vez que suene, ya sabes en quién tienes que pensar ok." },
      { dia: 3, icono: "🧠", nombre: "¿Cuánto me conoces?", recuerdo: "sacaste 5 de 10 JAJAJ y en la última dijiste que a quien más amo es a mí mismo :v te faltó estudiar, pastrula (igual te sigo queriendo)." },
      { dia: 4, icono: "🐕", nombre: "Te presento a Doki", recuerdo: "el día que conociste oficialmente a Doki el mordelón." },
      { dia: 5, icono: "🍽️", nombre: "Los Pastrulos", recuerdo: "abriste Los Pastrulos a las 7:04 de la mañana y pediste justo el plato más misterioso del menú. lo que había ahí se queda entre nosotros." },
      { dia: 6, icono: "⚖️", nombre: "¿Qué prefieres?", recuerdo: "salimos 50 % compatibles JAJAJ. elegiste pasar el día conmigo antes que tu cama, que te despierten a las 5 a.m. antes que una mordida de Doki, y en lo de quién cocina se te acabó el tiempo… sospechoso." },
      { dia: 7, icono: "📚", nombre: "Ánimos para tus exámenes", recuerdo: "la carta para que empezaras tus exámenes con todo." },
      { dia: 8, icono: "🍼", nombre: "Mini Luk Lukote", recuerdo: "mis fotos de bebé y mis anécdotas. ya conoces mi lado más tonto desde chiquito JAJAJ." },
      { dia: 9, icono: "🧩", nombre: "Crucigrama de nosotros", recuerdo: "el crucigrama de cosas nuestras… que dejaste a medias JAJAJ. todavía estás a tiempo de terminarlo ok." },
      { dia: 10, icono: "🔢", nombre: "Sudoku", recuerdo: "lo resolviste completito, número por número. igual el único número que me importa es el 12." },
      { dia: 11, icono: "🎟️", nombre: "Raspa y gana", recuerdo: "raspaste las 3 monedas y salieron 3 Lyns seguidos: ganaste. conmigo siempre ibas a ganar." },
      { dia: 12, icono: "💌", nombre: "Una carta muy especial", recuerdo: "te pregunté si querías ser mi novia y me dijiste que sí {horaSi}, sin tocar el NO ni una sola vez. el mejor día de todo el calendario." },
      { dia: 13, icono: "📜", nombre: "Ya es oficial", recuerdo: "firmaste nuestro contrato de novios el 13 a las 8:16 de la mañana, así que ya no hay vuelta atrás JAJAJ." },
      { dia: 14, icono: "🔤", nombre: "Adivina el apodo", recuerdo: "ROSHITA, CHURRIS, CHORIZO… y al final CHEEISH, a una letra de CHERISH JAJAJ. no lo adivinaste, pero desde ese día es solo tuyo." },
      { dia: 15, icono: "🌙", nombre: "El cielo en nuestros días", recuerdo: "encontraste las 5 estrellas y juntaste nuestras lunas en un mismo cielo." },
      { dia: 16, icono: "🔮", nombre: "Lectura de Tarot", recuerdo: "barajaste el mazo y salieron la Estrella, el Sol y los Enamorados: nuestro futuro brilla, y las cartas no mienten." },
      { dia: 17, icono: "📝", nombre: "Un acróstico para Cherish", recuerdo: "leíste los siete versos de tu acróstico, uno por cada letra de tu apodo, y viste mi versión hecha a mano." },
      { dia: 18, icono: "🥤", nombre: "Pastrula-Matic", recuerdo: "con tus 30 lynpesos sacaste la foto de perfil compartida, el lector de mente de Luk y el audio sorpresa (y la máquina se atascó, clásico)." },
      { dia: 19, icono: "📼", nombre: "Una nota de voz", recuerdo: "mi voz guardada en un cassette, para cuando me extrañes." },
      { dia: 20, icono: "⏳", nombre: "Cápsula del tiempo", recuerdo: "sellaste la cápsula el 20 a las 8:21 de la mañana. ¿qué escribiste? ni yo lo sé: está cerrada con candado hasta el 20 de diciembre de 2027, así que nos toca esperar juntos." },
      { dia: 21, icono: "🐱", nombre: "El día más largo del año", recuerdo: "hiciste los 10 momentos con nuestros gatitos, armaste el muñeco de nieve y en el frasco dejaste dos deseos: que te pida un abrazo el día que llegue (lo haré) y que te ame siempre (ese ya está concedido)." },
      { dia: 22, icono: "🎨", nombre: "La galería", recuerdo: "armaste mi pixel art en 89 movimientos y le pusiste 5 gotitas de 5 con la crítica “Doki salió igualito”. la crítica más exigente del mundo y me aprobó." },
      { dia: 23, icono: "🧺", nombre: "Tu canasta navideña", recuerdo: "abriste los 8 regalitos de tu canasta, rascaste tu raspadita y apretaste el botón de día malo {sos}. espero que haya sido por chismosa y no por días malos JAJAJ." },
    ],
    carta: {
      para: "Para Rosa,", // ✏️
      // La carta de Nochebuena de Luk (tal cual la escribió)
      mensaje:
        "<p>Hola Rosa, la verdad no se me ocurrió un regalo bueno para poner en este día.. pero aquí estamos!! Quería hacerte algo especial un resumen de todo lo que han sido estos 24 días juntos de alguna manera.</p>" +
        "<p>La verdad esto ha sido un gran desafío para mi, pero como que no me costó demasiado por que tenía ya las bases de algún curso, pero a la vez significa mucho para mí (y espero que para ti tambien) ya que es la primera pagina web que enserio realizo y me esforcé demasiado en que te guste, había visto ejemplos pero no quería que sean solo regalos vacíos ni nada, solo quería transmitirte lo mucho que te quiero y amo a través de cada día con todos los regalos, la verdad me ha encantado hacerte este presente y espero que lo hayas disfrutado tanto como yo, mi chiquilla te deseo una feliz navidad y esta vez no te quedaste espectadora ya JAKJSSKJS, (por que la mitad del calendario fue sin ser novios aun, pero bueno).</p>" +
        "<p>Quiero transmitirte también algo mas, por que la verdad me la pusiste difícil cuando me dijiste que no querías que gastase dinero cuando sabes que por lo largo del calendario ya lo he hecho JAKSJSJ, pero el caso es que para mí eres una persona muy especial en mi vida desde ahora, se que empezamos a ser novios apenas desde hace doce días y puede parecer como apresurado darte un presente de esta magnitud pero en verdad, creo que lo mereces por ser alguien importante para mí y por estar ahí cuando lo necesito en verdad, yo espero con ansias sobre nuestro futuro, ya que de verdad que quiero que estés allí conmigo yyy pues simplemente amándonos con lo mucho o poco que sabemos hacer, desenvolverme de esta manera no es fácil para mí pero lo intento y quiero que tengas en cuenta algo ok, te quiero elegir solo a ti sobre todas las cosas, de verdad que para mi eres mi prioridad y aunque nuestras personalidades como que choquen en ciertos puntos, trataré de ser lo suficiente para ti y pues obvio llevar nuestra relación bonito que nos correspondamos y nos amemos mas con el tiempo, eso es todo, no me queda mas por decirte a parte de que te amo, Rosa, de verdad te quiero (solo para mi) y feliz noche buena (para ti navidad creo JAJAJA) y feliz navidad, eres lo mejor que me ha pasado este año, mi querida cherish &lt;3</p>",
      firma: "— Luk 💗" // ✏️
    }
  }
};
