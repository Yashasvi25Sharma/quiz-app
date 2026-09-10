
const startBtn = document.querySelector(".button");
const popup = document.querySelector(".pop-up-info");
const exitBtn = document.querySelector(".exit-btn");
const continueBtn = document.querySelector(".continue-btn");
const main = document.querySelector(".main");

const quizSection = document.querySelector(".quiz-Section");
const quizBox = document.querySelector(".quiz-box");

const questionText = document.querySelector(".question-text");
const options = document.querySelectorAll(".option");
const scoreBtn = document.querySelector(".score");
const timerText = document.getElementById("timer");
const counterText = document.getElementById("question-counter");


let questions = JSON.parse(localStorage.getItem("questions")) || [];
let currentIndex = 0;
let score = 0;
let time = 10;
let timer;


startBtn.onclick = () => {
    popup.classList.add("active");
    main.classList.add("active");
};


exitBtn.onclick = () => {
    popup.classList.remove("active");
    main.classList.remove("active");
};


continueBtn.onclick = () => {
    popup.classList.remove("active");
    main.classList.remove("active");

    quizSection.classList.add("active");
    quizBox.classList.add("active");

    if (questions.length === 0) {
        questionText.innerText = "No questions found. Please add questions first.";
        return;
    }

    showQuestion();
};


function showQuestion() {
    clearInterval(timer);

    let q = questions[currentIndex];

    questionText.innerText = `Q.${currentIndex + 1} ${q.question}`;
    counterText.innerText = `Question ${currentIndex + 1} of ${questions.length}`;
    scoreBtn.innerText = `Score: ${score}/${questions.length}`;

    options.forEach((opt, i) => {
        opt.classList.remove("correct", "wrong");
        opt.style.pointerEvents = "auto";
        opt.querySelector("span").innerText = q.options[i];

        opt.onclick = () => checkAnswer(opt, q.answer);
    });

    startTimer();
}


function checkAnswer(selected, correctAnswer) {
    clearInterval(timer);

    options.forEach(opt => {
        opt.style.pointerEvents = "none";

        if (opt.innerText.trim() === correctAnswer.trim()) {
            opt.classList.add("correct");
        }
    });

    if (selected.innerText.trim() === correctAnswer.trim()) {
        score++;
        scoreBtn.innerText = `Score: ${score}/${questions.length}`;
    } else {
        selected.classList.add("wrong");
    }

    setTimeout(nextQuestion, 1000);
}


function nextQuestion() {
    currentIndex++;

    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}


function startTimer() {
    time = 10;
    timerText.innerText = `Timer: ${time}`;

    timer = setInterval(() => {
        time--;
        timerText.innerText = `Timer: ${time}`;

        if (time === 0) {
            clearInterval(timer);

            options.forEach(opt => {
                opt.style.pointerEvents = "none";
                if (opt.innerText.trim() === questions[currentIndex].answer.trim()) {
                    opt.classList.add("correct");
                }
            });

            setTimeout(nextQuestion, 1000);
        }
    }, 1000);
}


function showResult() {
    quizBox.innerHTML = `
        <h2>🎉 Quiz Completed</h2>
        <p>Your Score: <b>${score}/${questions.length}</b></p>
`
}
