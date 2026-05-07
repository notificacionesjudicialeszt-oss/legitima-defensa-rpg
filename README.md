# 🎮 Legítima Defensa RPG

> Simulador RPG estilo Pokémon para aprender defensa legal de armas traumáticas (DML) en Colombia.

![Phaser 3](https://img.shields.io/badge/Phaser-3.x-blue)
![Vite](https://img.shields.io/badge/Vite-5.x-purple)
![License](https://img.shields.io/badge/License-MIT-green)

## ¿Qué es?

Un juego de rol por turnos donde el jugador enfrenta un procedimiento policial y debe defender sus derechos usando conocimiento legal real. Basado en:

- **Ley 2197 de 2022** — Régimen de DML en Colombia
- **Sentencia C-014/2023** — Corte Constitucional
- **Tribunal Superior de Bogotá** (Nov 2023)
- **Juzgado de Cartago** (Sep 2023)
- **Juzgado de Popayán** (Oct 2024)

## Características

| Feature | Descripción |
|---------|-------------|
| 🗺️ **Overworld** | Mapa top-down con tiles, edificios, calles |
| ⚔️ **Combate por turnos** | Estilo Pokémon: argumentos legales como ataques |
| 📊 **Sistema de stats** | Credibilidad (HP), Estrés del policía, Escalamiento |
| 🎓 **Tutorial** | Prof. Álvaro explica todas las mecánicas |
| 🌳 **69 nodos** | Árbol de decisiones con 5 ramas legales |
| 🏆 **4 endings** | Victoria Total, Administrativa, Decomiso, Judicialización |
| 🚫 **Sin respuestas obvias** | El jugador debe pensar — no hay etiquetas de respuesta |

## Tech Stack

- **Phaser 3** — Motor de juego 2D
- **Vite** — Build tool
- **Vanilla JS** — Sin frameworks adicionales

## Instalación

```bash
git clone https://github.com/notificacionesjudicialeszt-oss/legitima-defensa-rpg.git
cd legitima-defensa-rpg
npm install
npm run dev
```

## Estructura

```
src/
├── main.js                 # Phaser config
├── data/
│   └── gdd-nodes.js        # 69 nodos del GDD
├── systems/
│   └── GameState.js         # Estado central (save/load)
└── scenes/
    ├── BootScene.js         # Assets placeholder
    ├── TitleScene.js        # Pantalla título
    ├── TutorialScene.js     # Prof. Álvaro (17 diálogos)
    ├── OverworldScene.js    # Mapa + movimiento + NPC
    ├── BattleScene.js       # Combate por turnos
    └── EndingScene.js       # 4 finales + stats
```

## Controles

| Tecla | Acción |
|-------|--------|
| ← ↑ → ↓ / WASD | Mover en overworld |
| A / B / C | Seleccionar opción en combate |
| ESPACIO / ENTER | Avanzar diálogo / Continuar |

## Roadmap

- [ ] Assets profesionales (LimeZu tilesets)
- [ ] Mapas diseñados en Tiled
- [ ] Música chiptune + SFX
- [ ] Múltiples mapas (estación, juzgado)
- [ ] Mobile touch controls
- [ ] Save/Load con localStorage

## Créditos

**Zona Traumática** — Defensa legal de armas traumáticas en Colombia
- WhatsApp: [+57 301 398 1979](https://wa.me/573013981979)
- Motor GDD v1.0 — 69 Nodos × 5 Ramas × 6 Tácticas

## Licencia

MIT
