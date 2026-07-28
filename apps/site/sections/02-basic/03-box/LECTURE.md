---
docs: true
title: 箱を用意する
---

# 03 箱を用意する

![箱を用意する](./images/00-thumbnail.svg)

ボールを受け止める「箱」（左右の壁と床）を描きます。ただし**この節では見た目を描くだけ**で、
まだ物理の当たり判定はありません。だからボールは箱をすり抜けて落ちていきます。

「まず見た目 → 次に当たり判定」と段階を分けるのは、絵と物理を別々に確認するためです。

> **今回さわる `game/`:** `main.js` を書き換え

## 箱の寸法をまとめる

`create` の先頭に、箱の位置と太さを 1 か所にまとめておきます。あとで壁・床の座標計算に使い回します。

```js
const box = {
      left: 60,
      right: 340,
      top: 150,
      bottom: 540,
      wall: 12,
};
```

- `left` / `right` … 内側の左右の位置
- `top` / `bottom` … 壁の上端・下端（床の高さ）
- `wall` … 壁と床の太さ

## 箱を描く

`this.add.graphics()` は「自由に図形を描くためのペン」です。色を決めて（`fillStyle`）、四角形を
塗る（`fillRect`）を繰り返して、左の壁・右の壁・床を描きます。

```js
const g = this.add.graphics();
g.fillStyle('#e74c3c', 1); // 左の壁（赤）
g.fillRect(box.left - box.wall, box.top, box.wall, box.bottom - box.top);

g.fillStyle('#2ecc71', 1); // 右の壁（緑）
g.fillRect(box.right, box.top, box.wall, box.bottom - box.top);

g.fillStyle('#3498db', 1); // 床（青）
g.fillRect(box.left - box.wall, box.bottom, box.right - box.left + box.wall * 2, box.wall);
```

`fillRect(x, y, 幅, 高さ)` は左上を起点に四角を塗ります。壁は `box` の値から幅・高さを計算しているので、
`box` を変えれば箱全体の大きさが変わります。左右で色を変えているのは、後で「どちら側の壁か」を
目で追いやすくするためです。

## ボールはそのまま

ボールを作る部分は前の節とほぼ同じです。半径を少し小さく（`25`）して、箱に入りやすくしておきます。

```js
const radius = 25;
const ball = this.add.circle(200, 80, radius, '#333333');

this.matter.add.gameObject(ball, {
shape: { type: 'circle', radius: radius },
});
```

## 動かす

箱が表示され、ボールが落ちてきます。でも箱は**絵だけ**なので、ボールは床をすり抜けて消えます。
次の節でこの壁と床に当たり判定を付けます。

::preview[このステップの完成イメージ（実際に触って動かせます）]

::checkpoint{open="main.js"}
