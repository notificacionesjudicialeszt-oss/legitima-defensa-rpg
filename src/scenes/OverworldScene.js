import Phaser from 'phaser';
import gameState from '../systems/GameState.js';

// Tile map: 0=grass, 1=path, 2=building(solid), 3=tree(solid), 4=water(solid), 5=road, 6=sidewalk
const MAP_DATA = [
  [3,3,3,3,3,3,3,3,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
  [3,0,0,0,0,0,0,3,4,4,4,4,3,0,0,0,0,0,0,0,2,2,2,2,0,0,0,0,0,0,0,3,0,0,0,0,0,0,0,3],
  [3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3],
  [3,0,0,2,2,2,0,0,0,0,0,0,0,0,2,2,2,2,0,0,6,6,6,6,0,0,2,2,2,2,0,0,0,2,2,2,2,0,0,3],
  [3,0,0,2,2,2,0,0,0,0,0,0,0,0,2,2,2,2,0,0,6,6,6,6,0,0,2,2,2,2,0,0,0,2,2,2,2,0,0,3],
  [3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,6,6,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,6,6,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6],
  [5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],
  [5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],
  [5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],
  [6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,6,6,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,6,6,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3],
  [3,0,0,2,2,2,0,0,0,2,2,2,2,0,0,0,0,0,0,0,6,6,6,6,0,0,0,0,2,2,2,0,0,2,2,2,2,0,0,3],
  [3,0,0,2,2,2,0,0,0,2,2,2,2,0,0,0,0,0,0,0,6,6,6,6,0,0,0,0,2,2,2,0,0,2,2,2,2,0,0,3],
  [3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,6,6,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3],
  [3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,6,6,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3],
  [3,0,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,0,0,0,0,0,0,0,3],
  [3,0,0,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,0,0,0,0,0,2,2,0,0,3],
  [3,0,0,0,0,0,0,2,2,2,0,0,3,0,0,0,0,0,0,0,6,6,6,6,0,0,3,0,2,2,0,0,0,0,0,2,2,0,0,3],
  [3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,6,6,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3],
  [6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6],
  [5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],
  [5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],
  [6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6],
  [3,0,0,0,0,0,0,0,0,0,3,0,0,0,0,0,0,0,0,3,0,0,0,0,3,0,0,0,0,0,0,0,3,0,0,0,0,0,0,3],
  [3,0,0,2,2,0,0,2,2,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,0,2,2,0,0,0,0,0,2,2,2,0,0,3],
  [3,0,0,2,2,0,0,2,2,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,0,2,2,0,0,0,0,0,2,2,2,0,0,3],
  [3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3]
];

const SOLID = [2, 3, 4];
const TILE = 16;

export default class OverworldScene extends Phaser.Scene {
  constructor() {
    super('Overworld');
  }

  create() {
    this.cameras.main.fadeIn(800);
    const mapH = MAP_DATA.length;
    const mapW = MAP_DATA[0].length;

    // Create tilemap from data
    const tileColors = {
      0: 0x2d5a1a, 1: 0x8a7a5a, 2: 0x3a3a4a, 3: 0x1a4a10,
      4: 0x1a3a6a, 5: 0x2a2a30, 6: 0x5a5a60
    };

    // Render map as graphics
    const mapGfx = this.add.graphics();
    for (let y = 0; y < mapH; y++) {
      for (let x = 0; x < mapW; x++) {
        const t = MAP_DATA[y][x];
        mapGfx.fillStyle(tileColors[t] || 0x000000, 1);
        mapGfx.fillRect(x * TILE, y * TILE, TILE, TILE);
        // Road markings
        if (t === 5 && x % 3 === 0) {
          mapGfx.fillStyle(0x444444, 1);
          mapGfx.fillRect(x * TILE + 6, y * TILE + 4, 4, 8);
        }
        // Window lights on buildings
        if (t === 2) {
          for (let wy = 2; wy < 14; wy += 6) {
            for (let wx = 2; wx < 14; wx += 6) {
              mapGfx.fillStyle(Math.random() > 0.4 ? 0xffcc44 : 0x111115, 1);
              mapGfx.fillRect(x * TILE + wx, y * TILE + wy, 4, 4);
            }
          }
        }
      }
    }

    // Police car
    this.add.image(13 * TILE, 9 * TILE + 8, 'police-car');

    // Flashing lights on car
    this.redLight = this.add.circle(12 * TILE + 14, 9 * TILE + 4, 3, 0xff0000);
    this.blueLight = this.add.circle(12 * TILE + 28, 9 * TILE + 4, 3, 0x0044ff);

    // Player
    this.player = this.physics.add.sprite(20 * TILE, 18 * TILE, 'player')
      .setSize(12, 12).setOffset(10, 18);

    // Police NPC
    this.policia = this.add.sprite(15 * TILE, 13 * TILE, 'policia');
    this.policia.play('policia-walk-down');

    // Exclamation mark
    this.exclMark = this.add.text(15 * TILE + 4, 13 * TILE - 14, '!', {
      fontSize: '14px', fontFamily: 'monospace', color: '#DC2626', fontStyle: 'bold'
    });
    this.tweens.add({
      targets: this.exclMark, y: 13 * TILE - 18, duration: 500, yoyo: true, repeat: -1
    });

    // Camera
    this.cameras.main.setBounds(0, 0, mapW * TILE, mapH * TILE);
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);

    // Physics bounds
    this.physics.world.setBounds(0, 0, mapW * TILE, mapH * TILE);
    this.player.setCollideWorldBounds(true);

    // Input
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys('W,A,S,D');

    // HUD
    this.createHUD();

    // State
    this.battleTriggered = false;
    this.speed = 80;

    // Dialogue state
    this.inDialogue = false;
    this.dialogueTexts = [];
    this.dialogueIndex = 0;
    this.dialogueBox = null;
    this.dialogueTextObj = null;
  }

  createHUD() {
    const w = this.cameras.main.width;
    // Fixed HUD (scrollFactor 0)
    const hud = this.add.graphics().setScrollFactor(0);
    hud.fillStyle(0x000000, 0.7);
    hud.fillRoundedRect(w - 128, 4, 124, 24, 4);

    this.hudCredText = this.add.text(w - 124, 8, 'CRED: 50', {
      fontSize: '8px', fontFamily: 'monospace', color: '#22C55E'
    }).setScrollFactor(0);

    this.hudRecText = this.add.text(w - 40, 8, '---', {
      fontSize: '8px', fontFamily: 'monospace', color: '#555'
    }).setScrollFactor(0);

    // Mission indicator
    this.add.text(4, 4, 'MISION: Defender tu DML', {
      fontSize: '7px', fontFamily: 'monospace', color: '#D4A017'
    }).setScrollFactor(0);
  }

  update(time) {
    // Flashing police lights
    const flash = Math.sin(time / 125);
    this.redLight.setAlpha(flash > 0 ? 1 : 0.1);
    this.blueLight.setAlpha(flash > 0 ? 0.1 : 1);

    if (this.inDialogue) {
      this.player.setVelocity(0);
      return;
    }

    // Movement
    let vx = 0, vy = 0;
    if (this.cursors.left.isDown || this.wasd.A.isDown) vx = -1;
    if (this.cursors.right.isDown || this.wasd.D.isDown) vx = 1;
    if (this.cursors.up.isDown || this.wasd.W.isDown) vy = -1;
    if (this.cursors.down.isDown || this.wasd.S.isDown) vy = 1;

    // Normalize diagonal
    if (vx && vy) { vx *= 0.707; vy *= 0.707; }

    this.player.setVelocity(vx * this.speed, vy * this.speed);

    // Animation
    if (vx || vy) {
      let dir = 'down';
      if (vy < 0) dir = 'up';
      else if (vy > 0) dir = 'down';
      if (Math.abs(vx) > Math.abs(vy)) dir = vx < 0 ? 'left' : 'right';
      this.player.play('player-walk-' + dir, true);
    } else {
      this.player.anims.stop();
    }

    // Tile collision (simple)
    const px = Math.floor(this.player.x / TILE);
    const py = Math.floor(this.player.y / TILE);
    if (px >= 0 && px < MAP_DATA[0].length && py >= 0 && py < MAP_DATA.length) {
      const tile = MAP_DATA[py][px];
      if (SOLID.includes(tile)) {
        this.player.setVelocity(0);
        // Push back
        this.player.x -= vx * 2;
        this.player.y -= vy * 2;
      }
    }

    // Police encounter trigger
    if (!this.battleTriggered) {
      const dist = Phaser.Math.Distance.Between(
        this.player.x, this.player.y, this.policia.x, this.policia.y
      );
      if (dist < 32) {
        this.battleTriggered = true;
        this.triggerEncounter();
      }
    }

    // Update HUD
    this.hudCredText.setText('CRED: ' + gameState.credibilidad);
    this.hudRecText.setText(gameState.grabando ? 'REC' : '---');
    this.hudRecText.setColor(gameState.grabando ? '#DC2626' : '#555');
  }

  triggerEncounter() {
    this.player.setVelocity(0);
    this.exclMark.setVisible(false);

    // Show encounter dialogue sequence
    this.showDialogue([
      '!!',
      'POLICIA: Buenas noches. Una requisa de rutina.',
      'POLICIA: Que es eso que lleva ahi? Tiene permiso para eso?',
      'Un encuentro con la policia! Preparate para defender tus derechos...'
    ], () => {
      // Flash and transition to battle
      this.cameras.main.flash(500, 255, 255, 255);
      this.time.delayedCall(600, () => {
        this.cameras.main.fadeOut(400, 0, 0, 0);
        this.cameras.main.once('camerafadeoutcomplete', () => {
          this.scene.start('Battle');
        });
      });
    });
  }

  showDialogue(texts, callback) {
    this.inDialogue = true;
    this.dialogueTexts = texts;
    this.dialogueIndex = 0;
    this.dialogueCallback = callback;

    const w = this.cameras.main.width;
    const h = this.cameras.main.height;

    this.dialogueBox = this.add.image(w/2, h - 46, 'dialogue-box').setScrollFactor(0);
    this.dialogueTextObj = this.add.text(20, h - 78, '', {
      fontSize: '10px', fontFamily: 'monospace', color: '#fff',
      wordWrap: { width: 420 }, lineSpacing: 3
    }).setScrollFactor(0);

    this.dialogueArrow = this.add.text(w - 28, h - 14, '\u25BC', {
      fontSize: '10px', fontFamily: 'monospace', color: '#D4A017'
    }).setScrollFactor(0).setVisible(false);

    this.showDialogueLine();

    this.input.keyboard.on('keydown-ENTER', this.advanceDialogue, this);
    this.input.keyboard.on('keydown-SPACE', this.advanceDialogue, this);
    this.input.on('pointerdown', this.advanceDialogue, this);
  }

  showDialogueLine() {
    if (this.dialogueIndex >= this.dialogueTexts.length) {
      this.closeDialogue();
      return;
    }
    this.currentLine = this.dialogueTexts[this.dialogueIndex];
    this.typeIndex = 0;
    this.isTyping = true;
    this.dialogueArrow?.setVisible(false);
    this.dialogueTextObj.setText('');
    this.typeEvent = this.time.addEvent({
      delay: 30, repeat: this.currentLine.length - 1,
      callback: () => {
        this.typeIndex++;
        this.dialogueTextObj.setText(this.currentLine.substring(0, this.typeIndex));
        if (this.typeIndex >= this.currentLine.length) {
          this.isTyping = false;
          this.dialogueArrow?.setVisible(true);
        }
      }
    });
  }

  advanceDialogue() {
    if (this.isTyping) {
      this.typeEvent?.remove();
      this.dialogueTextObj.setText(this.currentLine);
      this.isTyping = false;
      this.dialogueArrow?.setVisible(true);
    } else {
      this.dialogueIndex++;
      this.showDialogueLine();
    }
  }

  closeDialogue() {
    this.inDialogue = false;
    this.dialogueBox?.destroy();
    this.dialogueTextObj?.destroy();
    this.dialogueArrow?.destroy();
    this.input.keyboard.off('keydown-ENTER', this.advanceDialogue, this);
    this.input.keyboard.off('keydown-SPACE', this.advanceDialogue, this);
    if (this.dialogueCallback) this.dialogueCallback();
  }
}
