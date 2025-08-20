console.log("Hello world!")

let humanScore = 0
let computerScore = 0

function getComputerChoice() {
    const numero = Math.floor(Math.random() * 3); // genera 0, 1 o 2
      if (numero === 0) {
        return "Piedra";
      } else if (numero === 1) {
        return "Papel";
      } else {
        return "Tijeras";
      }

}

document.addEventListener("DOMContentLoaded", () => {
  const signButton = document.querySelector("#signButton");
  const log = document.querySelector("#log");
  const log1 = document.querySelector("#log1");
  

  if (signButton && log) { // verificar que existan
    signButton.addEventListener("click", () => {
        let sign = prompt("Elige 1 para piedra \nElige 2 para papel \nElige 3 para tijeras");
        let computer = getComputerChoice();
        let selectusuario = sign;
        console.log(computer);

        //cambia eleccion del usuario a texto para posterior evaluacion
            if (selectusuario === "1") {
                selectusuario = "Piedra";
            } else if (selectusuario === "2") {
                selectusuario = "Papel";
            } else if (selectusuario === "3") {
                selectusuario = "Tijeras";
            } else {
                selectusuario = undefined;
            }
                console.log(selectusuario);

        //evalua quien gana la ronda
        if ((computer === "Piedra" && selectusuario === "Tijeras") ||
            (computer === "Tijeras" && selectusuario === "Papel") ||
            (computer === "Papel" && selectusuario === "Piedra")) {
            console.log("gana la computadora");
        } else if (
            (selectusuario === "Piedra" && computer === "Tijeras") ||
            (selectusuario === "Tijeras" && computer === "Papel") ||
            (selectusuario === "Papel" && computer === "Piedra")) {
            console.log("gana usuario")
        } else {
            console.log("empate");
        }

        //escribe en el HTML los resultados
        if (sign === null) {
            log.innerText = "No introdujo ningun numero";
        } else if (sign.toLowerCase() != "1" && sign.toLowerCase() != "2" && sign.toLowerCase() != "3") {
            log.innerText = "Este no es un numero valido";
        } else if (sign.toLowerCase() === "1") {
            log.innerText = "Usted eligio Piedra";
            log1.innerText = `Su oponente eligio: ${computer}`;
        } else if (sign.toLowerCase() === "2") {
            log.innerText = "Usted eligio Papel";
            log1.innerText = `Su oponente eligio: ${computer}`;
        } else {
            log.innerText = "Usted eligio Tijera";
            log1.innerText = `Su oponente eligio: ${computer}`;
        }
    });
  }
  else {
    console.log("No existe un elemento")
  }
});