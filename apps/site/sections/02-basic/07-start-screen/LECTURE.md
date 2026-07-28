---
docs: true
title: スタート画面を用意する
---

# 07 スタート画面を用意する

![スタート画面を用意する](./images/00-thumbnail.svg)

いきなりゲームが始まるのではなく、まず「スタート画面」を出して、押したら遊び始める形にします。
そのために **画面（シーン）を 2 つに分ける** という Phaser の考え方を導入します。

これまで `scene: { create: ... }` と 1 つのシーンで書いてきました。この節からは、それぞれの画面を
**クラス**として定義し、`Phaser.Game` に一覧で渡します。今後の節はこの形を土台にします。

> **今回さわる `game/`:** `main.js` を書き換え

## シーンをクラスにする

Phaser のシーンは `Phaser.Scene` を継承したクラスで書けます。`super('名前')` でそのシーンに
名前を付け、`create()` に画面の中身を書きます。名前は `this.scene.start('名前')` で他の画面へ
移るときに使います。

### スタート画面（StartScene）

タイトルと「スタート」ボタンを置き、ボタンが押されたら Game シーンへ移ります。

```js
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

    startText.on('pointerdown', () => this.scene.start('Game'));
  }
}
```

- `this.add.text(x, y, 文字, スタイル)` … 文字を置きます。
- `.setOrigin(0.5)` … 文字の**中心**を (x, y) に合わせます（既定は左上起点）。
- `.setInteractive({ useHandCursor: true })` … その文字をクリック可能にし、カーソルを指の形にします。
- `startText.on('pointerdown', ...)` … ボタンが押されたら `this.scene.start('Game')` で Game 画面へ。

### ゲーム画面（GameScene）

前の節の `create` の中身を、そのまま `GameScene` の `create()` に移します。中身（箱・落とす処理）は
変わりません。

```js
class GameScene extends Phaser.Scene {
  constructor() {
    super('Game');
  }

  create() {
    // ここは 06 の create の中身をそのまま移動（箱の描画・当たり判定・落とす処理）
  }
}
```

## ゲームにシーンを登録する

最後に `Phaser.Game` の `scene` に、**配列で**シーンを渡します。配列の**先頭が最初に表示される画面**です。

```js
new Phaser.Game({
  type: Phaser.AUTO,
  width: 400,
  height: 600,
  backgroundColor: '#fdf6e3',
  physics: {
    default: 'matter',
    matter: { gravity: { y: 1 } },
  },
  scene: [StartScene, GameScene],
});
```

## 動かす

最初にタイトルと「▶ スタート」が出て、押すとゲーム画面に切り替わり、これまで通りボールを落とせます。
画面を分けられたので、次の節で「ゲームオーバー画面」も足せます。

::preview[このステップの完成イメージ（実際に触って動かせます）]

::checkpoint{open="main.js"}
