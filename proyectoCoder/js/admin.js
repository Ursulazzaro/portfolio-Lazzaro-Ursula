if (localStorage.getItem("adminLogueado") !== "true") {
    window.location.href = "admin-login.html";
}

let datos = obtenerDatos();

const inputNombre = document.getElementById("adminNombre");
const inputTitulo = document.getElementById("adminTitulo");
const inputFrase = document.getElementById("adminFrase");
const inputSobreMi = document.getElementById("adminSobreMi");
const inputEmail = document.getElementById("adminEmail");
const inputFotoPerfil = document.getElementById("adminFotoPerfil");
const inputGithub = document.getElementById("adminGithub");
const inputLinkedin = document.getElementById("adminLinkedin");

const adminExperienciaCards = document.getElementById("adminExperienciaCards");
const adminProyectoCards = document.getElementById("adminProyectoCards");
const adminTecnologiaCards = document.getElementById("adminTecnologiaCards");

const nuevoUsuario = document.getElementById("nuevoUsuario");
const nuevaPassword = document.getElementById("nuevaPassword");
const confirmarPassword = document.getElementById("confirmarPassword");
const claveSeguridad = document.getElementById("claveSeguridad");

const mensajePerfil = document.getElementById("mensajePerfil");
const mensajeExperiencia = document.getElementById("mensajeExperiencia");
const mensajeProyectos = document.getElementById("mensajeProyectos");
const mensajeTecnologias = document.getElementById("mensajeTecnologias");
const mensajeCredenciales = document.getElementById("mensajeCredenciales");
const mensajeRestaurar = document.getElementById("mensajeRestaurar");

cargarTodo();

function cargarTodo() {
    cargarPerfil();
    renderizarExperiencias();
    renderizarProyectos();
    renderizarTecnologias();
    cargarPreview();
    cargarCredenciales();
    actualizarStats();
}

function cargarPerfil() {
    inputNombre.value = datos.nombre;
    inputTitulo.value = datos.titulo;
    inputFrase.value = datos.frase;
    inputSobreMi.value = datos.sobreMi;
    inputEmail.value = datos.email;
    inputFotoPerfil.value = datos.fotoPerfil;
    inputGithub.value = datos.github;
    inputLinkedin.value = datos.linkedin;
}

function crearCardEditable(tipo, item, index) {
    return `
        <article class="admin-edit-card compact-edit-card">
            <div class="admin-edit-image">
                <img
                    src="${obtenerRutaImagenAdmin(item.imagen || "img/Fondo.png")}"
                    alt="${sanitizarValor(item.titulo)}"
                    onerror="this.src='../img/Fondo.png'"
                >
            </div>

            <div class="admin-edit-content">
                <div class="admin-grid-form">
                    <div class="form-grupo">
                        <label>Título</label>
                        <input type="text" class="input-titulo" value="${sanitizarValor(item.titulo)}">
                    </div>

                    <div class="form-grupo">
                        <label>Fecha</label>
                        <input type="text" class="input-fecha" value="${sanitizarValor(item.fecha)}">
                    </div>
                </div>

                <div class="admin-grid-form">
                    <div class="form-grupo">
                        <label>Categoría</label>
                        <input type="text" class="input-categoria" value="${sanitizarValor(item.categoria || "")}">
                    </div>

                    <div class="form-grupo">
                        <label>Link opcional</label>
                        <input type="text" class="input-link" value="${sanitizarValor(item.link || "")}" placeholder="https://...">
                    </div>
                </div>

                <div class="form-grupo">
                    <label>Imagen</label>
                    <input
                        type="text"
                        class="input-imagen"
                        value="${sanitizarValor(item.imagen)}"
                        placeholder="img/archivo.png, https://... o imagen cargada"
                    >

                    <input
                        type="file"
                        accept="image/*"
                        class="input-imagen-archivo"
                        onchange="cargarImagenItem(event, this)"
                    >
                </div>

                <div class="form-grupo">
                    <label>Descripción</label>
                    <textarea class="input-descripcion">${sanitizarValor(item.descripcion)}</textarea>
                </div>

                <div class="admin-card-actions">
                    <button class="boton boton-peligro" onclick="eliminarItem('${tipo}', ${index})">
                        <i class="fa-solid fa-trash"></i> Eliminar
                    </button>
                </div>
            </div>
        </article>
    `;
}

function renderizarExperiencias() {
    adminExperienciaCards.innerHTML = "";

    datos.experiencia.forEach((item, index) => {
        adminExperienciaCards.innerHTML += crearCardEditable("experiencia", item, index);
    });
}

function renderizarProyectos() {
    adminProyectoCards.innerHTML = "";

    datos.proyectos.forEach((item, index) => {
        adminProyectoCards.innerHTML += crearCardEditable("proyecto", item, index);
    });
}

function renderizarTecnologias() {
    adminTecnologiaCards.innerHTML = "";

    datos.tecnologias.forEach((item, index) => {
        adminTecnologiaCards.innerHTML += `
            <article class="admin-edit-card tecnologia-edit-card compact-edit-card">
                <div class="admin-tech-preview">
                    <i class="${item.icono}"></i>
                </div>

                <div class="admin-edit-content">
                    <div class="admin-grid-form">
                        <div class="form-grupo">
                            <label>Nombre</label>
                            <input type="text" class="input-tech-nombre" value="${sanitizarValor(item.nombre)}">
                        </div>

                        <div class="form-grupo">
                            <label>Categoría</label>
                            <input type="text" class="input-tech-categoria" value="${sanitizarValor(item.categoria || "General")}">
                        </div>
                    </div>

                    <div class="form-grupo">
                        <label>Ícono FontAwesome</label>
                        <input type="text" class="input-tech-icono" value="${sanitizarValor(item.icono)}">
                    </div>

                    <div class="admin-card-actions">
                        <button class="boton boton-peligro" onclick="eliminarTecnologia(${index})">
                            <i class="fa-solid fa-trash"></i> Eliminar
                        </button>
                    </div>
                </div>
            </article>
        `;
    });
}

function agregarExperiencia() {
    datos.experiencia.push({
        id: Date.now(),
        titulo: "Nueva experiencia",
        fecha: "Año - Año",
        descripcion: "Describí brevemente la experiencia laboral.",
        imagen: "img/Fondo.png",
        link: "",
        categoria: "Experiencia"
    });

    renderizarExperiencias();
    actualizarStats();
}

function agregarProyecto() {
    datos.proyectos.push({
        id: Date.now(),
        titulo: "Nuevo proyecto",
        fecha: "Año",
        descripcion: "Describí brevemente el proyecto.",
        imagen: "img/Fondo.png",
        link: "",
        categoria: "Proyecto"
    });

    renderizarProyectos();
    actualizarStats();
}

function agregarTecnologia() {
    datos.tecnologias.push({
        id: Date.now(),
        nombre: "Nueva tecnología",
        icono: "fa-solid fa-code",
        categoria: "General"
    });

    renderizarTecnologias();
    actualizarStats();
}

function eliminarItem(tipo, index) {
    if (!confirm("¿Seguro que querés eliminar este elemento?")) return;

    if (tipo === "experiencia") {
        datos.experiencia.splice(index, 1);
        renderizarExperiencias();
    }

    if (tipo === "proyecto") {
        datos.proyectos.splice(index, 1);
        renderizarProyectos();
    }

    actualizarStats();
}

function eliminarTecnologia(index) {
    if (!confirm("¿Seguro que querés eliminar esta tecnología?")) return;

    datos.tecnologias.splice(index, 1);
    renderizarTecnologias();
    actualizarStats();
}

function actualizarImagenPreview(boton) {
    const card = boton.closest(".admin-edit-card");

    if (!card) {
        alert("No se encontró la card.");
        return;
    }

    const inputImagen = card.querySelector(".input-imagen");
    const preview = card.querySelector(".admin-edit-image img");

    if (!inputImagen || !preview) {
        alert("No se encontró el input o la imagen de previsualización.");
        return;
    }

    const imagen = inputImagen.value.trim();

    if (imagen === "") {
        alert("Primero cargá una ruta de imagen.");
        return;
    }

    if (!validarImagen(imagen)) {
        alert("La imagen debe empezar con img/, https:// o ser una imagen cargada.");
        return;
    }

    preview.src = obtenerRutaImagenAdmin(imagen);

    preview.onerror = function () {
        preview.src = "../img/Fondo.png";
        alert("No se pudo cargar la imagen. Revisá que el archivo exista y que el nombre esté bien escrito.");
    };
}

function cargarImagenItem(event, inputArchivo) {
    const archivo = event.target.files[0];

    if (!archivo) {
        return;
    }

    if (!archivo.type.startsWith("image/")) {
        alert("Seleccioná una imagen válida.");
        return;
    }

    const card = inputArchivo.closest(".admin-edit-card");
    const inputImagen = card.querySelector(".input-imagen");
    const preview = card.querySelector(".admin-edit-image img");

    const lector = new FileReader();

    lector.onload = function () {
        inputImagen.value = lector.result;
        preview.src = lector.result;
    };

    lector.readAsDataURL(archivo);
}

function actualizarIconoPreview(boton) {
    const card = boton.closest(".tecnologia-edit-card");
    const icono = card.querySelector(".input-tech-icono").value.trim();
    const preview = card.querySelector(".admin-tech-preview i");

    if (icono === "") {
        alert("El ícono no puede quedar vacío.");
        return;
    }

    preview.className = icono;
}

function leerCards(tipo) {
    const selector =
        tipo === "experiencia"
            ? "#adminExperienciaCards .admin-edit-card"
            : "#adminProyectoCards .admin-edit-card";

    const cards = document.querySelectorAll(selector);
    const lista = [];

    cards.forEach((card, index) => {
        lista.push({
            id: Date.now() + index,
            titulo: card.querySelector(".input-titulo").value.trim(),
            fecha: card.querySelector(".input-fecha").value.trim(),
            categoria: card.querySelector(".input-categoria").value.trim(),
            imagen: card.querySelector(".input-imagen").value.trim(),
            link: card.querySelector(".input-link").value.trim(),
            descripcion: card.querySelector(".input-descripcion").value.trim()
        });
    });

    return lista;
}

function cargarPreview() {
    const fotoChica = document.getElementById("previewFotoPerfil");

    fotoChica.src = obtenerRutaImagenAdmin(datos.fotoPerfil);
    fotoChica.onerror = () => fotoChica.src = "../img/Fondo.png";

    document.getElementById("previewNombre").textContent = datos.nombre;

    document.getElementById("previewGithub").href = datos.github;
    document.getElementById("previewLinkedin").href = datos.linkedin;
    document.getElementById("previewEmail").href = `mailto:${datos.email}`;
}

function cargarImagenPerfil(event) {
    const archivo = event.target.files[0];

    if (!archivo) return;

    if (!archivo.type.startsWith("image/")) {
        mostrarMensaje(mensajePerfil, "Seleccioná un archivo de imagen válido.", "error");
        return;
    }

    const lector = new FileReader();

    lector.onload = function () {
        inputFotoPerfil.value = lector.result;
        datos.fotoPerfil = lector.result;
        cargarPreview();

        mostrarMensaje(
            mensajePerfil,
            "Imagen cargada correctamente. Guardá el perfil para aplicarla.",
            "ok"
        );
    };

    lector.readAsDataURL(archivo);
}

function actualizarStats() {
    document.getElementById("statNombre").textContent = datos.nombre;
    document.getElementById("statExperiencia").textContent = datos.experiencia.length;
    document.getElementById("statProyectos").textContent = datos.proyectos.length;
    document.getElementById("statTecnologias").textContent = datos.tecnologias.length;
}

function cargarCredenciales() {
    const credenciales = obtenerCredenciales();

    nuevoUsuario.value = credenciales.usuario;
    nuevaPassword.value = "";
    confirmarPassword.value = "";
    claveSeguridad.value = "";
}

function mostrarPanel(idPanel, boton) {
    document.querySelectorAll(".admin-tab").forEach(panel => panel.classList.remove("active"));
    document.querySelectorAll(".admin-menu-btn").forEach(btn => btn.classList.remove("active"));

    document.getElementById(idPanel).classList.add("active");
    boton.classList.add("active");
}

function guardarPerfil() {
    const nombre = inputNombre.value.trim();
    const titulo = inputTitulo.value.trim();
    const frase = inputFrase.value.trim();
    const sobreMi = inputSobreMi.value.trim();
    const email = inputEmail.value.trim();
    const fotoPerfil = inputFotoPerfil.value.trim();
    const github = inputGithub.value.trim();
    const linkedin = inputLinkedin.value.trim();

    if (nombre.length < 3) return mostrarMensaje(mensajePerfil, "El nombre debe tener al menos 3 caracteres.", "error");
    if (titulo.length < 10) return mostrarMensaje(mensajePerfil, "El título debe tener al menos 10 caracteres.", "error");
    if (frase.length < 5) return mostrarMensaje(mensajePerfil, "La frase principal es demasiado corta.", "error");
    if (sobreMi.length < 40) return mostrarMensaje(mensajePerfil, "La descripción sobre mí debe tener al menos 40 caracteres.", "error");
    if (!validarEmail(email)) return mostrarMensaje(mensajePerfil, "Ingresá un email válido.", "error");
    if (!validarImagen(fotoPerfil)) return mostrarMensaje(mensajePerfil, "La foto debe ser una ruta válida: img/archivo.png, https:// o imagen cargada.", "error");
    if (!validarUrl(github) || !github.includes("github")) return mostrarMensaje(mensajePerfil, "Ingresá un link válido de GitHub.", "error");
    if (!validarUrl(linkedin) || !linkedin.includes("linkedin")) return mostrarMensaje(mensajePerfil, "Ingresá un link válido de LinkedIn.", "error");

    datos.nombre = nombre;
    datos.titulo = titulo;
    datos.frase = frase;
    datos.sobreMi = sobreMi;
    datos.email = email;
    datos.fotoPerfil = fotoPerfil;
    datos.github = github;
    datos.linkedin = linkedin;

    guardarDatos();
    cargarPreview();
    actualizarStats();

    mostrarMensaje(mensajePerfil, "Perfil actualizado correctamente.", "ok");
}

function guardarExperiencia() {
    const lista = leerCards("experiencia");

    if (!validarItems(lista, mensajeExperiencia)) return;

    datos.experiencia = lista;
    guardarDatos();
    renderizarExperiencias();
    actualizarStats();

    mostrarMensaje(mensajeExperiencia, "Experiencia actualizada correctamente.", "ok");
}

function guardarProyectos() {
    const lista = leerCards("proyecto");

    if (!validarItems(lista, mensajeProyectos)) return;

    datos.proyectos = lista;
    guardarDatos();
    renderizarProyectos();
    actualizarStats();

    mostrarMensaje(mensajeProyectos, "Proyectos actualizados correctamente.", "ok");
}

function guardarTecnologias() {
    const cards = document.querySelectorAll("#adminTecnologiaCards .tecnologia-edit-card");
    const tecnologias = [];

    cards.forEach((card, index) => {
        tecnologias.push({
            id: Date.now() + index,
            nombre: card.querySelector(".input-tech-nombre").value.trim(),
            icono: card.querySelector(".input-tech-icono").value.trim(),
            categoria: card.querySelector(".input-tech-categoria").value.trim()
        });
    });

    if (tecnologias.length === 0) {
        mostrarMensaje(mensajeTecnologias, "Agregá al menos una tecnología.", "error");
        return;
    }

    for (const tecnologia of tecnologias) {
        if (tecnologia.nombre.length < 2) return mostrarMensaje(mensajeTecnologias, "Cada tecnología debe tener un nombre válido.", "error");
        if (tecnologia.icono.length < 5) return mostrarMensaje(mensajeTecnologias, "Cada tecnología debe tener una clase de ícono válida.", "error");
        if (tecnologia.categoria.length < 2) return mostrarMensaje(mensajeTecnologias, "Cada tecnología debe tener una categoría.", "error");
    }

    datos.tecnologias = tecnologias;
    guardarDatos();
    renderizarTecnologias();
    actualizarStats();

    mostrarMensaje(mensajeTecnologias, "Tecnologías actualizadas correctamente.", "ok");
}

function validarItems(lista, mensajeElemento) {
    if (lista.length === 0) {
        mostrarMensaje(mensajeElemento, "Agregá al menos un elemento.", "error");
        return false;
    }

    for (const item of lista) {
        if (item.titulo.length < 3) {
            mostrarMensaje(mensajeElemento, "Cada elemento debe tener un título de al menos 3 caracteres.", "error");
            return false;
        }

        if (item.fecha.length < 4) {
            mostrarMensaje(mensajeElemento, "Cada elemento debe tener una fecha válida.", "error");
            return false;
        }

        if (item.descripcion.length < 10) {
            mostrarMensaje(mensajeElemento, "Cada descripción debe tener al menos 10 caracteres.", "error");
            return false;
        }

        if (!validarImagen(item.imagen)) {
            mostrarMensaje(mensajeElemento, "Cada imagen debe comenzar con img/, https:// o ser una imagen cargada.", "error");
            return false;
        }

        if (item.link !== "" && !validarUrl(item.link)) {
            mostrarMensaje(mensajeElemento, "Los links deben comenzar con https:// o quedar vacíos.", "error");
            return false;
        }
    }

    return true;
}

function obtenerRutaImagenAdmin(ruta) {
    if (!ruta) {
        return "../img/Fondo.png";
    }

    if (
        ruta.startsWith("data:image/") ||
        ruta.startsWith("https://") ||
        ruta.startsWith("http://")
    ) {
        return ruta;
    }

    if (ruta.startsWith("../")) {
        return ruta;
    }

    if (ruta.startsWith("img/")) {
        return `../${ruta}`;
    }

    return `../img/${ruta}`;
}

function cambiarCredenciales() {
    const credenciales = obtenerCredenciales();

    const usuario = nuevoUsuario.value.trim();
    const password = nuevaPassword.value.trim();
    const confirmar = confirmarPassword.value.trim();
    const clave = claveSeguridad.value.trim();

    if (!/^[0-9]{4}$/.test(clave)) return mostrarMensaje(mensajeCredenciales, "La clave de seguridad debe tener exactamente 4 números.", "error");
    if (clave !== credenciales.claveSeguridad) return mostrarMensaje(mensajeCredenciales, "Clave de seguridad incorrecta.", "error");
    if (usuario.length < 4) return mostrarMensaje(mensajeCredenciales, "El usuario debe tener al menos 4 caracteres.", "error");
    if (password.length < 8) return mostrarMensaje(mensajeCredenciales, "La contraseña debe tener al menos 8 caracteres.", "error");
    if (!tieneLetraYNumero(password)) return mostrarMensaje(mensajeCredenciales, "La contraseña debe incluir letras y números.", "error");
    if (password !== confirmar) return mostrarMensaje(mensajeCredenciales, "Las contraseñas no coinciden.", "error");

    localStorage.setItem("adminCredenciales", JSON.stringify({
        usuario,
        password,
        claveSeguridad: credenciales.claveSeguridad
    }));

    cargarCredenciales();

    mostrarMensaje(mensajeCredenciales, "Acceso actualizado correctamente.", "ok");
}

function restaurarTodo() {
    const confirmar = confirm("¿Seguro que querés restaurar todo el portfolio?");

    if (!confirmar) return;

    localStorage.removeItem("portfolioData");
    datos = datosPorDefecto;

    cargarTodo();

    mostrarMensaje(mensajeRestaurar, "Portfolio restaurado correctamente.", "ok");
}

function cerrarSesion() {
    localStorage.removeItem("adminLogueado");
    window.location.href = "admin-login.html";
}

function guardarDatos() {
    localStorage.setItem("portfolioData", JSON.stringify(datos));
}

function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validarUrl(url) {
    return url.startsWith("https://");
}

function validarImagen(ruta) {
    return (
        ruta.startsWith("img/") ||
        ruta.startsWith("https://") ||
        ruta.startsWith("data:image/")
    );
}

function tieneLetraYNumero(texto) {
    return /[a-zA-Z]/.test(texto) && /[0-9]/.test(texto);
}

function sanitizarValor(valor) {
    return String(valor || "")
        .replaceAll("&", "&amp;")
        .replaceAll('"', "&quot;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
}

function mostrarMensaje(elemento, texto, tipo) {
    elemento.textContent = texto;
    elemento.className = `mensaje ${tipo}`;
}