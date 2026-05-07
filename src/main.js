import Phaser from 'phaser';
import BootScene from './scenes/BootScene.js';
import TitleScene from './scenes/TitleScene.js';
import TutorialScene from './scenes/TutorialScene.js';
import OverworldScene from './scenes/OverworldScene.js';
import BattleScene from './scenes/BattleScene.js';
import EndingScene from './scenes/EndingScene.js';

const config = {
  type: Phaser.AUTO,
  width: 480,
  height: 320,
  pixelArt: true,
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    parent: 'game-container'
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [BootScene, TitleScene, TutorialScene, OverworldScene, BattleScene, EndingScene],
  backgroundColor: '#0a0a12'
};

const game = new Phaser.Game(config);
