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
   ===================================================================== */
window.REGALOS = {
  /* Día 1 · Matchs (js/dias/dia-01-matchs.js)
     Primero elige un match de Roblox, luego uno de perfil. */
  1: {
    tipo: "matches",
    titulo: "Día 1 · Nuestros matchs 💞",
    roblox: {
      titulo: "Matchs de Roblox",
      mensaje: "<p>Elgie un match de roblox para ponernoslo, encontre estos, pero avisame sino para seguir buscando otros mas.</p>",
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
      mensaje: "<p>Elige uno de los matchs para ponernos en discord o en donde tu quieras amor.</p>",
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
      mensaje: "<p>Mandame una captura de que escogiste para ponernos los matchs o si quieres buscamos otros JSJKJS</p>"
    }
  },
  /* Día 2 · Canción en vinilo (js/dias/dia-02-vinilo.js) */
  2: {
    tipo: "vinilo",
    titulo: "Día 2 · Una canción para ti 🎶",
    cancion: {
      titulo: "YEBBA'S HEARTBREAK",
      artista: "YEBBA",
      audio: "assets/regalos/dia-02/heartbreak.aac", // archivo de la canción
      portada: ""                                   // ✏️ opcional: imagen redonda del centro del disco
    },
    // ✏️ Letra sincronizada: [segundo en el que aparece la línea, "texto de la línea"]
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
    ],
    mensaje: "<p>Me gustó esta canción, me acuerdo que la pusiste en tus historias hace algunas semanas, pero me hizo recordar tanto a ti que no me la saqué de la cabeza ok, de verdad solo quiero construir algo contigo, quiero que lo sepas, con estos presentes que te estoy dando y los que siguen, de verdad que te volviste alguien importante para mi vida y necesitaba expresartelo de alguna manera amor JDAKSJ, pastrulaaaa.</p>"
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
      mensaje: "<p>✏️ Mensaje de felicitaciones por ganar el quiz.</p>",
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
    mensaje: "<p>Ya por fin, aca lo tienes despues de 1 semana amor : v</p>",
    // ✏️ Agrega o quita anécdotas libremente
    anecdotas: [
      { titulo: "Anécdota 1", texto: "<p>El pastrulo este me la pasa mordiendome todo el rato y ya me canse de eso :'v, parece una rata pero igual no se por qué es así si nada le hago ok</p>" },
      { titulo: "Anécdota 2", texto: "<p>Es demasiado juguetón y tiene mucha mucha energía JDAKJDAJ de verdad que a veces es odioso y si, puede ser por que esta pequeño aun pero igual es demasiado molestoso como para aguantarlo al gay este, creo que se la agarra mas conmigo, nose</p>" },
      { titulo: "Anécdota 3", texto: "<p>Para ser pequeño tiene una barba bien maciza :v, aunque no se si se note pero se ve un poco, parece viejito cuando en verdad seguro que tiene como 5 meses o algo asi, pero se ve demasiado viejo para su tamaño JDAKDJSJ, ademas de que le ladra a todo mundo, no se fia de nadie este kbron</p>" }
    ]
  },
  5: {
    titulo: "Día 5",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 5.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  6: {
    titulo: "Día 6",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 6.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  7: {
    titulo: "Día 7",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 7.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  8: {
    titulo: "Día 8",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 8.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  9: {
    titulo: "Día 9",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 9.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  10: {
    titulo: "Día 10",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 10.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  11: {
    titulo: "Día 11",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 11.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  12: {
    titulo: "Día 12 · ¡Regalo especial! ✨",
    mensaje: "<p>✏️ Escribe aquí el regalo ESPECIAL del día 12.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  13: {
    titulo: "Día 13",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 13.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  14: {
    titulo: "Día 14",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 14.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  15: {
    titulo: "Día 15",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 15.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  16: {
    titulo: "Día 16",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 16.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  17: {
    titulo: "Día 17",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 17.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  18: {
    titulo: "Día 18",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 18.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  19: {
    titulo: "Día 19",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 19.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  20: {
    titulo: "Día 20",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 20.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  21: {
    titulo: "Día 21",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 21.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  22: {
    titulo: "Día 22",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 22.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  23: {
    titulo: "Día 23",
    mensaje: "<p>✏️ Escribe aquí el regalo del día 23.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  },
  24: {
    titulo: "Día 24 · ¡Feliz Nochebuena! 🌟",
    mensaje: "<p>✏️ Escribe aquí el regalo ESPECIAL del día 24.</p>",
    imagen: "",
    enlace: "",
    textoEnlace: ""
  }
};
