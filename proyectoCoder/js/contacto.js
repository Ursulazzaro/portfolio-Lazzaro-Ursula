const formulario = document.getElementById("contact-form");
const enviar = document.getElementById("contact-submit");
const estadoContacto = document.getElementById("contact-status");
const endpoint = datosPorDefecto.contactoEndpoint || "";
const endpointValido = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
function mensajeContacto(es, en) { estadoContacto.textContent = ingles ? en : es; }
if (endpointValido) {
    formulario.action = endpoint;
    enviar.disabled = false;
    mensajeContacto("", "");
} else {
    mensajeContacto("Envío automático pendiente de configuración. Podés escribirme por correo.", "Automatic delivery is not configured yet. You can email me directly.");
}
formulario.addEventListener("submit", async event => {
    event.preventDefault();
    if (!endpointValido || !formulario.reportValidity()) return;
    enviar.disabled = true;
    mensajeContacto("Enviando mensaje…", "Sending message…");
    try {
        const respuesta = await fetch(endpoint, {method: "POST", body: new FormData(formulario), headers: {"Accept": "application/json"}});
        if (!respuesta.ok) throw new Error("No se pudo enviar");
        formulario.reset();
        mensajeContacto("¡Gracias! Tu mensaje fue recibido.", "Thank you! Your message was received.");
    } catch {
        mensajeContacto("No se pudo enviar. Intentá nuevamente o escribime por correo.", "Unable to send. Try again or contact me by email.");
    } finally {
        enviar.disabled = false;
    }
});
