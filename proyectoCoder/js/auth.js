const MAX_INTENTOS = 5;
const BLOQUEO_MINUTOS = 2;

/* ================= LOGIN ================= */

function login() {

    const usuarioIngresado =
        document.getElementById("usuario")
        .value
        .trim();

    const passwordIngresada =
        document.getElementById("password")
        .value
        .trim();

    const mensaje =
        document.getElementById("mensajeLogin");

    const botonLogin =
        document.querySelector(".login-btn");

    const credenciales =
        obtenerCredenciales();

    /* ================= VALIDAR BLOQUEO ================= */

    const bloqueoActivo =
        validarBloqueo();

    if (bloqueoActivo) {

        mostrarMensaje(
            mensaje,
            "Demasiados intentos. Esperá unos minutos.",
            "error"
        );

        return;
    }

    /* ================= VALIDACIONES ================= */

    if (
        usuarioIngresado === "" ||
        passwordIngresada === ""
    ) {

        mostrarMensaje(
            mensaje,
            "Completá usuario y contraseña.",
            "error"
        );

        shakeLogin();

        return;
    }

    /* ================= LOADING ================= */

    botonLogin.disabled = true;

    botonLogin.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        Verificando...
    `;

    setTimeout(() => {

        if (
            usuarioIngresado === credenciales.usuario &&
            passwordIngresada === credenciales.password
        ) {

            localStorage.setItem(
                "adminLogueado",
                "true"
            );

            localStorage.removeItem(
                "loginIntentos"
            );

            mostrarMensaje(
                mensaje,
                "Ingreso correcto. Redirigiendo...",
                "ok"
            );

            botonLogin.innerHTML = `
                <i class="fa-solid fa-check"></i>
                Acceso concedido
            `;

            setTimeout(() => {

                window.location.href =
                    "admin-home.html";

            }, 900);

        } else {

            registrarIntento();

            mostrarMensaje(
                mensaje,
                "Usuario o contraseña incorrectos.",
                "error"
            );

            botonLogin.disabled = false;

            botonLogin.innerHTML = `
                <i class="fa-solid fa-right-to-bracket"></i>
                Ingresar al panel
            `;

            shakeLogin();
        }

    }, 900);
}

/* ================= ENTER ================= */

document.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        login();
    }
});

/* ================= MENSAJES ================= */

function mostrarMensaje(
    elemento,
    texto,
    tipo
) {

    elemento.textContent = texto;

    elemento.className =
        `mensaje ${tipo}`;

    elemento.style.opacity = "0";

    setTimeout(() => {
        elemento.style.opacity = "1";
    }, 50);
}

/* ================= SHAKE ================= */

function shakeLogin() {

    const card =
        document.querySelector(
            ".admin-login-card"
        );

    card.classList.remove("shake");

    void card.offsetWidth;

    card.classList.add("shake");
}

/* ================= INTENTOS ================= */

function registrarIntento() {

    const intentos =
        JSON.parse(
            localStorage.getItem(
                "loginIntentos"
            )
        ) || {
            cantidad: 0,
            tiempo: null
        };

    intentos.cantidad++;

    if (
        intentos.cantidad >= MAX_INTENTOS
    ) {

        intentos.tiempo =
            Date.now();
    }

    localStorage.setItem(
        "loginIntentos",
        JSON.stringify(intentos)
    );
}

/* ================= BLOQUEO ================= */

function validarBloqueo() {

    const intentos =
        JSON.parse(
            localStorage.getItem(
                "loginIntentos"
            )
        );

    if (!intentos) {
        return false;
    }

    if (
        intentos.cantidad < MAX_INTENTOS
    ) {
        return false;
    }

    const ahora = Date.now();

    const diferencia =
        ahora - intentos.tiempo;

    const minutos =
        diferencia / 1000 / 60;

    if (
        minutos >= BLOQUEO_MINUTOS
    ) {

        localStorage.removeItem(
            "loginIntentos"
        );

        return false;
    }

    return true;
}