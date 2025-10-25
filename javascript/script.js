// DOM element references
const configContainer = document.querySelector(".config-container");
const quizContainer = document.querySelector(".quiz-container");
const answerOptions = document.querySelector(".answer-options");
const nextQuestionBtn = document.querySelector(".next-question-btn");
const questionStatus = document.querySelector(".question-status");
const timeDisplay = document.querySelector(".time-duration");
const quizTimer = document.querySelector(".quiz-timer");
const resultContainer = document.querySelector(".result-container");

// Quiz configuration variables
const quiz_time_limit = 15;
let current_time = quiz_time_limit;
let timerInterval = null;
let quizCategory = "programming";
let numofQuestions = 5;
let currentQuestion = null;
const questionsIndexHistory = [];
let CorrectAnswerCount = 0;

// Show quiz result
const showQuizResult = () => {
  quizContainer.style.display = "none";
  resultContainer.style.display = "block";
  const resultText = `You answered <b>${CorrectAnswerCount}</b> out of <b>${numofQuestions}</b> questions correctly. Great effort!`;
  document.querySelector(".result-message").innerHTML = resultText;
};

// Reset the timer
const resetTimer = () => {
  clearInterval(timerInterval);
  current_time = quiz_time_limit;
  timeDisplay.textContent = `${current_time}s`;
  quizTimer.style.background = "#d3d3d3";
  quizTimer.style.color = "#333";
};

// Start countdown timer
const startTimer = () => {
  timerInterval = setInterval(() => {
    current_time--;
    timeDisplay.textContent = `${current_time}s`;

    if (current_time <= 0) {
      clearInterval(timerInterval);
      HighlightCorrectAnswer();
      answerOptions.querySelectorAll(".answer-option").forEach(li => li.style.pointerEvents = "none");
      nextQuestionBtn.style.visibility = "visible";
      quizTimer.style.background = "#e74c3c";
      quizTimer.style.color = "#fff";
    }
  }, 1000);
};

// Get a random question from selected category
const getRandomQuestion = () => {
  const categoryQuestions = questions.find(cat => cat.category.toLowerCase() === quizCategory.toLowerCase()).questions || [];

  // End quiz if all questions are done
  if (questionsIndexHistory.length >= Math.min(categoryQuestions.length, numofQuestions)) return showQuizResult();

  // Choose a new random question
  const availableQuestions = categoryQuestions.filter((_, i) => !questionsIndexHistory.includes(i));
  const randomQuestion = availableQuestions[Math.floor(Math.random() * categoryQuestions.length)];

  questionsIndexHistory.push(categoryQuestions.indexOf(randomQuestion));
  return randomQuestion;
};

// Highlight the correct answer
const HighlightCorrectAnswer = () => {
  const correctOption = answerOptions.querySelectorAll(".answer-option")[currentQuestion.correctAnswer];
  correctOption.classList.add("correct");
  correctOption.insertAdjacentHTML("beforeend", `<span class="material-symbols-rounded">check_circle</span>`);
};

// Handle user's selected answer
const handleAnswer = (optionLi, answerIndex) => {
  clearInterval(timerInterval);
  const isCorrect = currentQuestion.correctAnswer === answerIndex;
  optionLi.classList.add(isCorrect ? "correct" : "incorrect");

  if (!isCorrect) HighlightCorrectAnswer();
  else CorrectAnswerCount++;

  optionLi.insertAdjacentHTML("beforeend", `<span class="material-symbols-rounded">${isCorrect ? "check_circle" : "cancel"}</span>`);
  answerOptions.querySelectorAll(".answer-option").forEach(li => li.style.pointerEvents = "none");
  nextQuestionBtn.style.visibility = "visible";
};

// Render current question
const renderQuestion = () => {
  currentQuestion = getRandomQuestion();
  if (!currentQuestion) return;

  resetTimer();
  startTimer();

  // Update UI
  answerOptions.innerHTML = "";
  nextQuestionBtn.style.visibility = "hidden";
  quizTimer.style.background = "#d3d3d3";
  quizTimer.style.color = "#333";

  document.querySelector(".question-text").textContent = currentQuestion.question;
  questionStatus.innerHTML = `<b>${questionsIndexHistory.length}</b> of <b>${numofQuestions}</b> Questions`;

  currentQuestion.options.forEach((option, index) => {
    const optionLi = document.createElement("li");
    optionLi.className = "answer-option";
    optionLi.innerHTML = `<p>${option}</p>`;
    answerOptions.appendChild(optionLi);
    optionLi.addEventListener("click", () => handleAnswer(optionLi, index));
  });
};

// Start the quiz
const startQuiz = () => {
  configContainer.style.display = "none";
  quizContainer.style.display = "block";

  quizCategory = configContainer.querySelector(".category-option.active").textContent;
  numofQuestions = parseInt(configContainer.querySelector(".question-option.active").textContent);
  renderQuestion();
};

// Reset the quiz
const resetQuiz = () => {
  resetTimer();
  CorrectAnswerCount = 0;
  questionsIndexHistory.length = 0;
  configContainer.style.display = "block";
  resultContainer.style.display = "none";
};

// Handle category/question selection
document.querySelectorAll(".category-option, .question-option").forEach(option => {
  option.addEventListener("click", () => {
    option.parentNode.querySelector(".active").classList.remove("active");
    option.classList.add("active");
  });
});

// Event listeners
nextQuestionBtn.addEventListener("click", renderQuestion);
document.querySelector(".try-again-button").addEventListener("click", resetQuiz);
document.querySelector(".Start-Quiz-button").addEventListener("click", startQuiz);
