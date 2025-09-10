let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;
let lapTimes = [];

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");
const modeToggle = document.getElementById("modeToggle");

// Format time (hh:mm:ss.ms)
function timeToString(time) {
  let hrs = Math.floor(time / 3600000);
  let mins = Math.floor((time % 3600000) / 60000);
  let secs = Math.floor((time % 60000) / 1000);
  let ms = Math.floor((time % 1000) / 10);

  return (
    hrs.toString().padStart(2, "0") + ":" +
    mins.toString().padStart(2, "0") + ":" +
    secs.toString().padStart(2, "0") + "." +
    ms.toString().padStart(2, "0")
  );
}

// Start / Pause toggle
function startPause() {
  if (!isRunning) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      display.textContent = timeToString(elapsedTime);
    }, 10);
    startPauseBtn.textContent = "Pause";
    isRunning = true;
  } else {
    clearInterval(timerInterval);
    startPauseBtn.textContent = "Start";
    isRunning = false;
  }
}

// Reset
function reset() {
  clearInterval(timerInterval);
  display.textContent = "00:00:00.00";
  elapsedTime = 0;
  startPauseBtn.textContent = "Start";
  isRunning = false;
  lapTimes = [];
  laps.innerHTML = "";
}

// Add Lap
function addLap() {
  if (isRunning) {
    lapTimes.push(elapsedTime);
    updateLaps();
  }
}

// Update Laps with highlights
function updateLaps() {
  laps.innerHTML = "";

  let minLap = Math.min(...lapTimes);
  let maxLap = Math.max(...lapTimes);

  lapTimes.forEach((lap, index) => {
    const li = document.createElement("li");
    li.textContent = `Lap ${index + 1}: ${timeToString(lap)}`;

    if (lap === minLap) li.classList.add("best");
    if (lap === maxLap) li.classList.add("worst");

    laps.appendChild(li);
  });
}

// Dark / Light Mode
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  modeToggle.textContent = 
    document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Event Listeners
startPauseBtn.addEventListener("click", startPause);
resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", addLap);
