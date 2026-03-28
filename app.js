const targetDate = new Date('Jan 11, 2027');
const timer = document.querySelector('#timer-1');

const daysEl = timer.querySelector('[data-value="days"]');
const hoursEl = timer.querySelector('[data-value="hours"]');
const minsEl = timer.querySelector('[data-value="mins"]');
const secsEl = timer.querySelector('[data-value="secs"]');

setInterval(() => {
  const time = targetDate - Date.now();

  const days = Math.floor(time / (1000 * 60 * 60 * 24));
  const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((time % (1000 * 60)) / 1000);

  daysEl.textContent = days;
  hoursEl.textContent = hours
  minsEl.textContent = mins
  secsEl.textContent = secs
}, 1000);