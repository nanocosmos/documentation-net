#!/usr/bin/env python3
"""Build the new nanocosmos docs: content/*.md -> dist/nanocosmos-docs.html (+ llms.txt, llms-full.txt).

Usage: python3 build.py
"""
import json, re, pathlib, datetime

ROOT = pathlib.Path(__file__).resolve().parent
CONTENT = ROOT / "content"
DIST = ROOT / "dist"
DIST.mkdir(exist_ok=True)

FM = re.compile(r"^---\s*\n(.*?)\n---\s*\n", re.S)
VERIFY = re.compile(r"<!--\s*VERIFY:?\s*(.*?)-->", re.S)

# Builder Hub tool pages merged into their feature pages (2026-11-17, "Set it up" tabs).
# Links to the old ids are rewritten at build time; the old files are skipped.
MERGED = {
    "hub/abr": "process/abr", "hub/captions": "exp/captions", "hub/recording": "exp/recording",
    "hub/replay": "exp/replay", "hub/multi-camera": "exp/multi-camera", "hub/multi-player": "exp/multi-player",
    "hub/tokens": "protect/tokens", "hub/analytics": "analytics/overview", "hub/chroma": "studio/chroma-start",
    "hub/ai-skills": "ai/agent-skills",
    # "Build with AI" became its own section (2026-11-17)
    "gs/build-with-ai": "ai/overview",
}
def relink(md):
    for old, new in MERGED.items():
        md = md.replace(f"[{old}](#/{old})", f"[{new}](#/{new})").replace(f"(#/{old})", f"(#/{new})").replace(f"(#/{old}#", f"(#/{new}#")
    return md

docs = {}
for f in sorted(CONTENT.glob("*.md")):
    if f.stem.replace("__", "/") in MERGED:
        continue
    raw = f.read_text(encoding="utf-8")
    meta, body = {}, raw
    m = FM.match(raw)
    if m:
        for line in m.group(1).splitlines():
            if ":" in line:
                k, v = line.split(":", 1)
                meta[k.strip()] = v.strip().strip('"').strip("'")
        body = raw[m.end():]
    pid = meta.get("id") or f.stem.replace("__", "/")
    # drop a leading H1 if a writer added one anyway
    body = re.sub(r"^\s*# [^\n]+\n", "", body, count=1)
    body = relink(body)
    docs[pid] = {
        "title": meta.get("title", pid),
        "description": meta.get("description", ""),
        "updated": meta.get("updated", "2026-11-17"),
        "md": body.strip() + "\n",
        "verify": [re.sub(r"\s+", " ", v).strip() for v in VERIFY.findall(body)],
    }

# Generated page: every open question, grouped by page
lines = [
    "This page collects every statement in the new docs that still needs a product decision or a fact check. "
    "Each item also shows inline on its page when **Review mode** is on (button in the top bar). "
    "When an item is settled, fix the text on its page and remove its `VERIFY` comment; it disappears from this list on the next build.\n",
]
total = 0
for pid in sorted(docs):
    vs = docs[pid]["verify"]
    if not vs:
        continue
    total += len(vs)
    lines.append(f"## {docs[pid]['title']}\n")
    lines.append(f"Page: [{docs[pid]['title']}](#/{pid}) · {len(vs)} open\n")
    for v in vs:
        lines.append(f"- {v}")
    lines.append("")
lines.insert(1, f"> [!NOTE]\n> **{total} open questions** across {sum(1 for p in docs.values() if p['verify'])} pages, as of the last build.\n")
docs["help/open-questions"] = {
    "title": "Open questions (review)",
    "description": "Every fact in the new docs that the product team still has to confirm, with a link to where it appears.",
    "updated": datetime.date.today().isoformat(),
    "md": "\n".join(lines),
    "verify": [],
}

payload = json.dumps(docs, ensure_ascii=False).replace("<", "\\u003c")
tpl = (ROOT / "template.html").read_text(encoding="utf-8")

# Brand assets: official files from www.nanocosmos.net (copies in assets/).
# Web build -> URLs on nanocosmos.net (brand rule: self-hosted, never Google Fonts).
# Embedded build -> the same files as data: URIs, for offline use and the Claude artifact preview
# (whose sandbox only loads images/fonts that are inline).
import base64
A = ROOT / "assets"
NC = "https://www.nanocosmos.net"
ASSETS = {
    "__LOGO_HEADER__": ("Nanocosmos_logo_RGB_on-dark-bg.webp", "image/webp", NC + "/wp-content/uploads/2025/03/Nanocosmos_logo_RGB_on-dark-bg.webp"),
    "__LOGO_FOOTER__": ("nanocosmos_logo_orange_bg.png", "image/png", NC + "/wp-content/uploads/2026/06/nanocosmos_logo_orange_bg.png"),
    "__LOGO_NANOSTREAM__": ("nanoStream-logo-V1.webp", "image/webp", NC + "/wp-content/uploads/2026/06/nanoStream-logo-V1.webp"),
    "__LOGO_NANOSTUDIO__": ("nanoStudio-logo-V2.webp", "image/webp", NC + "/wp-content/uploads/2026/06/nanoStudio-logo-V2.webp"),
    # Home hero background = final CTA section ("Your stream. Their experience.") on www.nanocosmos.net/staging/
    "__IMG_HERO_BG__": ("Corporate-events-bg-1.webp", "image/webp", NC + "/wp-content/uploads/2025/11/Corporate-events-bg-1.webp"),
}
LATIN = "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
LATIN_EXT = "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF"
FONTS = [("Source Sans 3", "SourceSans3-latin.woff2", LATIN), ("Source Sans 3", "SourceSans3-latin-ext.woff2", LATIN_EXT),
         ("Lexend Deca", "LexendDeca-latin.woff2", LATIN), ("Lexend Deca", "LexendDeca-latin-ext.woff2", LATIN_EXT)]

def data_uri(fname, mime):
    return f"data:{mime};base64," + base64.b64encode((A / fname).read_bytes()).decode()

# ---------- images & videos in pages ----------
# Markdown:  ![alt text](https://www.nanocosmos.net/...png "Optional caption")   or a local path (relative to this folder)
# Video:     ::video[Title](https://www.youtube.com/watch?v=ID)   -> thumbnail card that opens the video
# Embedded build: every image becomes a data: URI (optimised to WebP, max 1600px wide).
# Web build: remote images keep their URL, local files are copied to dist/media/.
import hashlib, shutil, urllib.request, io
CACHE = ROOT / "assets" / "media-cache"; CACHE.mkdir(parents=True, exist_ok=True)
MEDIA_OUT = DIST / "media"
IMG_RE = re.compile(r'!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"([^"]*)")?\s*\)')
VIDEO_RE = re.compile(r'^::video\[([^\]]+)\]\((https?://[^)\s]+)\)[ \t]*$', re.M)
MIME = {".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml"}
media_report = {"ok": 0, "failed": []}

def fetch_bytes(src):
    if src.startswith("http"):
        key = hashlib.sha1(src.encode()).hexdigest()[:16]
        hit = list(CACHE.glob(key + ".*"))
        if hit:
            return hit[0].read_bytes(), hit[0].suffix
        ext = pathlib.Path(src.split("?")[0]).suffix.lower() or ".jpg"
        req = urllib.request.Request(src, headers={"User-Agent": "nanocosmos-docs-build"})
        data = urllib.request.urlopen(req, timeout=30).read()
        (CACHE / (key + ext)).write_bytes(data)
        return data, ext
    p = (ROOT / src).resolve() if not src.startswith("/") else pathlib.Path(src)
    return p.read_bytes(), p.suffix.lower()

def optimise(data, ext):
    if ext in (".svg", ".gif"):
        return data, MIME.get(ext, "application/octet-stream")
    try:
        from PIL import Image
        im = Image.open(io.BytesIO(data))
        if im.width > 1600:
            im = im.resize((1600, round(im.height * 1600 / im.width)))
        if im.mode not in ("RGB", "RGBA"):
            im = im.convert("RGBA")
        buf = io.BytesIO(); im.save(buf, "WEBP", quality=80, method=6)
        if buf.tell() < len(data) or im.width >= 1600:
            return buf.getvalue(), "image/webp"
    except Exception:
        pass
    return data, MIME.get(ext, "image/png")

_resolved = {}
def resolve(src, embed):
    k = (src, embed)
    if k in _resolved:
        return _resolved[k]
    try:
        if not embed and src.startswith("http"):
            out = src
        else:
            data, ext = fetch_bytes(src)
            if embed:
                d, mime = optimise(data, ext)
                out = f"data:{mime};base64," + base64.b64encode(d).decode()
            else:
                MEDIA_OUT.mkdir(exist_ok=True)
                name = hashlib.sha1(src.encode()).hexdigest()[:12] + ext
                (MEDIA_OUT / name).write_bytes(data)
                out = "media/" + name
        media_report["ok"] += 1
    except Exception as e:
        media_report["failed"].append(f"{src} ({e.__class__.__name__})")
        out = src
    _resolved[k] = out
    return out

def yt_id(url):
    m = re.search(r'(?:v=|youtu\.be/|/embed/|/shorts/)([A-Za-z0-9_-]{11})', url)
    return m.group(1) if m else None

def media(md, embed):
    def vid(m):
        title, url = m.group(1), m.group(2)
        vid_id = yt_id(url)
        thumb = resolve(f"https://i.ytimg.com/vi/{vid_id}/hqdefault.jpg", embed) if vid_id else ""
        t = title.replace('"', "&quot;")
        img = f'<img src="{thumb}" alt="" loading="lazy">' if thumb else ""
        return (f'<a class="video-card" href="{url}" target="_blank" rel="noopener" aria-label="Watch video: {t}">'
                f'<span class="vc-thumb">{img}<span class="vc-play" aria-hidden="true"></span></span>'
                f'<span class="vc-meta"><span class="vc-kicker">Video</span><span class="vc-title">{title}</span></span></a>')
    md = VIDEO_RE.sub(vid, md)
    def img(m):
        alt, src, title = m.group(1), m.group(2), m.group(3)
        if src.startswith("data:"):
            return m.group(0)
        new = resolve(src, embed)
        return f'![{alt}]({new}' + (f' "{title}"' if title else "") + ")"
    return IMG_RE.sub(img, md)

def payload_for(embed):
    d = {k: dict(v, md=media(v["md"], embed)) for k, v in docs.items()}
    return json.dumps(d, ensure_ascii=False).replace("<", "\\u003c")

def render(embed):
    out = tpl.replace("__DOCS_JSON__", payload_for(embed))
    faces = []
    for fam, fname, rng in FONTS:
        src = data_uri(fname, "font/woff2") if embed else f"{NC}/fonts/{fname}"
        faces.append(f"@font-face{{font-family:'{fam}';font-style:normal;font-weight:400 700;font-display:swap;src:url('{src}') format('woff2');unicode-range:{rng}}}")
    # Cocogoose (licensed, nanocosmos.net) is used only for the ribbon headline on the docs home page
    coco = data_uri("Cocogoose-Pro-Regular.woff2", "font/woff2") if embed else f"{NC}/wp-content/uploads/et-fonts/Cocogoose-Pro-Regular.woff2"
    faces.append(f"@font-face{{font-family:'Cocogoose';font-display:swap;font-weight:100 900;src:url('{coco}') format('woff2')}}")
    out = out.replace("__FONT_FACES__", "\n".join(faces))
    for key, (fname, mime, url) in ASSETS.items():
        out = out.replace(key, data_uri(fname, mime) if embed else url)
    return out

out = render(embed=True)
(DIST / "nanocosmos-docs.html").write_text(out, encoding="utf-8")          # offline + artifact preview
(DIST / "nanocosmos-docs-web.html").write_text(render(embed=False), encoding="utf-8")  # for docs.nanocosmos.net

# llms.txt + llms-full.txt (audit item: docs.nanocosmos.net/llms.txt returns 404 today)
BASE = "https://docs.nanocosmos.net"
nav_order = list(dict.fromkeys(re.findall(r"\['([a-z]+/[a-z0-9\-]+)','", tpl)))
llms = ["# nanocosmos documentation", "",
        "> nanocosmos is a real-time video platform with two cores: nanoStream (ingest, processing, global delivery, "
        "playback, security, analytics) and nanoStudio (cloud production tools such as nanoStudio Chroma). "
        "Start free in the Builder Hub: https://builder.nanocosmos.net", ""]
full = list(llms)
for pid in nav_order:
    d = docs.get(pid)
    if not d:
        continue
    url = f"{BASE}/{pid}"
    llms.append(f"- [{d['title']}]({url}): {d['description']}")
    clean = VERIFY.sub("", d["md"])
    full += [f"\n---\n\n# {d['title']}\n\nSource: {url}\n\n{d['description']}\n", clean]
(DIST / "llms.txt").write_text("\n".join(llms) + "\n", encoding="utf-8")
(DIST / "llms-full.txt").write_text("\n".join(full) + "\n", encoding="utf-8")

missing = [p for p in nav_order if p not in docs]
print(f"pages: {len(docs)}  open questions: {total}  size: {len(out)//1024} KB  media: {media_report['ok']} ok, {len(media_report['failed'])} failed")
for f in media_report["failed"]:
    print("  MEDIA FAILED:", f)
if missing:
    print("MISSING:", ", ".join(missing))
