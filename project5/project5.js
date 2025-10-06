//Varaibles for button

const startstopBtn = document.querySelector('#startstopBtn');
const resetBtn = document.querySelector('#resetBtn');

//variables for time values

let seconds = 0;
let minutes = 0;
let hours = 0;

//variables for leading zero
let leadingseconds = 0;
let leadingminutes = 0;
let leadinghours = 0;

//vairables for set interval and timestatus
 let timerInterval = null;
 let timerStatus = "stopped";

//StopWatch Function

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

    // Add leading 0s
    leadingseconds = seconds < 10 ? "0" + seconds : seconds;
    leadingminutes = minutes < 10 ? "0" + minutes : minutes;
    leadinghours = hours < 10 ? "0" + hours : hours;

    document.getElementById('timer').innerText = `${leadinghours}:${leadingminutes}:${leadingseconds}`;
}


startstopBtn.addEventListener('click', function(){
    if(timerStatus === "stopped") {
        timerInterval = window.setInterval(stopwatch, 1000);
        document.getElementById('startstopBtn').innerHTML = `<i class="fa-solid fa-pause" id ="pause"></i>`;
        timerStatus = "started";
    }  else {
        window.clearInterval(timerInterval);
        document.getElementById('startstopBtn').innerHTML = `<i class="fa-solid fa-play" id= "play"></i>`
        timerStatus = "stopped";
    }
});

resetBtn.addEventListener('click', function(){
    window.clearInterval(timerInterval);
    seconds= 0;
    minutes= 0;
    hours= 0;

    document.getElementById('timer').innerHTML = "00:00:00"
});