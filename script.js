const button = document.querySelector('.button');
const popUpInfo = document.querySelector('.pop-up-info');
const exitButton = document.querySelector('.exit-btn');
const main =document.querySelector('.main');
const continueButton = document.querySelector('.continue-btn');
const quizSection = document.querySelector('.quiz-Section');
const quizBox = document.querySelector('.quiz-box');

button.onclick = () => {
    popUpInfo.classList.toggle('active');
    main.classList.add('active');
}
exitButton.onclick = () => {
    popUpInfo.classList.remove('active');
    main.classList.remove('active');
}
function showQuestions(index) {
    const questionText = document.querySelector(".question-text");
    const options = document.querySelectorAll(".option");

    
    questionText.innerText =
        "Q." + (index + 1) + " " + questions[index].question;

  
    document.getElementById("question-counter").innerText =
        "Question " + (index + 1) + " of " + questions.length;

   
    for (let i = 0; i < options.length; i++) {
        options[i].innerText = questions[index].options[i];
        options[i].classList.remove("correct", "wrong");

        options[i].onclick = function () {
            checkAnswer(this);
        };
    }
}

continueButton.onclick = () => {
    quizSection.classList.add('active');
     popUpInfo.classList.remove('active');
    main.classList.remove('active');
    quizBox.classList.add('active');

    showQuestions(0);
    startTimer();
}

let questions = [
    {
        numb: 1,
        question: " What does HTML stand for?",
        answer: "A. Hyper Text Markup Language",
        options: [
           "A. Hyper Text Markup Language",
           "B. Home Tool Markup Language",
           "C. Hyperlinks and Text Markup Language",
           "D. Hyperlinking Text Marking Language"
        ]
    },
    {
        numb: 2,
        question: "Who is the father of HTML?",
        answer: "B. Tim Berners-Lee",
        options: [
            "A. Rasmus Lerdorf",
            "B. Tim Berners-Lee",
            "C. Brendan Eich",
            "D. Sergey Brin"
        ]
    },
    {
        numb: 3,
        question: "What is the correct syntax of doctype in HTML5?",
        answer: "D. <!doctype html>",
        options: [
            "A.</doctype html>",
            "B.<doctype html>",
            "C.<doctype html!>",
            "D.<!doctype html>"
        ]
    },
    {
        numb: 4,
        question: "Which of the following is used to read an HTML page and render it?",
        answer: "C. Web browser",
        options: [
            "A. Web server",
            "B. Web network",
            "C. Web browser",
            "D. Web matrix"
        ]
    },
    {
        numb: 5,
        question: "Which of the following tag is used for inserting the largest heading in HTML?",
        answer: "B. <h1>",
        options: [
            "A. head",
            "B. <h1>",
            "C. <h6>",
            "D. heading"
        ]
    },
    {
        numb: 6,
        question: "What is CSS?",
        answer: "D. All of the mentioned",
        options: [
            "A. CSS is a style sheet language",
            "B. CSS is designed to separate the presentation and content, including layout, colors, and fonts",
            "C. CSS is the language used to style the HTML documents",
            "D. All of the mentioned"
        ]
    },
    {
        numb: 7,
        question: "Which of the following tag is used to embed css in html page?",
        answer: "D. <style>",
        options: [
            "A. <css>",
            "B. <!DOCTYPE html>",
            "C. <script>",
            "D. <style>"
        ]
    },
    {
        numb: 8,
        question: "Which of the following CSS selectors are used to specify a group of elements?",
        answer: "C. class",
        options: [
            "A. tag",
            "B. id",
            "C. class",
            "D. both class and tag"
        ]
    },
    {
        numb: 9,
        question: "Which of the following CSS selector is used to specify a rule to bind a particular unique element?",
        answer: "B. id",
        options: [
            "A. tag",
            "B. id",
            "C. class",
            "D. both class and tag"
        ]
    },
    {
        numb: 10,
        question: "Which of the following CSS property is used to make the text bold?",
        answer: "B. font-weight: bold",
        options: [
            "A. text-decoration: bold",
            "B. font-weight: bold",
            "C. font-style: bold",
            "D. text-align: bold"
        ]
    },
    
];
let time = 10;
let timerInterval;
let questionCount = 0;
let score = 0;

function startTimer() {
    clearInterval(timerInterval); 
    time = 10;

    const timerElement = document.getElementById("timer");
    timerElement.innerText = "Timer: " + time;
    timerElement.classList.add("active");

    timerInterval = setInterval(() => {
        time--;
        timerElement.innerText = "Timer: " + time;

        if (time === 0) {
            clearInterval(timerInterval);
            timerElement.classList.remove("active");
            nextQuestionAuto();
        }
    }, 1000);
}
function checkAnswer(selectedOption) {
    clearInterval(timerInterval); 

    let correctAnswer = questions[questionCount].answer;
    let options = document.querySelectorAll(".option");

    
    options.forEach(option => {
        option.onclick = null;

        if (option.innerText === correctAnswer) {
            option.classList.add("correct");
        }
    });

    
    if (selectedOption.innerText === correctAnswer) {
        score++;
        document.querySelector(".score").innerText =
            "Score: " + score + "/10";
    } else {
        selectedOption.classList.add("wrong");
    }

    
    setTimeout(() => {
        nextQuestionAuto();
    }, 1000);
}

function nextQuestionAuto() {
    questionCount++;

    if (questionCount < questions.length) {
        showQuestions(questionCount);
        startTimer();
    } else {
        quizBox.innerHTML =
            "<h2>Quiz Completed</h2>" +
            "<p>Your Score: " + score + " / 10</p>";
    }
}

