import sys, pathlib
sys.path.insert(0, "/Users/seekseep/.claude/skills/genfig")
from genfig import Canvas

c = Canvas(640, 360)

c.text(320, 44, "箱の上に境界の線を引く", scale="title", anchor="middle")

# 箱（枠）
c.sticky(210, 150, 220, 150, color="gray")

# 箱の中のボール
c.emoji("1f535", 250, 235, 40)
c.emoji("1f534", 300, 235, 40)
c.emoji("1f7e2", 350, 235, 40)

# 赤い境界線（箱の上端付近）
c.sticky(210, 198, 220, 5, color="red")
c.text(320, 184, "境界ライン", scale="label", anchor="middle")

# 注記ラベル
c.text(320, 330, "あとで「超えたら負け」の判定に使う線", scale="caption", anchor="middle")

c.save("/Users/seekseep/Development/github.com/seekseep/physics-based-game-handson/apps/site/sections/02-basic/09-line/images/00-thumbnail.svg")
