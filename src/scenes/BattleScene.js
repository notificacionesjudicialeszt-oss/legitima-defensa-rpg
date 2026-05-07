import Phaser from 'phaser';
import gameState from '../systems/GameState.js';
import GDD_NODES from '../data/gdd-nodes.js';

export default class BattleScene extends Phaser.Scene {
  constructor() {
    super('Battle');
  }

  create() {
    this.cameras.main.fadeIn(400);
    const w = this.cameras.main.width;
    const h = this.cameras.main.height;

    // ── BATTLE BACKGROUND ──
    this.add.rectangle(w/2, h/2, w, h, 0xd8d0b8);
    // Ground platforms
    const gfx = this.add.graphics();
    gfx.fillStyle(0x8a7a5a, 1);
    gfx.fillEllipse(120, 215, 160, 36);
    gfx.fillStyle(0x6a6a50, 1);
    gfx.fillEllipse(360, 105, 140, 28);

    // ── SPRITES ──
    this.playerSprite = this.add.image(90, 170, 'battle-player').setScale(0.8);
    this.copSprite = this.add.image(370, 60, 'battle-policia').setScale(0.7);

    // Cop idle bob
    this.tweens.add({
      targets: this.copSprite, y: 58, duration: 800, yoyo: true, repeat: -1, ease: 'Sine.easeInOut'
    });

    // ── ENEMY HP BAR ──
    this.add.image(120, 30, 'battle-frame');
    this.add.text(18, 12, 'POLICIA NACIONAL', {
      fontSize: '9px', fontFamily: 'monospace', color: '#fff', fontStyle: 'bold'
    });
    this.enemyLvl = this.add.text(200, 12, 'Nv.1', {
      fontSize: '8px', fontFamily: 'monospace', color: '#aaa'
    });
    this.add.image(120, 36, 'hp-bar-bg');
    this.enemyHpBar = this.add.rectangle(22, 36, 0, 6, 0x22C55E).setOrigin(0, 0.5);
    this.enemyHpText = this.add.text(18, 46, 'ESTRES 20/100', {
      fontSize: '7px', fontFamily: 'monospace', color: '#888'
    });

    // ── PLAYER HP BAR ──
    this.add.image(w - 120, h - 108, 'battle-frame');
    this.add.text(w - 222, h - 126, 'CIUDADANO', {
      fontSize: '9px', fontFamily: 'monospace', color: '#fff', fontStyle: 'bold'
    });
    this.recText = this.add.text(w - 80, h - 126, '---', {
      fontSize: '8px', fontFamily: 'monospace', color: '#555'
    });
    this.add.image(w - 120, h - 108, 'hp-bar-bg');
    this.playerHpBar = this.add.rectangle(w - 218, h - 108, 0, 6, 0x22C55E).setOrigin(0, 0.5);
    this.playerHpText = this.add.text(w - 222, h - 96, 'CRED 50/100', {
      fontSize: '7px', fontFamily: 'monospace', color: '#888'
    });

    // ── BATTLE STATE ──
    this.phase = 'intro'; // intro, playerTurn, feedback
    this.currentNode = null;
    this.selectedOpt = -1;

    // Start battle
    gameState.currentNodeId = 'NODO_01';
    this.updateBars();

    // Show first node after delay
    this.time.delayedCall(600, () => this.showNode());

    // Input for feedback advance
    this.input.keyboard.on('keydown-SPACE', () => this.handleInput('space'));
    this.input.keyboard.on('keydown-ENTER', () => this.handleInput('space'));
    this.input.keyboard.on('keydown-A', () => this.handleInput(0));
    this.input.keyboard.on('keydown-B', () => this.handleInput(1));
    this.input.keyboard.on('keydown-C', () => this.handleInput(2));
    this.input.keyboard.on('keydown-ONE', () => this.handleInput(0));
    this.input.keyboard.on('keydown-TWO', () => this.handleInput(1));
    this.input.keyboard.on('keydown-THREE', () => this.handleInput(2));
  }

  handleInput(key) {
    if (this.phase === 'playerTurn' && typeof key === 'number') {
      this.selectOption(key);
    } else if (this.phase === 'feedback' && key === 'space') {
      this.advanceBattle();
    }
  }

  showNode() {
    const node = GDD_NODES.find(n => n.id === gameState.currentNodeId);
    if (!node) { this.endBattle('GAME_OVER_DECOMISO'); return; }

    this.currentNode = node;
    this.selectedOpt = -1;
    gameState.nodesVisited++;
    gameState.visitedNodes.push(gameState.currentNodeId);
    if (node.rama) gameState.rama = node.rama;
    this.phase = 'playerTurn';

    this.updateBars();
    this.clearBattleUI();

    const w = this.cameras.main.width;
    const h = this.cameras.main.height;

    // ── Police quote (top) ──
    if (node.policeQuote) {
      this.quoteBox = this.add.graphics();
      this.quoteBox.fillStyle(0x000000, 0.85);
      this.quoteBox.fillRoundedRect(6, 62, w - 12, 36, 4);
      this.quoteBox.lineStyle(1, 0xDC2626, 0.6);
      this.quoteBox.strokeRoundedRect(6, 62, w - 12, 36, 4);

      const qt = node.policeQuote.length > 80 ?
        node.policeQuote.substring(0, 80) + '...' : node.policeQuote;
      this.quoteText = this.add.text(16, 68, qt, {
        fontSize: '8px', fontFamily: 'monospace', color: '#eee',
        wordWrap: { width: w - 36 }, lineSpacing: 2
      });
    }

    // ── Options menu (bottom, Pokemon style) ──
    this.menuBox = this.add.graphics();
    this.menuBox.fillStyle(0x000000, 0.92);
    this.menuBox.fillRoundedRect(4, h - 78, w - 8, 74, 4);
    this.menuBox.lineStyle(2, 0xffffff, 0.8);
    this.menuBox.strokeRoundedRect(4, h - 78, w - 8, 74, 4);

    // Node title
    this.nodeTitle = this.add.text(14, h - 74, (node.icon || '') + ' ' + node.title, {
      fontSize: '8px', fontFamily: 'monospace', color: '#D4A017', fontStyle: 'bold'
    });

    // Options
    this.optTexts = [];
    node.opciones.forEach((o, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const ox = 14 + col * (w / 2 - 10);
      const oy = h - 60 + row * 22;
      const key = String.fromCharCode(65 + i);
      const short = o.text.length > 36 ? o.text.substring(0, 36) + '..' : o.text;
      const txt = this.add.text(ox, oy, key + ') ' + short, {
        fontSize: '8px', fontFamily: 'monospace', color: '#fff',
        wordWrap: { width: w / 2 - 24 }
      }).setInteractive({ useHandCursor: true });
      txt.on('pointerdown', () => this.selectOption(i));
      txt.on('pointerover', () => txt.setColor('#D4A017'));
      txt.on('pointerout', () => txt.setColor('#fff'));
      this.optTexts.push(txt);
    });

    // Instruction
    this.instrText = this.add.text(14, h - 10, 'Presiona A, B o C', {
      fontSize: '7px', fontFamily: 'monospace', color: '#666'
    });
  }

  selectOption(i) {
    if (this.phase !== 'playerTurn' || this.selectedOpt >= 0) return;
    if (!this.currentNode || i >= this.currentNode.opciones.length) return;

    this.selectedOpt = i;
    const opt = this.currentNode.opciones[i];
    const deltas = gameState.applyEffects(opt.efecto);
    this.phase = 'feedback';

    // Visual feedback
    const good = opt.tipo === 'OPTIMA' || opt.tipo === 'ACEPTABLE' || opt.tipo === 'NEUTRAL';

    // Flash screen
    if (good) {
      this.cameras.main.flash(200, 34, 197, 94, true);
    } else {
      this.cameras.main.shake(300, 0.01);
      this.cameras.main.flash(200, 220, 38, 38, true);
    }

    // Highlight chosen, dim others
    this.optTexts.forEach((t, j) => {
      if (j === i) t.setColor(good ? '#22C55E' : '#DC2626');
      else t.setAlpha(0.25);
      t.removeInteractive();
    });

    // Animate HP bars
    this.updateBars(true);

    // Show feedback
    this.clearFeedback();
    const w = this.cameras.main.width;
    const h = this.cameras.main.height;

    this.fbBox = this.add.graphics();
    this.fbBox.fillStyle(0x000000, 0.92);
    this.fbBox.fillRoundedRect(4, h - 78, w - 8, 74, 4);
    this.fbBox.lineStyle(2, good ? 0x22C55E : 0xDC2626, 0.8);
    this.fbBox.strokeRoundedRect(4, h - 78, w - 8, 74, 4);

    this.fbTitle = this.add.text(14, h - 74,
      good ? 'ARGUMENTO EFECTIVO' : 'ARGUMENTO DEBIL', {
      fontSize: '9px', fontFamily: 'monospace',
      color: good ? '#22C55E' : '#DC2626', fontStyle: 'bold'
    });

    // Effect deltas
    let fxStr = '';
    if (deltas.credDelta) fxStr += `CRED ${deltas.credDelta > 0 ? '+' : ''}${deltas.credDelta}  `;
    if (deltas.stressDelta) fxStr += `ESTRES +${deltas.stressDelta}`;
    this.fxText = this.add.text(14, h - 62, fxStr, {
      fontSize: '8px', fontFamily: 'monospace', color: '#D4A017'
    });

    // Feedback text
    const fb = opt.feedback || '';
    const fbShort = fb.length > 120 ? fb.substring(0, 120) + '...' : fb;
    this.fbText = this.add.text(14, h - 50, fbShort, {
      fontSize: '7px', fontFamily: 'monospace', color: '#ccc',
      wordWrap: { width: w - 36 }, lineSpacing: 2
    });

    // Legal source
    if (opt.legal) {
      this.legalText = this.add.text(14, h - 14, 'Base: ' + opt.legal, {
        fontSize: '7px', fontFamily: 'monospace', color: '#D4A017'
      });
    }

    // Continue prompt
    this.contText = this.add.text(w - 140, h - 10, '[ESPACIO] Continuar', {
      fontSize: '7px', fontFamily: 'monospace', color: '#888'
    });

    this.nextRoute = opt.ruta;
  }

  advanceBattle() {
    if (this.phase !== 'feedback') return;

    // Check endings
    const endings = ['GAME_OVER_DECOMISO', 'GAME_OVER_URI', 'EXIT_WIN', 'EXIT_ADMIN'];
    if (endings.includes(this.nextRoute)) {
      this.endBattle(this.nextRoute);
      return;
    }

    const autoEnd = gameState.checkEnding();
    if (autoEnd) { this.endBattle(autoEnd); return; }

    // Navigate to next node
    let next = this.nextRoute;
    if (next === 'RETURN') next = 'NODO_14';
    const nextNode = GDD_NODES.find(n => n.id === next);
    if (nextNode) {
      gameState.currentNodeId = next;
      this.showNode();
    } else {
      this.endBattle(gameState.credibilidad >= 50 ? 'EXIT_WIN' : 'GAME_OVER_DECOMISO');
    }
  }

  updateBars(animate) {
    const stressW = Math.floor(192 * (gameState.estres_policia / 100));
    const credW = Math.floor(192 * (gameState.credibilidad / 100));
    const stressColor = gameState.estres_policia > 60 ? 0xDC2626 :
      gameState.estres_policia > 30 ? 0xD4A017 : 0x22C55E;
    const credColor = gameState.credibilidad > 60 ? 0x22C55E :
      gameState.credibilidad > 30 ? 0xD4A017 : 0xDC2626;

    if (animate) {
      this.tweens.add({
        targets: this.enemyHpBar, width: stressW, duration: 400, ease: 'Power2'
      });
      this.tweens.add({
        targets: this.playerHpBar, width: credW, duration: 400, ease: 'Power2'
      });
    } else {
      this.enemyHpBar.width = stressW;
      this.playerHpBar.width = credW;
    }

    this.enemyHpBar.setFillStyle(stressColor);
    this.playerHpBar.setFillStyle(credColor);
    this.enemyHpText.setText(`ESTRES ${gameState.estres_policia}/100`);
    this.playerHpText.setText(`CRED ${gameState.credibilidad}/100`);
    this.enemyLvl.setText(`Nv.${gameState.nodesVisited} ${gameState.nivel_escalamiento}`);
    this.recText.setText(gameState.grabando ? '[REC]' : '---');
    this.recText.setColor(gameState.grabando ? '#DC2626' : '#555');
  }

  clearBattleUI() {
    ['quoteBox', 'quoteText', 'menuBox', 'nodeTitle', 'instrText'].forEach(k => {
      if (this[k]) { this[k].destroy(); this[k] = null; }
    });
    if (this.optTexts) { this.optTexts.forEach(t => t.destroy()); this.optTexts = []; }
    this.clearFeedback();
  }

  clearFeedback() {
    ['fbBox', 'fbTitle', 'fxText', 'fbText', 'legalText', 'contText'].forEach(k => {
      if (this[k]) { this[k].destroy(); this[k] = null; }
    });
  }

  endBattle(ending) {
    gameState.ending = ending;
    this.cameras.main.fadeOut(600, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('Ending');
    });
  }
}
