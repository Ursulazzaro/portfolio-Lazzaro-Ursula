document.getElementById("form-login").addEventListener("submit",e=>e.preventDefault());
import("./admin-login.js?v=contacto-4").catch(e=>{console.error(e);document.getElementById("login-status").textContent="No se pudo cargar el acceso. Actualizá con Ctrl + F5 o reintentá.";const b=document.getElementById("reintentar-login");b.hidden=false;b.addEventListener("click",()=>location.reload());});
