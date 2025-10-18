let currentQuestion = 0;
let score = 0;
let questions = [];

async function loadQuestions() {
  const res = await fetch("/questions");
  questions = await res.json();
  showQuestion();
}

function showQuestion() {
  if (currentQuestion >= questions.length) {
    finishQuiz();
    return;
  }

  const q = questions[currentQuestion];
  const quizDiv = document.getElementById("quiz");
  quizDiv.innerHTML = `
    <h3>${q.question}</h3>
    <button onclick="checkAnswer(1)">${q.option1}</button><br>
    <button onclick="checkAnswer(2)">${q.option2}</button><br>
    <button onclick="checkAnswer(3)">${q.option3}</button><br>
    <button onclick="checkAnswer(4)">${q.option4}</button>
  `;
}

function checkAnswer(selected) {
  const q = questions[currentQuestion];
  if (selected === q.correct_option) score++;
  currentQuestion++;
  showQuestion();
}

function finishQuiz() {
  document.getElementById("quiz").innerHTML = "";
  document.getElementById("nextBtn").style.display = "none";

  const name = prompt("Enter your name:");
  fetch("/score", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, score })
  }).then(() => {
    document.getElementById("result").innerHTML = `<h2>Your Score: ${score}</h2>`;
    loadLeaderboard();
  });
}

async function loadLeaderboard() {
  const res = await fetch("/leaderboard");
  const data = await res.json();

  document.getElementById("leaderboardSection").style.display = "block";
  const list = document.getElementById("leaderboard");
  list.innerHTML = "";
  data.forEach(row => {
    const li = document.createElement("li");
    li.textContent = `${row.name} - ${row.score}`;
    list.appendChild(li);
  });
}

loadQuestions();
