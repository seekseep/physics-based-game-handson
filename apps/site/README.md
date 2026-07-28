---
docs: true
title: スイカゲーム風ハンズオン
---

# スイカゲーム風ハンズオン

Phaser 3 + Matter.js で「スイカゲーム風（同じように落として、ぶつかると大きく合体するパズル）」を
少しずつ作っていく教材です。手を動かしてコードを組み立てながら進めます。

教材本体は [sections/](./sections/README.md) にあり、6 つの章（環境構築 → 実装 → 解説）で構成しています。
各節の末尾には、その時点の完成状態を **その場で動かす / ファイル構成を見る / ZIP でダウンロードする /
コード全文を読む** ためのパネルを用意しているので、途中から始めても追いつけます。

> `assets/examples/NN-name/` には各段階の完成コードだけを並べた素の一覧も残しています（教材の元ネタ）。

## 動かし方

各 example は `index.html` と `main.js`（＋必要なら `assets/`）だけで動きます。
`11-split-scenes` 以降は、コードを `helpers.js` / `scenes/*.js` / `main.js` に分割しています
（`index.html` の `<script>` の読み込み順に意味があります）。
ビルドは不要。ローカルサーバーで開いてください（`file://` だと画像・音の読み込みに失敗することがあります）。

```sh
# リポジトリのルートで簡易サーバーを起動
python3 -m http.server 8000
# ブラウザで http://localhost:8000/assets/examples/01-ball/ などを開く
```

Phaser 本体は CDN（cdnjs）から読み込みます。

## ステップ一覧

| #   | フォルダ                     | 内容                                              |
| --- | ---------------------------- | ------------------------------------------------- |
| 01  | `assets/examples/01-ball`           | ボールを表示する（物理なし）                      |
| 02  | `assets/examples/02-falling-ball`   | ボールに重力を与える                              |
| 03  | `assets/examples/03-box`            | 箱を用意する（まだすり抜ける）                    |
| 04  | `assets/examples/04-collision`      | 箱とボールがぶつかり、箱にたまる                  |
| 05  | `assets/examples/05-tap-to-spawn`   | タップした場所にボールを追加                      |
| 06  | `assets/examples/06-fixed-drop`     | X はタップ位置、Y は固定で落とす                  |
| 07  | `assets/examples/07-start-screen`   | スタート画面を用意する                            |
| 08  | `assets/examples/08-gameover-count` | 10個落とすとゲームオーバー                        |
| 09  | `assets/examples/09-line`           | 箱の上に線を引く（表示だけ）                      |
| 10  | `assets/examples/10-gameover-line`  | 線を超えるとゲームオーバー                        |
| 11  | `assets/examples/11-split-scenes`    | シーンごとにファイルを分けて整理する（挙動は 10 と同じ） |
| 12  | `assets/examples/12-merge-same`      | ぶつかると1つになる（大きさは変えない）           |
| 13  | `assets/examples/13-merge-grow`      | 合体で半径に一定値を足して大きくなる              |
| 14  | `assets/examples/14-merge-color`     | 大きさ（段階）に応じて色を変える                  |
| 15  | `assets/examples/15-merge-same-size` | 同じ大きさのときだけ合体する                      |
| 16  | `assets/examples/16-drop-count`      | 落とすたびに数値が増えて表示                      |
| 17  | `assets/examples/17-result-score`    | スコアを結果画面に表示                            |
| 18  | `assets/examples/18-merge-score`     | 合体で大きくなったときにスコア加算                |
| 19  | `assets/examples/19-image`             | ボールを twemoji のフルーツ画像で描く             |
| 20  | `assets/examples/20-random-next-item`  | 落とすフルーツを下から3段階からランダムに選ぶ     |
| 21  | `assets/examples/21-sound-hit`         | 合体（衝突）・落下時に効果音                      |
| 22  | `assets/examples/22-bgm`               | BGM をループ再生                                  |
| 23  | `assets/examples/23-settings-sound`    | 設定で効果音・BGM を切り替え（localStorage 保存） |

各ステップは前のステップをコピーして差分を足した独立コードです。
`index.html` 冒頭のコメントに「そのステップで確認できること」を書いています。

## 素材のライセンス

- フルーツ画像: [Twemoji](https://github.com/twitter/twemoji) — グラフィックは CC-BY 4.0
- 効果音: [Kenney Interface Sounds](https://kenney.nl) — CC0 1.0
- BGM: 本教材用に自作したループ曲 — CC0 1.0

詳細は `assets/examples/21-sound-hit/assets/CREDITS.txt` などを参照してください。
