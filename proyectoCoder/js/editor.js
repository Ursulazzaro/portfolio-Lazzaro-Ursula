const MAX_IMAGEN = 120000; // caracteres ASCII de la imagen codificada
const MAX_CONTENIDO = 850000; // margen respecto del límite de Firestore
function imagenValida(valor) {
    return !valor || (typeof valor==="string" && (/^img\/[\w.-]+$/.test(valor) || (valor.length<=MAX_IMAGEN && /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(valor))));
}
function tamContenido(valor) { return new TextEncoder().encode(JSON.stringify(valor)).length; }
async function optimizarImagen(file) {
    if(!["image/jpeg","image/png","image/webp"].includes(file.type)) throw Error("Elegí una imagen JPG, PNG o WEBP.");
    if(file.size>15*1024*1024) throw Error("La imagen original no puede superar 15 MB.");
    const url=URL.createObjectURL(file);
    try {
        const imagen=new Image();
        imagen.src=url;
        await imagen.decode();
        if(!imagen.naturalWidth||!imagen.naturalHeight) throw Error("La imagen no es válida.");
        const canvas=document.createElement("canvas");
        const ctx=canvas.getContext("2d");
        if(!ctx) throw Error("No se pudo preparar la imagen.");
        for(const lado of [1400,1200,1000,800,640,480,320]){
            const escala=Math.min(1,lado/Math.max(imagen.naturalWidth,imagen.naturalHeight));
            canvas.width=Math.max(1,Math.round(imagen.naturalWidth*escala));
            canvas.height=Math.max(1,Math.round(imagen.naturalHeight*escala));
            ctx.drawImage(imagen,0,0,canvas.width,canvas.height);
            for(const calidad of [.86,.75,.64,.5]){
                let dato=canvas.toDataURL("image/webp",calidad);
                if(!dato.startsWith("data:image/webp;")) dato=canvas.toDataURL("image/jpeg",calidad);
                if(imagenValida(dato)&&dato.length<=MAX_IMAGEN) return dato;
            }
        }
        throw Error("No se pudo reducir la imagen. Probá con una imagen más pequeña.");
    }finally{URL.revokeObjectURL(url);}
}
const copia=v=>JSON.parse(JSON.stringify(v));
const $=id=>document.getElementById(id);
const campos={
perfil:[["nombre","Nombre"],["titulo","Título (ES)"],["tituloEn","Título (EN)"],["frase","Frase (ES)"],["fraseEn","Frase (EN)"],["sobreMi","Sobre mí (ES)"],["sobreMiEn","Sobre mí (EN)"],["fotoPerfil","Foto de perfil"]],
contacto:[["email","Correo"],["github","GitHub"],["linkedin","LinkedIn"],["contactoEndpoint","Endpoint de Formspree"]],
experiencia:[["titulo","Título"],["fecha","Fecha"],["categoria","Categoría"],["descripcion","Descripción (ES)"],["descripcionEn","Descripción (EN)"],["imagen","Imagen"],["link","Enlace"]],
proyectos:[["titulo","Título"],["fecha","Fecha"],["categoria","Tecnologías"],["descripcion","Descripción (ES)"],["descripcionEn","Descripción (EN)"],["imagen","Imagen"],["link","Repositorio"],["detalle","Detalle (ES)"],["detalleEn","Detalle (EN)"]],
tecnologias:[["nombre","Tecnología"],["icono","Clase de icono"],["categoria","Categoría"]],
formacion:[["titulo","Institución"],["descripcion","Descripción (ES)"],["en","Descripción (EN)"]]};
function nodo(tag,t="",c=""){const e=document.createElement(tag);if(t)e.textContent=t;if(c)e.className=c;return e;}
function boton(t,fn){const b=nodo("button",t,"boton boton-secundario");b.type="button";b.addEventListener("click",fn);return b;}
export function iniciarEditor(inicial,acciones){
let base=copia(inicial),datos=copia(inicial),seccion="perfil",habilitado=false,guardando=false,procesando=0,generacion=0;
const form=$("editor-form"),estado=$("editor-status"),guardar=$("guardar-publico"),sucio=()=>JSON.stringify(base)!==JSON.stringify(datos);
const guardarDesdeImagen = new Set();
function actualizar(m){for(const k of ["experiencia","proyectos","tecnologias","formacion"])$("total-"+k).textContent=(datos[k]||[]).length;guardar.disabled=!habilitado||guardando||procesando>0||!sucio();for(const b of guardarDesdeImagen){if(!b.isConnected){guardarDesdeImagen.delete(b);continue;}b.disabled=guardar.disabled;}$("restaurar").disabled=guardando||!sucio();estado.textContent=m||(procesando?"Preparando imagen…":!habilitado?"Guardado bloqueado: comprobá el estado de la base de datos arriba.":sucio()?"Cambios sin guardar.":"Sin cambios pendientes.");}
function selectorImagen(obj,k,t){
    const bloque=nodo("div","","editor-imagen field-wide");
    const label=nodo("label",t);
    const input=nodo("input");
    input.type="file";input.accept="image/jpeg,image/png,image/webp";
    label.append(input);
    const vista=nodo("img");vista.alt="Vista previa de "+t.toLowerCase();
    const vacio=nodo("p","No hay una imagen seleccionada.","imagen-vacia");
    const info=nodo("p","JPG, PNG o WEBP · Hasta 15 MB · Compresión automática","imagen-ayuda");
    info.setAttribute("aria-live","polite");
    const quitar=boton("Quitar imagen",()=>{obj[k]="";input.value="";mostrar();actualizar();});
    const publicar=boton("Guardar cambios",()=>guardar.click());publicar.className="boton";guardarDesdeImagen.add(publicar);
    const aviso=nodo("p","","imagen-ayuda imagen-resultado");aviso.setAttribute("role","status");
    function mostrar(){
        const valor=obj[k]||"";
        const hay=Boolean(valor&&imagenValida(valor));
        vista.hidden=!hay;vacio.hidden=hay;quitar.hidden=!hay;
        if(hay)vista.src=valor;else vista.removeAttribute("src");
    }
    vista.addEventListener("error",()=>{vista.hidden=true;vacio.hidden=false;vacio.textContent="No se pudo mostrar esta imagen. Podés reemplazarla.";});
    input.addEventListener("change",async()=>{
        const file=input.files?.[0];if(!file)return;
        const turno=generacion;
        procesando++;input.disabled=true;quitar.disabled=true;actualizar("Optimizando imagen…");
        try{
            const dato=await optimizarImagen(file);
            if(turno!==generacion)return;
            const anterior=obj[k];obj[k]=dato;
            if(tamContenido(datos)>MAX_CONTENIDO){obj[k]=anterior;throw Error("El contenido supera el espacio disponible. Quitá otra imagen o elegí una más pequeña.");}
            mostrar();info.textContent="Imagen seleccionada · "+file.name;aviso.textContent="Todavía no publicada. Presioná Guardar cambios.";
        }catch(e){if(turno===generacion){info.textContent=e.message;aviso.textContent="La imagen no se modificó.";}}
        finally{procesando--;input.disabled=false;quitar.disabled=false;input.value="";actualizar();}
    });
    const fila=nodo("div","","editor-actions");fila.append(quitar,publicar);bloque.append(label,vista,vacio,info,aviso,fila);mostrar();
    return bloque;
}
function camposDe(obj,def){const g=nodo("div","","editor-fields");for(const [k,t] of def){if(k==="imagen"||k==="fotoPerfil"){g.append(selectorImagen(obj,k,t));continue;}const largo=/descripcion|sobreMi|detalle|^en$/.test(k),l=nodo("label",t,largo?"field-wide":""),i=nodo(largo?"textarea":"input");i.value=obj[k]??"";i.maxLength=largo?6000:500;if(largo)i.rows=3;if(k==="email")i.type="email";if(["github","linkedin","link","contactoEndpoint"].includes(k))i.type="url";i.addEventListener("input",()=>{obj[k]=i.value;actualizar();});l.append(i);g.append(l);}return g;}
function dibujar(){form.replaceChildren();for(const b of document.querySelectorAll("[data-seccion]"))b.setAttribute("aria-pressed",String(b.dataset.seccion===seccion));const f=nodo("fieldset");f.append(nodo("legend",document.querySelector('[data-seccion="'+seccion+'"]').textContent));if(["perfil","contacto"].includes(seccion)){if(seccion==="contacto"){const ayuda=nodo("div","","editor-item");ayuda.append(nodo("p",/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(datos.contactoEndpoint||"")?"Endpoint configurado. Probá un envío desde el portfolio público. Si dejás el campo vacío, se utilizará el formulario predeterminado del sitio.":"Para recibir mensajes automáticamente, creá un formulario en Formspree, verificá tu correo y copiá el enlace de Integration."));const a=nodo("a","Abrir Formspree ↗");a.href="https://formspree.io/";a.target="_blank";a.rel="noopener noreferrer";ayuda.append(a);f.append(ayuda);}f.append(camposDe(datos,campos[seccion]));}else{const arr=datos[seccion]||(datos[seccion]=[]);arr.forEach((it,i)=>{const d=nodo("details","","editor-item");d.open=i===0;d.append(nodo("summary",it.titulo||it.nombre||"Nuevo elemento"),camposDe(it,campos[seccion]));const acciones=nodo("div","","editor-actions");const mover=delta=>{const j=i+delta;if(j>=0&&j<arr.length){[arr[i],arr[j]]=[arr[j],arr[i]];dibujar();}};const up=boton("↑ Subir",()=>mover(-1)),down=boton("↓ Bajar",()=>mover(1));up.disabled=i===0;down.disabled=i===arr.length-1;acciones.append(up,down,boton("Eliminar",()=>{if(confirm("¿Eliminar este elemento del borrador?")){arr.splice(i,1);dibujar();}}));d.append(acciones);f.append(d);});f.append(boton("+ Agregar",()=>{const it={id:Date.now()};for(const [k] of campos[seccion])it[k]="";arr.unshift(it);dibujar();}));}form.append(f);actualizar();}
function validar(){if(!datos.nombre?.trim()||!datos.titulo?.trim())throw Error("Completá nombre y título.");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email||""))throw Error("Correo de contacto inválido.");if(datos.contactoEndpoint&&!/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(datos.contactoEndpoint))throw Error("Endpoint de Formspree inválido.");const url=v=>!v||/^https?:\/\//i.test(v)&&(()=>{try{return !!new URL(v).hostname;}catch{return false;}})();const img=imagenValida;if(!url(datos.github)||!url(datos.linkedin)||!img(datos.fotoPerfil))throw Error("Revisá enlaces o imagen de perfil.");for(const k of ["experiencia","proyectos","tecnologias","formacion"])for(const it of datos[k]||[]){if(!(it.titulo||it.nombre||"").trim()||!url(it.link)||!img(it.imagen))throw Error("Revisá títulos, enlaces e imágenes de "+k+".");}if(tamContenido(datos)>MAX_CONTENIDO)throw Error("El contenido supera el espacio disponible. Reducí o quitá alguna imagen.");return copia(datos);}
for(const b of document.querySelectorAll("[data-seccion]"))b.addEventListener("click",()=>{seccion=b.dataset.seccion;dibujar();});
form.addEventListener("submit",e=>e.preventDefault());
guardar.addEventListener("click",async()=>{
    if(!habilitado||!acciones.autorizado()||guardando||procesando)return;
    if(!sucio())return;
    let resultado="";
    try{
        const d=validar();
        if(!confirm("¿Publicar todos los cambios del portfolio?"))return;
        guardando=true;actualizar("Guardando en Firebase…");
        await acciones.guardar(d);
        base=copia(d);resultado="Cambios publicados correctamente.";
    }catch(e){
        console.warn("Guardado del portfolio:",e.code||e.message);
        resultado=e.code==="permission-denied"?"Firebase no permite guardar. Publicá las reglas de firestore.rules en Firebase Console. Tu borrador sigue disponible.":e.code==="resource-exhausted"?"Firebase alcanzó un límite. Tu borrador sigue disponible.":e.code==="unavailable"?"Firebase no está disponible. Reintentá. Tu borrador sigue disponible.":"No se pudo guardar: "+e.message;
    }finally{
        guardando=false;actualizar(resultado);
        for(const a of form.querySelectorAll(".imagen-resultado"))a.textContent=resultado;
    }
});
$("restaurar").addEventListener("click",()=>{if(confirm("¿Descartar el borrador?")){generacion++;datos=copia(base);dibujar();}});
const archivo=()=> "const datosPorDefecto = "+JSON.stringify(datos,null,4)+";\n";
$("copiar").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(archivo());actualizar("Respaldo copiado.");}catch{actualizar("No se pudo copiar. Usá Descargar archivo.");}});
$("descargar").addEventListener("click",()=>{const u=URL.createObjectURL(new Blob([archivo()],{type:"text/javascript"}));const a=nodo("a");a.href=u;a.download="contenido.js";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);});
window.addEventListener("beforeunload",e=>{if(sucio()){e.preventDefault();e.returnValue="";}});
dibujar();return {sucio,habilitar:v=>{habilitado=v;actualizar();},cargar:d=>{generacion++;base=copia(d);datos=copia(d);dibujar();}};
}
