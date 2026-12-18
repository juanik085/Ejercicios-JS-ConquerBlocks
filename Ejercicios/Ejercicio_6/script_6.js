const display = document.getElementById("temp_time")
const iniciar = document.getElementById("iniciar")
const pausar = document.getElementById("pausar")
const reiniciar = document.getElementById("reiniciar")

let tiempo = 0
let intervalo = null

function actualizarTiempo() {
    tiempo += 100;

    const min = Math.floor(tiempo / 60000);
    const seg = Math.floor((tiempo % 60000) / 1000);
    const cent = Math.floor((tiempo % 1000) / 10);

    const minutos = String(min).padStart(2, "0");
    const segundos = String(seg).padStart(2, "0");
    const centesimas = String(cent).padStart(2, "0");

    display.textContent = minutos + ":" + segundos + ":" + centesimas;
}

iniciar.addEventListener("click", () => {
    if (!intervalo) {
        intervalo = setInterval(actualizarTiempo, 100);
    }
})

pausar.addEventListener("click", () => {
    if (intervalo) {
        clearInterval(intervalo);
        intervalo = null;
    }
})

reiniciar.addEventListener("click", () => {
    if (intervalo) {
        clearInterval(intervalo);
        intervalo = null;
    }
    tiempo = 0;
    display.textContent = "00:00:00";
})