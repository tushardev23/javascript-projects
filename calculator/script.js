const form = document.querySelector("form");
const first = document.querySelector("#first");
const second = document.querySelector("#second");
const display = document.querySelector("output");

function calculate(operator) {
  if (!form.reportValidity()) return;

  const a = first.valueAsNumber;
  const b = second.valueAsNumber;
  let result;

  if (operator === "+") result = a + b;
  if (operator === "−") result = a - b;
  if (operator === "×") result = a * b;
  if (operator === "÷") {
    if (b === 0) {
      display.textContent = "Cannot divide by zero";
      return;
    }
    result = a / b;
  }

  // Round only for display to hide tiny floating-point errors.
  display.textContent = Number.isFinite(result)
    ? a + " " + operator + " " + b + " = " + Number(result.toPrecision(12))
    : "Result is too large";
}

document.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => calculate(button.textContent));
});

form.addEventListener("input", () => {
  display.textContent = "Choose an operation";
});
