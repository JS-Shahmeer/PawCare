# Source of the PawCare icon set. Run: python3 generate_icons.py, then render the SVGs to PNG (1024 px; notif 96 px).
# Shared PawCare mark geometry in a 100x100 box.
TOES = [(23, 43, 7.5, 9.5, -25), (39, 27.5, 8, 10.5, -8), (61, 27.5, 8, 10.5, 8), (77, 43, 7.5, 9.5, 25)]
HEART = "M50 87 C34 76 27 67 29 58.5 C31.5 50.5 42 48.5 50 56.5 C58 48.5 68.5 50.5 71 58.5 C73 67 66 76 50 87 Z"

def mark(toe_fill, heart_fill, scale=1.0, cx=50, cy=50):
    t = f'translate({cx - 50*scale} {cy - 50*scale}) scale({scale})'
    toes = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" transform="rotate({r} {x} {y})" fill="{toe_fill}"/>' for x, y, rx, ry, r in TOES)
    return f'<g transform="{t}">{toes}<path d="{HEART}" fill="{heart_fill}"/></g>'

BG = '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14897F"/><stop offset="1" stop-color="#0B5A54"/></linearGradient></defs>'

def svg(body, size=100, bg=None):
    b = f'<rect width="100" height="100" fill="{bg}"/>' if bg else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 100 100">{BG}{b}{body}</svg>'

files = {
  # Full icon (iOS/legacy): gradient square, mark fills ~62%.
  'icon.svg': svg(mark('#FFFFFF', '#F26B4F', 0.78, 50, 48), bg='url(#g)'),
  # Android adaptive: foreground transparent, mark inside the 66% safe zone.
  'fg.svg': svg(mark('#FFFFFF', '#F26B4F', 0.62, 50, 48)),
  'bg.svg': svg('', bg='url(#g)'),
  'mono.svg': svg(mark('#000000', '#000000', 0.62, 50, 48)),
  'notif.svg': svg(mark('#FFFFFF', '#FFFFFF', 0.95, 50, 49)),
  # Splash: mark on the ground colour.
  'splash.svg': svg(mark('#0F766E', '#F26B4F', 0.9, 50, 48)),
}
for name, s in files.items():
    open(name, 'w').write(s)
