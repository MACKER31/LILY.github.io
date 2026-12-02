
// =============================================
// LILY SUGAR - EASTER EGG 07
// ROMPECABEZAS DE 16 PIEZAS
// =============================================

document.addEventListener("DOMContentLoaded", function () {

    // ELEMENTOS DEL MODAL

    const modal = document.getElementById("ventanaPuzzle07");
    const bienvenida = document.getElementById("bienvenidaPuzzle07");
    const juego = document.getElementById("juegoPuzzle07");
    const pantallaFinal = document.getElementById("finalPuzzle07");

    const botonIniciar = document.getElementById("iniciarPuzzle07");
    const botonCerrar = document.getElementById("cerrarPuzzle07");
    const botonCerrarJuego = document.getElementById("cerrarJuego07");
    const botonVolver = document.getElementById("volverAlbum07");

    const tablero = document.getElementById("tableroPuzzle07");
    const contenedorPiezas = document.getElementById("contenedorPiezas07");
    const estado = document.getElementById("estadoPuzzle07");

    const musica = document.getElementById("musicaPuzzle07");

    const mariposa = document.querySelector('[data-escondite="7"]');
    const tarjetaAlbum = document.querySelector('.tarjeta-easter[data-egg-id="7"]');

    // CONFIGURACIÓN

    const IMAGEN = "imagenes/rompecabezas-07.png";
    const RUTA_MUSICA = "musica/easter-07.mp3";

    const TOTAL_PIEZAS = 16;

    const CLAVE_PROGRESO = "lilyPuzzle07Progreso";
    const CLAVE_COMPLETADO = "lilyPuzzle07Completado";
    const CLAVE_EASTER = "lilySugarEasterEggs";

    let piezasCorrectas = [];
    let arrastrando = null;
    let finalizado = false;

    // COMPROBAR ELEMENTOS

    if (
        !modal ||
        !bienvenida ||
        !juego ||
        !pantallaFinal ||
        !botonIniciar ||
        !tablero ||
        !contenedorPiezas ||
        !musica
    ) {
        console.error("EASTER EGG 07: Faltan elementos HTML del rompecabezas.");
        return;
    }

    // =========================================
    // FUNCIONES DE ALMACENAMIENTO
    // =========================================

    function obtenerGuardados() {

        try {
            return JSON.parse(
                localStorage.getItem(CLAVE_EASTER) || "[]"
            ).map(Number);

        } catch (error) {
            return [];
        }
    }

    function guardarEasterEgg() {

        const guardados = obtenerGuardados();

        if (!guardados.includes(7)) {

            guardados.push(7);

            localStorage.setItem(
                CLAVE_EASTER,
                JSON.stringify(guardados)
            );
        }

        if (typeof window.registrarEasterEgg === "function") {
            window.registrarEasterEgg(7);
        }
    }

    function guardarProgreso() {

        localStorage.setItem(
            CLAVE_PROGRESO,
            JSON.stringify(piezasCorrectas)
        );
    }

    function obtenerProgreso() {

        try {

            const datos = JSON.parse(
                localStorage.getItem(CLAVE_PROGRESO) || "[]"
            );

            if (!Array.isArray(datos)) return [];

            return [...new Set(
                datos.map(Number).filter(function(numero) {
                    return Number.isInteger(numero) &&
                        numero >= 0 &&
                        numero < TOTAL_PIEZAS;
                })
            )];

        } catch (error) {
            return [];
        }
    }

    function estaCompletado() {

        return localStorage.getItem(CLAVE_COMPLETADO) === "true";
    }

    // =========================================
    // ABRIR Y CERRAR MODAL
    // =========================================

    function abrirModal() {

        modal.hidden = false;
        modal.style.display = "flex";

        bienvenida.hidden = true;
        juego.hidden = true;
        pantallaFinal.hidden = true;

        if (estaCompletado()) {
            mostrarFinal();
        } else {
            bienvenida.hidden = false;
        }
    }

    function cerrarModal() {

        modal.hidden = true;
        modal.style.display = "none";

        detenerMusica();
    }

    if (mariposa) {

        mariposa.addEventListener("click", function(event) {

            event.preventDefault();
            abrirModal();

        });
    }

    if (tarjetaAlbum) {

        tarjetaAlbum.addEventListener("click", function(event) {

            if (event.target.closest("button, a")) return;

            abrirModal();

        });
    }

    if (botonCerrar) {
        botonCerrar.addEventListener("click", cerrarModal);
    }

    if (botonCerrarJuego) {
        botonCerrarJuego.addEventListener("click", cerrarModal);
    }

    if (botonVolver) {
        botonVolver.addEventListener("click", cerrarModal);
    }

    // =========================================
    // MÚSICA DEL ROMPECABEZAS
    // =========================================

    musica.src = RUTA_MUSICA;
    musica.loop = true;
    musica.preload = "auto";
    musica.volume = 1;
    musica.muted = false;

    function iniciarMusica() {

        musica.pause();
        musica.currentTime = 0;
        musica.volume = 1;
        musica.muted = false;

        const reproduccion = musica.play();

        if (reproduccion !== undefined) {

            reproduccion.catch(function(error) {

                console.error(
                    "No se pudo reproducir musica/easter-07.mp3:",
                    error
                );

            });
        }
    }

    function detenerMusica() {

        musica.pause();
        musica.currentTime = 0;
    }

    // =========================================
    // INICIAR ROMPECABEZAS
    // =========================================

    botonIniciar.addEventListener("click", function() {

        bienvenida.hidden = true;
        pantallaFinal.hidden = true;
        juego.hidden = false;

        finalizado = false;

        iniciarMusica();
        crearPuzzle();
    });

    // =========================================
    // CREAR TABLERO
    // =========================================

    function crearPuzzle() {

        tablero.innerHTML = "";
        contenedorPiezas.innerHTML = "";

        piezasCorrectas = obtenerProgreso();

        tablero.style.display = "grid";
        tablero.style.gridTemplateColumns = "repeat(4, 1fr)";
        tablero.style.gridTemplateRows = "repeat(4, 1fr)";
        tablero.style.aspectRatio = "1 / 1";
        tablero.style.position = "relative";

        contenedorPiezas.style.display = "grid";
        contenedorPiezas.style.gridTemplateColumns = "repeat(4, 1fr)";
        contenedorPiezas.style.gap = "8px";

        // CREAR 16 CASILLAS

        for (let i = 0; i < TOTAL_PIEZAS; i++) {

            const casilla = document.createElement("div");

            casilla.className = "casilla-puzzle07";
            casilla.dataset.posicion = i;

            casilla.style.cssText = `
                position: relative;
                aspect-ratio: 1 / 1;
                border: 1px dashed rgba(255,255,255,.55);
                background: rgba(255,255,255,.10);
                overflow: hidden;
                box-sizing: border-box;
            `;

            casilla.addEventListener("dragover", permitirSoltar);
            casilla.addEventListener("drop", soltarPieza);

            tablero.appendChild(casilla);

            if (piezasCorrectas.includes(i)) {
                colocarPiezaCorrecta(i, casilla);
            }
        }

        // MEZCLAR LAS PIEZAS QUE FALTAN

        const disponibles = [];

        for (let i = 0; i < TOTAL_PIEZAS; i++) {

            if (!piezasCorrectas.includes(i)) {
                disponibles.push(i);
            }
        }

        mezclar(disponibles);

        disponibles.forEach(function(numero) {
            crearPieza(numero);
        });

        actualizarEstado();
        comprobarVictoria();
    }

    // =========================================
    // MEZCLAR PIEZAS
    // =========================================

    function mezclar(array) {

        for (let i = array.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [array[i], array[j]] = [array[j], array[i]];
        }

        return array;
    }

    // =========================================
    // CREAR PIEZA ARRASTRABLE
    // =========================================

    function crearPieza(numero) {

        const pieza = document.createElement("div");

        pieza.className = "pieza-puzzle07";
        pieza.dataset.numero = numero;

        const fila = Math.floor(numero / 4);
        const columna = numero % 4;

        pieza.style.cssText = `
            aspect-ratio: 1 / 1;
            background-image: url("${IMAGEN}");
            background-size: 400% 400%;
            background-position: ${columna * 100 / 3}% ${fila * 100 / 3}%;
            background-repeat: no-repeat;
            border: 2px solid white;
            border-radius: 5px;
            cursor: grab;
            touch-action: none;
            box-sizing: border-box;
            user-select: none;
        `;

        pieza.draggable = true;

        pieza.addEventListener("dragstart", function(event) {

            arrastrando = pieza;

            event.dataTransfer.setData(
                "text/plain",
                numero
            );

            event.dataTransfer.effectAllowed = "move";
        });

        pieza.addEventListener("pointerdown", iniciarArrastrePointer);

        contenedorPiezas.appendChild(pieza);
    }

    // =========================================
    // COLOCAR PIEZA CORRECTA
    // =========================================

    function colocarPiezaCorrecta(numero, casilla) {

        const fila = Math.floor(numero / 4);
        const columna = numero % 4;

        casilla.innerHTML = "";

        const pieza = document.createElement("div");

        pieza.className = "pieza-correcta07";

        pieza.style.cssText = `
            width: 100%;
            height: 100%;
            background-image: url("${IMAGEN}");
            background-size: 400% 400%;
            background-position: ${columna * 100 / 3}% ${fila * 100 / 3}%;
            background-repeat: no-repeat;
        `;

        casilla.appendChild(pieza);
        casilla.dataset.resuelta = "true";
    }

    // =========================================
    // ARRASTRE CON RATÓN
    // =========================================

    function permitirSoltar(event) {

        event.preventDefault();

        event.dataTransfer.dropEffect = "move";
    }

    function soltarPieza(event) {

        event.preventDefault();

        if (!arrastrando) return;

        const numero = Number(arrastrando.dataset.numero);
        const posicion = Number(event.currentTarget.dataset.posicion);

        if (
            numero === posicion &&
            event.currentTarget.dataset.resuelta !== "true"
        ) {

            colocarPiezaCorrecta(
                numero,
                event.currentTarget
            );

            piezasCorrectas.push(numero);

            piezasCorrectas.sort(function(a, b) {
                return a - b;
            });

            guardarProgreso();

            arrastrando.remove();
            arrastrando = null;

            actualizarEstado();
            comprobarVictoria();

        } else {

            arrastrando.style.animation = "sacudir07 .25s";

            setTimeout(function() {
                if (arrastrando) {
                    arrastrando.style.animation = "";
                }
                arrastrando = null;
            }, 250);
        }
    }

    // =========================================
    // ARRASTRE TÁCTIL Y CON PUNTERO
    // =========================================

    let piezaPointer = null;
    let fantasmaPointer = null;

    function iniciarArrastrePointer(event) {

        if (event.pointerType === "mouse") return;
        if (piezaPointer) return;

        event.preventDefault();

        piezaPointer = event.currentTarget;

        fantasmaPointer = piezaPointer.cloneNode(true);

        fantasmaPointer.style.cssText += `
            position: fixed;
            width: 75px;
            height: 75px;
            z-index: 999999;
            pointer-events: none;
            opacity: .9;
            transform: translate(-50%, -50%);
        `;

        document.body.appendChild(fantasmaPointer);

        moverFantasma(event);

        document.addEventListener("pointermove", moverFantasma);
        document.addEventListener(
            "pointerup",
            terminarArrastrePointer,
            { once: true }
        );

        document.addEventListener(
            "pointercancel",
            limpiarArrastrePointer,
            { once: true }
        );
    }

    function moverFantasma(event) {

        if (!fantasmaPointer) return;

        fantasmaPointer.style.left = event.clientX + "px";
        fantasmaPointer.style.top = event.clientY + "px";
    }

    function terminarArrastrePointer(event) {

        if (!piezaPointer) return;

        const elemento = document.elementFromPoint(
            event.clientX,
            event.clientY
        );

        const casilla = elemento
            ? elemento.closest(".casilla-puzzle07")
            : null;

        if (casilla) {

            const numero = Number(piezaPointer.dataset.numero);
            const posicion = Number(casilla.dataset.posicion);

            if (
                numero === posicion &&
                casilla.dataset.resuelta !== "true"
            ) {

                colocarPiezaCorrecta(numero, casilla);

                piezasCorrectas.push(numero);

                piezasCorrectas.sort(function(a, b) {
                    return a - b;
                });

                guardarProgreso();

                piezaPointer.remove();

                actualizarEstado();
                comprobarVictoria();
            }
        }

        limpiarArrastrePointer();
    }

    function limpiarArrastrePointer() {

        document.removeEventListener("pointermove", moverFantasma);

        if (fantasmaPointer) {
            fantasmaPointer.remove();
        }

        piezaPointer = null;
        fantasmaPointer = null;
    }

    // =========================================
    // ACTUALIZAR PROGRESO
    // =========================================

    function actualizarEstado() {

        if (estado) {

            estado.textContent =
                "PIEZAS COMPLETADAS: " +
                piezasCorrectas.length +
                " / " +
                TOTAL_PIEZAS;
        }
    }

    // =========================================
    // COMPROBAR VICTORIA
    // =========================================

    function comprobarVictoria() {

        if (
            piezasCorrectas.length === TOTAL_PIEZAS &&
            !finalizado
        ) {
            completarPuzzle();
        }
    }

    // =========================================
    // COMPLETAR ROMPECABEZAS
    // =========================================

    function completarPuzzle() {

        if (finalizado) return;

        finalizado = true;

        localStorage.setItem(
            CLAVE_COMPLETADO,
            "true"
        );

        localStorage.removeItem(CLAVE_PROGRESO);

        guardarEasterEgg();

        detenerMusica();

        mostrarFinal();
    }

    // =========================================
    // MOSTRAR PANTALLA FINAL
    // =========================================

    function mostrarFinal() {

        bienvenida.hidden = true;
        juego.hidden = true;
        pantallaFinal.hidden = false;

        modal.hidden = false;
        modal.style.display = "flex";

        finalizado = true;
    }

    // =========================================
    // ESTILOS DE ANIMACIÓN
    // =========================================

    if (!document.getElementById("estilosPuzzle07")) {

        const estilos = document.createElement("style");

        estilos.id = "estilosPuzzle07";

        estilos.textContent = `

            #ventanaPuzzle07[hidden],
            #bienvenidaPuzzle07[hidden],
            #juegoPuzzle07[hidden],
            #finalPuzzle07[hidden] {
                display: none !important;
            }

            @keyframes sacudir07 {

                0%, 100% {
                    transform: translateX(0);
                }

                25% {
                    transform: translateX(-5px);
                }

                75% {
                    transform: translateX(5px);
                }
            }

            .pieza-puzzle07:active {
                cursor: grabbing;
                transform: scale(.96);
            }

            .casilla-puzzle07[data-resuelta="true"] {
                border: 1px solid rgba(255,255,255,.35);
            }

        `;

        document.head.appendChild(estilos);
    }

    console.log(
        "EASTER EGG 07: Rompecabezas cargado correctamente."
    );

});
