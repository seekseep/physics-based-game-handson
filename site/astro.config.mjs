import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import handsonKit from 'handson-kit';

const repoUrl = 'https://github.com/seekseep/physics-based-game-handson';

export default defineConfig({
  site: 'https://seekseep.github.io',
  base: '/physics-based-game-handson',
  trailingSlash: 'always',
  integrations: [
    starlight({
      plugins: [
        handsonKit({
          repo: repoUrl,
          zipRoot: 'game',
          // handsondo.dev にも同じ教材があるので、検索エンジンにはそちらを本物と伝える
          canonicalSite: 'https://handsondo.dev',
        }),
      ],
      title: 'スイカゲーム風ハンズオン',
      description: 'Phaser 3 + Matter.js で物理パズルを段階的に作る',
      locales: {
        root: { label: '日本語', lang: 'ja' },
      },
      customCss: ['./src/styles/preview.css'],
      sidebar: [
        { label: 'はじめに', link: '/' },
        // 章 = セクション。各章配下の節（レクチャー）は autogenerate が NN- 順に並べる。
        { label: '01. はじめに', items: [{ autogenerate: { directory: '01-introduction' } }] },
        { label: '02. 実装1 — 基本を作る', items: [{ autogenerate: { directory: '02-basic' } }] },
        { label: '03. 解説1 — ゲームの仕組み', items: [{ autogenerate: { directory: '03-game-engine' } }] },
        { label: '04. 実装2 — ゲームロジック', items: [{ autogenerate: { directory: '04-game-logic' } }] },
        { label: '05. 解説2 — 開発の進め方', items: [{ autogenerate: { directory: '05-development-flow' } }] },
        { label: '06. 実装3 — 装飾を足す', items: [{ autogenerate: { directory: '06-additional-features' } }] },
      ],
    }),
  ],
});
