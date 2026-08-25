---
docs: true
title: 落とすたびに数を表示する
---

# 05 落とすたびに数を表示する

![落とすたびに数を表示する](./images/00-thumbnail.svg)

画面に数値（HUD）を出す練習として、まず**落とした回数**を表示します。次の 2 つの節で、これを
「スコア」に育てていきます。

> **今回さわる `game/`:** `scenes/game-scene.js` を書き換え

## 数を持って、画面に文字を置く

`create()` の状態に数を用意し、画面左上に文字を置きます。

```js
    this.count = 0;
```

```js
    this.countText = this.add.text(16, 16, '0', {
      fontSize: '28px',
      color: '#333333',
      fontStyle: 'bold',
    });
```

`this.add.text(x, y, 初期文字, スタイル)` で文字を置けます。左上（16, 16）に「0」を出しておき、
あとで中身だけ書き換えます。書き換えたいので、`this.countText` としてシーンに覚えておきます。

## 落とすたびに増やして表示を更新する

落とす処理の最後で数を増やし、文字を更新します。

```js
      this.count += 1;
      this.countText.setText(String(this.count));
```

`setText(...)` は、すでに置いてある文字の中身だけを差し替えます（毎回新しい文字を作らない）。
`String(this.count)` で数値を文字にしています。

## 動かす

ボールを落とすたびに、左上の数字が 1 ずつ増えます。数値を画面に出して更新する、という
HUD の基本ができました。次の節で、これを「スコア」と呼び、結果画面にも引き継ぎます。

::preview[このステップの完成イメージ（実際に触って動かせます）]

::checkpoint{open="scenes/game-scene.js"}
