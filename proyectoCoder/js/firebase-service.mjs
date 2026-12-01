import { firebaseConfig, adminUid } from "./firebase-config.mjs";

const sdk = "https://www.gstatic.com/firebasejs/12.11.0/";
let conexion;
export function configurado() {
    return Boolean(firebaseConfig?.apiKey && firebaseConfig?.projectId && firebaseConfig?.appId && adminUid);
}

async function conectar() {
    if (!configurado()) throw new Error("Firebase no está configurado.");
    if (!conexion) {
        conexion = (async () => {
            const [appSdk, dbSdk] = await Promise.all([import(sdk + "firebase-app.js"), import(sdk + "firebase-firestore.js")]);
            const app = appSdk.getApps().length ? appSdk.getApp() : appSdk.initializeApp(firebaseConfig);
            const db = dbSdk.getFirestore(app);
            return { app, dbSdk, documento: dbSdk.doc(db, "portfolio", "publico") };
        })();
    }
    return conexion;
}

export async function leerContenido() {
    const {dbSdk, documento} = await conectar();
    const resultado = await dbSdk.getDoc(documento);
    return resultado.exists() ? resultado.data().contenido : null;
}

export async function iniciarAuth() {
    const [{app}, authSdk] = await Promise.all([conectar(), import(sdk + "firebase-auth.js")]);
    const auth = authSdk.getAuth(app);
    await authSdk.setPersistence(auth, authSdk.browserSessionPersistence);
    return {auth, authSdk, autorizado: usuario => Boolean(usuario && usuario.uid === adminUid)};
}

export async function guardarContenido(contenido, sesion) {
    if (!sesion.autorizado(sesion.auth.currentUser)) throw new Error("Acceso no autorizado.");
    const {dbSdk, documento} = await conectar();
    await dbSdk.setDoc(documento, {contenido, actualizado: dbSdk.serverTimestamp()});
}
