const questions = [
  {
    question: "what is the capital of India?",
    options: ["thanjavur", "salem", "new delhi"],
    answer: 2,
  },
  {
    question: "what is the national animal of India?",
    options: ["lion", "tiger", "dog"],
    answer: 1,
  },
  {
    question: "How many states are there in India?",
    options: ["28", "32", "21"],
    answer: "0",
  },
  {
    question: "what device is used to point and click?",
    options: ["keyboard", "mouse", "moniter"],
    answer: "1",
  },
  {
    question: "which planet is called the red planet?",
    options: ["venus", "mars", "earth"],
    answer: "0",
  },
];

let score = 0;
let currentIndex = 0;
const start = () => {
  loadQuestion();
};

const loadQuestion = () => {
  let q = questions[currentIndex];
  document.getElementById("next").style.display = "block";
  document.getElementById("start").style.display = "none";
  document.getElementById("question").innerHTML = q.question;
  document.getElementById("option1").innerText = q.options[0];
  document.getElementById("option2").innerText = q.options[1];
  document.getElementById("option3").innerText = q.options[2];
  if (currentIndex === questions.length - 1) {
    document.getElementById("finish").style.display = "block";
    document.getElementById("next").style.display = "none";
    return;
  }
};

const Checkanswer = (index) => {
  const correctAnswer = questions[currentIndex].answer;
  if (correctAnswer == index) {
    document.getElementById("answer").innerHTML = "correct";
  } else {
    document.getElementById("answer").innerHTML = "wrong";
  }
};

const next = () => {
  currentIndex++;
  loadQuestion();
  document.getElementById("answer").innerHTML = "";
};


