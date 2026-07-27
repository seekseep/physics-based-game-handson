new Phaser.Game({
  type: Phaser.AUTO,
  width: 400,
  height: 600,
  backgroundColor: '#fdf6e3',
  physics: {
    default: 'matter',
    matter: { gravity: { y: 1 } },
  },
  scene: {
    create: function () {
      const box = {
        left: 60,
        right: 340,
        top: 150,
        bottom: 540,
        wall: 12
      };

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
        const radius = 25;
        const dropY = 100;

        // X はタップ位置。ただし箱の内側からはみ出さないよう制限する
        const x = Phaser.Math.Clamp(pointer.x, box.left + radius, box.right - radius);

        const ball = this.add.circle(x, dropY, radius, "#333333");

        this.matter.add.gameObject(ball, {
          shape: {
            type: 'circle',
            radius: radius
          },
        });
      });
    }
  },
});
