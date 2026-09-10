
let questions = JSON.parse(localStorage.getItem("questions")) || [];


function addQuestion() {
    const questionBox = document.getElementById("questionBox");
    const opt1 = document.getElementById("opt1");
    const opt2 = document.getElementById("opt2");
    const opt3 = document.getElementById("opt3");
    const opt4 = document.getElementById("opt4");
    const correct = document.getElementById("correct");

    if (
        questionBox.value === "" ||
        opt1.value === "" ||
        opt2.value === "" ||
        opt3.value === "" ||
        opt4.value === "" ||
        correct.value === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    const newQuestion = {
        question: questionBox.value,
        options: [
            "A. " + opt1.value,
            "B. " + opt2.value,
            "C. " + opt3.value,
            "D. " + opt4.value
        ],
        answer:
            correct.value === "A" ? "A. " + opt1.value :
            correct.value === "B" ? "B. " + opt2.value :
            correct.value === "C" ? "C. " + opt3.value :
                                    "D. " + opt4.value
    };

    questions.push(newQuestion);
    localStorage.setItem("questions", JSON.stringify(questions));

    clearInputs();
    renderQuestions();
}


function renderQuestions() {
    const list = document.getElementById("questionList");
    if (!list) return;

    list.innerHTML = "";

    questions.forEach((q, index) => {
        const li = document.createElement("li");
       li.innerHTML = `
  <span class="question-text">
    ${index + 1}. ${q.question}
  </span>
  <div class="actions">
    <button class="view-btn" onclick="viewQuestion(${index})">View</button>
    <button class="delete-btn" onclick="deleteQuestion(${index})">Delete</button>
  </div>
`;

        list.appendChild(li);
    });
}


let currentPreviewIndex = null;

function viewQuestion(index) {
    let preview = document.getElementById("preview");

   
    if (!preview) {
        preview = document.createElement("div");
        preview.id = "preview";
        preview.style.marginTop = "15px";
        document.body.appendChild(preview);
    }

    
    if (currentPreviewIndex === index) {
       
        preview.innerHTML = "";
        currentPreviewIndex = null;
        return;
    }

   
    const q = questions[index];

    preview.innerHTML = `
        <h3>${q.question}</h3>
        <ul>
            <li>${q.options[0]}</li>
            <li>${q.options[1]}</li>
            <li>${q.options[2]}</li>
            <li>${q.options[3]}</li>
        </ul>
        <p><b>Correct Answer:</b> ${q.answer}</p>
    `;

    currentPreviewIndex = index;
}



function deleteQuestion(index) {
    if (!confirm("Are you sure you want to delete this question?")) return;

    questions.splice(index, 1);
    localStorage.setItem("questions", JSON.stringify(questions));

    const preview = document.getElementById("preview");
    if (preview) preview.innerHTML = "";

    renderQuestions();
}


function clearInputs() {
    document.getElementById("questionBox").value = "";
    document.getElementById("opt1").value = "";
    document.getElementById("opt2").value = "";
    document.getElementById("opt3").value = "";
    document.getElementById("opt4").value = "";
    document.getElementById("correct").value = "";
    
}


function goToQuiz() {
    window.location.href = "index.html";
}


renderQuestions();
