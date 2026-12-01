function cargarPublico(ruta){return new Promise((resolve,reject)=>{const s=document.createElement("script");s.src=ruta;s.onload=resolve;s.onerror=reject;document.body.append(s);});}
(async()=>{try{await import("./public-bootstrap.js");}catch(e){console.warn("Se utiliza el contenido local.",e);}await cargarPublico("js/main.js");await cargarPublico("js/contacto.js");})().catch(console.error);
