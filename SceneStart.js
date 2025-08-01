export default class SceneStart extends Phaser.Scene {
  constructor() {
    super('SceneStart');
    this.options = ['New Game', 'Load Game', 'Exit Game'];
    this.selectedOption = 0;
  }

  preload() {
    this.load.spritesheet('bgAnim', 'assets/Sprte intro.png', {
      frameWidth: 640,
      frameHeight: 360
    });

    this.load.audio('menuMusic', 'assets/soundtracks/INTROVEX.mp3');
  }

  create() {
    const { width, height } = this.cameras.main;

    // Crear animación de fondo
    this.anims.create({
      key: 'loopBG',
      frames: this.anims.generateFrameNumbers('bgAnim', { start: 0, end: 18 }),
      frameRate: 12,
      repeat: -1
    });

    // Crear fondo y escalarlo para que se adapte automáticamente
    const background = this.add.sprite(width / 2, height / 2, 'bgAnim');
    background.setOrigin(0.5, 0.5);
    background.play('loopBG');

    // Escalar proporcionalmente para llenar pantalla
    this.time.delayedCall(0, () => {
      const scaleX = width / background.width;
      const scaleY = height / background.height;
      const scale = Math.max(scaleX, scaleY); // para que nunca queden bordes

      background.setScale(scale);
    });

    // Música de fondo persistente
    if (!this.sound.get('menuMusic')) {
      const music = this.sound.add('menuMusic', { loop: true, volume: 0.4 });
      music.play();
    }

    // Título del juego
    this.add.text(width * 0.75, height * 0.20, 'Fear Beta', {
      fontFamily: '"Press Start 2P"',
      fontSize: '50px',
      color: '#ffffff',
    }).setOrigin(0.5);

    // Opciones del menú
    this.menuTexts = this.options.map((text, i) => {
      return this.add.text(width * 0.77, height * 0.45 + i * 45, text, {
        fontFamily: '"Press Start 2P"',
        fontSize: '25px',
        color: '#ffffff',
      }).setOrigin(0.5);
    });

    // Flechita de selección
    this.arrow = this.add.text(width * 0.65, height * 0.45, '›', {
      fontFamily: '"Press Start 2P"',
      fontSize: '25px',
      color: '#ffffff',
    }).setOrigin(0.5);

    // Controles de teclado
    this.input.keyboard.on('keydown-UP', () => this.moveSelection(-1));
    this.input.keyboard.on('keydown-DOWN', () => this.moveSelection(1));
    this.input.keyboard.on('keydown-ENTER', () => this.selectOption());

    this.updateArrow();
  }

  moveSelection(dir) {
    this.selectedOption = Phaser.Math.Wrap(this.selectedOption + dir, 0, this.options.length);
    this.updateArrow();
  }

  updateArrow() {
    const { x, y } = this.menuTexts[this.selectedOption];
    this.arrow.setPosition(x - 80, y);
  }

  selectOption() {
    const selected = this.options[this.selectedOption];

    switch (selected) {
      case 'New Game':
        this.scene.start('GameScene');
        break;
      case 'Load Game':
        console.log('Cargar juego...');
        break;
      case 'Exit Game':
        console.log('Salir...');
        break;
    }
  }
}
