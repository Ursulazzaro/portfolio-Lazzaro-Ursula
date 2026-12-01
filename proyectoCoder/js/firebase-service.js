import { firebaseConfig, adminUid } from "./firebase-config.js";
const sdk="https://www.gstatic.com/firebasejs/12.11.0/";
let app,db,auth;
export function configurado(){return Boolean(firebaseConfig?.apiKey&&firebaseConfig?.projectId&&firebaseConfig?.appId&&adminUid);}
function obtenerApp(){if(!configurado())throw Error("Falta configurar Firebase.");return app ||= import(sdk+"firebase-app.js").then(m=>m.getApps().length?m.getApp():m.initializeApp(firebaseConfig)).catch(e=>{app=null;throw e;});}
function obtenerDb(){return db ||= Promise.all([obtenerApp(),import(sdk+"firebase-firestore.js")]).then(([a,m])=>({dbSdk:m,documento:m.doc(m.getFirestore(a),"portfolio","publico")})).catch(e=>{db=null;throw e;});}
export function iniciarAuth(){return auth ||= Promise.all([obtenerApp(),import(sdk+"firebase-auth.js")]).then(async([a,m])=>{const auth=m.getAuth(a);try{await m.setPersistence(auth,m.browserSessionPersistence);}catch{await m.setPersistence(auth,m.inMemoryPersistence);}return {auth,authSdk:m,autorizado:u=>Boolean(u&&u.uid===adminUid)};}).catch(e=>{auth=null;throw e;});}
export async function leerContenido(){const {dbSdk,documento}=await obtenerDb();const r=await dbSdk.getDocFromServer(documento);return r.exists()?r.data().contenido:null;}
export async function guardarContenido(contenido,sesion){if(!sesion.autorizado(sesion.auth.currentUser))throw Error("Acceso no autorizado.");const {dbSdk,documento}=await obtenerDb();await dbSdk.setDoc(documento,{contenido,actualizado:dbSdk.serverTimestamp()});}
