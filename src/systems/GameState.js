// ═══ GAME STATE MANAGER ═══
// Central state for the entire RPG

const ESC_ORDER = ['CALLE', 'PATRULLA', 'ESTACION', 'URI'];

class GameState {
  constructor() {
    this.reset();
  }

  reset() {
    this.credibilidad = 50;
    this.estres_policia = 20;
    this.grabando = false;
    this.nivel_escalamiento = 'CALLE';
    this.rama = null;
    this.currentNodeId = null;
    this.nodesVisited = 0;
    this.visitedNodes = [];
    this.ending = null;
    this.playerName = 'CIUDADANO';
    this.tutorialComplete = false;
    this.battleWon = false;
  }

  escalate(level) {
    const current = ESC_ORDER.indexOf(this.nivel_escalamiento);
    const next = ESC_ORDER.indexOf(level);
    if (next > current) this.nivel_escalamiento = level;
  }

  applyEffects(fx) {
    if (!fx) return { credDelta: 0, stressDelta: 0 };
    const oldC = this.credibilidad;
    const oldS = this.estres_policia;

    if (fx.credibilidad !== undefined) {
      this.credibilidad = Math.max(0, Math.min(100, this.credibilidad + fx.credibilidad));
    }
    if (fx.estres_policia !== undefined) {
      this.estres_policia = Math.max(0, Math.min(100, this.estres_policia + fx.estres_policia));
    }
    if (fx.grabando !== undefined) this.grabando = fx.grabando;
    if (fx.escalamiento) this.escalate(fx.escalamiento);

    return {
      credDelta: this.credibilidad - oldC,
      stressDelta: this.estres_policia - oldS
    };
  }

  checkEnding() {
    if (this.credibilidad >= 80 && this.estres_policia >= 70) return 'EXIT_WIN';
    if (this.credibilidad <= 0) return 'GAME_OVER_DECOMISO';
    return null;
  }

  save() {
    localStorage.setItem('rpg_save', JSON.stringify({
      credibilidad: this.credibilidad,
      estres_policia: this.estres_policia,
      grabando: this.grabando,
      nivel_escalamiento: this.nivel_escalamiento,
      rama: this.rama,
      currentNodeId: this.currentNodeId,
      nodesVisited: this.nodesVisited,
      visitedNodes: this.visitedNodes,
      tutorialComplete: this.tutorialComplete
    }));
  }

  load() {
    const data = localStorage.getItem('rpg_save');
    if (data) {
      Object.assign(this, JSON.parse(data));
      return true;
    }
    return false;
  }
}

export default new GameState();
