import { configurado, leerContenido } from "./firebase-service.js";

function cargarScript(ruta) {
    return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = ruta;
        script.onload = resolve;
        script.onerror = reject;
        document.body.append(script);
    });
}

if (configurado()) {
    try {
        // Si Firebase no responde, se conserva la versión estática del portfolio.
        const contenido = await Promise.race([leerContenido(), new Promise(resolve => setTimeout(() => resolve(null), 5000))]);
        if (contenido && Array.isArray(contenido.experiencia) && Array.isArray(contenido.proyectos) && Array.isArray(contenido.tecnologias)) {
            window.portfolioData = contenido;
        }
    } catch (error) {
        console.warn("No se pudo cargar el contenido remoto.", error);
    }
}

