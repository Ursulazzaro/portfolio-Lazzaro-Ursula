const formulario = document.getElementById("contact-form");
const enviar = document.getElementById("contact-submit");
const estadoContacto = document.getElementById("contact-status");
const privacidad = formulario.querySelector(".contact-privacy");
// Los documentos publicados antes de configurar Formspree pueden tener el campo vacío.
const esEndpoint = valor => typeof valor === "string" && /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(valor.trim());
const endpoint = [datos.contactoEndpoint, formulario.getAttribute("action"), "https://formspree.io/f/xeagyqwn"].find(esEndpoint).trim();
const endpointValido = esEndpoint(endpoint);
const correo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email||"") ? datos.email : "";
const local = (es,en) => ingles ? en : es;
function mensajeContacto(es,en,tipo=""){estadoContacto.textContent=local(es,en);estadoContacto.dataset.state=tipo;}
for(const [id,es,en] of [["contact-name","Tu nombre","Your name"],["contact-email","nombre@correo.com","name@email.com"],["contact-subject","¿Sobre qué querés conversar?","What would you like to discuss?"],["contact-message","Contame un poco más…","Tell me a little more…"]]) document.getElementById(id).placeholder=local(es,en);
if(endpointValido){
    formulario.action=endpoint;
    enviar.disabled=false;
    enviar.textContent=local("Enviar mensaje","Send message");
    privacidad.textContent=local("Tu mensaje se procesa mediante Formspree para poder responderte.","Your message is processed by Formspree so I can reply.");
}else{
    enviar.disabled=!correo;
    enviar.textContent=local("Abrir en mi correo ↗","Open in my email ↗");
    privacidad.textContent=local("Se abrirá tu aplicación de correo con el mensaje preparado. Vos confirmás el envío.","Your email app opens with the message ready. You confirm the send.");
    if(!correo) mensajeContacto("Por ahora, contactame por LinkedIn.","For now, please contact me on LinkedIn.");
}
formulario.addEventListener("submit",async event=>{
    event.preventDefault();
    if(!formulario.reportValidity())return;
    const campos=new FormData(formulario);
    if(campos.get("_gotcha"))return;
    if(!endpointValido){
        if(!correo)return;
        const asunto=String(campos.get("subject")||"").replace(/[\r\n]/g," ");
        const cuerpo=local("Nombre: ","Name: ")+campos.get("name")+"\n"+local("Correo: ","Email: ")+campos.get("email")+"\n\n"+campos.get("message");
        location.href="mailto:"+correo+"?subject="+encodeURIComponent(asunto)+"&body="+encodeURIComponent(cuerpo);
        mensajeContacto("Confirmá el envío desde tu aplicación de correo.","Confirm the send in your email application.");
        return;
    }
    enviar.disabled=true;
    enviar.textContent=local("Enviando…","Sending…");
    mensajeContacto("Enviando mensaje…","Sending message…");
    const controlador=new AbortController();
    const timeout=setTimeout(()=>controlador.abort(),15000);
    try{
        const respuesta=await fetch(endpoint,{method:"POST",body:campos,headers:{"Accept":"application/json"},signal:controlador.signal});
        if(!respuesta.ok){
            mensajeContacto(respuesta.status===429?"Se alcanzó el límite de envíos. Escribime por correo.":"No se pudo enviar. Revisá los datos o escribime por correo.",respuesta.status===429?"The submission limit was reached. Please email me.":"Unable to send. Check your details or email me.","error");
            return;
        }
        formulario.reset();
        mensajeContacto("¡Gracias por escribirme! Tu mensaje fue recibido por el servicio.","Thank you! Your message was received by the service.","success");
    }catch{
        mensajeContacto("No pude confirmar el envío. Podés contactarme por correo.","Delivery could not be confirmed. You can email me directly.","error");
    }finally{
        clearTimeout(timeout);enviar.disabled=false;enviar.textContent=local("Enviar mensaje","Send message");
    }
});
