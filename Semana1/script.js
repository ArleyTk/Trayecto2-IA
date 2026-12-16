/* ===== Asistente de la tienda de bicicletas (maqueta) =====
   Cada pregunta se AGREGA al historial; nada se borra. */

const chat = document.getElementById("chat");
const formulario = document.getElementById("formulario");
const campo = document.getElementById("pregunta");
const botonEnviar = document.getElementById("enviar");
const botonPersona = document.getElementById("btn-persona");
const chips = document.querySelectorAll(".chip");

/* ---- "Base de conocimiento" de la maqueta ---- */
const RESPUESTAS = [
    {
        claves: ["garantia"],
        texto: "La garantía dura 12 meses desde la fecha de compra.",
        fuente: "Política de garantías",
    },
];

/* Temas delicados: siempre se derivan a una persona */
const SENSIBLES = ["reclamo", "devolucion", "reembolso", "dinero", "queja", "demanda"];

const TARJETA_PERSONA = `
    <div class="tarjeta-persona">
        <p><strong>Atención de la tienda</strong></p>
        <p>Horario: lunes a sábado, 9:00 a.m. a 6:00 p.m.</p>
        <p>WhatsApp: 300 000 0000</p>
        <p>Correo: ayuda@tiendabicis.example</p>
    </div>`;

/* ---- Utilidades ---- */
function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function bajarAlFinal() {
    chat.scrollTop = chat.scrollHeight;
}

function agregar(clase, html) {
    const div = document.createElement("div");
    div.className = "mensaje " + clase;
    div.innerHTML = html;
    chat.appendChild(div);
    bajarAlFinal();
    return div;
}

function agregarUsuario(texto) {
    const div = agregar("mensaje-usuario", "");
    div.textContent = texto; // textContent evita que se interprete HTML
}

function bloquear(estado) {
    campo.disabled = estado;
    botonEnviar.disabled = estado;
    chips.forEach((c) => (c.disabled = estado));
}

/* Quita los botones de mensajes anteriores para no dejar acciones viejas activas */
function limpiarAcciones() {
    chat.querySelectorAll(".acciones").forEach((a) => a.remove());
}

/* ---- Lógica de respuesta ---- */
function buscarRespuesta(pregunta) {
    const q = normalizar(pregunta);
    if (SENSIBLES.some((s) => q.includes(s))) return { tipo: "persona" };
    const hallada = RESPUESTAS.find((r) => r.claves.some((c) => q.includes(c)));
    return hallada ? { tipo: "ok", ...hallada } : { tipo: "error" };
}

function mostrarPersona(intro) {
    limpiarAcciones();
    agregar("mensaje-asistente", (intro || "Claro, te paso con una persona del equipo. 🙋") + TARJETA_PERSONA);
}

function preguntar(texto) {
    const pregunta = texto.trim();
    if (!pregunta) return;

    limpiarAcciones();
    agregarUsuario(pregunta);
    campo.value = "";
    bloquear(true);

    // Estado "cargando"
    const cargando = agregar(
        "mensaje-asistente pensando",
        'Pensando <span class="puntos" aria-hidden="true"><span></span><span></span><span></span></span>'
    );

    setTimeout(() => {
        cargando.remove();
        const r = buscarRespuesta(pregunta);

        if (r.tipo === "ok") {
            agregar(
                "mensaje-asistente",
                `${r.texto}<span class="fuente">🔗 Fuente: <a href="#">${r.fuente}</a></span>`
            );
        } else if (r.tipo === "persona") {
            mostrarPersona("Este tema lo atiende una persona del equipo. 🙋");
        } else {
            const err = agregar(
                "mensaje-error",
                `⚠️ No tengo esa información. No encontré la respuesta en mis documentos.
                 <div class="acciones">
                    <button type="button" class="boton boton-reintentar">🔄 Reintentar</button>
                    <button type="button" class="boton boton-persona">🙋 Hablar con una persona</button>
                 </div>`
            );
            err.querySelector(".boton-reintentar").addEventListener("click", () => preguntar(pregunta));
            err.querySelector(".boton-persona").addEventListener("click", () => mostrarPersona());
        }

        bloquear(false);
        campo.focus();
        bajarAlFinal();
    }, 1200);
}

/* ---- Eventos ---- */
formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    preguntar(campo.value);
});

chips.forEach((chip) =>
    chip.addEventListener("click", () => preguntar(chip.dataset.pregunta))
);

botonPersona.addEventListener("click", () => mostrarPersona());

/* ---- Vista de la maqueta / flujo de interacción ---- */
const maqueta = document.getElementById("maqueta");
const flujo = document.getElementById("flujo");

function actualizarVista() {
    const verFlujo = location.hash === "#flujo";
    flujo.hidden = !verFlujo;
    maqueta.hidden = verFlujo;
    window.scrollTo(0, 0);
}

window.addEventListener("hashchange", actualizarVista);
actualizarVista();