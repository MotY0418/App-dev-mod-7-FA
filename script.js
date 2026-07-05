const questionText = document.getElementById("question-text");
const choicesContainer = document.getElementById("choices-container");
const nextBtn = document.getElementById("next-btn");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizContainer.style.display = "block";
    resultContainer.style.display = "none";
    nextBtn.style.display = "none";
    
    if (typeof questions === 'undefined' || questions.length === 0) {
        questionText.innerHTML = "<p style='color:red;'>No questions found. Please add your questions to <strong>questions.js</strong>.</p>";
        return;
    }
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionText.innerHTML = `<strong>Question ${currentQuestionIndex + 1} of ${questions.length}:</strong><br><br>${currentQuestion.question}`;

    currentQuestion.choices.forEach(choice => {
        const button = document.createElement("button");
        button.innerHTML = choice;
        button.classList.add("choice-btn");
        button.addEventListener("click", () => selectAnswer(button, choice, currentQuestion.answer));
        choicesContainer.appendChild(button);
    });
}

function resetState() {
    nextBtn.style.display = "none";
    choicesContainer.innerHTML = "";
}

function selectAnswer(selectedButton, selectedChoice, correctAnswer) {
    const isCorrect = selectedChoice === correctAnswer;
    
    if (isCorrect) {
        selectedButton.classList.add("correct");
        score++;
    } else {
        selectedButton.classList.add("wrong");
        // Automatically highlight the correct answer
        Array.from(choicesContainer.children).forEach(button => {
            if (button.innerHTML === correctAnswer) {
                button.classList.add("correct");
            }
        });
    }

    // Disable all buttons to prevent multiple clicks
    Array.from(choicesContainer.children).forEach(button => {
        button.disabled = true;
    });

    nextBtn.style.display = "inline-block";
}

nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
});

function showScore() {
    quizContainer.style.display = "none";
    resultContainer.style.display = "block";
    scoreText.innerHTML = `You scored <strong>${score}</strong> out of <strong>${questions.length}</strong>!`;
}

restartBtn.addEventListener("click", startQuiz);

// Initialize the quiz on load
startQuiz();