const CHOSEN_DATE = new Date(2026, 11, 11); // Dec 11, 2026
const TARGET_DATE = new Date(2027, 11, 19); // Dec 19, 2027

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

const targetText = dateFormatter.format(TARGET_DATE);
const chosenText = dateFormatter.format(CHOSEN_DATE);

document.getElementById("target-text").textContent =
  `we chose ${targetText}`;
document.getElementById("chosen-text").textContent =
  `on ${chosenText}`;

function tick() {
  const now = new Date();
  const diff = TARGET_DATE - now;
  if (diff <= 0) {
    document.getElementById("days").textContent = "0";
    document.getElementById("label").textContent = "a day at a time";
    document.getElementById("promise-line-one").textContent = "we’re here";
    document.getElementById("promise-line-two").style.display = "none";
    return;
  }

  // Whole calendar days remaining (ignores time of day)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((TARGET_DATE - today) / 86400000);
  document.getElementById("days").textContent = days;
  document.getElementById("label").textContent =
    days === 1 ? "day to go" : "days to go";
}

tick();
setInterval(tick, 60000);
