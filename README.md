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

### Sistema de botín y equipamiento

- Los monstruos tienen un **12% de probabilidad** de soltar equipo; los jefes
  siempre sueltan algo (cada 10 pisos).
- **6 rarezas con colores estilo Fortnite** (común → mítico), 5 objetos por
  rareza, cada uno con potenciadores pasivos (+daño, +oro, +crítico...).
- **11 ranuras** con forma de cuerpo: cabeza, torso, cuello, brazos, manos
  (anillos), piernas, arma principal, arma secundaria y poción.
- **Conjuntos**: al equipar todas las piezas de un conjunto se activa un
  super potenciador extra (Piel del Oso, Gremio del Ladrón, Verdugo,
  Alquimista, Derecho del Rey).
- **Inventario de 32 celdas** (8×4): si se llena, el botín nuevo se vende
  automáticamente por oro.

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
