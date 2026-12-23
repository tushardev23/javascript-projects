const form = document.querySelector("form");
const input = document.querySelector("#task");
const list = document.querySelector("ul");
const summary = document.querySelector('[role="status"]');

const storageNote = document.querySelector("#storage-note");
const storageKey = "javascript-projects.todo.v1";
const tasks = [];
const undo = document.querySelector("#undo");
let lastDeleted = null;
let canSave = true;

function saveTasks() {
  if (!canSave) return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  } catch {
    canSave = false;
    storageNote.textContent = "Changes won't be saved. Keep this tab open.";
  }
}

function updateSummary() {
  const completed = tasks.filter(task => task.done).length;
  summary.textContent = tasks.length
    ? completed + " of " + tasks.length + " completed"
    : "No tasks yet";
}

function deleteTask(task, item) {
  const index = tasks.indexOf(task);
  lastDeleted = { task, item, index };
  tasks.splice(index, 1);
  item.remove();
  undo.hidden = false;
  updateSummary();
  saveTasks();
  undo.focus();
}

undo.addEventListener("click", function () {
  if (!lastDeleted) return;
  const { task, item, index } = lastDeleted;
  tasks.splice(index, 0, task);
  list.insertBefore(item, list.children[index] || null);
  lastDeleted = null;
  undo.hidden = true;
  updateSummary();
  saveTasks();
  item.querySelector("input").focus();
});

function showTask(task) {
  const item = document.createElement("li");
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  const text = document.createElement("span");

  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.addEventListener("change", function () {
    task.done = checkbox.checked;
    updateSummary();
    saveTasks();
  });
  text.textContent = task.text;

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "delete";
  remove.textContent = "Delete";
  remove.setAttribute("aria-label", "Delete " + task.text);
  remove.addEventListener("click", function () {
    deleteTask(task, item);
  });

  label.append(checkbox, text);
  item.append(label, remove);
  list.append(item);
}

function loadTasks() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === null) return;

    const entries = JSON.parse(saved);
    if (!Array.isArray(entries) || !entries.every(task =>
      task && typeof task.text === "string" && task.text.trim() && typeof task.done === "boolean"
    )) {
      throw new Error("Invalid task data");
    }

    entries.forEach(task => {
      tasks.push(task);
      showTask(task);
    });
    updateSummary();
  } catch {
    // Protect existing data if the browser can't read it.
    canSave = false;
    storageNote.textContent = "Couldn't load saved tasks. New changes won't be saved.";
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  const task = { text, done: false };
  tasks.push(task);
  showTask(task);
  updateSummary();
  saveTasks();

  input.value = "";
  input.focus();
});

loadTasks();
