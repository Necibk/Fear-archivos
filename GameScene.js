export default class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  preload() {
    this.load.spritesheet('fondo_loop', 'assets/Fondo c.png', {
      frameWidth: 640,
      frameHeight: 360
    });

    this.load.image('carta_front1', 'assets/Carta 1.png');
    this.load.image('carta_front2', 'assets/Carta 2.png');
    this.load.image('carta_back', 'assets/carta candado.png');
  }

  create() {
    // Fondo animado
    this.anims.create({
      key: 'fondo_animado',
      frames: this.anims.generateFrameNumbers('fondo_loop', { start: 0, end: 18 }),
      frameRate: 12,
      repeat: -1
    });

    // Fondo centrado y adaptado
    const fondo = this.add.sprite(0, 0, 'fondo_loop').play('fondo_animado');
    fondo.setOrigin(0.5, 0.5);
    fondo.setPosition(this.cameras.main.width / 2, this.cameras.main.height / 2);
    const scaleX = this.cameras.main.width / fondo.width;
    const scaleY = this.cameras.main.height / fondo.height;
    fondo.setScale(Math.max(scaleX, scaleY));
    fondo.setDepth(-10);

    // Transición de entrada
    this.cameras.main.fadeIn(1000, 0, 0, 0);

    // Cartas con delay
    this.time.delayedCall(500, () => {
      this.crearCarta(200, 185, 'carta_front1', true);  // Lleva a RoomScene
      this.crearCarta(450, 185, 'carta_front2', false); // No hace nada
    });
  }

  crearCarta(x, y, frontKey, vaARoomScene = false) {
    class Carta extends Phaser.GameObjects.Container {
      constructor(scene, x, y, frontKey, backKey, vaARoomScene) {
        super(scene, x, y);

        this.frontKey = frontKey;
        this.backKey = backKey;
        this.isFlipped = false;
        this.vaARoomScene = vaARoomScene;

        this.card = scene.add.sprite(0, 0, backKey).setInteractive();
        this.card.setScale(0.5);

        this.glow = scene.add.graphics();
        this.glow.setAlpha(0); // inicial invisible

        this.add([this.card, this.glow]);

        // Eventos
        this.card.on('pointerover', () => {
          if (!this.isFlipped) this.flipToFront();
        });

        this.card.on('pointerout', () => {
          if (this.isFlipped) this.flipToBack();
        });

        this.card.on('pointerdown', () => {
          if (this.isFlipped && this.vaARoomScene) {
            scene.cameras.main.fadeOut(800, 0, 0, 0);
            scene.time.delayedCall(800, () => {
              scene.scene.start('RoomScene');
            });
          }
        });

        scene.add.existing(this);

        // ✨ Animación de aparición suave
        this.setAlpha(0);
        this.setScale(0);
        scene.tweens.add({
          targets: this,
          alpha: 1,
          scale: 1,
          duration: 500,
          ease: 'Sine.easeInOut'
        });

        // 🎈 Animación de flotación mágica
        scene.tweens.add({
          targets: this,
          y: y - 5,
          duration: 2000,
          ease: 'Sine.easeInOut',
          yoyo: true,
          repeat: -1
        });
      }

      flipToFront() {
        this.scene.tweens.add({
          targets: this.card,
          scaleX: 0,
          duration: 200,
          ease: 'Sine.easeInOut',
          onComplete: () => {
            this.card.setTexture(this.frontKey);
            this.scene.tweens.add({
              targets: this.card,
              scaleX: 0.5,
              duration: 200,
              ease: 'Sine.easeInOut',
              onComplete: () => {
                this.drawGlow(true);
                this.isFlipped = true;
              }
            });
          }
        });
      }

      flipToBack() {
        this.scene.tweens.add({
          targets: this.card,
          scaleX: 0,
          duration: 200,
          ease: 'Sine.easeInOut',
          onComplete: () => {
            this.card.setTexture(this.backKey);
            this.scene.tweens.add({
              targets: this.card,
              scaleX: 0.5,
              duration: 200,
              ease: 'Sine.easeInOut',
              onComplete: () => {
                this.drawGlow(false);
                this.isFlipped = false;
              }
            });
          }
        });
      }

      drawGlow(show) {
        this.glow.clear();

        if (show) {
          const w = this.card.displayWidth;
          const h = this.card.displayHeight;

          this.glow.lineStyle(4, 0xFFD700, 1);
          this.glow.strokeRect(-w / 2, -h / 2, w, h);

          this.scene.tweens.add({
            targets: this.glow,
            alpha: { from: 0.2, to: 1 },
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
          });
        } else {
          this.scene.tweens.killTweensOf(this.glow);
          this.glow.setAlpha(0);
        }
      }
    }

    new Carta(this, x, y, frontKey, 'carta_back', vaARoomScene);
  }
}
