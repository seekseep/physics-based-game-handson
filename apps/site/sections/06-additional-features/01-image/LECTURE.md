---
docs: true
title: フルーツ画像で描く
---

# 01 フルーツ画像で描く

![フルーツ画像で描く](./images/00-thumbnail.svg)

ここからは仕上げの章です。まずは素っ気ない円を、**フルーツの画像**に置き換えます。段階
（grade）ごとに違うフルーツにして、一気にスイカゲームらしい見た目にします。

> **今回さわる `game/`:** `scenes/game-scene.js` を書き換え / `assets/`（フルーツ画像）を追加

画像は twemoji（絵文字の画像版）のフルーツ 7 種を、`game/assets/` に置きます（ファイル名は
絵文字のコードポイント、例 `1f352.png`）。ここまで育ててきた `game/` に `assets/` フォルダが
加わって、全体はこうなります。

```text
game/
├─ index.html
├─ main.js
├─ assets/            フルーツ画像（1f352.png など）
└─ scenes/
   ├─ start-scene.js
   ├─ game-scene.js
   └─ gameover-scene.js
```

画像は下のボタンからダウンロードできます。解凍してできた `assets/` を `game/` の中に置いて
ください（このステップの完成例 ZIP にも同梱してあります）。

::assets[フルーツ画像をダウンロード]

## 使うフルーツを表にする

`scenes/game-scene.js` の先頭で、これまでの色の表 `COLORS` を、フルーツ名の表 `FRUITS` に
置き換えます。段階が上がるほど後ろのフルーツになります。

```js
// twemoji のコードポイント名（段階が上がるほど後ろのフルーツ）
const FRUITS = ['1f352', '1f353', '1f347', '1f34a', '1f34e', '1f350', '1f349'];
```

## 画像を先に読み込む

画像は使う前に読み込んでおく必要があります。シーンには `preload()` という「読み込み専用の
入り口」があり、`create()` の前に自動で呼ばれます。ここで全フルーツ画像を読み込み、
`fruit0`〜`fruit6` という**キー（あだ名）**を付けます。

```js
  preload() {
    FRUITS.forEach((cp, i) => this.load.image('fruit' + i, 'assets/' + cp + '.png'));
  }
```

`this.load.image(キー, パス)` … その画像を後で `キー` で呼び出せるようにします。

## 円のかわりに画像を置く

`spawnBall` の中を、色付きの円から画像に変えます。画像は元のサイズで表示されるので、
`setDisplaySize` で狙った直径（`radius * 2`）に合わせます。

```js
    const key = 'fruit' + Phaser.Math.Clamp(grade, 0, FRUITS.length - 1);

    const ball = this.add.image(x, y, key);
    ball.setDisplaySize(radius * 2, radius * 2);
```

`this.add.circle(...)` を `this.add.image(x, y, キー)` に変えただけで、あとの物理ボディ化
（`this.matter.add.gameObject`）はそのまま使えます。見た目が円から画像になっても、当たり判定は
同じ半径の円のままです。

> `file://` で直接開くと画像の読み込みに失敗します。ここからはローカルサーバー経由で開いて
> ください（`python3 -m http.server` など。[はじめに](../../README.md) 参照）。

## 動かす

落ちてくるのがフルーツの画像になり、合体するたびに次のフルーツへ変わります。中身は前章の
ロジックのままなのに、印象がまるで違うのを感じてください。

::preview[このステップの完成イメージ（実際に触って動かせます）]

::checkpoint{open="scenes/game-scene.js"}
