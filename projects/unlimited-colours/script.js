const randomColour = () =>
  `#${((Math.random() * 0xffffff) << 0).toString(16).padStart(6, "0")}`;

let interval;
const start = function () {
  const body = document.querySelector("body");
  interval = setInterval(function () {
    body.style.backgroundColor = randomColour();
  }, 1000);
};
const abort = () => {
  clearInterval(interval);
  interval = null;
};

document.getElementById("start").addEventListener("click", start);
document.getElementById("stop").addEventListener("click", abort);
