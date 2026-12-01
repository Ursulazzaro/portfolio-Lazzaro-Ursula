"""Build the public, read-only version of the academic portfolio."""
from pathlib import Path
import re
import shutil

src = Path("proyectoCoder")
out = Path("_site")
if out.exists():
    shutil.rmtree(out)
out.mkdir()
(out / "CSS").mkdir()
shutil.copy2(src / "CSS/portfolio.css", out / "CSS/portfolio.css")
shutil.copytree(src / "img", out / "img", dirs_exist_ok=True)
(out / "js").mkdir(exist_ok=True)
for name in ("cv.html", "cv-en.html"):
    shutil.copy2(src / name, out / name)
shutil.copy2(src / "js/idioma.js", out / "js/idioma.js")

page = (src / "index.html").read_text(encoding="utf-8")
page = page.replace('href="css/style.css"', 'href="CSS/style.css"')
page = re.sub(r'<a\b[^>]*href="pages/admin-(?:home|login)\.html"[^>]*>.*?</a>', '', page, flags=re.S)
page = page.replace("Completá el formulario y recibo tu mensaje directamente en mi correo.", "Podés contactarme directamente por correo electrónico o LinkedIn.")
page = re.sub(r'<form\b[^>]*class="contact-form"[^>]*>.*?</form>', '', page, flags=re.S)
page = page.replace("Sistemas de la Informacion", "Sistemas de la Información")
(out / "index.html").write_text(page, encoding="utf-8")

data = (src / "js/data.js").read_text(encoding="utf-8")
marker = "const credencialesPorDefecto"
if marker not in data:
    raise ValueError("Could not locate public data boundary; refusing to publish.")
public_data = data.split(marker, 1)[0].strip()
(out / "js/data.js").write_text(public_data + "\n\nfunction obtenerDatos() { return datosPorDefecto; }\n", encoding="utf-8")
main = (src / "js/main.js").read_text(encoding="utf-8")
main = main.replace('const volverAdmin = document.getElementById("volverAdmin");', '')
main = re.sub(r'if\s*\(volverAdmin\s*&&.*?\n\}', '', main, flags=re.S)
(out / "js/main.js").write_text(main, encoding="utf-8")
(out / ".nojekyll").touch()
assert (out / "CSS/portfolio.css").is_file()
assert "pages/admin-" not in page and "TU_ID_DE_FORMULARIO" not in page
assert "credencialesPorDefecto" not in public_data
assert not (out / 'pages').exists()
assert 'localStorage' not in main
assert 'contact-aside' in page
assert (out / "img/favicon.svg").is_file()
assert (out / "cv.html").is_file() and (out / "cv-en.html").is_file()
assert (out / "js/idioma.js").is_file()
assert 'href="CSS/portfolio.css"' in page
print("Public portfolio prepared; admin pages, credentials and unconfigured form excluded.")
