const moles = document.querySelectorAll(".mole");
const scoreDisplay = document.getElementById("score");
const restartButton = document.getElementById("restartButton");

let score = 0;
let activeMole = null;
let gameInterval = null;

function activateRandomMole() {

  if (activeMole) activeMole.classList.remove("active");

  
  const randomIndex = Math.floor(Math.random() * moles.length);
  activeMole = moles[randomIndex];
  activeMole.classList.add("active");
}

function startGame() {
  score = 0;
  scoreDisplay.textContent = `Score: ${score}`;
  if (gameInterval) clearInterval(gameInterval);
  gameInterval = setInterval(activateRandomMole, 1000); // every second
}

moles.forEach((mole) => {
  mole.addEventListener("click", () => {
    if (mole.classList.contains("active")) {
      score++;
      scoreDisplay.textContent = `Score: ${score}`;
      mole.classList.remove("active");
    }
  });
});

restartButton.addEventListener("click", startGame);

startGame();
