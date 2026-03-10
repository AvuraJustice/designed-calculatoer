//CALCULATOR PROGRAM

const display = document.getElementById("display")
const keys = document.querySelectorAll(".key")
const enterKey = document.getElementById("enter")
const clearKey = document.getElementById("clear")

keys.forEach((key) => {
    key.addEventListener("click", (event) => {
        let value = event.target.textContent
        appendToDisplay(value)
    })
})

enterKey.addEventListener("click", calculate)
clearKey.addEventListener('click', clearDisplay)

function appendToDisplay(input) {
    display.value += input;
}
function clearDisplay() {
    display.value = "";
}
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "error"
    }

}



