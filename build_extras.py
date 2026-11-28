"""research/<city>.json -> extras.js (window.EXTRAS). Checks fields and that every point is near its city."""
import glob, json, math, os
CENTER = {"nyc": (40.75, -73.98), "la": (34.06, -118.33), "paris": (48.86, 2.34), "tokyo": (35.68, 139.75), "london": (51.51, -0.12)}
out = {}
for p in sorted(glob.glob("research/*.json")):
    cid = os.path.basename(p)[:-5]
    rows = json.load(open(p, encoding="utf-8"))
    good = []
    for r in rows:
        if r.get("cat") not in ("food", "shop", "hot", "stay") or not all(k in r for k in ("ko", "en", "lat", "lon", "d")):
            print("skip (fields)", cid, r.get("ko")); continue
        la, lo = CENTER[cid]
        dkm = math.hypot((r["lat"] - la) * 111, (r["lon"] - lo) * 111 * math.cos(math.radians(la)))
        if dkm > 40:
            print("skip (far)", cid, r["ko"], round(dkm)); continue
        good.append({k: r[k] for k in ("cat", "ko", "en", "lat", "lon", "d", "src", "note") if r.get(k)})
    order = {"food": 0, "shop": 1, "hot": 2, "stay": 3}
    out[cid] = sorted(good, key=lambda r: order[r["cat"]])
    print(cid, len(out[cid]))
open("extras.js", "w", encoding="utf-8").write("// research/*.json에서 build_extras.py로 만든 파일 (조사일 2026-11-28)\nwindow.EXTRAS = " + json.dumps(out, ensure_ascii=False, indent=0) + ";\n")
