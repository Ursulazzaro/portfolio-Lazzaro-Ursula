# Portfolio | Ursula Lazzaro

Mi portfolio personal, desarrollado como proyecto de práctica de desarrollo web. Reúne mi experiencia laboral, formación, tecnologías y algunos de los sistemas en los que trabajé durante la carrera.

Soy estudiante avanzada de Ingeniería en Sistemas de la Información en la UTN FRLP y trabajo en Forensics & Integrity Services. La idea del sitio es tener un lugar donde mostrar lo que voy aprendiendo y construyendo.

**Sitio:** [Ver portfolio](https://ursulazzaro.github.io/portfolio-Lazzaro-Ursula/) · [LinkedIn](https://www.linkedin.com/in/ursula-martina-lazzaro-287215268/)

## Qué incluye

- Presentación, experiencia en formato de línea de tiempo, formación y proyectos con detalles desplegables.
- Navegación en español e inglés, con selector de idioma.
- CV público resumido en ambos idiomas, descargable como HTML y preparado para imprimir o guardar como PDF.
- Formulario de contacto preparado para Formspree, correo y LinkedIn.
- Panel de administración con Firebase Authentication y guardado en Firestore (requiere configuración).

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

El script prepara el sitio público en `_site` sin el panel de autenticación local ni sus credenciales. Incluye un panel que solo habilita la edición después de autenticar el UID autorizado. Los cambios se guardan en Firestore y el sitio público los consulta, con respaldo estático si el servicio no está disponible. Para la primera publicación, entrar en Settings → Pages y elegir GitHub Actions como origen. En Actions, ejecutar `Publish public portfolio` desde la rama `master`. Una vez habilitado Pages, los cambios en el código fuente disparan el workflow `Publish public portfolio`.

La demo original se abre en `http://localhost:8000/pages/admin-login.html`. Para probar la demo local, se pueden usar las credenciales de ejemplo definidas en `js/data.js`. No son credenciales reales.

La demo local usa almacenamiento del navegador: no tiene autenticación de servidor ni modifica la página pública. No debe utilizarse para guardar datos sensibles. El contacto por correo y LinkedIn está disponible. Para habilitar el formulario, crear una cuenta en Formspree, verificar el correo y guardar el endpoint `https://formspree.io/f/ID` en `contactoEndpoint` de `js/contenido.js`. El formulario no simula envíos si no hay endpoint.

## Activar el acceso de administración

1. Crear un proyecto en Firebase Console (sin activar facturación si no se necesita).
2. Registrar una aplicación web y habilitar Authentication → Email/Password.
3. Crear manualmente la cuenta administradora en Authentication → Users. Copiar su UID. No se incluye un formulario de registro.
4. Crear Cloud Firestore en modo producción y publicar el contenido de `firestore.rules`, que ya contiene el UID autorizado. Solo ese UID puede escribir en `portfolio/publico`. El contenido de ese documento es público; no guardar secretos.
5. La configuración web y el UID autorizado ya están definidos en `proyectoCoder/js/firebase-config.mjs`. No incluir contraseñas, tokens privados ni claves de servicio. Añadir `ursulazzaro.github.io` a los dominios autorizados de Authentication si corresponde.
6. Guardar los cambios en GitHub. Abrir Administración, iniciar sesión y probar el guardado. Comprobar también que otra cuenta no puede escribir y que cerrar sesión oculta el editor.

Sin configuración, la administración permanece bloqueada y el sitio utiliza los datos estáticos. Firebase Authentication verifica la sesión y las reglas de Firestore controlan el acceso de escritura. Los CV y traducciones detalladas siguen editándose en GitHub.

## Proyectos

- Sistema de Posgrados UTN FRLP
- LearnPath
- Sistema de reservas Los Ciruelos
- Portfolio personal
- Perfil de GitHub personalizado

El archivo de prototipado se conserva como parte del trabajo original.

### Imágenes desde el panel

Los campos de foto e imagen permiten seleccionar JPG, PNG o WEBP de hasta 15 MB, previsualizar, reemplazar o quitar la imagen. El navegador reduce la resolución y comprime antes de guardar. Se conservan las rutas locales existentes. Las nuevas imágenes se guardan como datos raster codificados dentro del documento público de Firestore, con un límite de 120 000 caracteres por imagen y 850 000 bytes de contenido serializado total. No requiere Firebase Storage ni modificar las reglas actuales. Es una solución acotada para un portfolio pequeño, no un almacén de imágenes originales.
