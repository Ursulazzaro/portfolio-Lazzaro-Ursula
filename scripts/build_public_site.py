"""Prepara los archivos públicos del portfolio para GitHub Pages."""
from pathlib import Path
import re
import shutil

src = Path("proyectoCoder")
out = Path("_site")
if out.exists():
    shutil.rmtree(out)
out.mkdir()
(out / "CSS").mkdir()
for name in ("portfolio.css", "editor.css"):
    shutil.copy2(src / "CSS" / name, out / "CSS" / name)
shutil.copytree(src / "img", out / "img", dirs_exist_ok=True)
(out / "js").mkdir()
for name in ("cv.html", "cv-en.html", "administracion.html"):
    shutil.copy2(src / name, out / name)
for name in ("contenido.js", "idioma.js", "contacto.js", "editor.js", "firebase-config.js", "firebase-service.js", "public-bootstrap.js", "public-loader.js", "admin-login.js", "admin-loader.js"):
    shutil.copy2(src / "js" / name, out / "js" / name)

page = (src / "index.html").read_text(encoding="utf-8")
page = re.sub(r'<a\b[^>]*href="pages/admin-(?:home|login)\.html"[^>]*>.*?</a>', '', page, flags=re.S)
(out / "index.html").write_text(page, encoding="utf-8")
(out / "js/data.js").write_text("function obtenerDatos() { return datosPorDefecto; }\n", encoding="utf-8")
main = (src / "js/main.js").read_text(encoding="utf-8")
main = main.replace('const volverAdmin = document.getElementById("volverAdmin");', '')
main = re.sub(r'if\s*\(volverAdmin\s*&&.*?\n\}', '', main, flags=re.S)
(out / "js/main.js").write_text(main, encoding="utf-8")
(out / ".nojekyll").touch()

assert "pages/admin-" not in page
assert not (out / "pages").exists()
assert not (out / "js/auth.js").exists()
assert not (out / "js/admin.js").exists()
assert "localStorage" not in main
assert "credencialesPorDefecto" not in (out / "js/contenido.js").read_text(encoding="utf-8")
assert 'id="contact-form"' in page and 'administracion.html' in page
assert 'href="CSS/portfolio.css"' in page
print("Portfolio público preparado.")
