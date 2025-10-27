// Default times in seconds
const WORK_TIME = 25 * 60;
const SHORT_BREAK = 5 * 60;
const LONG_BREAK = 15 * 60;

let timeLeft = WORK_TIME;
let isRunning = false;
let timerInterval;
let sessionCount = 0;
let sessionType = "Work";

const timerDisplay = document.getElementById("timer");
const sessionLabel = document.getElementById("session-label");
const sessionCountDisplay = document.getElementById("session-count");
const bell = document.getElementById("bell");

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;
}

function startTimer() {
    if (isRunning) return;
    isRunning = true;
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            bell.play();
            clearInterval(timerInterval);
            handleSessionEnd();
        }
    }, 1000);
}

function pauseTimer() {
    isRunning = false;
    clearInterval(timerInterval);
}

function resetTimer() {
    isRunning = false;
    clearInterval(timerInterval);
    sessionType = "Work";
    timeLeft = WORK_TIME;
    sessionLabel.textContent = "Work Session";
    updateDisplay();
}

function handleSessionEnd() {
    playSound();

    if (sessionType === "Work") {
        sessionCount++;
        sessionCountDisplay.textContent = `Completed Sessions: ${sessionCount}`;

        if (sessionCount % 4 === 0) {
            sessionType = "Long Break";
            timeLeft = LONG_BREAK;
        } else {
            sessionType = "Short Break";
            timeLeft = SHORT_BREAK;
        }
    } else {
        sessionType = "Work";
        timeLeft = WORK_TIME;
    }

    sessionLabel.textContent = `${sessionType} Session`;
    updateDisplay();
    updateModeStyle();

    // ✅ Automatically start the next session
    isRunning = false;
    startTimer();
}


function updateModeStyle() {
    if (sessionType === "Work") {
        document.body.style.background = "#222";
        sessionLabel.style.color = "#f77";
    } else if (sessionType === "Short Break") {
        document.body.style.background = "#264653";
        sessionLabel.style.color = "#2a9d8f";
    } else if (sessionType === "Long Break") {
        document.body.style.background = "#1d3557";
        sessionLabel.style.color = "#e63946";
    }
}


document.getElementById("start").addEventListener("click", startTimer);
document.getElementById("pause").addEventListener("click", pauseTimer);
document.getElementById("reset").addEventListener("click", resetTimer);

updateDisplay();
