const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Markup Language",
      "Home Text Markup Language"
    ],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "Java", "Python"],
    answer: 1
  },
  {
    question: "Which language adds interactivity to web pages?",
    options: ["C++", "JavaScript", "SQL", "PHP"],
    answer: 1
  },
  {
    question: "Which tag is used for the largest heading?",
    options: ["<h6>", "<head>", "<h1>", "<heading>"],
    answer: 2
  }
];

let current = 0;
let score = 0;
let answered = false;

function loadQuestion() {
  answered = false;
  document.getElementById("msg").innerText = "";

  const q = quizData[current];
  document.getElementById("question").innerText = q.question;

  q.options.forEach((opt, i) => {
    document.getElementById("opt" + i).innerText = opt;
  });
}

function selectAnswer(i) {
  if (answered) return;
  answered = true;

  if (i === quizData[current].answer) {
    score++;
    document.getElementById("msg").innerText = "Correct ✅";
  } else {
    document.getElementById("msg").innerText = "Wrong ❌";
  }
}

function nextQuestion() {
  current++;

  if (current < quizData.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-box").innerHTML = `
      <h2>Quiz Finished 🎉</h2>
      <h3>Your Score: ${score} / ${quizData.length}</h3>
      <button onclick="location.reload()">Restart Quiz</button>
    `;
  }
}

loadQuestion();
