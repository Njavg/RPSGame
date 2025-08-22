console.log("Hello world!")

let humanScore = 0;
let computerScore = 0;
let maxPoints = null;  // puntos a ganar definidos por el usuario
let gameOver = false;

function getComputerChoice() {
    const numero = Math.floor(Math.random() * 3);
    if (numero === 0) {
        return "Piedra";
    } else if (numero === 1) {
        return "Papel";
    } else {
        return "Tijeras";
    }
}

function playGame(userChoice) {
    if (gameOver) return;

    const computerChoice = getComputerChoice();

    if (!["Piedra","Papel","Tijeras"].includes(userChoice)) {
        return { userChoice: null, computerChoice, winner: "invalid" };
    }

    if (
        (computerChoice === "Piedra" && userChoice === "Tijeras") ||
        (computerChoice === "Tijeras" && userChoice === "Papel") ||
        (computerChoice === "Papel" && userChoice === "Piedra")
    ) {
        computerScore++;
        return { userChoice, computerChoice, winner: "computer" };
    } else if (
        (userChoice === "Piedra" && computerChoice === "Tijeras") ||
        (userChoice === "Tijeras" && computerChoice === "Papel") ||
        (userChoice === "Papel" && computerChoice === "Piedra")
    ) {
        humanScore++;
        return { userChoice, computerChoice, winner: "user" };
    } else {
        return { userChoice, computerChoice, winner: "tie" };
    }
}

const modeButtons = document.querySelectorAll(".modeBtn");
const userChoicesDiv = document.getElementById("userChoices");
const btnPiedra = document.getElementById("btnPiedra");
const btnPapel = document.getElementById("btnPapel");
const btnTijeras = document.getElementById("btnTijeras");
const log = document.getElementById("log");
const log1 = document.getElementById("log1");
const log2 = document.getElementById("log2");
const log3 = document.getElementById("log3");
const log4 = document.getElementById("log4");
const scoreDisplay = document.getElementById("score");
const resetBtn = document.getElementById("resetBtn");

function updateScore() {
    scoreDisplay.innerText = `Puntajes - Usuario: ${humanScore} | Computadora: ${computerScore}`;
}

function endGame(winner) {
    gameOver = true;
    log4.innerText = "¡Juego terminado! ";
    if (winner === "user") {
        log3.innerText = "¡Felicidades, ganaste la partida!";
    } else {
        log3.innerText = "La computadora ganó la partida. Mejor suerte la próxima.";
    }
    // Mostrar botón reinicio
    resetBtn.style.display = "inline-block";

    // Deshabilitar botones de elección
    btnPiedra.disabled = true;
    btnPapel.disabled = true;
    btnTijeras.disabled = true;
}

// Listener para elegir modo de juego
modeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        maxPoints = parseInt(btn.getAttribute("data-points"));
        humanScore = 0;
        computerScore = 0;
        gameOver = false;

        // Mostrar botones de elección y ocultar selección de modo
        userChoicesDiv.style.display = "block";
        document.getElementById("gameModeSelection").style.display = "none";
        resetBtn.style.display = "none";

        // Habilitar botones de elección
        btnPiedra.disabled = false;
        btnPapel.disabled = false;
        btnTijeras.disabled = false;

        log.innerText = `Modo de juego elegido: Primero en llegar a ${maxPoints} punto(s) gana.`;
        log1.innerText = "";
        updateScore();
    });
});

// Listener para jugar ronda
[btnPiedra, btnPapel, btnTijeras].forEach(btn => {
    btn.addEventListener("click", () => {
        if (gameOver) return; // no jugar si terminó el juego

        const userChoice = btn.innerText;
        const result = playGame(userChoice);

        if (result.winner === "invalid") {
            log.innerText = "Entrada inválida.";
            log1.innerText = "";
            log2.innerText = "";
            log3.innerText = "";
            return;
        }

        log.innerText = `Usted eligió: ${result.userChoice}`;
        log1.innerText = `Su oponente eligió: ${result.computerChoice}`;

        if (result.winner === "user") {
            log2.innerText = "¡Gana Usuario!";
        } else if (result.winner === "computer") {
            log2.innerText = "Gana Computadora";
        } else {
            log2.innerText = "Empate";
        }
        updateScore();

        // Chequear si alguien ganó la partida
        if (humanScore >= maxPoints) {
            endGame("user");
        } else if (computerScore >= maxPoints) {
            endGame("computer");
        }
    });
});

// Listener para reiniciar juego
resetBtn.addEventListener("click", () => {
    // Resetear variables y mostrar selección de modo
    humanScore = 0;
    computerScore = 0;
    maxPoints = null;
    gameOver = false;

    userChoicesDiv.style.display = "none";
    document.getElementById("gameModeSelection").style.display = "block";
    resetBtn.style.display = "none";

    log.innerText = "";
    log1.innerText = "";
    log2.innerText = "";
    log3.innerText = "";
    log4.innerText = "";
    scoreDisplay.innerText = "";
});