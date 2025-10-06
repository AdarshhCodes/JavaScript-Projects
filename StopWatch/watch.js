const startstopBtn = document.querySelector('#startstopBtn');
const resetBtn = document.querySelector('#resetBtn');

let seconds = 0;
let minutes = 0;
let hours = 0;

let timerInterval = null;
let timerStatus = "stopped";

function stopwatch() {
  seconds++;
  if (seconds === 60) {
    seconds = 0;
    minutes++;
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
  }

  let leadingseconds = seconds < 10 ? "0" + seconds : seconds;
  let leadingminutes = minutes < 10 ? "0" + minutes : minutes;
  let leadinghours = hours < 10 ? "0" + hours : hours;

  document.getElementById('timer').innerText =
    `${leadinghours}:${leadingminutes}:${leadingseconds}`;
}

startstopBtn.addEventListener('click', function () {
  if (timerStatus === "stopped") {
    timerInterval = window.setInterval(stopwatch, 1000);
    startstopBtn.innerHTML = '<i class="fa-solid fa-pause" id="pause"></i>';
    timerStatus = "started";
  } else {
    window.clearInterval(timerInterval);
    startstopBtn.innerHTML = '<i class="fa-solid fa-play" id="play"></i>';
    timerStatus = "stopped";
  }
});

resetBtn.addEventListener('click', function () {
  window.clearInterval(timerInterval);
  seconds = 0;
  minutes = 0;
  hours = 0;
  document.getElementById('timer').innerHTML = "00:00:00";
  startstopBtn.innerHTML = '<i class="fa-solid fa-play" id="play"></i>';
  timerStatus = "stopped";
});
