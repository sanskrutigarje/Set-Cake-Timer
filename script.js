let cakeTimes = {
  "Chocolate Cake": 35,
  "Red Velvet": 30,
  "Cheesecake": 50,
  "Cupcakes": 20,
  "Brownies": 25
};

let totalSeconds = 0;
let timer;
let running = false;

// Load streak
let streak = localStorage.getItem("bakingStreak") || 0;
document.getElementById("streak").innerText = streak;

function setCakeTime() {
  let cake = document.getElementById("cakeSelect").value;
  if (cake) {
    totalSeconds = cakeTimes[cake] * 60;
    updateDisplay();
  }
}

function updateDisplay() {
  let mins = Math.floor(totalSeconds / 60);
  let secs = totalSeconds % 60;
  document.getElementById("time").innerText =
    `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
}

function startTimer() {
  if (!running && totalSeconds > 0) {
    running = true;
    timer = setInterval(() => {
      if (totalSeconds > 0) {
        totalSeconds--;
        updateDisplay();
      } else {
        finishBake();
      }
    }, 1000);
  }
}

function pauseTimer() {
  clearInterval(timer);
  running = false;
}

function resetTimer() {
  clearInterval(timer);
  running = false;
  document.getElementById("time").innerText = "00:00";
}

function finishBake() {
  clearInterval(timer);
  running = false;

  // Update streak
  streak++;
  localStorage.setItem("bakingStreak", streak);
  document.getElementById("streak").innerText = streak;

  // Show result card
  let cake = document.getElementById("cakeSelect").value;
  document.getElementById("resultCake").innerText = cake;
  document.getElementById("resultTime").innerText = cakeTimes[cake];
  document.getElementById("resultStreak").innerText = streak;

  document.getElementById("resultCard").style.display = "block";
  document.getElementById("downloadBtn").style.display = "block";
}

function downloadCard() {
  html2canvas(document.getElementById("resultCard")).then(canvas => {
    let link = document.createElement("a");
    link.download = "cake-result.png";
    link.href = canvas.toDataURL();
    link.click();
  });
}
