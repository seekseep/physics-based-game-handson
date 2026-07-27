// 12-merge-same: ボール同士がぶつかると1つになる（大きさは変えない）。
// 11-split-scenes と同様にコードをファイル分割している。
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
