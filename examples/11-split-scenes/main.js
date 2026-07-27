// 11-split-scenes: 10 と挙動は同じ。コードをファイルごとに分けて整理する。
// 読み込み順（index.html を参照）:
//   scenes/*.js → main.js
// main.js は「ゲーム全体の設定」と「起動」を担当する。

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
