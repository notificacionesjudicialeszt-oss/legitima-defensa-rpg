import Phaser from 'phaser';

export default class TitleScene extends Phaser.Scene {
  constructor() {
    super('Title');
  }

  create() {
    const w = this.cameras.main.width;
    const h = this.cameras.main.height;

    // Scanlines effect
    for (let y = 0; y < h; y += 3) {
      this.add.rectangle(w/2, y, w, 1, 0xffffff, 0.02);
    }

    // Title
    this.add.text(w/2, 80, 'LEGITIMA', {
      fontSize: '32px', fontFamily: 'monospace', color: '#DC2626', fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(w/2, 115, 'DEFENSA', {
      fontSize: '36px', fontFamily: 'monospace', color: '#D4A017', fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(w/2, 145, 'ZONA TRAUMATICA RPG', {
      fontSize: '10px', fontFamily: 'monospace', color: '#555'
    }).setOrigin(0.5);

    this.add.text(w/2, 165, 'Motor GDD v1.0 — 69 Nodos', {
      fontSize: '8px', fontFamily: 'monospace', color: '#333'
    }).setOrigin(0.5);

    // Blinking prompt
    const prompt = this.add.text(w/2, 230, 'PRESIONA ENTER', {
      fontSize: '12px', fontFamily: 'monospace', color: '#fff'
    }).setOrigin(0.5);

    this.tweens.add({
      targets: prompt, alpha: 0, duration: 500, yoyo: true, repeat: -1
    });

    // Menu options
    const menuY = 195;
    this.add.text(w/2, menuY, '> NUEVA PARTIDA', {
      fontSize: '10px', fontFamily: 'monospace', color: '#fff'
    }).setOrigin(0.5);

    // Input
    this.input.keyboard.on('keydown-ENTER', () => this.startGame());
    this.input.keyboard.on('keydown-SPACE', () => this.startGame());
    this.input.on('pointerdown', () => this.startGame());
  }

  startGame() {
    this.cameras.main.fadeOut(500, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('Tutorial');
    });
  }
}
