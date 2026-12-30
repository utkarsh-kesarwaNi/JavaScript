const toLower = function () {
  const heading = document.querySelector("h1");
  if (heading) {
    heading.textContent = heading.textContent.toLowerCase();
  }
};

const toUpper = function () {
  const heading = document.querySelector("h1");
  if (heading) {
    heading.textContent = heading.textContent.toUpperCase();
  }
};

document.querySelector("#toLower").addEventListener("click", toLower);
document.querySelector("#toUpper").addEventListener("click", toUpper);