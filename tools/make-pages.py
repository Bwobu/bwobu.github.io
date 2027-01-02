"""Run this after changing content.js or adding pictures:   python3 tools/make-pages.py   (needs Python, Pillow and Node)

It makes three things, and is safe to run as often as you like:
  1. Small copies of every picture in use, in media/small, so grids load fast. The originals are never touched.
  2. One page per piece (lic-hic.html and so on), so each has its own link with its own preview picture.
  3. made.js, which tells the site which pages and small copies exist.
"""
import json, re, subprocess, html
from datetime import datetime
from zoneinfo import ZoneInfo
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://bwobu.github.io/"
WIDTHS = [640, 1200]
OWN_PAGE = {"videos": ("VIDEOS", "Video"), "photos": ("PHOTOS", "Photo"), "writing": ("WRITING", "Prose"), "projects": ("PROJECTS", "Project")}

js = (ROOT / "content.js").read_text() + "\nprocess.stdout.write(JSON.stringify({SITE,VIDEOS,AUDIO,PROJECTS,PHOTOS,WRITING}))"
C = json.loads(subprocess.run(["node", "-"], input=js, capture_output=True, text=True, check=True).stdout)
site, hidden = C["SITE"], C["SITE"].get("hidden", [])
lists = {page: C[key] for page, (key, _) in OWN_PAGE.items() if page not in hidden}

cover = lambda x: (x.get("photos") or [None])[0] or x.get("cover") or (x.get("file") if re.search(r"\.(jpe?g|png|webp)$", x.get("file") or "", re.I) else None)

# 1. small copies
used = []
for x in [x for l in lists.values() for x in l] + C["AUDIO"]:
    used += [cover(x), *(x.get("photos") or []), *(x.get("stills") or []), *(x.get("images") or [])]
used = [u for u in dict.fromkeys(used) if u and re.search(r"\.(jpe?g|png|webp)$", u, re.I)]
small = ROOT / "media/small"; small.mkdir(exist_ok=True)
sizes, keep = {}, set()
for u in used:
    src = ROOT / u; im = Image.open(src); w, h = im.size
    made = []
    for want in WIDTHS:
        if want >= w: continue
        out = small / f"{src.stem}-{want}.jpg"; keep.add(out.name); made.append(want)
        if out.exists() and out.stat().st_mtime >= src.stat().st_mtime: continue
        exif = Image.Exif()  # carry over only the name and copyright, never location
        for tag in (315, 33432):
            if im.getexif().get(tag): exif[tag] = im.getexif()[tag]
        extra = {k: im.info[k] for k in ("icc_profile", "xmp") if im.info.get(k)}
        im.convert("RGB").resize((want, round(h * want / w)), Image.LANCZOS).save(out, quality=82, optimize=True, progressive=True, exif=exif, **extra)
    sizes[u] = [w, h, *made]
def card(x):
    """An article's own preview picture: the first picture in its windows, cut to the wide shape links use. "focus" (0 top, 1 bottom) says where to cut."""
    p = next((p for w in x.get("with") or [] for p in w["items"] if p.get("cover")), None)
    if not p: return None
    src = ROOT / p["cover"]; im = Image.open(src).convert("RGB"); w, h = im.size
    cw, ch = min(w, round(h * 1200 / 630)), min(h, round(w * 630 / 1200))
    left, top = (w - cw) // 2, round((h - ch) * p.get("focus", .5))
    out = small / f"{src.stem}-card.jpg"; keep.add(out.name)
    im.crop((left, top, left + cw, top + ch)).resize((1200, 630), Image.LANCZOS).save(out, quality=88, optimize=True, progressive=True)
    return (f"media/small/{out.name}", 1200, 630), p.get("alt") or x["title"]
cards = {x["id"]: card(x) for x in lists.get("writing", [])}
for f in small.glob("*.jpg"):
    if f.name not in keep: f.unlink()

# 2. pages
def preview(u):
    """The picture shown when a link is texted: the 1200 copy where there is one."""
    if not u or u not in sizes: return None
    w, h, *made = sizes[u]
    return (f"media/small/{Path(u).stem}-1200.jpg", 1200, round(h * 1200 / w)) if 1200 in made else (u, w, h)

def dress(text, title, tab, about, address, picture, alt):
    e = lambda s: html.escape(str(s), quote=True)
    tags = [("og:type", "website"), ("og:site_name", site["name"]), ("og:title", title), ("og:description", about), ("og:url", BASE + address)]
    if picture: tags += [("og:image", BASE + picture[0]), ("og:image:width", picture[1]), ("og:image:height", picture[2]), ("og:image:alt", alt)]
    block = "\n".join(["<!-- link preview, made by tools/make-pages.py -->", f'<link rel="canonical" href="{BASE + address}">',
        '<link rel="icon" href="media/icon.png">', '<link rel="apple-touch-icon" href="media/icon.png">',
        *[f'<meta property="{k}" content="{e(v)}">' for k, v in tags], '<meta name="twitter:card" content="summary_large_image">', "<!-- end link preview -->"])
    text = re.sub(r"<!-- link preview.*?<!-- end link preview -->\n", "", text, flags=re.S)
    text = re.sub(r"<title>.*?</title>", lambda _: f"<title>{e(tab)}</title>", text)
    text = re.sub(r'<meta name="description" content=".*?">', lambda _: f'<meta name="description" content="{e(about)}">', text)
    return text.replace("</head>", block + "\n</head>")

everything = [x for l in lists.values() for x in l]
first = next((x for i in site["top8"] for x in everything if x["id"] == i and cover(x)), None)
front = (preview(cover(first)), first.get("alt") or first["title"]) if first else (None, "")
FILE = {"writing": "prose"}  # pages whose address differs from their name in the code; writing.html only forwards old links
MAIN = ["index", "audio", "videos", "visual", "photos", "prose", "sketches", "about", "events", "projects", "invigorate"]
TAKEN = MAIN + list(FILE)
LIST = {FILE.get(p, p): l for p, l in lists.items()}
for name in MAIN:
    f = ROOT / f"{name}.html"; t = f.read_text()
    if name in hidden or name == "invigorate": continue  # hidden pages stay out of previews
    tab = html.unescape(re.search(r"<title>(.*?)</title>", t)[1]); about = html.unescape(re.search(r'name="description" content="(.*?)"', t)[1])
    top = next(((preview(cover(x)), x.get("alt") or x["title"]) for x in LIST.get(name, []) if cover(x)), front)
    f.write_text(dress(t, tab.split(" · ")[0], tab, about, "" if name == "index" else f"{name}.html", *top))

def short(t):  # a link preview shows a line or two, without the marks for italics
    t = re.sub(r"[*^]", "", t); return t if len(t) <= 200 else t[:200].rsplit(" ", 1)[0].rstrip(",.;:") + "…"

held = lambda t, x: t.replace("<!-- link preview", '<meta name="robots" content="noindex">\n<!-- link preview', 1) if x.get("hold") else t  # not ready: keep search engines away

pages = []
for page, l in lists.items():
    base = (ROOT / f"{FILE.get(page, page)}.html").read_text()
    for x in l:
        i = x["id"]
        if not re.fullmatch(r"[a-z0-9-]+", i) or i in TAKEN or i in pages: raise SystemExit(f'The id "{i}" is taken or has odd characters. Pick another.')
        kind = x.get("label", "Photo series") if x.get("photos") else OWN_PAGE[page][1]
        about = x.get("note") or (x.get("text") or [None])[0] or f"{kind} by {site['name']}."
        pic = (preview(cover(x)), x.get("alt") or x["title"]) if cover(x) else cards.get(x["id"]) or front
        (ROOT / f"{i}.html").write_text(held(dress(base, x["title"], f"{x['title']} · {site['name']}", "Out soon." if x.get("hold") else short(about), f"{i}.html", *pic), x))
        pages.append(i)
old = re.search(r"const PIECES = (\[.*?\]);", (ROOT / "made.js").read_text()) if (ROOT / "made.js").exists() else None
for i in json.loads(old[1]) if old else []:
    if i not in pages and i not in TAKEN: (ROOT / f"{i}.html").unlink(missing_ok=True)

# 3. made.js, with the moment each new piece went up, for "Recently added". Pieces marked hold get theirs once they're out.
was = re.search(r"const ADDED = (\{.*?\});", (ROOT / "made.js").read_text()) if (ROOT / "made.js").exists() else None
added, today = json.loads(was[1]) if was else None, datetime.now(ZoneInfo("America/New_York")).strftime("%Y-%m-%dT%H:%M:%S")
out = [x["id"] for l in [*lists.values(), C["AUDIO"]] for x in l if x.get("id") and not x.get("hold")]
added = {i: "" if added is None else added.get(i, today) for i in out}
(ROOT / "made.js").write_text("/* Made by tools/make-pages.py. Don't edit by hand. */\nconst PIECES = " + json.dumps(pages) + ";\nconst ADDED = " + json.dumps(added) + ";\n// Each picture: its width, its height, then the widths of its small copies.\nconst SIZES = " + json.dumps(sizes, indent=1).replace("\n  ", " ").replace("\n ]", "]") + ";\n")
print(len(pages), "pages,", len(keep), "small pictures,", sum((small / k).stat().st_size for k in keep) // 1024, "KB")
