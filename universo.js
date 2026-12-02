
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// =============================================
// LILY SUGAR - UNIVERSO 3D MEJORADO ♡
// =============================================

// ELEMENTOS HTML

const contenedor = document.getElementById("escena3D");
const pantallaEntrada = document.getElementById("pantallaEntrada");
const botonEntrar = document.getElementById("btnEntrar");
const pantallaCarga = document.getElementById("cargando");

const modal = document.getElementById("modalRecuerdo");
const contenidoModal = document.getElementById("contenidoRecuerdo");
const cerrarModal = document.getElementById("cerrarModal");

const musica = document.getElementById("musicaUniverso");
const botonMusica = document.getElementById("btnMusica");
const controlVolumen = document.getElementById("volumenMusica");
const botonCentrar = document.getElementById("btnVistaCompleta");
const aviso = document.getElementById("avisoInteraccion");

// =============================================
// CONFIGURACIÓN
// =============================================

const TOTAL_FOTOS = 17;

const CARPETA_FOTOS = "FOTOS FINALES/";
const ARCHIVO_VIDEO = "FOTOS FINALES/VIDEO1.mp4";

const EXTENSIONES_FOTOS = [
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".avif"
];

const colores = [
    0xff8bcf,
    0x8caaff,
    0xc89aff,
    0xffffff,
    0x75d9ff
];

// =============================================
// ESCENA THREE.JS
// =============================================

const escena = new THREE.Scene();

escena.background = new THREE.Color(0x080817);
escena.fog = new THREE.FogExp2(0x080817, 0.0025);

const camara = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camara.position.set(0, 4, 35);

const renderizador = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: "high-performance"
});

renderizador.setPixelRatio(
    Math.min(window.devicePixelRatio, 1.8)
);

renderizador.setSize(
    window.innerWidth,
    window.innerHeight
);

renderizador.outputColorSpace = THREE.SRGBColorSpace;
renderizador.toneMapping = THREE.ACESFilmicToneMapping;
renderizador.toneMappingExposure = 1.25;

contenedor.appendChild(renderizador.domElement);

// =============================================
// CÁMARA Y EXPLORACIÓN LIBRE
// =============================================

const controles = new OrbitControls(
    camara,
    renderizador.domElement
);

controles.enableDamping = true;
controles.dampingFactor = 0.045;

controles.enablePan = true;
controles.enableZoom = true;
controles.enableRotate = true;

controles.minDistance = 5;
controles.maxDistance = 85;

controles.maxPolarAngle = Math.PI;
controles.minPolarAngle = 0;

controles.target.set(0, 0, 0);

// =============================================
// ILUMINACIÓN
// =============================================

const luzAmbiente = new THREE.AmbientLight(
    0xaaaaff,
    1.8
);

escena.add(luzAmbiente);

const luzRosa = new THREE.PointLight(
    0xff62c7,
    100,
    45
);

luzRosa.position.set(5, 5, 5);
escena.add(luzRosa);

const luzAzul = new THREE.PointLight(
    0x638bff,
    90,
    45
);

luzAzul.position.set(-7, -3, -5);
escena.add(luzAzul);

const luzBlanca = new THREE.PointLight(
    0xffffff,
    60,
    35
);

luzBlanca.position.set(0, 7, 0);
escena.add(luzBlanca);

// =============================================
// UTILIDADES
// =============================================

const objetosInteractivos = [];
const elementosAnimados = [];

const reloj = new THREE.Clock();

function numeroAleatorio(min, max) {
    return Math.random() * (max - min) + min;
}

function posicionEsferica(radio) {

    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    return new THREE.Vector3(
        radio * Math.sin(phi) * Math.cos(theta),
        radio * Math.cos(phi),
        radio * Math.sin(phi) * Math.sin(theta)
    );
}

// =============================================
// GALAXIA DE ESTRELLAS
// =============================================

function crearEstrellas() {

    const cantidad = 6500;

    const posiciones = new Float32Array(cantidad * 3);
    const coloresEstrellas = new Float32Array(cantidad * 3);
    const tamanos = new Float32Array(cantidad);

    const colorA = new THREE.Color(0xffa8df);
    const colorB = new THREE.Color(0x91aaff);
    const colorC = new THREE.Color(0xffffff);

    for (let i = 0; i < cantidad; i++) {

        const posicion = posicionEsferica(
            numeroAleatorio(12, 100)
        );

        posiciones[i * 3] = posicion.x;
        posiciones[i * 3 + 1] = posicion.y;
        posiciones[i * 3 + 2] = posicion.z;

        const seleccion = Math.random();

        let color;

        if (seleccion < 0.35) {
            color = colorA;
        } else if (seleccion < 0.7) {
            color = colorB;
        } else {
            color = colorC;
        }

        coloresEstrellas[i * 3] = color.r;
        coloresEstrellas[i * 3 + 1] = color.g;
        coloresEstrellas[i * 3 + 2] = color.b;

        tamanos[i] = numeroAleatorio(0.5, 2.5);
    }

    const geometria = new THREE.BufferGeometry();

    geometria.setAttribute(
        "position",
        new THREE.BufferAttribute(posiciones, 3)
    );

    geometria.setAttribute(
        "color",
        new THREE.BufferAttribute(coloresEstrellas, 3)
    );

    geometria.setAttribute(
        "size",
        new THREE.BufferAttribute(tamanos, 1)
    );

    const material = new THREE.PointsMaterial({
        size: 0.13,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const estrellas = new THREE.Points(
        geometria,
        material
    );

    escena.add(estrellas);

    elementosAnimados.push({
        objeto: estrellas,
        velocidad: 0.00012
    });
}

crearEstrellas();

// =============================================
// NEBULOSAS DE PARTÍCULAS
// =============================================

function crearNebulosa(color, posicion, cantidad = 1000) {

    const posiciones = [];

    for (let i = 0; i < cantidad; i++) {

        posiciones.push(
            numeroAleatorio(-8, 8),
            numeroAleatorio(-5, 5),
            numeroAleatorio(-4, 4)
        );
    }

    const geometria = new THREE.BufferGeometry();

    geometria.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(posiciones, 3)
    );

    const material = new THREE.PointsMaterial({
        color,
        size: 0.12,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const nebulosa = new THREE.Points(
        geometria,
        material
    );

    nebulosa.position.copy(posicion);

    escena.add(nebulosa);

    elementosAnimados.push({
        objeto: nebulosa,
        velocidad: 0.0003
    });
}

crearNebulosa(
    0x9d58d8,
    new THREE.Vector3(-10, 5, -12)
);

crearNebulosa(
    0x456bd8,
    new THREE.Vector3(12, -5, -10)
);

crearNebulosa(
    0xf36cbb,
    new THREE.Vector3(0, 12, -15)
);

// =============================================
// CORAZÓN CENTRAL MEJORADO ♡
// =============================================

const grupoCorazon = new THREE.Group();

escena.add(grupoCorazon);

const cantidadCorazon = 5200;

const puntosCorazon = [];
const fasesCorazon = [];

const posicionesCorazon = new Float32Array(
    cantidadCorazon * 3
);

const posicionesBaseCorazon = new Float32Array(
    cantidadCorazon * 3
);

const coloresCorazon = new Float32Array(
    cantidadCorazon * 3
);

const colorRosa = new THREE.Color(0xff65c6);
const colorAzul = new THREE.Color(0x83aaff);
const colorBlanco = new THREE.Color(0xffffff);

for (let i = 0; i < cantidadCorazon; i++) {

    const t = Math.random() * Math.PI * 2;
    const escala = Math.sqrt(Math.random());

    const x = 16 * Math.pow(Math.sin(t), 3);

    const y =
        13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t);

    const profundidad = numeroAleatorio(-1.8, 1.8);

    const punto = new THREE.Vector3(
        x * escala * 0.29,
        y * escala * 0.29,
        profundidad
    );

    puntosCorazon.push(punto);

    posicionesBaseCorazon[i * 3] = punto.x;
    posicionesBaseCorazon[i * 3 + 1] = punto.y;
    posicionesBaseCorazon[i * 3 + 2] = punto.z;

    posicionesCorazon[i * 3] = punto.x;
    posicionesCorazon[i * 3 + 1] = punto.y;
    posicionesCorazon[i * 3 + 2] = punto.z;

    fasesCorazon.push(Math.random() * Math.PI * 2);

    const mezcla = Math.random();

    let color;

    if (mezcla < 0.48) {
        color = colorRosa;
    } else if (mezcla < 0.82) {
        color = colorAzul;
    } else {
        color = colorBlanco;
    }

    coloresCorazon[i * 3] = color.r;
    coloresCorazon[i * 3 + 1] = color.g;
    coloresCorazon[i * 3 + 2] = color.b;
}

const geometriaCorazon = new THREE.BufferGeometry();

const atributoPosicionCorazon = new THREE.BufferAttribute(
    posicionesCorazon,
    3
);

atributoPosicionCorazon.setUsage(THREE.DynamicDrawUsage);

geometriaCorazon.setAttribute(
    "position",
    atributoPosicionCorazon
);

geometriaCorazon.setAttribute(
    "color",
    new THREE.BufferAttribute(coloresCorazon, 3)
);

const materialCorazon = new THREE.PointsMaterial({
    size: 0.115,
    vertexColors: true,
    transparent: true,
    opacity: 1,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
});

const corazon = new THREE.Points(
    geometriaCorazon,
    materialCorazon
);

corazon.frustumCulled = false;

grupoCorazon.add(corazon);

// =============================================
// AURA MULTICAPA DEL CORAZÓN
// =============================================

const auraPrincipal = new THREE.Mesh(
    new THREE.SphereGeometry(4.7, 40, 40),
    new THREE.MeshBasicMaterial({
        color: 0xd64cff,
        transparent: true,
        opacity: 0.055,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    })
);

grupoCorazon.add(auraPrincipal);

const auraRosa = new THREE.Mesh(
    new THREE.SphereGeometry(3.9, 32, 32),
    new THREE.MeshBasicMaterial({
        color: 0xff58c9,
        transparent: true,
        opacity: 0.045,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    })
);

grupoCorazon.add(auraRosa);

const auraAzul = new THREE.Mesh(
    new THREE.SphereGeometry(5.4, 32, 32),
    new THREE.MeshBasicMaterial({
        color: 0x638bff,
        transparent: true,
        opacity: 0.035,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    })
);

grupoCorazon.add(auraAzul);

// =============================================
// ÓRBITAS LUMINOSAS DEL CORAZÓN
// =============================================

const grupoOrbitas = new THREE.Group();

grupoCorazon.add(grupoOrbitas);

function crearOrbita(radio, grosor, color, inclinacion) {

    const geometria = new THREE.TorusGeometry(
        radio,
        grosor,
        8,
        160
    );

    const material = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.48,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const anillo = new THREE.Mesh(
        geometria,
        material
    );

    anillo.rotation.x = inclinacion;
    anillo.rotation.y = inclinacion * 0.65;

    grupoOrbitas.add(anillo);

    return anillo;
}

const orbitaRosa = crearOrbita(
    5.9,
    0.025,
    0xff83d7,
    0.45
);

const orbitaAzul = crearOrbita(
    6.5,
    0.018,
    0x76aaff,
    -0.55
);

const orbitaVioleta = crearOrbita(
    7.1,
    0.014,
    0xc78aff,
    0.95
);

// Destellos que recorren las órbitas

function crearDestellosOrbitas() {

    const cantidad = 180;

    const posiciones = new Float32Array(cantidad * 3);
    const colores = new Float32Array(cantidad * 3);

    const colorA = new THREE.Color(0xffa4e4);
    const colorB = new THREE.Color(0x83baff);
    const colorC = new THREE.Color(0xffffff);

    for (let i = 0; i < cantidad; i++) {

        const angulo = Math.random() * Math.PI * 2;
        const radio = numeroAleatorio(5.7, 7.3);

        posiciones[i * 3] = Math.cos(angulo) * radio;
        posiciones[i * 3 + 1] =
            Math.sin(angulo) * radio * 0.55;

        posiciones[i * 3 + 2] =
            numeroAleatorio(-0.4, 0.4);

        const colorElegido = Math.random();

        const color = colorElegido < 0.45
            ? colorA
            : colorElegido < 0.8
                ? colorB
                : colorC;

        colores[i * 3] = color.r;
        colores[i * 3 + 1] = color.g;
        colores[i * 3 + 2] = color.b;
    }

    const geometria = new THREE.BufferGeometry();

    geometria.setAttribute(
        "position",
        new THREE.BufferAttribute(posiciones, 3)
    );

    geometria.setAttribute(
        "color",
        new THREE.BufferAttribute(colores, 3)
    );

    const material = new THREE.PointsMaterial({
        size: 0.14,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const destellos = new THREE.Points(
        geometria,
        material
    );

    grupoOrbitas.add(destellos);

    return destellos;
}

const destellosOrbitas = crearDestellosOrbitas();

// =============================================
// TEXTO CENTRAL
// =============================================

function crearTexto3D(texto, tamaño = 64) {

    const canvas = document.createElement("canvas");

    canvas.width = 1024;
    canvas.height = 180;

    const contexto = canvas.getContext("2d");

    contexto.font = `600 ${tamaño}px Georgia`;
    contexto.textAlign = "center";
    contexto.textBaseline = "middle";

    contexto.shadowColor = "#ff8edb";
    contexto.shadowBlur = 28;

    contexto.fillStyle = "#ffffff";
    contexto.fillText(texto, 512, 90);

    const textura = new THREE.CanvasTexture(canvas);

    const material = new THREE.SpriteMaterial({
        map: textura,
        transparent: true,
        depthWrite: false
    });

    const sprite = new THREE.Sprite(material);

    sprite.scale.set(7.2, 1.3, 1);

    return sprite;
}

const textoCorazon = crearTexto3D("Te amo ♡");

textoCorazon.position.set(0, -0.1, 2.2);

grupoCorazon.add(textoCorazon);

// =============================================
// ZONA INTERACTIVA DEL CORAZÓN ❤️
// =============================================

const zonaTactilCorazon = new THREE.Mesh(
    new THREE.SphereGeometry(4.5, 32, 32),
    new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        colorWrite: false,
        depthWrite: false
    })
);

zonaTactilCorazon.userData = {
    tipo: "corazon"
};

grupoCorazon.add(zonaTactilCorazon);

objetosInteractivos.push(zonaTactilCorazon);

let intensidadExplosion = 0;
let ultimoToqueCorazon = 0;


// =============================================
// PLANETAS INTERACTIVOS 🪐
// =============================================

function crearPlaneta(posicion, radio, color, nombre, mensaje) {

    const geometria = new THREE.SphereGeometry(
        radio,
        40,
        40
    );

    const material = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.55,
        metalness: 0.3,
        emissive: color,
        emissiveIntensity: 0.2
    });

    const planeta = new THREE.Mesh(geometria, material);

    planeta.position.copy(posicion);

    planeta.userData = {
        tipo: "planeta",
        nombre,
        mensaje
    };

    escena.add(planeta);

    // Halo luminoso del planeta
    const halo = new THREE.Mesh(
        new THREE.SphereGeometry(radio * 1.13, 32, 32),
        new THREE.MeshBasicMaterial({
            color,
            transparent: true,
            opacity: 0.12,
            side: THREE.BackSide,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        })
    );

    planeta.add(halo);

    // Anillo del planeta
    const anilloGeometria = new THREE.TorusGeometry(
        radio * 1.55,
        0.045,
        8,
        90
    );

    const anillo = new THREE.Mesh(
        anilloGeometria,
        new THREE.MeshBasicMaterial({
            color: 0xffa8df,
            transparent: true,
            opacity: 0.75
        })
    );

    anillo.rotation.x = Math.PI / 2.4;
    planeta.add(anillo);

    // Hacer que el planeta se pueda tocar
    objetosInteractivos.push(planeta);

    elementosAnimados.push({
        objeto: planeta,
        tipo: "planeta",
        anillo,
        fase: Math.random() * 10,
        posicionBase: posicion.clone(),
        velocidad: numeroAleatorio(0.001, 0.003)
    });
}

// PLANETA 1
crearPlaneta(
    new THREE.Vector3(-19, 8, -12),
    1.5,
    0x8d79e8,
    "PLANETA LIRIO ♡",
    "Aquí florece cada recuerdo bonito que hemos compartido. Quiero que nuestra historia siga creciendo como un jardín infinito."
);

// PLANETA 2
crearPlaneta(
    new THREE.Vector3(20, -7, -17),
    2,
    0x659eea,
    "PLANETA SUGAR ♡",
    "Mi universo tiene tu nombre. Eres esa personita que hace que hasta los días más sencillos sean especiales."
);

// PLANETA 3
crearPlaneta(
    new THREE.Vector3(0, 17, -24),
    1.2,
    0xf18acb,
    "PLANETA INFINITO ♡",
    "Si existieran mil universos diferentes, en todos buscaría la manera de volver a encontrarte."
);

// =============================================
// LIRIOS TRIDIMENSIONALES
// =============================================

function crearLirio(posicion, escala = 1) {

    const grupo = new THREE.Group();

    grupo.position.copy(posicion);
    grupo.scale.setScalar(escala);

    const materialPetalo = new THREE.MeshStandardMaterial({
        color: 0xffc2ed,
        emissive: 0x8b3c94,
        emissiveIntensity: 0.3,
        roughness: 0.35,
        side: THREE.DoubleSide
    });

    const materialCentro = new THREE.MeshStandardMaterial({
        color: 0xffd76c,
        emissive: 0xffb53c,
        emissiveIntensity: 0.8
    });

    for (let i = 0; i < 6; i++) {

        const angulo = (i / 6) * Math.PI * 2;

        const petaloGeometria = new THREE.SphereGeometry(
            0.55,
            16,
            16
        );

        const petalo = new THREE.Mesh(
            petaloGeometria,
            materialPetalo
        );

        petalo.scale.set(0.55, 0.2, 1.15);

        petalo.position.set(
            Math.cos(angulo) * 0.48,
            Math.sin(angulo) * 0.48,
            0
        );

        petalo.rotation.z = angulo;

        grupo.add(petalo);
    }

    const centro = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 16, 16),
        materialCentro
    );

    grupo.add(centro);

    const tallo = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.035,
            0.06,
            1.8,
            8
        ),
        new THREE.MeshStandardMaterial({
            color: 0x52bd91
        })
    );

    tallo.position.y = -1;
    grupo.add(tallo);

    escena.add(grupo);

    elementosAnimados.push({
        objeto: grupo,
        balanceo: true,
        fase: Math.random() * 10
    });
}

crearLirio(new THREE.Vector3(-13, -9, -5), 1.5);
crearLirio(new THREE.Vector3(14, 10, -8), 1.2);
crearLirio(new THREE.Vector3(18, 4, 8), 1);
crearLirio(new THREE.Vector3(-17, 3, 6), 1.1);
crearLirio(new THREE.Vector3(4, -16, -9), 1.3);
crearLirio(new THREE.Vector3(-5, 13, 9), 0.9);


// =============================================
// MARIPOSAS TRIDIMENSIONALES 🦋
// =============================================

function crearMariposa(posicion, color, sigueCorazon = false) {

    const grupo = new THREE.Group();

    grupo.position.copy(posicion);

    const materialAla = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.7,
        side: THREE.DoubleSide
    });

    const alaGeometria = new THREE.SphereGeometry(
        0.42,
        16,
        16
    );

    const alaIzquierda = new THREE.Mesh(
        alaGeometria,
        materialAla
    );

    alaIzquierda.scale.set(1, 0.75, 0.18);
    alaIzquierda.position.x = -0.3;

    const alaDerecha = new THREE.Mesh(
        alaGeometria,
        materialAla
    );

    alaDerecha.scale.set(1, 0.75, 0.18);
    alaDerecha.position.x = 0.3;

    const cuerpo = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.055, 0.5, 4, 8),
        new THREE.MeshBasicMaterial({
            color: 0xffffff
        })
    );

    cuerpo.rotation.z = Math.PI / 2;

    grupo.add(
        alaIzquierda,
        alaDerecha,
        cuerpo
    );

    escena.add(grupo);

    elementosAnimados.push({
        objeto: grupo,
        tipo: "mariposa",
        alas: [alaIzquierda, alaDerecha],
        fase: Math.random() * 10,
        posicionBase: posicion.clone(),

        // Algunas mariposas acompañarán al corazón
        sigueCorazon,

        radioOrbita: numeroAleatorio(8, 11),
        velocidadOrbita: numeroAleatorio(0.12, 0.25)
    });
}

// 15 MARIPOSAS
// Las primeras 7 acompañan al corazón.
// Las demás vuelan libremente.

for (let i = 0; i < 15; i++) {

    crearMariposa(
        posicionEsferica(numeroAleatorio(9, 24)),
        colores[i % colores.length],
        i < 7
    );
}


// =============================================
// FOTOGRAFÍAS INTERACTIVAS
// =============================================

const cargadorTexturas = new THREE.TextureLoader();

function cargarFoto(numero, grupo) {

    let indiceExtension = 0;

    const intentarCarga = () => {

        if (indiceExtension >= EXTENSIONES_FOTOS.length) {

            console.warn(
                `No se encontró FOTO${numero} con las extensiones previstas.`
            );

            return;
        }

        const extension = EXTENSIONES_FOTOS[indiceExtension];

        indiceExtension++;

        const ruta =
            `${CARPETA_FOTOS}FOTO${numero}${extension}`;

        cargadorTexturas.load(
            ruta,

            (textura) => {

                textura.colorSpace = THREE.SRGBColorSpace;

                textura.anisotropy =
                    renderizador.capabilities.getMaxAnisotropy();

                const material = new THREE.MeshBasicMaterial({
                    map: textura,
                    side: THREE.DoubleSide
                });

                const plano = new THREE.Mesh(
                    new THREE.PlaneGeometry(3.1, 2.35),
                    material
                );

                plano.position.z = 0.06;

                plano.userData = {
                    tipo: "foto",
                    numero
                };

                grupo.add(plano);

                const marco = new THREE.LineSegments(
                    new THREE.EdgesGeometry(
                        new THREE.PlaneGeometry(3.28, 2.53)
                    ),
                    new THREE.LineBasicMaterial({
                        color: 0xffa6e0,
                        transparent: true,
                        opacity: 0.95
                    })
                );

                marco.position.z = 0.08;
                grupo.add(marco);

                objetosInteractivos.push(plano);

                grupo.userData.cargada = true;
            },

            undefined,

            () => {
                intentarCarga();
            }
        );
    };

    intentarCarga();
}

function crearMarcoFoto(numero) {

    const grupo = new THREE.Group();

    const posicion = posicionEsferica(
        numeroAleatorio(12, 23)
    );

    grupo.position.copy(posicion);
    grupo.lookAt(0, 0, 0);

    const base = new THREE.Mesh(
        new THREE.PlaneGeometry(3.45, 2.7),
        new THREE.MeshBasicMaterial({
            color: 0x20182e,
            side: THREE.DoubleSide
        })
    );

    base.position.z = -0.03;

    grupo.add(base);

    cargarFoto(numero, grupo);

    escena.add(grupo);

    elementosAnimados.push({
        objeto: grupo,
        tipo: "foto",
        fase: Math.random() * 10,
        posicionBase: posicion.clone()
    });

    return grupo;
}

for (let i = 1; i <= TOTAL_FOTOS; i++) {
    crearMarcoFoto(i);
}

// =============================================
// OBJETO DEL VÍDEO
// =============================================

function crearCartelVideo() {

    const grupo = new THREE.Group();

    grupo.position.set(0, -13, -17);
    grupo.lookAt(0, 0, 0);

    const canvas = document.createElement("canvas");

    canvas.width = 512;
    canvas.height = 360;

    const contexto = canvas.getContext("2d");

    const degradado = contexto.createLinearGradient(
        0, 0, 512, 360
    );

    degradado.addColorStop(0, "#a94c9c");
    degradado.addColorStop(0.5, "#554b9e");
    degradado.addColorStop(1, "#172c60");

    contexto.fillStyle = degradado;
    contexto.fillRect(0, 0, 512, 360);

    contexto.strokeStyle = "#ffc3eb";
    contexto.lineWidth = 6;
    contexto.strokeRect(12, 12, 488, 336);

    contexto.fillStyle = "#ffffff";
    contexto.font = "65px Georgia";
    contexto.textAlign = "center";
    contexto.fillText("♡", 256, 165);

    contexto.font = "bold 29px Arial";
    contexto.fillText("NUESTRO VIDEO", 256, 235);

    contexto.font = "18px Arial";
    contexto.fillText("Un recuerdo para siempre", 256, 275);

    const textura = new THREE.CanvasTexture(canvas);

    const pantalla = new THREE.Mesh(
        new THREE.PlaneGeometry(4.2, 2.95),
        new THREE.MeshBasicMaterial({
            map: textura,
            side: THREE.DoubleSide
        })
    );

    pantalla.userData = {
        tipo: "video"
    };

    grupo.add(pantalla);

    const marco = new THREE.LineSegments(
        new THREE.EdgesGeometry(
            new THREE.PlaneGeometry(4.35, 3.1)
        ),
        new THREE.LineBasicMaterial({
            color: 0xffa9df
        })
    );

    marco.position.z = 0.05;

    grupo.add(marco);

    escena.add(grupo);

    objetosInteractivos.push(pantalla);

    elementosAnimados.push({
        objeto: grupo,
        tipo: "video",
        fase: Math.random() * 10,
        posicionBase: grupo.position.clone()
    });
}

crearCartelVideo();


// =============================================
// DETECCIÓN DE OBJETOS INTERACTIVOS ❤️
// =============================================

const raycaster = new THREE.Raycaster();
const puntero = new THREE.Vector2();

let posicionInicial = null;

renderizador.domElement.addEventListener("pointerdown", (evento) => {

    posicionInicial = {
        x: evento.clientX,
        y: evento.clientY
    };

});

renderizador.domElement.addEventListener("pointerup", (evento) => {

    if (!posicionInicial) return;

    const distancia = Math.hypot(
        evento.clientX - posicionInicial.x,
        evento.clientY - posicionInicial.y
    );

    posicionInicial = null;

    // Evitar confundir un movimiento de cámara con un clic
    if (distancia > 7) return;

    const rectangulo =
        renderizador.domElement.getBoundingClientRect();

    puntero.x =
        ((evento.clientX - rectangulo.left) /
        rectangulo.width) * 2 - 1;

    puntero.y =
        -((evento.clientY - rectangulo.top) /
        rectangulo.height) * 2 + 1;

    raycaster.setFromCamera(puntero, camara);

    // Actualizar las posiciones de los objetos 3D
    escena.updateMatrixWorld(true);

    const intersecciones = raycaster.intersectObjects(
        objetosInteractivos,
        true
    );

    if (intersecciones.length === 0) return;

    const objeto = intersecciones[0].object;

    console.log("Objeto seleccionado:", objeto.userData.tipo);

    if (objeto.userData.tipo === "foto") {
        mostrarFoto(objeto.userData.numero);
    }

    else if (objeto.userData.tipo === "video") {
        mostrarVideo();
    }

    else if (objeto.userData.tipo === "planeta") {
        mostrarPlaneta(objeto);
    }

    else if (objeto.userData.tipo === "corazon") {
        explosionTeAmo();
    }

});

// =============================================
// VENTANA DE PLANETAS 🪐
// =============================================

function mostrarPlaneta(objeto) {

    contenidoModal.innerHTML = `
        <div class="planeta-dedicatoria">
            <div style="font-size: 35px;">🪐</div>

            <h2 class="recuerdo-titulo">
                ${objeto.userData.nombre}
            </h2>

            <p class="recuerdo-texto">
                ${objeto.userData.mensaje}
            </p>

            <p class="recuerdo-texto">
                Un pequeño rincón de nuestro universo ♡
            </p>
        </div>
    `;

    abrirModal();
}

// =============================================
// VENTANA DE FOTOGRAFÍAS
// =============================================
// =============================================
// VENTANA DE FOTOGRAFÍAS
// =============================================

const dedicatorias = [
    "Cada recuerdo contigo ocupa un lugar especial en mi corazón. ♡",
    "Si pudiera volver a vivir este momento, elegiría vivirlo contigo otra vez.",
    "Entre millones de personas, mi lugar favorito siempre será a tu lado.",
    "Eres una de las casualidades más bonitas de mi vida.",
    "Quiero seguir creando miles de recuerdos contigo.",
    "Cada fotografía guarda un pedacito de nuestra historia.",
    "No necesito un universo perfecto, mientras estés tú en él.",
    "Contigo, hasta los momentos más sencillos se vuelven inolvidables.",
    "Mi parte favorita de cada recuerdo es que lo compartí contigo.",
    "Si el tiempo pudiera detenerse, elegiría este instante contigo.",
    "Eres mi estrella favorita en medio de tantas galaxias.",
    "Quiero que sigamos llenando nuestro álbum de aventuras.",
    "Gracias por ser parte de mi historia.",
    "Hay recuerdos que nunca quisiera olvidar, y todos tienen algo de ti.",
    "Mi universo se siente más bonito desde que estás en él.",
    "Que nunca nos falten motivos para sonreír juntos.",
    "Y si tuviera que elegir otra vez, volvería a encontrarte."
];

function mostrarFoto(numero) {

    let extensionActual = 0;

    const titulo = `Nuestro recuerdo #${numero}`;
    const texto = dedicatorias[numero - 1];

    contenidoModal.innerHTML = `
        <h2 class="recuerdo-titulo">${titulo}</h2>
        <img class="recuerdo-imagen" id="fotoAmpliada" alt="Nuestro recuerdo">
        <p class="recuerdo-texto">${texto}</p>
    `;

    const imagen = document.getElementById("fotoAmpliada");

    function probarImagen() {

        if (extensionActual >= EXTENSIONES_FOTOS.length) {

            imagen.alt = "No se pudo cargar esta fotografía";
            imagen.style.display = "none";

            const avisoError = document.createElement("p");

            avisoError.className = "recuerdo-texto";

            avisoError.textContent =
                `No se encontró FOTO${numero}. Comprueba el nombre y su extensión.`;

            contenidoModal.insertBefore(
                avisoError,
                contenidoModal.children[1]
            );

            return;
        }

        imagen.src =
            `${CARPETA_FOTOS}FOTO${numero}${EXTENSIONES_FOTOS[extensionActual]}`;

        extensionActual++;

        imagen.onerror = probarImagen;
    }

    probarImagen();

    abrirModal();
}

// =============================================
// VENTANA DEL VÍDEO
// =============================================

function mostrarVideo() {

    contenidoModal.innerHTML = `
        <h2 class="recuerdo-titulo">Un recuerdo nuestro ♡</h2>

        <video
            class="video-reproductor"
            controls
            autoplay
            playsinline
            preload="metadata"
        >
            <source src="${ARCHIVO_VIDEO}" type="video/mp4">
            Tu navegador no puede reproducir este vídeo.
        </video>

        <p class="recuerdo-texto">
            Un pequeño recuerdo que quiero guardar para siempre.
        </p>
    `;

    abrirModal();
}

// =============================================
// ABRIR Y CERRAR MODALES
// =============================================

function abrirModal() {

    modal.classList.add("activo");

    controles.enabled = false;

    aviso.classList.add("oculto");
}

function cerrarVentana() {

    modal.classList.remove("activo");

    controles.enabled = true;

    const video = contenidoModal.querySelector("video");

    if (video) {

        video.pause();
        video.removeAttribute("src");
        video.load();
    }

    contenidoModal.innerHTML = "";
}

cerrarModal.addEventListener(
    "click",
    cerrarVentana
);

modal.addEventListener(
    "click",
    (evento) => {

        if (evento.target === modal) {
            cerrarVentana();
        }
    }
);

document.addEventListener(
    "keydown",
    (evento) => {

        if (evento.key === "Escape") {
            cerrarVentana();
        }
    }
);

// =============================================
// MÚSICA DE FONDO
// =============================================

musica.volume = 0.45;
// Repetir música automáticamente al terminar
musica.loop = true;

controlVolumen.addEventListener(
    "input",
    () => {

        musica.volume = Number(controlVolumen.value);

        if (musica.volume === 0) {
            botonMusica.textContent = "Ⅱ";
        }
    }
);

botonMusica.addEventListener(
    "click",
    () => {

        if (musica.paused) {

            musica.play().then(() => {
                botonMusica.textContent = "Ⅱ";
            }).catch(() => {
                botonMusica.textContent = "▶";
            });

        } else {

            musica.pause();
            botonMusica.textContent = "▶";
        }
    }
);

// =============================================
// ENTRADA AL UNIVERSO
// =============================================

let universoIniciado = false;

botonEntrar.addEventListener(
    "click",
    async () => {

        if (universoIniciado) return;

        universoIniciado = true;

        pantallaEntrada.classList.add("oculta");

        try {

            await musica.play();

            botonMusica.textContent = "Ⅱ";

        } catch (error) {

            console.warn(
                "El navegador no permitió iniciar la música automáticamente.",
                error
            );

            botonMusica.textContent = "▶";
        }
    }
);

// =============================================
// CENTRAR LA CÁMARA
// =============================================

botonCentrar.addEventListener(
    "click",
    () => {

        const inicio = camara.position.clone();
        const destino = new THREE.Vector3(0, 4, 35);

        const inicioObjetivo = controles.target.clone();

        const duracion = 1000;
        const comienzo = performance.now();

        function animarCentrado(ahora) {

            const progreso = Math.min(
                (ahora - comienzo) / duracion,
                1
            );

            const suavizado =
                1 - Math.pow(1 - progreso, 3);

            camara.position.lerpVectors(
                inicio,
                destino,
                suavizado
            );

            controles.target.lerpVectors(
                inicioObjetivo,
                new THREE.Vector3(0, 0, 0),
                suavizado
            );

            if (progreso < 1) {
                requestAnimationFrame(animarCentrado);
            }
        }

        requestAnimationFrame(animarCentrado);
    }
);

// =============================================
// ANIMACIÓN DEL CORAZÓN
// =============================================

function animarCorazon(tiempo) {

    // Latido principal con dos pulsaciones suaves

    const latido =
        Math.pow(Math.max(0, Math.sin(tiempo * 2.15)), 2);

    const latidoSecundario =
        Math.pow(Math.max(0, Math.sin(tiempo * 2.15 - 0.9)), 2);

    const pulso =
        1 + latido * 0.045 + latidoSecundario * 0.012;

    // El corazón reacciona a la explosión de amor
intensidadExplosion *= 0.94;

grupoCorazon.scale.setScalar(
    pulso * (1 + intensidadExplosion * 0.18)
);

    // Movimiento individual de las partículas

    for (let i = 0; i < cantidadCorazon; i++) {

        const indice = i * 3;

        const fase = fasesCorazon[i];

        const x = posicionesBaseCorazon[indice];
        const y = posicionesBaseCorazon[indice + 1];
        const z = posicionesBaseCorazon[indice + 2];

        const movimiento =
            1 + latido * 0.055 +
            Math.sin(tiempo * 1.3 + fase) * 0.008;

        const giro =
            Math.sin(tiempo * 0.55 + fase) * 0.012;

        const coseno = Math.cos(giro);
        const seno = Math.sin(giro);

        posicionesCorazon[indice] =
            (x * coseno - y * seno) * movimiento;

        posicionesCorazon[indice + 1] =
            (x * seno + y * coseno) * movimiento;

        posicionesCorazon[indice + 2] =
            z + Math.sin(tiempo * 1.8 + fase) * 0.055;
    }

    atributoPosicionCorazon.needsUpdate = true;

    // Brillo sincronizado con el latido

    materialCorazon.size =
        0.11 + latido * 0.045;

    materialCorazon.opacity =
        0.88 + latido * 0.12;

    auraPrincipal.material.opacity =
        0.045 + latido * 0.045;

    auraRosa.material.opacity =
        0.035 + latido * 0.04;

    auraAzul.material.opacity =
        0.025 + latido * 0.035;

    auraPrincipal.scale.setScalar(
        1 + latido * 0.08
    );

    auraRosa.scale.setScalar(
        1 + latido * 0.1
    );

    auraAzul.scale.setScalar(
        1 + latido * 0.06
    );

    // Órbitas en movimiento

    orbitaRosa.rotation.z += 0.0015;
    orbitaAzul.rotation.z -= 0.0011;
    orbitaVioleta.rotation.z += 0.0008;

    destellosOrbitas.rotation.y += 0.0018;
    destellosOrbitas.rotation.z -= 0.001;

    // Rotación delicada del corazón

    grupoCorazon.rotation.y =
        Math.sin(tiempo * 0.3) * 0.12;

    grupoCorazon.rotation.x =
        Math.sin(tiempo * 0.22) * 0.035;

    // Luz que respira al ritmo del corazón

    luzRosa.intensity =
        85 + latido * 35;

    luzAzul.intensity =
        80 + Math.sin(tiempo * 1.2) * 12;

    luzBlanca.intensity =
        55 + latido * 18;
}

// =============================================
// ANIMACIÓN GENERAL
// =============================================

function animar() {

    requestAnimationFrame(animar);

    const tiempo = reloj.getElapsedTime();

    animarCorazon(tiempo);

    elementosAnimados.forEach((elemento) => {

if (elemento.tipo === "mariposa") {

    const fase = tiempo * 3 + elemento.fase;

    if (elemento.sigueCorazon) {

        // Vuelo alrededor del corazón
        const angulo =
            tiempo * elemento.velocidadOrbita +
            elemento.fase;

        elemento.objeto.position.x =
            Math.cos(angulo) * elemento.radioOrbita;

        elemento.objeto.position.y =
            Math.sin(angulo * 1.7) * 2.2 +
            Math.sin(angulo) * 1.5;

        elemento.objeto.position.z =
            Math.sin(angulo) * elemento.radioOrbita;

    } else {

        // Exploración libre
        elemento.objeto.position.x =
            elemento.posicionBase.x +
            Math.sin(fase) * 0.7;

        elemento.objeto.position.y =
            elemento.posicionBase.y +
            Math.sin(fase * 1.4) * 0.5;

        elemento.objeto.position.z =
            elemento.posicionBase.z +
            Math.cos(fase) * 0.5;
    }

    const movimientoAlas =
        Math.sin(fase * 5) * 0.7;

    elemento.alas[0].rotation.y =
        movimientoAlas;

    elemento.alas[1].rotation.y =
        -movimientoAlas;

} else if (elemento.tipo === "planeta") {

    elemento.objeto.rotation.y += elemento.velocidad;

    elemento.anillo.rotation.z += 0.002;

    elemento.objeto.position.y =
        elemento.posicionBase.y +
        Math.sin(tiempo * 0.5 + elemento.fase) * 0.35;

        } else if (elemento.balanceo) {

            elemento.objeto.rotation.y =
                Math.sin(tiempo + elemento.fase) * 0.3;

            elemento.objeto.rotation.z =
                Math.cos(tiempo * 0.8 + elemento.fase) * 0.15;

        } else if (elemento.tipo === "foto") {

            elemento.objeto.position.y =
                elemento.posicionBase.y +
                Math.sin(tiempo * 0.7 + elemento.fase) * 0.35;

        } else if (elemento.tipo === "video") {

            elemento.objeto.position.y =
                elemento.posicionBase.y +
                Math.sin(tiempo * 0.8 + elemento.fase) * 0.4;

            elemento.objeto.rotation.y =
                Math.sin(tiempo * 0.35) * 0.12;

        } else {

            elemento.objeto.rotation.y +=
                elemento.velocidad || 0.0002;
        }
    });

    controles.update();

    renderizador.render(escena, camara);
}

// =============================================
// AJUSTE DE TAMAÑO DE PANTALLA
// =============================================

window.addEventListener(
    "resize",
    () => {

        camara.aspect =
            window.innerWidth / window.innerHeight;

        camara.updateProjectionMatrix();

        renderizador.setSize(
            window.innerWidth,
            window.innerHeight
        );

        renderizador.setPixelRatio(
            Math.min(window.devicePixelRatio, 1.8)
        );
    }
);

// =============================================
// INICIAR UNIVERSO
// =============================================

animar();

pantallaCarga.classList.add("oculto");

setTimeout(() => {
    pantallaCarga.style.display = "none";
}, 600);

console.log(
    "LILY SUGAR: universo 3D mejorado iniciado ♡"
);

/* ==========================================
   VIDA Y MAGIA DEL UNIVERSO LILY SUGAR
========================================== */

const universoDecoraciones = document.getElementById("universo");

const capaDecoraciones = document.createElement("div");
capaDecoraciones.className = "decoraciones-vivas";

universoDecoraciones.appendChild(capaDecoraciones);

// =============================================
// EXPLOSIÓN DE TE AMO ❤️
// =============================================

function explosionTeAmo() {

    const ahora = performance.now();

    // Evita que un toque accidental genere demasiadas explosiones
    if (ahora - ultimoToqueCorazon < 1200) return;

    ultimoToqueCorazon = ahora;

    // El corazón aumenta su brillo y tamaño
    intensidadExplosion = 1;

    // Ubicación del corazón en la pantalla
    const posicion = new THREE.Vector3();

    grupoCorazon.getWorldPosition(posicion);
    posicion.project(camara);

    const centroX = Math.max(
        40,
        Math.min(
            window.innerWidth - 40,
            (posicion.x * 0.5 + 0.5) * window.innerWidth
        )
    );

    const centroY = Math.max(
        40,
        Math.min(
            window.innerHeight - 40,
            (-posicion.y * 0.5 + 0.5) * window.innerHeight
        )
    );

    // Destello central
    const destello = document.createElement("div");

    destello.className = "explosion-corazon";

    destello.style.left = `${centroX}px`;
    destello.style.top = `${centroY}px`;

    capaDecoraciones.appendChild(destello);

    destello.addEventListener("animationend", () => {
        destello.remove();
    });

    // Lluvia de 45 TE AMO
    const cantidad = 45;

    const coloresTeAmo = [
        "#ffffff",
        "#ffc1e8",
        "#ff80ce",
        "#c5a3ff",
        "#a9c5ff"
    ];

    for (let i = 0; i < cantidad; i++) {

        const mensaje = document.createElement("span");

        mensaje.className = "te-amo-explosion";
        mensaje.textContent = "TE AMO ♡";

        const angulo = Math.random() * Math.PI * 2;

        const distancia = 100 + Math.random() * 250;

        const movimientoX = Math.cos(angulo) * distancia;
        const movimientoY = Math.sin(angulo) * distancia;

        const duracion = 1.7 + Math.random() * 1.2;

        const color = coloresTeAmo[
            Math.floor(Math.random() * coloresTeAmo.length)
        ];

        mensaje.style.left = `${centroX}px`;
        mensaje.style.top = `${centroY}px`;

        mensaje.style.setProperty(
            "--movimiento-x",
            `${movimientoX}px`
        );

        mensaje.style.setProperty(
            "--movimiento-y",
            `${movimientoY}px`
        );

        mensaje.style.setProperty(
            "--duracion-te-amo",
            `${duracion}s`
        );

        mensaje.style.setProperty("--color-te-amo", color);

        mensaje.style.setProperty(
            "--retraso-te-amo",
            `${Math.random() * 0.25}s`
        );

        mensaje.style.setProperty(
            "--tamano-te-amo",
            `${13 + Math.random() * 12}px`
        );

        capaDecoraciones.appendChild(mensaje);

        mensaje.addEventListener("animationend", () => {
            mensaje.remove();
        });
    }
}


// COLORES DE LOS CORAZONES
const coloresCorazones = [
    "#ff91d0",
    "#ffc1e8",
    "#a9c5ff",
    "#c5a3ff",
    "#ffffff"
];

// CREAR CORAZONES FLOTANTES
function crearCorazonFlotante() {
    const corazon = document.createElement("span");

    corazon.className = "corazon-flotante";
    corazon.textContent = Math.random() > 0.5 ? "♡" : "♥";

    const color = coloresCorazones[
        Math.floor(Math.random() * coloresCorazones.length)
    ];

    const tamano = 12 + Math.random() * 22;
    const duracion = 9 + Math.random() * 9;
    const posicion = Math.random() * 100;
    const movimiento = -35 + Math.random() * 70;

    corazon.style.setProperty("--color-corazon", color);
    corazon.style.setProperty("--tamano", `${tamano}px`);
    corazon.style.setProperty("--duracion", `${duracion}s`);
    corazon.style.setProperty("--posicion", `${posicion}%`);
    corazon.style.setProperty("--movimiento", `${movimiento}px`);

    capaDecoraciones.appendChild(corazon);

    corazon.addEventListener("animationend", () => {
        corazon.remove();
    });
}


/* ==========================================
   LLUVIA DE ESTRELLAS FUGACES
========================================== */

function crearEstrellaFugaz() {
    const estrella = document.createElement("div");

    estrella.className = "estrella-fugaz";

    const altura = 5 + Math.random() * 70;
    const inicio = 65 + Math.random() * 45;
    const longitud = 80 + Math.random() * 150;
    const duracion = 1.8 + Math.random() * 1.8;

    estrella.style.setProperty("--altura", `${altura}%`);
    estrella.style.setProperty("--inicio", `${inicio}%`);
    estrella.style.setProperty("--longitud", `${longitud}px`);
    estrella.style.setProperty("--duracion-fugaz", `${duracion}s`);

    capaDecoraciones.appendChild(estrella);

    estrella.addEventListener("animationend", () => {
        estrella.remove();
    });
}

// CREAR VARIAS ESTRELLAS CASI AL MISMO TIEMPO
function lluviaDeEstrellas() {
    const cantidad = 3 + Math.floor(Math.random() * 3);

    for (let i = 0; i < cantidad; i++) {
        setTimeout(
            crearEstrellaFugaz,
            Math.random() * 1800
        );
    }
}

// PRIMERA LLUVIA
lluviaDeEstrellas();

// NUEVAS LLUVIAS CADA POCO TIEMPO
setInterval(lluviaDeEstrellas, 3500);


/* ==========================================
   FRASES DE AMOR FLOTANTES
========================================== */

const frasesDeNuestroUniverso = [
    "Eres mi lugar favorito ♡",
    "Contigo todo es más bonito",
    "Mi casualidad más hermosa",
    "Tú y yo, en nuestro infinito",
    "Eres mi estrella favorita ✨",
    "Siempre volvería a elegirte",
    "Mi corazón te reconoce",
    "En cualquier universo, tú",
    "Eres mi pequeño milagro",
    "Mi mundo comienza contigo",
    "Qué bonito coincidir contigo ♡",
    "Tú haces brillar mis días",
    "Mi historia favorita eres tú",
    "Hasta el infinito, amor mío",
    "Eres mi pedacito de cielo"
];

const coloresFrases = [
    "#ffc1e8",
    "#b9ccff",
    "#e8b5ff",
    "#ffffff"
];

function crearFraseFlotante() {
    const frase = document.createElement("div");

    frase.className = "frase-universo";

    frase.textContent =
        frasesDeNuestroUniverso[
            Math.floor(Math.random() * frasesDeNuestroUniverso.length)
        ];

    const posicionX = 8 + Math.random() * 72;
    const posicionY = 18 + Math.random() * 65;
    const duracion = 9 + Math.random() * 5;

    const color =
        coloresFrases[
            Math.floor(Math.random() * coloresFrases.length)
        ];

    frase.style.setProperty("--frase-x", `${posicionX}%`);
    frase.style.setProperty("--frase-y", `${posicionY}%`);
    frase.style.setProperty("--frase-duracion", `${duracion}s`);
    frase.style.setProperty("--frase-color", color);

    capaDecoraciones.appendChild(frase);

    frase.addEventListener("animationend", () => {
        frase.remove();
    });
}

// ALGUNAS FRASES AL ENTRAR
for (let i = 0; i < 3; i++) {
    setTimeout(crearFraseFlotante, i * 2500);
}

// NUEVAS FRASES DURANTE LA EXPLORACIÓN
setInterval(crearFraseFlotante, 4500);


// INICIAR LA VIDA DEL UNIVERSO
for (let i = 0; i < 7; i++) {
    setTimeout(crearCorazonFlotante, i * 500);
}

setInterval(crearCorazonFlotante, 1100);

setInterval(() => {
    crearEstrellaFugaz();
}, 2800);

// ALGUNAS ESTRELLAS APARECEN AL PRINCIPIO
setTimeout(crearEstrellaFugaz, 800);
setTimeout(crearEstrellaFugaz, 1900);

/* ==========================================
   BOTÓN REGRESAR A LILY SUGAR
========================================== */

const botonRegresarInicio = document.createElement("button");

botonRegresarInicio.className = "boton-regresar-inicio";
botonRegresarInicio.innerHTML = "← VOLVER AL INICIO";

botonRegresarInicio.setAttribute(
    "aria-label",
    "Volver a la página principal de LILY SUGAR"
);

document.getElementById("universo").appendChild(botonRegresarInicio);

botonRegresarInicio.addEventListener("click", () => {
    const musica = document.getElementById("musicaUniverso");

    if (musica) {
        musica.pause();
        musica.currentTime = 0;
    }

    const video = document.getElementById("videoUniverso");

    if (video) {
        video.pause();
        video.currentTime = 0;
    }

    window.location.href = "index.html";
});
