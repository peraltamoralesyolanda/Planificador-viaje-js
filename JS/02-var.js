// Lección 2 — Variables, expresiones y condicionales

console.log("Calculadora de presupuesto de viaje");

// Constante, el presupuesto del usuario
const personas =Number(prompt("¿Cuántas personas irán de viaje?"));
const presupuesto = Number(prompt("¿Cuánto es el presupuesto por persona para ir de viaje?"));

// LET → gastos del viaje
let transporte = Number(prompt("Costo del transporte por persona:"));
let alojamiento = Number(prompt("Costo del alojamiento por persona:"));
let comida = Number(prompt("costo en comida por persona"));

// saldo
let suma = transporte + alojamiento + comida;
let resta = presupuesto - suma;
let multiplicacion = suma * personas;
let division = suma / personas; //costo por persona

console.log("Total de gastos:", suma);
console.log("Dinero restante:", resta);
console.log("Gasto total de los integrantes:", multiplicacion);
console.log("Gasto dividido por personas:", division);

// if y else
if (resta >= 0) {
    alert("¡Puedes realizar el viaje!");
} else {
    alert("No alcanza el presupuesto 😢");
}

// SWITCH
let opcion = prompt(
`¿Qué deseas hacer?
1 → Ver dinero restante
2 → Ver total de gastos
3 → Cancelar viaje`
);

switch(opcion){
    case "1":
        alert(`Te sobran ${resta} pesos.`);
        break;

    case "2":
        alert(`El total del viaje es ${suma} pesos.`);
        break;

    case "3":
        alert("Viaje cancelado.");
        break;

    default:
        alert("Opción no válida.");
}
