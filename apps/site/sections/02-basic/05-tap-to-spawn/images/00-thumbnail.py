import sys, pathlib
sys.path.insert(0, "/Users/seekseep/.claude/skills/genfig")
from genfig import Canvas

c = Canvas(640, 360)

c.text(320, 44, "タップした場所にボールを追加", scale="title", anchor="middle")

# 左: 指でタップ
c.emoji("1f446", 96, 150, 84)
c.text(138, 262, "タップ", scale="heading", anchor="middle")

# 中央: 出現
c.connector(200, 176, 300, 176, label="その位置に", primary=True)

# 右: 箱の中にボールが出現して落ちる
c.sticky(340, 96, 240, 180, color="blue")
c.emoji("26ab", 396, 130, 44)
c.emoji("26ab", 470, 176, 44)
c.text(460, 256, "ボールが増える", scale="label", anchor="middle")

c.text(320, 320, "タップのたびに1個ずつ生成", scale="caption", anchor="middle")

c.save("/Users/seekseep/Development/github.com/seekseep/physics-based-game-handson/apps/site/sections/02-basic/05-tap-to-spawn/images/00-thumbnail.svg")
