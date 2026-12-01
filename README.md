# Portfolio | Ursula Lazzaro

Mi portfolio personal, desarrollado como proyecto de práctica de desarrollo web. Reúne mi experiencia laboral, formación, tecnologías y algunos de los sistemas en los que trabajé durante la carrera.

Soy estudiante avanzada de Ingeniería en Sistemas de la Información en la UTN FRLP y trabajo en Forensics & Integrity Services. La idea del sitio es tener un lugar donde mostrar lo que voy aprendiendo y construyendo.

**Sitio:** [Ver portfolio](https://ursulazzaro.github.io/portfolio-Lazzaro-Ursula/) · [LinkedIn](https://www.linkedin.com/in/ursula-martina-lazzaro-287215268/)

## Qué incluye

- Presentación, experiencia en formato de línea de tiempo, formación y proyectos con detalles desplegables.
- Navegación en español e inglés, con selector de idioma.
- CV público resumido en ambos idiomas, descargable como HTML y preparado para imprimir o guardar como PDF.
- Formulario de contacto preparado para Formspree, correo y LinkedIn.
- Editor visual de contenido con publicación autenticada mediante GitHub.

## Tecnologías

HTML5, CSS3, JavaScript sin frameworks, Font Awesome y LocalStorage para la demo de administración. El sitio mantiene el tema oscuro del diseño original, con navegación adaptable y una hoja de estilos independiente de la demo. La versión pública se prepara con Python y se publica mediante GitHub Actions y GitHub Pages.

## Ejecutar en local

Desde Git Bash:

```bash
git clone https://github.com/Ursulazzaro/portfolio-Lazzaro-Ursula.git
cd portfolio-Lazzaro-Ursula
python -m http.server 8000 --directory proyectoCoder
```

Abrir http://localhost:8000. También se puede usar un servidor estático desde VS Code.

## Organización

```text
proyectoCoder/
├── index.html
├── administracion.html
├── cv.html
├── cv-en.html
├── CSS/
│   ├── portfolio.css   # sitio público
│   ├── editor.css      # editor de contenido
│   └── style.css       # demo de administración
├── img/
├── js/
│   ├── contenido.js
│   ├── contacto.js
│   ├── editor.js
│   ├── data.js
│   ├── main.js
│   ├── idioma.js
│   ├── auth.js
│   └── admin.js
└── pages/
    ├── admin-login.html
    └── admin-home.html
scripts/build_public_site.py
.github/workflows/pages.yml
Prototipado.pdf
```

Los datos públicos del perfil están en `js/contenido.js`; `data.js` contiene la lógica de la demo local. `main.js` se encarga de mostrarlos y `idioma.js` de las traducciones. Los archivos de administración pertenecen a una demo local y no se incluyen en la publicación.

## Versión pública

```bash
python scripts/build_public_site.py
python -m http.server 8000 --directory _site
```

El script prepara el sitio público en `_site` sin el panel de autenticación local ni sus credenciales. Incluye un editor de borradores que permite copiar o descargar `contenido.js` y publicar a través del editor autenticado de GitHub. Para la primera publicación, entrar en Settings → Pages y elegir GitHub Actions como origen. En Actions, ejecutar `Publish public portfolio` desde la rama `master`. Una vez habilitado Pages, los cambios en el código fuente disparan el workflow `Publish public portfolio`.

La demo original se abre en `http://localhost:8000/pages/admin-login.html`. Para probar la demo local, se pueden usar las credenciales de ejemplo definidas en `js/data.js`. No son credenciales reales.

La demo local usa almacenamiento del navegador: no tiene autenticación de servidor ni modifica la página pública. No debe utilizarse para guardar datos sensibles. El contacto por correo y LinkedIn está disponible. Para habilitar el formulario, crear una cuenta en Formspree, verificar el correo y guardar el endpoint `https://formspree.io/f/ID` en `contactoEndpoint` de `js/contenido.js`. El formulario no simula envíos si no hay endpoint.

## Proyectos

- Sistema de Posgrados UTN FRLP
- LearnPath
- Sistema de reservas Los Ciruelos
- Portfolio personal
- Perfil de GitHub personalizado

El archivo de prototipado se conserva como parte del trabajo original.
