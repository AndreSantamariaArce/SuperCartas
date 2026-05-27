// =====================================================
// JUEGO DE CARTAS - SCRIPT PRINCIPAL
// =====================================================

// =================================================
// CARGAR HEADER
// =================================================

fetch("components/header.html")

.then(function(respuesta){

    return respuesta.text();

})

.then(function(data){

    document.getElementById("headerContainer")

    .innerHTML = data;
});



// =================================================
// CARGAR FOOTER
// =================================================

fetch("components/footer.html")

.then(function(respuesta){

    return respuesta.text();

})

.then(function(data){

    document.getElementById("footerContainer")

    .innerHTML = data;
});

// =================================================
// CONTROL DE TURNOS
// =================================================

// true = jugador
// false = enemigo

let turnoJugador = true;

// =================================================
// QUIÉN EMPIEZA SEGÚN VELOCIDAD
// =================================================

if(jugador.velocidad >= enemigo.velocidad){

    turnoJugador = true;

}else{

    turnoJugador = false;
}

// =====================================================
// DATOS DEL JUGADOR
// =====================================================

const jugador = {

    // Vida principal
    vida: 100,

    // Escudo que absorbe daño primero
    escudo: 30,

    // Velocidad (más adelante puede servir para turnos)
    velocidad: 15,

    // Daño base
    dano: 20,

    // Probabilidad de crítico
    critico: 25
};


// =====================================================
// DATOS DEL ENEMIGO
// =====================================================

const enemigo = {

    vida: 100,
    escudo: 20,
    velocidad: 10,
    dano: 15,
    critico: 10
};


// =====================================================
// LISTA DE CARTAS
// =====================================================
//
// Cada carta tiene:
//
// nombre  -> nombre visual
// tipo    -> qué hace
// valor   -> cuánto afecta
//
// =====================================================

const cartas = [

    // =========================
    // ATAQUES
    // =========================

    {
        nombre: "Espadazo",
        tipo: "ataque",
        valor: 20
    },

    {
        nombre: "Bola de Fuego",
        tipo: "ataque",
        valor: 25
    },

    {
        nombre: "Rayo",
        tipo: "ataque",
        valor: 30
    },

    // =========================
    // DEFENSA
    // =========================

    {
        nombre: "Escudo",
        tipo: "defensa",
        valor: 15
    },

    // =========================
    // CURACIÓN
    // =========================

    {
        nombre: "Curación",
        tipo: "curacion",
        valor: 20
    }

];


// =====================================================
// FUNCIÓN:
// ACTUALIZAR ESTADÍSTICAS EN PANTALLA
// =====================================================

function actualizarUI(){

    // =========================
    // JUGADOR
    // =========================

    document.getElementById("vidaJugador").innerHTML =
        jugador.vida;

    document.getElementById("escudoJugador").innerHTML =
        jugador.escudo;

    document.getElementById("velocidadJugador").innerHTML =
        jugador.velocidad;

    document.getElementById("danoJugador").innerHTML =
        jugador.dano;

    document.getElementById("criticoJugador").innerHTML =
        jugador.critico;


    // =========================
    // ENEMIGO
    // =========================

    document.getElementById("vidaEnemigo").innerHTML =
        enemigo.vida;

    document.getElementById("escudoEnemigo").innerHTML =
        enemigo.escudo;

    document.getElementById("velocidadEnemigo").innerHTML =
        enemigo.velocidad;

    document.getElementById("danoEnemigo").innerHTML =
        enemigo.dano;

    document.getElementById("criticoEnemigo").innerHTML =
        enemigo.critico;
}


// =====================================================
// FUNCIÓN:
// GENERAR LAS 5 CARTAS DEL JUGADOR
// =====================================================

function generarCartas(){

    // Contenedor visual donde estarán las cartas
    const contenedor =
        document.getElementById("cartasJugador");

    // Limpiar cartas anteriores
    contenedor.innerHTML = "";


    // Crear 5 cartas
    for(let i = 0; i < 5; i++){

        // Número aleatorio
        const numeroAleatorio =
            Math.floor(Math.random() * cartas.length);

        // Carta seleccionada
        const cartaData =
            cartas[numeroAleatorio];

        // Crear div HTML
        const carta =
            document.createElement("div");

        // Agregar clase CSS
        carta.classList.add("carta");

        // Mostrar nombre
        carta.innerHTML =
            cartaData.nombre;


        // =================================================
        // CUANDO EL JUGADOR HACE CLICK
        // =================================================

        carta.addEventListener("click", function(){

            // =========================================
            // SI NO ES TURNO DEL JUGADOR
            // DETENER FUNCIÓN
            // =========================================

            if(!turnoJugador){

                return;
            }

            // =========================================
            // USAR CARTA
            // =========================================

            usarCarta(cartaData);

            // =========================================
            // ELIMINAR CARTA USADA
            // =========================================

            carta.remove();

            // =========================================
// SI YA NO QUEDAN CARTAS
// TERMINAR TURNO AUTOMÁTICAMENTE
// =========================================

const cartasRestantes =
    document.querySelectorAll(".carta");

if(cartasRestantes.length === 0){

    turnoJugador = false;

    setTimeout(function(){

        turnoEnemigo();

    }, 1000);
}

        });

    


        // =============================================
        // MOSTRAR CARTA EN PANTALLA
        // =============================================

        contenedor.appendChild(carta);

    }

}


// =====================================================
// FUNCIÓN:
// USAR CARTA
// =====================================================

function usarCarta(carta){

    // =================================================
    // CARTA DE ATAQUE
    // =================================================

    if(carta.tipo === "ataque"){

        let dano =
            carta.valor;

        // =============================================
        // EL ESCUDO ABSORBE PRIMERO
        // =============================================

        if(enemigo.escudo > 0){

            enemigo.escudo -= dano;

            // Si el escudo queda negativo
            if(enemigo.escudo < 0){

                // El sobrante daña vida
                enemigo.vida += enemigo.escudo;

                // Resetear escudo
                enemigo.escudo = 0;
            }

        }else{

            // Si no tiene escudo
            enemigo.vida -= dano;
        }

        alert(
            "Usaste " +
            carta.nombre +
            " e hiciste " +
            dano +
            " daño"
        );
    }


    // =================================================
    // CARTA DE DEFENSA
    // =================================================

    if(carta.tipo === "defensa"){

        jugador.escudo += carta.valor;

        alert(
            "Ganaste " +
            carta.valor +
            " de escudo"
        );
    }


    // =================================================
    // CARTA DE CURACIÓN
    // =================================================

    if(carta.tipo === "curacion"){

        jugador.vida += carta.valor;

        // Evitar pasar de 100
        if(jugador.vida > 100){

            jugador.vida = 100;
        }

        alert(
            "Recuperaste " +
            carta.valor +
            " de vida"
        );
    }


    // =================================================
    // ACTUALIZAR PANTALLA
    // =================================================

    actualizarUI();


    // =================================================
    // REVISAR SI EL ENEMIGO MURIÓ
    // =================================================

    // =============================================
// REVISAR VICTORIA
// =============================================

if(enemigo.vida <= 0){

    enemigo.vida = 0;

    actualizarUI();

    alert("¡Ganaste!");

    // =========================================
    // MOSTRAR BOTÓN REINICIAR
    // =========================================

    document.getElementById("botonReiniciar")

    .style.display = "block";

    // =========================================
    // DESACTIVAR TURNO
    // =========================================

    turnoJugador = false;
}
}


// =====================================================
// INICIAR JUEGO
// =====================================================

// Mostrar estadísticas iniciales
actualizarUI();

// Crear cartas iniciales
generarCartas();

// =================================================
// FUNCIÓN TURNO ENEMIGO
// =================================================

function turnoEnemigo(){


    // =============================================
    // MENSAJE SIMPLE
    // =============================================

    alert("Turno del enemigo");


    // =============================================
    // DAÑO ALEATORIO
    // =============================================

    let dano =
        Math.floor(Math.random() * 20) + 10;


    // =============================================
    // EL ESCUDO ABSORBE PRIMERO
    // =============================================

    if(jugador.escudo > 0){

        jugador.escudo -= dano;

        if(jugador.escudo < 0){

            jugador.vida += jugador.escudo;

            jugador.escudo = 0;
        }

    }else{

        jugador.vida -= dano;
    }


    // =============================================
    // ACTUALIZAR INTERFAZ
    // =============================================

    actualizarUI();


    // =============================================
    // REVISAR DERROTA
    // =============================================

    if(jugador.vida <= 0){

        alert("Perdiste");

        return;
    }


    // =============================================
    // REGRESAR TURNO AL JUGADOR
    // =============================================

    turnoJugador = true;


    // =============================================
    // GENERAR NUEVAS CARTAS
    // =============================================

    generarCartas();
}

// =================================================
// BOTÓN FINALIZAR TURNO
// =================================================

document.getElementById("botonTurno")

.addEventListener("click", function(){


    // =============================================
    // SI YA ES TURNO ENEMIGO
    // NO HACER NADA
    // =============================================

    if(!turnoJugador){

        return;
    }


    // =============================================
    // CAMBIAR TURNO
    // =============================================

    turnoJugador = false;


    // =============================================
    // ESPERAR 1 SEGUNDO
    // PARA QUE SE SIENTA MÁS NATURAL
    // =============================================

    setTimeout(function(){

        turnoEnemigo();

    }, 1000);

});

// =================================================
// BOTÓN REINICIAR
// =================================================

document.getElementById("botonReiniciar")

.addEventListener("click", function(){


    // =============================================
    // RESTAURAR JUGADOR
    // =============================================

    jugador.vida = 100;
    jugador.escudo = 30;


    // =============================================
    // RESTAURAR ENEMIGO
    // =============================================

    enemigo.vida = 100;
    enemigo.escudo = 20;


    // =============================================
    // OCULTAR BOTÓN
    // =============================================

    document.getElementById("botonReiniciar")

    .style.display = "none";


    // =============================================
    // REGRESAR TURNO
    // =============================================

    turnoJugador = true;


    // =============================================
    // ACTUALIZAR TODO
    // =============================================

    actualizarUI();

    generarCartas();
});

// =================================================
// BOTÓN REINICIAR
// =================================================

document.getElementById("botonReiniciar")

.addEventListener("click", function(){


    // =============================================
    // RESTAURAR JUGADOR
    // =============================================

    jugador.vida = 100;
    jugador.escudo = 30;


    // =============================================
    // RESTAURAR ENEMIGO
    // =============================================

    enemigo.vida = 100;
    enemigo.escudo = 20;


    // =============================================
    // OCULTAR BOTÓN
    // =============================================

    document.getElementById("botonReiniciar")

    .style.display = "none";


    // =============================================
    // REGRESAR TURNO
    // =============================================

    turnoJugador = true;


    // =============================================
    // ACTUALIZAR TODO
    // =============================================

    actualizarUI();

    generarCartas();
});

// =============================================
// INICIAR JUEGO
// =============================================

// Actualizar estadísticas visuales
actualizarUI();


// =============================================
// EL JUGADOR EMPIEZA
// =============================================

turnoJugador = true;


// =============================================
// GENERAR LAS PRIMERAS CARTAS
// =============================================

generarCartas();

// =============================================
// JavaScript para actualizar vida EN FOOTER
// =============================================

function actualizarVida(actual, max) {
  const barra = document.getElementById("vidaBarra");
  const texto = document.getElementById("vidaTexto");

  let porcentaje = (actual / max) * 100;
  barra.style.width = porcentaje + "%";
  texto.textContent = actual + "/" + max;
}

// Ejemplo: bajar vida a 75
actualizarVida(75, 100);