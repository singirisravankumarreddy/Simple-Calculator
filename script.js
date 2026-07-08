// Get the display element
const display = document.getElementById('display');

// Append numbers or operators to the display
function appendValue(input) {
    display.value += input;
}

// Clear the entire display
function clearDisplay() {
    display.value = "";
}

// Calculate the result using eval()
function calculate() {
    try {
        // eval handles the string math equation automatically (e.g., "7+5*2")
        display.value = eval(display.value);
    } catch (error) {
        // If the expression is invalid (e.g., "7++2"), show Error
        display.value = "Error";
    }
}