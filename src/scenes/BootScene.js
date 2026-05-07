import Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload() {
    // Loading bar
    const w = this.cameras.main.width;
    const h = this.cameras.main.height;
    const bar = this.add.graphics();
    const box = this.add.graphics();
    box.fillStyle(0x222222, 0.8);
    box.fillRect(w/2 - 120, h/2 - 15, 240, 30);

    this.load.on('progress', (v) => {
      bar.clear();
      bar.fillStyle(0xDC2626, 1);
      bar.fillRect(w/2 - 116, h/2 - 11, 232 * v, 22);
    });

    this.load.on('complete', () => { bar.destroy(); box.destroy(); });

    // ── GENERATE PLACEHOLDER ASSETS ──
    // We generate textures programmatically until real assets are added
    this.generatePlaceholderAssets();
  }

  generatePlaceholderAssets() {
    const g = this.make.graphics({ add: false });

    // ── TILESET (16x16 tiles, 8 columns, 4 rows = 32 tiles) ──
    g.clear();
    const tileColors = [
      0x2d5a1a, 0x8a7a5a, 0x3a3a4a, 0x1a4a10,  // grass, path, building, tree
      0x1a3a6a, 0x2a2a30, 0x5a5a60, 0x4a3a2a   // water, road, sidewalk, dirt
    ];
    for (let i = 0; i < 32; i++) {
      const col = i % 8, row = Math.floor(i / 8);
      g.fillStyle(tileColors[i % tileColors.length], 1);
      g.fillRect(col * 16, row * 16, 16, 16);
      // Add texture detail
      g.fillStyle(0x000000, 0.1);
      for (let d = 0; d < 3; d++) {
        g.fillRect(col * 16 + Math.random() * 14, row * 16 + Math.random() * 14, 2, 2);
      }
    }
    g.generateTexture('tileset', 128, 64);

    // ── PLAYER SPRITESHEET (4 directions × 4 frames = 16 frames, each 32x32) ──
    g.clear();
    const dirs = ['down', 'left', 'right', 'up'];
    for (let d = 0; d < 4; d++) {
      for (let f = 0; f < 4; f++) {
        const x = f * 32, y = d * 32;
        // Body
        g.fillStyle(0x1a1a2e, 1);
        g.fillRect(x + 10, y + 12, 12, 12);
        // Head
        g.fillStyle(0xc4956a, 1);
        g.fillRect(x + 11, y + 4, 10, 10);
        // Hair
        g.fillStyle(0x2d1b00, 1);
        g.fillRect(x + 11, y + 3, 10, 4);
        // Legs (animated)
        g.fillStyle(0x2a2a4e, 1);
        const legOff = f % 2 === 0 ? 0 : 2;
        g.fillRect(x + 11 + legOff, y + 24, 4, 6);
        g.fillRect(x + 17 - legOff, y + 24, 4, 6);
        // Eyes (front only)
        if (d === 0) {
          g.fillStyle(0xffffff, 1);
          g.fillRect(x + 13, y + 8, 3, 3);
          g.fillRect(x + 18, y + 8, 3, 3);
          g.fillStyle(0x000000, 1);
          g.fillRect(x + 14, y + 9, 2, 2);
          g.fillRect(x + 19, y + 9, 2, 2);
        }
      }
    }
    g.generateTexture('player', 128, 128);

    // ── POLICE SPRITESHEET (same layout) ──
    g.clear();
    for (let d = 0; d < 4; d++) {
      for (let f = 0; f < 4; f++) {
        const x = f * 32, y = d * 32;
        // Body (green uniform)
        g.fillStyle(0x1a3a1a, 1);
        g.fillRect(x + 10, y + 12, 12, 12);
        // Badge
        g.fillStyle(0xD4A017, 1);
        g.fillRect(x + 18, y + 14, 3, 3);
        // Head
        g.fillStyle(0xc4956a, 1);
        g.fillRect(x + 11, y + 4, 10, 10);
        // Cap
        g.fillStyle(0x1a2a1a, 1);
        g.fillRect(x + 10, y + 2, 12, 5);
        // Legs
        g.fillStyle(0x1a2a1a, 1);
        const legOff = f % 2 === 0 ? 0 : 2;
        g.fillRect(x + 11 + legOff, y + 24, 4, 6);
        g.fillRect(x + 17 - legOff, y + 24, 4, 6);
        // Eyes (front)
        if (d === 0) {
          g.fillStyle(0xffffff, 1);
          g.fillRect(x + 13, y + 8, 3, 3);
          g.fillRect(x + 18, y + 8, 3, 3);
        }
      }
    }
    g.generateTexture('policia', 128, 128);

    // ── BATTLE PORTRAITS (128x128) ──
    // Player (back view)
    g.clear();
    g.fillStyle(0x1a1a2e, 1);
    g.fillRect(30, 30, 68, 70);
    g.fillStyle(0xc4956a, 1);
    g.fillRect(38, 10, 52, 40);
    g.fillStyle(0x2d1b00, 1);
    g.fillRect(38, 5, 52, 20);
    g.fillStyle(0x2a2a4e, 1);
    g.fillRect(36, 100, 24, 28);
    g.fillRect(68, 100, 24, 28);
    g.generateTexture('battle-player', 128, 128);

    // Cop (front view)
    g.clear();
    g.fillStyle(0x1a3a1a, 1);
    g.fillRect(30, 35, 68, 65);
    g.fillStyle(0xD4A017, 1);
    g.fillRect(78, 42, 10, 10);
    g.fillStyle(0xc4956a, 1);
    g.fillRect(38, 10, 52, 40);
    g.fillStyle(0x1a2a1a, 1);
    g.fillRect(34, 2, 60, 18);
    g.fillStyle(0xffffff, 1);
    g.fillRect(48, 25, 10, 8);
    g.fillRect(70, 25, 10, 8);
    g.fillStyle(0x111111, 1);
    g.fillRect(51, 28, 5, 5);
    g.fillRect(73, 28, 5, 5);
    g.fillStyle(0x1a2a1a, 1);
    g.fillRect(36, 100, 24, 28);
    g.fillRect(68, 100, 24, 28);
    g.generateTexture('battle-policia', 128, 128);

    // ── UI ELEMENTS ──
    // Dialogue box
    g.clear();
    g.fillStyle(0x111111, 1);
    g.fillRoundedRect(0, 0, 460, 80, 6);
    g.lineStyle(2, 0xffffff, 1);
    g.strokeRoundedRect(0, 0, 460, 80, 6);
    g.lineStyle(1, 0x666666, 1);
    g.strokeRoundedRect(2, 2, 456, 76, 5);
    g.generateTexture('dialogue-box', 460, 80);

    // Battle frame
    g.clear();
    g.fillStyle(0x111111, 0.9);
    g.fillRoundedRect(0, 0, 220, 56, 4);
    g.lineStyle(2, 0x555555, 1);
    g.strokeRoundedRect(0, 0, 220, 56, 4);
    g.generateTexture('battle-frame', 220, 56);

    // HP bar background
    g.clear();
    g.fillStyle(0x333333, 1);
    g.fillRect(0, 0, 196, 8);
    g.lineStyle(1, 0x888888, 1);
    g.strokeRect(0, 0, 196, 8);
    g.generateTexture('hp-bar-bg', 196, 8);

    // Police car (top-down, 48x24)
    g.clear();
    g.fillStyle(0x1a4a1a, 1);
    g.fillRoundedRect(4, 2, 40, 20, 3);
    g.fillStyle(0x111115, 0.8);
    g.fillRect(12, 4, 24, 10);
    g.fillStyle(0xff0000, 1);
    g.fillRect(14, 2, 6, 3);
    g.fillStyle(0x0044ff, 1);
    g.fillRect(28, 2, 6, 3);
    g.fillStyle(0x111111, 1);
    [2, 38].forEach(x => { [4, 16].forEach(y => {
      g.fillCircle(x + 4, y + 4, 3);
    })});
    g.generateTexture('police-car', 48, 24);

    g.destroy();
  }

  create() {
    // Add spritesheet frame data to generated textures
    // player and policia are 128x128 textures with 32x32 frames (4 cols × 4 rows)
    ['player', 'policia'].forEach(key => {
      const tex = this.textures.get(key);
      const src = tex.source[0];
      // Remove the default __BASE frame data and add numbered frames
      let frameIndex = 0;
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
          tex.add(frameIndex, 0, col * 32, row * 32, 32, 32);
          frameIndex++;
        }
      }
    });

    // Create sprite animations
    this.anims.create({
      key: 'player-walk-down',
      frames: this.anims.generateFrameNumbers('player', { start: 0, end: 3 }),
      frameRate: 8, repeat: -1
    });
    this.anims.create({
      key: 'player-walk-left',
      frames: this.anims.generateFrameNumbers('player', { start: 4, end: 7 }),
      frameRate: 8, repeat: -1
    });
    this.anims.create({
      key: 'player-walk-right',
      frames: this.anims.generateFrameNumbers('player', { start: 8, end: 11 }),
      frameRate: 8, repeat: -1
    });
    this.anims.create({
      key: 'player-walk-up',
      frames: this.anims.generateFrameNumbers('player', { start: 12, end: 15 }),
      frameRate: 8, repeat: -1
    });

    // Same for police
    ['down', 'left', 'right', 'up'].forEach((dir, d) => {
      this.anims.create({
        key: `policia-walk-${dir}`,
        frames: this.anims.generateFrameNumbers('policia', { start: d * 4, end: d * 4 + 3 }),
        frameRate: 6, repeat: -1
      });
    });

    this.scene.start('Title');
  }
}

