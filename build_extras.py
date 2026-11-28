"""research/<city>.json -> extras.js (window.EXTRAS). Checks fields and that every point is near its city."""
import glob, json, math, os
CENTER = {"nyc": (40.75, -73.98), "la": (34.06, -118.33), "paris": (48.86, 2.34), "tokyo": (35.68, 139.75), "london": (51.51, -0.12),
          "seoul": (37.55, 126.99), "beijing": (39.91, 116.40), "shanghai": (31.23, 121.47), "singapore": (1.30, 103.85), "dubai": (25.15, 55.25),
          "berlin": (52.52, 13.40), "prague": (50.08, 14.42), "rome": (41.90, 12.48), "florence": (43.77, 11.26), "sf": (37.77, -122.42)}
out = {}
for p in sorted(glob.glob("research/*.json")):
    cid = os.path.basename(p)[:-5]
    rows = json.load(open(p, encoding="utf-8"))
    good = []
    for r in rows:
        if r.get("cat") not in ("sight", "food", "shop", "hot", "stay") or not all(k in r for k in ("ko", "en", "lat", "lon", "d")):
            print("skip (fields)", cid, r.get("ko")); continue
        la, lo = CENTER[cid]
        dkm = math.hypot((r["lat"] - la) * 111, (r["lon"] - lo) * 111 * math.cos(math.radians(la)))
        if dkm > (75 if cid == "beijing" else 45 if cid in ("dubai", "shanghai") else 35):
            print("skip (far)", cid, r["ko"], round(dkm)); continue
        good.append({k: r[k] for k in ("cat", "ko", "en", "lat", "lon", "h", "range", "d", "src", "note") if r.get(k) not in (None, "")})
    order = {"sight": -1, "food": 0, "shop": 1, "hot": 2, "stay": 3}
    out[cid] = sorted(good, key=lambda r: order[r["cat"]])
    print(cid, len(out[cid]))
open("extras.js", "w", encoding="utf-8").write("// research/*.json에서 build_extras.py로 만든 파일 (조사일 2026-11-28)\nwindow.EXTRAS = " + json.dumps(out, ensure_ascii=False, indent=0) + ";\n")
