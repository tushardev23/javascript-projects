const questions = [
  {
    question: "Which keyword declares a variable that can be reassigned?",
    options: ["const", "let", "return"],
    correct: 1
  },
  {
    question: "What does typeof 42 return?",
    options: ["number", "string", "boolean"],
    correct: 0
  },
  {
    question: "Which method adds an item to the end of an array?",
    options: ["pop()", "shift()", "push()"],
    correct: 2
  },
  {
    question: "Which operator checks strict equality?",
    options: ["=", "===", "!="],
    correct: 1
  },
  {
    question: "Which method selects the first element matching a CSS selector?",
    options: ["querySelector()", "querySelectorAll()", "createElement()"],
    correct: 0
  }
];

const form = document.querySelector("#quiz");
const question = document.querySelector("#question");
const answers = document.querySelector("#answers");
const progress = document.querySelector("#progress");
const next = document.querySelector("#next");
const result = document.querySelector("#result");

let current = 0;
let score = 0;

function showQuestion() {
  const item = questions[current];
  progress.textContent = "Question " + (current + 1) + " of " + questions.length;
  question.textContent = item.question;
  answers.textContent = "";

  item.options.forEach((option, index) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = index;
    input.required = true;
    label.append(input, document.createTextNode(option));
    answers.append(label);
  });

  next.textContent = current === questions.length - 1 ? "Finish quiz" : "Next question";
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const selected = form.querySelector("input:checked");
  if (!selected) return;

  if (Number(selected.value) === questions[current].correct) {
    score++;
  }

  current++;
  if (current < questions.length) {
    showQuestion();
    question.focus();
  } else {
    form.hidden = true;
    result.hidden = false;
    document.querySelector("#score").textContent = score + " out of " + questions.length + " correct";
    result.querySelector("h2").focus();
  }
});

showQuestion();
