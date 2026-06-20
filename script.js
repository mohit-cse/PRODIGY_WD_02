const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const msEl = document.getElementById('milliseconds');
const lapsEl = document.getElementById('laps');

let startTime = 0;
let elapsed = 0;
let timerId = null;

function format(n, digits = 2){
  return String(n).padStart(digits, '0');
}

function update(){
  const diff = Date.now() - startTime + elapsed;
  const ms = Math.floor(diff % 1000 / 10);
  const sec = Math.floor(diff / 1000) % 60;
  const min = Math.floor(diff / 60000);

  minutesEl.textContent = format(min);
  secondsEl.textContent = format(sec);
  msEl.textContent = format(ms);
}

startBtn.addEventListener('click', () => {
  if(timerId) return;
  startTime = Date.now();
  timerId = setInterval(update, 10);
  startBtn.disabled = true;
  stopBtn.disabled = false;
});

stopBtn.addEventListener('click', () => {
  if(!timerId) return;
  clearInterval(timerId);
  timerId = null;
  elapsed += Date.now() - startTime;
  // add lap
  const li = document.createElement('li');
  li.textContent = `${minutesEl.textContent}:${secondsEl.textContent}:${msEl.textContent}`;
  lapsEl.prepend(li);
  startBtn.disabled = false;
  stopBtn.disabled = true;
});

resetBtn.addEventListener('click', () => {
  clearInterval(timerId);
  timerId = null;
  startTime = 0;
  elapsed = 0;
  minutesEl.textContent = '00';
  secondsEl.textContent = '00';
  msEl.textContent = '00';
  lapsEl.innerHTML = '';
  startBtn.disabled = false;
  stopBtn.disabled = true;
});

// accessibility: allow space/enter to trigger start/stop on focused buttons
[startBtn, stopBtn, resetBtn].forEach(btn => {
  btn.addEventListener('keyup', (e) => {
    if(e.key === ' ' || e.key === 'Enter') btn.click();
  });
});
