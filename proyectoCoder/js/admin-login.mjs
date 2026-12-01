import { configurado, iniciarAuth, leerContenido, guardarContenido } from "./firebase-service.mjs";

const login = document.getElementById("login-admin");
const panel = document.getElementById("panel-admin");
const formulario = document.getElementById("form-login");
const estado = document.getElementById("login-status");
const ingresar = document.getElementById("ingresar");
let sesion;
let editorCargado = false;
let revision = 0;

function bloquear(mensaje) {
    panel.hidden = true;
    login.hidden = false;
    estado.textContent = mensaje;
}

if (!configurado()) {
    bloquear("El acceso privado todavía requiere configurar Firebase. No hay acceso de demostración.");
    ingresar.disabled = true;
} else {
    try {
        sesion = await iniciarAuth();
        ingresar.disabled = false;
        sesion.authSdk.onAuthStateChanged(sesion.auth, async usuario => {
            const turno = ++revision;
            if (!usuario) {
                bloquear("Ingresá con tu cuenta de administración.");
                return;
            }
            if (!sesion.autorizado(usuario)) {
                await sesion.authSdk.signOut(sesion.auth);
                bloquear("Esta cuenta no tiene permisos de administración.");
                return;
            }
            bloquear("Cargando contenido...");
            try {
                const contenido = await leerContenido();
                if (turno !== revision || !sesion.autorizado(sesion.auth.currentUser)) return;
                window.portfolioAdmin = {
                    contenido: contenido || datosPorDefecto,
                    guardar: datos => guardarContenido(datos, sesion),
                    autorizado: () => sesion.autorizado(sesion.auth.currentUser)
                };
                if (!editorCargado) {
                    await new Promise((resolve,reject) => {
                        const script = document.createElement("script");
                        script.src = "js/editor.js";
                        script.onload = resolve;
                        script.onerror = reject;
                        document.body.append(script);
                    });
                    editorCargado = true;
                }
                if (turno !== revision || !sesion.autorizado(sesion.auth.currentUser)) return;
                document.getElementById("cuenta-admin").textContent = usuario.email || "Administradora";
                formulario.reset();
                login.hidden = true;
                panel.hidden = false;
            } catch {
                bloquear("No se pudo cargar el panel. Revisá la conexión y las reglas de Firestore.");
            }
        });
    } catch {
        bloquear("No se pudo conectar con el servicio de autenticación.");
        ingresar.disabled = true;
    }
}
formulario.addEventListener("submit", async event => {
    event.preventDefault();
    if (!sesion) return;
    ingresar.disabled = true;
    estado.textContent = "Verificando acceso...";
    try {
        const resultado = await sesion.authSdk.signInWithEmailAndPassword(sesion.auth, document.getElementById("correo-admin").value.trim(), document.getElementById("clave-admin").value);
        if (!sesion.autorizado(resultado.user)) {
            await sesion.authSdk.signOut(sesion.auth);
            bloquear("Esta cuenta no tiene permisos de administración.");
        }
    } catch {
        bloquear("No se pudo iniciar sesión. Revisá los datos e intentá nuevamente.");
    } finally {
        document.getElementById("clave-admin").value = "";
        ingresar.disabled = false;
    }
});
document.getElementById("cerrar-sesion").addEventListener("click", async () => {
    bloquear("Cerrando sesión...");
    try {
        await sesion.authSdk.signOut(sesion.auth);
        location.reload();
    } catch {
        bloquear("No se pudo cerrar la sesión. Intentá nuevamente.");
        document.getElementById("reintentar-salida").hidden = false;
    }
});
document.getElementById("reintentar-salida").addEventListener("click", () => document.getElementById("cerrar-sesion").click());
