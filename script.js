const questions = [
    {
        question: "Which element has the highest electrical conductivity?",
        answers: [
            { text: "Gold", correct: false },
            { text: "Silver", correct: true },
            { text: "Copper", correct: false },
            { text: "Aluminum", correct: false },
        ]
    },
    {
        question: "Who was the first woman to win a Nobel Prize?",
        answers: [
            { text: "Marie Curie", correct: true },
            { text: "Mother Teresa", correct: false },
            { text: "Rosalind Franklin", correct: false },
            { text: "Jane Addams", correct: false },
        ]
    },
    {
        question: "What is the smallest planet in our solar system?",
        answers: [
            { text: "Mars", correct: false },
            { text: "Venus", correct: false },
            { text: "Mercury", correct: true },
            { text: "Neptune", correct: false },
        ]
    },
    {
        question: 'Which country is known as the "Land of the Rising Sun"?',
        answers: [
            { text: "China", correct: false },
            { text: "Thailand", correct: false },
            { text: "South Korea", correct: false },
            { text: "Japan", correct: true },
        ]
    },
];

const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const welcomeText = document.getElementById('welcome-text');

const scoreContainer = document.getElementById('score-container');
const scoreNumber = document.getElementById('score-number');
const restartButton = document.getElementById('restart-btn');
const homeButton = document.getElementById('home-btn');

let currentQuestionIndex = 0;
let score = 0;
let isQuizStarted = false; 

function initWelcomeScreen() {
    isQuizStarted = false;
    currentQuestionIndex = 0;
    score = 0;
    
    scoreContainer.style.display = "none";
    questionElement.style.display = "none";
    answerButtons.style.display = "none";
    
    welcomeText.style.display = "block";
    nextButton.innerHTML = "Start Quiz";
    nextButton.style.display = "block";
}

function startQuiz() {
    isQuizStarted = true;
    currentQuestionIndex = 0;
    score = 0;
    
    scoreContainer.style.display = "none";
    welcomeText.style.display = "none";
    questionElement.style.display = "block";
    answerButtons.style.display = "grid";
    
    nextButton.innerHTML = "Next Question";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    
    questionElement.style.display = "none";
    answerButtons.style.display = "none"; 
    nextButton.style.display = "none";
    
    scoreNumber.innerHTML = `${score} / ${questions.length}`;
    scoreContainer.style.display = "flex";
    
    isQuizStarted = false; 
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (!isQuizStarted) {
        startQuiz();
    } else if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        initWelcomeScreen();
    }
});

restartButton.addEventListener("click", startQuiz); 
homeButton.addEventListener("click", initWelcomeScreen); 

initWelcomeScreen();