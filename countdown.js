function getNextBirthday(monthIndex, day) {
  const now = new Date();
  let year = now.getFullYear();

  let birthday = new Date(year, monthIndex, day, 0, 0, 0);

  if (birthday <= now) {
    birthday = new Date(year + 1, monthIndex, day, 0, 0, 0);
  }

  return birthday;
}

const targetDate = getNextBirthday(8, 27);

function padTwoDigits(num) {
  return String(num).padStart(2, "0");
}

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;
  const celebrateBox = document.getElementById("celebrateBox");

  if (diff <= 0) {
    document.getElementById("DayNum").textContent = "00";
    document.getElementById("HourNum").textContent = "00";
    document.getElementById("MinNum").textContent = "00";
    document.getElementById("SecNum").textContent = "00";

    if (celebrateBox) {
      celebrateBox.classList.remove("is-hidden");
    }
    return;
  }

  if (celebrateBox) {
    celebrateBox.classList.add("is-hidden");
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("DayNum").textContent = padTwoDigits(days);
  document.getElementById("HourNum").textContent = padTwoDigits(hours);
  document.getElementById("MinNum").textContent = padTwoDigits(minutes);
  document.getElementById("SecNum").textContent = padTwoDigits(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);
