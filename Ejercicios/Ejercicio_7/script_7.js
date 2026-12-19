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

// Todos los caracteres en un solo array (cada carácter con la misma probabilidad)
const todos = [
    ...letrasMayusculas,
    ...letrasMinusculas,
    ...numeros,
    ...especiales
];


// Funciones

// Entero aleatorio seguro entre 0 y max - 1, sin sesgo
function enteroAleatorio(max) {
    const buffer = new Uint32Array(1);
    const limite = Math.floor(2 ** 32 / max) * max;

    do {
        crypto.getRandomValues(buffer);
    } while (buffer[0] >= limite);

    return buffer[0] % max;
}

function obtener(array) {
    return array[enteroAleatorio(array.length)];
}

function mezclar(array) {
    for (let p = array.length - 1; p > 0; p--) {
        const aleatorio = enteroAleatorio(p + 1);

        const memoria = array[p];
        array[p] = array[aleatorio];
        array[aleatorio] = memoria;
    }
}


// Elementos del DOM

const generar = document.getElementById("generar");
const selectLongitud = document.getElementById("longitud");
const resultado = document.getElementById("resultado");


// Eventos

generar.addEventListener("click", () => {

    const longitud = Number(selectLongitud.value);

    // Un carácter de cada grupo
    const caracteres = [
        obtener(letrasMayusculas),
        obtener(letrasMinusculas),
        obtener(numeros),
        obtener(especiales)
    ];

    // Completamos según longitud
    for (let l = caracteres.length; l < longitud; l++) {
        caracteres.push(obtener(todos));
    }

    // Mezclamos para que los 4 primeros no queden siempre al principio
    mezclar(caracteres);

    // Mostramos la contraseña
    resultado.textContent = caracteres.join("");

});