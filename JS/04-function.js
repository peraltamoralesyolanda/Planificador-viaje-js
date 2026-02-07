// Lección 4 — Funciones

console.log("Packs turísticos disponibles (precio por persona / duración 7 días):");
console.log("- Rapa Nui");
console.log("- San Pedro de Atacama");
console.log("- Patagonia chilena");


// FUNCIÓN que recibe un parámetro y retorna un resultado
function calcularPack(destino){

    if(destino.includes("rapa nui")){
        return 700000;
    } 
    else if(destino.includes("san pedro")){
        return 500000;
    } 
    else if(destino.includes("patagonia")){
        return 600000;
    } 
    else{
        return "Destino no disponible";
    }
}


// PEDIR DESTINO
let destinoUsuario = prompt("Ingresa un destino");


// VALIDAR que el usuario no presione cancelar
if(destinoUsuario !== null){

    destinoUsuario = destinoUsuario.toLowerCase();

    let precio = calcularPack(destinoUsuario);

    // MOSTRAR RESULTADO (DESTINO + PRECIO)
    if(typeof precio === "number"){

        console.log(`Destino elegido: ${destinoUsuario}`);
        console.log(`Precio por persona (7 días): $${precio}`);

        alert(`Destino elegido: ${destinoUsuario}
Precio por persona (7 días): $${precio}`);

    }else{
        alert(precio);
    }

}else{
    alert("Operación cancelada.");
}
