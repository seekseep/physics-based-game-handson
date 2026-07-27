// ゲーム本編。合体すると半径に一定値を足した大きいボールになる。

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
    const ballRadius = 20; // 最初のボールの半径
    const grow = 10; // 合体で足す一定の値

    this.lineY = 190;
    this.balls = [];
    this.pendingRemoval = new Set(); // 消す予定のボール
    this.pendingMerge = []; // 合体でこれから作る大きいボール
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

    // タップした X からボールを落とす
    this.input.on('pointerdown', (pointer) => {
      if (this.isOver) return;

      const dropY = 100;
      const x = Phaser.Math.Clamp(pointer.x, box.left + ballRadius, box.right - ballRadius);

      const ball = this.spawnBall(x, dropY, ballRadius);
      this.balls.push(ball);
    });

    // ぶつかった2つを消して、間に一回り大きいボールを作る
    this.matter.world.on('collisionstart', (event) => {
      for (const pair of event.pairs) {
        const ballA = pair.bodyA.gameObject;
        const ballB = pair.bodyB.gameObject;
        if (!ballA || !ballB) continue;
        if (this.pendingRemoval.has(ballA) || this.pendingRemoval.has(ballB)) continue;

        this.pendingRemoval.add(ballA);
        this.pendingRemoval.add(ballB);
        this.pendingMerge.push({
          x: (ballA.x + ballB.x) / 2,
          y: (ballA.y + ballB.y) / 2,
          radius: ballA.radius + grow, // 一定値を足す
        });
      }
    });
  }

  // 見た目の円を作って物理化する。radius は ball.radius として持っておく
  spawnBall(x, y, radius) {
    const ball = this.add.circle(x, y, radius, "#333333");
    ball.radius = radius;
    this.matter.add.gameObject(ball, {
      shape: {
        type: 'circle',
        radius: radius
      },
    });
    return ball;
  }

  update(time, delta) {
    // 消す予定を片づける
    if (this.pendingRemoval.size > 0) {
      for (const ball of this.pendingRemoval) {
        Phaser.Utils.Array.Remove(this.balls, ball);
        ball.destroy();
      }
      this.pendingRemoval.clear();
    }

    // 合体後の大きいボールを作る
    if (this.pendingMerge.length > 0) {
      for (const m of this.pendingMerge) {
        const ball = this.spawnBall(m.x, m.y, m.radius);
        this.balls.push(ball);
      }
      this.pendingMerge.length = 0;
    }

    if (this.isOver) return;

    // 止まっているボールの上端が線を超えていたらゲームオーバー
    for (const ball of this.balls) {
      if (!ball.body) continue;
      const isSlow = ball.body.speed < 1;
      const top = ball.y - ball.radius;
      if (!isSlow || top >= this.lineY) {
        ball.overLineTime = 0;
        continue;
      }
      ball.overLineTime = (ball.overLineTime ?? 0) + delta;
      if (ball.overLineTime > 1000) {
        this.isOver = true;
        this.scene.start('GameOver');
        return;
      }
    }
  }
}
