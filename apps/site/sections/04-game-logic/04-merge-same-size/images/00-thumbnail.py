import sys, pathlib
sys.path.insert(0, "/Users/seekseep/.claude/skills/genfig")
from genfig import Canvas

c = Canvas(640, 360)

c.text(320, 44, "同じ大きさ同士だけ合体", scale="title", anchor="middle")

# 左: 同じ大きさ -> 合体OK
c.emoji("1f347", 96, 120, 56)
c.emoji("1f347", 168, 120, 56)
c.emoji("2705", 130, 210, 48)
c.text(150, 296, "同じ大きさは合体", scale="label", anchor="middle")

# 右: 違う大きさ -> 合体しない
c.emoji("1f347", 420, 128, 44)
c.emoji("1f349", 486, 108, 76)
c.emoji("274c", 462, 210, 48)
c.text(486, 296, "違う大きさは合体しない", scale="label", anchor="middle")

c.save("/Users/seekseep/Development/github.com/seekseep/physics-based-game-handson/apps/site/sections/04-game-logic/04-merge-same-size/images/00-thumbnail.svg")
