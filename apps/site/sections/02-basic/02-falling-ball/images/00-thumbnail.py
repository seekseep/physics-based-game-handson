import sys, pathlib
sys.path.insert(0, "/Users/seekseep/.claude/skills/genfig")
from genfig import Canvas

c = Canvas(640, 360)

c.text(320, 44, "ボールに重力を与える", scale="title", anchor="middle")

# ball starts high
c.emoji("26ab", 250, 90, 56)
c.text(390, 118, "スタート y=100", scale="caption", anchor="start")

# gravity arrow downward
c.connector(278, 160, 278, 250, label="重力", primary=True)
c.emoji("2b07", 330, 190, 40)
c.text(390, 210, "gravity y=1", scale="label", anchor="start")

# ball falls to bottom
c.emoji("26ab", 250, 258, 56)
c.text(390, 286, "下へ落ちる", scale="heading", anchor="start")

c.save("/Users/seekseep/Development/github.com/seekseep/physics-based-game-handson/apps/site/sections/02-basic/02-falling-ball/images/00-thumbnail.svg")
