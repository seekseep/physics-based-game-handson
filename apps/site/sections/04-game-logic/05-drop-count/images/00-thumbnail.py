import sys, pathlib
sys.path.insert(0, "/Users/seekseep/.claude/skills/genfig")
from genfig import Canvas

c = Canvas(640, 360)

c.text(320, 44, "落とすたびに数を表示", scale="title", anchor="middle")

# left: tap to drop a ball into a box
c.emoji("1f446", 96, 96, 56)      # 👆 tap
c.emoji("26ab", 108, 168, 40)     # ⚫ ball falling
c.emoji("1f4e6", 84, 244, 72)     # 📦 box
c.text(120, 336, "落とす", scale="label", anchor="middle")

# connector: drop leads to count update
c.connector(224, 210, 344, 210, label="+1", primary=True)

# right: HUD counter showing the number
c.emoji("1f522", 400, 150, 64)    # 🔢 counter
c.text(432, 240, "0 → 1 → 2", scale="heading", anchor="middle")
c.text(432, 300, "画面に数を表示(HUD)", scale="caption", anchor="middle")

c.save("/Users/seekseep/Development/github.com/seekseep/physics-based-game-handson/apps/site/sections/04-game-logic/05-drop-count/images/00-thumbnail.svg")
