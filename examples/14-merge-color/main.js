// 14-merge-color: ボールのサイズ（段階）に応じて色を変える。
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
