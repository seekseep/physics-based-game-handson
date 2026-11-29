---
docs: true
title: スコアを結果画面に表示する
---

# 06 スコアを結果画面に表示する

![スコアを結果画面に表示する](./images/00-thumbnail.svg)

前の節の「数」を **スコア** と呼ぶことにして、ゲームオーバー画面に引き継いで表示します。
ここでは **シーンからシーンへ値を渡す** やり方を覚えます。

> **今回さわる `game/`:** `scenes/game-scene.js` と `scenes/gameover-scene.js` を書き換え

## 名前をスコアに変える

`count` を `score` に、`countText` を `scoreText` に変え、表示も「スコア: N」にします。

```js
    this.score = 0;
```

```js
    this.scoreText = this.add.text(16, 16, 'スコア: 0', {
      fontSize: '24px',
      color: '#333333',
      fontStyle: 'bold',
    });
```

落とす処理の更新もそれに合わせます。

```js
      this.score += 1;
      this.scoreText.setText('スコア: ' + this.score);
```

## ゲームオーバーへスコアを渡す

`scene.start` は、第 2 引数に**渡したいデータ**を付けられます。ゲームオーバーへ移るところで
スコアを渡します。

```js
        this.scene.start('GameOver', { score: this.score });
```

## 受け取って表示する

`scenes/gameover-scene.js` に `init(data)` を足します。`init` は `create` より前に呼ばれ、
`scene.start` で渡したデータを受け取れます。

```js
  init(data) {
    this.finalScore = data.score ?? 0;
  }
```

`create()` で、受け取ったスコアを表示します（レイアウトも少し整えます）。

```js
    this.add
      .text(200, 300, 'スコア: ' + this.finalScore, {
        fontSize: '28px',
        color: '#333333',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);
```

`?? 0` は「データが渡ってこなかったときは 0 にする」保険です。

## 動かす

ゲームオーバーになると、そのときのスコアが結果画面に出ます。ただし今のスコアは「落とした数」
のまま。次の節で、スコアの増え方を「合体で大きくなったとき」に変えて、ゲームらしくします。

::preview[このステップの完成イメージ（実際に触って動かせます）]

::checkpoint{open="scenes/game-scene.js"}
