---
docs: true
title: ボールに重力を与える
---

# 02 ボールに重力を与える

![ボールに重力を与える](./images/00-thumbnail.svg)

前の節では円を「置いた」だけでした。この節では物理エンジン（Matter.js）を有効にして、
ボールが重力で落ちていくようにします。

前の [01 ボールを表示する](../01-ball/LECTURE.md) のコードに手を入れていきます。`index.html` は
そのまま（`main.js` を読み込むだけ）で、変えるのは `main.js` です。

> **今回さわる `game/`:** `main.js` を書き換え

## 物理エンジンを有効にする

`new Phaser.Game({ ... })` の設定に `physics` を足します。Phaser には複数の物理エンジンが
ありますが、今回は回転や積み重なりを自然に扱える **Matter.js** を使います。

```js
  physics: {
    default: 'matter',
    matter: { gravity: { y: 1 } },
  },
```

- `default: 'matter'` … このゲームで使う物理エンジンを Matter に指定します。
- `gravity: { y: 1 }` … 下向き（Y のプラス方向）に重力をかけます。値を大きくすると速く落ちます。

## ボールを物理ボディにする

`create` の中を書き換えます。円を作るところは同じですが、落ちる様子が見えるように**少し上（y=100）**から
始め、作った円を **Matter の物理ボディに変換**します。

```js
    create: function () {
      const radius = 30;

      const ball = this.add.circle(200, 100, radius, '#333333');

      this.matter.add.gameObject(ball, {
        shape: {
          type: 'circle',
          radius: radius,
        },
      });
    },
```

ポイントは `this.matter.add.gameObject(ball, { ... })` です。これは「**見た目の円 `ball` に、物理の体を
くっつける**」命令です。`shape` で当たり判定の形（半径 `radius` の円）を指定しています。

見た目（`circle`）と物理（`shape`）で同じ `radius` を渡しているので、絵と当たり判定がぴったり重なります。
以降 Matter が毎フレーム位置を計算し、Phaser がその位置に円を描いてくれます（自分で座標を更新する必要は
ありません）。

## 動かす

ブラウザで開くと、ボールが上から下へ落ちていきます。まだ床がないので画面外まで落ちて消えます。
次の節で受け止める「箱」を用意します。

::preview[このステップの完成イメージ（実際に触って動かせます）]

::checkpoint{open="main.js"}
