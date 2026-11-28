let timeLeft = 25 * 60;
let timerId = null;
let isWorkMode = true;

const timerDisplay = document.getElementById("timer-display");
const statusLabel = document.getElementById("status-label");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");
const workModeBtn = document.getElementById("work-mode-btn");
const breakModeBtn = document.getElementById("break-mode-btn");

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function startTimer() {
  if (timerId !== null) return;
  timerId = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      clearInterval(timerId);
      timerId = null;
      alert(isWorkMode ? "作業終了です！休憩しましょう。" : "休憩終了です！作業を再開しましょう。");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  pauseTimer();
  timeLeft = isWorkMode ? 25 * 60 : 5 * 60;
  updateDisplay();
}

function switchMode(work) {
  isWorkMode = work;
  if (isWorkMode) {
    statusLabel.textContent = "作業タイム（25分）";
    statusLabel.className = "status work";
    document.body.classList.remove("break-bg");
    workModeBtn.classList.add("active");
    breakModeBtn.classList.remove("active");
  } else {
    statusLabel.textContent = "休憩タイム（5分）";
    statusLabel.className = "status break";
    document.body.classList.add("break-bg");
    breakModeBtn.classList.add("active");
    workModeBtn.classList.remove("active");
  }
  resetTimer();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
workModeBtn.addEventListener("click", () => switchMode(true));
breakModeBtn.addEventListener("click", () => switchMode(false));

updateDisplay();
