// Variables to control game state
let gameRunning = false; // Keeps track of whether game is active or not
let dropMaker; // Will store our timer that creates drops regularly
let score = 0;
let timeLeft = 30;
let timerInterval;

// Wait for button click to start the game
document.getElementById("start-btn").addEventListener("click", startGame);

function startGame() {

  if (gameRunning) return;

  clearInterval(dropMaker);
  clearInterval(timerInterval);

  gameRunning = true;

document.getElementById("message").textContent =
  "Catch the good drops!";
  score = 0;
  timeLeft = 30;

  document.getElementById("score").textContent = score;
  document.getElementById("time").textContent = timeLeft;

  dropMaker = setInterval(createDrop, 1000);

  timerInterval = setInterval(() => {

    timeLeft--;

    document.getElementById("time").textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }

  }, 1000);
}
function endGame() {

  gameRunning = false;

  clearInterval(dropMaker);
  clearInterval(timerInterval);

  document.getElementById("message").textContent =
    `Game Over! Final Score: ${score}`;

  document.getElementById("start-btn").textContent = "Play Again";

  document.querySelectorAll(".water-drop").forEach(drop => {
    drop.remove();
  });
}

function createDrop() {

  const drop = document.createElement("div");
  drop.className = "water-drop";

  const dropTypes = [
  { className: "", points: 1 },
  { className: "", points: 1 },
  { className: "", points: 1 },
  { className: "bad-drop", points: -2 },
  { className: "dirty-drop", points: -5 }
];

  const selectedDrop =
    dropTypes[Math.floor(Math.random() * dropTypes.length)];

  if (selectedDrop.className) {
    drop.classList.add(selectedDrop.className);
  }

  // Clicking a drop
  drop.addEventListener("click", () => {

    score += selectedDrop.points;

    document.getElementById("score").textContent = score;

    if (selectedDrop.points > 0) {
      document.getElementById("message").textContent =
        "Great catch!";
    } else {
      document.getElementById("message").textContent =
        "Oops! Dirty water!";
    }

    drop.remove();
  });

  // Make drops different sizes
  const initialSize = 60;
  const sizeMultiplier = Math.random() * 0.8 + 0.5;
  const size = initialSize * sizeMultiplier;
  drop.style.width = drop.style.height = `${size}px`;

  // Random position
  const gameWidth = document.getElementById("game-container").offsetWidth;
  const xPosition = Math.random() * (gameWidth - 60);
  drop.style.left = xPosition + "px";

  drop.style.animationDuration = "4s";

  document.getElementById("game-container").appendChild(drop);

  drop.addEventListener("animationend", () => {
    drop.remove();
  });
}
window.addEventListener("DOMContentLoaded", () => {
  const resetBtn = document.getElementById("reset-btn");

  if (resetBtn) {
    resetBtn.addEventListener("click", resetGame);
  }
});

function resetGame() {

  gameRunning = false;

  clearInterval(dropMaker);
  clearInterval(timerInterval);

  score = 0;
  timeLeft = 30;

  document.getElementById("score").textContent = score;
  document.getElementById("time").textContent = timeLeft;

  document.getElementById("message").textContent =
  "Game reset! Click Start to play again.";
  document.getElementById("start-btn").textContent = "Start Game";

  document.querySelectorAll(".water-drop").forEach(drop => drop.remove());
}