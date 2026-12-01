const ingles = new URLSearchParams(location.search).get("lang") === "en";

const etiquetas = {
    "Administración": "Administration", "Enviame un mensaje": "Send me a message", "Nombre": "Name", "Correo electrónico": "Email", "Motivo": "Subject", "Mensaje": "Message", "Enviar mensaje": "Send message", "Al enviar, tu mensaje se procesa mediante Formspree.": "Your message is processed by Formspree.",
    "Algunos de los sistemas en los que trabajé durante la carrera y mis proyectos personales.": "Selected systems I worked on during my studies and personal projects.",
    "Currículum": "Resume", "Mi perfil profesional": "My professional profile", "Consultá mi experiencia, formación y proyectos en una versión preparada para guardar como PDF.": "View my experience, education and projects in a version ready to save as PDF.",
    "Ursula Lazzaro · HTML, CSS y JavaScript.": "Ursula Lazzaro · HTML, CSS and JavaScript.", "Volver arriba ↑": "Back to top ↑",
    "Perfil de GitHub": "GitHub profile", "Otras": "Other",
    "Inicio": "Home", "Sobre mí": "About me", "Experiencia": "Experience",
    "Proyectos": "Projects", "Tecnologías": "Technologies", "Formación": "Education",
    "Formación y cursos": "Education & training", "Contacto": "Contact",
    "Hola, soy": "Hi, I'm", "Ver mis proyectos": "View my projects", "Ver CV": "View CV",
    "Ir al contenido": "Skip to content", "¿Querés contactarme?": "Let's connect",
    "Si querés conversar sobre algún proyecto, una oportunidad laboral o simplemente conectar, podés escribirme por correo o LinkedIn.": "Feel free to reach out by email or LinkedIn to discuss a project, career opportunities or simply connect.",
    "También en GitHub": "Also on GitHub", "¿Querés ver el código?": "Explore the code",
    "En mis repositorios comparto proyectos académicos y personales.": "My repositories include academic and personal projects.",
    "Ver mi GitHub": "View my GitHub", "Ursula Lazzaro · Hecho con HTML, CSS y JavaScript.": "Ursula Lazzaro · Built with HTML, CSS and JavaScript.",
    "Ingeniería en Sistemas de la Información": "Information Systems Engineering",
    "Lenguajes": "Languages", "Desarrollo web": "Web development", "Datos y bases de datos": "Data & databases", "Herramientas": "Development tools",
    "Ver repositorio ↗": "View repository ↗", "Ver empresa ↗": "View company ↗",
    "Detalles del proyecto": "Project details", "2024 - Actualidad": "2024 - Present",
    "Experiencia temporal": "Temporary assignment", "2025 – actualidad": "2025 – present",
    "Cliente del sector bancario": "Banking client", "Administración y ventas": "Administration & sales", "Atención al público": "Customer service",
    "Sistema de Posgrados UTN FRLP": "UTN FRLP Postgraduate Management", "Portfolio web": "Personal portfolio"
};

function traducir(texto) {
    return ingles ? (etiquetas[texto] || texto) : texto;
}

const experienciaEn = {
    1: "Data analysis, anomaly detection, automation, eDiscovery and support for corporate investigations.",
    4: "Bank reconciliation, transaction classification and financial process automation.",
};

const proyectosEn = {
    5: "Custom GitHub profile with light and dark themes, automated SVG graphics and contribution activity.",
    3: "Academic management system. I worked on frontend enrollment workflows, records, filters and testing.",
    4: "Academic project for organizing learning paths, courses and user contributions.",
    1: "Padel reservation system with time slots, users and court management.",
    2: "Responsive portfolio built with vanilla JavaScript, with a local administration demo and a read-only public version."
};

const detalles = {
    5: { es: "El perfil utiliza Markdown y SVG, con un workflow de GitHub Actions que actualiza los gráficos a partir de datos de GitHub.", en: "The profile uses Markdown and SVG, with a GitHub Actions workflow that refreshes graphics using GitHub data." },
    3: {
        es: "Mi trabajo se centró en el frontend: inscripción, revisión de documentación, gestión de legajos, filtros, componentes compartidos y pruebas de interfaz.",
        en: "My frontend work focused on enrollment, document review, academic records, filters, shared components and interface tests."
    },
    4: {
        es: "El proyecto organiza cursos y recorridos de aprendizaje. Participé en el trabajo incremental del frontend y backend y en la documentación técnica.",
        en: "The project organizes courses and learning paths. I contributed to incremental frontend and backend work and technical documentation."
    },
    1: {
        es: "El sistema modela reservas, disponibilidad de canchas, clases y reglas de negocio para turnos y señas.",
        en: "The system models reservations, court availability, lessons and business rules for time slots and deposits."
    },
    2: {
        es: "Los datos se renderizan desde JavaScript; la demo local permite editar información en el navegador. La versión publicada se genera sin el panel administrativo.",
        en: "JavaScript renders the profile data. The local demo supports browser-based edits; the published version excludes the administration panel."
    }
};

const formacion = [
    { titulo: "UTN FRLP", descripcion: "Ingeniería en Sistemas de la Información · Desde 2021, en curso", en: "Information Systems Engineering · Since 2021, in progress" },
    { titulo: "Fundación Forge", descripcion: "Formación en QA Testing y Big Data", en: "Training in QA Testing and Big Data" }
];

function datosSegunIdioma(datos) {
    if (!ingles) return datos;
    return {
        ...datos,
        titulo: "Forensics & Integrity Services | Information Systems Engineering Student",
        frase: "Analyzing bugs, building solutions.",
        sobreMi: "I study Information Systems Engineering at UTN FRLP and work in Forensics & Integrity Services. I enjoy understanding how things work, analyzing data and building useful solutions. Here I share projects I have worked on during my studies.",
        experiencia: datos.experiencia.map(item => ({ ...item, titulo: traducir(item.titulo), fecha: traducir(item.fecha), categoria: traducir(item.categoria), descripcion: experienciaEn[item.id] || item.descripcion })),
        proyectos: datos.proyectos.map(item => ({ ...item, titulo: traducir(item.titulo), fecha: traducir(item.fecha), descripcion: proyectosEn[item.id] || item.descripcion })),
        tecnologias: datos.tecnologias.map(item => ({ ...item, categoria: traducir(item.categoria) }))
    };
}

function aplicarIdioma() {
    if (!ingles) return;
    document.documentElement.lang = "en";
    const enlace = document.getElementById("idioma");
    enlace.textContent = "ES";
    enlace.href = "?lang=es";
    enlace.lang = "es";
    enlace.setAttribute("aria-label", "Ver en español");
    document.getElementById("menu-toggle").setAttribute("aria-label", "Open menu");
    document.getElementById("cv-contacto").href = "cv-en.html";
    document.querySelector(".marca").setAttribute("aria-label", "Ursula Lazzaro · Home");
    document.getElementById("cv-link").href = "cv-en.html";
    document.querySelector(".barra-nav").setAttribute("aria-label", "Main navigation");
    document.querySelector(".acceso-login").setAttribute("aria-label", "Login · Private access");
    for (const nodo of document.querySelectorAll("nav a, .hero-saludo, .hero-acciones a, .salto-contenido, main h2, .contact-form label, .contact-form button, .contact-privacy, .footer-links a, .section-intro, .contact-info > p, .contact-aside > p, .contact-aside > h3, .contact-aside > a, .footer p, .volver-arriba")) {
        for (const hijo of nodo.childNodes) {
            if (hijo.nodeType === Node.TEXT_NODE) {
                const valor = hijo.textContent.trim();
                if (etiquetas[valor]) hijo.textContent = hijo.textContent.replace(valor, etiquetas[valor]);
            }
        }
    }
    const carrera = document.querySelector(".formacion");
    if (carrera) carrera.lastChild.textContent = " · Information Systems Engineering";
}
