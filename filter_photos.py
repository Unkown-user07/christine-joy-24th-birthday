"""filter_photos.py v3 — YuNet face detection, ASCII-only output"""
import json, urllib.request, pathlib, shutil, os
import cv2
import numpy as np
from PIL import Image

os.environ['OPENCV_LOG_LEVEL'] = 'ERROR'  # suppress OpenCV warnings

ROOT      = pathlib.Path(r"c:\birthday greetings")
TEMP_DIR  = ROOT / "media" / "temp_candidates"
OUT_DIR   = ROOT / "media" / "photos"
JSON_FILE = ROOT / "media" / "all_photo_urls.json"
MODEL_PATH= ROOT / "media" / "face_detection_yunet_2023mar.onnx"

TEMP_DIR.mkdir(parents=True, exist_ok=True)
OUT_DIR.mkdir(parents=True, exist_ok=True)

with open(JSON_FILE) as f:
    all_photos = json.load(f)
print("Total album photos:", len(all_photos))

# --- Download (all 31) ---
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
downloaded = []
for i, p in enumerate(all_photos):
    dest = TEMP_DIR / f"cand_{i:03d}.jpg"
    if dest.exists() and dest.stat().st_size > 5000:
        downloaded.append((dest, p))
        print(f"  [cache] {dest.name}")
        continue
    try:
        req = urllib.request.Request(p['hires'], headers={'User-Agent': UA})
        data = urllib.request.urlopen(req, timeout=30).read()
        dest.write_bytes(data)
        downloaded.append((dest, p))
        print(f"  [ok]    {dest.name}  {len(data)//1024}KB")
    except Exception as e:
        print(f"  [FAIL]  {p['hires'][:60]}  {e}")

print(f"Downloaded/cached: {len(downloaded)}")

# --- YuNet face counter ---
def count_faces(img_path):
    img = cv2.imread(str(img_path))
    if img is None:
        return -1
    h, w = img.shape[:2]
    rw = min(640, w)
    rh = min(640, h)
    img_r = cv2.resize(img, (rw, rh))
    try:
        det = cv2.FaceDetectorYN.create(str(MODEL_PATH), "", (rw, rh), score_threshold=0.5)
        _, faces = det.detect(img_r)
        return 0 if faces is None else int(len(faces))
    except Exception:
        # fallback: skin color heuristic
        return skin_heuristic(img_path)

def skin_heuristic(img_path):
    try:
        img = Image.open(img_path).convert("RGB").resize((200, 200))
        a = np.array(img, dtype=np.float32)
        r, g, b = a[:,:,0], a[:,:,1], a[:,:,2]
        mask = (r > 60) & (g > 40) & (b > 20) & (r > g) & (r > b) & (r - g > 10) & (r < 250)
        sk = mask.mean()
        gray = a.mean()
        if gray < 15: return 0
        if sk < 0.03: return 0
        elif sk < 0.14: return 1
        else: return 2
    except Exception:
        return -1

# --- Classify ---
print("Classifying...")
classified = []
for path, meta in downloaded:
    n = count_faces(path)
    label = {-1:"unreadable", 0:"no_face", 1:"solo"}.get(n, "couple")
    classified.append({"path":path, "meta":meta, "n_faces":n, "label":label})
    print(f"  {path.name}  faces={n}  label={label}")

kept = [c for c in classified if c["label"] in ("couple","solo")]
print(f"Kept: {len(kept)}  Excluded: {len(classified)-len(kept)}")

if len(kept) < 25:
    print("Under 25 kept -- relaxing to include all with faces")
    kept = [c for c in classified if c["n_faces"] not in (-1, 0)]
    print(f"After relaxation: {len(kept)}")

if len(kept) < 25:
    print("Still under 25 -- using all non-unreadable")
    kept = [c for c in classified if c["label"] != "unreadable"]
    print(f"Final: {len(kept)}")

# --- Hero assignments ---
hero_center = next((c for c in kept if c["label"] == "solo"),   kept[0])
hero_left   = next((c for c in kept if c["label"] == "couple" and c is not hero_center), kept[min(1,len(kept)-1)])
hero_right  = next((c for c in kept if c["label"] == "couple" and c is not hero_center and c is not hero_left), kept[min(2,len(kept)-1)])

for c in kept:
    c["hero"] = ("center" if c is hero_center else
                 "left"   if c is hero_left   else
                 "right"  if c is hero_right  else None)

# --- Write photos ---
for old in sorted(OUT_DIR.glob("photo-*.jpg")):
    old.unlink()

manifest = []
for i, c in enumerate(kept):
    name = f"photo-{i+1:02d}.jpg"
    shutil.copy2(c["path"], OUT_DIR / name)
    manifest.append({"src": f"media/photos/{name}", "caption": f"Memory {i+1}",
                     "faces": c["n_faces"], "type": c["label"], "hero": c["hero"]})

(OUT_DIR / "manifest.json").write_text(json.dumps(manifest, indent=2))
print(f"Saved {len(manifest)} photos")

for m in manifest:
    if m["hero"]:
        print(f"  Hero {m['hero']:8s} -> {m['src']}  ({m['type']}, {m['faces']} faces)")
