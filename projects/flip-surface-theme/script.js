const buttons = document.querySelectorAll(".button");
const body = document.querySelector("body");

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    let bgColour = "white";
    switch (e.target.id) {
      case "green":
      case "yellow":
      case "red":
      case "blue":
        bgColour = e.target.id;
        break;
      default:
        bgColour = "white"  
    }
    body.style.backgroundColor = bgColour;
  });
});
