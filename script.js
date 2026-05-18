const cartas = [
    "Dragón",
    "Mago",
    "Caballero",
    "Lobo",
    "Fantasma"
];

function robarCarta(){

    const numeroAleatorio =
        Math.floor(Math.random() * cartas.length);

    const carta =
        cartas[numeroAleatorio];

    document.getElementById("carta").innerHTML =
        carta;
}