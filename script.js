// Variables to control game state
let gameRunning = false; // Keeps track of whether game is active or not
let dropMaker; // Will store our timer that creates drops regularly
let score = 0;
let timeLeft = 30;
let winScore = 20;
let dropSpeed = 1000;
let timerInterval;

const winningMessages = [
  "Amazing! You helped bring clean water to a community!",
  "Great job! Every drop made a difference!",
  "Mission accomplished! Clean water changes lives!"
];

const losingMessages = [
  "Keep trying! Every drop matters.",
  "You're close! Give it another shot.",
  "Millions still need clean water. Try again!"
];

const milestones = [
  { score: 5, message: "Every drop counts!", triggered: false },
  { score: 10, message: "You're helping a community!", triggered: false },
  { score: 15, message: "Halfway to your goal!", triggered: false },
  { score: 20, message: "Clean water changes lives!", triggered: false }
];
// Wait for button click to start the game
document.getElementById("start-btn").addEventListener("click", startGame);
function setDifficulty() {
  const difficulty = document.getElementById("difficulty").value;
  const gameContainer = document.getElementById("game-container");

  gameContainer.classList.remove("easy", "normal", "hard");

  if (difficulty === "easy") {
    timeLeft = 40;
    winScore = 15;
    dropSpeed = 1200;
    gameContainer.classList.add("easy");
  }
  else if (difficulty === "hard") {
    timeLeft = 20;
    winScore = 25;
    dropSpeed = 700;
    gameContainer.classList.add("hard");
  }
  else {
    timeLeft = 30;
    winScore = 20;
    dropSpeed = 1000;
    gameContainer.classList.add("normal");
  }

  document.getElementById("goal").textContent = winScore;
}
function startGame() {

  if (gameRunning) return;

  clearInterval(dropMaker);
  clearInterval(timerInterval);

  gameRunning = true;

  document.getElementById("start-btn").disabled = true;

  document.getElementById("message").textContent =
    "Collect clean water and avoid dirty drops!";

  score = 0;
  milestones.forEach(m => m.triggered = false);

  setDifficulty(); // ONLY ONCE

  document.getElementById("score").textContent = score;
  document.getElementById("time").textContent = timeLeft;

 clearInterval(dropMaker);
dropMaker = setInterval(createDrop, dropSpeed);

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

  let messageArray;

  if (score >= winScore) {
    messageArray = winningMessages;
    confetti({ particleCount: 150, spread: 90 });
  } else {
    messageArray = losingMessages;
  }

  const randomMessage =
    messageArray[Math.floor(Math.random() * messageArray.length)];

  document.getElementById("message").textContent =
    `${randomMessage} Final Score: ${score}`;

  document.getElementById("start-btn").disabled = false;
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

  drop.addEventListener("click", () => {
    score += selectedDrop.points;
    document.getElementById("score").textContent = score;

    let milestoneReached = false;

    for (let i = 0; i < milestones.length; i++) {
  const milestone = milestones[i];

  if (score >= milestone.score && !milestone.triggered) {
    document.getElementById("message").textContent = milestone.message;
    milestone.triggered = true;
    milestoneReached = true;
    break; // stop after first milestone hit
  }
}

    if (!milestoneReached) {
      document.getElementById("message").textContent =
        selectedDrop.points > 0 ? "💧 Great catch!" : "🦠 Dirty water!";
    }
  });

  // spawn + styling stays HERE
  const gameWidth = document.getElementById("game-container").offsetWidth;
  const xPosition = Math.random() * (gameWidth - 60);
  drop.style.left = xPosition + "px";

  if (dropSpeed === 1200) drop.style.animationDuration = "5s";
  else if (dropSpeed === 700) drop.style.animationDuration = "2.5s";
  else drop.style.animationDuration = "4s";

  document.getElementById("game-container").appendChild(drop);

  drop.addEventListener("animationend", () => {
    drop.remove();
  });
}
function resetGame() {

  gameRunning = false;

  clearInterval(dropMaker);
  clearInterval(timerInterval);

  score = 0;
  timeLeft = 30;
  milestones.forEach(m => m.triggered = false);
  document.getElementById("score").textContent = score;
  document.getElementById("time").textContent = timeLeft;
  document.getElementById("start-btn").disabled = false;
  document.getElementById("message").textContent =
  "Game reset! Click Start to play again.";
  document.getElementById("start-btn").textContent = "Start Game";

  document.querySelectorAll(".water-drop").forEach(drop => drop.remove());
}