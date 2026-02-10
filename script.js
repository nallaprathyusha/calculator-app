// Select the display input
const display = document.querySelector(".display");

// Select all calculator buttons
const buttons = document.querySelectorAll("button");

// Variable to store user input
let currentInput = "";

// Add click event to every button
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.innerText;

    // If Clear button is clicked
    if (value === "C") {
      currentInput = "";
      display.value = "";
      return;
    }

    // If Equals button is clicked
    if (value === "=") {
      try {
        currentInput = eval(currentInput);
        display.value = currentInput;
      } catch (error) {
        display.value = "Error";
        currentInput = "";
      }
      return;
    }

    // Append numbers or operators
    currentInput += value;
    display.value = currentInput;
  });
});
