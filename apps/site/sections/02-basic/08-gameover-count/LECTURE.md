---
docs: true
title: 10個落とすとゲームオーバー
---

# 08 10個落とすとゲームオーバー

![10個落とすとゲームオーバー](./images/00-thumbnail.svg)

「終わり」がないとゲームになりません。この節では**まず簡単な終了条件**として、
ボールを 10 個落としたらゲームオーバー画面へ移るようにします。

（この「個数で終わる」ルールは仮のものです。次の次の節で「線を超えたら」に置き換えます。
まずはゲームオーバーへの流れを作るのが目的です。）

> **今回さわる `game/`:** `main.js` を書き換え

## 落とした数を数える

`GameScene` に「落とした数」を持たせます。`create()` の先頭で上限と初期値を用意します。

```js
    const maxDrops = 10;
    this.dropCount = 0;
```

`this.dropCount` のように `this.` を付けると、`create` の外（別のイベントや `update`）からも
読み書きできます。落とすたびに増やしたいので、シーンに持たせています。

落とす処理の最後にカウントを増やし、上限に達したら GameOver 画面へ移します。

```js
      this.dropCount += 1;
      if (this.dropCount >= maxDrops) {
        this.scene.start('GameOver');
      }
```

## ゲームオーバー画面を足す

3 つ目のシーン `GameOverScene` を作ります。メッセージを出し、クリックでスタート画面に戻します。

```js
class GameOverScene extends Phaser.Scene {
  constructor() {
    super('GameOver');
  }

  create() {
    this.add
      .text(200, 240, 'ゲームオーバー', {
        fontSize: '32px',
        color: '#c0392b',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    this.add
      .text(200, 320, 'クリックでスタートに戻る', {
        fontSize: '18px',
        color: '#555555',
      })
      .setOrigin(0.5);

    this.input.once('pointerdown', () => this.scene.start('Start'));
  }
}
```

`this.input.once(...)` は `on` と似ていますが、**1 回だけ**反応します。戻る操作は 1 回で十分なので
`once` を使います。

最後に、このシーンも `Phaser.Game` の一覧に足します。

```js
  scene: [StartScene, GameScene, GameOverScene],
```

## 動かす

スタート → ボールを 10 個落とす → ゲームオーバー → クリックでスタートに戻る、という一周が
できました。次の節で、ゲームオーバーの本命ルール「線を超えたら」に向けて、まず線を描きます。

::preview[このステップの完成イメージ（実際に触って動かせます）]

::checkpoint{open="main.js"}
