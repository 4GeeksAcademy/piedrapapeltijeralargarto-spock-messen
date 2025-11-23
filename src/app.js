window.onload = function () {
  //write your code here
  const choises = ["rock", "paper", "scissors", "lizard", "spock"]
  const rules = {
    rock: ['scissors', "lizard"],
    paper: ["rock", "spock"],
    scissors: ["paper", "lizard"],
    lizard: ["spock", "paper"],
    spock: ["scissors", "rock"]
  }

  function jugar(usuario) {
    usuario = usuario.toLowerCase();

    if (!choises.includes(usuario)) {
      console.log("Opción inválida. Elige: rock", "paper", "scissors", "lizard", "spock");
      return;
    }

    let computadora = choises[Math.floor(Math.random() * choises.length)];

    console.log("Tú elegiste:", usuario);
    console.log("La computadora eligió:", computadora);

    if (usuario === computadora) {
      console.log("Empate");
      return;
    }
    if (rules[usuario].includes(computadora)) {
      console.log("Ganaste");
    } else {
      console.log("Perdiste");
    }
  };

  jugar("ROCK");

};
