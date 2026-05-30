const questions = [
    { q: " 2 x 2 ?", a: ["3", "4", "5", "6"], correct: 1 },
    { q: " 4 x 2 ?", a: ["3", "7", "8", "6"], correct: 2 },
    { q: " 1 x 2 ?", a: ["3", "2", "5", "9"], correct: 1 },
    { q: " 2 x 0 ?", a: ["0", "2", "1", "6"], correct: 0 },
    { q: " 3 x 2 ?", a: ["3", "4", "5", "6"], correct: 3 },
    { q: " 2 x 3 ?", a: ["3", "4", "6", "5"], correct: 2 },
    { q: " 8 x 2 ?", a: ["14", "20", "10", "16"], correct: 3 },
    { q: " 2 x 9 ?", a: ["18", "14", "20", "16"], correct: 0 },
    { q: " 5 x 2 ?", a: ["15", "8", "5", "10"], correct: 3 },
    { q: " 2 x 7 ?", a: ["13", "14", "15", "16"], correct: 1 }
];

let currentQ = 0;
let score = 0;

function startGame() {
    document.getElementById("home-screen").style.display = "none";
    document.getElementById("quiz-screen").style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    if (currentQ < questions.length) {
        document.getElementById("question").innerHTML = 
            `<h3>السؤال ${currentQ + 1} / ${questions.length}</h3>` + questions[currentQ].q;
        
        const container = document.getElementById("answers");
        container.innerHTML = "";
        
        questions[currentQ].a.forEach((choice, index) => {
            const btn = document.createElement("button");
            btn.innerText = choice;
            btn.onclick = () => checkAnswer(index, btn);
            container.appendChild(btn);
        });
    } else {
        const container = document.getElementById("game-container");
        let htmlContent = `
            <div class="score-text">النتيجة النهائية :</div>
            <div class="score-value">${score} / ${questions.length}</div>
        `;
        if (score === questions.length) {
            htmlContent += `<img src="bravo.png" alt="Bravo !" style="width: 500px; margin-top: 20px; border-radius: 20px;">`;
        }
        // Bouton avec classe spécifique pour le style et le centrage
        htmlContent += `<br><button class="restart-btn" onclick="location.reload()">إعادة اللعبة</button>`;
        container.innerHTML = htmlContent;
    }
}

function checkAnswer(index, btn) {
    const buttons = document.querySelectorAll("#answers button");
    buttons.forEach(b => b.disabled = true);

    if (index === questions[currentQ].correct) {
        btn.style.backgroundColor = "#28a745";
        btn.style.color = "white";
        score++;
    } else {
        btn.style.backgroundColor = "#dc3545";
        btn.style.color = "white";
        buttons[questions[currentQ].correct].style.backgroundColor = "#28a745";
    }

    setTimeout(() => {
        currentQ++;
        loadQuestion();
    }, 700);
}