export default class IntroScene extends Phaser.Scene {
  constructor() {
    super('IntroScene');
  }

  preload() {
    // Cargar el spritesheet para la animación de intro
    this.load.spritesheet('introAnim', 'assets/logo.png', {
      frameWidth: 640,
      frameHeight: 480
    });
  }

  create() {
    const { width, height } = this.cameras.main;

    // Crear la animación de intro
    this.anims.create({
      key: 'introLoop',
      frames: this.anims.generateFrameNumbers('introAnim', { start: 0, end: 10 }),
      frameRate: 12,
      repeat: 0 // solo una vez
    });

    const intro = this.add.sprite(width / 2, height / 2, 'introAnim');
    intro.play('introLoop');

    // Cambiar a la escena de inicio cuando termine la animación
    intro.on('animationcomplete', () => {
      this.scene.start('SceneStart');
    });

  }

}
