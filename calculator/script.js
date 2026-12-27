const form = document.querySelector("form");
const first = document.querySelector("#first");
const second = document.querySelector("#second");
const display = document.querySelector("output");

const reuse = document.querySelector("#reuse");
let lastResult;

const recent = document.querySelector("#recent");
const calculations = recent.querySelector("ol");
const historyLimit = 5;

function addToHistory(equation) {
  const item = document.createElement("li");
  item.textContent = equation;
  calculations.prepend(item);
  if (calculations.childElementCount > historyLimit) {
    calculations.lastElementChild.remove();
  }
  recent.hidden = false;
}

document.querySelector("#clear-history").addEventListener("click", () => {
  calculations.textContent = "";
  recent.hidden = true;
  first.focus();
});

function calculate(operator) {
  reuse.disabled = true;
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

  if (!Number.isFinite(result)) {
    display.textContent = "Result is too large";
    return;
  }

  // Keep the full result for the next calculation. Round only the display.
  lastResult = result;
  reuse.disabled = false;
  display.textContent = a + " " + operator + " " + b + " = " + Number(result.toPrecision(12));
  addToHistory(display.textContent);
}

document.querySelectorAll(".operations button").forEach(button => {
  button.addEventListener("click", () => calculate(button.textContent));
});

form.addEventListener("input", () => {
  reuse.disabled = true;
  display.textContent = "Choose an operation";
});

reuse.addEventListener("click", () => {
  first.value = lastResult;
  second.value = "";
  reuse.disabled = true;
  display.textContent = "Enter the second number";
  second.focus();
});

form.addEventListener("reset", () => {
  reuse.disabled = true;
  display.textContent = "Enter two numbers";
  first.focus();
});
