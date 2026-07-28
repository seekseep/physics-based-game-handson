---
docs: true
title: X はタップ位置・Y は固定で落とす
---

# 06 X はタップ位置・Y は固定で落とす

![Xはタップ位置・Yは固定で落とす](./images/00-thumbnail.svg)

本家スイカゲームは「上から横方向を狙って落とす」操作です。前の節では押した場所にそのまま
ボールが出ていましたが、この節では **横（X）はタップ位置・縦（Y）は画面上部の固定値**にして、
必ず上から落ちるようにします。

> **今回さわる `game/`:** `main.js` を書き換え

## 落とす高さを固定し、X を箱の内側に収める

`pointerdown` の中を書き換えます。変更点は 2 つです。

1. 落とす高さ `dropY` を固定値（`100`）にする
2. タップの X が箱からはみ出さないよう、左右の内側に収める

```js
      this.input.on('pointerdown', (pointer) => {
        const radius = 25;
        const dropY = 100;

        // 箱の内側からはみ出さないよう X を制限する
        const x = Phaser.Math.Clamp(pointer.x, box.left + radius, box.right - radius);

        const ball = this.add.circle(x, dropY, radius, '#333333');

        this.matter.add.gameObject(ball, {
          shape: { type: 'circle', radius: radius },
        });
      });
```

`Phaser.Math.Clamp(値, 最小, 最大)` は、値が範囲からはみ出したら端に丸めてくれる関数です。
`box.left + radius` 〜 `box.right - radius` に収めることで、ボールの端が壁にめり込まない位置から
落とせます。Y は `dropY`（＝100）に固定なので、どこをクリックしても同じ高さから落ちます。

## 動かす

箱の上のあたりをクリックすると、その横位置から上部の一定の高さでボールが現れて落ちます。
左右にずらしながらクリックして、狙った場所に積む感覚を確かめてください。

これで「落とす」操作の土台ができました。次の節からは画面（シーン）を分けて、スタート画面を
用意していきます。

::preview[このステップの完成イメージ（実際に触って動かせます）]

::checkpoint{open="main.js"}
