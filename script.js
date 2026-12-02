// ==========================================
// ELEMENTOS DE LA CARTA
// ==========================================

const botonLeer = document.getElementById("leerCarta");
const sobre = document.getElementById("sobre");
const pantallaClave = document.getElementById("pantallaClave");
const botonDesbloquear = document.getElementById("desbloquear");
const campoClave = document.getElementById("clave");
const mensajeError = document.getElementById("mensajeError");
const contenidoCarta = document.getElementById("contenidoCarta");

// ==========================================
// ELEMENTOS DE CONTINUAR Y SPIDER-MAN
// ==========================================

const botonContinuar = document.getElementById("continuar");
const pantallaCarta = document.getElementById("pantallaCarta");
const spiderman = document.querySelector(".spiderman-container");

// ==========================================
// MÚSICA DE LA CARTA ♡
// ==========================================

const musicaCarta = new Audio("MUSICA/carta.mp3");

musicaCarta.volume = 0.35;
musicaCarta.loop = true;
musicaCarta.preload = "auto";

function iniciarMusicaCarta() {
    if (localStorage.getItem("lilyCartaLeida") === "true") return;

    if (musicaCarta.paused) {
        musicaCarta.play().catch(() => {
            console.log("La música espera la interacción del usuario.");
        });
    }
}

function detenerMusicaCarta() {
    musicaCarta.pause();
    musicaCarta.currentTime = 0;
}

// ==========================================
// FUNCIONAMIENTO DE LA CARTA
// ==========================================

if (
    botonLeer &&
    sobre &&
    pantallaClave &&
    botonDesbloquear &&
    campoClave &&
    mensajeError &&
    contenidoCarta
) {
    iniciarMusicaCarta();

    botonLeer.addEventListener("click", function () {
        iniciarMusicaCarta();

        botonLeer.hidden = true;
        sobre.hidden = true;
        pantallaClave.hidden = false;
    });

    botonDesbloquear.addEventListener("click", function () {
        const claveIngresada = campoClave.value;

        if (claveIngresada === "180823") {
            pantallaClave.hidden = true;
            contenidoCarta.hidden = false;
        } else {
            mensajeError.textContent =
                "Ups... esa no es la fecha correcta ♡";

            campoClave.value = "";
            campoClave.focus();
        }
    });
}

// ==========================================
// CONFIGURAR EMAILJS
// ==========================================

if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: "E4EUMW4h3Q7bqI7CS"
    });
} else {
    console.log("EmailJS no está disponible en esta página.");
}

// ==========================================
// FRASES DE SPIDER-MAN
// ==========================================

const frasesSpiderman = [
    "¡¡¿A DONDE TAN PRECIOSA HEEE...?!!❤️",
    "Busca bien amorcito. 🕷️",
    "Hay cosas escondida shhhhhhhhhhhhhh. 💗",
    "¡Hey, preciosa! Si me regalas algunos chapes. 🕸️",
    "Tengo una misión especial: sacarte una sonrisa. ❤️",
    "Amore te apuesto a un beso que me beses 🥰",
    "Desde aquí arriba puedo confirmar que eres preciosa. 💕",
    "¡Misión del día! Recordarte lo mucho que te quieren. ❤️",
    "Para que te recuerdes de mi 🕷️",
    "Amo mi vida, porque mi vida eres tú ❤️"
];

let indiceFrase = 0;
let cicloSpiderman = null;

function mostrarSpiderman() {
    const burbuja = document.querySelector(".burbuja-spiderman");

    if (!spiderman || !burbuja) return;

    clearTimeout(cicloSpiderman);

    burbuja.textContent = "";

    if (indiceFrase === 1) {
        burbuja.appendChild(
            document.createTextNode("Busca bien ")
        );

        const palabraSecreta09 = document.createElement("span");

        palabraSecreta09.className = "palabra-secreta-09";
        palabraSecreta09.textContent = "amorcito";

        palabraSecreta09.addEventListener("click", function () {
            abrirPreguntaEaster09();
        });

        burbuja.appendChild(palabraSecreta09);
        burbuja.appendChild(
            document.createTextNode(". 🕷️")
        );
    } else {
        burbuja.textContent = frasesSpiderman[indiceFrase];
    }

    indiceFrase = (indiceFrase + 1) % frasesSpiderman.length;

    const imagenSpiderman = spiderman.querySelector("img");

    if (imagenSpiderman) {
        const rutaGIF = imagenSpiderman.src;
        imagenSpiderman.src = "";
        imagenSpiderman.src = rutaGIF;
    }

    spiderman.classList.add("spiderman-visible");

    cicloSpiderman = setTimeout(function () {
        spiderman.classList.remove("spiderman-visible");

        cicloSpiderman = setTimeout(function () {
            mostrarSpiderman();
        }, 2000);

    }, 8000);
}

// ==========================================
// RECUPERAR LA PÁGINA SI LA CARTA YA FUE LEÍDA
// ==========================================

if (localStorage.getItem("lilyCartaLeida") === "true") {
    detenerMusicaCarta();

    if (pantallaCarta) {
        pantallaCarta.style.display = "none";
        pantallaCarta.hidden = true;
    }

    if (spiderman) {
        mostrarSpiderman();
    }
}

// ==========================================
// BOTÓN CONTINUAR
// ==========================================

if (botonContinuar && pantallaCarta) {
    botonContinuar.addEventListener("click", async function () {
        localStorage.setItem("lilyCartaLeida", "true");

        detenerMusicaCarta();

        if (spiderman) {
            mostrarSpiderman();
        }

        pantallaCarta.style.display = "none";
        pantallaCarta.hidden = true;

        if (
            localStorage.getItem("lilyNotificacionEnviada") === "true"
        ) {
            return;
        }

        try {
            if (typeof emailjs === "undefined") {
                throw new Error("EmailJS no está disponible.");
            }

            await emailjs.send(
                "service_t1bekgn",
                "template_hpltjni",
                {
                    fecha: new Date().toLocaleString("es-PE")
                }
            );

            localStorage.setItem(
                "lilyNotificacionEnviada",
                "true"
            );

            alert("¡Notificación enviada! ♡");

        } catch (error) {
            console.error("Error al enviar:", error);

            alert(
                "No se pudo enviar la notificación. Inténtalo nuevamente."
            );
        }
    });
}


// ==========================================
// CONTADOR REGRESIVO
// ==========================================

(function () {

    const fechaAniversario =
        new Date("2026-12-28T00:00:00-05:00").getTime();

    const contador = document.querySelector(".contador");

    if (!contador) return;

    let intervaloContador = null;

    function mostrarFinalAniversario() {

        if (intervaloContador !== null) {
            clearInterval(intervaloContador);
            intervaloContador = null;
        }

        const tituloContador =
            contador.querySelector("h2");

        const tiempoContador =
            contador.querySelector(".tiempo");

        if (tituloContador) {
            tituloContador.textContent =
                "¡Feliz tercer aniversario, mi amor! ♡";
        }

        if (tiempoContador) {
            tiempoContador.style.display = "none";
        }

        // CREAR BOTÓN PARA ENTRAR AL UNIVERSO

        let botonUniverso =
            document.getElementById("botonEntrarUniverso");

        if (!botonUniverso) {

            botonUniverso = document.createElement("button");

            botonUniverso.id = "botonEntrarUniverso";
            botonUniverso.type = "button";
            botonUniverso.textContent =
                "ENTRAR A NUESTRO UNIVERSO ♡";

            botonUniverso.style.cssText = `
                display: block;
                margin: 25px auto;
                padding: 14px 28px;
                background: #963B65;
                color: white;
                border: none;
                border-radius: 30px;
                font-size: 16px;
                font-weight: bold;
                cursor: pointer;
                box-shadow: 0 4px 12px rgba(150, 59, 101, 0.3);
                position: relative;
                z-index: 10;
            `;

            botonUniverso.addEventListener("click", function () {
                window.location.href = "universo.html";
            });

            contador.appendChild(botonUniverso);
        }

        botonUniverso.style.display = "block";
    }

    function actualizarContador() {

        const ahora = new Date().getTime();
        const diferencia = fechaAniversario - ahora;

        const elementoDias = document.getElementById("dias");
        const elementoHoras = document.getElementById("horas");
        const elementoMinutos = document.getElementById("minutos");
        const elementoSegundos = document.getElementById("segundos");

        // CUANDO EL CONTADOR LLEGA A CERO

        if (diferencia <= 0) {
            mostrarFinalAniversario();
            return;
        }

        const dias = Math.floor(
            diferencia / (1000 * 60 * 60 * 24)
        );

        const horas = Math.floor(
            (diferencia % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const minutos = Math.floor(
            (diferencia % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const segundos = Math.floor(
            (diferencia % (1000 * 60)) / 1000
        );

        if (
            elementoDias &&
            elementoHoras &&
            elementoMinutos &&
            elementoSegundos
        ) {
            elementoDias.textContent = dias;
            elementoHoras.textContent = horas;
            elementoMinutos.textContent = minutos;
            elementoSegundos.textContent = segundos;
        }
    }

    // COMPROBAR INMEDIATAMENTE Y DESPUÉS CADA SEGUNDO

    actualizarContador();

    if (new Date().getTime() < fechaAniversario) {
        intervaloContador = setInterval(
            actualizarContador,
            1000
        );
    }

})();

// ==========================================
// SUGAR EASTER EGGS - REGISTRO CENTRAL
// ==========================================

const claveEaster = "lilySugarEasterEggs";
const cantidadEaster = 9;

function obtenerEasterEggs() {
    try {
        const guardados = JSON.parse(
            localStorage.getItem(claveEaster) || "[]"
        );

        return [...new Set(
            guardados
                .map(Number)
                .filter(id =>
                    Number.isInteger(id) &&
                    id >= 1 &&
                    id <= cantidadEaster
                )
        )];

    } catch (error) {
        return [];
    }
}

function actualizarAlbumEaster() {
    const album = document.querySelector(".coleccion-easter");

    if (!album) return;

    const secretos = obtenerEasterEggs();

    const contador = document.getElementById("easterEncontrados");
    const total = document.getElementById("easterTotal");
    const barra = document.getElementById("progresoEaster");
    const mensajeFinal = document.getElementById("mensajeFinalEaster");

    if (contador) {
        contador.textContent = secretos.length;
    }

    if (total) {
        total.textContent = cantidadEaster;
    }

    if (barra) {
        barra.style.width =
            (secretos.length / cantidadEaster) * 100 + "%";
    }

    const tarjetas = album.querySelectorAll(".tarjeta-easter");

    tarjetas.forEach(function (tarjeta) {
        const id = Number(tarjeta.dataset.eggId);

        const icono = tarjeta.querySelector(".imagen-easter");
        const titulo = tarjeta.querySelector("h3");
        const descripcion = tarjeta.querySelector("p");

        const descubierto = secretos.includes(id);

        tarjeta.classList.toggle("bloqueado", !descubierto);

        if (icono) {
            icono.textContent = descubierto ? "♡" : "?";
        }

        if (titulo) {
            titulo.textContent =
                "SECRETO " + String(id).padStart(2, "0");
        }

        if (descripcion) {
            descripcion.textContent = descubierto
                ? "¡Descubierto! ❤️"
                : "Algo espera ser descubierto...";
        }
    });

    if (mensajeFinal) {
        mensajeFinal.hidden =
            secretos.length < cantidadEaster;
    }
}

function registrarEasterEgg(id) {
    id = Number(id);

    if (
        !Number.isInteger(id) ||
        id < 1 ||
        id > cantidadEaster
    ) {
        return;
    }

    const secretos = obtenerEasterEggs();

    if (!secretos.includes(id)) {
        secretos.push(id);

        localStorage.setItem(
            claveEaster,
            JSON.stringify(secretos)
        );
    }

    actualizarAlbumEaster();
}

window.registrarEasterEgg = registrarEasterEgg;
window.guardarEasterEgg = registrarEasterEgg;
window.obtenerEasterEggs = obtenerEasterEggs;

window.easterEggDescubierto = function (id) {
    return obtenerEasterEggs().includes(Number(id));
};

// Limpiar registros antiguos o inválidos.
localStorage.setItem(
    claveEaster,
    JSON.stringify(obtenerEasterEggs())
);

actualizarAlbumEaster();

// ==========================================
// EASTER EGG 01 - NOTITA Y MÚSICA
// ==========================================

const botonSecreto01 =
    document.getElementById("botonSecreto01");

const tarjetaAlbum01 = document.querySelector(
    '.tarjeta-easter[data-egg-id="1"]'
);

const notaSecreta01 =
    document.getElementById("notaSecreta01");

const cerrarNota01 =
    document.getElementById("cerrarNota01");

const musicaEaster01 = new Audio("MUSICA/easter-01.mp3");

musicaEaster01.loop = true;

function obtenerSecretos01() {
    return obtenerEasterEggs();
}

function abrirNotaEaster01() {
    if (!notaSecreta01) return;

    notaSecreta01.hidden = false;

    const secretosGuardados = obtenerSecretos01();

    if (!secretosGuardados.includes(1)) {
        guardarEasterEgg(1);

        alert(
            "🎉 ¡FELICIDADES! 🎉\n\n" +
            "¡Encontraste el EASTER EGG 01!\n\n" +
            "Has descubierto una pequeña parte de nuestros recuerdos. ❤️"
        );
    }

    musicaEaster01.currentTime = 0;

    musicaEaster01.play().catch(function (error) {
        console.log("No se pudo reproducir la música:", error);
    });
}

if (botonSecreto01) {
    botonSecreto01.addEventListener("click", function () {
        abrirNotaEaster01();
    });
}

if (tarjetaAlbum01) {
    tarjetaAlbum01.addEventListener("click", function () {
        if (obtenerSecretos01().includes(1)) {
            abrirNotaEaster01();
        }
    });
}

if (cerrarNota01) {
    cerrarNota01.addEventListener("click", function () {
        if (notaSecreta01) {
            notaSecreta01.hidden = true;
        }

        musicaEaster01.pause();
        musicaEaster01.currentTime = 0;
    });
}


 // ==========================================
 // EASTER EGG 08 - UN UNIVERSO DE PALABRAS
 // ==========================================

const cofreSecreto08 =
    document.getElementById("cofreSecreto08");

const imagenCofre08 =
    document.getElementById("imagenCofre08");

const modalClave08 =
    document.getElementById("modalClave08");

const formularioClave08 =
    document.getElementById("formularioClave08");

const claveEaster08 =
    document.getElementById("claveEaster08");

const errorClave08 =
    document.getElementById("errorClave08");

const cancelarClave08 =
    document.getElementById("cancelarClave08");

const claveCorrectaEaster08 = "45872";

const imagenCofreCerrado08 =
    "imagenes/cofre-cerrado.png";

const imagenCofreAbierto08 =
    "imagenes/cofre-abierto.png";

const musicaEaster08 =
    new Audio("MUSICA/easter-08.mp3");

musicaEaster08.loop = true;

const tarjetaAlbum08 = document.querySelector(
    '.tarjeta-easter[data-egg-id="8"]'
);


// ==========================================
// CONTROL DEL UNIVERSO Y ORIENTACIÓN
// ==========================================

let universo08 = null;
let lienzoUniverso08 = null;
let contextoUniverso08 = null;
let animacionUniverso08 = null;

let avisoOrientacion08 = null;
let comprobarOrientacion08 = null;
let callbackOrientacion08 = null;


// ==========================================
// AVISO PARA GIRAR EL CELULAR
// ==========================================

function abrirUniverso08ConOrientacion(alAbrir) {

    const esMovil =
        window.matchMedia("(pointer: coarse)").matches &&
        window.matchMedia("(max-width: 1024px)").matches;

    const estaVertical =
        window.matchMedia("(orientation: portrait)").matches;


    function abrirExperiencia08() {

        if (typeof alAbrir === "function") {
            alAbrir();
        }

    }


    // COMPUTADORA O CELULAR HORIZONTAL

    if (!esMovil || !estaVertical) {

        if (avisoOrientacion08) {
            avisoOrientacion08.style.display = "none";
        }

        if (comprobarOrientacion08) {

            window.removeEventListener(
                "orientationchange",
                comprobarOrientacion08
            );

            window.removeEventListener(
                "resize",
                comprobarOrientacion08
            );

            comprobarOrientacion08 = null;
        }

        callbackOrientacion08 = null;

        abrirExperiencia08();

        return;
    }


    // CREAR AVISO

    if (!avisoOrientacion08) {

        avisoOrientacion08 =
            document.createElement("div");

        avisoOrientacion08.id =
            "avisoOrientacion08";

        avisoOrientacion08.innerHTML = `

            <div class="contenido-aviso-orientacion08">

                <div class="icono-girar08">📱</div>

                <h2>Un universo para nosotros ♡</h2>

                <p>
                    Antes de descubrir esta sorpresa,
                    gira tu celular y colócalo
                    en posición horizontal.
                </p>

                <div class="flechas-girar08">↻</div>

                <span>Las estrellas te esperan ✨</span>

            </div>

        `;


        Object.assign(avisoOrientacion08.style, {

            position: "fixed",
            inset: "0",
            zIndex: "999999",
            background: "linear-gradient(135deg, #FFF0F5, #F4A6C1, #D96C9D)",
            display: "none",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            padding: "25px",
            boxSizing: "border-box"

        });


        const estilos = document.createElement("style");

        estilos.id = "estilosAvisoOrientacion08";

        estilos.textContent = `

            .contenido-aviso-orientacion08 {

                width: 100%;
                max-width: 350px;

                background: rgba(255,255,255,.88);

                padding: 30px 24px;

                border-radius: 25px;

                box-shadow:
                    0 8px 30px rgba(150,59,101,.2);

                color: #963B65;

                box-sizing: border-box;

            }


            #avisoOrientacion08 .icono-girar08 {

                font-size: 55px;

                animation:
                    girarIcono08 2s infinite ease-in-out;

            }


            #avisoOrientacion08 h2 {

                font-size: 24px;

                margin: 15px 0;

                color: #963B65;

            }


            #avisoOrientacion08 p {

                font-size: 16px;

                line-height: 1.6;

                color: #963B65;

            }


            #avisoOrientacion08 .flechas-girar08 {

                font-size: 35px;

                margin: 12px;

                animation:
                    girarFlecha08 2s infinite ease-in-out;

            }


            #avisoOrientacion08 span {

                font-weight: bold;

                color: #963B65;

            }


            @keyframes girarIcono08 {

                0%, 100% {
                    transform: rotate(0deg);
                }

                50% {
                    transform: rotate(90deg);
                }

            }


            @keyframes girarFlecha08 {

                0%, 100% {
                    transform: rotate(0deg);
                }

                50% {
                    transform: rotate(90deg);
                }

            }

        `;


        if (!document.getElementById("estilosAvisoOrientacion08")) {
            document.head.appendChild(estilos);
        }

        document.body.appendChild(avisoOrientacion08);

    }


    // MOSTRAR AVISO

    avisoOrientacion08.style.display = "flex";

    callbackOrientacion08 = alAbrir;


    // EVITAR EVENTOS DUPLICADOS

    if (comprobarOrientacion08) {

        window.removeEventListener(
            "orientationchange",
            comprobarOrientacion08
        );

        window.removeEventListener(
            "resize",
            comprobarOrientacion08
        );

    }


    // COMPROBAR CUANDO EL CELULAR GIRA

    comprobarOrientacion08 = function () {

        if (
            window.matchMedia("(orientation: portrait)").matches
        ) {
            return;
        }


        avisoOrientacion08.style.display = "none";


        window.removeEventListener(
            "orientationchange",
            comprobarOrientacion08
        );

        window.removeEventListener(
            "resize",
            comprobarOrientacion08
        );


        comprobarOrientacion08 = null;


        if (typeof callbackOrientacion08 === "function") {
            callbackOrientacion08();
        }

        callbackOrientacion08 = null;

    };


    window.addEventListener(
        "orientationchange",
        comprobarOrientacion08
    );

    window.addEventListener(
        "resize",
        comprobarOrientacion08
    );

}


// ==========================================
// GUARDAR PROGRESO
// ==========================================

function obtenerSecretosEaster08() {
    return obtenerEasterEggs();
}


function guardarEaster08() {
    guardarEasterEgg(8);
}


// ==========================================
// ABRIR COFRE Y MOSTRAR CONTRASEÑA
// ==========================================

if (cofreSecreto08) {

    cofreSecreto08.addEventListener("click", function () {

        if (!modalClave08) return;

        modalClave08.hidden = false;


        if (errorClave08) {
            errorClave08.textContent = "";
        }


        if (claveEaster08) {

            claveEaster08.value = "";

            claveEaster08.focus();

        }

    });

}


// ==========================================
// CANCELAR CONTRASEÑA
// ==========================================

if (cancelarClave08) {

    cancelarClave08.addEventListener("click", function () {

        if (modalClave08) {
            modalClave08.hidden = true;
        }

    });

}


// ==========================================
// COMPROBAR CONTRASEÑA
// ==========================================

if (formularioClave08) {

    formularioClave08.addEventListener("submit", function (event) {

        event.preventDefault();


        if (claveEaster08.value === claveCorrectaEaster08) {

            modalClave08.hidden = true;


            if (imagenCofre08) {
                imagenCofre08.src = imagenCofreAbierto08;
            }


            guardarEaster08();


            // ABRIR UNIVERSO CON ORIENTACIÓN

            abrirUniverso08ConOrientacion(function () {

                mostrarUniverso08();

            });


        } else {

            if (errorClave08) {

                errorClave08.textContent =
                    "Esa no es la contraseña, inténtalo otra vez ♡";

            }


            claveEaster08.value = "";

            claveEaster08.focus();

        }

    });

}


// ==========================================
// REPRODUCIR DESDE EL ÁLBUM
// ==========================================

if (tarjetaAlbum08) {

    tarjetaAlbum08.addEventListener("click", function (evento) {

        evento.preventDefault();

        evento.stopImmediatePropagation();


        if (tarjetaAlbum08.classList.contains("bloqueado")) {
            return;
        }


        abrirUniverso08ConOrientacion(function () {

            mostrarUniverso08();

        });

    }, true);

}


// ==========================================
// CREAR LA PANTALLA DEL UNIVERSO
// ==========================================

function prepararUniverso08() {

    if (universo08) return;


    universo08 = document.createElement("div");

    universo08.className = "universo-08";

    universo08.hidden = true;


    lienzoUniverso08 =
        document.createElement("canvas");

    contextoUniverso08 =
        lienzoUniverso08.getContext("2d");


    const botonCerrar = document.createElement("button");

    botonCerrar.className = "cerrar-universo-08";

    botonCerrar.textContent = "CERRAR ♡";

    botonCerrar.addEventListener(
        "click",
        cerrarUniverso08
    );


    universo08.appendChild(lienzoUniverso08);

    universo08.appendChild(botonCerrar);

    document.body.appendChild(universo08);

}


// ==========================================
// MOSTRAR UNIVERSO
// ==========================================

function mostrarUniverso08() {

    prepararUniverso08();


    universo08.hidden = false;


    // DETENER OTRAS MÚSICAS SI EXISTEN

    if (typeof musicaEaster01 !== "undefined") {
        musicaEaster01.pause();
    }

    if (typeof musicaEaster09 !== "undefined") {
        musicaEaster09.pause();
    }


    musicaEaster08.currentTime = 0;


    musicaEaster08.play().catch(function (error) {

        console.log(
            "No se pudo reproducir la música:",
            error
        );

    });


    iniciarParticulas08();

}


// ==========================================
// GENERAR LAS PARTÍCULAS
// ==========================================

let particulasUniverso08 = [];

let estrellasUniverso08 = [];

let cometasUniverso08 = [];

let tiempoInicioUniverso08 = 0;


// FRASES DEL UNIVERSO

const frasesUniverso08 = [

    "TE SEGUIRÉ AMANDO",

    "INCLUSO EN EL INFINITO",

    "DE ESTE UNIVERSO",

    "MÁS ALLÁ DE LAS ESTRELLAS",

    "MÁS ALLÁ DEL TIEMPO",

    "POR TODA LA ETERNIDAD"

];


// TIEMPO DE CADA FRASE

const duracionFrase08 = 10000;


// CONTROL DE LA FRASE ACTUAL

let fraseActual08 = -1;


// ==========================================
// CREAR PARTÍCULAS PARA UNA FRASE
// ==========================================

function crearParticulasFrase08(frase, ancho, alto) {

    const lienzoTexto = document.createElement("canvas");

    lienzoTexto.width = ancho;

    lienzoTexto.height = alto;


    const contextoTexto =
        lienzoTexto.getContext("2d");


    let tamanoLetra = Math.min(
        65,
        ancho * 0.055
    );


    contextoTexto.font =
        `bold ${tamanoLetra}px Arial`;


    const anchoTexto =
        contextoTexto.measureText(frase).width;


    if (anchoTexto > ancho - 50) {

        tamanoLetra *=
            (ancho - 50) / anchoTexto;

    }


    contextoTexto.font =
        `bold ${tamanoLetra}px Arial`;

    contextoTexto.textAlign = "center";

    contextoTexto.textBaseline = "middle";

    contextoTexto.fillStyle = "#FFFFFF";


    contextoTexto.fillText(
        frase,
        ancho / 2,
        alto / 2
    );


    const datos = contextoTexto.getImageData(
        0,
        0,
        ancho,
        alto
    ).data;


    const puntos = [];

    const separacionPuntos =
        ancho < 600 ? 5 : 4;


    for (
        let y = 0;
        y < alto;
        y += separacionPuntos
    ) {

        for (
            let x = 0;
            x < ancho;
            x += separacionPuntos
        ) {

            const posicion =
                (y * ancho + x) * 4;

            const opacidad =
                datos[posicion + 3];


            if (opacidad > 128) {

                puntos.push({
                    x: x,
                    y: y
                });

            }

        }

    }


    // CONTROL DE RENDIMIENTO

    const maximoParticulas = 2200;


    if (puntos.length > maximoParticulas) {

        const salto = Math.ceil(
            puntos.length / maximoParticulas
        );


        const puntosReducidos = puntos.filter(
            function (_, indice) {
                return indice % salto === 0;
            }
        );


        puntos.length = 0;

        puntos.push(...puntosReducidos);

    }


    // CONVERTIR PUNTOS EN PARTÍCULAS

    const colores = [

        "#FFFFFF",
        "#FFC4E6",
        "#E8B9FF",
        "#FF8FD1"

    ];


    return puntos.map(function (punto) {

        return {

            x: Math.random() * ancho,

            y: Math.random() * alto,

            destinoX: punto.x,

            destinoY: punto.y,

            tamano: Math.random() * 1.5 + 1,

            color: colores[
                Math.floor(Math.random() * colores.length)
            ]

        };

    });

}


// ==========================================
// INICIAR EL UNIVERSO
// ==========================================

function iniciarParticulas08() {

    if (
        !lienzoUniverso08 ||
        !contextoUniverso08
    ) {
        return;
    }


    cancelAnimationFrame(animacionUniverso08);


    const ancho = window.innerWidth;

    const alto = window.innerHeight;


    lienzoUniverso08.width = ancho;

    lienzoUniverso08.height = alto;


    particulasUniverso08 = [];

    estrellasUniverso08 = [];

    cometasUniverso08 = [];


    tiempoInicioUniverso08 = Date.now();

    fraseActual08 = -1;


    contextoUniverso08.clearRect(
        0,
        0,
        ancho,
        alto
    );


    // ESTRELLAS

    for (let i = 0; i < 120; i++) {

        estrellasUniverso08.push({

            x: Math.random() * ancho,

            y: Math.random() * alto,

            tamano: Math.random() * 2 + 0.5,

            velocidad: Math.random() * 0.003 + 0.001,

            fase: Math.random() * Math.PI * 2

        });

    }


    animarParticulas08();

}


// ==========================================
// CAMBIAR A LA SIGUIENTE FRASE
// ==========================================

function cambiarFraseUniverso08(indice, ancho, alto) {

    if (indice === fraseActual08) return;


    fraseActual08 = indice;


    particulasUniverso08 =
        crearParticulasFrase08(
            frasesUniverso08[indice],
            ancho,
            alto
        );

}


// ==========================================
// ANIMAR PARTÍCULAS, ESTRELLAS Y COMETAS
// ==========================================

function animarParticulas08() {

    if (
        !contextoUniverso08 ||
        !lienzoUniverso08 ||
        universo08.hidden
    ) {
        return;
    }


    const ancho = lienzoUniverso08.width;

    const alto = lienzoUniverso08.height;


    const tiempoActual = Date.now();


    const tiempoTranscurrido =
        tiempoActual - tiempoInicioUniverso08;


    contextoUniverso08.clearRect(
        0,
        0,
        ancho,
        alto
    );


    // ======================================
    // ESTRELLAS
    // ======================================

    estrellasUniverso08.forEach(function (estrella) {

        const brillo =
            0.35 +
            Math.sin(
                tiempoActual * estrella.velocidad +
                estrella.fase
            ) * 0.45;


        contextoUniverso08.globalAlpha = brillo;

        contextoUniverso08.fillStyle = "#FFFFFF";


        contextoUniverso08.beginPath();


        contextoUniverso08.arc(
            estrella.x,
            estrella.y,
            estrella.tamano,
            0,
            Math.PI * 2
        );


        contextoUniverso08.fill();

    });


    // ======================================
    // CREAR COMETAS
    // ======================================

    if (Math.random() < 0.025) {

        cometasUniverso08.push({

            x: Math.random() * ancho,

            y: Math.random() * alto * 0.7,

            velocidadX: Math.random() * 5 + 3,

            velocidadY: Math.random() * 2 + 1,

            longitud: Math.random() * 65 + 35,

            opacidad: 1

        });

    }


    // ======================================
    // DIBUJAR COMETAS
    // ======================================

    cometasUniverso08.forEach(function (cometa) {

        cometa.x += cometa.velocidadX;

        cometa.y += cometa.velocidadY;

        cometa.opacidad -= 0.006;


        contextoUniverso08.globalAlpha =
            Math.max(0, cometa.opacidad);


        const degradado =
            contextoUniverso08.createLinearGradient(
                cometa.x,
                cometa.y,
                cometa.x - cometa.longitud,
                cometa.y - cometa.longitud * 0.4
            );


        degradado.addColorStop(0, "#FFFFFF");

        degradado.addColorStop(0.4, "#FFB7E5");

        degradado.addColorStop(1, "transparent");


        contextoUniverso08.strokeStyle = degradado;

        contextoUniverso08.lineWidth = 2;


        contextoUniverso08.beginPath();

        contextoUniverso08.moveTo(
            cometa.x,
            cometa.y
        );


        contextoUniverso08.lineTo(
            cometa.x - cometa.longitud,
            cometa.y - cometa.longitud * 0.4
        );


        contextoUniverso08.stroke();

    });


    cometasUniverso08 =
        cometasUniverso08.filter(function (cometa) {

            return (

                cometa.opacidad > 0 &&

                cometa.x < ancho + 100 &&

                cometa.y < alto + 100

            );

        });


    // ======================================
    // SECUENCIA DE SEIS FRASES
    // 15 SEGUNDOS POR FRASE
    // DURACIÓN TOTAL: 90 SEGUNDOS
    // ======================================

    const indiceFrase = Math.min(

        frasesUniverso08.length - 1,

        Math.floor(
            tiempoTranscurrido / duracionFrase08
        )

    );


    // CAMBIAR LA FRASE CUANDO CORRESPONDA

    cambiarFraseUniverso08(
        indiceFrase,
        ancho,
        alto
    );


    // ======================================
    // FORMAR LA FRASE ACTUAL
    // ======================================

    particulasUniverso08.forEach(function (particula) {

        particula.x +=
            (particula.destinoX - particula.x) * 0.035;

        particula.y +=
            (particula.destinoY - particula.y) * 0.035;


        const brillo =
            0.7 + Math.random() * 0.3;


        contextoUniverso08.globalAlpha = brillo;

        contextoUniverso08.fillStyle =
            particula.color;


        contextoUniverso08.shadowBlur = 10;

        contextoUniverso08.shadowColor =
            particula.color;


        contextoUniverso08.beginPath();


        contextoUniverso08.arc(
            particula.x,
            particula.y,
            particula.tamano,
            0,
            Math.PI * 2
        );


        contextoUniverso08.fill();

    });


    contextoUniverso08.globalAlpha = 1;

    contextoUniverso08.shadowBlur = 0;


    animacionUniverso08 =
        requestAnimationFrame(animarParticulas08);

}


// ==========================================
// CERRAR EL ESPECTÁCULO
// ==========================================

function cerrarUniverso08() {

    if (universo08) {
        universo08.hidden = true;
    }


    cancelAnimationFrame(animacionUniverso08);


    musicaEaster08.pause();

    musicaEaster08.currentTime = 0;


    // RESTAURAR EL COFRE

    if (imagenCofre08) {

        imagenCofre08.src =
            imagenCofreCerrado08;

    }

}

// ==========================================
// EASTER EGG 09 - AQUELLA IMAGEN
// ==========================================

// ELEMENTOS DE LA PREGUNTA

const modalPregunta09 =
    document.getElementById("modalPregunta09");

const formularioPregunta09 =
    document.getElementById("formularioPregunta09");

const respuesta09 =
    document.getElementById("respuesta09");

const errorPregunta09 =
    document.getElementById("errorPregunta09");

const cerrarPregunta09 =
    document.getElementById("cerrarPregunta09");

// ELEMENTOS DE LA SORPRESA

let sorpresa09 = document.getElementById("sorpresa09");

let cerrarSorpresa09 =
    document.getElementById("cerrarSorpresa09");

let textoProgresivo09 =
    document.getElementById("textoProgresivo09");

const tarjetaAlbum09 = document.querySelector(
    '.tarjeta-easter[data-egg-id="9"]'
);

// MÚSICA

const musicaEaster09 =
    new Audio("MUSICA/easter-09.mp3");

musicaEaster09.loop = true;

// TEMPORIZADOR

let intervaloTexto09 = null;

// ==========================================
// ABRIR LA PREGUNTA
// ==========================================

function abrirPreguntaEaster09() {
    if (!modalPregunta09 || !respuesta09) return;

    modalPregunta09.hidden = false;
    respuesta09.value = "";

    if (errorPregunta09) {
        errorPregunta09.textContent = "";
    }

    respuesta09.focus();
}

// ==========================================
// LEER SECRETOS DESCUBIERTOS
// ==========================================

function obtenerSecretos09() {
    return obtenerEasterEggs();
}

// ==========================================
// GUARDAR EASTER EGG 09
// ==========================================

function guardarEaster09() {
    guardarEasterEgg(9);
}

// ==========================================
// TEXTO DE LA CARTA
// ==========================================

const cartaEaster09 = [
    "Guardo aquella imagen que me recuerda a lo enamorados que estuvimos.",

    "Sé que, con el pasar del tiempo, las cosas se complican y que no siempre todo es como quisiéramos, pero mientras haya una mínima iniciativa de continuar, seguiremos encontrando motivos para elegirnos.",

    "Supongo que tú ya la borraste o se perdió. Yo aún la guardo, porque cada detalle pequeño contigo es gigantesco.",

    "A veces me pregunto si recuerdas aquellos momentos con la misma emoción con la que yo los recuerdo.",

    "No sé si volveremos a sentir exactamente lo mismo que aquel día, pero sí sé que no cambiaría todo lo que vivimos.",

    "No quiero que seamos solamente dos personas que guardan fotografías de lo que alguna vez fueron.",

    "Quiero que sigamos creando recuerdos que algún día podamos mirar y decir: Mira todo lo que hemos vivido juntos.",

    "Porque, al menos para mí, todavía hay muchísimas historias que quiero vivir contigo. ❤️"
];

// ==========================================
// PREPARAR LA SORPRESA SI NO EXISTE
// ==========================================

function prepararSorpresaEaster09() {
    if (sorpresa09) {
        cerrarSorpresa09 =
            sorpresa09.querySelector("#cerrarSorpresa09");

        textoProgresivo09 =
            sorpresa09.querySelector("#textoProgresivo09");

        const imagenExistente = sorpresa09.querySelector("img");

        if (imagenExistente) {
            imagenExistente.src =
                "imagenes/imagen-easter-09.png";

            imagenExistente.style.width = "min(850px, 85vw)";
            imagenExistente.style.maxWidth = "85vw";
            imagenExistente.style.maxHeight = "65vh";
            imagenExistente.style.objectFit = "contain";
        }

        return;
    }

    sorpresa09 = document.createElement("div");
    sorpresa09.id = "sorpresa09";

    sorpresa09.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 99999;
        background: rgba(15, 5, 20, 0.96);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 25px;
        box-sizing: border-box;
        overflow-y: auto;
    `;

    const contenido = document.createElement("div");

    contenido.style.cssText = `
        width: 100%;
        max-width: 950px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 25px;
        text-align: center;
    `;

    const imagen = document.createElement("img");

    imagen.src = "imagenes/imagen-easter-09.png";
    imagen.alt = "Un recuerdo especial";

    imagen.style.cssText = `
        width: min(850px, 85vw);
        max-width: 85vw;
        max-height: 65vh;
        object-fit: contain;
        border-radius: 18px;
        box-shadow: 0 0 35px rgba(255, 130, 190, 0.35);
    `;

    textoProgresivo09 = document.createElement("p");
    textoProgresivo09.id = "textoProgresivo09";

    textoProgresivo09.style.cssText = `
        max-width: 800px;
        min-height: 90px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: clamp(18px, 2.5vw, 25px);
        line-height: 1.7;
        text-align: center;
        opacity: 1;
        transition: opacity 0.8s ease;
    `;

    cerrarSorpresa09 = document.createElement("button");
    cerrarSorpresa09.id = "cerrarSorpresa09";
    cerrarSorpresa09.textContent = "CERRAR ♡";

    cerrarSorpresa09.style.cssText = `
        padding: 12px 30px;
        border: 1px solid #ff9bc9;
        border-radius: 30px;
        background: #ff5fa2;
        color: white;
        font-size: 15px;
        font-weight: bold;
        cursor: pointer;
    `;

    contenido.appendChild(imagen);
    contenido.appendChild(textoProgresivo09);
    contenido.appendChild(cerrarSorpresa09);

    sorpresa09.appendChild(contenido);
    document.body.appendChild(sorpresa09);

    cerrarSorpresa09.addEventListener(
        "click",
        cerrarSorpresaEaster09
    );
}

// ==========================================
// ANIMACIÓN ORACIÓN POR ORACIÓN
// ==========================================

function iniciarTextoEaster09() {
    clearTimeout(intervaloTexto09);

    if (!textoProgresivo09 || !sorpresa09) return;

    const celebracionAnterior =
        sorpresa09.querySelector(".celebracion09");

    if (celebracionAnterior) {
        celebracionAnterior.remove();
    }

    let indice = 0;

    textoProgresivo09.style.opacity = "1";
    textoProgresivo09.style.display = "flex";

    function mostrarSiguienteOracion() {
        if (indice >= cartaEaster09.length) {
            mostrarFinalEaster09();
            return;
        }

        textoProgresivo09.textContent =
            cartaEaster09[indice];

        textoProgresivo09.style.opacity = "1";

        indice++;

        intervaloTexto09 = setTimeout(function () {
            textoProgresivo09.style.opacity = "0";

            intervaloTexto09 = setTimeout(function () {
                mostrarSiguienteOracion();
            }, 1000);

        }, 6000);
    }

    mostrarSiguienteOracion();
}

// ==========================================
// FINAL ROMÁNTICO CON OSITOS Y CORAZONES
// ==========================================

function mostrarFinalEaster09() {
    if (!sorpresa09 || !textoProgresivo09) return;

    if (!document.getElementById("estilosFinal09")) {
        const estilos = document.createElement("style");

        estilos.id = "estilosFinal09";

        estilos.textContent = `
            @keyframes corazonFlotante09 {
                0% {
                    transform: translateY(110vh) rotate(0deg) scale(0.6);
                    opacity: 0;
                }
                15% { opacity: 1; }
                85% { opacity: 1; }
                100% {
                    transform: translateY(-110vh) rotate(360deg) scale(1.3);
                    opacity: 0;
                }
            }

            @keyframes ositoBailando09 {
                0%, 100% {
                    transform: translateY(0) rotate(-12deg);
                }
                25% {
                    transform: translateY(-25px) rotate(12deg);
                }
                50% {
                    transform: translateY(0) rotate(-12deg);
                }
                75% {
                    transform: translateY(-25px) rotate(12deg);
                }
            }

            @keyframes aparecerFinal09 {
                from {
                    opacity: 0;
                    transform: translateY(25px) scale(0.8);
                }
                to {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }

            @keyframes brilloFinal09 {
                0%, 100% {
                    text-shadow: 0 0 10px #ff80bd;
                }
                50% {
                    text-shadow: 0 0 30px #ff2f96,
                                 0 0 50px #ff80bd;
                }
            }

            .corazon-final09 {
                position: absolute;
                bottom: -50px;
                font-size: 25px;
                animation: corazonFlotante09 linear infinite;
                pointer-events: none;
            }

            .ositos-final09 {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 45px;
                font-size: clamp(55px, 9vw, 95px);
                margin: 15px 0;
            }

            .osito09 {
                display: inline-block;
                animation: ositoBailando09 1.2s ease-in-out infinite;
            }

            .osito09:nth-child(2) {
                animation-delay: 0.6s;
            }

            .mensaje-final09 {
                color: white;
                text-align: center;
                font-size: clamp(20px, 4vw, 34px);
                line-height: 1.5;
                font-weight: bold;
                animation: aparecerFinal09 2s ease forwards,
                           brilloFinal09 2s ease-in-out infinite;
            }

            .frase-final09 {
                color: #ffb4d6;
                font-size: clamp(16px, 2.5vw, 21px);
                text-align: center;
                margin-top: 15px;
                animation: aparecerFinal09 3s ease forwards;
            }
        `;

        document.head.appendChild(estilos);
    }

    const capaCorazones = document.createElement("div");

    capaCorazones.className = "celebracion09";

    capaCorazones.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 100000;
        pointer-events: none;
        overflow: hidden;
    `;

    const corazones = [
        "❤️", "💗", "💕", "💖", "💘", "💝"
    ];

    for (let i = 0; i < 22; i++) {
        const corazon = document.createElement("span");

        corazon.className = "corazon-final09";

        corazon.textContent =
            corazones[
                Math.floor(Math.random() * corazones.length)
            ];

        corazon.style.left = Math.random() * 100 + "%";

        corazon.style.animationDuration =
            (5 + Math.random() * 7) + "s";

        corazon.style.animationDelay =
            (Math.random() * 8) + "s";

        corazon.style.fontSize =
            (18 + Math.random() * 25) + "px";

        capaCorazones.appendChild(corazon);
    }

    sorpresa09.appendChild(capaCorazones);

    textoProgresivo09.innerHTML = `
        <div style="width:100%;">
            <div class="ositos-final09">
                <span class="osito09">🧸</span>
                <span class="osito09">🧸</span>
            </div>

            <div class="mensaje-final09">
                Y SI VOLVIERA A ELEGIR...
                <br>
                TE ELEGIRÍA A TI. ❤️
            </div>

            <div class="frase-final09">
                Una y mil veces, en esta vida
                y en todas las que existan.
                <br><br>
                ♡ PARA SIEMPRE ♡
            </div>
        </div>
    `;

    textoProgresivo09.style.opacity = "0";

    setTimeout(function () {
        textoProgresivo09.style.opacity = "1";
    }, 100);
}

// ==========================================
// ABRIR LA SORPRESA FINAL
// ==========================================

function mostrarSorpresaEaster09() {
    prepararSorpresaEaster09();

    if (!sorpresa09) return;

    sorpresa09.hidden = false;
    sorpresa09.style.display = "flex";

    musicaEaster01.pause();

    if (typeof musicaEaster08 !== "undefined") {
        musicaEaster08.pause();
    }

    musicaEaster09.currentTime = 0;

    musicaEaster09.play().catch(function (error) {
        console.log("No se pudo reproducir la música:", error);
    });

    iniciarTextoEaster09();
}

// ==========================================
// COMPROBAR LA ÚNICA RESPUESTA
// ==========================================

if (formularioPregunta09) {
    formularioPregunta09.addEventListener("submit", function (event) {
        event.preventDefault();

        const respuesta = respuesta09.value
            .trim()
            .toUpperCase()
            .replace(/\s+/g, "");

        if (respuesta === "THETRUTHUNTOLD") {
            modalPregunta09.hidden = true;

            guardarEaster09();
            mostrarSorpresaEaster09();

        } else {
            if (errorPregunta09) {
                errorPregunta09.textContent =
                    "Mmm... esa no es la canción. ¡Inténtalo otra vez! ♡";
            }

            respuesta09.value = "";
            respuesta09.focus();
        }
    });
}

// ==========================================
// CERRAR LA PREGUNTA
// ==========================================

if (cerrarPregunta09) {
    cerrarPregunta09.addEventListener("click", function () {
        if (modalPregunta09) {
            modalPregunta09.hidden = true;
        }
    });
}

// ==========================================
// CERRAR LA SORPRESA
// ==========================================

function cerrarSorpresaEaster09() {
    if (sorpresa09) {
        sorpresa09.hidden = true;
        sorpresa09.style.display = "none";
    }

    clearTimeout(intervaloTexto09);

    musicaEaster09.pause();
    musicaEaster09.currentTime = 0;
}

if (cerrarSorpresa09 && sorpresa09) {
    cerrarSorpresa09.addEventListener(
        "click",
        cerrarSorpresaEaster09
    );
}

// ==========================================
// ABRIR EASTER EGG 09 DESDE EL ÁLBUM
// ==========================================

if (tarjetaAlbum09) {
    tarjetaAlbum09.addEventListener("click", function () {
        if (obtenerSecretos09().includes(9)) {
            mostrarSorpresaEaster09();
        }
    });
}

// ==========================================
// EASTER EGG 04 - FUERA DE SERVICIO
// ==========================================

(() => {
    function iniciarEasterEgg04() {
        const icono04 =
            document.getElementById("iconoSecreto04");

        const musica04 =
            new Audio("./musica/easter-04.mp3");

        musica04.loop = true;
        musica04.preload = "auto";
        musica04.volume = 1;

        musica04.addEventListener("error", function () {
            console.error(
                "EASTER EGG 04: No se pudo cargar musica/easter-04.mp3",
                musica04.error
            );
        });

        let modal04 = null;
        let sorpresa04 = null;

        function guardarEasterEgg04() {
            guardarEasterEgg(4);
        }

        function prepararModal04() {
            if (modal04) return;

            modal04 = document.createElement("div");
            modal04.className = "modal-clave04";

            modal04.innerHTML = `
                <div class="contenido-clave04">
                    <button class="cerrar-clave04" type="button">×</button>

                    <h2>Una pequeña pregunta...</h2>

                    <p>¿Cuál es el nombre?</p>

                    <form id="formularioClave04">
                        <input
                            type="text"
                            id="respuestaClave04"
                            placeholder="Escribe aquí..."
                            autocomplete="off"
                            required
                        >

                        <p class="pista-clave04">
                            Pista: Lee atentamente las letras mayúsculas.
                        </p>

                        <p id="errorClave04"></p>

                        <button type="submit">CONTINUAR</button>
                    </form>
                </div>
            `;

            document.body.appendChild(modal04);

            modal04.querySelector(".cerrar-clave04")
                .addEventListener("click", cerrarModal04);

            const formulario04 =
                modal04.querySelector("#formularioClave04");

            formulario04.addEventListener("submit", function (e) {
                e.preventDefault();

                const respuesta = modal04.querySelector(
    "#respuestaClave04"
).value.trim().toUpperCase();

if (respuesta === "BETTY") {
    cerrarModal04();
    abrirCarta04();
} else {
    modal04.querySelector("#errorClave04")
        .textContent =
        "El nombre no es correcto. Inténtalo nuevamente.";
}
            });
        }

        function abrirModal04() {
            prepararModal04();

            modal04.style.display = "flex";

            const campo =
                modal04.querySelector("#respuestaClave04");

            campo.value = "";

            modal04.querySelector("#errorClave04")
                .textContent = "";

            campo.focus();
        }

        function cerrarModal04() {
            if (modal04) {
                modal04.remove();
                modal04 = null;
            }
        }

        function reproducirMusica04() {
            musica04.pause();
            musica04.currentTime = 0;

            const reproduccion = musica04.play();

            if (reproduccion !== undefined) {
                reproduccion.then(function () {
                    console.log(
                        "EASTER EGG 04: Música reproduciéndose."
                    );
                }).catch(function (error) {
                    console.error(
                        "EASTER EGG 04: Error al reproducir la música:",
                        error
                    );
                });
            }
        }

        function abrirCarta04() {
            if (sorpresa04) return;

            sorpresa04 = document.createElement("div");
            sorpresa04.className = "sorpresa-easter04";

            sorpresa04.innerHTML = `
                <button class="cerrar-sorpresa04" type="button">
                    ×
                </button>

                <img
                    src="imagenes/nota-easter-04.png"
                    alt="Carta especial"
                    class="imagen-nota04"
                >
            `;

            document.body.appendChild(sorpresa04);

            guardarEasterEgg04();

            sorpresa04.querySelector(".cerrar-sorpresa04")
                .addEventListener("click", cerrarCarta04);

            reproducirMusica04();
        }

        function cerrarCarta04() {
            if (sorpresa04) {
                sorpresa04.remove();
                sorpresa04 = null;
            }

            musica04.pause();
            musica04.currentTime = 0;
        }

        if (icono04) {
            icono04.addEventListener("click", function (e) {
                e.preventDefault();
                abrirModal04();
            });
        } else {
            console.error(
                "EASTER EGG 04: No se encontró #iconoSecreto04"
            );
        }

        const tarjeta04 = document.querySelector(
            '.tarjeta-easter[data-egg-id="4"]'
        );

        if (tarjeta04) {
            tarjeta04.addEventListener("click", function () {
                if (obtenerEasterEggs().includes(4)) {
                    abrirCarta04();
                }
            });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            iniciarEasterEgg04
        );
    } else {
        iniciarEasterEgg04();
    }
})();

// ==========================================
// DESCUBRIMIENTO DE LOS ESCONDITES
// ==========================================

(() => {
    function iniciarEsconditesLily() {
        const escondites =
            document.querySelectorAll(".escondite-lily");

        escondites.forEach(escondite => {
            if (
                escondite.dataset.eventoRegistrado === "true"
            ) {
                return;
            }

            escondite.dataset.eventoRegistrado = "true";

            escondite.addEventListener("click", () => {
                const id = Number(escondite.dataset.escondite);

                // Estos Easter Eggs tienen su propio registro.
                if (id === 7 || id === 2 || id === 5) return;

                if (
                    !Number.isInteger(id) ||
                    id < 1 ||
                    id > 9
                ) {
                    return;
                }

                if (obtenerEasterEggs().includes(id)) return;

                guardarEasterEgg(id);

                escondite.style.pointerEvents = "none";
                escondite.style.opacity = "0";
                escondite.style.transform = "scale(0)";
            });
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            iniciarEsconditesLily
        );
    } else {
        iniciarEsconditesLily();
    }
})();

// ==========================================
// EASTER EGG 02 - JARDÍN MÁGICO DE LIRIOS
// ==========================================

(() => {
    function iniciarJardin02() {
        const ventana =
            document.getElementById("ventanaLirios02");

        const botonCerrar =
            document.getElementById("cerrarLirios02");

        const musica =
            document.getElementById("musicaLirios02");

        const flores =
            document.getElementById("floresLirios02");

        const petalos =
            document.getElementById("petalosLirios02");

        const destellos =
            document.getElementById("destellosLirios02");

        const frase =
            document.getElementById("fraseLirios02");

        if (
            !ventana ||
            !botonCerrar ||
            !musica ||
            !flores ||
            !petalos ||
            !destellos ||
            !frase
        ) {
            console.error(
                "Easter Egg 02: faltan elementos HTML del jardín."
            );
            return;
        }

        let temporizadores = [];

        // ==========================================
        // GUARDAR EASTER EGG EN EL ÁLBUM
        // ==========================================

        function registrarEgg02() {
            guardarEasterEgg(2);
        }

        // ==========================================
        // CREAR LIRIOS
        // ==========================================

        function crearFlores() {
            flores.innerHTML = "";

            for (let i = 0; i < 55; i++) {
                const lirio = document.createElement("img");

                lirio.src = "imagenes/lirio.png";
                lirio.alt = "";
                lirio.className = "lirio-flotante02";

                const izquierda = Math.random() * 100;
                const tamano = 75 + Math.random() * 115;
                const giro = -20 + Math.random() * 40;
                const altura = Math.random() * 55;
                const retraso = 5 + Math.random() * 15;

                lirio.style.left = `${izquierda}%`;
                lirio.style.bottom = `${altura}%`;

                lirio.style.setProperty(
                    "--tamano",
                    `${tamano}px`
                );

                lirio.style.setProperty(
                    "--giro",
                    `${giro}deg`
                );

                lirio.style.setProperty(
                    "--retraso",
                    `${retraso}s`
                );

                flores.appendChild(lirio);
            }
        }

        // ==========================================
        // CREAR PÉTALOS
        // ==========================================

        function crearPetalos() {
            petalos.innerHTML = "";

            for (let i = 0; i < 45; i++) {
                const petalo = document.createElement("span");

                petalo.className = "petalo02";

                petalo.style.left = `${Math.random() * 100}%`;

                petalo.style.setProperty(
                    "--tamano",
                    `${8 + Math.random() * 12}px`
                );

                petalo.style.setProperty(
                    "--duracion",
                    `${5 + Math.random() * 7}s`
                );

                petalo.style.setProperty(
                    "--retraso",
                    `${Math.random() * 12}s`
                );

                petalo.style.setProperty(
                    "--desplazamiento",
                    `${-100 + Math.random() * 200}px`
                );

                petalos.appendChild(petalo);
            }
        }

        // ==========================================
        // CREAR DESTELLOS
        // ==========================================

        function crearDestellos() {
            destellos.innerHTML = "";

            for (let i = 0; i < 35; i++) {
                const destello =
                    document.createElement("span");

                destello.className = "destello02";

                destello.style.left =
                    `${Math.random() * 100}%`;

                destello.style.top =
                    `${Math.random() * 100}%`;

                destello.style.setProperty(
                    "--duracion",
                    `${1.5 + Math.random() * 3}s`
                );

                destello.style.setProperty(
                    "--retraso",
                    `${Math.random() * 5}s`
                );

                destellos.appendChild(destello);
            }
        }

        // ==========================================
        // TEMPORIZADORES
        // ==========================================

        function programar(callback, tiempo) {
            const temporizador = setTimeout(callback, tiempo);
            temporizadores.push(temporizador);
        }

        // ==========================================
        // MOSTRAR FRASE POR PARTES
        // ==========================================

        function mostrarFrase() {
            frase.innerHTML = `
                <span class="parte-frase02">
                    Entre tantos momentos y lugares,
                    hay algo que siempre vuelve a florecer...
                </span>

                <span class="parte-frase02">
                    Y es ese cariño tan bonito
                    que hace especiales hasta los días más sencillos.
                </span>

                <span class="parte-frase02">
                    Porque algunas flores no necesitan primavera
                    para seguir floreciendo en el corazón. ❤️
                </span>
            `;

            frase.classList.add("visible");

            const partes =
                frase.querySelectorAll(".parte-frase02");

            partes.forEach((parte, indice) => {
                programar(() => {
                    parte.classList.add("aparecer");
                }, 1000 + (indice * 3500));
            });
        }

        // ==========================================
        // ABRIR JARDÍN
        // ==========================================

        function abrirJardin() {
            temporizadores.forEach(clearTimeout);
            temporizadores = [];

            ventana.classList.add("activo");

            frase.classList.remove("visible");
            frase.innerHTML = "";

            petalos.classList.remove("activo");

            crearFlores();
            crearPetalos();
            crearDestellos();

            musica.currentTime = 0;

            musica.play().catch(error => {
                console.warn(
                    "No se pudo reproducir la música:",
                    error
                );
            });

            registrarEgg02();

            programar(() => {
                petalos.classList.add("activo");
            }, 12000);

            programar(() => {
                mostrarFrase();
            }, 30000);
        }

        // ==========================================
        // CERRAR JARDÍN
        // ==========================================

        function cerrarJardin() {
            ventana.classList.remove("activo");

            musica.pause();
            musica.currentTime = 0;

            temporizadores.forEach(clearTimeout);
            temporizadores = [];

            frase.classList.remove("visible");
            frase.innerHTML = "";

            petalos.classList.remove("activo");

            flores.innerHTML = "";
            petalos.innerHTML = "";
            destellos.innerHTML = "";
        }

        // ==========================================
        // ABRIR DESDE EL ESCONDITE
        // ==========================================

        document.addEventListener("click", function (evento) {
            const objetivo = evento.target;

            if (
                !objetivo ||
                typeof objetivo.closest !== "function"
            ) {
                return;
            }

            const escondite = objetivo.closest(
                '.escondite-lily[data-escondite="2"]'
            );

            if (!escondite) return;

            evento.preventDefault();
            evento.stopPropagation();
            evento.stopImmediatePropagation();

            abrirJardin();

        }, true);

        // ==========================================
        // ABRIR DESDE LA TARJETA DEL ÁLBUM
        // ==========================================

        const tarjetaAlbum02 = document.querySelector(
            '.tarjeta-easter[data-egg-id="2"]'
        );

        if (tarjetaAlbum02) {
            tarjetaAlbum02.addEventListener("click", function () {
                if (obtenerEasterEggs().includes(2)) {
                    abrirJardin();
                }
            });
        }

        // ==========================================
        // BOTÓN CERRAR Y EVENTOS
        // ==========================================

        botonCerrar.addEventListener("click", cerrarJardin);

        ventana.addEventListener("click", function (evento) {
            if (evento.target === ventana) {
                cerrarJardin();
            }
        });

        document.addEventListener("keydown", function (evento) {
            if (
                evento.key === "Escape" &&
                ventana.classList.contains("activo")
            ) {
                cerrarJardin();
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            iniciarJardin02
        );
    } else {
        iniciarJardin02();
    }
})();

// ==========================================
// EASTER EGG 05 - LA CARTA OLVIDADA
// ==========================================

(() => {
    // ==========================================
    // ELEMENTOS HTML
    // ==========================================

    const escondite = document.querySelector(
        '.escondite-lily[data-escondite="5"]'
    );

    const ventana =
        document.getElementById("ventanaCarta05");

    const botonCerrar =
        document.getElementById("cerrarCarta05");

    const botonAbrir =
        document.getElementById("abrirCarta05");

    const botonContinuar =
        document.getElementById("continuarCarta05");

    const inicio =
        document.getElementById("inicioCarta05");

    const lectura =
        document.getElementById("lecturaCarta05");

    const texto =
        document.getElementById("textoCarta05");

    const cursor =
        document.getElementById("cursorCarta05");

    const sorpresa =
        document.getElementById("sorpresaCarta05");

    const firma =
        document.getElementById("firmaCarta05");

    const musica =
        document.getElementById("musicaCarta05");

    const tarjetaAlbum05 = document.querySelector(
        '.tarjeta-easter[data-egg-id="5"]'
    );

    if (
        !ventana ||
        !botonCerrar ||
        !botonAbrir ||
        !botonContinuar ||
        !inicio ||
        !lectura ||
        !texto ||
        !cursor ||
        !sorpresa ||
        !firma ||
        !musica
    ) {
        console.warn(
            "No se encontraron todos los elementos del EGG05."
        );
        return;
    }

    // ==========================================
    // FRAGMENTOS DEFINITIVOS DE LA CARTA
    // ==========================================

    const fragmentos = [
        "Hola, bb. ¿Cómo estás? Espero que estés sonriendo y no con esa cara de culos tuya, JAJAJA. Quería dejarte esta pequeña cartita porque hay cositas que a veces no digo, pero que me gusta recordarte.",

        "No sé cuándo leas esto, pero estoy seguro de que te voy a extrañar un montón. Aunque probablemente nos acabemos de ver, JAJAJA. Es que extraño nuestras conversaciones, nuestras risas, nuestros paseos y hasta las tonterías que hacemos. ¡TODOOOOO! No sé cómo haces, pero siempre consigues que quiera pasar un ratito más contigo.",

        "Espero que podamos tener más tiempo para nosotros. Quiero más salidas, más abrazos, más momentos juntos y más recuerdos que algún día podamos recordar con una sonrisa. Y sí, esta es una pequeña queja: ¡YA QUIERO PASAR MÁS TIEMPO CONTIGO! JAJAJA. No sabes cuánto espero esos momentitos.",

        "Quiero que sepas que eres alguien muy especial para mí. Quizá no siempre encuentre la manera perfecta de demostrarlo, pero me encanta tenerte en mi vida. Espero que nunca te falten motivos para sonreír y que, incluso en tus días difíciles, recuerdes que tienes a alguien que piensa en ti y quiere verte feliz.\n\nCuídate mucho, ¿sííí? Que tienes a alguien esperándote.\n\nTe quiero muchísimo, mi niña. ❤️"
    ];

    // ==========================================
    // SORPRESAS ENTRE LOS FRAGMENTOS
    // ==========================================

    const sorpresas = [
        "♡ ✨ ♡",
        "💕 💗 💕",
        "♡ ¡YA QUIERO VERTE! ♡",
        "❤️"
    ];

    // ==========================================
    // VARIABLES DE CONTROL
    // ==========================================

    let parteActual = 0;
    let temporizador = null;
    let escribiendo = false;

    // Recuperar el estado real del EGG05.
    let registrado = obtenerEasterEggs().includes(5);

    // ==========================================
    // COMPROBAR SI EL EGG05 YA ESTÁ DESBLOQUEADO
    // ==========================================

    function obtenerSecretos05() {
        return obtenerEasterEggs();
    }

    // ==========================================
    // ABRIR LA VENTANA DE PRESENTACIÓN
    // ==========================================

    function abrirVentana05() {
        ventana.hidden = false;

        inicio.hidden = false;
        lectura.hidden = true;

        parteActual = 0;
        texto.textContent = "";
        sorpresa.textContent = "";
        firma.hidden = true;
        botonContinuar.hidden = true;
        cursor.hidden = true;

        musica.currentTime = 0;

        musica.play().catch(function (error) {
            console.log(
                "La reproducción necesita interacción del usuario.",
                error
            );
        });
    }

    // ==========================================
    // ABRIR DESDE EL EMOJI ESCONDIDO
    // ==========================================

    if (escondite) {
        escondite.addEventListener("click", function (evento) {
            evento.preventDefault();
            evento.stopPropagation();

            abrirVentana05();
        });
    }

    // ==========================================
    // REGISTRAR Y ABRIR LA CARTA
    // ==========================================

    botonAbrir.addEventListener("click", function () {
        inicio.hidden = true;
        lectura.hidden = false;

        parteActual = 0;

        if (!registrado) {
            guardarEasterEgg(5);
            registrado = true;
        }

        mostrarFragmento();
    });

    // ==========================================
    // EFECTO DE ESCRITURA
    // ==========================================

    function mostrarFragmento() {
        clearInterval(temporizador);

        escribiendo = true;

        texto.textContent = "";
        sorpresa.textContent = "";
        sorpresa.classList.remove("animar");

        botonContinuar.hidden = true;
        firma.hidden = true;
        cursor.hidden = false;

        const contenido = fragmentos[parteActual];
        let posicion = 0;

        temporizador = setInterval(function () {
            texto.textContent += contenido.charAt(posicion);
            posicion++;

            if (posicion >= contenido.length) {
                clearInterval(temporizador);

                escribiendo = false;
                cursor.hidden = true;

                mostrarSorpresa();
            }
        }, 38);
    }

    // ==========================================
    // MOSTRAR CORAZONES Y SORPRESAS
    // ==========================================

    function mostrarSorpresa() {
        sorpresa.textContent = sorpresas[parteActual];

        sorpresa.classList.remove("animar");

        void sorpresa.offsetWidth;

        sorpresa.classList.add("animar");

        if (parteActual === fragmentos.length - 1) {
            firma.hidden = false;
            botonContinuar.hidden = true;
        } else {
            botonContinuar.hidden = false;
        }
    }

    // ==========================================
    // AVANZAR AL SIGUIENTE FRAGMENTO
    // ==========================================

    botonContinuar.addEventListener("click", function () {
        if (escribiendo) return;

        parteActual++;

        if (parteActual < fragmentos.length) {
            mostrarFragmento();
        }
    });

    // ==========================================
    // CERRAR LA VENTANA
    // ==========================================

    function cerrarCarta() {
        clearInterval(temporizador);

        ventana.hidden = true;

        musica.pause();
        musica.currentTime = 0;

        escribiendo = false;
        cursor.hidden = true;
    }

    botonCerrar.addEventListener("click", cerrarCarta);

    // ==========================================
    // CERRAR AL PULSAR FUERA DE LA CARTA
    // ==========================================

    ventana.addEventListener("click", function (evento) {
        if (evento.target === ventana) {
            cerrarCarta();
        }
    });

    // ==========================================
    // CERRAR CON LA TECLA ESCAPE
    // ==========================================

    document.addEventListener("keydown", function (evento) {
        if (
            evento.key === "Escape" &&
            !ventana.hidden
        ) {
            cerrarCarta();
        }
    });

    // ==========================================
    // ABRIR EGG05 DESDE SU TARJETA DEL ÁLBUM
    // ==========================================

    if (tarjetaAlbum05) {
        tarjetaAlbum05.addEventListener("click", function () {
            if (obtenerSecretos05().includes(5)) {
                abrirVentana05();
            }
        });
    }
})();


// ==========================================
// EASTER EGG 06 - MOSTRAR ESTRELLAS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const botonContinuarCarta =
        document.getElementById("continuar");

    const estrellasEaster06 =
        document.querySelector(".estrellas-easter06");

    if (!estrellasEaster06) return;

    if (
        localStorage.getItem("lilyCartaLeida") === "true"
    ) {
        estrellasEaster06.classList.add("visible");
    }

    if (botonContinuarCarta) {
        botonContinuarCarta.addEventListener("click", function () {
            estrellasEaster06.classList.add("visible");
        });
    }

});


// ==========================================
// EASTER EGG 06 - ELEMENTOS PRINCIPALES
// ==========================================

const botonEstrella06 =
    document.getElementById("botonEaster06");

const ventanaRegalo06 =
    document.getElementById("ventanaEaster06");

const musica06 =
    document.getElementById("musicaEaster06");

const botonRegalo06 =
    document.getElementById("regaloEaster06");

const contenidoRegalo06 =
    document.querySelector(".contenido-easter06");

const escenario06 =
    document.getElementById("escenarioMariposas06");

const enjambre06 =
    document.getElementById("enjambreMariposas06");

const mensaje06 =
    document.getElementById("mensajeMariposas06");

let regaloAbierto06 = false;


// ==========================================
// EGG06 - AVISO PARA GIRAR EL CELULAR
// ==========================================

let avisoOrientacion06 = null;
let comprobarOrientacion06 = null;
let callbackApertura06 = null;


function abrirEaster06ConOrientacion(alAbrir) {

    if (!ventanaRegalo06) return;

    const esMovil =
        window.matchMedia("(pointer: coarse)").matches &&
        window.matchMedia("(max-width: 1024px)").matches;

    const estaVertical =
        window.matchMedia("(orientation: portrait)").matches;


    // --------------------------------------
    // ABRIR LA EXPERIENCIA
    // --------------------------------------

    function abrirVentana06() {

        ventanaRegalo06.classList.add("activo");

        if (typeof alAbrir === "function") {
            alAbrir();
        }

    }


    // --------------------------------------
    // COMPUTADORA O CELULAR HORIZONTAL
    // --------------------------------------

    if (!esMovil || !estaVertical) {

        if (avisoOrientacion06) {
            avisoOrientacion06.style.display = "none";
        }

        if (comprobarOrientacion06) {

            window.removeEventListener(
                "orientationchange",
                comprobarOrientacion06
            );

            window.removeEventListener(
                "resize",
                comprobarOrientacion06
            );

            comprobarOrientacion06 = null;
        }

        callbackApertura06 = null;

        abrirVentana06();

        return;
    }


    // --------------------------------------
    // CREAR EL AVISO
    // --------------------------------------

    if (!avisoOrientacion06) {

        avisoOrientacion06 =
            document.createElement("div");

        avisoOrientacion06.id =
            "avisoOrientacion06";

        avisoOrientacion06.innerHTML = `
            <div class="contenido-aviso-orientacion contenido-aviso-orientacion06">

                <div class="icono-girar06">📱</div>

                <h2>¡Un pequeño secreto! ♡</h2>

                <p>
                    Para disfrutar esta sorpresa,
                    gira tu celular y colócalo
                    en posición horizontal.
                </p>

                <div class="flechas-girar06">↻</div>

                <span>Te esperamos ♡</span>

            </div>
        `;

        Object.assign(avisoOrientacion06.style, {

            position: "fixed",
            inset: "0",
            zIndex: "999999",
            background: "linear-gradient(135deg, #FFF0F5, #F4A6C1, #D96C9D)",
            display: "none",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            padding: "25px",
            boxSizing: "border-box"

        });


        const estilos = document.createElement("style");

        estilos.id = "estilosAvisoOrientacion06";

        estilos.textContent = `

            .contenido-aviso-orientacion06 {

                width: 100%;
                max-width: 340px;

                background: rgba(255,255,255,.88);

                padding: 30px 24px;

                border-radius: 25px;

                box-shadow:
                    0 8px 30px rgba(150,59,101,.2);

                color: #963B65;

                box-sizing: border-box;

            }


            #avisoOrientacion06 .icono-girar06 {

                font-size: 55px;

                animation:
                    girarIcono06 2s infinite ease-in-out;

            }


            #avisoOrientacion06 h2 {

                font-size: 24px;

                margin: 15px 0;

                color: #963B65;

            }


            #avisoOrientacion06 p {

                font-size: 16px;

                line-height: 1.6;

                color: #963B65;

            }


            #avisoOrientacion06 .flechas-girar06 {

                font-size: 35px;

                margin: 12px;

                animation:
                    girarFlecha06 2s infinite ease-in-out;

            }


            #avisoOrientacion06 span {

                font-weight: bold;

                color: #963B65;

            }


            @keyframes girarIcono06 {

                0%, 100% {
                    transform: rotate(0deg);
                }

                50% {
                    transform: rotate(90deg);
                }

            }


            @keyframes girarFlecha06 {

                0%, 100% {
                    transform: rotate(0deg);
                }

                50% {
                    transform: rotate(90deg);
                }

            }

        `;

        if (!document.getElementById("estilosAvisoOrientacion06")) {
            document.head.appendChild(estilos);
        }

        document.body.appendChild(avisoOrientacion06);

    }


    // --------------------------------------
    // MOSTRAR EL AVISO
    // --------------------------------------

    avisoOrientacion06.style.display = "flex";

    callbackApertura06 = alAbrir;


    // --------------------------------------
    // COMPROBAR EL CAMBIO DE ORIENTACIÓN
    // --------------------------------------

    if (comprobarOrientacion06) {

        window.removeEventListener(
            "orientationchange",
            comprobarOrientacion06
        );

        window.removeEventListener(
            "resize",
            comprobarOrientacion06
        );

    }


    comprobarOrientacion06 = function () {

        const sigueVertical =
            window.matchMedia("(orientation: portrait)").matches;

        if (sigueVertical) return;


        // Ocultar el aviso automáticamente

        avisoOrientacion06.style.display = "none";


        // Eliminar los eventos de orientación

        window.removeEventListener(
            "orientationchange",
            comprobarOrientacion06
        );

        window.removeEventListener(
            "resize",
            comprobarOrientacion06
        );


        comprobarOrientacion06 = null;


        // Abrir la experiencia

        ventanaRegalo06.classList.add("activo");


        // Ejecutar la acción correspondiente

        if (typeof callbackApertura06 === "function") {
            callbackApertura06();
        }

        callbackApertura06 = null;

    };


    window.addEventListener(
        "orientationchange",
        comprobarOrientacion06
    );

    window.addEventListener(
        "resize",
        comprobarOrientacion06
    );

}


// ==========================================
// 1. ABRIR LA VENTANA AL PULSAR LA ESTRELLA
// ==========================================

if (botonEstrella06 && ventanaRegalo06) {

    botonEstrella06.addEventListener("click", function () {

        console.log("EGG06: ¡Estrella pulsada!");

        abrirEaster06ConOrientacion(function () {

            if (musica06) {

                musica06.play().catch(function (error) {

                    console.warn(
                        "No se pudo reproducir Euphoria:",
                        error
                    );

                });

            }

        });

    });

}


/* =========================================
   EASTER EGG 06 - REGALO Y MARIPOSAS
========================================= */

(function () {

    // ELEMENTOS HTML

    const ventana06 =
        document.getElementById("ventanaEaster06");

    const cerrar06 =
        document.getElementById("cerrarEaster06");

    const regalo06 =
        document.getElementById("regaloEaster06");


    const contenido06 = document.querySelector(
        "#ventanaEaster06 .contenido-easter06"
    );

    const escenario06 =
        document.getElementById("escenarioMariposas06");

    const enjambre06 =
        document.getElementById("enjambreMariposas06");

    const mensaje06 =
        document.getElementById("mensajeMariposas06");

    const musica06 =
        document.getElementById("musicaEaster06");


    // CONTROL DE LA SECUENCIA

    let temporizadores06 = [];

    let secuenciaCancelada06 = false;

    let regaloAbierto06 = false;


    // COMPROBAR QUE EXISTAN LOS ELEMENTOS

    if (
        !ventana06 ||
        !cerrar06 ||
        !regalo06 ||
        !contenido06 ||
        !escenario06 ||
        !enjambre06 ||
        !musica06
    ) {

        console.warn(
            "Faltan elementos HTML del Easter Egg 06."
        );

        return;

    }


    // ==========================================
    // TARJETA DEL ÁLBUM
    // ==========================================

    const tarjeta06 = document.querySelector(
        '.tarjeta-easter[data-egg-id="6"]'
    );


    if (tarjeta06) {

        tarjeta06.addEventListener("click", function (evento) {

            evento.preventDefault();

            evento.stopImmediatePropagation();


            if (tarjeta06.classList.contains("bloqueado")) {
                return;
            }


            secuenciaCancelada06 = false;


            // Desde el álbum se abre la ventana,
            // pero la música comienza al pulsar el regalo.

            abrirEaster06ConOrientacion();

        }, true);

    }


    /* =========================================
       1. CREAR MARIPOSAS CON FORMA DE TEXTO
    ========================================= */

    function formarMariposas06(frase) {

        enjambre06.innerHTML = "";


        if (mensaje06) {

            mensaje06.textContent = "";

            mensaje06.classList.remove("visible");

        }


        const canvas = document.createElement("canvas");

        const contexto = canvas.getContext("2d");


        canvas.width = 1100;

        canvas.height = 500;


        contexto.fillStyle = "#ffffff";

        contexto.font = "bold 76px Georgia";

        contexto.textAlign = "center";

        contexto.textBaseline = "middle";


        const palabras = frase.split(" ");

        const lineas = [];

        let lineaActual = "";


        palabras.forEach(function (palabra) {

            const prueba = lineaActual
                ? lineaActual + " " + palabra
                : palabra;


            if (
                contexto.measureText(prueba).width > 980 &&
                lineaActual
            ) {

                lineas.push(lineaActual);

                lineaActual = palabra;

            } else {

                lineaActual = prueba;

            }

        });


        if (lineaActual) {
            lineas.push(lineaActual);
        }


        const alturaLinea = 125;

        const alturaTotal =
            (lineas.length - 1) * alturaLinea;

        const inicioY =
            (canvas.height - alturaTotal) / 2;


        lineas.forEach(function (texto, indice) {

            contexto.fillText(
                texto,
                canvas.width / 2,
                inicioY + indice * alturaLinea
            );

        });


        const pixeles = contexto.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        ).data;


        const puntos = [];


        for (let y = 0; y < canvas.height; y += 6) {

            for (let x = 0; x < canvas.width; x += 6) {

                const posicion =
                    (y * canvas.width + x) * 4;


                if (pixeles[posicion + 3] > 100) {

                    puntos.push({
                        x: x,
                        y: y
                    });

                }

            }

        }


        const maximoMariposas = 1100;


        const salto = Math.max(
            1,
            Math.ceil(puntos.length / maximoMariposas)
        );


        const puntosFinales = puntos.filter(function (_, indice) {

            return indice % salto === 0;

        });


        puntosFinales.forEach(function (punto) {

            if (secuenciaCancelada06) return;


            const mariposa = document.createElement("span");

            mariposa.className = "mariposa06";

            mariposa.textContent = "🦋";


            mariposa.style.left =
                (Math.random() * 100) + "%";

            mariposa.style.top =
                (Math.random() * 100) + "%";

            mariposa.style.opacity = "0";


            mariposa.style.fontSize =
                (12 + Math.random() * 2) + "px";


            enjambre06.appendChild(mariposa);


            requestAnimationFrame(function () {

                if (secuenciaCancelada06) return;


                mariposa.style.left =
                    (punto.x / canvas.width * 100) + "%";

                mariposa.style.top =
                    (punto.y / canvas.height * 100) + "%";

                mariposa.style.opacity = "1";

            });

        });

    }


    /* =========================================
       2. DISPERSAR LAS MARIPOSAS
    ========================================= */

    function dispersarMariposas06() {

        const mariposas =
            enjambre06.querySelectorAll(".mariposa06");


        mariposas.forEach(function (mariposa) {

            mariposa.style.left =
                (Math.random() * 100) + "%";

            mariposa.style.top =
                (Math.random() * 100) + "%";

            mariposa.style.opacity = "0";

        });

    }


    /* =========================================
       ESCENA FINAL: VUELO MÁGICO DE MARIPOSAS
    ========================================= */

    function crearFinalMariposas06() {

        enjambre06.innerHTML = "";


        const escenario = escenario06;


        escenario.style.position = "relative";

        escenario.style.overflow = "hidden";

        escenario.style.width = "100%";

        escenario.style.height = "100vh";

        escenario.style.minHeight = "100vh";

        escenario.style.boxSizing = "border-box";

        escenario.style.padding = "0";


        enjambre06.style.position = "absolute";

        enjambre06.style.inset = "0";

        enjambre06.style.width = "100%";

        enjambre06.style.height = "100%";

        enjambre06.style.overflow = "hidden";

        enjambre06.style.pointerEvents = "none";


        if (!document.getElementById("estilosVueloFinal06")) {

            const estilos = document.createElement("style");

            estilos.id = "estilosVueloFinal06";


            estilos.textContent = `

                @keyframes vueloMariposa06 {

                    0% {
                        transform: translate3d(0, 0, 0) rotate(0deg) scale(.5);
                    }

                    20% {
                        transform: translate3d(var(--x1), var(--y1), 0) rotate(35deg) scale(1.2);
                    }

                    45% {
                        transform: translate3d(var(--x2), var(--y2), 0) rotate(-35deg) scale(.8);
                    }

                    70% {
                        transform: translate3d(var(--x3), var(--y3), 0) rotate(45deg) scale(1.35);
                    }

                    100% {
                        transform: translate3d(var(--x4), var(--y4), 0) rotate(0deg) scale(.6);
                    }

                }


                @keyframes aleteo06 {

                    0%, 100% {
                        transform: perspective(200px) rotateY(0deg) rotateZ(-8deg);
                    }

                    50% {
                        transform: perspective(200px) rotateY(65deg) rotateZ(8deg);
                    }

                }


                @keyframes brilloFinal06 {

                    0%, 100% {
                        opacity: .35;
                        filter: brightness(.8);
                    }

                    50% {
                        opacity: 1;
                        filter: brightness(1.8);
                    }

                }


                @keyframes particulaFinal06 {

                    0% {
                        transform: translateY(30px) scale(0);
                        opacity: 0;
                    }

                    20% {
                        opacity: 1;
                    }

                    100% {
                        transform: translateY(-180px) scale(1.5);
                        opacity: 0;
                    }

                }


                @keyframes corazonFinal06 {

                    0% {
                        transform: translateY(30px) scale(.5) rotate(-15deg);
                        opacity: 0;
                    }

                    20% {
                        opacity: .9;
                    }

                    100% {
                        transform: translateY(-260px) scale(1.3) rotate(20deg);
                        opacity: 0;
                    }

                }


                .mariposa-final06 {

                    position: absolute;

                    display: block;

                    line-height: 1;

                    transform-origin: center;

                    animation-name: vueloMariposa06;

                    animation-timing-function: ease-in-out;

                    animation-iteration-count: infinite;

                    will-change: transform;

                    filter: drop-shadow(0 0 9px rgba(255,255,255,.8));

                }


                .alas-final06 {

                    display: block;

                    animation: aleteo06 .32s ease-in-out infinite;

                }


                .particula-final06 {

                    position: absolute;

                    animation: particulaFinal06 3s ease-out infinite;

                    color: white;

                    text-shadow: 0 0 12px white, 0 0 22px #b8eaff;

                }


                .corazon-final06 {

                    position: absolute;

                    animation: corazonFinal06 6s ease-out infinite;

                    filter: drop-shadow(0 0 10px pink);

                }

            `;


            document.head.appendChild(estilos);

        }


        // MARIPOSAS

        for (let i = 0; i < 85; i++) {

            const mariposa = document.createElement("span");

            const alas = document.createElement("span");


            mariposa.className = "mariposa-final06";

            alas.className = "alas-final06";

            alas.textContent = "🦋";

            mariposa.appendChild(alas);


            const numero = (min, max) =>
                Math.random() * (max - min) + min;


            mariposa.style.left =
                numero(0, 100) + "%";

            mariposa.style.top =
                numero(0, 100) + "%";


            mariposa.style.fontSize =
                numero(17, 43) + "px";


            mariposa.style.setProperty(
                "--x1",
                numero(-180, 180) + "px"
            );

            mariposa.style.setProperty(
                "--y1",
                numero(-150, 150) + "px"
            );


            mariposa.style.setProperty(
                "--x2",
                numero(-220, 220) + "px"
            );

            mariposa.style.setProperty(
                "--y2",
                numero(-180, 180) + "px"
            );


            mariposa.style.setProperty(
                "--x3",
                numero(-180, 180) + "px"
            );

            mariposa.style.setProperty(
                "--y3",
                numero(-200, 200) + "px"
            );


            mariposa.style.setProperty(
                "--x4",
                numero(-250, 250) + "px"
            );

            mariposa.style.setProperty(
                "--y4",
                numero(-220, 220) + "px"
            );


            mariposa.style.animationDuration =
                numero(7, 16) + "s";

            mariposa.style.animationDelay =
                -numero(0, 15) + "s";


            enjambre06.appendChild(mariposa);

        }


        // DESTELLOS

        for (let i = 0; i < 45; i++) {

            const destello = document.createElement("span");

            destello.className = "particula-final06";

            destello.textContent =
                Math.random() > .5 ? "✦" : "✧";


            destello.style.left =
                Math.random() * 100 + "%";

            destello.style.top =
                Math.random() * 100 + "%";

            destello.style.fontSize =
                (10 + Math.random() * 18) + "px";

            destello.style.animationDelay =
                -Math.random() * 5 + "s";


            enjambre06.appendChild(destello);

        }


        // CORAZONES

        for (let i = 0; i < 16; i++) {

            const corazon = document.createElement("span");

            corazon.className = "corazon-final06";

            corazon.textContent =
                Math.random() > .5 ? "♡" : "♥";


            corazon.style.left =
                Math.random() * 100 + "%";

            corazon.style.top =
                (45 + Math.random() * 55) + "%";

            corazon.style.fontSize =
                (15 + Math.random() * 25) + "px";

            corazon.style.color =
                Math.random() > .5 ? "#ffb6dc" : "#ffffff";

            corazon.style.animationDelay =
                -Math.random() * 6 + "s";


            enjambre06.appendChild(corazon);

        }


        // PALABRAS QUE CAEN DESDE EL CIELO

        for (let i = 0; i < 14; i++) {

            const palabra = document.createElement("span");

            const esEuphoria = i % 2 === 0;


            palabra.className = esEuphoria
                ? "texto-caida06 euphoria06"
                : "texto-caida06 iloveyou06";


            palabra.textContent = esEuphoria
                ? "EUPHORIA"
                : "I LOVE YOU";


            palabra.style.left =
                (5 + Math.random() * 85) + "%";


            palabra.style.fontSize =
                (16 + Math.random() * 15) + "px";


            palabra.style.animationDuration =
                (7 + Math.random() * 8) + "s";


            palabra.style.animationDelay =
                (-Math.random() * 12) + "s";


            enjambre06.appendChild(palabra);

        }

    }


    /* =========================================
       3. SECUENCIA DE LOS TRES MENSAJES
    ========================================= */

    function iniciarSorpresa06() {

        const frases = [

            "Mariposas como las que me haces sentir en el estómago cada vez que te veo.",

            "Tú me haces sentir euforia, pasión, amor, felicidad y calma.",

            "Eres el arcoíris al final de la tormenta."

        ];


        let indice = 0;


        function mostrarSiguienteFrase() {

            if (secuenciaCancelada06) return;


            if (indice >= frases.length) {

                finalizarEaster06();

                return;

            }


            formarMariposas06(frases[indice]);

            indice++;


            temporizadores06.push(setTimeout(function () {

                if (secuenciaCancelada06) return;


                dispersarMariposas06();


                temporizadores06.push(setTimeout(function () {

                    if (!secuenciaCancelada06) {
                        mostrarSiguienteFrase();
                    }

                }, 3000));

            }, 12000));

        }


        mostrarSiguienteFrase();

    }


    /* =========================================
       4. ABRIR EL REGALO
    ========================================= */

    regalo06.addEventListener("click", function () {

        if (regaloAbierto06) return;


        regaloAbierto06 = true;

        secuenciaCancelada06 = false;


        temporizadores06.forEach(clearTimeout);

        temporizadores06 = [];


        contenido06.style.display = "none";

        escenario06.hidden = false;


        musica06.currentTime = 0;


        musica06.play().catch(function (error) {

            console.warn(
                "No se pudo reproducir la música:",
                error
            );

        });


        iniciarSorpresa06();

    });


    /* =========================================
       5. FINALIZAR Y REGISTRAR EN EL ÁLBUM
    ========================================= */

    function finalizarEaster06() {

        if (secuenciaCancelada06) return;


        crearFinalMariposas06();


        try {

            localStorage.setItem(
                "lilyEaster06Completado",
                "true"
            );

        } catch (error) {

            console.warn(
                "No se pudo guardar el estado del EGG06.",
                error
            );

        }


        if (
            typeof window.registrarEasterEgg === "function"
        ) {

            window.registrarEasterEgg(6);

        } else if (
            typeof window.guardarEasterEgg === "function"
        ) {

            window.guardarEasterEgg(6);

        }

    }


    /* =========================================
       6. CERRAR LA VENTANA
    ========================================= */

    cerrar06.addEventListener("click", function () {

        secuenciaCancelada06 = true;


        temporizadores06.forEach(function (temporizador) {

            clearTimeout(temporizador);

        });

        temporizadores06 = [];


        musica06.pause();

        musica06.currentTime = 0;


        enjambre06.innerHTML = "";


        regaloAbierto06 = false;

        escenario06.hidden = true;

        contenido06.style.display = "";


        ventana06.classList.remove("activo");

    });

})();


/* ==========================================
   EASTER EGG 03 - 100 RAZONES
   NOTITAS INTERACTIVAS
========================================== */

(() => {

    const tarjetaAlbum = document.querySelector(
        '.tarjeta-easter[data-egg-id="3"]'
    );

    const pregunta = document.getElementById("preguntaEaster03");
    const experiencia = document.getElementById("experienciaEaster03");
    const campoRespuesta = document.getElementById("respuestaEaster03");
    const botonComprobar = document.getElementById("comprobarEaster03");
    const botonCancelar = document.getElementById("cancelarEaster03");
    const botonRegresar = document.getElementById("regresarEaster03");
    const mensajeError = document.getElementById("errorEaster03");
    const contenedorNotas = document.getElementById("papelitosEaster03");
    const musica = document.getElementById("musicaEaster03");

    if (
        !tarjetaAlbum ||
        !pregunta ||
        !experiencia ||
        !campoRespuesta ||
        !botonComprobar ||
        !botonCancelar ||
        !botonRegresar ||
        !mensajeError ||
        !contenedorNotas ||
        !musica
    ) {
        console.warn("EGG03: Faltan elementos HTML.");
        return;
    }

    musica.loop = true;

    /* ==========================================
       LAS 100 RAZONES
    ========================================== */

    const razonesEaster03 = [
        "Porque tu sonrisa tiene la capacidad de mejorar cualquier día.",
        "Porque tus ojos son uno de mis lugares favoritos.",
        "Porque contigo hasta los momentos más sencillos son especiales.",
        "Porque me encanta escuchar tu voz.",
        "Porque tienes una forma única de hacerme feliz.",
        "Porque eres mi pensamiento favorito.",
        "Porque me haces sonreír incluso cuando no estoy de humor.",
        "Porque cada momento contigo se convierte en un recuerdo bonito.",
        "Porque me encanta cómo eres.",
        "Porque no necesito un motivo para quererte.",
        "Porque haces que mi corazón se sienta en casa.",
        "Porque tus abrazos son mi lugar seguro.",
        "Porque me encanta compartir mis días contigo.",
        "Porque siempre encuentro algo nuevo que admirar de ti.",
        "Porque tienes una luz que nadie más tiene.",
        "Porque me haces sentir afortunado.",
        "Porque tu felicidad también es importante para mí.",
        "Porque me encanta cuando te emocionas por algo.",
        "Porque hasta tus pequeñas ocurrencias me enamoran.",
        "Porque contigo puedo ser yo mismo.",
        "Porque me gusta imaginar nuestro futuro juntos.",
        "Porque eres una persona maravillosa.",
        "Porque tu risa es una de mis melodías favoritas.",
        "Porque me encanta aprender cosas de ti.",
        "Porque haces especiales los días ordinarios.",
        "Porque siempre quiero saber cómo estuvo tu día.",
        "Porque me gusta cuidar de ti.",
        "Porque eres una de mis mayores alegrías.",
        "Porque tus mensajes pueden cambiar mi día.",
        "Porque me encanta cuando me cuentas tus cosas.",
        "Porque tienes detalles que jamás olvido.",
        "Porque me haces sentir querido.",
        "Porque contigo el tiempo pasa demasiado rápido.",
        "Porque me encanta mirarte cuando sonríes.",
        "Porque eres mi casualidad favorita.",
        "Porque haces que la distancia valga la espera.",
        "Porque siempre encuentro razones para extrañarte.",
        "Porque me gusta pensar en todas nuestras aventuras.",
        "Porque eres especial incluso sin darte cuenta.",
        "Porque me encanta tu manera de expresarte.",
        "Porque tienes un corazón que merece mucho amor.",
        "Porque me inspiras a ser mejor.",
        "Porque quiero celebrar tus logros contigo.",
        "Porque quiero acompañarte en tus días difíciles.",
        "Porque me encanta hacerte reír.",
        "Porque tus ocurrencias nunca dejan de sorprenderme.",
        "Porque contigo puedo hablar de cualquier cosa.",
        "Porque me gusta descubrir tus gustos y preferencias.",
        "Porque cada recuerdo contigo tiene un lugar especial.",
        "Porque eres la persona que elegiría una y otra vez.",
        "Porque me encanta tu manera de ver el mundo.",
        "Porque haces que quiera escribirte mil cartas.",
        "Porque me gusta escuchar tus sueños.",
        "Porque quiero ayudarte a cumplir tus metas.",
        "Porque eres mucho más increíble de lo que imaginas.",
        "Porque me encanta cuando compartimos canciones.",
        "Porque hay canciones que ahora me recuerdan a ti.",
        "Porque tu presencia hace todo más bonito.",
        "Porque me gusta hasta quedarme en silencio contigo.",
        "Porque eres mi persona favorita para compartir momentos.",
        "Porque me haces creer en los pequeños detalles.",
        "Porque me encanta sorprenderte.",
        "Porque quiero seguir creando recuerdos a tu lado.",
        "Porque cada día encuentro algo más que amar de ti.",
        "Porque tus palabras pueden tranquilizarme.",
        "Porque me encanta cuando me dedicas tu tiempo.",
        "Porque eres una parte preciosa de mi historia.",
        "Porque quiero verte cumplir todos tus sueños.",
        "Porque me gusta imaginarte sonriendo.",
        "Porque hasta extrañarte tiene algo bonito.",
        "Porque me encanta tu forma de ser cariñosa.",
        "Porque haces que mi mundo sea más colorido.",
        "Porque quiero conocer cada versión de ti.",
        "Porque no me canso de elegirte.",
        "Porque eres mi pensamiento antes de dormir.",
        "Porque también eres mi pensamiento al despertar.",
        "Porque me encanta compartir mis alegrías contigo.",
        "Porque quiero estar presente en tus momentos importantes.",
        "Porque me haces sentir que vale la pena intentarlo.",
        "Porque tienes una manera preciosa de existir.",
        "Porque me encanta cuando hablamos durante horas.",
        "Porque siempre quiero saber más de ti.",
        "Porque eres mi capítulo favorito.",
        "Porque contigo quiero que existan muchos mañanas.",
        "Porque me encanta la confianza que construimos.",
        "Porque quiero seguir aprendiendo a quererte mejor.",
        "Porque tus abrazos hacen falta cuando no estás.",
        "Porque eres una personita irrepetible.",
        "Porque me encanta pensar en nuestro primer encuentro.",
        "Porque quiero que tengamos muchísimas primeras veces más.",
        "Porque haces que los días tengan algo que esperar.",
        "Porque me encanta celebrar cada pequeño logro tuyo.",
        "Porque quiero ser alguien con quien puedas contar.",
        "Porque me gusta cuidarte en los pequeños detalles.",
        "Porque eres una razón para sonreír sin darme cuenta.",
        "Porque mi cariño por ti no cabe en cien papelitos.",
        "Porque cada día contigo es un regalo.",
        "Porque entre tantas personas, mi corazón te eligió a ti.",
        "Porque eres tú, y eso siempre será suficiente.",
        "Porque si volviera a empezar, volvería a buscarte."
    ];

    let notaAbierta = null;

    /* ==========================================
       COMPROBAR SI YA FUE COMPLETADO
    ========================================== */

    function egg03EstaCompletado() {

        try {

            const guardados = JSON.parse(
                localStorage.getItem("lilySugarEasterEggs") || "[]"
            );

            return Array.isArray(guardados) &&
                guardados.some(id => Number(id) === 3);

        } catch (error) {
            return false;
        }

    }

    /* ==========================================
       REGISTRAR EL EASTER EGG
    ========================================== */

    function egg03Registrar() {

        if (typeof window.registrarEasterEgg === "function") {

            window.registrarEasterEgg(3);

        } else if (typeof window.guardarEasterEgg === "function") {

            window.guardarEasterEgg(3);

        } else {

            try {

                const guardados = JSON.parse(
                    localStorage.getItem("lilySugarEasterEggs") || "[]"
                );

                if (
                    Array.isArray(guardados) &&
                    !guardados.some(id => Number(id) === 3)
                ) {
                    guardados.push(3);

                    localStorage.setItem(
                        "lilySugarEasterEggs",
                        JSON.stringify(guardados)
                    );
                }

            } catch (error) {
                console.warn("No se pudo registrar el EGG03.", error);
            }

        }

        tarjetaAlbum.classList.remove("bloqueado");

    }

    /* ==========================================
       CREAR LAS 100 NOTITAS
    ========================================== */

    function egg03CrearNotas() {

        if (contenedorNotas.dataset.creadas === "true") return;

        contenedorNotas.innerHTML = "";

        razonesEaster03.forEach((frase, indice) => {

            const nota = document.createElement("button");

            nota.type = "button";
            nota.className = "egg03-papelito";
            nota.style.animationDelay = `${indice * 0.025}s`;

            nota.setAttribute(
                "aria-label",
                `Abrir notita número ${indice + 1}`
            );

            nota.innerHTML = `
                <span class="egg03-numero">
                    NOTITA ${String(indice + 1).padStart(2, "0")}
                </span>

                <span class="egg03-icono-nota">♡</span>
            `;

            nota.addEventListener("click", () => {
                egg03AbrirNota(indice, frase);
            });

            contenedorNotas.appendChild(nota);

        });

        contenedorNotas.dataset.creadas = "true";

    }

    /* ==========================================
       ABRIR UNA NOTITA
    ========================================== */

    function egg03AbrirNota(numero, frase) {

        if (notaAbierta) {
            notaAbierta.remove();
        }

        notaAbierta = document.createElement("div");
        notaAbierta.className = "egg03-nota-abierta";

        notaAbierta.innerHTML = `
            <div class="egg03-nota-contenido"
                 role="dialog"
                 aria-modal="true"
                 aria-label="Tu notita especial">

                <span class="egg03-nota-numero">
                    UNA RAZÓN PARA QUERERTE · ${String(numero + 1).padStart(2, "0")}
                </span>

                <p class="egg03-nota-frase"></p>

                <button type="button" class="egg03-cerrar-nota">
                    ♡ VOLVER A LAS NOTITAS ♡
                </button>

            </div>
        `;

        notaAbierta.querySelector(
            ".egg03-nota-frase"
        ).textContent = frase;

        const botonCerrar = notaAbierta.querySelector(
            ".egg03-cerrar-nota"
        );

        botonCerrar.addEventListener("click", egg03CerrarNota);

        notaAbierta.addEventListener("click", (evento) => {

            if (evento.target === notaAbierta) {
                egg03CerrarNota();
            }

        });

        experiencia.appendChild(notaAbierta);

        botonCerrar.focus();

    }

    /* ==========================================
       CERRAR LA NOTITA
    ========================================== */

    function egg03CerrarNota() {

        if (notaAbierta) {
            notaAbierta.remove();
            notaAbierta = null;
        }

    }

    /* ==========================================
       ENTRAR A LA EXPERIENCIA
    ========================================== */

    function egg03Entrar() {

        pregunta.hidden = true;
        experiencia.hidden = false;

        egg03CrearNotas();

        musica.currentTime = 0;

        musica.play().catch(() => {
            console.log("La música necesita interacción del usuario.");
        });

    }

    /* ==========================================
       REGRESAR AL ÁLBUM
    ========================================== */

    function egg03VolverAlbum() {

        egg03CerrarNota();

        pregunta.hidden = true;
        experiencia.hidden = true;

        musica.pause();
        musica.currentTime = 0;

        campoRespuesta.value = "";
        mensajeError.textContent = "";

    }

    /* ==========================================
       ABRIR DESDE LA TARJETA DEL ÁLBUM
    ========================================== */

    tarjetaAlbum.addEventListener("click", (evento) => {

        evento.preventDefault();
        evento.stopImmediatePropagation();

        if (egg03EstaCompletado()) {

            tarjetaAlbum.classList.remove("bloqueado");
            egg03Entrar();

        } else {

            pregunta.hidden = false;
            experiencia.hidden = true;

            campoRespuesta.value = "";
            mensajeError.textContent = "";

            campoRespuesta.focus();

        }

    }, true);

    /* ==========================================
       COMPROBAR RESPUESTA
    ========================================== */

    function egg03ComprobarRespuesta() {

        const respuesta = campoRespuesta.value
            .trim()
            .toLowerCase();

        if (respuesta === "butter") {

            mensajeError.textContent = "";

            egg03Registrar();
            egg03Entrar();

        } else {

            mensajeError.textContent =
                "Mmm... esa no es. ¡Inténtalo otra vez, amor! ♡";

            campoRespuesta.focus();
            campoRespuesta.select();

        }

    }

    botonComprobar.addEventListener(
        "click",
        egg03ComprobarRespuesta
    );

    campoRespuesta.addEventListener("keydown", (evento) => {

        if (evento.key === "Enter") {
            evento.preventDefault();
            egg03ComprobarRespuesta();
        }

    });

    /* ==========================================
       BOTONES PARA REGRESAR
    ========================================== */

    botonCancelar.addEventListener(
        "click",
        egg03VolverAlbum
    );

    botonRegresar.addEventListener(
        "click",
        egg03VolverAlbum
    );

    /* ==========================================
       CERRAR NOTITA CON ESCAPE
    ========================================== */

    document.addEventListener("keydown", (evento) => {

        if (evento.key === "Escape" && notaAbierta) {
            egg03CerrarNota();
        }

    });

    /* ==========================================
       RESTAURAR ESTADO DESBLOQUEADO
    ========================================== */

    if (egg03EstaCompletado()) {
        tarjetaAlbum.classList.remove("bloqueado");
    }

})();


/* =========================================
   PISTA DEL TESORO - CHIBI I LOVE YOU
========================================= */

(() => {

    const chibi = document.getElementById("chibiPistaTesoro");
    const burbuja = document.getElementById("burbujaPistaTesoro");

    if (!chibi || !burbuja) return;

    let temporizadorPista = null;

    chibi.addEventListener("click", () => {

        clearTimeout(temporizadorPista);

        burbuja.hidden = false;

        temporizadorPista = setTimeout(() => {

            burbuja.hidden = true;

        }, 3000);

    });

})();
