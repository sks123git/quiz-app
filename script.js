let questions = [];

const categoryScreen = document.getElementById("category-screen");
const quizScreen = document.getElementById("quiz-screen");

const categoryButtons =
    document.querySelectorAll(".category-btn");


const startBtn = document.getElementById("start-btn");

const questionEl = document.getElementById("question");
const questionNumber = document.getElementById("question-number");
const answerContainer = document.getElementById("answer-container");

const backBtn = document.getElementById("back-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");

const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const homeBtn = document.getElementById("home-btn");

let currentIndex = 0;
let score = 0;
let filteredQuestions = [];
let selectedCategory = "";

const submittedQuestions = new Set();
fetch("./questions.json")
  .then(res => res.json())
  .then(data => {
    questions = data;
    console.log(questions)
  });
  
startBtn.addEventListener("click", (e) => {
    e.preventDefault()
     if (!selectedCategory) {
        alert("Select a category");
        return;
    }

    filteredQuestions = questions.filter(
        q => q.category === selectedCategory
    );

    currentIndex = 0;

    categoryScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    renderQuestion();
});

categoryButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault()
        categoryButtons.forEach(btn =>
            btn.classList.remove("selected")
        );

        button.classList.add("selected");
        selectedCategory = button.dataset.category;
    });
});

homeBtn.addEventListener("click", (e) => {
    e.preventDefault()
    categoryScreen.classList.remove("hidden");
    quizScreen.classList.add("hidden");

    currentIndex = 0;
    filteredQuestions = [];
    resultEl.textContent = "";
    scoreEl.textContent = 0;
    score = 0;
    submittedQuestions.clear();
    categoryButtons.forEach(btn =>
        btn.classList.remove("selected")
    );

    selectedCategory = "";
});

function renderQuestion() {
    resultEl.textContent = "";

    const q = filteredQuestions[currentIndex];

    questionNumber.textContent =
        `Question ${currentIndex + 1} / ${filteredQuestions.length}`;

    questionEl.textContent = q.question;

    answerContainer.innerHTML = "";

    if (q.type === "mcq") {
        q.options.forEach(option => {
            answerContainer.innerHTML += `
                <label>
                    <input type="radio" name="answer" value="${option}">
                    ${option}
                </label>
                <br>
            `;
        });
    } else {
        answerContainer.innerHTML = `
            <input type="${q.type}" id="user-answer">
        `;
    }
}

submitBtn.addEventListener("click", (e) => {
    e.preventDefault()
    const q = filteredQuestions[currentIndex];

    if (submittedQuestions.has(q.id)) {
        return;
    }

    let userAnswer = "";

    if (q.type === "mcq") {
        const selected = document.querySelector(
            'input[name="answer"]:checked'
        );

        if (!selected) {
            alert("Choose an answer");
            return;
        }

        userAnswer = selected.value;
    } else {
        userAnswer =
            document.getElementById("user-answer").value.trim();
    }

    if (
        userAnswer.toString().toLowerCase() ===
        q.answer.toString().toLowerCase()
    ) {
        score += 10;
        scoreEl.textContent = score;
        resultEl.textContent = "✅ Correct";
    } else {
        resultEl.textContent =
            `❌ Wrong. Correct Answer: ${q.answer}`;
    }

    submittedQuestions.add(q.id);
});

nextBtn.addEventListener("click", (e) => {
    e.preventDefault()
    if (currentIndex < filteredQuestions.length - 1) {
        currentIndex++;
        renderQuestion();
    } else {
        alert(`Quiz Finished! Score: ${score}`);
    }
});

backBtn.addEventListener("click", (e) => {
    e.preventDefault()
    if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
    }
});