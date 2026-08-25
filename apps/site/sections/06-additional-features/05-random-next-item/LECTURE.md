---
docs: true
title: 落とすフルーツをランダムにする
---

# 05 落とすフルーツをランダムにする

![落とすフルーツをランダムにする](./images/00-thumbnail.svg)

最後の仕上げです。これまで落とすフルーツは必ず一番小さい段階（grade 0）でした。これを
**下から 3 段階（grade 0〜2）の中からランダムに選ぶ**ようにして、遊びに変化を付けます。

変更は落とす処理だけです。

> **今回さわる `game/`:** `scenes/game-scene.js` を書き換え

## 落とす段階をランダムにする

`scenes/game-scene.js` の落とす処理（`pointerdown`）を書き換えます。段階をランダムに決め、
その段階に合わせて半径も計算します（大きい段階ほど半径が大きいので、はみ出さない X の範囲も
変わります）。

```js
      // 落とすフルーツは下から3段階（grade 0〜2）の中からランダムに選ぶ
      const grade = Phaser.Math.Between(0, 2);

      // 箱の内側からはみ出さないよう X を制限する。半径は段階で変わる
      const radius = 20 + grade * 10;
      const x = Phaser.Math.Clamp(pointer.x, box.left + radius, box.right - radius);

      const ball = this.spawnBall(x, dropY, grade);
```

- `Phaser.Math.Between(0, 2)` … 0・1・2 のどれかをランダムに返します。
- 半径 `20 + grade * 10` は `spawnBall` の中の計算と同じ式で、クランプ用に手元でも求めています。
- `spawnBall` に固定の `0` ではなく、選んだ `grade` を渡します。

これまで先頭で使っていた基準半径 `baseRadius` はもう使わないので削除しておきます。

## 動かす

落とすたびに、小・中・大のフルーツがランダムに出てきます。「同じ段階同士だけ合体」のルールと
合わさって、狙って揃える面白さが増します。

## 完成

これでスイカゲーム風パズルの完成です。ボールの表示から始めて、物理・合体・スコア・画像・音・設定
まで、少しずつ積み上げてきました。ここまでお疲れさまでした。

::preview[このステップの完成イメージ（実際に触って動かせます）]

::checkpoint{open="scenes/game-scene.js"}
