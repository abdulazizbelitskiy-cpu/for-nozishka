// База данных вопросов
const questions = [
    {
        question: "Вопрос 1. Как меня зовут?",
        answers: ["Абдулазиз", "Ваня", "Алексей"],
        correct: 0
    },
    {
        question: "Вопрос 2. Когда мы начали встречаться?",
        answers: ["3 мая", "10 мая", "17 мая"],
        correct: 1
    },
    {
        question: "Вопрос 3. Когда у меня день рождения?",
        answers: ["21 августа", "29 августа", "2 сентября"],
        correct: 1
    },
    {
        question: "Вопрос 4. Какого цвета у меня глаза?",
        answers: ["Темно-карие", "Зеленые", "Светло-карие"],
        correct: 0
    },
    {
        question: "Вопрос 5. Ты любишь меня? 💖",
        answers: ["Нет", "Может быть", "Конечно"],
        correct: 2 
    }
];

let currentStep = 0;

function startQuiz() {
    currentStep = 0;
    showQuestion();
}

function showQuestion() {
    const qText = document.getElementById("question-text");
    const btnContainer = document.getElementById("btn-container");
    const data = questions[currentStep];

    btnContainer.style.height = "auto";
    btnContainer.innerHTML = "";
    qText.innerText = data.question;

    if (currentStep === 4) {
        btnContainer.style.height = "250px"; 
    }

    data.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.innerText = answer;
        button.classList.add("btn");

        if (currentStep < 4) {
            button.onclick = () => checkAnswer(index, button);
        } else {
            if (index === 2) {
                button.onclick = () => showFinal();
            } else {
                button.classList.add("runaway");
                if(index === 0) { button.style.top = "20px"; button.style.left = "20%"; }
                if(index === 1) { button.style.top = "90px"; button.style.left = "20%"; }

                button.addEventListener("mouseenter", () => fly(button));
                button.addEventListener("touchstart", (e) => {
                    e.preventDefault(); 
                    fly(button);
                });
            }
        }
        btnContainer.appendChild(button);
    });
}

function checkAnswer(selectedIndex, clickedButton) {
    const data = questions[currentStep];
    const allButtons = document.querySelectorAll("#btn-container .btn");

    allButtons.forEach(btn => btn.style.pointerEvents = "none");

    if (selectedIndex === data.correct) {
        clickedButton.classList.add("correct");
        setTimeout(() => {
            currentStep++;
            showQuestion();
        }, 1000); 
    } else {
        clickedButton.classList.add("wrong");
        setTimeout(() => {
            document.getElementById("error-overlay").style.display = "flex";
        }, 800); 
    }
}

function fly(button) {
    const container = document.getElementById("btn-container");
    const maxX = container.clientWidth - button.clientWidth - 20;
    const maxY = container.clientHeight - button.clientHeight - 20;

    const randomX = Math.floor(Math.random() * Math.max(maxX, 20)) + 10;
    const randomY = Math.floor(Math.random() * Math.max(maxY, 20)) + 10;

    button.style.left = randomX + "px";
    button.style.top = randomY + "px";
}

function resetQuiz() {
    document.getElementById("error-overlay").style.display = "none";
    startQuiz();
}

// Финальный экран с твоим текстом и картинкой купона
// Финальный экран с цифровым купоном внутри кода
function showFinal() {
    const container = document.getElementById("quiz-container");
    document.getElementById("heart-icon").innerText = "👑❤️🎉";
    
    container.style.maxWidth = "450px";

    container.innerHTML = `
        <div class="hearts-loader">🎉 Урааа! Квест пройден! 🎉</div>
        <h1 style="color: #ff477e; margin-bottom: 15px;">Я тоже люблю тебя очень сильно, дорогая! 💖</h1>
        
        <p style="color: #4a4a4a; font-size: 1.1rem; font-weight: 500; margin-bottom: 20px;">
            Ты мой самый ценный подарок в жизни, и это тебе подарок:
        </p>

        <!-- САМ СГЕНЕРИРОВАННЫЙ КУПОН -->
        <div style="
            background: linear-gradient(135deg, #fff0f3 0%, #ffccd5 100%);
            border: 3px dashed #ff477e;
            border-radius: 15px;
            padding: 25px;
            margin-bottom: 20px;
            box-shadow: 0 8px 20px rgba(255, 71, 126, 0.15);
            position: relative;
            overflow: hidden;
        ">
            <!-- Боковые вырезы как у настоящего билета -->
            <div style="position: absolute; width: 20px; height: 20px; background: white; border-radius: 50%; top: 50%; left: -10px; transform: translateY(-50%);"></div>
            <div style="position: absolute; width: 20px; height: 20px; background: white; border-radius: 50%; top: 50%; right: -10px; transform: translateY(-50%);"></div>

            <span style="font-size: 0.9rem; color: #ff477e; font-weight: bold; letter-spacing: 2px; uppercase;">ПОДАРОЧНЫЙ КУПОН</span>
            <h2 style="color: #c9184a; margin: 10px 0; font-size: 1.6rem; text-shadow: 1px 1px 0px white;">СВИДАНИЕ В КАРАОКЕ 🎤✨</h2>
            <p style="color: #590d22; font-size: 0.95rem; margin: 5px 0 0 0; line-height: 1.4;">
                Действителен на один незабываемый вечер исполнения твоих любимых треков дуэтом! Полный безлимит на обнимашки во время песен. 🥰
            </p>
        </div>

        <p style="color: #ff477e; font-size: 1.2rem; font-weight: bold; font-style: italic;">
            (когда сможем погулять)
        </p>
    `;
}