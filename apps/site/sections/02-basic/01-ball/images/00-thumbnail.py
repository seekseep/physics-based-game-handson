import sys, pathlib
sys.path.insert(0, "/Users/seekseep/.claude/skills/genfig")
from genfig import Canvas

c = Canvas(640, 360)

c.text(320, 44, "ボールを表示する", scale="title", anchor="middle")

# 画面(枠) を付箋で表現
c.sticky(210, 90, 220, 220, color="yellow")

# 枠の中央にボール
c.emoji("26ab", 288, 168, 64)

# ラベル
c.text(320, 296, "画面の中央に円を1個", scale="label", anchor="middle")
c.text(320, 336, "まだ動かない ただ表示するだけ", scale="caption", anchor="middle")

c.save("/Users/seekseep/Development/github.com/seekseep/physics-based-game-handson/apps/site/sections/02-basic/01-ball/images/00-thumbnail.svg")
