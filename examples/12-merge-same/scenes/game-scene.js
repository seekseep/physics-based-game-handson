// ゲーム本編。ぶつかったボール同士を1つにする（大きさは変えない）。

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

    this.radius = 25;
    this.lineY = 190;
    this.balls = [];
    this.pendingRemoval = new Set(); // 消す予定のボール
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

    // 衝突したのが両方ともボールなら、片方を消して1つにする
    this.matter.world.on('collisionstart', (event) => {
      for (const pair of event.pairs) {
        const ballA = pair.bodyA.gameObject;
        const ballB = pair.bodyB.gameObject;
        // gameObject を持つのがボール（壁は持たない）
        if (!ballA || !ballB) continue;
        // すでに消す予定のボールが含まれるなら処理しない
        if (this.pendingRemoval.has(ballA) || this.pendingRemoval.has(ballB)) continue;
        // 片方（B）を消す予定に入れる
        this.pendingRemoval.add(ballB);
      }
    });
  }

  update(time, delta) {
    // 消す予定のボールをまとめて片づける
    if (this.pendingRemoval.size > 0) {
      for (const ball of this.pendingRemoval) {
        Phaser.Utils.Array.Remove(this.balls, ball);
        ball.destroy();
      }
      this.pendingRemoval.clear();
    }

    if (this.isOver) return;

    // 止まっているボールの上端が線を超えていたらゲームオーバー
    for (const ball of this.balls) {
      if (!ball.body) continue;
      const isSlow = ball.body.speed < 1;
      const top = ball.y - this.radius;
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
