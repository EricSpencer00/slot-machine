import os

# Define the output directory
output_dir = "static/images"
os.makedirs(output_dir, exist_ok=True)

# Helper function to write SVG content to a file
def write_svg(filename, content):
    with open(os.path.join(output_dir, filename), "w") as f:
        f.write(content)
    print(f"Generated {filename}")

# 1. Cherry (red circle with green stem)
cherry_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <circle cx="35" cy="70" r="20" fill="#d32f2f" stroke="#b71c1c" stroke-width="2"/>
    <circle cx="65" cy="70" r="20" fill="#d32f2f" stroke="#b71c1c" stroke-width="2"/>
    <path d="M35 70 C 35 40, 50 20, 50 10 C 50 20, 65 40, 65 70" stroke="#388e3c" stroke-width="4" fill="none"/>
    <path d="M50 10 L 65 20" stroke="#388e3c" stroke-width="4" fill="none"/>
    <circle cx="40" cy="65" r="5" fill="rgba(255,255,255,0.3)"/>
    <circle cx="70" cy="65" r="5" fill="rgba(255,255,255,0.3)"/>
</svg>"""
write_svg("cherry.svg", cherry_svg)

# 2. Seven (Gold/Red classic 7)
seven_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="2" dy="4" stdDeviation="2" flood-color="#000" flood-opacity="0.5"/>
    </filter>
    <path d="M20,20 L80,20 L50,90 L35,90 L60,35 L20,35 Z" fill="#fdd835" stroke="#fbc02d" stroke-width="2" filter="url(#shadow)"/>
    <text x="50" y="80" font-family="Arial, sans-serif" font-size="20" fill="#d32f2f" text-anchor="middle" font-weight="bold">777</text>
</svg>"""
write_svg("seven.svg", seven_svg)

# 3. Bar (Classic Bar symbol)
bar_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <rect x="10" y="35" width="80" height="30" rx="5" ry="5" fill="#212121" stroke="#424242" stroke-width="2"/>
    <text x="50" y="58" font-family="Arial Black, sans-serif" font-size="22" fill="#fff" text-anchor="middle" letter-spacing="2">BAR</text>
</svg>"""
write_svg("bar.svg", bar_svg)

# 4. Bell (Golden Bell)
bell_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <path d="M50,15 C30,15 25,50 20,70 L80,70 C75,50 70,15 50,15 Z" fill="#ffca28" stroke="#ffa000" stroke-width="2"/>
    <circle cx="50" cy="75" r="8" fill="#ff6f00"/>
    <rect x="45" y="10" width="10" height="10" fill="#ffca28"/>
    <path d="M30,70 L70,70" stroke="#ff6f00" stroke-width="2"/>
</svg>"""
write_svg("bell.svg", bell_svg)

# 5. Lemon (Yellow citrus)
lemon_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <ellipse cx="50" cy="50" rx="35" ry="25" fill="#ffee58" stroke="#fdd835" stroke-width="2"/>
    <circle cx="20" cy="50" r="3" fill="#fdd835"/>
    <circle cx="80" cy="50" r="3" fill="#fdd835"/>
    <path d="M50 30 Q 60 30, 65 40" stroke="rgba(255,255,255,0.6)" stroke-width="2" fill="none"/>
</svg>"""
write_svg("lemon.svg", lemon_svg)

# 6. Diamond (Blue gem)
diamond_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <path d="M50,10 L85,40 L50,90 L15,40 Z" fill="#29b6f6" stroke="#0288d1" stroke-width="1"/>
    <path d="M15,40 L85,40" stroke="#e1f5fe" stroke-width="1"/>
    <path d="M50,10 L50,90" stroke="#e1f5fe" stroke-width="1" opacity="0.5"/>
    <path d="M32.5,25 L67.5,25" stroke="#e1f5fe" stroke-width="1" opacity="0.5"/>
</svg>"""
write_svg("diamond.svg", diamond_svg)

# 7. Dragon (Asian theme - stylized dragon head)
dragon_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <g fill="#ff6f00">
        <ellipse cx="50" cy="45" rx="28" ry="32"/>
        <path d="M35,25 Q30,15 40,10 Q50,8 55,15 Q60,25 55,30 Z" fill="#ff9800"/>
        <circle cx="42" cy="40" r="6" fill="#000"/>
        <circle cx="58" cy="40" r="6" fill="#000"/>
        <path d="M45,50 Q50,55 55,50" stroke="#000" stroke-width="2" fill="none"/>
        <path d="M25,50 Q30,65 35,70" stroke="#ffb300" stroke-width="3" fill="none"/>
        <path d="M75,50 Q70,65 65,70" stroke="#ffb300" stroke-width="3" fill="none"/>
    </g>
</svg>"""
write_svg("dragon.svg", dragon_svg)

# 8. Buddha (Golden meditative figure)
buddha_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <ellipse cx="50" cy="55" rx="25" ry="30" fill="#fdd835"/>
    <circle cx="50" cy="28" r="18" fill="#ffb300"/>
    <circle cx="42" cy="25" r="4" fill="#000"/>
    <circle cx="58" cy="25" r="4" fill="#000"/>
    <path d="M45,32 Q50,35 55,32" stroke="#ff8f00" stroke-width="2" fill="none"/>
    <ellipse cx="50" cy="38" rx="6" ry="4" fill="#ff8f00"/>
    <path d="M35,50 L30,70 M50,60 L50,75 M65,50 L70,70" stroke="#fbc02d" stroke-width="3" fill="none"/>
</svg>"""
write_svg("buddha.svg", buddha_svg)

# 9. Lotus (Water flower)
lotus_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <g>
        <path d="M50,30 Q40,25 35,35 Q30,45 40,50 Q45,40 50,35 Z" fill="#e91e63"/>
        <path d="M50,30 Q60,25 65,35 Q70,45 60,50 Q55,40 50,35 Z" fill="#ec407a"/>
        <path d="M50,50 Q35,50 30,65 Q30,75 45,80 Q50,70 50,60 Z" fill="#ef5350"/>
        <path d="M50,50 Q65,50 70,65 Q70,75 55,80 Q50,70 50,60 Z" fill="#ff7043"/>
        <circle cx="50" cy="55" r="12" fill="#ffeb3b"/>
        <circle cx="45" cy="53" r="2" fill="#fbc02d"/>
        <circle cx="50" cy="50" r="2" fill="#fbc02d"/>
        <circle cx="55" cy="53" r="2" fill="#fbc02d"/>
    </g>
</svg>"""
write_svg("lotus.svg", lotus_svg)

# 10. Bamboo (Green plant)
bamboo_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <g>
        <rect x="42" y="20" width="16" height="60" fill="#2e7d32" stroke="#1b5e20" stroke-width="1"/>
        <ellipse cx="36" cy="35" rx="10" ry="8" fill="#43a047"/>
        <ellipse cx="64" cy="40" rx="10" ry="8" fill="#43a047"/>
        <ellipse cx="32" cy="55" rx="10" ry="8" fill="#43a047"/>
        <ellipse cx="68" cy="50" rx="10" ry="8" fill="#43a047"/>
        <ellipse cx="38" cy="70" rx="10" ry="8" fill="#43a047"/>
        <ellipse cx="62" cy="72" rx="10" ry="8" fill="#43a047"/>
        <line x1="48" y1="30" x2="36" y2="35" stroke="#1b5e20" stroke-width="1"/>
        <line x1="52" y1="35" x2="64" y2="40" stroke="#1b5e20" stroke-width="1"/>
    </g>
</svg>"""
write_svg("bamboo.svg", bamboo_svg)

# 11. Tea (Gaiwan - Chinese tea cup)
tea_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <g>
        <ellipse cx="50" cy="50" rx="20" ry="25" fill="#d7ccc8" stroke="#8d6e63" stroke-width="2"/>
        <ellipse cx="50" cy="30" rx="20" ry="12" fill="#d7ccc8" stroke="#8d6e63" stroke-width="2"/>
        <ellipse cx="50" cy="28" rx="18" ry="10" fill="#ffb74d"/>
        <path d="M65,45 Q75,45 75,55" stroke="#8d6e63" stroke-width="2" fill="none"/>
        <ellipse cx="50" cy="65" rx="25" ry="8" fill="#bcaaa4" stroke="#8d6e63" stroke-width="1"/>
        <circle cx="50" cy="30" r="3" fill="#8d6e63"/>
    </g>
</svg>"""
write_svg("tea.svg", tea_svg)

# 12. Ruby Gem (Red)
gem_red_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs>
        <radialGradient id="rubyGrad" cx="35%" cy="35%">
            <stop offset="0%" style="stop-color:#ff6b6b;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#c62828;stop-opacity:1" />
        </radialGradient>
    </defs>
    <path d="M50,15 L80,45 L70,80 L30,80 L20,45 Z" fill="url(#rubyGrad)" stroke="#8b0000" stroke-width="2"/>
    <path d="M35,45 L50,58 L65,45" fill="rgba(255,255,255,0.3)"/>
    <path d="M50,15 L70,80" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
</svg>"""
write_svg("gem-red.svg", gem_red_svg)

# 13. Sapphire Gem (Blue)
gem_blue_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs>
        <radialGradient id="sapphireGrad" cx="35%" cy="35%">
            <stop offset="0%" style="stop-color:#42a5f5;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#1565c0;stop-opacity:1" />
        </radialGradient>
    </defs>
    <path d="M50,15 L80,45 L70,80 L30,80 L20,45 Z" fill="url(#sapphireGrad)" stroke="#0a3d91" stroke-width="2"/>
    <path d="M35,45 L50,58 L65,45" fill="rgba(255,255,255,0.3)"/>
    <path d="M50,15 L70,80" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
</svg>"""
write_svg("gem-blue.svg", gem_blue_svg)

# 14. Emerald Gem (Green)
gem_green_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs>
        <radialGradient id="emeraldGrad" cx="35%" cy="35%">
            <stop offset="0%" style="stop-color:#66bb6a;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#1b5e20;stop-opacity:1" />
        </radialGradient>
    </defs>
    <path d="M50,15 L80,45 L70,80 L30,80 L20,45 Z" fill="url(#emeraldGrad)" stroke="#003300" stroke-width="2"/>
    <path d="M35,45 L50,58 L65,45" fill="rgba(255,255,255,0.3)"/>
    <path d="M50,15 L70,80" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
</svg>"""
write_svg("gem-green.svg", gem_green_svg)

# 15. Bronze Pot (for jackpots)
pot_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs>
        <linearGradient id="potGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#c17817;stop-opacity:1" />
            <stop offset="50%" style="stop-color:#8b4513;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#5c2e0f;stop-opacity:1" />
        </linearGradient>
    </defs>
    <path d="M25,35 L30,70 Q30,80 50,85 Q70,80 70,70 L75,35 Z" fill="url(#potGrad)" stroke="#3e2723" stroke-width="2"/>
    <ellipse cx="50" cy="35" rx="25" ry="12" fill="#a1887f" stroke="#3e2723" stroke-width="2"/>
    <path d="M35,30 Q35,20 50,15 Q65,20 65,30" stroke="#c17817" stroke-width="2" fill="none"/>
</svg>"""
write_svg("pot.svg", pot_svg)

print("All assets generated successfully!")
