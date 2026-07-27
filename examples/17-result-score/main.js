// 17-result-score: ゲーム中のスコアを結果画面に引き継いで表示する。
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
