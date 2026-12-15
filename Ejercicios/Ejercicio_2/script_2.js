let clicks = 0

const clickButton = document.getElementById("click-button")
const resetButton = document.getElementById("reset-button")
const counter = document.getElementById("counter")

clickButton.addEventListener("click", () => {
    clicks ++;
    counter.textContent = "Clicks totales: " + clicks;
});

resetButton.addEventListener("click", () => {
    clicks = 0;
    counter.textContent = "Clicks totales: " + clicks;
});