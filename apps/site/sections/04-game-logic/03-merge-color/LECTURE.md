---
docs: true
title: 大きさで色を変える
---

# 03 大きさで色を変える

![大きさで色を変える](./images/00-thumbnail.svg)

大きさを「半径の数値」で持つと、色分けや「同じ大きさ同士だけ合体」といった判定がやりにくく
なります。この節では、大きさを **段階（grade）** という整数で表すように切り替え、段階ごとに
色を変えます。

- `grade = 0, 1, 2, …` と段階が上がるほど大きく、色が変わる
- 半径は `20 + grade * 10` で計算する
- 色は段階に対応した表 `COLORS` から選ぶ

> **今回さわる `game/`:** `scenes/game-scene.js` を書き換え

## 色の表を用意する

`scenes/game-scene.js` の先頭（クラスの外）に、段階ごとの色を並べた表を置きます。この表は
`spawnBall` から参照します。

```js
const COLORS = [
  0xd7263d,
  0xff7096,
  0x8e44ad,
  0xe67e22,
  0x2e86de,
  0x27ae60,
  0xf1c40f,
];
```

## spawnBall を「半径」から「段階」に変える

`spawnBall` の引数を `radius` から `grade` に変え、半径と色をその場で計算します。ボールには
`grade` を持たせます。

```js
  spawnBall(x, y, grade) {
    const radius = 20 + grade * 10;
    const color = COLORS[Phaser.Math.Clamp(grade, 0, COLORS.length - 1)];

    const ball = this.add.circle(x, y, radius, color);
    ball.grade = grade;
    ball.radius = radius; // 線の判定などで使うので半径を持たせておく
    this.matter.add.gameObject(ball, {
      shape: { type: 'circle', radius: radius },
    });
    return ball;
  }
```

`Clamp(grade, 0, COLORS.length - 1)` は、段階が表の数を超えても最後の色で止めるための保険です。

## 呼び出し側も段階で渡す

落とすときは一番下の段階 `0` を渡します（`ballRadius` は使わなくなり、基準半径は `baseRadius`
としてクランプ用にだけ残します）。

```js
    const ball = this.spawnBall(x, dropY, 0);
```

合体予定も、半径ではなく**段階を 1 つ上げた値**で積みます。

```js
        this.pendingMerge.push({
          x: (ballA.x + ballB.x) / 2,
          y: (ballA.y + ballB.y) / 2,
          grade: ballA.grade + 1,
        });
```

`update()` の合体処理も `this.spawnBall(m.x, m.y, m.grade)` に変えます。

## 動かす

落としたボールは一番小さい色、合体するたびに段階が上がって大きく・別の色になります。
「段階」で持てるようになったので、次の節で「**同じ段階同士だけ**合体」を実装できます。

::preview[このステップの完成イメージ（実際に触って動かせます）]

::checkpoint{open="scenes/game-scene.js"}
