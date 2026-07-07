# Plan: Cronómetro Pomodoro Brutalista Maximalista

## 1. Visión general

Construir una aplicación web con **React + Vite** de un cronómetro Pomodoro con estética **brutalista maximalista**: tipografía enorme y pesada, colores primarios saturados (rojo, amarillo, azul, negro, blanco), formas geométricas grandes, bordes gruesos negros, sombras duras tipo "stamp", y animaciones exageradas. Todo lo opuesto a un diseño plano.

## 2. Stack tecnológico

- **React 18** + **Vite** (build ultrarrápido)
- **Framer Motion** (transiciones dramáticas entre fases)
- **Canvas API** (partículas de fondo interactivas)
- **Web Audio API** (sonidos procedurales, sin assets externos)
- **CSS puro** con variables y módulos (sin frameworks de UI para mantener control total)
- **localStorage** (persistencia de configuración)

## 3. Estructura de archivos

```
cronometro/
├── PLAN.md
├── README.md
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   ├── global.css
    │   ├── variables.css
    │   └── animations.css
    ├── components/
    │   ├── Timer/
    │   │   ├── Timer.jsx
    │   │   ├── TimerDisplay.jsx
    │   │   ├── ProgressRing.jsx
    │   │   └── TimerControls.jsx
    │   ├── Particles/
    │   │   └── ParticleBackground.jsx
    │   ├── Settings/
    │   │   └── SettingsPanel.jsx
    │   ├── PhaseIndicator/
    │   │   └── PhaseIndicator.jsx
    │   └── effects/
    │       ├── GlitchText.jsx
    │       ├── TypewriterText.jsx
    │       └── StampShadow.jsx
    ├── hooks/
    │   ├── useTimer.js
    │   ├── useLocalStorage.js
    │   └── useAudio.js
    └── utils/
        ├── timeFormat.js
        ├── phases.js
        └── audioGenerator.js
```

## 4. Diseño visual (brutalista maximalista)

### Paleta de colores
- **Trabajo**: rojo brutal `#FF1744` + negro `#000000`
- **Descanso corto**: amarillo eléctrico `#FFEA00` + negro
- **Descanso largo**: azul saturado `#2962FF` + blanco `#FFFFFF`
- **Acentos**: verde ácido `#00E676`, magenta `#FF00FF`

### Tipografía
- **Títulos**: `Archivo Black` o `Anton` (Google Fonts) — peso 900, tamaño hasta 12rem
- **Cronómetro**: `Space Mono` o `JetBrains Mono` en peso 700-900
- **Cuerpo**: `Inter` bold

### Elementos visuales clave
- Bordes negros sólidos de `6-12px`
- Sombras duras tipo "stamp": `8px 8px 0 #000` (sin blur)
- Rotaciones intencionales: `transform: rotate(-2deg)` en tarjetas
- Patrones de fondo: rayas diagonales, puntos, grids tipo cómic
- Capas superpuestas con `z-index` para efecto collage

## 5. Funcionalidades core

### 5.1 Ciclo Pomodoro configurable
- Trabajo: 25 min (default)
- Descanso corto: 5 min
- Descanso largo: 15 min (cada 4 pomodoros)
- Panel de configuración con sliders/inputs para personalizar

### 5.2 Controles
- **INICIAR** / **PAUSAR** / **REINICIAR** / **SALTAR**
- Botones gigantes con efecto "press" (la sombra se hunde al hacer click)

### 5.3 Indicadores de fase
- Barra superior con 4 bloques: ● ● ● ● (pomodoros completados en el ciclo)
- Texto enorme que dice "¡A TRABAJAR!" / "¡DESCANSO!" con efecto glitch

### 5.4 Anillo de progreso SVG
- Círculo de ~400px de diámetro
- Borde grueso de 20px, color de fase
- Contador de porcentaje dentro
- Animación de rotación al cambiar de fase

### 5.5 Sonidos y notificaciones
- Beep procedural con Web Audio API (sin descargar archivos)
- Sonido grave al iniciar trabajo, agudo al terminar
- Notificación del navegador (Notification API) cuando termina una fase
- Opción de silenciar en el panel

## 6. Animaciones

| Animación | Implementación | Trigger |
|---|---|---|
| Partículas de fondo | Canvas, 80-150 partículas que reaccionan al mouse y cambian color por fase | Siempre activa |
| Glitch en texto del título | CSS clip-path animado + `mix-blend-mode` | Cambio de fase, cada 5s |
| Máquina de escribir | Componente que escribe letra por letra con cursor parpadeante | Frases motivacionales |
| Transición de fase | Framer Motion: zoom + rotación + flash de color | Al cambiar trabajo↔descanso |
| Anillo de progreso | SVG `stroke-dashoffset` con `requestAnimationFrame` | Durante el conteo |
| Botón press | `transform: translate(8px, 8px)` quita sombra al `:active` | Click |
| Pulso del cronómetro | `transform: scale()` al llegar a 0 | Últimos 3 segundos |
| Confetti al completar pomodoro | Librería `canvas-confetti` | Al terminar trabajo |
| Shake de pantalla | CSS `keyframe` rotación/traslación brusca | Alarma |
| Texto rotante motivacional | "¡CONCÉNTRATE!" / "¡DESCANSA!" / "¡VAMOS!" | Cada 30s |

## 7. Lógica del temporizador (`useTimer` hook)

```
Estados: 'idle' | 'running' | 'paused' | 'finished'
- Al iniciar: estado = running, guarda timestamp
- onTick (cada 1s usando Date.now() para precisión): calcula elapsed
- onComplete: cambia fase, dispara sonido + notificación + transición
- Al completar 4 pomodoros: descanso largo + reset contador
```

## 8. Persistencia

- `localStorage` guarda: `workDuration`, `shortBreak`, `longBreak`, `pomodorosCompletedToday`, `lastResetDate`
- Al cargar la app, restaura configuración y reset diario automático

## 9. Fases de implementación

### Fase 1 — Esqueleto
1. `npm create vite@latest` con plantilla React
2. Instalar dependencias: `framer-motion`, `canvas-confetti`
3. Crear estructura de carpetas
4. Configurar `vite.config.js` y `index.html` con fuentes

### Fase 2 — Estilos base
1. `variables.css` con paleta brutalista
2. `global.css` con reset y tipografías
3. `animations.css` con keyframes reutilizables
4. Layout principal en `App.jsx`

### Fase 3 — Lógica del timer
1. `useTimer` hook con máquina de estados
2. `phases.js` con configuración
3. `useLocalStorage` hook
4. Componentes `Timer`, `TimerDisplay`, `TimerControls`

### Fase 4 — Anillo de progreso
1. SVG con `stroke-dasharray` animado
2. Color dinámico según fase
3. Texto del countdown en el centro

### Fase 5 — Sonidos
1. `audioGenerator.js` con Web Audio API
2. `useAudio` hook
3. Integración en transiciones de fase

### Fase 6 — Partículas
1. `ParticleBackground.jsx` con Canvas
2. Partículas que reaccionan al mouse
3. Cambio de paleta según fase

### Fase 7 — Efectos de texto
1. `GlitchText.jsx` con CSS clip-path
2. `TypewriterText.jsx` con efecto máquina de escribir
3. Integrar en títulos y mensajes motivacionales

### Fase 8 — Configuración y notificaciones
1. `SettingsPanel.jsx` con sliders
2. Notification API requestPermission
3. Persistencia de preferencias

### Fase 9 — Transiciones y confetti
1. Framer Motion para cambio de fase
2. canvas-confetti al completar pomodoro
3. Pulso y shake en últimos segundos

### Fase 10 — Pulido final
1. Responsive básico
2. Accesibilidad (contraste AAA, `prefers-reduced-motion`)
3. README con instrucciones

**Tiempo total estimado: ~5-6 horas**

## 10. Criterios de éxito

- El cronómetro cuenta regresivamente con precisión (±1s)
- Cambia automáticamente entre trabajo y descanso
- Suena y notifica al cambiar fase
- Configuración persiste tras cerrar el navegador
- Visualmente: ningún elemento es plano, todo tiene borde grueso, sombra dura o color saturado
- Las animaciones se sienten "exageradas" y nunca suaves/discretas
- Funciona offline (sin dependencias de CDN en runtime)
