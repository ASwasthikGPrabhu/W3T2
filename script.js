
// INTERACTIVE QUIZ APPLICATION
// Concepts: DOM Manipulation, Events, Timers

// 1. QUIZ QUESTIONS

const questions = [
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        options: ["var", "let", "const", "static"],
        answer: 2
    },
    {
        question: "Which method is used to add an element to the end of an array?",
        options: ["pop()", "push()", "shift()", "unshift()"],
        answer: 1
    },
    {
        question: "What does DOM stand for?",
        options: [
            "Data Object Model",
            "Document Object Model",
            "Digital Output Method",
            "Document Oriented Module"
        ],
        answer: 1
    },
    {
        question: "Which method creates a new array by transforming elements?",
        options: ["filter()", "reduce()", "map()", "forEach()"],
        answer: 2
    },
    {
        question: "Which symbol is used for strict equality?",
        options: ["=", "==", "===", "!="],
        answer: 2
    },
    {
        question: "Which function executes code after a specified delay?",
        options: [
            "setInterval()",
            "setTimeout()",
            "clearInterval()",
            "console.log()"
        ],
        answer: 1
    },
    {
        question: "Which keyword allows a variable to be reassigned?",
        options: ["const", "let", "static", "final"],
        answer: 1
    },
    {
        question: "Which method removes the last element of an array?",
        options: ["shift()", "pop()", "push()", "slice()"],
        answer: 1
    },
    {
        question: "Which operator is used for the spread syntax?",
        options: ["***", "...", "&&", "??"],
        answer: 1
    },
    {
        question: "What is a closure in JavaScript?",
        options: [
            "A loop that never ends",
            "A function with access to its outer scope",
            "A method that closes the browser",
            "A way to delete variables"
        ],
        answer: 1
    }
];

// 2. VARIABLES
let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerInterval = null;
let answered = false;

const totalQuestions = questions.length;
const questionTime = 15;

// 3. DOM ELEMENTS
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");

const questionNumberElement =
    document.getElementById("question-number");

const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");

const timerProgress =
    document.getElementById("timer-progress");

const feedbackElement = document.getElementById("feedback");

const nextButton = document.getElementById("next-btn");

const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");

const finalScoreElement =
    document.getElementById("final-score");

const resultMessage =
    document.getElementById("result-message");

const restartButton =
    document.getElementById("restart-btn");


// 4. START QUIZ

function startQuiz() {

    console.log("Quiz started!");

    currentQuestion = 0;
    score = 0;

    scoreElement.textContent = score;

    quizSection.classList.remove("hidden");
    resultSection.classList.add("hidden");

    nextButton.disabled = true;

    displayQuestion();
}

// 5. DISPLAY QUESTION

function displayQuestion() {

    // Stop any previously running timer
    clearInterval(timerInterval);

    answered = false;

    // Get current question
    const current = questions[currentQuestion];

    console.log("Displaying question:", currentQuestion + 1);
    console.log("Question data:", current);

    // Update question number
    questionNumberElement.textContent = currentQuestion + 1;

    // Display question
    questionElement.textContent = current.question;

    // Clear previous options
    optionsContainer.innerHTML = "";

    feedbackElement.textContent = "";

    nextButton.disabled = true;

    // Create answer buttons dynamically
    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;

        button.classList.add("option-btn");

        // Add click event to each option
        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsContainer.appendChild(button);

        console.log("Created option:", option);
    });

    // Start timer for current question
    startTimer();
}
// 6. SELECT ANSWER

function selectAnswer(selectedIndex) {

    // Prevent selecting multiple answers
    if (answered) {
        return;
    }

    answered = true;

    clearInterval(timerInterval);

    const current = questions[currentQuestion];

    const correctAnswer = current.answer;

    const optionButtons =
        document.querySelectorAll(".option-btn");

    console.log("Selected answer index:", selectedIndex);
    console.log("Correct answer index:", correctAnswer);

    // Disable all answer buttons
    optionButtons.forEach(button => {
        button.disabled = true;
    });

    // Check answer
    if (selectedIndex === correctAnswer) {

        score++;

        scoreElement.textContent = score;

        feedbackElement.textContent = "Correct Answer!";

        feedbackElement.style.color = "#16a34a";

        optionButtons[selectedIndex].classList.add("correct");

        console.log("Correct answer!");
        console.log("Updated score:", score);

    } else {

        feedbackElement.textContent =
            selectedIndex === -1
                ? "Time's up!"
                : "Incorrect Answer!";

        feedbackElement.style.color = "#dc2626";

        if (selectedIndex !== -1) {
            optionButtons[selectedIndex].classList.add("incorrect");
        }

        // Highlight the correct answer
        optionButtons[correctAnswer].classList.add("correct");

        console.log("Incorrect or unanswered!");
    }

    nextButton.disabled = false;
}

// 7. START TIMER

function startTimer() {

    timeLeft = questionTime;

    updateTimer();

    console.log("Timer started:", timeLeft);

    timerInterval = setInterval(() => {

        timeLeft--;

        updateTimer();

        console.log("Time remaining:", timeLeft);

        // Time expired
        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            selectAnswer(-1);
        }

    }, 1000);
}

// 8. UPDATE TIMER

function updateTimer() {

    timerElement.textContent = timeLeft;

    // Calculate remaining percentage
    const percentage = (timeLeft / questionTime) * 100;

    timerProgress.style.width = percentage + "%";

    // Change color when time is running low
    if (timeLeft <= 5) {

        timerProgress.style.background = "#dc2626";

    } else {

        timerProgress.style.background = "#2563eb";
    }

    console.log("Timer progress:", percentage + "%");
}


// 9. NEXT QUESTION

function nextQuestion() {

    console.log("Moving to next question...");

    currentQuestion++;

    if (currentQuestion < totalQuestions) {

        displayQuestion();

    } else {

        endQuiz();
    }
}

// 10. END QUIZ

function endQuiz() {

    clearInterval(timerInterval);

    console.log("Quiz completed!");
    console.log("Final score:", score);

    quizSection.classList.add("hidden");

    resultSection.classList.remove("hidden");

    finalScoreElement.textContent =
        score + " / " + totalQuestions;

    // Display result message
    if (score === totalQuestions) {

        resultMessage.textContent = "Excellent! Perfect score!";

    } else if (score >= totalQuestions / 2) {

        resultMessage.textContent = "Good job! Keep learning!";

    } else {

        resultMessage.textContent =
            "Keep practising. You can do better!";
    }

    console.log("Result message:", resultMessage.textContent);
}

// 11. RESTART QUIZ

function restartQuiz() {

    console.log("Restarting quiz...");

    clearInterval(timerInterval);

    startQuiz();
}



// 12. EVENT LISTENERS
nextButton.addEventListener("click", nextQuestion);

restartButton.addEventListener("click", restartQuiz);



// 13. INITIALIZE APPLICATION

startQuiz();
