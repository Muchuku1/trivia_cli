const getInput = require("readline");

// Create interface
const rl = getInput.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Questions array (objects)
const questions = [
  {
    question: "Who is the president of Kenya?",
    answer: "ruto"
  },
  {
    question: "Which company has the most car companies under it's subsidiaries?",
    answer: "stellantis"
  },
  {
    question: "Which engine does javascript run on?",
    answer: "v8"
  }
];

let score = 0;
let currentQuestionIndex = 0;
let timer;

// Start Game
function startGame() {
  console.log("Welcome to the Trivia Game!");
  console.log("You have 15 seconds per question.\n");

  askQuestion();
}

// Ask Question
function askQuestion() {
  if (currentQuestionIndex >= questions.length) {
    endGame();
    return;
  }

  const current = questions[currentQuestionIndex];

  console.log(`Question ${currentQuestionIndex + 1}: ${current.question}`);

  // Timer (10 seconds)
  timer = setTimeout(() => {
    console.log("\n Time is over!");
    currentQuestionIndex++;
    askQuestion();
  }, 15000);

  rl.question("Your answer: ", (userAnswer) => {
    clearTimeout(timer); // stop timer if answered

    checkAnswer(userAnswer);
  });
}

// Check Answer
function checkAnswer(userAnswer) {
  const correctAnswer = questions[currentQuestionIndex].answer;

  if (userAnswer.trim().toLowerCase() === correctAnswer) {
    console.log("Correct!\n");
    score++;
  } else {
    console.log(`Wrong! Correct answer: ${correctAnswer}\n`);
  }

  currentQuestionIndex++;
  askQuestion();
}

// End Game
function endGame() {
  console.log("🏁 Game Over!");
  console.log(`Your score: ${score}/${questions.length}`);

  rl.close();
}

// Start the app
startGame();