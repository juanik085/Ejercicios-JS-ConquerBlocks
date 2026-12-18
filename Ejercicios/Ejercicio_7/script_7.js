// Arrays de los caracteres

const letrasMayusculas = [
    "A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M",
    "N", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"
];

const letrasMinusculas = [
    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "m",
    "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"
];

const numeros = [
    "2", "3", "4", "5", "6", "7", "8", "9"
];

const especiales = [
    "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "-", "_", "=", "+"
];

const todos = [
    letrasMayusculas,
    letrasMinusculas,
    numeros,
    especiales
];


// Funciones

function obtener(array) {
    const aleatorio = Math.floor(Math.random() * array.length);
    return array[aleatorio];
}


function mezclar(resultado) {
    for (let p = resultado.length - 1; p > 0; p--) {
        const aleatorio = Math.floor(Math.random() * (p + 1));

        const memoria = resultado[p];
        resultado[p] = resultado[aleatorio];
        resultado[aleatorio] = memoria;
    }

}


// Elementos del DOM

const generar = document.getElementById("generar");
const display = document.getElementById("password");

// Eventos

generar.addEventListener("click", () => {

    const longitud = Number(document.querySelector("#longitud").value);

    // Un carácter de cada grupo
    const resultado = [
        obtener(letrasMayusculas),
        obtener(letrasMinusculas),
        obtener(numeros),
        obtener(especiales)
    ];

    // Completamos según longitud
    for (let l = resultado.length; l < longitud; l++) {
        resultado.push(obtener(obtener(todos)));
    }

    // Mezclamos
    mezclar(resultado);

    // Convertimos el array en una cadena
    const password = resultado.join("");

    // Mostramos la contraseña
    display.textContent = password;

});
