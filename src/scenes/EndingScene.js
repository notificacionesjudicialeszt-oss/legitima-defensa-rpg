import Phaser from 'phaser';
import gameState from '../systems/GameState.js';

const ENDINGS = {
  EXIT_WIN: { title: 'VICTORIA TOTAL', color: '#22C55E', desc: 'El policia desistio. Tu DML se queda contigo.' },
  EXIT_ADMIN: { title: 'VICTORIA ADMINISTRATIVA', color: '#D4A017', desc: 'Comparendo a lo maximo. Tu DML se queda.' },
  GAME_OVER_DECOMISO: { title: 'DECOMISO', color: '#DC2626', desc: 'Tu arma fue incautada. Tienes 4 acciones legales disponibles.' },
  GAME_OVER_URI: { title: 'JUDICIALIZACION', color: '#9333EA', desc: 'Llevado a la URI. Necesitas abogado de inmediato.' }
};

export default class EndingScene extends Phaser.Scene {
  constructor() {
    super('Ending');
  }

  create() {
    this.cameras.main.fadeIn(600);
    const w = this.cameras.main.width;
    const h = this.cameras.main.height;
    const e = ENDINGS[gameState.ending] || ENDINGS.GAME_OVER_DECOMISO;

    this.add.rectangle(w/2, h/2, w, h, 0x0a0a12);

    // Scanlines
    for (let y = 0; y < h; y += 3) {
      this.add.rectangle(w/2, y, w, 1, 0xffffff, 0.015);
    }

    // Title
    this.add.text(w/2, 70, e.title, {
      fontSize: '24px', fontFamily: 'monospace', color: e.color, fontStyle: 'bold'
    }).setOrigin(0.5);

    // Description
    this.add.text(w/2, 100, e.desc, {
      fontSize: '10px', fontFamily: 'monospace', color: '#aaa',
      wordWrap: { width: 400 }
    }).setOrigin(0.5);

    // Stats
    const stats = [
      `Credibilidad: ${gameState.credibilidad}/100`,
      `Estres Policia: ${gameState.estres_policia}/100`,
      `Nodos visitados: ${gameState.nodesVisited}`,
      `Escalamiento: ${gameState.nivel_escalamiento}`,
      `Grabacion: ${gameState.grabando ? 'ACTIVA' : 'INACTIVA'}`,
      `Rama: ${gameState.rama || 'N/A'}`
    ];
    stats.forEach((s, i) => {
      this.add.text(w/2, 130 + i * 14, s, {
        fontSize: '8px', fontFamily: 'monospace', color: '#666'
      }).setOrigin(0.5);
    });

    // CTA
    this.add.text(w/2, 240, 'Protege tu arma legalmente:', {
      fontSize: '9px', fontFamily: 'monospace', color: '#D4A017'
    }).setOrigin(0.5);

    this.add.text(w/2, 256, 'wa.me/573013981979', {
      fontSize: '8px', fontFamily: 'monospace', color: '#22C55E'
    }).setOrigin(0.5);

    // Restart prompt
    const restart = this.add.text(w/2, 290, 'PRESIONA ENTER PARA REINICIAR', {
      fontSize: '10px', fontFamily: 'monospace', color: '#fff'
    }).setOrigin(0.5);

    this.tweens.add({
      targets: restart, alpha: 0, duration: 500, yoyo: true, repeat: -1
    });

    this.input.keyboard.on('keydown-ENTER', () => this.restartGame());
    this.input.keyboard.on('keydown-SPACE', () => this.restartGame());
    this.input.on('pointerdown', () => this.restartGame());
  }

  restartGame() {
    gameState.reset();
    this.cameras.main.fadeOut(400, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('Title');
    });
  }
}
