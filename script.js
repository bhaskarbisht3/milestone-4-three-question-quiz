
const questions = [
  {
    question: "Which language is used to structure a web page?",
    options: ["CSS", "HTML", "JavaScript", "Python"],
    answer: "HTML"
  },
  {
    question: "Which language is used to style a web page?",
    options: ["HTML", "Java", "CSS", "SQL"],
    answer: "CSS"
  },
  {
    question: "Which language adds interactivity to a web page?",
    options: ["JavaScript", "HTML", "CSS", "C"],
    answer: "JavaScript"
  }
];

let current = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next");

function showQuestion() {
  answered = false;
  const q = questions[current];

  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  nextBtn.disabled = true;

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.className = "option";

    btn.onclick = () => {
      if (answered) return;
      answered = true;

      if (option === q.answer) {
        score++;
        btn.classList.add("correct");
      } else {
        btn.classList.add("wrong");
      }

      nextBtn.disabled = false;
    };

    optionsEl.appendChild(btn);
  });
}

nextBtn.onclick = () => {
  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    document.getElementById("quiz").innerHTML =
      `<h2>Quiz Completed!</h2>
       <h3>Your Final Score: ${score}/3</h3>
       <button onclick="location.reload()">Play Again</button>`;
  }
};

showQuestion();
