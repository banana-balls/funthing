const questionText = document.getElementById("question");
const answersDiv = document.getElementById("answers");
const affectionText = document.getElementById("affection");
const character = document.getElementById("character");
const startBtn = document.getElementById("startBtn");

let affection = 0;
let current = 0;

const quiz = [
  {
    q: "When do I get up?",
    a: [
      { text: "1 P.M.", score: 10 },
      { text: "3 A.M.", score: 0 },
      { text: "6:30 A.M.", score: 30 }
    ]
  },
 {
  q: "What do I like more?",
  a: [
    { text: "Games", score: 20 },
    { text: "Homework", score: 30 },
    { text: "Eric", score: 60 }
  ]
},

  {
    q: "| or ~？",
    a: [
      { text: "|", score: 20 },
      { text: "~", score: 0 }
    ]
  }
];

startBtn.onclick = () => {
  startBtn.style.display = "none";
  showQuestion();
};

function showQuestion() {
  if (current >= quiz.length) return endQuiz();

  const q = quiz[current];
  questionText.textContent = q.q;
  answersDiv.innerHTML = "";

  q.a.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option.text;

    btn.onclick = () => {
      affection += option.score;
      updateAffection();
      current++;
      showQuestion();
    };

    answersDiv.appendChild(btn);
  });
}

function updateAffection() {
  affectionText.textContent = `好感度: ${affection}%`;

  if (affection >= 60) {
    character.src = "happy.jpg";
  } else {
    character.src = "sad.jpg";
  }
}

function endQuiz() {
  answersDiv.innerHTML = "";

  if (affection >= 80) {
    character.src = "love.jpg";
    questionText.textContent = "我已变成最爱的样子💖";
  } else {
    character.src = "sad.jpg";
    questionText.textContent = "sb250😢";
  }
}
