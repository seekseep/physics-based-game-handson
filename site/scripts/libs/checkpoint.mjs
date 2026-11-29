/**
 * LECTURE.md 中のセンチネルを、実ファイルから生成したブロックへ展開するモジュール。
 * sync-lectures.mjs から呼ばれる（`./project.zip` 差し替えと同じ「sync 時展開」方式）。
 *
 * 対応センチネル:
 *
 *   ::checkpoint            … 「このステップの完成例」を簡易エディタ UI で表示する。
 *                             左にファイル一覧、右にコード。加えて ZIP ダウンロードボタン。
 *                             対象は現在レクチャーの example/ 配下のコードファイル。
 *
 *   ::assets                … 画像・音などの素材だけを配った ZIP のダウンロードボタンを置く。
 *                             対象は現在レクチャーの example/assets/（build-downloads.mjs が
 *                             `<sec>-<lec>-assets.zip` として出力する）。
 *   ::assets[ラベル]         … ボタンの文言を上書きできる（既定は「素材をダウンロード」）。
 *
 *   ::preview               … その場で遊べるライブプレビュー（iframe）を埋め込む。
 *   ::preview{src="<sec>/<lec>"}   別レクチャーの完成例を指定できる（省略時は現在レクチャー）。
 *   ::preview{demo="<name>"}       example/ ではなく demos/<name>/ を表示する。
 *                                  1 レクチャーに複数置けるので、1 ページに何個でも埋め込める。
 *   ::preview{height="220"}        iframe の高さ（px）を上書きする（既定は CSS の 600px）。
 *   ::preview[キャプション]{...}    figcaption を付けられる。
 *
 * 生成物: エディタは `::::editor{...}` コンテナ（remark-editor.mjs が <section class="editor">
 * に変換）＋コードフェンス。プレビューは生 HTML の <figure><iframe></figure>。
 */

import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { walkFiles } from './fs-walk.mjs';
import { assetsDownloadUrlFor, downloadUrlFor, previewUrlFor } from './naming.mjs';

const CHECKPOINT_RE = /^::checkpoint(?:\[([^\]]*)\])?(?:\{([^}]*)\})?\s*$/;
const PREVIEW_RE = /^::preview(?:\[([^\]]*)\])?(?:\{([^}]*)\})?\s*$/;
const ASSETS_RE = /^::assets(?:\[([^\]]*)\])?(?:\{([^}]*)\})?\s*$/;

const IGNORE_DIRS = new Set(['node_modules', '.git']);
const IGNORE_NAMES = new Set(['.DS_Store']);

// エディタに全文表示する（＝学習者が書く）コードの拡張子。
const CODE_EXT = new Map([
  ['.html', 'html'],
  ['.js', 'js'],
  ['.css', 'css'],
  ['.json', 'json'],
]);

// ファイル一覧の並び順（この順に先頭へ寄せる。残りは名前順）。
const PRIORITY = ['index.html', 'main.js'];

function sortFiles(rels) {
  return rels.slice().sort((a, b) => {
    const ai = PRIORITY.indexOf(a);
    const bi = PRIORITY.indexOf(b);
    if (ai !== -1 || bi !== -1) {
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    }
    return a.localeCompare(b);
  });
}

/** `key="value"` 形式のディレクティブ属性文字列を { key: value } に。 */
function parseAttrs(s) {
  const attrs = {};
  if (!s) return attrs;
  const re = /(\w+)\s*=\s*"([^"]*)"/g;
  let m;
  while ((m = re.exec(s))) attrs[m[1]] = m[2];
  return attrs;
}

/** 現在レクチャーの example/ から、簡易エディタ UI ブロック（Markdown）を作る。 */
async function buildEditorBlock({ exampleAbs, sec, lec, base, open }) {
  const all = await walkFiles(exampleAbs, { ignoreDirs: IGNORE_DIRS, ignoreNames: IGNORE_NAMES });
  const codeFiles = sortFiles(all.filter((rel) => CODE_EXT.has(path.extname(rel).toLowerCase())));

  const zipUrl = downloadUrlFor(base, sec, lec);
  const out = [];
  const openAttr = open ? ` open="${open}"` : '';
  out.push(`::::editor{zip="${zipUrl}"${openAttr}}`);
  for (const rel of codeFiles) {
    const lang = CODE_EXT.get(path.extname(rel).toLowerCase());
    const content = (await readFile(path.join(exampleAbs, ...rel.split('/')), 'utf8')).replace(/\n+$/, '');
    out.push('```' + lang + ' data-file="' + rel + '"');
    out.push(content);
    out.push('```');
  }
  out.push('::::');
  return out.join('\n');
}

/**
 * 素材 ZIP のダウンロードボタンの生 HTML を作る。空行を含めない（HTML ブロックを壊さないため）。
 * 何が入っているかが分かるよう、ファイル名も並べる。assets/ が無いレクチャーでは null。
 */
async function buildAssetsBlock({ exampleAbs, sec, lec, base, label }) {
  const assetsAbs = path.join(exampleAbs, 'assets');
  let files;
  try {
    files = await walkFiles(assetsAbs, { ignoreDirs: IGNORE_DIRS, ignoreNames: IGNORE_NAMES });
  } catch (e) {
    if (e.code === 'ENOENT') return null;
    throw e;
  }
  if (files.length === 0) return null;

  const url = assetsDownloadUrlFor(base, sec, lec);
  const list = files.sort().map((rel) => `<code>${rel}</code>`).join('、');
  return (
    `<div class="assets-download">` +
    `<a class="download-button" href="${url}" download>` +
    `<span class="download-button__icon" aria-hidden="true"></span>` +
    `<span class="download-button__label">${label || '素材をダウンロード'}</span>` +
    `</a>` +
    `<p class="assets-download__files">中身（${files.length} ファイル）: ${list}` +
    `<br />解凍してできる <code>assets/</code> を <code>game/</code> の中に置いてください。</p>` +
    `</div>`
  );
}

/** ライブプレビュー（iframe）の生 HTML を作る。空行を含めない（HTML ブロックを壊さないため）。 */
function buildPreviewBlock({ base, sec, lec, demo, caption, height }) {
  const src = previewUrlFor(base, sec, lec, demo);
  const cap = caption ? `<figcaption class="lecture-preview__caption">${caption}</figcaption>` : '';
  // 高さは CSS（.lecture-preview__frame）の既定 600px を inline style で上書きする。
  const style = /^\d+$/.test(String(height ?? '')) ? ` style="height:${height}px"` : '';
  return (
    `<figure class="lecture-preview">` +
    `<div class="lecture-preview__bar">` +
    `<button type="button" class="lecture-preview__reload" title="プレビューを再読み込み">↻ 再読み込み</button>` +
    `</div>` +
    `<iframe class="lecture-preview__frame" src="${src}" title="ライブプレビュー" loading="lazy"${style}></iframe>` +
    cap +
    `</figure>`
  );
}

/**
 * 本文中の `::checkpoint` / `::preview` センチネルを展開する。
 * current = { sec, lec }（このレクチャー）。lecture 以外の docs では素通しする。
 */
export async function expandCheckpoints(body, { lectureAbsDir, sec, lec, base }) {
  if (!sec || !lec) return body;
  const exampleAbs = path.join(lectureAbsDir, 'example');

  const lines = body.split('\n');
  const out = [];
  for (const line of lines) {
    const cp = line.match(CHECKPOINT_RE);
    if (cp) {
      const cpAttrs = parseAttrs(cp[2]);
      out.push(await buildEditorBlock({ exampleAbs, sec, lec, base, open: cpAttrs.open }));
      continue;
    }
    const as = line.match(ASSETS_RE);
    if (as) {
      const label = as[1] ? as[1].trim() : '';
      const block = await buildAssetsBlock({ exampleAbs, sec, lec, base, label });
      if (block) {
        out.push(block);
        continue;
      }
      console.warn(`[checkpoint] ::assets but no example/assets in sections/${sec}/${lec} (skipped)`);
      continue;
    }
    const pv = line.match(PREVIEW_RE);
    if (pv) {
      const caption = pv[1] ? pv[1].trim() : '';
      const attrs = parseAttrs(pv[2]);
      let tSec = sec;
      let tLec = lec;
      if (attrs.src) {
        const parts = attrs.src.split('/');
        if (parts.length === 2) {
          tSec = parts[0];
          tLec = parts[1];
        }
      }
      out.push(buildPreviewBlock({
        base,
        sec: tSec,
        lec: tLec,
        demo: attrs.demo,
        caption,
        height: attrs.height,
      }));
      continue;
    }
    out.push(line);
  }
  return out.join('\n');
}
