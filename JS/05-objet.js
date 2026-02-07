// Lección 5 — Objetos

console.log("Listado de packs turísticos");


// ARREGLO DE OBJETOS
const packs = [

    {
        destino: "Rapa Nui",
        precio: 700000,
        duracion: "7 días",
        incluye: "transporte, alojamiento y tour",

        // MÉTODO
        mostrarInfo: function(){
            return `${this.destino} - $${this.precio} por persona (${this.duracion})`;
        }
    },

    {
        destino: "San Pedro de Atacama",
        precio: 500000,
        duracion: "7 días",
        incluye: "transporte, alojamiento y tour",

        mostrarInfo: function(){
            return `${this.destino} - $${this.precio} por persona (${this.duracion})`;
        }
    },

    {
        destino: "Patagonia chilena",
        precio: 600000,
        duracion: "7 días",
        incluye: "transporte, alojamiento y tour",

        mostrarInfo: function(){
            return `${this.destino} - $${this.precio} por persona (${this.duracion})`;
        }
    }

];


// forEach
packs.forEach(function(pack){
    console.log(pack.mostrarInfo());
});
