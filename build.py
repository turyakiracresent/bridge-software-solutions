"""Build every page: python build.py
Edit src/partials/header.html or footer.html once, run this, and all pages update.
Each page in src/pages/ becomes its own complete .html file in this folder."""
import re
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
read = lambda p: p.read_text(encoding="utf-8")

layout = read(SRC / "layout.html")
header = read(SRC / "partials" / "header.html")
footer = read(SRC / "partials" / "footer.html")

for page in sorted((SRC / "pages").glob("*.html")):
    _, meta, body = read(page).split("---", 2)
    info = dict(line.split(":", 1) for line in meta.strip().splitlines())
    name = page.name
    nav = re.sub(rf'(<a href="{re.escape(name)}")', r'\1 aria-current="page"', header)
    html = (layout.replace("{{title}}", info["title"].strip())
                  .replace("{{description}}", info["description"].strip())
                  .replace("{{header}}", nav)
                  .replace("{{footer}}", footer)
                  .replace("{{body}}", body.strip()))
    (ROOT / name).write_text(html, encoding="utf-8")
    print("built", name)
