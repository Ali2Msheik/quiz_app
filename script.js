const quizData = {
  title: "JavaScript Fundamentals Quiz",
  description: "Test your knowledge of JavaScript basics",
  timePerQuestion: 30, // seconds
  questions: [
    {
      id: 1,
      question: "What is the correct way to declare a variable in JavaScript?",
      options: [
        "var myVariable = 5;",
        "variable myVariable = 5;",
        "declare myVariable = 5;",
        "myVariable := 5;",
      ],
      correctAnswer: 0, // index of correct option
      explanation:
        "In JavaScript, 'var' is one of the keywords used to declare variables.",
    },
    {
      id: 2,
      question:
        "Which method is used to add an element to the end of an array?",
      options: ["append()", "push()", "add()", "insert()"],
      correctAnswer: 1,
      explanation:
        "The push() method adds one or more elements to the end of an array.",
    },
    {
      id: 3,
      question: "How do you create an array in JavaScript?",
      options: [
        "var arr = [];",
        "var arr = {};",
        "var arr = ();",
        "var arr = <>;",
      ],
      correctAnswer: 0,
      explanation: "Arrays are created using square brackets [].",
    },
    {
      id: 4,
      question: "What is the index of the first element in a JavaScript array?",
      options: ["1", "0", "-1", "undefined"],
      correctAnswer: 1,
      explanation: "Array indices start at 0 in JavaScript.",
    },
    {
      id: 5,
      question: "Which method removes the last element from an array?",
      options: ["shift()", "pop()", "splice()", "slice()"],
      correctAnswer: 1,
      explanation:
        "The pop() method removes and returns the last element of an array.",
    },
    {
      id: 6,
      question: "How do you find the length of an array?",
      options: ["arr.size", "arr.length", "arr.count", "arr.sizeof"],
      correctAnswer: 1,
      explanation:
        "The length property returns the number of elements in an array.",
    },
    {
      id: 7,
      question: "Which method adds an element to the beginning of an array?",
      options: ["push()", "unshift()", "append()", "prepend()"],
      correctAnswer: 1,
      explanation:
        "The unshift() method adds one or more elements to the beginning of an array.",
    },
    {
      id: 8,
      question: "What does the splice() method do?",
      options: [
        "Adds elements to the end of an array",
        "Removes and/or adds elements at a specific position",
        "Creates a shallow copy of a portion of an array",
        "Reverses the order of elements in an array",
      ],
      correctAnswer: 1,
      explanation:
        "splice() can remove, replace, or add elements at any position in an array.",
    },
    {
      id: 9,
      question:
        "Which method creates a new array with the results of calling a function for every array element?",
      options: ["forEach()", "map()", "filter()", "reduce()"],
      correctAnswer: 1,
      explanation:
        "The map() method creates a new array with the results of calling a provided function on every element.",
    },
    {
      id: 10,
      question: "How do you check if a variable is an array?",
      options: [
        "typeof arr === 'array'",
        "arr instanceof Array",
        "arr.isArray()",
        "Array.isArray(arr)",
      ],
      correctAnswer: 3,
      explanation:
        "Array.isArray() is the proper way to check if a value is an array.",
    },
  ],
};
const questionElement = document.getElementById("question-text");
const optionsForm = document.getElementById("answer-options");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const questionCounter = document.getElementById("question-counter");
const progressFill = document.getElementById("progress-fill");
const currentScore = document.getElementById("current-score");
const totalQuestions = document.getElementById("total-questions");
const scorePercentage = document.getElementById("score-percentage");
const resultsScreen = document.getElementById("results-screen");
const restartBtn = document.getElementById("restart-btn");

let currentQuestionId = 1;
let userAnswers = {};
let score = 0;
let timeLeft = 0;
let timerId = null;

function getSelectedAnswer() {
  const selected = document.querySelector('input[name="quizOption"]:checked');
  return selected ? parseInt(selected.value) : null;
}

function displayQuestion(id) {
  const questionObj = quizData.questions.find((q) => q.id === id);

  if (!questionObj) return;

  // Update question counter
  questionCounter.textContent = `Question ${id} of ${quizData.questions.length}`;

  // Update progress bar
  const progress = ((id - 1) / quizData.questions.length) * 100;
  progressFill.style.width = `${progress}%`;

  // Enable/disable navigation buttons
  prevBtn.disabled = id === 1;

  // Display question
  questionElement.textContent = questionObj.question;

  // Clear previous options
  optionsForm.innerHTML = "";

  // Create radio buttons
  questionObj.options.forEach((option, index) => {
    const label = document.createElement("label");

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "quizOption"; // IMPORTANT: same name = one choice only
    radio.value = index;
    radio.addEventListener("change", handleAnswerSelection);

    label.appendChild(radio);
    label.appendChild(document.createTextNode(option));

    // Add line break for better layout
    optionsForm.appendChild(label);
    optionsForm.appendChild(document.createElement("br"));
  });

  // Restore previous answer if exists
  const previousAnswer = userAnswers[id];
  if (previousAnswer !== undefined) {
    const radio = optionsForm.querySelector(`input[value="${previousAnswer}"]`);
    if (radio) radio.checked = true;
    nextBtn.disabled = false;
  }

  // Start timer
  timeLeft = quizData.timePerQuestion;
  updateTimerDisplay();
  if (timerId) clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerId);
      handleTimerExpiration();
    }
  }, 1000);
}
displayQuestion(1);

function updateTimerDisplay() {
  document.getElementById("timer-text").textContent = timeLeft;
  const percentage = (timeLeft / quizData.timePerQuestion) * 100;
  document.getElementById("timer-bar").style.width = `${percentage}%`;
}

totalQuestions.textContent = quizData.questions.length;
nextBtn.addEventListener("click", handleNextClick);
prevBtn.addEventListener("click", handlePreviousClick);
restartBtn.addEventListener("click", restartQuiz);

function checkAnswer(id) {
  const questionObj = quizData.questions.find((q) => q.id === id);
  const selected = getSelectedAnswer();

  if (selected === null) {
    alert("Please select an answer");
    return;
  }

  if (selected === questionObj.correctAnswer) {
    alert("Correct!");
  } else {
    alert("Wrong!");
  }
}
////

// Navigation Events
function handleNextClick(event) {
  const selected = getSelectedAnswer();
  if (selected === null) {
    alert("Please select an answer before proceeding.");
    return;
  }

  // Check if correct and update score
  const questionObj = quizData.questions.find(
    (q) => q.id === currentQuestionId,
  );
  if (selected === questionObj.correctAnswer) {
    score++;
  }

  // Save the answer
  userAnswers[currentQuestionId] = selected;

  // Update score display
  currentScore.textContent = score;
  scorePercentage.textContent =
    Math.round((score / currentQuestionId) * 100) + "%";

  // Move to next question
  currentQuestionId++;

  if (currentQuestionId > quizData.questions.length) {
    // Quiz complete, show results
    showResults();
  } else {
    // Display next question
    displayQuestion(currentQuestionId);
    // Disable next button until answer selected
    nextBtn.disabled = true;
  }
}

function handlePreviousClick(event) {
  // Save current answer if selected
  const selected = getSelectedAnswer();
  if (selected !== null) {
    userAnswers[currentQuestionId] = selected;
  }

  // Move to previous question
  currentQuestionId--;

  // Display previous question
  displayQuestion(currentQuestionId);
}

// Answer Selection Events
function handleAnswerSelection(event) {
  // Update selected answer
  // Enable/disable navigation
  nextBtn.disabled = false;
  // Provide visual feedback
}

// Keyboard Navigation Events
function handleKeyboardNavigation(event) {
  // Arrow keys for option selection
  // Enter for answer confirmation
  // Number keys for quick selection
}

// Timer Events
function handleTimerTick() {
  // Update countdown display
  // Check for time expiration
  // Provide time warnings
}

function handleTimerExpiration() {
  // Save current answer, even if null
  const selected = getSelectedAnswer();
  userAnswers[currentQuestionId] = selected;

  // Move to next question
  currentQuestionId++;
  if (currentQuestionId > quizData.questions.length) {
    showResults();
  } else {
    displayQuestion(currentQuestionId);
  }
}

function showResults() {
  // Clear timer
  if (timerId) clearInterval(timerId);

  // Hide quiz container
  document.getElementById("quiz-container").style.display = "none";
  // Show results screen
  resultsScreen.style.display = "block";

  // Calculate final score
  const finalScore = document.getElementById("final-score");
  const percentage = Math.round((score / quizData.questions.length) * 100);
  const passed = score >= 6; // Assuming 6 out of 10 to pass
  finalScore.textContent = `You scored ${score} out of ${quizData.questions.length} (${percentage}%). You ${passed ? "passed" : "failed"}!`;

  // Detailed results
  const detailedResults = document.getElementById("detailed-results");
  detailedResults.innerHTML = "";
  quizData.questions.forEach((q, index) => {
    const userAnswer = userAnswers[q.id];
    const isCorrect = userAnswer === q.correctAnswer;
    const resultDiv = document.createElement("div");
    resultDiv.innerHTML = `
        <h4>Question ${index + 1}: ${q.question}</h4>
        <p>Your answer: ${q.options[userAnswer] || "No answer"}</p>
        <p>Correct answer: ${q.options[q.correctAnswer]}</p>
        <p>${isCorrect ? "Correct" : "Incorrect"}</p>
      `;
    detailedResults.appendChild(resultDiv);
  });
}

function restartQuiz() {
  // Reset variables
  currentQuestionId = 1;
  userAnswers = {};
  score = 0;
  if (timerId) clearInterval(timerId);

  // Reset UI
  currentScore.textContent = "0";
  scorePercentage.textContent = "0%";

  // Hide results, show quiz
  resultsScreen.style.display = "none";
  document.getElementById("quiz-container").style.display = "block";

  // Start quiz
  displayQuestion(1);
  nextBtn.disabled = true;
  prevBtn.disabled = true;
}
