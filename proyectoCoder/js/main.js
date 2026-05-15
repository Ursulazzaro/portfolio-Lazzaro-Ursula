const datos = obtenerDatos();
const volverAdmin = document.getElementById("volverAdmin");

document.getElementById("titulo").textContent = datos.titulo;
document.getElementById("frase").textContent = datos.frase;
document.getElementById("sobreMi").textContent = datos.sobreMi;
document.getElementById("email").textContent = datos.email;

const fotoSobreMi = document.querySelector(".foto-circular");

if (fotoSobreMi) {
    fotoSobreMi.src = datos.fotoPerfil;
    fotoSobreMi.onerror = () => {
        fotoSobreMi.src = "img/Fondo.png";
    };
}

document.getElementById("githubHero").href = datos.github;
document.getElementById("linkedinHero").href = datos.linkedin;
document.getElementById("emailFooter").href = `mailto:${datos.email}`;
document.getElementById("githubFooter").href = datos.github;
document.getElementById("linkedinFooter").href = datos.linkedin;

const experienciaLista = document.getElementById("experiencia-lista");
const proyectosLista = document.getElementById("proyectos-lista");
const tecnologiasLista = document.getElementById("tecnologias-lista");

datos.experiencia.forEach(item => {
    experienciaLista.innerHTML += `
        <article class="card card-con-imagen premium-card">
            <div class="card-image-wrapper">
                <img src="${item.imagen}" alt="${item.titulo}" onerror="this.src='img/Fondo.png'">
            </div>

            <div class="card-body">
                <span class="card-badge">${item.categoria || "Experiencia"}</span>

                <div class="card-top">
                    <h3>${item.titulo}</h3>
                    <span>${item.fecha}</span>
                </div>

                <p>${item.descripcion}</p>

                ${
                    item.link
                    ? `
                        <a href="${item.link}" target="_blank" class="card-link">
                            <i class="fa-solid fa-arrow-up-right-from-square"></i>
                            Ver empresa
                        </a>
                    `
                    : ""
                }
            </div>
        </article>
    `;
});

datos.proyectos.forEach(proyecto => {
    proyectosLista.innerHTML += `
        <article class="card proyecto-card-img premium-card">
            <div class="card-image-wrapper">
                <img src="${proyecto.imagen}" alt="${proyecto.titulo}" onerror="this.src='img/Fondo.png'">
            </div>

            <div class="card-body">
                <span class="card-badge">${proyecto.categoria || "Proyecto"}</span>

                <div class="card-top">
                    <h3>${proyecto.titulo}</h3>
                    <span>${proyecto.fecha}</span>
                </div>

                <p>${proyecto.descripcion}</p>

                ${
                    proyecto.link
                    ? `
                        <a href="${proyecto.link}" target="_blank" class="card-link">
                            <i class="fa-solid fa-arrow-up-right-from-square"></i>
                            Ver proyecto
                        </a>
                    `
                    : ""
                }
            </div>
        </article>
    `;
});

datos.tecnologias.forEach(tecnologia => {
    tecnologiasLista.innerHTML += `
        <article class="skill-card">
            <div class="skill-icon">
                <i class="${tecnologia.icono}"></i>
            </div>

            <span>${tecnologia.nombre}</span>
            <small>${tecnologia.categoria || "Tecnología"}</small>
        </article>
    `;
});

if (volverAdmin && localStorage.getItem("adminLogueado") === "true") {
    volverAdmin.classList.remove("oculto");
}