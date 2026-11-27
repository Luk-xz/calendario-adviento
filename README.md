# 🎄 Calendario de Adviento

Página web tipo calendario de adviento (1 al 24 de diciembre). Cada casilla se desbloquea
**a las 7:00 a.m. hora Perú** de su día. Si se intenta abrir antes, aparece un mensaje emergente
chistoso con la cuenta regresiva en vivo. Las casillas **12 y 24** son especiales (doradas).

Hecha solo con **HTML, CSS y JavaScript** (sin dependencias). Funciona en PC, tablet y celular
(Android e iOS).

## Estructura

```
├── index.html             # Estructura: header, hero, cómo funciona, nota, calendario, footer
├── manifest.webmanifest   # Ícono al "agregar a inicio" en Android
├── css/
│   └── styles.css         # Paleta 60-30-10, diseño responsivo y animaciones
├── js/
│   ├── config.js          # Fecha, hora, frases del header y mensajes chistosos
│   ├── regalos.js         # Contenido de cada casilla (1 al 24)
│   └── app.js             # Lógica: desbloqueo, modal, cuenta regresiva, efectos
└── assets/
    ├── logo.svg           # Logo: calendario con corazón camelia (pestaña del navegador)
    └── icons/             # Versiones PNG del logo (iPhone, Android, favicon)
```

```

##  Paleta 60 · 30 · 10

| %    | Color                       | Hex       | Uso                                  |
| ---- | --------------------------- | --------- | ------------------------------------ |
| 60 % | Pétalo de camelia blanca    | `#FFF7F5` | Fondos generales                     |
| 30 % | Lavanda pastel              | `#D9CCF2` | Header, banda de la nota, footer     |
| 10 % | Camelia rosa                | `#DE5B7B` | Botones, logo, detalles y acentos    |

Casillas: rojos pastel (`#F2A0AB`, `#E78494`, `#F8C3C0`), verdes pastel (`#A6D8B9`, `#86C59E`,
`#C6E8CF`) y dorado (`#F2C94C`) para los días especiales.

## Publicarla

Al ser una página estática, se puede subir gratis a **GitHub Pages**, **Netlify** o **Vercel**
sin configuración extra.

> Nota: como todo vive en el navegador, alguien que sepa abrir el código fuente podría leer
> `regalos.js` antes de tiempo. Para un regalo está perfecto; solo tenlo en cuenta.

## Commits

El historial usa [Conventional Commits](https://www.conventionalcommits.org/es/):
`feat`, `fix`, `style`, `docs`, `chore`, `refactor`…
