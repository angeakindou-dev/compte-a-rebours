const DEFAULT_TARGET = new Date(2027, 0, 1, 0, 0, 0);

const title = document.querySelector("#title");
const countdown = document.querySelector("#countdown");
const targetText = document.querySelector("#target");
const targetInput = document.querySelector("#target-date");
const form = document.querySelector("#controls");

const fields = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
};

let targetDate = DEFAULT_TARGET;

function toInputValue(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatTarget(date) {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function updateCountdown() {
  let remaining = Math.max(0, targetDate.getTime() - Date.now());

  if (remaining === 0) {
    title.textContent = `Bonne année ${targetDate.getFullYear()}, mes meilleurs voeux !`;
    document.body.classList.add("finished");
  } else {
    title.textContent = "Avant le Nouvel An";
    document.body.classList.remove("finished");
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  fields.days.textContent = String(days).padStart(2, "0");
  fields.hours.textContent = String(hours).padStart(2, "0");
  fields.minutes.textContent = String(minutes).padStart(2, "0");
  fields.seconds.textContent = String(seconds).padStart(2, "0");
  targetText.textContent = `Cible : ${formatTarget(targetDate)}`;
}

targetInput.value = toInputValue(targetDate);
updateCountdown();
window.setInterval(updateCountdown, 1000);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!targetInput.value) {
    return;
  }

  const selectedDate = new Date(targetInput.value);
  if (Number.isNaN(selectedDate.getTime())) {
    return;
  }

  targetDate = selectedDate;
  updateCountdown();
});
