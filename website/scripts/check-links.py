"""Validate generated internal HTML links and assets. No external requests."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
import sys

DIST = Path(__file__).resolve().parents[1] / "dist"
BASE = "/engineering-academy/"
ORIGIN = "https://skyeggina.github.io"

class Page(HTMLParser):
    def __init__(self, file):
        super().__init__(convert_charrefs=True)
        self.ids, self.urls = set(), []
        self.feed(file.read_text(encoding="utf-8"))
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"): self.ids.add(a["id"])
        if tag == "a" and a.get("name"): self.ids.add(a["name"])
        for key in ("href", "src", "poster"):
            if a.get(key): self.urls.append(a[key])
        if tag in ("img", "source") and a.get("srcset") and not a["srcset"].startswith("data:"):
            self.urls.extend(s.strip().split()[0] for s in a["srcset"].split(",") if s.strip())

pages = {p: Page(p) for p in DIST.rglob("*.html")}
if not pages:
    sys.exit("No built HTML found; run npm run build first.")
errors = set()
for file, page in pages.items():
    route = file.relative_to(DIST).as_posix()
    if route.endswith("index.html"): route = route[:-len("index.html")]
    for url in page.urls:
        parsed = urlsplit(urljoin(ORIGIN + BASE + route, url))
        if parsed.scheme not in ("http", "https") or parsed.netloc != "skyeggina.github.io":
            continue
        if not parsed.path.startswith(BASE):
            # A sibling site on the same GitHub Pages host is external to this project.
            if parsed.path == "/engineering-academy": continue
            if url.startswith(("http://", "https://", "//")): continue
            errors.add(f"{file.relative_to(DIST)}: {url} escapes site base")
            continue
        target = (DIST / unquote(parsed.path[len(BASE):])).resolve()
        if not target.is_relative_to(DIST.resolve()):
            errors.add(f"{file.relative_to(DIST)}: unsafe path {url}")
            continue
        if target.is_dir(): target = target / "index.html"
        elif not target.exists() and target.with_suffix(".html").is_file(): target = target.with_suffix(".html")
        if not target.is_file():
            errors.add(f"{file.relative_to(DIST)}: missing {url}")
        elif parsed.fragment and target.suffix == ".html":
            ids = pages.get(target) or Page(target)
            if unquote(parsed.fragment) not in ids.ids:
                errors.add(f"{file.relative_to(DIST)}: missing anchor {url}")
for error in sorted(errors): print(error)
print(f"Checked {len(pages)} pages; {len(errors)} broken internal references.")
sys.exit(bool(errors))
