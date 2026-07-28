import sys, pathlib
sys.path.insert(0, "/Users/seekseep/.claude/skills/genfig")
from genfig import Canvas

c = Canvas(640, 360)

c.text(320, 44, "落とすフルーツをランダムに", scale="title", anchor="middle")

# 抽選ボックス（サイコロ）
c.sticky(90, 130, 150, 130, color="purple")
c.emoji("1f3b2", 130, 150, 72)
c.text(165, 245, "ランダム抽選", scale="label", anchor="middle")

# 3つの候補フルーツ（縦並び）
fx = 470
c.emoji("1f34e", fx, 118, 56)   # 小
c.emoji("1f347", fx, 186, 56)   # 中
c.emoji("1f34a", fx, 254, 56)   # 大

c.text(fx + 100, 146, "小", scale="label", anchor="start")
c.text(fx + 100, 214, "中", scale="label", anchor="start")
c.text(fx + 100, 282, "大", scale="label", anchor="start")

# コネクタ（抽選 → 候補）
c.connector(240, 175, fx - 6, 146, primary=True)
c.connector(240, 195, fx - 6, 214, primary=False)
c.connector(240, 215, fx - 6, 282, primary=False)

c.text(320, 330, "grade 0〜2 のどれかを毎回ランダムに", scale="caption", anchor="middle")

c.save("/Users/seekseep/Development/github.com/seekseep/physics-based-game-handson/apps/site/sections/06-additional-features/05-random-next-item/images/00-thumbnail.svg")
