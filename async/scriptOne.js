const toggleUppercase = function() {
    document.querySelector("h1").textContent = "async in lower case"
}
const changeCase = setTimeout(toggleUppercase, 5000);

document.querySelector("#stop").addEventListener("click", function() {
    clearTimeout(changeCase);
});