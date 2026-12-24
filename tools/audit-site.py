"""Site audit: structure, local assets and (optionally) external links.

Usage (from the repository root):
    python tools/audit-site.py            # structure + local links/images only
    python tools/audit-site.py --external # also check every external link over the network

Exit code is 1 when a structural problem is found. External links that answer
403/429/999 (bot protection) are reported as "unverified", not as broken.
"""
import json, os, re, sys, glob, urllib.request, urllib.error, concurrent.futures as cf
from urllib.parse import urlparse, unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
problems, notes = [], []
read = lambda p: open(p, encoding="utf-8").read()

posts = json.loads(read("posts.json"))
ids = [p["id"] for p in posts]

# --- structure: every registered post has all of its generated artefacts ---
sitemap, feed = read("sitemap.xml"), read("feed.xml")
FEED_LIMIT = 20  # keep in sync with tools/build-static.js
latest = {p["id"] for p in sorted(posts, key=lambda p: p["date"], reverse=True)[:FEED_LIMIT]}
for i in ids:
    for path, label in ((f"posts/{i}.md", "markdown"), (f"p/{i}/index.html", "static page"), (f"og/{i}.png", "og image")):
        if not os.path.exists(path):
            problems.append(f"[{i}] missing {label}: {path}")
    if f"/p/{i}/" not in sitemap:
        problems.append(f"[{i}] not in sitemap.xml")
    if i in latest and f"/p/{i}/" not in feed:   # feed.xml only carries the latest FEED_LIMIT articles
        problems.append(f"[{i}] not in feed.xml")
    md = f"posts/{i}.md"
    if os.path.exists(md):
        t = read(md)
        if "<!-- SIMPLE -->" not in t or "<!-- PROFESSIONAL -->" not in t:
            problems.append(f"[{i}] missing SIMPLE/PROFESSIONAL markers")
if len(ids) != len(set(ids)):
    problems.append("duplicate ids in posts.json")

# --- posts on disk that are not registered (drafts) ---
extra = []
for f in glob.glob("posts/*.md"):
    name = os.path.basename(f)[:-3]
    base = re.sub(r"\.en$", "", name)
    if base not in ids and base not in ("publications", "disclaimer") and not name.startswith(("disclaimer", "publications")):
        extra.append(name)
if extra:
    notes.append("unregistered markdown (drafts or leftovers): " + ", ".join(sorted(extra)))

# --- local images and links, alt text, external link inventory ---
IMG = re.compile(r"!\[([^\]]*)\]\(([^)\s]+)")
LINK = re.compile(r"(?<!!)\[[^\]]*\]\(([^)\s]+)")
external = {}
for f in sorted(glob.glob("posts/*.md")):
    t = read(f)
    for alt, src in IMG.findall(t):
        if not alt.strip():
            problems.append(f"{f}: image without alt text -> {src}")
        if not re.match(r"https?:", src) and not src.startswith("data:"):
            if not os.path.exists(unquote(src.split("#")[0].split("?")[0])):
                problems.append(f"{f}: missing local image -> {src}")
        elif src.startswith("http"):
            external.setdefault(src, []).append(f)
    for href in LINK.findall(t):
        if href.startswith("http"):
            external.setdefault(href, []).append(f)
        elif not href.startswith(("#", "mailto:", "tel:")):
            if not os.path.exists(unquote(href.split("#")[0].split("?")[0])):
                notes.append(f"{f}: local link target not found as file -> {href}")
for f in glob.glob("posts/*.md"):
    for m in re.findall(r"<(https?://[^>\s]+)>", read(f)):
        external.setdefault(m, []).append(f)

print(f"posts registered: {len(ids)} | external links (unique): {len(external)}")

# --- optional: external links ---
if "--external" in sys.argv:
    UA = {"User-Agent": "Mozilla/5.0 (site-audit; static site link check)"}
    def check(url):
        for method in ("HEAD", "GET"):
            try:
                req = urllib.request.Request(url, method=method, headers=UA)
                with urllib.request.urlopen(req, timeout=20) as r:
                    return url, r.status
            except urllib.error.HTTPError as e:
                if method == "HEAD" and e.code in (400, 403, 405, 501):
                    continue
                return url, e.code
            except Exception as e:
                if method == "HEAD":
                    continue
                return url, type(e).__name__
        return url, "error"
    broken, unverified = [], []
    with cf.ThreadPoolExecutor(max_workers=8) as ex:
        for url, st in ex.map(check, list(external)):
            if isinstance(st, int) and st < 400:
                continue
            (unverified if st in (403, 429, 999) else broken).append((url, st))
    for url, st in broken:
        problems.append(f"broken link [{st}] {url}  (in {', '.join(sorted(set(os.path.basename(x) for x in external[url])))})")
    notes.append(f"external links unverified (bot protection): {len(unverified)}")

print("\nPROBLEMS:" if problems else "\nNo problems found.")
for p in problems:
    print(" -", p)
print("\nNOTES:")
for n in notes:
    print(" -", n)
sys.exit(1 if problems else 0)
