"""03章 02節「物理エンジンって何をしている？」の図解 6 枚をまとめて生成する。

実行: python3 build.py  → 同ディレクトリに 01〜06 の SVG を出力。
"""

import sys
import pathlib

sys.path.insert(0, "/Users/seekseep/.claude/skills/genfig")
from genfig import Canvas

HERE = pathlib.Path(__file__).parent


# ---------------------------------------------------------------------------
# 01 まず、物理法則を思い出す（VERTICALITY / 2法則を鎖で）
# ---------------------------------------------------------------------------
def fig01():
    c = Canvas(720, 600)
    c.text(360, 56, "落下に関わる 2 つの法則", scale="title")

    # ① 重力 → 下向きの速さが増える
    c.sticky(150, 110, 420, 150, color="blue")
    c.emoji("2b07", 190, 150, 68)                     # ⬇️ 重力（下向き）
    c.text(295, 165, "① 重力があると", scale="heading",
           align="left", fill="#1d4ed8")
    c.text(295, 205, "下向きの速さが増える", scale="body", align="left")

    # 鎖でつなぐ縦矢印
    c.connector(360, 265, 360, 355, label="速さが増えたぶん…",
                primary=True)

    # ② 速さ → その分だけ位置が動く
    c.sticky(150, 360, 420, 150, color="teal")
    c.emoji("1f4a8", 190, 400, 68)                    # 💨 速さ
    c.text(295, 415, "② 速さがあると", scale="heading",
           align="left", fill="#0f766e")
    c.text(295, 455, "その分だけ位置が動く", scale="body", align="left")

    c.text(360, 560, "この 2 つを繰り返すと「落下」になる", scale="body",
           fill="#475569")
    c.save(HERE / "01-two-laws.svg")


# ---------------------------------------------------------------------------
# 02 「ほんの少し先」を計算する関数 step（SOURCE-PATH-GOAL）
# ---------------------------------------------------------------------------
def fig02():
    c = Canvas(900, 380)
    c.text(450, 52, "step — ほんの一瞬だけ先へ進める", scale="title")

    # 入力: 今のボール
    c.emoji("26bd", 90, 150, 76)                      # ⚽ 現在のボール
    c.text(128, 250, "今のボール", scale="heading")
    c.text(128, 280, "y, vy, gravity", scale="caption")

    # 処理: step（六角形）
    c.hexagon(360, 130, 180, 120, color="purple")
    c.text(450, 180, "step", scale="title", fill="#6d28d9")
    c.text(450, 214, "1 コマ進める", scale="caption", fill="#6d28d9")

    # 出力: 少し先のボール
    c.emoji("26bd", 730, 150, 76)                     # ⚽ 少し先のボール
    c.text(768, 250, "少し先のボール", scale="heading")
    c.text(768, 280, "y と vy が更新される", scale="caption")

    c.connector(180, 188, 358, 188, label="通す", primary=True)
    c.connector(542, 188, 720, 188, label="進んだ", primary=True)
    c.save(HERE / "02-step-function.svg")


# ---------------------------------------------------------------------------
# 03 何度も呼ぶと「落下」になる（VERTICALITY / 加速）
# ---------------------------------------------------------------------------
def fig03():
    c = Canvas(680, 680)
    c.text(340, 52, "繰り返すほど加速する", scale="title")

    # y = 1, 3, 6, 10（1コマの移動量が 2, 3, 4 と増える）
    steps = [(1, 130), (3, 232), (6, 366), (10, 532)]
    bx = 420
    for i, (yval, py) in enumerate(steps):
        c.emoji("26bd", bx - 30, py - 30, 60)         # ⚽
        c.text(bx + 70, py + 8, f"y = {yval}", scale="heading", align="left")
        if i > 0:
            prev = steps[i - 1][1]
            c.text(bx - 90, (prev + py) / 2 + 6,
                   f"+{yval - steps[i-1][0]}", scale="label",
                   align="right", fill="#c2410c")

    # 左側の下向き加速矢印
    c.connector(200, 120, 200, 560, label="繰り返すほど加速",
                primary=True, label_dy=0)
    c.save(HERE / "03-repeat-fall.svg")


# ---------------------------------------------------------------------------
# 04 エンジンはたくさん・まとめて回す（CYCLE）
# ---------------------------------------------------------------------------
def fig04():
    c = Canvas(760, 700)
    c.text(380, 48, "エンジンは毎コマ、これを回す", scale="title")

    cx, cy = 380, 380
    # 中央: 全物体・毎コマ
    c.ellipse(cx, cy, 118, 88, color="gray")
    c.text(cx, cy - 12, "全物体", scale="heading", fill="#475569")
    c.text(cx, cy + 20, "毎コマ (1秒60回)", scale="caption", fill="#475569")

    # 4 ステップを上→右→下→左の順に配置
    nodes = [
        (380, 150, "blue",  "1f4aa", "① 力を加える", "速さを更新"),   # 💪
        (620, 380, "teal",  "1f4cd", "② 位置を計算", "速さのぶん動く"),  # 📍
        (380, 610, "red",   "1f4a5", "③ 衝突を検出", "押し戻す"),      # 💥
        (140, 380, "purple", "1f501", "④ 繰り返す", "次のコマへ"),     # 🔁
    ]
    for x, y, col, cp, t1, t2 in nodes:
        c.sticky(x - 120, y - 58, 240, 116, color=col)
        c.emoji(cp, x - 96, y - 30, 56)
        tcol = {"blue": "#1d4ed8", "teal": "#0f766e",
                "red": "#b91c1c", "purple": "#6d28d9"}[col]
        c.text(x + 22, y - 6, t1, scale="label", align="left", fill=tcol)
        c.text(x + 22, y + 24, t2, scale="caption", align="left")

    # 時計回りの循環矢印
    c.connector(500, 210, 560, 300, primary=True, curve=-30)
    c.connector(560, 470, 500, 555, primary=True, curve=-30)
    c.connector(255, 555, 200, 470, primary=True, curve=-30)
    c.connector(200, 300, 255, 210, primary=True, curve=-30)
    c.save(HERE / "04-engine-loop.svg")


# ---------------------------------------------------------------------------
# 05 物理エンジンだけでは何も見えない（SOURCE-PATH-GOAL / LINK）
# ---------------------------------------------------------------------------
def fig05():
    c = Canvas(940, 420)
    c.text(470, 52, "物理エンジン + Canvas で初めて見える", scale="title")

    # 物理エンジン: 数を計算
    c.sticky(60, 130, 220, 150, color="blue")
    c.emoji("1f522", 130, 158, 60)                    # 🔢
    c.text(170, 245, "物理エンジン", scale="heading", fill="#1d4ed8")
    c.text(170, 273, "位置を計算する", scale="caption")

    # Canvas: 絵を描く
    c.sticky(360, 130, 220, 150, color="green")
    c.emoji("1f3a8", 430, 158, 60)                    # 🎨
    c.text(470, 245, "Canvas", scale="heading", fill="#15803d")
    c.text(470, 273, "位置に絵を描く", scale="caption")

    # 画面: 見える
    c.emoji("1f5a5", 720, 150, 76)                    # 🖥️
    c.text(758, 250, "画面に見える", scale="heading")
    c.text(758, 280, "プレイヤーが見る", scale="caption")

    c.connector(280, 205, 358, 205, label="位置を渡す", primary=True)
    c.connector(580, 205, 700, 205, label="描き直す", primary=True)

    c.text(170, 340, "数だけでは画面に何も映らない", scale="caption",
           fill="#b91c1c")
    c.save(HERE / "05-physics-plus-canvas.svg")


# ---------------------------------------------------------------------------
# 06 衝突は「押し戻し」だけでなく「きっかけ」にもなる（FORCE / SPLITTING）
# ---------------------------------------------------------------------------
def fig06():
    c = Canvas(920, 480)
    c.text(460, 52, "衝突は「押し戻し」と「きっかけ」の 2 役", scale="title")

    # 2つのボールが衝突
    c.emoji("26bd", 70, 190, 66)                      # ⚽
    c.emoji("1f4a5", 150, 195, 60)                    # 💥
    c.emoji("26bd", 210, 190, 66)                     # ⚽
    c.text(165, 300, "衝突", scale="heading")

    # collisionstart イベント
    c.diamond(360, 150, 200, 150, color="orange")
    c.text(460, 218, "collisionstart", scale="label", fill="#c2410c")
    c.text(460, 246, "イベント発火", scale="caption", fill="#c2410c")

    c.connector(290, 225, 358, 225, primary=True)

    # 役割1: 押し戻し
    c.sticky(650, 110, 240, 120, color="blue")
    c.emoji("1f9f1", 680, 135, 52)                    # 🧱 押し戻し（重ならない）
    c.text(775, 158, "押し戻し", scale="heading", align="left", fill="#1d4ed8")
    c.text(775, 192, "重ならないようにする", scale="caption", align="left")

    # 役割2: きっかけ（合体ルール）
    c.sticky(650, 260, 240, 120, color="green")
    c.emoji("2728", 680, 285, 52)                     # ✨ きっかけ
    c.text(775, 308, "きっかけ", scale="heading", align="left", fill="#15803d")
    c.text(775, 342, "合体などの自分ルール", scale="caption", align="left")

    c.connector(560, 200, 648, 168, label="役割A", primary=True, label_dy=-16)
    c.connector(560, 250, 648, 320, label="役割B", primary=True, label_dy=16)
    c.save(HERE / "06-collision-trigger.svg")


for fn in (fig01, fig02, fig03, fig04, fig05, fig06):
    fn()
print("done")
