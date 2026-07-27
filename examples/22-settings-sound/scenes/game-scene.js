// ゲーム本編。設定（効果音・BGM の ON/OFF）に従って音を鳴らす。

// 段階(grade)ごとのフルーツ画像（小さい→大きい）。ファイル名は twemoji のコードポイント。
const FRUITS = ['1f352', '1f353', '1f347', '1f34a', '1f34e', '1f350', '1f349'];

class GameScene extends Phaser.Scene {
  constructor() {
    super('Game');
  }

  preload() {
    // フルーツ画像を読み込む（キーは fruit0, fruit1, ...）
    FRUITS.forEach((cp, i) => this.load.image('fruit' + i, 'assets/' + cp + '.png'));
    // 効果音・BGM を読み込む
    this.load.audio('merge', 'assets/merge.wav');
    this.load.audio('drop', 'assets/drop.wav');
    this.load.audio('bgm', 'assets/bgm.wav');
  }

  create() {
    const box = {
      left: 60,
      right: 340,
      top: 150,
      bottom: 540,
      wall: 12
    };
    const baseRadius = 20; // 最初(段階0)のボールの半径

    this.lineY = 190;
    this.balls = [];
    this.pendingRemoval = new Set();
    this.pendingMerge = [];
    this.isOver = false;
    this.score = 0;

    // 設定を読み込む（localStorage。未設定なら ON 扱い）
    this.sfxOn = localStorage.getItem('suika-sfx') !== 'off';
    this.bgmOn = localStorage.getItem('suika-bgm') !== 'off';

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

    // BGM は設定が ON のときだけ流す。シーンを抜けるときに止める
    this.bgm = this.sound.add('bgm', { loop: true, volume: 0.4 });
    if (this.bgmOn) this.bgm.play();
    this.events.once('shutdown', () => this.bgm.stop());

    // 画面上部にスコアを表示する
    this.scoreText = this.add.text(16, 16, 'スコア: 0', {
      fontSize: '24px',
      color: '#333333',
      fontStyle: 'bold',
    });

    // タップした X から段階0のボールを落とす
    this.input.on('pointerdown', (pointer) => {
      if (this.isOver) return;

      const dropY = 100;
      const x = Phaser.Math.Clamp(pointer.x, box.left + baseRadius, box.right - baseRadius);

      const ball = this.spawnBall(x, dropY, 0);
      this.balls.push(ball);
      if (this.sfxOn) this.sound.play('drop'); // 設定が ON のときだけ鳴らす
    });

    // 同じ段階のボール同士だけ合体して、1段階上のボールを作る
    this.matter.world.on('collisionstart', (event) => {
      for (const pair of event.pairs) {
        const ballA = pair.bodyA.gameObject;
        const ballB = pair.bodyB.gameObject;
        if (!ballA || !ballB) continue;
        if (this.pendingRemoval.has(ballA) || this.pendingRemoval.has(ballB)) continue;
        // 同じ大きさのときだけ合体する（違う大きさはぶつかるだけ）
        if (ballA.grade !== ballB.grade) continue;

        this.pendingRemoval.add(ballA);
        this.pendingRemoval.add(ballB);
        const newGrade = ballA.grade + 1;
        this.pendingMerge.push({
          x: (ballA.x + ballB.x) / 2,
          y: (ballA.y + ballB.y) / 2,
          grade: newGrade,
        });

        // 合体でスコアが増える（段階が上がるほど高い）
        this.score += newGrade * 10;
        this.scoreText.setText('スコア: ' + this.score);
        if (this.sfxOn) this.sound.play('merge'); // 設定が ON のときだけ鳴らす
      }
    });
  }

  // 段階からフルーツ画像でボールを作る。半径 = 20 + 段階*10、画像を直径に合わせてリサイズ
  spawnBall(x, y, grade) {
    const radius = 20 + grade * 10;
    const key = 'fruit' + Phaser.Math.Clamp(grade, 0, FRUITS.length - 1);

    const ball = this.add.image(x, y, key);
    ball.setDisplaySize(radius * 2, radius * 2);
    ball.grade = grade;
    ball.radius = radius; // 線の判定などで使うので半径も持たせておく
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

    // 合体後のボールを作る
    if (this.pendingMerge.length > 0) {
      for (const m of this.pendingMerge) {
        const ball = this.spawnBall(m.x, m.y, m.grade);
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
        this.scene.start('GameOver', { score: this.score });
        return;
      }
    }
  }
}
