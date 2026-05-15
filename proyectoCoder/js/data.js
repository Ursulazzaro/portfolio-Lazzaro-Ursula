const datosPorDefecto = {
    nombre: "Ursula Martina Lazzaro",
    titulo: "Forensics & Integrity Services | Estudiante de Ingeniería en Sistemas",
    frase: "Analizando bugs, creando soluciones.",
    fotoPerfil: "img/foto-ursula.jpg",

    sobreMi:
        "Soy Ursula Lazzaro, estudiante avanzada de Ingeniería en Sistemas de la Información en la UTN FRLP. Me interesa el análisis, la planificación, el QA y el desarrollo de software. Busco integrarme al mundo tecnológico retándome constantemente y aportando valor en cada proyecto.",

    email: "Lazzaroursula02@gmail.com",
    github: "https://github.com/Ursulazzaro",
    linkedin: "https://www.linkedin.com/in/ursula-martina-lazzaro-287215268/",

    experiencia: [
        {
            id: 1,
            titulo: "EY Argentina",
            fecha: "2024 - Actualidad",
            descripcion: "Participación en proyectos vinculados a integridad, análisis de datos y seguimiento de procesos.",
            imagen: "img/ey.png",
            link: "https://www.ey.com/",
            categoria: "Forensics & Integrity Services"
        },
        {
            id: 2,
            titulo: "Mercado Central de Buenos Aires",
            fecha: "2017 - 2022",
            descripcion: "Administración, ventas y manejo de stock.",
            imagen: "img/mercado-central.png",
            link: "",
            categoria: "Administración y ventas"
        },
        {
            id: 3,
            titulo: "Librería PapelTec",
            fecha: "2022 - 2023",
            descripcion: "Atención al público, administración de mercadería y ventas.",
            imagen: "img/papeltec.png",
            link: "",
            categoria: "Atención al público"
        }
    ],

    proyectos: [
        {
            id: 1,
            titulo: "Sistema de Reserva de Pádel",
            fecha: "2024",
            descripcion: "Sistema de reservas con autenticación y gestión de usuarios.",
            imagen: "img/proyecto-padel.png",
            link: "",
            categoria: "Aplicación web"
        },
        {
            id: 2,
            titulo: "Portfolio Web",
            fecha: "2025",
            descripcion: "Portfolio moderno desarrollado con HTML, CSS y JavaScript.",
            imagen: "img/proyecto-portfolio.png",
            link: "https://github.com/Ursulazzaro",
            categoria: "Frontend"
        }
    ],

    tecnologias: [
        { id: 1, nombre: "HTML", icono: "fa-brands fa-html5", categoria: "Frontend" },
        { id: 2, nombre: "CSS", icono: "fa-brands fa-css3-alt", categoria: "Frontend" },
        { id: 3, nombre: "JavaScript", icono: "fa-brands fa-js", categoria: "Frontend" },
        { id: 4, nombre: "Python", icono: "fa-brands fa-python", categoria: "Lenguaje" },
        { id: 5, nombre: "Git", icono: "fa-brands fa-git-alt", categoria: "Herramienta" },
        { id: 6, nombre: "GitHub", icono: "fa-brands fa-github", categoria: "Herramienta" },
        { id: 7, nombre: "SQL", icono: "fa-solid fa-database", categoria: "Base de datos" },
        { id: 8, nombre: "Firebase", icono: "fa-solid fa-fire", categoria: "Backend as a Service" },
        { id: 9, nombre: "Postman", icono: "fa-solid fa-paper-plane", categoria: "Testing/API" },
        { id: 10, nombre: "Excel", icono: "fa-solid fa-file-excel", categoria: "Análisis de datos" }
    ]
};

const credencialesPorDefecto = {
    usuario: "admin",
    password: "1234",
    claveSeguridad: "2025"
};

function obtenerDatos() {
    try {
        const datosGuardados = localStorage.getItem("portfolioData");

        if (datosGuardados) {
            const datosParseados = JSON.parse(datosGuardados);
            return normalizarDatos(datosParseados);
        }

        return datosPorDefecto;
    } catch (error) {
        localStorage.removeItem("portfolioData");
        return datosPorDefecto;
    }
}

function obtenerCredenciales() {
    try {
        const credencialesGuardadas = localStorage.getItem("adminCredenciales");

        if (credencialesGuardadas) {
            return JSON.parse(credencialesGuardadas);
        }

        return credencialesPorDefecto;
    } catch (error) {
        localStorage.removeItem("adminCredenciales");
        return credencialesPorDefecto;
    }
}

function normalizarDatos(datos) {
    return {
        ...datosPorDefecto,
        ...datos,

        experiencia: normalizarLista(
            datos.experiencia || datosPorDefecto.experiencia,
            datosPorDefecto.experiencia,
            "experiencia"
        ),

        proyectos: normalizarLista(
            datos.proyectos || datosPorDefecto.proyectos,
            datosPorDefecto.proyectos,
            "proyectos"
        ),

        tecnologias: normalizarTecnologias(
            datos.tecnologias || datosPorDefecto.tecnologias
        )
    };
}

function normalizarLista(lista, listaDefault, tipo) {
    return lista.map((item, index) => {
        const itemDefault = listaDefault[index] || {};

        return {
            id: item.id || Date.now() + index,
            titulo: item.titulo || itemDefault.titulo || "Sin título",
            fecha: item.fecha || itemDefault.fecha || "Sin fecha",
            descripcion: item.descripcion || itemDefault.descripcion || "Sin descripción",
            imagen: item.imagen || itemDefault.imagen || "img/Fondo.png",
            link: item.link || itemDefault.link || "",
            categoria: item.categoria || itemDefault.categoria || tipo
        };
    });
}

function normalizarTecnologias(lista) {
    return lista.map((item, index) => {
        return {
            id: item.id || Date.now() + index,
            nombre: item.nombre || "Tecnología",
            icono: item.icono || "fa-solid fa-code",
            categoria: item.categoria || "General"
        };
    });
}