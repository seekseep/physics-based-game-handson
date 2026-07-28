import sys, pathlib
sys.path.insert(0, "/Users/seekseep/.claude/skills/genfig")
from genfig import Canvas

c = Canvas(640, 360)

c.text(320, 44, "フルーツ画像で描く", scale="title", anchor="middle")

# before: plain circle
c.emoji("26ab", 96, 150, 96)
c.text(144, 288, "ただの円", scale="label", anchor="middle")

# arrow
c.connector(210, 198, 320, 198, label="画像に", primary=True)

# after: fruits
c.emoji("1f347", 372, 118, 72)
c.emoji("1f353", 452, 118, 72)
c.emoji("1f34a", 412, 190, 72)
c.text(456, 288, "フルーツ画像", scale="label", anchor="middle")

c.save("/Users/seekseep/Development/github.com/seekseep/physics-based-game-handson/apps/site/sections/06-additional-features/01-image/images/00-thumbnail.svg")
