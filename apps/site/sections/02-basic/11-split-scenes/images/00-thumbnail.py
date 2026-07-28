import sys, pathlib
sys.path.insert(0, "/Users/seekseep/.claude/skills/genfig")
from genfig import Canvas

c = Canvas(640, 360)

c.text(320, 44, "シーンごとにファイルを分ける", scale="title", anchor="middle")

# Left: one big main.js file
c.sticky(70, 120, 150, 170, color="gray")
c.emoji("1f4c4", 122, 150, 46)
c.text(145, 250, "main.js", scale="heading", anchor="middle")
c.text(145, 276, "全部入り", scale="caption", anchor="middle")

# Split into 3 scene files (right)
c.emoji("1f5c2", 300, 150, 40)

files = [
    ("start-scene.js", "green"),
    ("game-scene.js", "blue"),
    ("gameover-scene.js", "orange"),
]
x0 = 420
for i, (name, color) in enumerate(files):
    y = 108 + i * 78
    c.sticky(x0, y, 180, 60, color=color)
    c.emoji("1f4c4", x0 + 12, y + 14, 30)
    c.text(x0 + 108, y + 34, name, scale="label", anchor="middle")

# Connector from main.js to split
c.connector(228, 200, 410, 200, label="分割", primary=True)

c.save("/Users/seekseep/Development/github.com/seekseep/physics-based-game-handson/apps/site/sections/02-basic/11-split-scenes/images/00-thumbnail.svg")
