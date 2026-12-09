
const pantalla = document.getElementById("pantalla");
const operacion = document.getElementById("operacion");
const botones = document.querySelector(".botones");

let actual = "0";
let anterior = null;
let operador = null;
let reiniciar = false;

function actualizar() {
    pantalla.value = actual;
}

function numero(valor) {
    if (reiniciar) {
        actual = valor;
        reiniciar = false;
    } else {
        actual = actual === "0" ? valor : actual + valor;
    }

    actualizar();
}

function decimal() {
    if (reiniciar) {
        actual = "0";
        reiniciar = false;
    }

    if (!actual.includes(".")) {
        actual += ".";
    }

    actualizar();
}

function elegirOperador(valor) {
    if (operador && !reiniciar) {
        calcular();
    }

    anterior = Number(actual);
    operador = valor;
    reiniciar = true;

    operacion.textContent = anterior + " " + simbolo(valor);
}

function simbolo(valor) {
    return {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
    }[valor];
}

function calcular() {
    if (operador === null || anterior === null) return;

    const segundo = Number(actual);
    let resultado;

    switch (operador) {
        case "+":
            resultado = anterior + segundo;
            break;
        case "-":
            resultado = anterior - segundo;
            break;
        case "*":
            resultado = anterior * segundo;
            break;
        case "/":
            if (segundo === 0) {
                actual = "Error";
                anterior = null;
                operador = null;
                reiniciar = true;
                operacion.textContent = "No se puede dividir entre cero";
                actualizar();
                return;
            }
            resultado = anterior / segundo;
            break;
    }

    operacion.textContent = anterior + " " + simbolo(operador) + " " + segundo + " =";

    actual = String(Number(resultado.toPrecision(12)));
    anterior = null;
    operador = null;
    reiniciar = true;

    actualizar();
}

function limpiar() {
    actual = "0";
    anterior = null;
    operador = null;
    reiniciar = false;
    operacion.textContent = "";
    actualizar();
}

function borrar() {
    if (reiniciar || actual === "Error") {
        actual = "0";
        reiniciar = false;
    } else {
        actual = actual.length > 1 ? actual.slice(0, -1) : "0";
    }

    actualizar();
}

function porcentaje() {
    if (actual === "Error") return;

    actual = String(Number(actual) / 100);
    actualizar();
}

function cambiarSigno() {
    if (actual === "Error" || Number(actual) === 0) return;

    actual = String(Number(actual) * -1);
    actualizar();
}

botones.addEventListener("click", (evento) => {
    const boton = evento.target.closest("button");

    if (!boton) return;

    const accion = boton.dataset.action;
    const valor = boton.dataset.value;

    if (accion === "number") numero(valor);
    if (accion === "decimal") decimal();
    if (accion === "operator") elegirOperador(valor);
    if (accion === "equals") calcular();
    if (accion === "clear") limpiar();
    if (accion === "delete") borrar();
    if (accion === "percent") porcentaje();
    if (accion === "sign") cambiarSigno();
});

actualizar();
