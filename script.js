// DOM Elements
const pomodoroTab = document.getElementById('pomodoro');
const shortBreakTab = document.getElementById('short-break');
const longBreakTab = document.getElementById('long-break');
const timeDisplay = document.getElementById('time');
const statusLabel = document.getElementById('status');
const timerCircle = document.querySelector('.timer circle');

let timer;
let isRunning = false;
let timeLeft = 25 * 60; // 25 minutes in seconds
let originalTime = 25 * 60;
const circumference = 2 * Math.PI * 115; // Circle circumference (2πr)

timerCircle.style.strokeDasharray = circumference;
timerCircle.style.strokeDashoffset = 0;

pomodoroTab.addEventListener('click', () => {
  setActiveTab(pomodoroTab);
  resetTimer(25 * 60); // 25 minutes
});

shortBreakTab.addEventListener('click', () => {
  setActiveTab(shortBreakTab);
  resetTimer(5 * 60); // 5 minutes
});

longBreakTab.addEventListener('click', () => {
  setActiveTab(longBreakTab);
  resetTimer(15 * 60); // 15 minutes
});

function setActiveTab(activeTab) {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.classList.remove('active');
  });
  
  activeTab.classList.add('active');
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

function resetTimer(seconds) {
  clearInterval(timer);
  
  isRunning = false;
  timeLeft = seconds;
  originalTime = seconds;
  
  timeDisplay.textContent = formatTime(timeLeft);
  statusLabel.textContent = 'PAUSE';
  
  timerCircle.style.strokeDashoffset = 0;
}

function updateTimer() {
  timeLeft--;
  
  if (timeLeft < 0) {
    clearInterval(timer);
    isRunning = false;
    timeLeft = 0;
    statusLabel.textContent = 'FINISHED';
    
    const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-alarm-digital-clock-beep-989.mp3');
    audio.play();
    
    return;
  }
  
  timeDisplay.textContent = formatTime(timeLeft);
  
  const progress = (originalTime - timeLeft) / originalTime;
  const dashOffset = circumference * progress;
  timerCircle.style.strokeDashoffset = dashOffset;
}

function toggleTimer() {
  if (isRunning) {
    // Pause timer
    clearInterval(timer);
    isRunning = false;
    statusLabel.textContent = 'PAUSE';
  } else {
    // Start timer
    isRunning = true;
    statusLabel.textContent = 'RUNNING';
    timer = setInterval(updateTimer, 1000);
  }
}

window.toggleTimer = toggleTimer;

timeDisplay.textContent = formatTime(timeLeft);