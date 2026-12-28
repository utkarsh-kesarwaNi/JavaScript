const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const height = document.getElementById("height").value;
  const weight = document.getElementById("weight").value;
  const result = document.getElementById("result");

  if (height === "" || isNaN(height) || height < 0) {
    result.textContent = "Please enter a valid height";
  }
  if (weight === "" || isNaN(weight) || weight < 0) {
    result.textContent = "Please enter a valid weight";
  }

  const bmiValue = weight / (height / 100) ** 2;
  const bmi = bmiValue.toFixed(2);

  result.textContent = bmi;
});
