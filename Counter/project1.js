let count = 0;

const counterDisplay = document.getElementById('counter');
const increaseBtn = document.getElementById('increase');
const decreaseBtn = document.getElementById('decrease');
const resetBtn = document.getElementById('reset');

increaseBtn.addEventListener('click', () => {
  count++;
  counterDisplay.innerText = count;
});

decreaseBtn.addEventListener('click', () => {
  count--;
  counterDisplay.innerText = count;
});

resetBtn.addEventListener('click', () => {
  count = 0;
  counterDisplay.innerText = count;
});
