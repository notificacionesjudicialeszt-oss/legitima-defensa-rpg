import Phaser from 'phaser';
import gameState from '../systems/GameState.js';

const TUTORIAL_TEXTS = [
  "Bienvenido al mundo de LEGITIMA DEFENSA.",
  "Mi nombre es ALVARO. Soy experto en defensa legal de armas traumaticas en Colombia.",
  "En este mundo, los ciudadanos portan Dispositivos Menos Letales (DML) bajo la Ley 2197 de 2022.",
  "Pero la policia no siempre conoce la ley. Muchos agentes confunden las traumaticas con armas de fuego.",
  "Tu mision: defender tus derechos con CONOCIMIENTO LEGAL cuando un policia te detenga.",
  "Dejame explicarte como funciona...",
  "CREDIBILIDAD es tu barra de vida. Empieza en 50. Si llega a 0, pierdes tu arma.",
  "Si tu credibilidad sube a 80 o mas, el policia se da cuenta de que no puede actuar contra ti.",
  "ESTRES DEL POLICIA sube cuando tus argumentos son solidos. Cuando se siente superado, llama al superior... o desiste.",
  "Hay 4 NIVELES: CALLE, PATRULLA, ESTACION y URI. Cada uno mas peligroso que el anterior.",
  "IMPORTANTE: NO te diremos cual respuesta es correcta.",
  "Tendras que PENSAR y usar tu conocimiento de la ley. Cada opcion tiene consecuencias reales.",
  "El policia usara TACTICAS DE PRESION contra ti: intimidacion, amenazas de carcel, good cop/bad cop...",
  "Tu arma mas poderosa NO es la traumatica. Es tu CONOCIMIENTO de la Ley 2197 y tres sentencias judiciales.",
  "Hay 4 finales posibles: Victoria Total, Victoria Administrativa, Decomiso, o Judicializacion.",
  "Ahora ve. Camina por la ciudad con las FLECHAS. Cuando encuentres al policia... el combate comenzara.",
  "Buena suerte, ciudadano. Que la ley este de tu lado."
];

export default class TutorialScene extends Phaser.Scene {
  constructor() {
    super('Tutorial');
  }

  create() {
    this.cameras.main.fadeIn(500);
    const w = this.cameras.main.width;
    const h = this.cameras.main.height;

    // Background
    this.add.rectangle(w/2, h/2, w, h, 0x0a0a18);

    // Professor sprite
    this.professor = this.add.image(w/2, h/2 - 40, 'battle-policia')
      .setScale(1.2).setTint(0x3a7bd5); // Blue tint to distinguish from enemy cop

    this.add.text(w/2, h/2 - 100, 'PROF. ALVARO', {
      fontSize: '10px', fontFamily: 'monospace', color: '#D4A017'
    }).setOrigin(0.5);

    // Dialogue box
    this.dialogueBox = this.add.image(w/2, h - 46, 'dialogue-box');

    // Dialogue text
    this.dialogueText = this.add.text(20, h - 78, '', {
      fontSize: '10px', fontFamily: 'monospace', color: '#ffffff',
      wordWrap: { width: 420 }, lineSpacing: 4
    });

    // Arrow indicator
    this.arrow = this.add.text(w - 28, h - 14, '\u25BC', {
      fontSize: '10px', fontFamily: 'monospace', color: '#D4A017'
    });
    this.tweens.add({
      targets: this.arrow, y: h - 10, duration: 400, yoyo: true, repeat: -1
    });
    this.arrow.setVisible(false);

    // State
    this.textIndex = 0;
    this.charIndex = 0;
    this.currentText = '';
    this.isTyping = false;
    this.finished = false;

    // Start first line
    this.showLine(0);

    // Input
    this.input.keyboard.on('keydown-ENTER', () => this.advance());
    this.input.keyboard.on('keydown-SPACE', () => this.advance());
    this.input.on('pointerdown', () => this.advance());
  }

  showLine(index) {
    if (index >= TUTORIAL_TEXTS.length) {
      this.finishTutorial();
      return;
    }
    this.textIndex = index;
    this.currentText = TUTORIAL_TEXTS[index];
    this.charIndex = 0;
    this.isTyping = true;
    this.arrow.setVisible(false);
    this.dialogueText.setText('');

    // Counter
    if (this.counter) this.counter.destroy();
    this.counter = this.add.text(440, this.cameras.main.height - 78,
      `${index + 1}/${TUTORIAL_TEXTS.length}`, {
      fontSize: '7px', fontFamily: 'monospace', color: '#555'
    }).setOrigin(1, 0);
  }

  update(time, delta) {
    if (!this.isTyping) return;
    this.charIndex += delta * 0.04; // ~25ms per char
    const shown = Math.floor(this.charIndex);
    if (shown >= this.currentText.length) {
      this.dialogueText.setText(this.currentText);
      this.isTyping = false;
      this.arrow.setVisible(true);
    } else {
      this.dialogueText.setText(this.currentText.substring(0, shown));
    }
  }

  advance() {
    if (this.finished) return;
    if (this.isTyping) {
      // Skip to end of line
      this.charIndex = this.currentText.length;
      this.dialogueText.setText(this.currentText);
      this.isTyping = false;
      this.arrow.setVisible(true);
    } else {
      // Next line
      this.showLine(this.textIndex + 1);
    }
  }

  finishTutorial() {
    if (this.finished) return;
    this.finished = true;
    gameState.tutorialComplete = true;
    this.input.keyboard.removeAllListeners();
    this.input.removeAllListeners();
    this.cameras.main.fadeOut(500, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('Overworld');
    });
  }
}
