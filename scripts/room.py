"""Draws the room at the top of the page: python scripts/room.py

One unit is one pixel of the PNG, the page shows it at twice that size.
"""
import colorsys
import random

from PIL import Image, ImageDraw

W, H = 400, 172
OUT = "public/assets/room"
WINDOW = (76, 14, 324, 98)

THEMES = {
    "light": dict(
        wall="#e3e9f7", wall_low="#d5ddf1", trim="#c3cdE8", floor="#b9c5e4", board="#aab8dc", rug="#8a9bd0", rug2="#a3b1dd",
        frame="#ffffff", frame2="#c9d3ec", desk="#4a5c9e", desk2="#35447f", case="#222c58", dark="#222c58", mid="#5d70b4", pale="#f6f8fe",
        screen="#28336a", code="#8fa6f2", code2="#ffb454", code3="#6fd3c0", hair="#262a4a", hair2="#3b4270", skin="#e0a57a", shirt="#ffffff", shirt2="#cfd8ef",
        amber="#ffb454", amber2="#e58f2f", leaf="#5aa58c", leaf2="#3d7f70", cat="#f29a4a", cat2="#cf7430", belly="#fbd3a2", eye="#ffffff", pupil="#1f2747", sleep="#4a5b9e", lamp="#ffb454", glow=None, cork="#dca873", cork2="#c08a55", paper1="#bccbfc", paper2="#f8b9c8", paper3="#aee3d2",
        sky=["#a9c4f7", "#bdd2fa", "#d3e0fb", "#e8ecfb", "#fbeadb"], sun="#ffc46b", far="#b3c3ec", near="#8ea3dc", front="#6c83c6", lit="#cfdafa", tree="#7fa9b4", rail="#56699f", cloud="#f8faff"),
    "dark": dict(
        wall="#232b54", wall_low="#1d2447", trim="#313b6c", floor="#191f40", board="#141934", rug="#303b74", rug2="#3d4a8a",
        frame="#46538f", frame2="#323d70", desk="#39478a", desk2="#28336a", case="#aebbe8", dark="#0f1430", mid="#4a5a9f", pale="#aebbe8",
        screen="#131a3c", code="#8fa6f2", code2="#ffb454", code3="#6fd3c0", hair="#12152e", hair2="#2b3160", skin="#c98d66", shirt="#c2cbea", shirt2="#8e9aca",
        amber="#ffb454", amber2="#d9842a", leaf="#3f7d70", leaf2="#2b5a55", cat="#d98540", cat2="#a95d29", belly="#eab27a", eye="#fff3dc", pupil="#12172e", sleep="#c3cdf5", lamp="#ffe0a3", glow="#ffcf87", cork="#87634a", cork2="#6d4d39", paper1="#8696d6", paper2="#c48aa0", paper3="#76b3a4",
        sky=["#0e1433", "#131a40", "#1a2350", "#253064", "#37407a"], sun="#f3ecd2", far="#26316a", near="#1b2451", front="#121939", lit="#ffcf87", tree="#17213f", rail="#0c1130", cloud="#2a3569"),
}


class Pen:
    """Rectangles by corner and size, on a transparent sheet."""

    def __init__(self, size, colors):
        self.image = Image.new("RGBA", size)
        self.draw = ImageDraw.Draw(self.image)
        self.colors = colors

    def rect(self, x, y, w, h, color):
        self.draw.rectangle((x, y, x + w - 1, y + h - 1), fill=self.colors.get(color, color))

    def box(self, x, y, w, h, color):
        self.rect(x + 1, y, w - 2, h, color)
        self.rect(x, y + 1, w, h - 2, color)

    def oval(self, x, y, w, h, color):
        self.draw.ellipse((x, y, x + w - 1, y + h - 1), fill=self.colors.get(color, color))

    def poly(self, points, color):
        self.draw.polygon(points, fill=self.colors.get(color, color))

    def clear(self, x, y, w, h):
        self.draw.rectangle((x, y, x + w - 1, y + h - 1), fill=(0, 0, 0, 0))

    def save(self, name):
        self.image.save(f"{OUT}/{name}.png", optimize=True)


def skyline(pen, seed, base, heights, widths, color, lit, chance, end=270):
    spread = random.Random(seed)
    x = -4
    while x < end:
        w, h = spread.randint(*widths), spread.randint(*heights)
        pen.rect(x, base - h, w, h, color)
        if spread.random() < 0.4:
            pen.rect(x + 3, base - h - 3, w - 6, 3, color)
        if spread.random() < 0.3:
            pen.rect(x + w // 2, base - h - 9, 1, 9, color)
        for wy in range(base - h + 3, base - 2, 4):
            for wx in range(x + 2, x + w - 2, 3):
                if spread.random() < chance:
                    pen.rect(wx, wy, 1, 2, lit)
        x += w + spread.choice([0, 0, 1, 4])


def outside(name, colors):
    # A little wider than the window, so it can shift with the pointer
    pen = Pen((264, 84), colors)
    for band, color in enumerate(colors["sky"]):
        top = band * 15
        pen.rect(0, top, 264, 84 - top, color)
    if name == "light":
        pen.oval(184, 30, 30, 30, "sun")
    else:
        pen.oval(196, 9, 15, 15, "sun")
        pen.oval(192, 7, 14, 14, colors["sky"][0])
        stars = random.Random(4)
        for _ in range(34):
            pen.rect(stars.randrange(264), stars.randrange(38), 1, 1, "pale")
    skyline(pen, 11, 84, (18, 40), (9, 17), "far", "lit", 0.10)
    # Monas
    pen.rect(39, 22, 4, 52, "near"); pen.rect(38, 40, 6, 34, "near"); pen.rect(34, 19, 14, 3, "near"); pen.rect(36, 17, 10, 2, "near")
    pen.rect(39, 13, 4, 4, "amber"); pen.rect(40, 10, 2, 3, "amber")
    pen.poly([(24, 72), (58, 72), (52, 66), (30, 66)], "near")
    skyline(pen, 27, 84, (10, 26), (10, 20), "near", "lit", 0.16)
    # Elevated track for the train
    pen.rect(0, 72, 264, 3, "rail")
    for x in range(8, 264, 34):
        pen.rect(x, 75, 4, 9, "rail")
    crowns = random.Random(9)
    for x in range(-4, 264, 11):
        pen.oval(x, 77 + crowns.randrange(3), 15, 12, "tree")
    pen.save(f"outside-{name}")

    cloud = Pen((58, 13), colors)
    cloud.rect(0, 9, 34, 3, "cloud"); cloud.rect(6, 6, 20, 3, "cloud"); cloud.rect(11, 3, 9, 3, "cloud")
    cloud.rect(40, 5, 18, 2, "cloud"); cloud.rect(44, 3, 8, 2, "cloud")
    cloud.save(f"cloud-{name}")

    train = Pen((76, 9), colors)
    for car in range(3):
        x = car * 25
        train.box(x, 0, 25, 9, "frame"); train.rect(x, 6, 25, 1, "amber")
        for win in range(4):
            train.rect(x + 3 + win * 5, 2, 4, 3, "lit" if name == "dark" else "mid")
    # Slanted nose
    train.clear(72, 0, 3, 1); train.clear(73, 1, 2, 1); train.clear(74, 2, 1, 2); train.rect(68, 2, 5, 3, "lit" if name == "dark" else "mid")
    train.save(f"train-{name}")


def shelf(pen):
    pen.rect(14, 46, 46, 104, "desk2"); pen.rect(17, 49, 40, 98, "dark")
    books = random.Random(6)
    for row, floor in enumerate((74, 99, 124, 147)):
        pen.rect(14, floor, 46, 3, "desk")
        x = 19
        while x < 44 - row % 2 * 8:
            w, h = books.choice([3, 4, 5]), books.randint(13, 20)
            color = books.choice(["mid", "pale", "code", "amber", "mid", "desk", "leaf"])
            pen.rect(x, floor - h, w, h, color); pen.rect(x, floor - h + 3, w, 1, "desk2")
            x += w + (1 if books.random() < 0.3 else 0)
    # Trophy
    pen.rect(47, 85, 8, 7, "amber"); pen.rect(45, 86, 2, 3, "amber2"); pen.rect(55, 86, 2, 3, "amber2"); pen.rect(50, 92, 2, 4, "amber2"); pen.rect(47, 96, 8, 3, "amber2")
    # Plant
    pen.rect(29, 37, 14, 9, "pale"); pen.rect(29, 37, 14, 2, "shirt2")
    for tip, side in (((22, 20), 4), ((29, 14), 4), ((43, 13), -4), ((50, 21), -4), ((36, 9), 3)):
        middle = ((tip[0] + 36) // 2, (tip[1] + 36) // 2)
        pen.poly([(36, 37), (middle[0] - side, middle[1] - 2), tip, (middle[0] + side, middle[1] + 2)], "leaf" if tip[0] % 2 else "leaf2")


def arcade(pen):
    pen.poly([(344, 58), (380, 58), (384, 64), (384, 152), (340, 152), (340, 64)], "desk")
    pen.rect(380, 64, 4, 88, "desk2")
    pen.rect(343, 61, 36, 10, "amber"); pen.rect(343, 69, 36, 2, "amber2")
    for x in (348, 354, 360, 366, 372):
        pen.rect(x, 64, 3, 3, "pale")
    pen.rect(343, 74, 36, 28, "dark"); pen.rect(346, 77, 30, 22, "screen")
    for x in range(349, 373, 5):
        pen.rect(x, 80, 4, 2, "code3"); pen.rect(x, 83, 4, 2, "code")
    pen.rect(337, 106, 46, 6, "mid"); pen.rect(337, 111, 46, 3, "desk2")
    pen.rect(346, 100, 2, 6, "pale"); pen.rect(345, 97, 4, 4, "amber")
    for x in (360, 366, 372):
        pen.rect(x, 104, 4, 2, "code3" if x == 366 else "amber")
    pen.rect(350, 122, 20, 16, "desk2"); pen.rect(354, 126, 3, 6, "amber"); pen.rect(362, 126, 3, 6, "amber")


def cork(pen):
    """The board with notes from visitors, above the arcade machine."""
    pen.rect(338, 11, 44, 35, "desk2"); pen.rect(340, 13, 40, 31, "cork")
    crumbs = random.Random(5)
    for _ in range(26):
        pen.rect(crumbs.randrange(340, 380), crumbs.randrange(13, 44), 1, 1, "cork2")
    for x, y, paper in ((343, 16, "code2"), (355, 15, "paper2"), (367, 17, "paper3"), (346, 30, "paper3"), (359, 29, "code2"), (369, 31, "paper1")):
        pen.rect(x, y, 9, 10, paper); pen.rect(x + 4, y + 1, 1, 1, "#c8322b")
        pen.rect(x + 2, y + 4, 5, 1, "desk"); pen.rect(x + 2, y + 6, 3, 1, "desk")


def room(name, colors):
    pen = Pen((W, H), colors)
    pen.rect(0, 0, W, H, "wall"); pen.rect(0, 112, W, 34, "wall_low"); pen.rect(0, 111, W, 1, "trim")
    pen.rect(0, 143, W, 4, "trim"); pen.rect(0, 147, W, 25, "floor")
    for x, y in ((0, 153), (0, 162)):
        pen.rect(x, y, W, 1, "board")
    for x, y, h in ((60, 147, 6), (150, 147, 6), (282, 147, 6), (30, 153, 9), (118, 153, 9), (318, 153, 9), (74, 162, 10), (262, 162, 10), (360, 162, 10)):
        pen.rect(x, y, 1, h, "board")
    pen.oval(112, 151, 176, 19, "rug"); pen.oval(120, 153, 160, 15, "rug2")

    x1, y1, x2, y2 = WINDOW
    pen.rect(x1 - 4, y1 - 4, x2 - x1 + 8, y2 - y1 + 8, "frame"); pen.rect(x1 - 1, y1 - 1, x2 - x1 + 2, y2 - y1 + 2, "frame2")
    pen.clear(x1, y1, x2 - x1, y2 - y1)
    for x in (x1 + 82, x1 + 164):
        pen.rect(x, y1, 3, y2 - y1, "frame"); pen.rect(x + 3, y1, 1, y2 - y1, "frame2")
    pen.rect(x1 - 8, y2 + 2, x2 - x1 + 16, 5, "frame"); pen.rect(x1 - 8, y2 + 7, x2 - x1 + 16, 2, "frame2")

    shelf(pen)
    arcade(pen)
    cork(pen)

    # Desk
    pen.rect(112, 118, 176, 5, "desk"); pen.rect(112, 123, 176, 2, "desk2")
    pen.rect(118, 125, 5, 37, "desk2"); pen.rect(277, 125, 5, 37, "desk2")
    pen.rect(246, 125, 31, 22, "desk"); pen.rect(246, 135, 31, 1, "desk2"); pen.rect(259, 129, 5, 2, "amber"); pen.rect(259, 140, 5, 2, "amber")
    # Mug and lamp
    pen.rect(231, 111, 8, 7, "pale"); pen.rect(239, 113, 2, 3, "pale"); pen.rect(231, 114, 8, 1, "amber")
    pen.rect(122, 115, 14, 3, "dark"); pen.rect(128, 94, 2, 21, "dark"); pen.rect(129, 92, 9, 2, "dark")
    pen.poly([(131, 91), (145, 91), (149, 101), (127, 101)], "lamp"); pen.rect(127, 101, 23, 1, "amber2")
    pen.save(f"room-{name}")

    if colors["glow"]:
        glow = Pen((W, H), colors)
        for step in range(22):
            layer = Pen((W, H), colors)
            layer.oval(50 + step * 4, 38 + step * 3, 176 - step * 8, 132 - step * 6, (255, 150, 60, 5))
            glow.image.alpha_composite(layer.image)
        glow.save("glow-dark")


def screen(name, colors):
    """Apart from the room, so it can make way when the page moves in on it."""
    pen = Pen((W, H), colors)
    pen.rect(194, 108, 12, 8, "case"); pen.rect(184, 115, 32, 3, "case")
    pen.box(148, 70, 104, 40, "case"); pen.rect(151, 73, 98, 34, "screen")
    pen.rect(151, 73, 22, 34, "desk2")
    for y in (77, 81, 85, 91, 95):
        pen.rect(154, y, 14 - y % 5, 1, "mid")
    lines = random.Random(3)
    for row in range(8):
        x = 177 + lines.choice([0, 4, 8])
        for _ in range(lines.randint(2, 4)):
            w = lines.randint(4, 13)
            if x + w < 247:
                pen.rect(x, 76 + row * 4, w, 1, lines.choice(["code", "code", "code2", "code3", "pale"]))
            x += w + 2
    pen.image = pen.image.crop((148, 70, 252, 118))
    pen.save(f"screen-{name}")


def me(name, colors):
    """Back view on the chair. The hands type, and now and then the head nods along."""
    sheet = Image.new("RGBA", (72 * 8, 78))
    for frame in range(8):
        pen = Pen((72, 78), colors)
        nod = 1 if frame in (2, 3, 6) else 0
        left, right = (frame % 2) * 2, (frame + 1) % 2 * 2
        pen.rect(15, 32, 42, 3, "dark"); pen.rect(17, 32, 38, 1, "mid")
        for x, lift in ((12, left), (53, right)):
            pen.box(x, 29 + lift, 7, 5, "skin")
        # Sleeves, shoulders and back are one shape, the sleeves a shade darker
        pen.poly([(29, 28), (42, 28), (53, 32), (59, 40), (60, 50), (55, 56), (16, 56), (11, 50), (12, 40), (18, 32)], "shirt2")
        pen.poly([(29, 28), (42, 28), (51, 32), (53, 42), (53, 58), (18, 58), (18, 42), (20, 32)], "shirt")
        pen.rect(30, 24, 11, 5, "skin"); pen.rect(28, 28, 15, 2, "shirt2")
        pen.box(23, 5 + nod, 26, 20, "hair"); pen.box(26, 2 + nod, 20, 8, "hair"); pen.rect(28, 25 + nod, 16, 1, "hair")
        pen.rect(28, 4 + nod, 9, 2, "hair2"); pen.rect(25, 8 + nod, 3, 6, "hair2")
        # Headphones
        pen.rect(24, 1 + nod, 24, 2, "amber"); pen.rect(22, 3 + nod, 2, 8, "amber"); pen.rect(48, 3 + nod, 2, 8, "amber")
        pen.box(19, 10 + nod, 5, 10, "amber"); pen.box(48, 10 + nod, 5, 10, "amber"); pen.rect(19, 17 + nod, 5, 2, "amber2"); pen.rect(48, 17 + nod, 5, 2, "amber2")
        # Chair
        pen.box(19, 40, 34, 24, "desk2"); pen.box(21, 42, 30, 20, "mid"); pen.rect(24, 46, 24, 1, "desk"); pen.rect(24, 51, 24, 1, "desk"); pen.rect(24, 56, 24, 1, "desk")
        pen.rect(34, 64, 4, 8, "dark"); pen.rect(22, 72, 28, 2, "dark"); pen.rect(21, 74, 4, 3, "dark"); pen.rect(47, 74, 4, 3, "dark"); pen.rect(34, 74, 4, 3, "dark")
        sheet.paste(pen.image, (frame * 72, 0))
    sheet.save(f"{OUT}/me-{name}.png", optimize=True)


def cat(name, colors):
    """Eight frames asleep on the sill, then four frames startled and facing us."""
    sheet = Image.new("RGBA", (40 * 12, 54))
    for frame in range(8):
        pen = Pen((40, 54), colors)
        breath = 1 if frame in (2, 3, 4, 5) else 0
        # Curled up: the back, then the head on the paws, then the tail around the front
        pen.box(12, 28 - breath, 20, 13 + breath, "cat"); pen.box(9, 31 - breath, 27, 10 + breath, "cat"); pen.rect(15, 27 - breath, 14, 2, "cat")
        for x in (21, 25, 29):
            pen.rect(x, 27 - breath + (x > 28), 2, 4, "cat2")
        for ear in (4, 14):
            pen.rect(ear, 28, 4, 3, "cat"); pen.rect(ear + 1, 27, 2, 1, "cat"); pen.rect(ear + 1, 29, 1, 1, "cat2")
        pen.box(3, 30, 16, 11, "cat"); pen.rect(9, 30, 1, 2, "cat2"); pen.rect(12, 30, 1, 2, "cat2")
        pen.rect(18, 32, 1, 7, "cat2")
        for eye in (5, 13):
            pen.rect(eye, 35, 1, 1, "pupil"); pen.rect(eye + 1, 36, 2, 1, "pupil"); pen.rect(eye + 3, 35, 1, 1, "pupil")
        pen.rect(10, 37, 2, 1, "cat2")
        pen.box(19, 37, 17, 4, "cat"); pen.rect(19, 36, 15, 1, "cat2"); pen.rect(19, 38, 3, 2, "cat2")
        if frame:
            size, x, y = (4, 13, 21) if frame < 3 else (4, 17, 15) if frame < 6 else (5, 21, 8)
            pen.rect(x, y, size, 1, "sleep"); pen.rect(x, y + size - 1, size, 1, "sleep")
            for step in range(1, size - 1):
                pen.rect(x + size - 1 - step, y + step, 1, 1, "sleep")
        sheet.paste(pen.image, (frame * 40, 0))
    for frame in range(4):
        pen = Pen((40, 54), colors)
        scared = frame < 2
        # Tail straight up and puffed while scared, then lower
        top = 14 if scared else 22
        pen.box(31, top, 5, 40 - top, "cat"); pen.rect(32, top, 3, 4, "cat2"); pen.rect(27, 36, 6, 4, "cat")
        if scared:
            for y in (19, 24, 29):
                pen.rect(29 + frame, y, 8 - frame, 1, "cat")
        pen.box(13, 26, 14, 8, "cat"); pen.box(11, 29, 18, 12, "cat")
        pen.box(15, 30, 10, 9, "belly"); pen.box(13, 37, 6, 4, "cat"); pen.box(21, 37, 6, 4, "cat")
        if scared:
            for y in (31, 34, 37):
                pen.rect(9 + frame, y, 2, 1, "cat"); pen.rect(29, y, 2 - frame, 1, "cat")
        for ear in (11, 24):
            pen.rect(ear, 14, 5, 4, "cat"); pen.rect(ear + 1, 12, 3, 2, "cat"); pen.rect(ear + 2, 15, 1, 2, "cat2")
        pen.box(10, 16, 20, 13, "cat"); pen.rect(18, 16, 1, 3, "cat2"); pen.rect(21, 16, 1, 3, "cat2")
        for eye in (12, 23):
            if scared:
                pen.box(eye, 19, 5, 5, "eye"); pen.rect(eye + 2, 21, 1, 2, "pupil")
            elif frame == 2:
                pen.rect(eye + 1, 20, 3, 3, "pupil"); pen.rect(eye + 1, 20, 1, 1, "eye")
            else:
                pen.rect(eye + 1, 22, 3, 1, "pupil")
        pen.rect(19, 23, 2, 1, "cat2"); pen.rect(19, 25, 2, 2 if scared else 1, "pupil")
        if scared:
            pen.rect(19, 1, 3, 6, "amber"); pen.rect(19, 8, 3, 2, "amber")
        sheet.paste(pen.image, ((frame + 8) * 40, 0))
    sheet.save(f"{OUT}/cat-{name}.png", optimize=True)


def mug(pen, x, y):
    pen.box(x, y, 17, 18, "pale"); pen.rect(x + 17, y + 4, 4, 2, "pale"); pen.rect(x + 19, y + 6, 2, 6, "pale"); pen.rect(x + 17, y + 12, 4, 2, "pale"); pen.rect(x + 2, y + 1, 13, 2, "cat2")
    pen.rect(x + 4, y + 7, 9, 6, "cat"); pen.rect(x + 4, y + 5, 2, 2, "cat"); pen.rect(x + 11, y + 5, 2, 2, "cat"); pen.rect(x + 6, y + 9, 1, 2, "pupil"); pen.rect(x + 10, y + 9, 1, 2, "pupil")


def headphones(pen, x, y):
    pen.oval(x + 2, y, 24, 22, "dark"); pen.oval(x + 5, y + 3, 18, 18, "desk"); pen.rect(x + 2, y + 14, 24, 9, "desk")
    for cup, pad in ((0, 5), (21, 19)):
        pen.box(x + cup, y + 10, 7, 11, "amber"); pen.box(x + pad, y + 11, 4, 9, "dark")


def cactus(pen, x, y):
    pen.box(x + 5, y + 2, 7, 15, "leaf"); pen.box(x, y + 6, 4, 6, "leaf"); pen.rect(x + 3, y + 10, 2, 2, "leaf"); pen.box(x + 13, y + 4, 4, 6, "leaf"); pen.rect(x + 12, y + 8, 2, 2, "leaf")
    for dx, dy in ((7, 5), (9, 8), (7, 11), (1, 8), (15, 6)):
        pen.rect(x + dx, y + dy, 1, 1, "leaf2")
    pen.rect(x + 7, y, 3, 2, "code2"); pen.box(x + 1, y + 15, 15, 4, "cat"); pen.rect(x + 3, y + 19, 11, 7, "cat"); pen.rect(x + 3, y + 19, 11, 1, "cat2")


def pov(name, colors):
    """The desk from my chair, in front of the screen: its stand, a mug, a mouse, a gamepad, headphones and a cactus."""
    pen = Pen((250, 46), colors)
    pen.rect(0, 4, 250, 42, "desk"); pen.rect(0, 4, 250, 1, "mid")
    for x, y, w in ((46, 14, 20), (10, 38, 26), (186, 10, 26), (214, 34, 28)):
        pen.rect(x, y, w, 1, "desk2")
    pen.rect(116, 14, 18, 14, "case"); pen.rect(116, 14, 18, 2, "desk2"); pen.box(100, 26, 50, 4, "case")
    # Mat under the keyboard and the mouse
    pen.box(78, 30, 114, 17, "rug"); pen.rect(79, 31, 112, 1, "rug2")
    pen.box(174, 32, 11, 14, "pale"); pen.rect(179, 33, 1, 4, "trim")
    mug(pen, 16, 12)
    # Gamepad
    pen.box(46, 30, 28, 10, "pale"); pen.box(46, 33, 8, 11, "pale"); pen.box(66, 33, 8, 11, "pale"); pen.rect(54, 39, 12, 1, "trim")
    pen.rect(49, 34, 5, 1, "pupil"); pen.rect(51, 32, 1, 5, "pupil"); pen.box(54, 35, 4, 4, "mid"); pen.box(62, 35, 4, 4, "mid"); pen.rect(58, 32, 4, 1, "amber")
    for x, y, color in ((69, 32, "leaf"), (67, 34, "code"), (71, 34, "cat"), (69, 36, "amber")):
        pen.rect(x, y, 1, 1, color)
    headphones(pen, 198, 23)
    cactus(pen, 225, 1)
    pen.save(f"pov-{name}")


def keys(name, colors):
    """The keyboard with its lights moving along, and my hands: the top row types, the bottom row rests."""
    presses = [0, 5, 2, 7, 3, 4, 1, 6, 2, 5, 0, 7]
    sheet = Image.new("RGBA", (82 * len(presses), 16 * 2))
    for row in range(2):
        for frame, press in enumerate(presses):
            pen = Pen((250, 46), colors)

            def light(x):
                red, green, blue = colorsys.hsv_to_rgb(((x - 84) / 82 - frame / len(presses)) % 1, 0.62, 1)
                return tuple(round(part * 255) for part in (red, green, blue))

            pen.box(86, 32, 78, 14, "dark")
            for x in range(87, 163):
                pen.rect(x, 31, 1, 1, (*light(x), 120))
            for line in range(3):
                for key in range(14):
                    x = 89 + key * 5 + line % 2
                    pen.rect(x, 34 + line * 4, 4, 3, light(x))
            for side, (sleeve, hand, thumb) in enumerate(((90, 94, 105), (144, 142, 140))):
                pen.box(sleeve, 43, 17, 3, "shirt"); pen.box(hand, 38, 14, 6, "skin"); pen.box(thumb, 41, 5, 3, "skin")
                for finger in range(4):
                    x, down = hand + 1 + finger * 3, row == 0 and press == side * 4 + finger
                    if down:
                        pen.rect(89 + (x - 89) // 5 * 5, 34, 4, 3, "#ffffff")
                    pen.rect(x, 37 if down else 36, 2, 3, "skin")
            sheet.paste(pen.image.crop((84, 30, 166, 46)), (frame * 82, row * 16))
    sheet.save(f"{OUT}/keys-{name}.png", optimize=True)


def stroll(colors):
    """The cat on the taskbar, facing right: four steps, then sitting with the tail down and up."""
    sheet = Image.new("RGBA", (26 * 4, 16 * 3))
    for step in range(4):
        pen = Pen((26, 16), colors)
        sway, bob = (0, 1, 0, -1)[step], step % 2
        pen.rect(3, 4 + bob, 2, 4, "cat"); pen.rect(2 + (sway > 0), 1 + bob, 2, 4, "cat")
        pen.rect(4, 6 + bob, 15, 6, "cat")
        for x in (7, 10, 13):
            pen.rect(x, 6 + bob, 1, 3, "cat2")
        for x, move in ((5, sway), (8, -sway), (14, sway), (17, -sway)):
            pen.rect(x + move, 11, 2, 5 - (move > 0), "cat" if move >= 0 else "cat2")
        pen.rect(16, 2, 9, 7, "cat"); pen.rect(16, 0, 2, 2, "cat"); pen.rect(23, 0, 2, 2, "cat")
        pen.rect(19, 4, 1, 2, "pupil"); pen.rect(23, 4, 1, 2, "pupil"); pen.rect(21, 6, 1, 1, "cat2")
        sheet.paste(pen.image, (step * 26, 0))
    for row, tail in ((1, 13), (2, 9)):
        pen = Pen((26, 16), colors)
        pen.rect(4, 14, 5, 2, "cat"); pen.rect(3, tail, 2, 15 - tail, "cat")
        pen.rect(8, 10, 10, 6, "cat"); pen.rect(10, 7, 8, 4, "cat"); pen.rect(10, 9, 1, 3, "cat2"); pen.rect(12, 8, 1, 3, "cat2"); pen.rect(14, 13, 1, 3, "cat2")
        pen.rect(12, 2, 9, 7, "cat"); pen.rect(12, 0, 2, 2, "cat"); pen.rect(19, 0, 2, 2, "cat")
        pen.rect(15, 4, 1, 2, "pupil"); pen.rect(19, 4, 1, 2, "pupil"); pen.rect(17, 6, 1, 1, "cat2")
        for frame in range(4):
            sheet.paste(pen.image, (frame * 26, row * 16))
    sheet.save(f"{OUT}/stroll.png", optimize=True)


PIECES = {
    "p": ("", "", "", "", "      ##", "     ####", "     ####", "      ##", "     ####", "      ##", "      ##", "     ####", "    ######", "   ########", "   ########"),
    "n": ("", "      # #", "     #####", "    #######", "   ##.######", "  ##########", "  ##########", "  ### ######", "      ######", "     ######", "    ######", "    ######", "    #######", "   #########", "   #########"),
    "b": ("", "       #", "       #", "      ###", "     ##.##", "    ##.####", "    #######", "    #######", "     #####", "      ###", "     #####", "      ###", "     #####", "   #########", "   #########"),
    "r": ("", "", "   ## ### ##", "   ## ### ##", "   #########", "   #########", "    #######", "     #####", "     #####", "     #####", "     #####", "     #####", "    #######", "   #########", "   #########"),
    "q": ("       #", "  #   ###   #", "  #    #    #", "  ##  ###  ##", "  ##  ###  ##", "  ###########", "   #########", "   #########", "    #######", "     #####", "     #####", "     #####", "    #######", "   #########", "   #########"),
    "k": ("       #", "     #####", "       #", "      ###", "  ###  #  ###", " ##### # #####", " #############", " #############", "  ###########", "   #########", "    #######", "    #######", "    #######", "   #########", "   #########"),
}


ROOFTOP = {
    "light": dict(
        dusk=["#8f9fe4", "#a6a9ea", "#c0b2ea", "#d9bbe4", "#efc3d8", "#fccbc4", "#ffd6ae", "#ffe2a4"], sun="#fff0c2", halo="#ffdf9c", hills="#d3b3dc", far="#b79fd8", mid="#8f84c8", near="#6764ae", lit="#ffe3a8", tree="#4d5597", rail="#474d8e",
        desk="#4a5c9e", desk2="#35447f", edge="#5d70b4", wire="#5a5fa6", star=None),
    "dark": dict(
        dusk=["#0b0f2c", "#10153a", "#171b49", "#212258", "#2e2a67", "#403274", "#573c7e", "#714a84"], sun="#f3ecd2", halo="#23265c", hills="#362f6b", far="#2b2a62", mid="#1e2150", near="#13173e", lit="#ffcf87", tree="#0e1232", rail="#0a0d28",
        desk="#39478a", desk2="#28336a", edge="#4a5a9f", wire="#0a0d28", star="#c3cdf5"),
}


def rooftop(name, colors):
    """Where I write: a desk on a roof in Jakarta, at sunset or at night. The page covers the middle on a laptop."""
    pen = Pen((480, 270), {**colors, **ROOFTOP[name]})
    dusk = pen.colors["dusk"]
    for band, color in enumerate(dusk):
        top = band * 26
        pen.rect(0, top, 480, 270 - top, color)
        # Two rows of dots soften the step to the next colour
        for x in range(0, 480, 2):
            if band:
                pen.rect(x, top - 1, 1, 1, color); pen.rect(x + 1, top, 1, 1, dusk[band - 1])
        for x in range(0, 480, 4):
            if band:
                pen.rect(x + 1, top - 3, 1, 1, color); pen.rect(x + 2, top + 2, 1, 1, dusk[band - 1])
    if name == "light":
        pen.oval(384, 132, 60, 60, "halo"); pen.oval(392, 140, 44, 44, "sun")
    else:
        pen.oval(404, 86, 48, 48, "halo"); pen.oval(412, 94, 32, 32, "sun")
        for x, y, size in ((420, 102, 6), (432, 108, 4), (424, 115, 5), (434, 99, 3)):
            pen.oval(x, y, size, size, "#ddd3b4")
        scatter = random.Random(8)
        for _ in range(110):
            x, y = scatter.randrange(480), scatter.randrange(130)
            # Dimmer where the heading of my posts is, or they look like full stops
            pen.rect(x, y, 1, 1, "hills" if 22 < y < 92 else "star")
    pen.poly([(0, 196), (46, 160), (70, 172), (104, 148), (150, 184), (196, 196)], "hills"); pen.poly([(270, 196), (330, 172), (366, 180), (410, 166), (480, 190), (480, 200), (270, 200)], "hills")
    skyline(pen, 21, 214, (28, 58), (12, 22), "far", "lit", 0.05, 480)
    skyline(pen, 5, 214, (20, 44), (14, 26), "mid", "lit", 0.12, 480)
    # Monas
    pen.rect(63, 128, 8, 86, "near"); pen.rect(61, 160, 12, 54, "near"); pen.rect(54, 122, 26, 5, "near"); pen.rect(57, 118, 20, 4, "near"); pen.poly([(34, 208), (100, 208), (88, 196), (46, 196)], "near")
    pen.rect(63, 110, 8, 8, "amber"); pen.rect(65, 105, 4, 5, "amber"); pen.rect(66, 102, 2, 3, "sun")
    skyline(pen, 33, 214, (8, 26), (12, 24), "near", "lit", 0.18, 480)
    pen.rect(0, 206, 480, 3, "rail")
    for x in range(10, 480, 40):
        pen.rect(x, 209, 5, 14, "rail")
    crowns = random.Random(3)
    for x in range(-6, 480, 13):
        pen.oval(x, 210 + crowns.randrange(5), 19, 20, "tree")

    pen.rect(0, 224, 480, 46, "desk"); pen.rect(0, 224, 480, 2, "edge")
    for x, y, w in ((40, 236, 26), (6, 258, 34), (120, 246, 40), (200, 262, 30), (300, 240, 36), (350, 260, 28), (442, 262, 30)):
        pen.rect(x, y, w, 1, "desk2")
    # Lamp
    pen.rect(16, 186, 2, 46, "dark"); pen.box(8, 231, 18, 4, "dark"); pen.poly([(9, 172), (25, 172), (31, 188), (3, 188)], "lamp"); pen.rect(3, 188, 29, 1, "amber2"); pen.rect(14, 170, 6, 2, "dark")
    # Books with a plant on top
    for x, y, w, h, cover, label in ((34, 232, 40, 7, "paper1", "case"), (37, 225, 35, 7, "cat", "pale"), (33, 219, 37, 6, "paper3", "case")):
        pen.box(x, y, w, h, cover); pen.rect(x + 5, y + 2, 2, h - 4, label); pen.rect(x + w - 9, y + 2, 5, h - 4, label)
    for x, y, w in ((44, 200, 4), (49, 196, 4), (54, 199, 4), (41, 204, 5), (56, 203, 5)):
        pen.box(x, y, w, 10, "leaf"); pen.rect(x + 1, y + 2, 1, 7, "leaf2")
    pen.box(43, 210, 16, 3, "pale"); pen.rect(45, 213, 12, 6, "pale"); pen.rect(45, 213, 12, 1, "trim")
    mug(pen, 76, 238)
    # Pencil
    pen.rect(12, 250, 26, 2, "amber"); pen.rect(38, 250, 2, 2, "belly"); pen.rect(40, 250, 1, 2, "pupil"); pen.rect(9, 250, 3, 2, "paper2")
    # Typewriter
    pen.rect(222, 196, 36, 26, "pale"); pen.rect(226, 201, 20, 1, "sleep"); pen.rect(226, 205, 26, 1, "trim"); pen.rect(226, 209, 23, 1, "trim")
    pen.box(208, 219, 64, 6, "dark"); pen.box(202, 220, 7, 4, "amber"); pen.box(271, 220, 7, 4, "amber")
    pen.box(212, 224, 56, 14, "leaf"); pen.rect(218, 227, 44, 5, "dark"); pen.box(206, 236, 68, 18, "leaf"); pen.rect(206, 250, 68, 3, "leaf2")
    for row in range(3):
        for key in range(12 - row):
            pen.rect(212 + row * 2 + key * 5, 239 + row * 4, 3, 2, "pale")
    # Film camera, instant photos and a chess knight
    pen.box(172, 240, 26, 15, "dark"); pen.rect(172, 246, 26, 4, "cat2"); pen.box(178, 237, 10, 4, "dark"); pen.oval(179, 242, 12, 12, "pale"); pen.oval(181, 244, 8, 8, "case"); pen.rect(183, 246, 2, 2, "code"); pen.rect(192, 242, 3, 2, "amber")
    for x, y, picture in ((286, 244, "paper2"), (300, 249, "paper3")):
        pen.rect(x, y, 15, 17, "pale"); pen.rect(x + 2, y + 2, 11, 10, picture); pen.rect(x + 2, y + 8, 11, 4, "leaf" if picture == "paper3" else "sleep")
    pen.box(386, 246, 13, 4, "pale"); pen.rect(388, 239, 9, 7, "pale"); pen.box(387, 230, 11, 9, "pale"); pen.rect(384, 234, 5, 4, "pale"); pen.rect(394, 227, 3, 4, "pale"); pen.rect(389, 232, 1, 2, "pupil"); pen.rect(388, 245, 9, 1, "trim")
    headphones(pen, 402, 242)
    cactus(pen, 456, 208)
    if name == "dark":
        # Soft light around the lamp
        glow = Image.new("RGBA", pen.image.size)
        for size, alpha in ((60, 14), (40, 18)):
            ring = Image.new("RGBA", pen.image.size)
            ImageDraw.Draw(ring).ellipse((17 - size // 2, 196 - size // 2, 17 + size // 2, 196 + size // 2), fill=(255, 207, 135, alpha))
            glow = Image.alpha_composite(glow, ring)
        pen.image = Image.alpha_composite(pen.image, glow)
    pen.save(f"rooftop-{name}")

    # Bulbs on a wire, the second frame has the other half of them brighter
    sheet = Image.new("RGBA", (960, 30))
    for frame in range(2):
        pen = Pen((480, 30), {**colors, **ROOFTOP[name]})
        for post in range(0, 480, 120):
            for x in range(120):
                sag = round(14 - 14 * ((x - 60) / 60) ** 2)
                pen.rect(post + x, 2 + sag, 1, 1, "wire")
                if x % 20 == 10:
                    bright = (x // 20 + frame) % 2
                    pen.rect(post + x, 3 + sag, 1, 2, "wire"); pen.box(post + x - 2, 5 + sag, 5, 6, "amber" if bright else "amber2"); pen.rect(post + x - 1, 6 + sag, 2, 2, "#fff0c2" if bright else "amber")
        sheet.paste(pen.image, (480 * frame, 0))
    sheet.save(f"{OUT}/bulbs-{name}.png", optimize=True)


def steam():
    sheet = Image.new("RGBA", (48, 16))
    for frame in range(4):
        pen = Pen((12, 16), {})
        for x, start in ((2, 0), (7, 3)):
            for y in range(12):
                fade = 40 + 14 * y
                pen.rect(x + [0, 1, 1, 0][(y // 2 + frame + start) % 4], y + 2, 1, 1, (255, 255, 255, fade))
        sheet.paste(pen.image, (12 * frame, 0))
    sheet.save(f"{OUT}/steam.png", optimize=True)


def covers(colors):
    """Six pictures for posts that have none, 64 x 40 each, next to each other."""
    sheet = Image.new("RGBA", (64 * 6, 40))
    prints = [Pen((64, 40), colors) for _ in range(6)]
    night, rain, monas, hills, story, shelf = prints

    # The cat on a roof under the moon
    for band, color in enumerate(("#1a1f52", "#262762", "#3b3176", "#573f86")):
        night.rect(0, band * 9, 64, 40, color)
    night.oval(36, 4, 21, 21, "#3b3a7c"); night.oval(39, 7, 15, 15, "#f3ecd2"); night.oval(42, 10, 3, 3, "#ddd3b4"); night.oval(47, 14, 4, 4, "#ddd3b4")
    for x, y in ((5, 4), (14, 9), (24, 3), (30, 12), (9, 17), (60, 3), (20, 16), (61, 22)):
        night.rect(x, y, 1, 1, "#c3cdf5")
    night.poly([(0, 34), (24, 27), (63, 36), (63, 40), (0, 40)], "#13173e"); night.rect(46, 26, 8, 10, "#13173e"); night.rect(45, 25, 10, 2, "#1e2150")
    night.box(17, 19, 10, 10, "cat"); night.box(16, 12, 11, 9, "cat"); night.rect(16, 10, 3, 3, "cat"); night.rect(24, 10, 3, 3, "cat"); night.rect(19, 15, 1, 2, "pupil"); night.rect(23, 15, 1, 2, "pupil")
    night.rect(21, 12, 1, 2, "cat2"); night.box(20, 22, 4, 6, "belly"); night.rect(27, 26, 5, 2, "cat"); night.rect(31, 21, 2, 6, "cat"); night.rect(31, 20, 2, 2, "cat2")

    # Coffee while it rains
    rain.rect(0, 0, 64, 40, "#7f93d4"); rain.rect(0, 16, 64, 24, "#93a6df")
    for x, y, w in ((0, 17, 9), (11, 12, 8), (22, 19, 10), (35, 10, 9), (46, 16, 7), (55, 13, 9)):
        rain.rect(x, y, w, 20, "#6b7dc4")
    drops = random.Random(6)
    for _ in range(34):
        rain.rect(drops.randrange(64), drops.randrange(30), 1, 3, "#d3dcf9")
    rain.rect(41, 0, 2, 31, "pale"); rain.rect(0, 30, 64, 10, "#c08a55"); rain.rect(0, 30, 64, 2, "#dca873")
    mug(rain, 13, 17)
    for x, y in ((18, 13), (19, 11), (18, 9), (24, 14), (25, 12), (24, 10), (25, 8)):
        rain.rect(x, y, 1, 2, "pale")

    # Monas in the evening
    for band, color in enumerate(("#c0b2ea", "#efc3d8", "#fccbc4", "#ffd6ae", "#ffe2a4")):
        monas.rect(0, band * 8, 64, 40, color)
    monas.oval(32, 11, 24, 24, "#ffdf9c"); monas.oval(35, 14, 18, 18, "#fff0c2")
    for x, y, w in ((0, 25, 8), (8, 21, 7), (27, 24, 8), (36, 28, 9), (46, 23, 7), (54, 26, 10)):
        monas.rect(x, y, w, 15, "#b79fd8")
    monas.rect(19, 9, 4, 26, "#6764ae"); monas.rect(14, 9, 14, 3, "#6764ae"); monas.rect(16, 7, 10, 2, "#6764ae"); monas.rect(19, 3, 4, 4, "amber"); monas.rect(20, 1, 2, 2, "amber")
    monas.poly([(9, 35), (32, 35), (27, 31), (14, 31)], "#6764ae"); monas.rect(0, 34, 64, 6, "#4d5597")
    for x in range(-3, 64, 9):
        monas.oval(x, 32, 11, 8, "#4d5597")

    # A train through the hills
    hills.rect(0, 0, 64, 40, "#a9c4f7"); hills.rect(0, 12, 64, 28, "#cfe0fb"); hills.oval(44, 4, 11, 11, "sun")
    hills.rect(6, 8, 16, 3, "pale"); hills.rect(10, 5, 8, 3, "pale"); hills.rect(28, 13, 12, 2, "pale")
    hills.poly([(0, 26), (15, 13), (32, 26)], "#8ea3dc"); hills.poly([(20, 26), (41, 16), (64, 26)], "#a4b6e6"); hills.poly([(15, 13), (11, 17), (19, 17)], "pale")
    hills.rect(0, 25, 64, 15, "#76bda3"); hills.oval(-14, 27, 56, 26, "leaf"); hills.oval(30, 30, 50, 24, "leaf2")
    hills.rect(0, 26, 64, 2, "#56699f")
    for x in (3, 20, 37):
        hills.rect(x, 18, 16, 8, "pale"); hills.rect(x, 23, 16, 1, "amber")
        for window in (2, 6, 10):
            hills.rect(x + window, 20, 3, 2, "mid")
    hills.rect(53, 20, 2, 6, "pale"); hills.rect(55, 22, 1, 4, "pale")

    # The typewriter
    story.rect(0, 0, 64, 40, "#f8b9c8"); story.rect(0, 30, 64, 10, "#e08ea6")
    story.rect(20, 3, 24, 16, "pale"); story.rect(23, 6, 12, 2, "sleep"); story.rect(23, 10, 18, 1, "trim"); story.rect(23, 13, 15, 1, "trim")
    story.box(13, 17, 38, 4, "dark"); story.box(10, 17, 4, 4, "amber"); story.box(50, 17, 4, 4, "amber"); story.box(16, 21, 32, 8, "leaf"); story.rect(20, 22, 24, 3, "dark"); story.box(12, 27, 40, 9, "leaf"); story.rect(13, 34, 38, 2, "leaf2")
    for row in range(2):
        for key in range(8):
            story.rect(16 + row + key * 4, 29 + row * 3, 2, 1, "pale")

    # Things on a shelf
    shelf.rect(0, 0, 64, 40, "#aee3d2"); shelf.rect(0, 32, 64, 3, "#c08a55"); shelf.rect(0, 35, 64, 5, "#92cfbb")
    cactus(shelf, 5, 6)
    shelf.box(27, 17, 21, 15, "dark"); shelf.rect(27, 22, 21, 5, "cat2"); shelf.box(32, 14, 9, 4, "dark"); shelf.oval(32, 19, 11, 11, "pale"); shelf.oval(34, 21, 7, 7, "case"); shelf.rect(36, 23, 2, 2, "code"); shelf.rect(43, 19, 3, 2, "amber")
    for x, h, cover in ((51, 19, "cat"), (55, 22, "sleep"), (59, 17, "paper2")):
        shelf.rect(x, 32 - h, 4, h, cover); shelf.rect(x + 1, 35 - h, 2, 2, "pale")

    for i, pen in enumerate(prints):
        sheet.paste(pen.image, (64 * i, 0))
    sheet.save(f"{OUT}/covers.png", optimize=True)

    peg = Pen((7, 11), colors)
    peg.box(0, 0, 7, 11, "cork"); peg.rect(3, 0, 1, 11, "cork2"); peg.rect(0, 5, 7, 1, "pale"); peg.rect(1, 10, 5, 1, "cork2")
    peg.save("peg")


def pieces():
    """Mine on the top row, the cat's below. A dot is a hole, the right side and the foot are a shade darker."""
    sheet = Image.new("RGBA", (17 * 6, 17 * 2))
    for row, (face, shade, edge) in enumerate((("#f6f8fe", "#c3cde8", "#28336a"), ("#f29a4a", "#cf7430", "#4a2413"))):
        for column, rows in enumerate(PIECES.values()):
            pen = Pen((17, 17), {})
            filled = {(x + 1, y + 1) for y, line in enumerate(rows) for x, mark in enumerate(line) if mark != " "}
            for x, y in filled:
                for side, down in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                    if (x + side, y + down) not in filled:
                        pen.rect(x + side, y + down, 1, 1, edge)
            for x, y in filled:
                hole = rows[y - 1][x - 1] == "."
                dark = (x + 1, y) not in filled or (x + 2, y) not in filled or y == 15
                pen.rect(x, y, 1, 1, edge if hole else shade if dark else face)
            sheet.paste(pen.image, (column * 17, row * 17))
    sheet.save(f"{OUT}/pieces.png", optimize=True)


# One per level, in the order of the level buttons. Head, body and paws as x, y, width, height.
OPPONENTS = (
    dict(name="kitten", cat="#fdf1e0", cat2="#f0b27a", belly="#ffffff", nose="#ee8ca0", iris="#5b8def", head=(11, 11, 26, 16), body=(15, 24, 18, 12), ears=(12, 30), eyes=(14, 28), tail=(33, 25)),
    dict(name="house", cat="#f29a4a", cat2="#cf7430", belly="#fbd3a2", nose="#1f2747", head=(10, 6, 28, 18), body=(10, 20, 28, 16), ears=(11, 31), eyes=(13, 29), tail=(38, 14)),
    dict(name="street", cat="#8f94ab", cat2="#5b6079", belly="#c3c7d6", nose="#1f2747", head=(9, 7, 30, 17), body=(7, 21, 34, 15), ears=(10, 32), eyes=(13, 29), tail=(42, 17)),
)


def seen_from_behind(pen, look, frame):
    """The loser, with the tail beating on the table."""
    (x, y, w, h), (body_x, body_y, body_w, body_h) = look["head"], look["body"]
    for ear in look["ears"]:
        side = 2 if ear < 24 else -2
        pen.rect(ear + side, y - 3, 6, 5, "cat"); pen.rect(ear + side + 1, y - 5, 4, 2, "cat")
    if look["name"] == "street":
        pen.clear(33, 2, 2, 3)
    pen.box(x + 3, y, w - 6, h, "cat"); pen.box(body_x, body_y, body_w, body_h, "cat")
    if look["name"] == "kitten":
        pen.box(26, y, 8, 7, "cat2"); pen.box(body_x + 2, body_y + 4, 7, 6, "cat2")
    else:
        for line in range(y + 3, 36, 4):
            pen.rect(20, line, 8, 2, "cat2")
    end = body_x + body_w
    pen.rect(end - 1, 32, 5, 3, "cat"); pen.rect(end + 3, 28 if frame else 32, 3, 7 if frame else 3, "cat2")


def seen_from_front(pen, look, mood, frame):
    name, low = look["name"], 1 if mood == "thinking" else 0
    (x, y, w, h), body = look["head"], look["body"]
    y += low

    tail, top = look["tail"]
    top -= 2 * frame
    pen.rect(tail - 1, 31, 4, 4, "cat"); pen.box(tail + 2, top, 4, 35 - top, "cat"); pen.rect(tail + 2, top, 4, 3, "cat2")
    if name == "street":
        # Once broken, it never grew straight
        pen.clear(tail + 2, top, 4, 6); pen.box(tail, top, 4, 7, "cat"); pen.rect(tail, top, 4, 3, "cat2")

    pen.box(*body, "cat"); pen.box(18, body[1] + 1, 12, 35 - body[1], "belly")
    if name != "kitten":
        for stripe in (25, 29):
            pen.rect(body[0], stripe, 4, 2, "cat2"); pen.rect(body[0] + body[2] - 4, stripe, 4, 2, "cat2")

    for ear in look["ears"]:
        pen.rect(ear, y - 3, 6, 5, "cat"); pen.rect(ear + 1, y - 5, 4, 2, "cat"); pen.rect(ear + 2, y - 2, 2, 3, "cat2")
    pen.box(x, y, w, h, "cat")
    if name == "kitten":
        # One ear and one eye in orange
        pen.rect(30, y - 3, 6, 4, "cat2"); pen.rect(31, y - 5, 4, 2, "cat2"); pen.box(26, y, 11, 9, "cat2")
    else:
        for stripe in (20, 23, 26):
            pen.rect(stripe, y, 2, 4, "cat2")
    if name == "house":
        pen.rect(16, y + h, 16, 2, "#3d5fd0"); pen.box(22, y + h, 4, 4, "#ffd45e"); pen.rect(23, y + h + 2, 2, 1, "#a8641c")
    if name == "street":
        # A bite out of the ear, and cheeks that make it look wider
        pen.clear(35, y - 5, 3, 3); pen.rect(35, y - 2, 1, 1, "cat2")
        for tuft in (y + 9, y + 12):
            pen.rect(x - 2, tuft, 3, 2, "cat"); pen.rect(x + w - 1, tuft, 3, 2, "cat")

    snout = y + h - 8
    pen.box(18, snout, 12, 7, "belly"); pen.rect(23, snout, 2, 2, "nose"); pen.rect(23, snout + 2, 2, 2, "pupil" if name != "kitten" else "cat2")
    if name == "street":
        pen.rect(21, snout + 4, 6, 1, "pupil"); pen.rect(21, snout + 5, 1, 1, "#ffffff")

    look_down = mood != "waiting"
    aside = {"thinking": frame * 2 - 1, "moving": frame * 2 - 1}.get(mood, 0)
    for eye in look["eyes"]:
        level = y + h - 13
        if mood == "pleased":
            pen.rect(eye, level + 3, 1, 1, "pupil"); pen.rect(eye + 1, level + 2, 4, 1, "pupil"); pen.rect(eye + 5, level + 3, 1, 1, "pupil")
        elif mood == "waiting" and frame:
            pen.rect(eye, level + 3, 6, 1, "pupil")
        elif name == "kitten":
            pen.box(eye, level, 6, 7, "eye"); pen.box(eye + 1 + max(aside, 0), level + 1 + look_down, 4, 5, "iris")
            pen.rect(eye + 2 + max(aside, 0), level + 2 + look_down, 2, 3, "pupil"); pen.rect(eye + 2 + max(aside, 0), level + 2 + look_down, 1, 1, "eye")
        elif name == "street":
            pen.rect(eye, level + 2, 6, 4, "#f4d35e"); pen.rect(eye - 1, level + 1, 8, 1, "pupil"); pen.rect(eye + 2 + aside, level + 2 + look_down, 2, 3, "pupil")
        else:
            pen.box(eye, level, 6, 6, "eye"); pen.rect(eye + 2 + aside, level + 2 + look_down, 2, 3, "pupil")
    if name == "street":
        for step in range(3):
            pen.rect(33 + step // 2, y + 1 + step, 1, 1, "belly"); pen.rect(33 + step // 2, y + 11 + step, 1, 1, "belly")
    if mood == "pleased":
        pen.rect(21, snout + 3, 6, 1, "pupil"); pen.rect(20, snout + 2, 1, 1, "pupil"); pen.rect(27, snout + 2, 1, 1, "pupil")

    # Paws on the edge of the table. The one that moves a piece is drawn by CatArm.jsx.
    for side, paw in enumerate((13, 27)):
        if mood != "moving" or frame != side:
            pen.box(paw, 31, 8, 5, "cat"); pen.rect(paw + 2, 34, 1, 2, "cat2"); pen.rect(paw + 5, 34, 1, 2, "cat2")


def opponents(colors):
    """The three cats across the board, two frames for each mood: waiting, thinking, moving, pleased, sulking."""
    sheet = Image.new("RGBA", (48 * 2 * len(OPPONENTS), 36 * 5))
    for column, look in enumerate(OPPONENTS):
        for row, mood in enumerate(("waiting", "thinking", "moving", "pleased", "sulking")):
            for frame in range(2):
                pen = Pen((48, 36), {**colors, **look})
                if mood == "sulking":
                    seen_from_behind(pen, look, frame)
                else:
                    seen_from_front(pen, look, mood, frame)
                sheet.paste(pen.image, ((column * 2 + frame) * 48, row * 36))
    sheet.save(f"{OUT}/opponents.png", optimize=True)


for theme, theme_colors in THEMES.items():
    outside(theme, theme_colors)
    room(theme, theme_colors)
    screen(theme, theme_colors)
    me(theme, theme_colors)
    cat(theme, theme_colors)
    pov(theme, theme_colors)
    keys(theme, theme_colors)
    rooftop(theme, theme_colors)
steam()
covers(THEMES["light"])
stroll(THEMES["light"])
pieces()
opponents(THEMES["light"])
