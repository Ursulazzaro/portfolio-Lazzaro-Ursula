const datos = datosSegunIdioma(window.portfolioData || obtenerDatos());
aplicarIdioma();
document.documentElement.classList.add("js");
const menu = document.getElementById("menu-principal");
const menuToggle = document.getElementById("menu-toggle");
function cerrarMenu() {
    menu.classList.remove("abierto");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", ingles ? "Open menu" : "Abrir menú");
}
menuToggle.addEventListener("click", () => {
    if (menu.classList.contains("abierto")) cerrarMenu();
    else {
        menu.classList.add("abierto");
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", ingles ? "Close menu" : "Cerrar menú");
    }
});
menu.addEventListener("click", event => { if (event.target.closest("a")) cerrarMenu(); });
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.classList.contains("abierto")) { cerrarMenu(); menuToggle.focus(); }
});

function texto(id, valor) {
    document.getElementById(id).textContent = valor || "";
}

// Resaltar la sección actual sin interferir con la navegación por teclado.
const enlacesNav = [...menu.querySelectorAll('a[href^="#"]')];
const seccionesNav = enlacesNav.map(enlace => document.getElementById(enlace.hash.slice(1))).filter(Boolean);
let navPendiente = false;
function actualizarNavegacion() {
    navPendiente = false;
    const limite = document.querySelector(".site-nav-publica").getBoundingClientRect().bottom + 36;
    let activa = seccionesNav[0];
    for (const seccion of seccionesNav) {
        if (seccion.getBoundingClientRect().top <= limite) activa = seccion;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) activa = seccionesNav.at(-1);
    for (const enlace of enlacesNav) {
        if (enlace.hash === "#" + activa?.id) enlace.setAttribute("aria-current", "location");
        else enlace.removeAttribute("aria-current");
    }
}
function programarNavegacion() {
    if (!navPendiente) { navPendiente = true; requestAnimationFrame(actualizarNavegacion); }
}
window.addEventListener("scroll", programarNavegacion, {passive:true});
window.addEventListener("resize", programarNavegacion);
programarNavegacion();

function enlaceSeguro(valor) {
    try {
        const url = new URL(valor);
        return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch {
        return "";
    }
}

function elemento(etiqueta, clase, contenido) {
    const nodo = document.createElement(etiqueta);
    if (clase) nodo.className = clase;
    if (contenido) nodo.textContent = contenido;
    return nodo;
}

function imagenLocal(valor) {
    return typeof valor === "string" && (/^img\/[\w.-]+$/.test(valor) || (valor.length <= 120000 && /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(valor))) ? valor : "";
}

const nombreHero=document.getElementById("nombre-hero");
const partesNombre=(datos.nombre||"Ursula Lazzaro").trim().split(/\s+/);
const apellido=partesNombre.pop();
nombreHero.replaceChildren(document.createTextNode(partesNombre.join(" ")+" "),elemento("span","",apellido));
texto("titulo", datos.titulo);
texto("frase", datos.frase);
texto("sobreMi", datos.sobreMi);
texto("email", datos.email);
const foto = document.getElementById("fotoPerfil");
foto.src = imagenLocal(datos.fotoPerfil) || "img/foto-ursula.jpg";
for (const [id, valor] of [["githubHero", datos.github], ["linkedinHero", datos.linkedin], ["githubFooter", datos.github], ["linkedinFooter", datos.linkedin]]) {
    const link = document.getElementById(id);
    const url = enlaceSeguro(valor);
    if (url) link.href = url;
    else link.removeAttribute("href");
}
const email = document.getElementById("emailFooter");
if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email || "")) email.href = "mailto:" + datos.email;
else email.removeAttribute("href");

function tarjeta(item, proyecto) {
    const card = elemento("article", proyecto ? "card premium-card" : "card timeline-card");
    const imagen = imagenLocal(item.imagen);
    if (imagen && proyecto) {
        const wrapper = elemento("div", "card-image-wrapper");
        const img = elemento("img");
        img.src = imagen;
        img.alt = "";
        img.loading = "lazy";
        img.addEventListener("error", () => wrapper.remove(), { once: true });
        wrapper.append(img);
        card.append(wrapper);
    } else if (proyecto) {
        const wrapper = elemento("div", "card-image-wrapper project-cover");
        const contenido = elemento("div");
        const icono = elemento("i", "fa-solid fa-code");
        icono.setAttribute("aria-hidden", "true");
        contenido.append(icono, elemento("span", "", ingles ? "Development project" : "Proyecto de desarrollo"));
        wrapper.append(contenido);
        card.append(wrapper);
    }
    const body = elemento("div", "card-body");
    if(imagen && !proyecto) {
        const logo=elemento("img","experiencia-imagen");logo.src=imagen;logo.alt="";logo.loading="lazy";logo.addEventListener("error",()=>logo.remove(),{once:true});body.append(logo);
    }
    body.append(elemento("span", "card-badge", item.categoria));
    const top = elemento("div", "card-top");
    top.append(elemento("h3", "", item.titulo), elemento("span", "", item.fecha));
    body.append(top, elemento("p", "", item.descripcion));
    if (proyecto && (item.detalle || item.detalleEn || detalles[item.id])) {
        const detalle = elemento("details", "detalle-proyecto");
        detalle.append(elemento("summary", "", traducir("Detalles del proyecto")), elemento("p", "", (ingles ? item.detalleEn || item.detalle : item.detalle) || detalles[item.id]?.[ingles ? "en" : "es"] || ""));
        body.append(detalle);
    }
    const url = enlaceSeguro(item.link);
    if (url) {
        const link = elemento("a", "card-link", traducir(proyecto ? "Ver repositorio ↗" : "Ver empresa ↗"));
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", link.textContent + ": " + item.titulo);
        body.append(link);
    }
    card.append(body);
    return card;
}

for (const [id, items, proyecto] of [["experiencia-lista", datos.experiencia, false], ["proyectos-lista", datos.proyectos, true]]) {
    const lista = document.getElementById(id);
    lista.replaceChildren(...items.map(item => tarjeta(item, proyecto)));
}

const grupos = new Map();
for (const tecnologia of datos.tecnologias) {
    const nombre = tecnologia.categoria || "Otras";
    if (!grupos.has(nombre)) grupos.set(nombre, []);
    grupos.get(nombre).push(tecnologia);
}
const tecnologias = document.getElementById("tecnologias-lista");
tecnologias.classList.add("tecnologias-grupos");
for (const [categoria, items] of grupos) {
    const grupo = elemento("section", "grupo-tecnologias");
    grupo.append(elemento("h3", "", categoria));
    const lista = elemento("div", "lista-tecnologias");
    for (const item of items) {
        const chip = elemento("span", "tecnologia");
        const icono = elemento("i", item.icono);
        icono.setAttribute("aria-hidden", "true");
        chip.append(icono, document.createTextNode(item.nombre));
        lista.append(chip);
    }
    grupo.append(lista);
    tecnologias.append(grupo);
}

const listaFormacion = document.getElementById("formacion-lista");
for (const item of (datos.formacion || formacion)) {
    const card = elemento("article", "card formacion-card");
    card.append(elemento("h3", "", item.titulo), elemento("p", "", ingles ? item.en || item.descripcion : item.descripcion));
    listaFormacion.append(card);
}

const volverAdmin = document.getElementById("volverAdmin");
if (volverAdmin && localStorage.getItem("adminLogueado") === "true") {
    volverAdmin.classList.remove("oculto");
}
