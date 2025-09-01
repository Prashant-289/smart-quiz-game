function startQuiz() {
  window.location.href = "Quiz.html";
}
const questions = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Rome", "Berlin"],
    answer: 0,
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1,
  },
  {
    question: "Who wrote 'Hamlet'?",
    options: [
      "Charles Dickens",
      "Leo Tolstoy",
      "William Shakespeare",
      "Mark Twain",
    ],
    answer: 2,
  },
  {
    question: "What is 5 + 7?",
    options: ["10", "11", "12", "13"],
    answer: 2,
  },
  {
    question: "Which ocean is the largest?",
    options: ["Atlantic", "Indian", "Pacific", "Arctic"],
    answer: 2,
  },
];

let currentQueIndex = 0;
let score = 0;
if (window.location.pathname.includes("Quiz.html")) {
  let questionEl = document.querySelector(".questions");
  let btns = document.querySelectorAll(".btn-option");
  let progressBar = document.getElementById("quiz-progress");

  let questionCountEl = document.getElementById("left");
  let scoreEl = document.getElementById("right");

  function loadQuestion() {
    questionEl.textContent = questions[currentQueIndex].question;
    questionCountEl.textContent = `Question ${currentQueIndex + 1}`;
    scoreEl.textContent = `Score: ${score} / ${questions.length}`;

    btns.forEach((btn, idx) => {
      btn.textContent = questions[currentQueIndex].options[idx];
      btn.style.backgroundColor = "transparent";
      btn.disabled = false;
    });

    progressBar.value = (currentQueIndex / questions.length) * 100;
  }

  function answerQuestion(idx) {
    const correctAns = questions[currentQueIndex].answer;
    btns.forEach((btn) => (btn.disabled = true));

    btns.forEach((btn, i) => {
      btn.disabled = true;

      if (idx === correctAns) {
        btns[idx].style.backgroundColor = "green";
      } else {
        btns[idx].style.backgroundColor = "red";
      }
    });
    if (idx === correctAns) {
      score++;
    }

    setTimeout(() => {
      currentQueIndex++;
      if (currentQueIndex < questions.length) {
        loadQuestion();
      } else {
        sessionStorage.setItem("score", score);
        window.location.href = "result.html";
      }
    }, 1000);
  }

  btns.forEach((btn, idx) => {
    btn.addEventListener("click", () => answerQuestion(idx));
  });

  loadQuestion();
}

let rbtn = document.querySelector(".rebtn");
rbtn.addEventListener("click", () => {
  sessionStorage.removeItem("score");
  window.location.href = "index.html";
  if (window.location.pathname.includes("Quiz.html")) {
    currentQueIndex = 0;
    score = 0;
  }
});
