
let puntos = 0;
let preguntaActual = 1;
let respuestaCorrecta = "kirby";
let juegoTerminado = false;

// Verificar la respuesta

function verificarRespuesta(respuesta) {

    if (juegoTerminado) return;

    respuesta = respuesta.toLowerCase();

    if (respuesta === respuestaCorrecta) {

        puntos += 50;

        document.body.style.background =
            "linear-gradient(135deg, #ff99cc, #ffd6e8, #fff0a8)";

        document.getElementById("puntos").textContent = puntos;

        alert("🎉 ¡Correcto! Ganaste 50 puntos.");

        celebrar();

    } else {

        document.body.style.background =
            "linear-gradient(135deg, #d8b4fe, #ffb6d9)";

        alert("❌ Respuesta incorrecta. No ganaste puntos.");

    }

    // Pasar a la segunda pregunta

    if (preguntaActual === 1) {

        preguntaActual = 2;
        respuestaCorrecta = "king dedede";

        document.getElementById("numeroPregunta").textContent =
            "Pregunta 2 de 2";

        document.getElementById("pregunta").textContent =
            "¿Cómo se llama el rey que gobierna Dream Land?";

        document.getElementById("opciones").innerHTML = `

            <button onclick="verificarRespuesta(this.value)" value="Meta Knight">
                Meta Knight
            </button>

            <button onclick="verificarRespuesta(this.value)" value="Bowser">
                Bowser
            </button>

            <button onclick="verificarRespuesta(this.value)" value="King Dedede">
                King Dedede
            </button>

            <button onclick="verificarRespuesta(this.value)" value="Waddle Dee">
                Waddle Dee
            </button>

        `;

    } else {

        // Terminar el juego

        juegoTerminado = true;

        document.getElementById("numeroPregunta").textContent =
            "Juego terminado";

        document.getElementById("pregunta").textContent =
            "¡Terminaste el Anime Quiz!";

        if (puntos === 100) {

            document.getElementById("resultado").textContent =
                "🏆 ¡Perfecto! Conseguiste 100 de 100 puntos.";

        } else if (puntos === 50) {

            document.getElementById("resultado").textContent =
                "⭐ ¡Bien hecho! Conseguiste 50 de 100 puntos.";

        } else {

            document.getElementById("resultado").textContent =
                "😢 Conseguiste 0 de 100 puntos. ¡Inténtalo de nuevo!";

        }

        document.getElementById("opciones").innerHTML = `
            <button onclick="location.reload()">
                Volver a jugar
            </button>
        `;

    }

}


// Confeti al responder correctamente

function celebrar() {

    for (let i = 0; i < 100; i++) {

        const confeti = document.createElement("div");

        confeti.className = "confeti";

        confeti.style.left = Math.random() * 100 + "vw";

        confeti.style.backgroundColor =
            `hsl(${Math.random() * 360}, 100%, 75%)`;

        confeti.style.animationDelay = Math.random() + "s";

        document.body.appendChild(confeti);

        confeti.onanimationend = () => confeti.remove();

    }

}


// Objetos de Kirby que caen constantemente

setInterval(() => {

    const objetos = ["⭐", "🌟", "💗", "🍓", "✨", "🍰"];

    const estrella = document.createElement("div");

    estrella.className = "estrella";

    estrella.textContent =
        objetos[Math.floor(Math.random() * objetos.length)];

    estrella.style.left = Math.random() * 95 + "vw";

    document.body.appendChild(estrella);

    estrella.onanimationend = () => estrella.remove();

}, 700);