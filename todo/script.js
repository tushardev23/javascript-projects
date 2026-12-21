const form = document.querySelector("form");
const input = document.querySelector("#task");
const list = document.querySelector("ul");
const summary = document.querySelector('[role="status"]');

function updateSummary() {
  const completed = list.querySelectorAll(":checked").length;
  summary.textContent = completed + " of " + list.children.length + " completed";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const task = input.value.trim();
  if (!task) {
    input.focus();
    return;
  }

  const item = document.createElement("li");
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  const text = document.createElement("span");

  checkbox.type = "checkbox";
  checkbox.addEventListener("change", updateSummary);
  text.textContent = task;

  label.append(checkbox, text);
  item.append(label);
  list.append(item);
  updateSummary();

  input.value = "";
  input.focus();
});
