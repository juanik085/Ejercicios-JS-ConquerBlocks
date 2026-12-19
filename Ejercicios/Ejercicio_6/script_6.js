// Elementos del DOM

const display = document.getElementById("temp_time");
const iniciar = document.getElementById("iniciar");
const pausar = document.getElementById("pausar");
const reiniciar = document.getElementById("reiniciar");


// Estado

let acumulado = 0;      // ms acumulados en las ejecuciones anteriores
let inicio = 0;         // momento (Date.now) en que se pulsó Iniciar
let intervalo = null;


// Funciones

function formatear(ms) {
    const min = Math.floor(ms / 60000);
    const seg = Math.floor((ms % 60000) / 1000);
    const cent = Math.floor((ms % 1000) / 10);

    const minutos = String(min).padStart(2, "0");
    const segundos = String(seg).padStart(2, "0");
    const centesimas = String(cent).padStart(2, "0");

    return `${minutos}:${segundos}:${centesimas}`;
}

function actualizarTiempo() {
    const transcurrido = acumulado + (Date.now() - inicio);
    display.textContent = formatear(transcurrido);
}

function detener() {
    if (intervalo) {
        clearInterval(intervalo);
        intervalo = null;
    }
}


// Eventos

iniciar.addEventListener("click", () => {
    if (!intervalo) {
        inicio = Date.now();
        intervalo = setInterval(actualizarTiempo, 10);
    }
});

pausar.addEventListener("click", () => {
    if (intervalo) {
        acumulado += Date.now() - inicio;
        detener();
    }
});

reiniciar.addEventListener("click", () => {
    detener();
    acumulado = 0;
    display.textContent = "00:00:00";
});