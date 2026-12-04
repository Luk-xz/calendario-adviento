# 🎄 Calendario de Adviento

> Un calendario de adviento web, diseñado y desarrollado como regalo personal para una persona especial durante diciembre de 2026.

## Descripción

**Calendario de Adviento** es una página web interactiva que reinterpreta la tradición de contar
los días hasta Navidad. Del **1 al 24 de diciembre**, cada mañana se habilita una nueva casilla
con una sorpresa distinta, pensada y preparada a mano para quien la recibe.

El proyecto busca que la experiencia se sienta cercana y divertida: cada casilla se desbloquea
a su hora exacta, los intentos de adelantarse tienen su propia respuesta, y algunas casillas
especiales guardan los momentos más importantes del mes.

> Para no arruinar la sorpresa, este documento describe **cómo funciona** el proyecto, pero
> no **qué contiene** cada día.

## Características

- **Desbloqueo por fecha y hora**: cada casilla se abre a las **7:00 a.m. hora de Perú (UTC-5)**
  de su día, sin importar la zona horaria del dispositivo.
- **Cuenta regresiva en vivo** para la próxima sorpresa y mensajes emergentes distintos cuando
  se intenta abrir una casilla antes de tiempo.
- **Casillas especiales** (12 y 24) destacadas en dorado, con el 24 al centro del tablero.
- **Sorpresas interactivas modulares**: cada día puede tener su propia experiencia, cargada desde
  un módulo independiente.
- **Progreso compartido**: las casillas abiertas y el avance de cada sorpresa se guardan en el
  servidor (Netlify Functions + Netlify Blobs), así que valen para cualquier dispositivo; lo que
  ya se completó no se puede repetir. Sin conexión, la página sigue funcionando con una copia local.
- **Diseño adaptable** para computadora, tablet y celular (Android e iOS).
- **Accesibilidad**: navegación con teclado, foco controlado en las ventanas emergentes y
  respeto por la preferencia de "reducir movimiento".
- **Modo de prueba** para revisar todas las casillas durante el desarrollo sin esperar a su fecha.

## Tecnologías

- **HTML5**, **CSS3** y **JavaScript** (ES6+), sin frameworks ni dependencias externas.
- Tipografías de Google Fonts (Quicksand y Dancing Script).
- Gráficos en **SVG** y animaciones con CSS.
- **Netlify Functions** y **Netlify Blobs** para el progreso compartido, con `localStorage` como copia local.
- Publicación en Netlify.

## Diseño visual

La interfaz sigue la regla de color **60 · 30 · 10**, inspirada en flores de camelia y lavanda:

| Proporción | Color                    | Hex       | Uso                               |
| ---------- | ------------------------ | --------- | --------------------------------- |
| 60 %       | Pétalo de camelia blanca | `#FFF7F5` | Fondos generales                  |
| 30 %       | Lavanda pastel           | `#D9CCF2` | Encabezado, secciones y pie       |
| 10 %       | Camelia rosa             | `#DE5B7B` | Botones, logo y acentos           |

Las casillas alternan **rojos y verdes pastel**, y las especiales usan **dorado** (`#F2C94C`).
Cada casilla tiene un tamaño distinto para que el tablero se sienta más vivo. Las animaciones
tienen un estilo caricaturesco y ligero.

## Estructura del proyecto

```
├── index.html             # Página: encabezado, presentación, nota, calendario y pie
├── manifest.webmanifest   # Ícono para "agregar a la pantalla de inicio"
├── netlify.toml           # Configuración de publicación en Netlify
├── package.json           # Dependencia de la función de Netlify
├── netlify/functions/
│   └── estado.mjs         # Función que guarda y devuelve el progreso compartido
├── css/
│   └── styles.css         # Estilos, paleta, diseño adaptable y animaciones
├── js/
│   ├── config.js          # Fechas, hora de desbloqueo, textos del encabezado y avisos
│   ├── regalos.js         # Contenido de cada casilla (1 al 24)
│   ├── app.js             # Lógica principal: desbloqueo, ventanas, cuentas regresivas
│   └── dias/              # Un módulo por cada sorpresa interactiva
└── assets/
    ├── logo.svg           # Logo: calendario con corazón color camelia
    ├── icons/             # Íconos para navegador, iPhone y Android
    └── regalos/           # Imágenes y audios de cada día
```

## Cómo verlo en local

No necesita instalación ni servidor: basta con abrir `index.html` en el navegador.

Mientras se desarrolla, en la computadora se puede simular una fecha agregando al final de la
dirección `?simular=2026-12-12T07:00`, o reiniciar el progreso guardado con `?reiniciar`.

## Publicación

El sitio se publica en **Netlify** conectado al repositorio: cada cambio en `main` se publica
solo, incluida la función del progreso compartido. Abierto en local, todo funciona igual, pero
el progreso queda solo en ese navegador.

## Convenciones

El historial de cambios sigue [Conventional Commits](https://www.conventionalcommits.org/es/)
(`feat`, `fix`, `style`, `docs`, `chore`, `refactor`…), con un commit por cada día del calendario.

## Autor

Proyecto diseñado y desarrollado por **[Luk-xz](https://github.com/Luk-xz)**.
