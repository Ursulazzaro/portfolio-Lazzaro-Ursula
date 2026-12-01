let basePublicada = JSON.parse(JSON.stringify(window.portfolioAdmin.contenido));
let borrador = JSON.parse(JSON.stringify(basePublicada));
const editor = document.getElementById("editor-form");
const estado = document.getElementById("editor-status");
const camposPerfil = [["nombre","Nombre"],["titulo","Título profesional"],["frase","Frase"],["sobreMi","Sobre mí"],["fotoPerfil","Ruta de foto"],["email","Correo"],["github","GitHub"],["linkedin","LinkedIn"],["contactoEndpoint","Endpoint de Formspree"]];
const camposItem = [["titulo","Título"],["fecha","Fecha"],["descripcion","Descripción"],["imagen","Ruta de imagen"],["link","Enlace"],["categoria","Categoría o tecnologías"]];
const camposTecnologia = [["nombre","Nombre"],["icono","Clase de icono"],["categoria","Categoría"]];
function crear(tag, texto, clase) {
    const nodo = document.createElement(tag);
    if (texto) nodo.textContent = texto;
    if (clase) nodo.className = clase;
    return nodo;
}
function campo(objeto, clave, titulo) {
    const label = crear("label", titulo);
    const input = crear(["sobreMi","descripcion"].includes(clave) ? "textarea" : "input");
    if (input.tagName === "TEXTAREA") input.rows = 3;
    input.value = objeto[clave] || "";
    input.addEventListener("input", () => { objeto[clave] = input.value; estado.textContent = "Borrador modificado. Todavía no publicado."; });
    label.append(input);
    return label;
}
function dibujar() {
    editor.replaceChildren();
    const perfil = crear("fieldset");
    perfil.append(crear("legend", "Perfil y contacto"));
    for (const [clave, titulo] of camposPerfil) perfil.append(campo(borrador, clave, titulo));
    editor.append(perfil);
    for (const [clave, titulo, campos] of [["experiencia","Experiencia",camposItem],["proyectos","Proyectos",camposItem],["tecnologias","Tecnologías",camposTecnologia]]) {
        const bloque = crear("fieldset");
        bloque.append(crear("legend",titulo));
        borrador[clave].forEach((item, i) => {
            const tarjeta = crear("div", "", "editor-item");
            tarjeta.append(crear("h3",item.titulo || item.nombre || "Nuevo elemento"));
            for (const [campoClave, etiqueta] of campos) tarjeta.append(campo(item,campoClave,etiqueta));
            const quitar = crear("button","Quitar","boton boton-secundario");
            quitar.type = "button";
            quitar.addEventListener("click",()=> { if (confirm("¿Quitar este elemento del borrador?")) { borrador[clave].splice(i,1); dibujar(); estado.textContent = "Borrador modificado."; } });
            tarjeta.append(quitar);
            bloque.append(tarjeta);
        });
        const agregar = crear("button","Agregar elemento","boton boton-secundario");
        agregar.type = "button";
        agregar.addEventListener("click",()=> {const nuevo = {id: Date.now()}; for (const [campoClave] of campos) nuevo[campoClave] = ""; borrador[clave].push(nuevo); dibujar();});
        bloque.append(agregar);
        editor.append(bloque);
    }
}
function archivo() {
    if (borrador.contactoEndpoint && !/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(borrador.contactoEndpoint)) throw new Error("El endpoint debe tener el formato https://formspree.io/f/ID");
    return "const datosPorDefecto = " + JSON.stringify(borrador,null,4) + ";\n";
}
document.getElementById("copiar").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(archivo()); estado.textContent = "Copia de respaldo generada."; }
    catch(error) { estado.textContent = "No se pudo copiar: " + error.message; }
});
document.getElementById("descargar").addEventListener("click", () => {
    try { const url = URL.createObjectURL(new Blob([archivo()],{type:"text/javascript"})); const link = crear("a"); link.href=url;link.download="contenido.js";link.click();URL.revokeObjectURL(url);estado.textContent="Copia de respaldo descargada."; }
    catch(error) { estado.textContent=error.message; }
});
document.getElementById("restaurar").addEventListener("click",()=>{if(confirm("¿Descartar todos los cambios del borrador?")){borrador=JSON.parse(JSON.stringify(basePublicada));dibujar();estado.textContent="Borrador restaurado."; }});
editor.addEventListener("submit",event=>event.preventDefault());
dibujar();

document.getElementById("guardar-publico").addEventListener("click", async () => {
    const boton = document.getElementById("guardar-publico");
    if (!window.portfolioAdmin.autorizado()) { estado.textContent = "La sesión no es válida."; return; }
    if (!confirm("¿Guardar los cambios en el portfolio público?")) return;
    boton.disabled = true;
    try {
        archivo();
        const copia = JSON.parse(JSON.stringify(borrador));
        await window.portfolioAdmin.guardar(copia);
        basePublicada = copia;
        estado.textContent = "Cambios guardados. Actualizá la página pública para verlos.";
    } catch (error) {
        estado.textContent = "No se pudieron guardar los cambios. " + error.message;
    } finally {
        boton.disabled = false;
    }
});
