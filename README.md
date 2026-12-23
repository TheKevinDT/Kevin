# Kevin

Página web hecha con HTML, CSS y JavaScript puro (sin frameworks).

## Estructura del proyecto

```
Kevin/
├── index.html          # Página principal
├── css/
│   ├── styles.css      # Estilos principales
│   └── responsive.css  # Media queries (responsive)
├── js/
│   └── main.js         # Scripts JavaScript
├── juego/              # 🎮 Mazmorra Infinita (juego incremental)
│   ├── index.html      # Página del juego
│   ├── styles.css      # Estilos del juego
│   └── game.js         # Lógica del juego
└── assets/
    ├── images/         # Imágenes
    ├── fonts/          # Fuentes
    └── icons/          # Íconos y favicon
```

## 🎮 Mazmorra Infinita

Juego incremental en HTML/CSS/JS puro, integrado en la sección "Juego" de la
página. El primer jefe llega entre 5 y 10 minutos de juego. El progreso se
guarda automáticamente en el navegador (`localStorage`).

## Cómo verlo

Simplemente abre `index.html` en el navegador, o sirve el proyecto con:

```bash
npx serve .
# o
python -m http.server 8000
```

## Tecnologías

- HTML5
- CSS3 (con variables y media queries)
- JavaScript (vanilla)
