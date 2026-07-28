---
docs: true
title: 箱とボールがぶつかる
---

# 04 箱とボールがぶつかる

![箱とボールがぶつかる](./images/00-thumbnail.svg)

前の節では箱は「絵」だけでした。この節では壁と床に**当たり判定**を付けて、ボールが箱の中に
溜まるようにします。

> **今回さわる `game/`:** `main.js` を書き換え

## 壁と床を「動かない物理ボディ」にする

箱を描いた `graphics` の**すぐ後ろ**に、壁と床の物理ボディを 3 つ足します。
`this.matter.add.rectangle(中心x, 中心y, 幅, 高さ, オプション)` で四角い当たり判定を作れます。

大事なのは `{ isStatic: true }` です。これは「**重力の影響を受けず、その場に固定される**」という指定で、
壁や床のように動かないものに使います。

```js
      const wallH = box.bottom - box.top;
      const wallCY = (box.top + box.bottom) / 2;
      this.matter.add.rectangle(box.left - box.wall / 2, wallCY, box.wall, wallH, { isStatic: true });
      this.matter.add.rectangle(box.right + box.wall / 2, wallCY, box.wall, wallH, { isStatic: true });
      const floorW = box.right - box.left + box.wall * 2;
      this.matter.add.rectangle((box.left + box.right) / 2, box.bottom + box.wall / 2, floorW, box.wall, { isStatic: true });
```

`rectangle` は**中心**の座標を指定する点に注意してください（`fillRect` は左上起点でした）。
そのため、絵と当たり判定がちょうど重なるように `box.wall / 2` などで中心をずらしています。

> 見た目（`fillRect`）と物理（`rectangle`）は別物です。この節では「絵と同じ位置に、見えない当たり判定を
> 置く」ことをしています。数値がぴったり一致していると、絵の壁でボールが止まって見えます。

## 動かす

ボールが床に当たって止まり、箱の中に溜まるようになりました。まだ 1 個ずつしか出ませんが、
次の節でタップするたびにボールを増やせるようにします。

::preview[このステップの完成イメージ（実際に触って動かせます）]

::checkpoint{open="main.js"}
