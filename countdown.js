// countdown.js: HOME PAGE. Shows days, hours, minutes and seconds left until the event.

const EVENT_DATE = new Date("2027-02-15T09:00:00");

function addZero(number) {
  return number < 10 ? "0" + number : number;       // 5 becomes "05"
}

function updateCountdown() {
  const timeLeft = EVENT_DATE - new Date();         // milliseconds left

  if (timeLeft <= 0) {                              // the event date has passed
    document.getElementById("countdownMessage").textContent = "The event has started!";
    clearInterval(timer);
    return;
  }

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor(timeLeft / (1000 * 60 * 60)) % 24;
  const minutes = Math.floor(timeLeft / (1000 * 60)) % 60;
  const seconds = Math.floor(timeLeft / 1000) % 60;

  document.getElementById("days").textContent = addZero(days);
  document.getElementById("hours").textContent = addZero(hours);
  document.getElementById("minutes").textContent = addZero(minutes);
  document.getElementById("seconds").textContent = addZero(seconds);
}

const timer = setInterval(updateCountdown, 1000);   // update every 1 second
updateCountdown();                                  // and show numbers straight away
