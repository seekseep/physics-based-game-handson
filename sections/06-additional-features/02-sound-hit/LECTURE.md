---
docs: true
title: 効果音を鳴らす
---

# 02 効果音を鳴らす

![効果音を鳴らす](./images/00-thumbnail.svg)

落とした瞬間と、合体した瞬間に**効果音**を鳴らします。音が付くと操作の手応えが大きく変わります。

効果音は Kenney の Interface Sounds（CC0）です（`drop.wav` / `merge.wav`）。下のボタンから
ダウンロードして、解凍してできた `assets/` を `game/` の中に置いてください。

::assets[効果音つきの素材をダウンロード]

> **今回さわる `game/`:** `scenes/game-scene.js` を書き換え / `assets/`（効果音）を追加

## 音を読み込む

画像と同じく、音も `preload()` で先に読み込みます。

```js
    this.load.audio('merge', 'assets/merge.wav');
    this.load.audio('drop', 'assets/drop.wav');
```

`this.load.audio(キー, パス)` で読み込み、`merge` / `drop` のキーで呼び出せるようにします。

## 落とすときに鳴らす

落とす処理の最後（ボールを一覧に加えたあと）で、落下音を鳴らします。

```js
      this.sound.play('drop');
```

## 合体するときに鳴らす

合体処理（`collisionstart` で合体が成立したところ）で、合体音を鳴らします。

```js
        this.sound.play('merge');
```

`this.sound.play(キー)` は、読み込んでおいた音を 1 回鳴らすだけの命令です。

> ブラウザは「ユーザーが 1 度操作するまで音を鳴らさない」仕組みになっています。この
> ゲームはクリックで始まるので問題になりませんが、最初の音が出ないときは一度画面を
> クリックしてから試してください。

## 動かす

フルーツを落とすとポンと音が鳴り、合体でも音が鳴ります。次の節で、ずっと流れる BGM を足します。

::preview[このステップの完成イメージ（実際に触って動かせます）]

::checkpoint{open="scenes/game-scene.js"}
