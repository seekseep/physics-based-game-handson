---
docs: true
title: スイカゲーム風ハンズオン
---

# スイカゲーム風ハンズオン

Phaser 3 + Matter.js で「スイカゲーム風（同じように落として、ぶつかると大きく合体するパズル）」を
少しずつ作っていく教材です。手を動かしてコードを組み立てながら進めます。

Phaser 本体は CDN（cdnjs）から読み込みます。

## 素材のライセンス

- フルーツ画像: [Twemoji](https://github.com/twitter/twemoji) — グラフィックは CC-BY 4.0
- 効果音: [Kenney Interface Sounds](https://kenney.nl) — CC0 1.0
- BGM: 本教材用に自作したループ曲 — CC0 1.0

## 構成

- **教材**: [`sections/`](./sections/README.md) — 章・節ごとの本文（`LECTURE.md`）と、その節の完成コード（`example/`）。
- **教材サイト**: [`site/`](./site/) — Astro + Starlight 製。`README.md` と `sections/` から静的サイトを生成します。
- **完成コード一覧**: [`assets/examples/`](./assets/examples/) — 各段階の完成コードだけを並べた素の一覧（教材の元ネタ）。

## 開発

```sh
cd site
pnpm install
pnpm run dev
```

`pnpm run build` で `site/dist/` に静的サイトを出力します。`main` への push で GitHub Actions（[.github/workflows/deploy-docs.yml](./.github/workflows/deploy-docs.yml)）が GitHub Pages にデプロイします。

## 公開先

https://seekseep.github.io/physics-based-game-handson/
