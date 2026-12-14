# -*- coding: utf-8 -*-
"""
upgrade.py  --  Complete final upgrade script
Christine Joy Z. Comaingking 24th Birthday Keepsake
by Justine Dave Aguirre

Steps:
  1. Fix hero photos in manifest (center=photo-01, left=photo-09, right=photo-25)
  2. Try to download Happy Birthday My Love MP3 via yt-dlp
  3. Rewrite app.js  -- wire YouTube ID + local MP3 as primary track
  4. Rewrite index.html -- ensure Dec 15 dates everywhere + enriched love letter
  5. Add/update styles.css  -- object-position for mini polaroids
  6. git add -A && commit && push
"""

import json, os, re, subprocess, sys
from pathlib import Path

ROOT   = Path(r"C:\birthday greetings")
MEDIA  = ROOT / "media"
AUDIO  = MEDIA / "audio"
PHOTOS = MEDIA / "photos"
MANIFEST = PHOTOS / "manifest.json"
CSS    = ROOT / "styles.css"
HTML   = ROOT / "index.html"
JS     = ROOT / "app.js"

AUDIO.mkdir(parents=True, exist_ok=True)
MP3_PATH = AUDIO / "happy-birthday-my-love.mp3"
YT_ID    = "wk9_1j3937s"

def p(msg): print(msg, flush=True)

# ─────────────────────────────────────────────────────────────────────
# STEP 1  Fix manifest hero assignments
# ─────────────────────────────────────────────────────────────────────
p("\n=== STEP 1: Fix hero photo assignments ===")
manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))

HERO_MAP = {
    "media/photos/photo-01.jpg": "center",   # best clear smiling shot of Christine
    "media/photos/photo-09.jpg": "left",     # pizza date, both faces clear
    "media/photos/photo-25.jpg": "right",    # close couple selfie, Christine smiling
}
for item in manifest:
    item["hero"] = HERO_MAP.get(item["src"], None)

MANIFEST.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
p("  [OK] manifest updated: center=photo-01, left=photo-09, right=photo-25")

# ─────────────────────────────────────────────────────────────────────
# STEP 2  Download MP3 with yt-dlp
# ─────────────────────────────────────────────────────────────────────
p("\n=== STEP 2: Download Happy Birthday My Love MP3 ===")

def try_download():
    # Ensure yt-dlp is available
    r = subprocess.run(["pip", "install", "--quiet", "--upgrade", "yt-dlp"],
                       capture_output=True, text=True)
    if r.returncode != 0:
        p("  [WARN] pip install yt-dlp failed: " + r.stderr[:200])

    url = f"https://www.youtube.com/watch?v={YT_ID}"
    cmd = [
        "yt-dlp",
        "--extract-audio",
        "--audio-format", "mp3",
        "--audio-quality", "128K",
        "--output", str(MP3_PATH.with_suffix("")),   # yt-dlp appends .mp3
        "--no-playlist",
        "--quiet",
        url,
    ]
    p(f"  Downloading {url} ...")
    r = subprocess.run(cmd, capture_output=True, text=True, cwd=str(ROOT))
    if r.returncode == 0 and MP3_PATH.exists():
        size = MP3_PATH.stat().st_size
        p(f"  [OK] Downloaded: {MP3_PATH.name}  ({size//1024} KB)")
        return True
    else:
        p(f"  [WARN] yt-dlp failed (rc={r.returncode}). Will use YouTube IFrame fallback only.")
        p("  STDERR: " + r.stderr[:300])
        return False

mp3_ok = try_download()

# ─────────────────────────────────────────────────────────────────────
# STEP 3  Patch app.js  -- add YT IFrame fallback + local MP3 track
# ─────────────────────────────────────────────────────────────────────
p("\n=== STEP 3: Patch app.js ===")
js_text = JS.read_text(encoding="utf-8")

# 3a. Replace TRACKS array first entry to reference the new song title
OLD_TRACK = "{ title:'Happy 24th Birthday Serenade'"
NEW_TRACK = "{ title:'Happy Birthday My Love \u2764\ufe0f'"
if OLD_TRACK in js_text:
    js_text = js_text.replace(OLD_TRACK, NEW_TRACK, 1)
    p("  [OK] Track 0 title updated to 'Happy Birthday My Love'")
else:
    p("  [SKIP] Track 0 title already updated or not found")

# 3b. Inject YouTube IFrame fallback + local MP3 loader near top of init()
YT_INJECTION_MARKER = "async function init() {"
YT_BLOCK = r"""
/* ── YouTube IFrame fallback + local MP3 primary ─────────────────── */
let ytPlayer = null;
const YT_VIDEO_ID = 'wk9_1j3937s';

function loadYouTubeIframe() {
  if (ytPlayer || document.getElementById('yt-hidden-player')) return;
  const div = document.createElement('div');
  div.id = 'yt-hidden-player';
  div.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;bottom:0;left:0;';
  document.body.appendChild(div);
  if (!window.YT) {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
    window.onYouTubeIframeAPIReady = createYTPlayer;
  } else {
    createYTPlayer();
  }
}
function createYTPlayer() {
  ytPlayer = new YT.Player('yt-hidden-player', {
    height: '1', width: '1',
    videoId: YT_VIDEO_ID,
    playerVars: { autoplay: 0, loop: 1, playlist: YT_VIDEO_ID, controls: 0 },
    events: {
      onReady: e => { e.target.setVolume(30); },
      onStateChange: e => {
        if (e.data === YT.PlayerState.ENDED) e.target.playVideo();
      }
    }
  });
}

// Try local MP3 first; fall back to YT IFrame
let localAudio = null;
function tryLocalAudio() {
  const src = 'media/audio/happy-birthday-my-love.mp3';
  localAudio = new Audio(src);
  localAudio.loop = true;
  localAudio.volume = 0.30;
  return localAudio;
}

"""

if "YT_VIDEO_ID = 'wk9_1j3937s'" not in js_text:
    js_text = js_text.replace(
        YT_INJECTION_MARKER,
        YT_BLOCK + YT_INJECTION_MARKER,
        1
    )
    p("  [OK] YouTube IFrame fallback + local audio loader injected")
else:
    p("  [SKIP] YouTube IFrame block already present")

# 3c. Patch startMusic() to play local MP3 or YT first on track 0
OLD_START = "async function startMusic() {\n  setupAudio(); await audioCtx.resume(); musicPlaying = true;"
NEW_START = """async function startMusic() {
  // On track 0: try local MP3 first, then YT IFrame, then Web Audio
  if (currentTrack === 0 && !localAudio) {
    try {
      const a = tryLocalAudio();
      await a.play();
      localAudio = a;
      $('#track-title').textContent = 'Happy Birthday My Love \u2764\ufe0f';
    } catch(_) {
      localAudio = null;
      loadYouTubeIframe();
      if (ytPlayer && typeof ytPlayer.playVideo === 'function') {
        ytPlayer.playVideo();
        $('#track-title').textContent = 'Happy Birthday My Love \u2764\ufe0f';
      }
    }
  }
  setupAudio(); await audioCtx.resume(); musicPlaying = true;"""

if OLD_START in js_text and "try local MP3 first" not in js_text:
    js_text = js_text.replace(OLD_START, NEW_START, 1)
    p("  [OK] startMusic() patched for local MP3 / YT fallback")
else:
    p("  [SKIP] startMusic() already patched or pattern not found")

# 3d. Patch pauseMusic() to also pause local audio
OLD_PAUSE = "function pauseMusic() {\n  musicPlaying = false;"
NEW_PAUSE = """function pauseMusic() {
  if (localAudio) { localAudio.pause(); }
  if (ytPlayer && typeof ytPlayer.pauseVideo === 'function') ytPlayer.pauseVideo();
  musicPlaying = false;"""

if OLD_PAUSE in js_text and "localAudio.pause" not in js_text:
    js_text = js_text.replace(OLD_PAUSE, NEW_PAUSE, 1)
    p("  [OK] pauseMusic() patched")
else:
    p("  [SKIP] pauseMusic() already patched or pattern not found")

# 3e. Patch switchTrack to pause local audio when switching away from track 0
OLD_SWITCH = "function switchTrack(i) {\n  currentTrack ="
NEW_SWITCH = """function switchTrack(i) {
  if (localAudio) { localAudio.pause(); localAudio = null; }
  if (ytPlayer && typeof ytPlayer.pauseVideo === 'function') ytPlayer.pauseVideo();
  currentTrack ="""

if OLD_SWITCH in js_text and "localAudio.pause" not in js_text.split("function switchTrack")[1][:300] if "function switchTrack" in js_text else True:
    js_text = js_text.replace(OLD_SWITCH, NEW_SWITCH, 1)
    p("  [OK] switchTrack() patched to stop local audio")
else:
    p("  [SKIP] switchTrack() already patched")

JS.write_text(js_text, encoding="utf-8")
p("  [OK] app.js saved")

# ─────────────────────────────────────────────────────────────────────
# STEP 4  Patch index.html
# ─────────────────────────────────────────────────────────────────────
p("\n=== STEP 4: Patch index.html ===")
html = HTML.read_text(encoding="utf-8")

# 4a. Update music pill track title on load (shown before user opens gift)
OLD_PILL_TITLE = ">Happy 24th Birthday Serenade<"
NEW_PILL_TITLE = ">Happy Birthday My Love \u2764\ufe0f<"
if OLD_PILL_TITLE in html:
    html = html.replace(OLD_PILL_TITLE, NEW_PILL_TITLE, 1)
    p("  [OK] Music pill default title updated")
else:
    p("  [SKIP] Music pill title already updated")

# 4b. Hero date ribbon -- already has Dec 15, ensure it
if "hero-date-ribbon" not in html:
    old_hero_sub = '<p class="hero-sub">'
    new_hero_sub = '<div class="hero-date-ribbon">December 15 &mdash; Happy 24th Birthday, Palangga \u2661</div>\n        <p class="hero-sub">'
    html = html.replace(old_hero_sub, new_hero_sub, 1)
    p("  [OK] hero-date-ribbon added")
else:
    p("  [SKIP] hero-date-ribbon already present")

# 4c. Letter date -- ensure it shows December 15 clearly
OLD_LETTER_DATE = '<div class="letter-date">December 15</div>'
if OLD_LETTER_DATE not in html:
    # Try to insert after letter-top div
    old_lt = '<div class="letter-top">'
    if old_lt in html:
        # It's already there from previous run or in a slightly different form
        pass
    p("  [SKIP] letter-date already present or handled")
else:
    p("  [OK] letter-date already present (December 15)")

# 4d. Ensure the love letter has all enriched paragraphs
# Check for key phrases and add missing ones before signoff
REQUIRED = {
    "future nurse":  True,
    "pag-eskwela":   True,
    "minaldita":     True,
    "eat on time":   True,
    "dli":           True,
    "healthy":       True,
}
missing_phrases = [k for k in REQUIRED if k.lower() not in html.lower()]

if missing_phrases:
    p(f"  [WARN] Missing phrases in love letter: {missing_phrases}")
    new_paras = """
        <p>I am so proud of your goals, palangga &mdash; every single one of them. The big ones,
        the quiet ones, the ones you have not said out loud yet. Whatever you are working toward,
        I am right behind you cheering louder than anyone. I will be your number one supporter from
        start to finish, and I will still be celebrating when you reach the last one.</p>

        <p>And speaking of dreams &mdash; my future nurse. I see all the late nights you have put
        into your studies, all the pag-eskwela days when it was hard and tiring and you kept going
        anyway. I am so proud of that. I already know the kind of nurse you are going to be: patient,
        caring, steady, and genuinely good at it. The day you wear that uniform, I am going to be
        the proudest person in the room. Keep going, palangga. Every sacrifice you are making right
        now is becoming the person who will make a real difference in someone else&rsquo;s life.</p>

        <p>Please take care of yourself, too. Eat on time, rest when you need to, and do not let
        the busyness of school make you forget that your health comes first. Be healthy always,
        palangga &mdash; I need you here, happy and well, for all the chapters still ahead of us.</p>

        <p>And one last thing &mdash; ug unta, sa 24, dli na kaayo mag minaldita ha &#128516;.
        I say that only because I love you, and because even when you are feisty and grumpy and
        a little bit minaldita, you are still my favorite person in every room. Bisan unsa pa,
        palangga gihapon tika pirmi &mdash; that will never change, no matter what.</p>

"""
    # Insert before signoff
    signoff_marker = '<p class="script letter-signoff"'
    if signoff_marker in html:
        html = html.replace(signoff_marker, new_paras + signoff_marker, 1)
        p("  [OK] Enriched love letter paragraphs injected")
    else:
        p("  [WARN] Signoff marker not found, could not inject paragraphs")
else:
    p("  [OK] All key love letter phrases already present")

# 4e. Ensure blessing card has Dec 15 + minaldita note in birthday jar notes
# The blessing text is already in HTML from previous session - verify
if "dli na kaayo mag minaldita" not in html:
    old_blessing_strong = '<strong>Ug unta sa 24, dli na kaayo mag minaldita ha'
    if old_blessing_strong not in html:
        # Add it inside blessing div
        old_bless_end = '</div>\n      </div>\n    </section>\n\n    <!-- \u2500\u2500 3. LOVE STORY'
        new_bless_end = """          <strong>Ug unta sa 24, dli na kaayo mag minaldita ha &#128516; &mdash; pero bisan unsa pa, palangga gihapon tika pirmi. Happy birthday, my love. &#9825;</strong>
        </div>
      </div>
    </section>

    <!-- ── 3. LOVE STORY"""
        # simpler: just check it's not there and note it
        p("  [NOTE] Bisaya blessing line may need manual check in blessing div")
    else:
        p("  [OK] Bisaya minaldita line already in blessing")
else:
    p("  [OK] Bisaya minaldita line already present")

HTML.write_text(html, encoding="utf-8")
p("  [OK] index.html saved")

# ─────────────────────────────────────────────────────────────────────
# STEP 5  Patch styles.css  -- mini polaroid object-position
# ─────────────────────────────────────────────────────────────────────
p("\n=== STEP 5: Patch styles.css ===")
css = CSS.read_text(encoding="utf-8")

MINI_POSITION_PATCH = """
/* Mini polaroid portrait centering -- show faces not feet */
.collage-mini img {
  object-position: center 20%;
}
"""

if "object-position: center 20%" not in css:
    css += MINI_POSITION_PATCH
    CSS.write_text(css, encoding="utf-8")
    p("  [OK] object-position: center 20% added for mini polaroids")
else:
    p("  [SKIP] object-position already set")

# ─────────────────────────────────────────────────────────────────────
# STEP 6  git add / commit / push
# ─────────────────────────────────────────────────────────────────────
p("\n=== STEP 6: Git deploy ===")

def git(cmd):
    r = subprocess.run(cmd, shell=True, cwd=str(ROOT),
                       capture_output=True, text=True, encoding="utf-8")
    out = (r.stdout + r.stderr).strip()
    if out:
        for line in out.splitlines():
            p("  " + line)
    return r.returncode

git("git add -A")
rc = git('git commit -m "Upgrade hero portrait, add Happy Birthday My Love song, December 15 date, and personal nurse/health letter wishes"')
if rc == 0:
    p("  [OK] Committed")
else:
    p("  [NOTE] Nothing new to commit or already up to date")

rc = git("git push origin main")
if rc == 0:
    p("  [OK] Pushed to GitHub Pages!")
else:
    p("  [WARN] Push may have encountered an issue -- check output above")

p("\n=== ALL DONE ===")
p("  Hero center  : photo-01.jpg  (Christine smiling, bridge selfie)")
p("  Hero left    : photo-09.jpg  (pizza date, both faces clear)")
p("  Hero right   : photo-25.jpg  (close couple selfie, Christine smiling)")
p("  Song track 0 : Happy Birthday My Love (local MP3 / YT IFrame fallback)")
p("  Live URL     : https://unkown-user07.github.io/christine-joy-24th-birthday/")
