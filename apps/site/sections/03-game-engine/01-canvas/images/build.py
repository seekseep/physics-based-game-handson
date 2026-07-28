#!/usr/bin/env python3
"""03-game-engine/01-canvas レクチャーの図解 SVG を全て生成する。

各 ## セクションに 1 枚ずつ対応:
  01-dom-parts.svg     Web ページは部品でできている(DOM) / PART-WHOLE
  02-dom-heavy.svg     ゲームには向かない(数が増える=重い) / SCALE
  03-canvas-board.svg  Canvas は 1 枚の絵を描く板 / CONTAINER
  04-dom-svg-canvas.svg DOM/SVG/Canvas の使い分け / SPLITTING
  05-canvas-can-do.svg  Canvas でできること / CENTER-PERIPHERY
  06-canvas-webgl-three.svg  Three.js など / SOURCE-PATH-GOAL
"""

import os
import sys

sys.path.insert(0, "/Users/seekseep/.claude/skills/genfig")
from genfig import Canvas  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))


def out(name):
    return os.path.join(HERE, name)


# ---------------------------------------------------------------------------
# 01 Web ページは部品でできている（DOM） — PART-WHOLE
# ブラウザという 1 枚の枠の中に、見出し・段落・ボタン・画像が別々の部品として並ぶ。
# ---------------------------------------------------------------------------
def fig01():
    c = Canvas(860, 560)
    c.text(430, 52, "Web ページ＝意味を持つ「部品」の集まり（DOM）", scale="title")

    # ブラウザという 1 枚の枠
    c.sticky(70, 90, 720, 420, color="gray", rx=20)
    c.text(96, 122, "ブラウザ", scale="heading", fill="#475569", align="left")

    # 部品ボックス群
    # 見出し
    c.sticky(120, 150, 620, 70, color="blue")
    c.text(150, 192, "スイカゲーム", scale="heading", fill="#1d4ed8", align="left")
    c.text(710, 174, "見出し", scale="caption", fill="#1d4ed8", align="right")

    # 段落
    c.sticky(120, 240, 620, 90, color="green")
    c.text(150, 275, "同じフルーツをくっつけて", scale="body", fill="#15803d", align="left")
    c.text(150, 302, "大きく育てよう。", scale="body", fill="#15803d", align="left")
    c.text(710, 262, "段落", scale="caption", fill="#15803d", align="right")

    # ボタン
    c.sticky(120, 350, 290, 130, color="orange")
    c.emoji("1f518", 155, 380, 52)  # 🔘 ラジオボタン
    c.text(300, 400, "スタート", scale="heading", fill="#c2410c", align="left")
    c.text(390, 372, "ボタン", scale="caption", fill="#c2410c", align="right")

    # 画像
    c.sticky(450, 350, 290, 130, color="purple")
    c.emoji("1f5bc", 485, 378, 56)  # 🖼️
    c.text(630, 400, "apple.png", scale="body", fill="#6d28d9", align="left")
    c.text(720, 372, "画像", scale="caption", fill="#6d28d9", align="right")

    c.text(430, 542, "1 つひとつが「意味を持つ部品」。ブラウザが位置と大きさを計算して並べる",
           scale="caption")
    c.save(out("01-dom-parts.svg"))


# ---------------------------------------------------------------------------
# 02 ゲームには向かない — SCALE / COMPULSION
# 左: ボール1個=img部品1個 / 右: ボール100個=img部品100個 → 重い
# ---------------------------------------------------------------------------
def fig02():
    c = Canvas(920, 520)
    c.text(460, 52, "部品が増えるほどブラウザの計算は重くなる", scale="title")

    # 左: ボール1個
    c.sticky(60, 100, 300, 340, color="green")
    c.text(210, 138, "ボール 1 個", scale="heading", fill="#15803d")
    c.emoji("26aa", 180, 185, 60)  # ⚪
    c.text(210, 295, "= img 部品 1 個", scale="label", fill="#15803d")
    c.emoji("1f4a8", 182, 328, 54)  # 💨 スイスイ
    c.text(210, 415, "軽い・スイスイ", scale="label", fill="#15803d")

    # 矢印 1個 → 100個
    c.connector(370, 270, 555, 270, label="100 倍", primary=True, label_scale="label")

    # 右: ボール100個
    c.sticky(560, 100, 300, 340, color="red")
    c.text(710, 138, "ボール 100 個", scale="heading", fill="#b91c1c")
    # 小さい円を格子で多数
    import itertools
    for i, (r, col) in enumerate(itertools.product(range(4), range(6))):
        cx = 600 + col * 36
        cy = 185 + r * 30
        c.ellipse(cx, cy, 11, 11, color="red")
    c.text(710, 335, "= img 部品 100 個", scale="label", fill="#b91c1c")
    c.emoji("1f629", 618, 360, 50)  # 😩 重い
    c.emoji("1f422", 758, 360, 50)  # 🐢 亀
    c.text(710, 428, "重い・カクつく", scale="label", fill="#b91c1c")

    c.text(460, 498, "たくさんのものを自由に速く動かすのは、部品の並べ方が苦手なこと",
           scale="caption")
    c.save(out("02-dom-heavy.svg"))


# ---------------------------------------------------------------------------
# 03 Canvas は 1 枚の絵を描く板 — CONTAINER
# 1 枚の板の上に円が多数あっても部品は増えず 1 枚の絵。
# ---------------------------------------------------------------------------
def fig03():
    c = Canvas(760, 620)
    c.text(380, 52, "Canvas は「1 枚の絵を描く板」", scale="title")

    c.emoji("1f3a8", 250, 78, 44)  # 🎨
    c.text(410, 108, "デジタルの画用紙", scale="label", align="left")

    # 白い板（画用紙）
    c.sticky(120, 150, 520, 340, color="blue", rx=18)
    c.text(150, 182, "Canvas（1 枚の板）", scale="label", fill="#1d4ed8", align="left")

    # 板の中に小さな円を多数（部品ではなく絵）
    import itertools
    for r, col in itertools.product(range(5), range(10)):
        cx = 165 + col * 48
        cy = 235 + r * 48
        colors = ["red", "orange", "yellow", "green", "teal", "purple", "pink"]
        c.ellipse(cx, cy, 17, 17, color=colors[(r + col) % len(colors)])

    c.text(380, 540, "円を 100 個描いても、できるのは「円が描かれた 1 枚の絵」",
           scale="heading")
    c.text(380, 580, "部品は 1 個も増えない → たくさん動くゲームに向く", scale="body")
    c.save(out("03-canvas-board.svg"))


# ---------------------------------------------------------------------------
# 04 DOM・SVG・Canvas の使い分け — SPLITTING
# 3 カラム比較。
# ---------------------------------------------------------------------------
def fig04():
    c = Canvas(960, 500)
    c.text(480, 52, "DOM・SVG・Canvas の使い分け", scale="title")

    cols = [
        (60, "blue", "1f4c4", "DOM", "意味を持つ部品",
         ["文章・ボタン", "フォーム", "ふつうの画面"]),
        (360, "green", "1f4d0", "SVG", "図形を部品として持つ",
         ["ロゴ・アイコン", "グラフ", "拡大してもきれい"]),
        (660, "orange", "1f3ae", "Canvas", "1 枚の絵（ピクセル）",
         ["たくさんの物体", "速く動く", "ゲーム・演出"]),
    ]
    textcol = {"blue": "#1d4ed8", "green": "#15803d", "orange": "#c2410c"}
    for x, color, cp, title, sub, feats in cols:
        c.sticky(x, 100, 240, 340, color=color)
        c.emoji(cp, x + 120 - 30, 128, 60)
        c.text(x + 120, 218, title, scale="heading", fill=textcol[color])
        c.text(x + 120, 250, sub, scale="caption", fill=textcol[color])
        c.bullets(x + 30, 295, feats, scale="body", fill=textcol[color], align="left")

    c.text(480, 478, "同じ「絵を出す」でも、得意分野が分かれている", scale="caption")
    c.save(out("04-dom-svg-canvas.svg"))


# ---------------------------------------------------------------------------
# 05 Canvas でできること — CENTER-PERIPHERY
# 中央に Canvas 板、そこから 図形/画像/文字/アニメ が放射状。
# ---------------------------------------------------------------------------
def fig05():
    c = Canvas(820, 640)
    c.text(410, 52, "Canvas でできること", scale="title")

    cx, cy = 410, 340
    # 中央の Canvas 板
    c.sticky(cx - 95, cy - 65, 190, 130, color="blue", rx=18)
    c.emoji("1f5a5", cx - 34, cy - 44, 68)  # 🖥️ 板
    c.text(cx, cy + 44, "Canvas", scale="heading", fill="#1d4ed8")

    # 周辺 4 要素。(px,py)=箱の中心。(sx,sy)=中央箱の始点、(ex,ey)=周辺箱の内側角(着点)
    peris = [
        (170, 170, "green", "2b1c", "図形を描く", "線・四角・円",
         315, 277, 292, 232),
        (650, 170, "purple", "1f5bc", "画像を貼る", "apple.png など",
         505, 277, 528, 232),
        (170, 510, "orange", "1f524", "文字を描く", "スコアの数字",
         315, 403, 292, 448),
        (650, 510, "pink", "1f3ac", "アニメにする", "少しずつ動かす",
         505, 403, 528, 448),
    ]
    textcol = {"green": "#15803d", "purple": "#6d28d9",
               "orange": "#c2410c", "pink": "#be185d"}
    for px, py, color, cp, title, sub, sx, sy, ex, ey in peris:
        c.connector(sx, sy, ex, ey, primary=True)
    for px, py, color, cp, title, sub, sx, sy, ex, ey in peris:
        c.sticky(px - 120, py - 60, 240, 120, color=color)
        c.emoji(cp, px - 92, py - 30, 56)
        c.text(px + 20, py - 8, title, scale="label", fill=textcol[color], align="left")
        c.text(px + 20, py + 20, sub, scale="caption", fill=textcol[color], align="left")

    c.text(410, 612, "図形・画像・文字・アニメ――すべて Canvas の上の 1 枚の絵になる",
           scale="caption")
    c.save(out("05-canvas-can-do.svg"))


# ---------------------------------------------------------------------------
# 06 Three.js など — SOURCE-PATH-GOAL / SCALE
# Canvas(2D) → WebGL(3D・難しい) → Three.js(WebGLを楽に)
# ---------------------------------------------------------------------------
def fig06():
    c = Canvas(1020, 420)
    c.text(510, 52, "絵を出す道具には段階がある", scale="title")

    y = 220
    # 3 ノード
    c.sticky(60, 130, 260, 180, color="blue")
    c.emoji("1f5bc", 155, 152, 68)  # 🖼️ 2D の絵
    c.text(190, 258, "Canvas", scale="heading", fill="#1d4ed8")
    c.text(190, 290, "2D の絵", scale="body", fill="#1d4ed8")

    c.sticky(380, 130, 260, 180, color="orange")
    c.emoji("26a0", 475, 152, 62)  # ⚠️ 難しい
    c.text(510, 258, "WebGL", scale="heading", fill="#c2410c")
    c.text(510, 290, "3D の絵・難しい", scale="body", fill="#c2410c")

    c.sticky(700, 130, 260, 180, color="green")
    c.emoji("1f9ca", 795, 152, 64)  # 🧊 立方体/氷
    c.text(830, 258, "Three.js", scale="heading", fill="#15803d")
    c.text(830, 290, "WebGL を楽に", scale="body", fill="#15803d")

    # 段階の矢印
    c.connector(320, y, 380, y, label="3D へ", primary=True)
    c.connector(640, y, 700, y, label="使いやすく", primary=True)

    c.text(510, 400, "この教材は 2D なので Canvas で十分。3D にしたくなったら先がある",
           scale="caption")
    c.save(out("06-canvas-webgl-three.svg"))


if __name__ == "__main__":
    fig01()
    fig02()
    fig03()
    fig04()
    fig05()
    fig06()
    print("done")
