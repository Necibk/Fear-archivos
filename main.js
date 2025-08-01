import IntroScene from './IntroScene.js';
import SceneStart from './SceneStart.js';
import GameScene from './GameScene.js';


const config = {
  type: Phaser.AUTO,
  parent: 'game-container',
  backgroundColor: '#000000', // para que el fondo negro rellene si sobran bordes
  scale: {
    mode: Phaser.Scale.FIT, // se adapta y mantiene proporciones
    autoCenter: Phaser.Scale.CENTER_BOTH, // centra el canvas horizontal y vertical
    width: 640,
    height: 360
  },
  pixelArt: true,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 450 },
      debug: false
    }
  },
  scene: [IntroScene,SceneStart,GameScene]
};

new Phaser.Game(config);
