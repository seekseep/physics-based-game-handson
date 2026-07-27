// スタート画面
class StartScene extends Phaser.Scene {
  constructor() {
    super('Start');
  }

  create() {
    this.add
      .text(200, 220, 'スイカゲーム風', {
        fontSize: '32px',
        color: '#8b5a2b',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    const startText = this.add
      .text(200, 340, '▶ スタート', {
        fontSize: '28px',
        color: '#ffffff',
        backgroundColor: '#e08e3c',
        padding: { x: 24, y: 12 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    // クリックでゲーム開始
    startText.on('pointerdown', () => this.scene.start('Game'));
  }
}

// ゲーム画面
class GameScene extends Phaser.Scene {
  constructor() {
    super('Game');
  }

  create() {
    const box = {
      left: 60,
      right: 340,
      top: 150,
      bottom: 540,
      wall: 12
    };

    // create と update の両方で使う値はシーンに持たせる
    this.radius = 25;
    this.lineY = 190; // これを超えたらゲームオーバー
    this.balls = [];
    this.isOver = false;

    // 箱を描く（見た目）
    const g = this.add.graphics();
    // 左の壁
    g.fillStyle("#e74c3c", 1);
    g.fillRect(box.left - box.wall, box.top, box.wall, box.bottom - box.top);

    // 右の壁
    g.fillStyle("#2ecc71", 1);
    g.fillRect(box.right, box.top, box.wall, box.bottom - box.top);

    // 床
    g.fillStyle("#3498db", 1);
    g.fillRect(box.left - box.wall, box.bottom, box.right - box.left + box.wall * 2, box.wall);

    // ゲームオーバーの線を赤で引く
    g.lineStyle(2, "#c0392b", 0.8);
    g.beginPath();
    g.moveTo(box.left, this.lineY);
    g.lineTo(box.right, this.lineY);
    g.strokePath();

    // 箱を静的な物理ボディにする（見た目の長方形と同じ位置）
    const wallH = box.bottom - box.top;
    const wallCY = (box.top + box.bottom) / 2;
    // 左の壁
    this.matter.add.rectangle(box.left - box.wall / 2, wallCY, box.wall, wallH, { isStatic: true });
    // 右の壁
    this.matter.add.rectangle(box.right + box.wall / 2, wallCY, box.wall, wallH, { isStatic: true });
    // 床
    const floorW = box.right - box.left + box.wall * 2;
    this.matter.add.rectangle((box.left + box.right) / 2, box.bottom + box.wall / 2, floorW, box.wall, { isStatic: true });

    // タップした X からボールを落とす（Y は固定の高さ）
    this.input.on('pointerdown', (pointer) => {
      if (this.isOver) return;

      const dropY = 100;

      // X はタップ位置。ただし箱の内側からはみ出さないよう制限する
      const x = Phaser.Math.Clamp(pointer.x, box.left + this.radius, box.right - this.radius);

      const ball = this.add.circle(x, dropY, this.radius, "#333333");

      this.matter.add.gameObject(ball, {
        shape: {
          type: 'circle',
          radius: this.radius
        },
      });

      this.balls.push(ball);
    });
  }

  update(time, delta) {
    if (this.isOver) return;

    // 止まっているボールの上端が線を超えていたらゲームオーバー
    for (const ball of this.balls) {
      if (!ball.body) continue;
      const isSlow = ball.body.speed < 1; // ほぼ止まっている
      const top = ball.y - this.radius;
      // 止まっていない or 線を超えていないボールは対象外。時間をリセットして次へ
      if (!isSlow || top >= this.lineY) {
        ball.overLineTime = 0;
        continue;
      }
      // 止まった状態で線を超え続けたらゲームオーバー（落下中は速いので誤検出しない）
      ball.overLineTime = (ball.overLineTime ?? 0) + delta;
      if (ball.overLineTime > 1000) {
        this.isOver = true;
        this.scene.start('GameOver');
        return;
      }
    }
  }
}

// ゲームオーバー画面
class GameOverScene extends Phaser.Scene {
  constructor() {
    super('GameOver');
  }

  create() {
    this.add
      .text(200, 240, 'ゲームオーバー', {
        fontSize: '32px',
        color: '#c0392b',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    this.add
      .text(200, 320, 'クリックでスタートに戻る', {
        fontSize: '18px',
        color: '#555555',
      })
      .setOrigin(0.5);

    this.input.once('pointerdown', () => this.scene.start('Start'));
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  width: 400,
  height: 600,
  backgroundColor: '#fdf6e3',
  physics: {
    default: 'matter',
    matter: { gravity: { y: 1 } },
  },
  scene: [StartScene, GameScene, GameOverScene],
});
