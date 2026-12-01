const credencialesPorDefecto = {
    usuario: "admin",
    password: "demo-local",
    claveSeguridad: "demo-local"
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
        const itemDefault = listaDefault.find(defaultItem => defaultItem.id === item.id) || {};

        return {
            id: item.id || Date.now() + index,
            titulo: item.titulo || itemDefault.titulo || "Sin título",
            fecha: item.fecha || itemDefault.fecha || "Sin fecha",
            descripcion: item.descripcion || itemDefault.descripcion || "Sin descripción",
            imagen: item.imagen ?? itemDefault.imagen ?? "",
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