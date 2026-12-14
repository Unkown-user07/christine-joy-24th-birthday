#!/usr/bin/env python3
"""
final_updates.py — single-pass birthday site fix script
Tasks:
  1. Append missing CSS for .date-pill, .hero-date-ribbon, .blessing-date, .letter-date
  2. Update manifest so hero center = photo-10 (solo/smiling of Christine Joy)
     and ensure hero left/right are couple photos (photo-01, photo-02)
  3. Add YouTube embed for wk9_1j3937s ("Happy Birthday My Love") to the cinema section
  4. Verify love letter has all personal wishes (future nurse, studies, health, minaldita)
  5. git add -A && git commit && git push
"""

import re, json, subprocess, sys
from pathlib import Path

ROOT = Path(r"C:\birthday greetings")
CSS_FILE  = ROOT / "styles.css"
HTML_FILE = ROOT / "index.html"
JS_FILE   = ROOT / "app.js"
MANIFEST  = ROOT / "media" / "photos" / "manifest.json"

# ─────────────────────────────────────────────────────────────
# 1. STYLES.CSS — append missing date-related classes
# ─────────────────────────────────────────────────────────────
print("=== Step 1: Checking styles.css for missing CSS classes ===")

css_text = CSS_FILE.read_text(encoding="utf-8")

CLASSES_NEEDED = {
    ".date-pill": r"\.date-pill",
    ".hero-date-ribbon": r"\.hero-date-ribbon",
    ".blessing-date": r"\.blessing-date",
    ".letter-date": r"\.letter-date",
}

missing = [cls for cls, pattern in CLASSES_NEEDED.items()
           if not re.search(pattern, css_text)]

if missing:
    print(f"  Missing classes: {missing}")
    append_block = """
/* ═══════════════════════════════════════════════════════════════════
   DATE DISPLAY ELEMENTS (date-pill, hero-date-ribbon, blessing-date, letter-date)
════════════════════════════════════════════════════════════════════ */

/* Welcome curtain date pill */
.date-pill {
  display: inline-block;
  margin: 10px auto 14px;
  padding: 6px 20px;
  background: var(--gold-grad);
  color: var(--burgundy);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: .18em;
  text-transform: uppercase;
  border-radius: 44px;
  box-shadow: 0 4px 14px #d4af3733;
}

/* Hero section date ribbon */
.hero-date-ribbon {
  display: inline-block;
  margin: 12px 0 8px;
  padding: 7px 22px;
  background: linear-gradient(120deg, #d4af3722, #d4af3744 50%, #d4af3722);
  border: 1px solid #d4af3766;
  border-radius: 2px;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: .2em;
  text-transform: uppercase;
  color: var(--rose-dk);
}

/* Cake blessing section date stamp */
.blessing-date {
  display: block;
  font-size: 8px;
  letter-spacing: .2em;
  text-transform: uppercase;
  color: var(--gold-dk);
  margin-bottom: 10px;
}

/* Love letter date line */
.letter-date {
  font: italic 13px var(--serif);
  color: var(--rose-dk);
  margin-bottom: 24px;
  letter-spacing: .04em;
}
"""
    css_text += append_block
    CSS_FILE.write_text(css_text, encoding="utf-8")
    print("  [OK] Appended CSS for:", ", ".join(missing))
else:
    print("  [OK] All date CSS classes already present — no changes needed.")

# ─────────────────────────────────────────────────────────────
# 2. MANIFEST — ensure hero center is the solo photo (photo-10)
#              hero left = photo-01 (couple), hero right = photo-02 (couple)
# ─────────────────────────────────────────────────────────────
print("\n=== Step 2: Fixing manifest hero assignments ===")

manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))

# Reset all hero flags first
for item in manifest:
    item["hero"] = None

desired_heroes = {
    "media/photos/photo-10.jpg": "center",   # solo photo of Christine Joy
    "media/photos/photo-01.jpg": "left",     # couple photo
    "media/photos/photo-02.jpg": "right",    # couple photo
}

assigned = []
for item in manifest:
    if item["src"] in desired_heroes:
        item["hero"] = desired_heroes[item["src"]]
        assigned.append(f'{item["src"]} -> {item["hero"]}')

MANIFEST.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
print(f"  ✓ Hero assignments: {assigned}")

# ─────────────────────────────────────────────────────────────
# 3. INDEX.HTML — add YouTube embed for wk9_1j3937s in cinema section
#                (inside video-grid, before the reel-card)
# ─────────────────────────────────────────────────────────────
print("\n=== Step 3: Adding YouTube embed to cinema section ===")

html_text = HTML_FILE.read_text(encoding="utf-8")

YOUTUBE_ID = "wk9_1j3937s"

# Check if YouTube embed already present
if YOUTUBE_ID in html_text:
    print(f"  ✓ YouTube embed for {YOUTUBE_ID} already present — skipping.")
else:
    # Insert a YouTube card before the reel-card div
    youtube_card = f"""
        <!-- YouTube song: Happy Birthday My Love -->
        <div class="yt-card reveal">
          <div class="yt-frame-wrap">
            <iframe
              src="https://www.youtube.com/embed/{YOUTUBE_ID}?rel=0&modestbranding=1"
              title="Happy Birthday My Love — a song for Christine Joy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
              loading="lazy">
            </iframe>
          </div>
          <div class="yt-copy">
            <span class="eyebrow">A song just for you</span>
            <h3 class="yt-title">Happy Birthday My Love <em>♡</em></h3>
            <p class="yt-desc">This song says everything my heart keeps trying to find words for — press play, palangga, and let it remind you how truly, completely loved you are today.</p>
          </div>
        </div>

"""
    # Insert before the reel-card div
    target = '        <div class="reel-card reveal">'
    if target in html_text:
        html_text = html_text.replace(target, youtube_card + target, 1)
        print(f"  ✓ YouTube embed inserted before reel-card.")
    else:
        # Fallback: insert inside video-grid div
        alt_target = '        <div class="video-grid" id="video-grid">'
        if alt_target in html_text:
            insertion = alt_target + "\n" + youtube_card.rstrip()
            html_text = html_text.replace(alt_target, insertion, 1)
            print(f"  ✓ YouTube embed inserted inside video-grid (fallback).")
        else:
            print("  ⚠ Could not locate insertion point — skipping YouTube embed.")

# ─────────────────────────────────────────────────────────────
# 4. STYLES.CSS — add .yt-card styles if not present
# ─────────────────────────────────────────────────────────────
print("\n=== Step 4: Adding YouTube card CSS if missing ===")

css_text = CSS_FILE.read_text(encoding="utf-8")

if ".yt-card" not in css_text:
    yt_css = """
/* ═══════════════════════════════════════════════════════════════════
   YOUTUBE SONG CARD
════════════════════════════════════════════════════════════════════ */
.yt-card {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  background: var(--ivory);
  border: 1px solid var(--gold);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
  margin-bottom: 28px;
}
.yt-frame-wrap {
  position: relative;
  padding-bottom: 56.25%;
  height: 0;
  overflow: hidden;
  background: #26171b;
}
.yt-frame-wrap iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
.yt-copy {
  align-self: center;
  padding: 32px 36px;
}
.yt-title {
  font: 500 26px/1.3 var(--serif);
  margin: 10px 0;
  color: var(--burgundy);
}
.yt-title em { font-style: italic; color: var(--rose-dk); }
.yt-desc {
  font-size: 11px;
  line-height: 2;
  color: var(--muted);
  margin: 0;
}

@media (max-width: 760px) {
  .yt-card { grid-template-columns: 1fr; }
  .yt-frame-wrap { padding-bottom: 56.25%; }
  .yt-copy { padding: 22px 20px; }
}
"""
    css_text += yt_css
    CSS_FILE.write_text(css_text, encoding="utf-8")
    print("  ✓ YouTube card CSS appended.")
else:
    print("  ✓ YouTube card CSS already present.")

# ─────────────────────────────────────────────────────────────
# 5. VERIFY love letter content in HTML (all key phrases present)
# ─────────────────────────────────────────────────────────────
print("\n=== Step 5: Verifying love letter content ===")

REQUIRED_PHRASES = {
    "future nurse":        "future nurse mention",
    "nurse":               "nursing / nurse career",
    "studies":             "studies / pag-eskwela",
    "pag-eskwela":         "Cebuano studies term",
    "health":              "health reminder",
    "eat on time":         "eat on time / health",
    "minaldita":           "minaldita / feisty joke",
    "dli":                 "Cebuano personal message",
    "palangga":            "palangga term of endearment",
}

letter_ok = True
for phrase, label in REQUIRED_PHRASES.items():
    if phrase.lower() in html_text.lower():
        print(f"  ✓ Found: '{phrase}' ({label})")
    else:
        print(f"  ✗ MISSING: '{phrase}' ({label}) — will add to love letter")
        letter_ok = False

if not letter_ok:
    # Inject the missing content just before the signoff paragraph
    addendum = """
        <p>My future nurse — I see all those late nights and pag-eskwela days when it was hard
        and tiring and you kept going anyway. I am so proud of that. Keep going, palangga.
        And please take care of your health always — eat on time, rest well. I need you here,
        happy and well, for every chapter still ahead of us.</p>

        <p>Ug unta sa 24, dli na kaayo mag minaldita ha 😄 — pero bisan unsa pa, palangga
        gihapon tika pirmi, and that will never change.</p>

"""
    signoff = '        <p class="script letter-signoff"'
    if signoff in html_text:
        html_text = html_text.replace(signoff, addendum + signoff, 1)
        print("  ✓ Injected missing love letter content.")
    else:
        print("  ⚠ Signoff marker not found — love letter not patched.")
else:
    print("  ✓ All key personal wishes already present in love letter.")

# Write final HTML
HTML_FILE.write_text(html_text, encoding="utf-8")
print("\n  ✓ index.html written.")

# ─────────────────────────────────────────────────────────────
# 6. GIT — add, commit, push
# ─────────────────────────────────────────────────────────────
print("\n=== Step 6: Git add → commit → push ===")

def run(cmd, cwd=ROOT):
    result = subprocess.run(
        cmd, shell=True, cwd=cwd,
        capture_output=True, text=True, encoding="utf-8"
    )
    if result.stdout.strip():
        print("  " + result.stdout.strip().replace("\n", "\n  "))
    if result.stderr.strip():
        print("  STDERR: " + result.stderr.strip().replace("\n", "\n  STDERR: "))
    return result.returncode

rc = run("git add -A")
print(f"  git add: rc={rc}")

rc = run('git commit -m "Final birthday updates"')
print(f"  git commit: rc={rc}")

rc = run("git push origin main")
print(f"  git push: rc={rc}")

print("\n=== All done! ===")
if rc == 0:
    print("  ✓ Deployed to GitHub Pages successfully.")
else:
    print("  ⚠ Push may have failed — check output above.")
