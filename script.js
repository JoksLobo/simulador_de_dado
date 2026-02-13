function rollDice() {
  const dice = document.getElementById("dice");
  const xRotation = Math.floor(Math.random() * 4) * 90;
  const yRotation = Math.floor(Math.random() * 4) * 90;

  dice.style.transform = `rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;
}

function changeColor(color) {
  const dice = document.getElementById("dice");
  const faces = dice.querySelectorAll(".face");
  faces.forEach((face) => {
    face.style.backgroundColor = color;
  });
}
const vermelho = document.querySelector(".vermelho");
vermelho.addEventListener("click", () => {
  changeColor("red");
});
const amarelo = document.querySelector(".amarelo");
amarelo.addEventListener("click", () => {
  changeColor("yellow");
});
const azul = document.querySelector(".azul");
azul.addEventListener("click", () => {
  changeColor("rgb(74,74,236");
});
const verde = document.querySelector(".verde");
verde.addEventListener("click", () => {
  changeColor("green");
});
const branco = document.querySelector(".branco");
branco.addEventListener("click", () => {
  changeColor("white");
});
