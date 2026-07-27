// 18-merge-score: スコアを「落とすたび」ではなく「合体で大きくなったとき」に増やす。
// 読み込み順（index.html を参照）: scenes/*.js → main.js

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
