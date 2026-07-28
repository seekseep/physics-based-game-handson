import sys, pathlib
sys.path.insert(0, "/Users/seekseep/.claude/skills/genfig")
from genfig import Canvas

c = Canvas(640, 360)

c.text(320, 44, "スタート画面を用意する", scale="title", anchor="middle")

# Start screen frame
c.sticky(70, 100, 200, 200, color="orange")
c.text(170, 130, "スタート画面", scale="label", anchor="middle")
c.emoji("25b6", 130, 175, 48)  # ▶️ play
c.text(200, 205, "START", scale="heading", anchor="middle")

# Game screen frame
c.sticky(370, 100, 200, 200, color="green")
c.text(470, 130, "ゲーム画面", scale="label", anchor="middle")
c.emoji("1f3ae", 446, 165, 48)  # 🎮

# transition arrow
c.connector(280, 200, 360, 200, label="押すと遷移", primary=True)

c.text(320, 330, "画面(シーン)を2つに分ける", scale="caption", anchor="middle")

c.save("/Users/seekseep/Development/github.com/seekseep/physics-based-game-handson/apps/site/sections/02-basic/07-start-screen/images/00-thumbnail.svg")
