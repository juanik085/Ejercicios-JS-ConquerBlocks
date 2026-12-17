// SELECCIONAR ELEMENTOS

const pantalla = document.getElementById("resultDisplay");
const botones = document.querySelectorAll("button");


// CONFIGURACIÓN Y ESTADO DE LA CALCULADORA

let actual = "0";
let anterior = null;
let operador = null;
let reiniciar = false;


// MOSTRAR EN PANTALLA

function mostrarPantalla(texto = actual) {
    let op = operador;

    if (op === "*") op = "x";

    if (!op) texto = actual;

    else if (reiniciar) texto = anterior + " " + op;

    else texto = anterior + " " + op + " " + actual;

    pantalla.textContent = texto;
}

mostrarPantalla();


// REINICIAR CALCULADORA

function resetearCalculadora() {
    actual = "0";
    anterior = null;
    operador = null;
    reiniciar = false;

    mostrarPantalla();
}

// INTRODUCIR NÚMEROS

function escribir(digito) {
    if (actual === "ERROR") resetearCalculadora();

    if (reiniciar) {
        if (digito === ".") {
            actual = "0.";
        } else {
            actual = digito;
        }
        reiniciar = false;

    } else if (digito === "." && actual.includes(".")) {
        return;

    } else if (actual === "0" && digito !==".") {
        actual = digito;
    } else {
        actual += digito;
    }

    mostrarPantalla();
}

// ELEGIR OPERADOR

function elegirOperador(op) {
    if (actual === "ERROR") return;

    if (operador && !reiniciar) {
        actual = calcular(anterior, operador, actual);
    }

    anterior = Number(actual);
    operador = op;
    reiniciar = true;
    mostrarPantalla();
}

// CALCULAR OPERACIONES

function calcular(anterior, operador, actual) {
    let resultado;
    
    if (operador === "+") resultado = (anterior + Number(actual));
    else if (operador === "-") resultado = (anterior - actual);
    else if (operador === "*") resultado = (anterior * actual);
    else if ((operador === "/") && (Number(actual) !== 0)) {
        resultado = (anterior / actual);
    }
    else return "ERROR"

    return String(Number(resultado.toFixed(8)));
}

// BOTÓN IGUAL

function resolver() {
    if (!operador) return;

    actual = calcular(anterior, operador, actual);
    anterior = null;
    operador = null;
    reiniciar = true;
    mostrarPantalla();
}

// BORRAR ÚLTIMO DÍGITO

function borrar() {
    if (actual === "0")  return;

    actual = actual.slice(0,-1);

    reiniciar = false;

    if ((actual.length) < 1) actual = "0";

    mostrarPantalla();
}

// EVENTOS DE LOS BOTONES

botones.forEach(boton => {
    boton.addEventListener("click",() => {
        const number = boton.dataset.number
        const operation = boton.dataset.operation

        if (number) escribir(number);
        else if (boton.id === "equalButton") resolver();
        else if (operation) elegirOperador(operation);
        else if (boton.id === "resetButton") resetearCalculadora();
        else if (boton.id === "deleteButton") borrar();
    })
})





































