function shuffleArray(array){

    for(let i = array.length - 1; i > 0; i--){

        let j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];

    }

    return array;
}

// =====================
// ELEMENTS
// =====================

const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const categoryButtons =
document.querySelectorAll(".category-btn");

const themeBtn =
document.getElementById("theme-btn");

const highScoreElement =
document.getElementById("high-score");

// =====================
// VARIABLES
// =====================

let currentCategory = [];
let currentQuestionIndex = 0;
let score = 0;

const questionText =
document.getElementById("question-text");

const optionsContainer =
document.getElementById("options-container");

const nextBtn =
document.getElementById("next-btn");

const questionCount =
document.getElementById("question-count");

const progressBar =
document.getElementById("progress-bar");

const finalScore =
document.getElementById("final-score");

const percentage =
document.getElementById("percentage");

const performanceMessage =
document.getElementById("performance-message");

const restartBtn =
document.getElementById("restart-btn");

let timeLeft = 15;
let timerInterval = null;

// =====================
// HIGH SCORE
// =====================

let highScore =
localStorage.getItem("quizverseHighScore") || 0;

highScoreElement.textContent = highScore;

// =====================
// DARK MODE
// =====================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        themeBtn.textContent = "☀️";
    }
    else{
        themeBtn.textContent = "🌙";
    }

});

// =====================
// QUIZ DATA
// =====================

const quizData = {

science: [

{
question: "Which planet is known as the Red Planet?",
options:["Earth","Mars","Jupiter","Saturn"],
answer:"Mars"
},

{
question:"Water boils at?",
options:["90°C","100°C","110°C","120°C"],
answer:"100°C"
},

{
question:"Human body has how many lungs?",
options:["1","2","3","4"],
answer:"2"
},

{
question:"Which gas do plants absorb?",
options:["Oxygen","Carbon Dioxide","Hydrogen","Nitrogen"],
answer:"Carbon Dioxide"
},

{
question:"Sun is a?",
options:["Planet","Star","Moon","Asteroid"],
answer:"Star"
}

],

maths:[

{
question:"5 × 6 = ?",
options:["25","30","35","40"],
answer:"30"
},

{
question:"Square root of 64?",
options:["6","7","8","9"],
answer:"8"
},

{
question:"12 + 18 = ?",
options:["28","29","30","31"],
answer:"30"
},

{
question:"100 ÷ 4 = ?",
options:["20","25","30","40"],
answer:"25"
},

{
question:"15² = ?",
options:["125","225","325","425"],
answer:"225"
}

],

technology:[

{
question:"CPU stands for?",
options:[
"Central Process Unit",
"Central Processing Unit",
"Computer Process Unit",
"Control Process Unit"
],
answer:"Central Processing Unit"
},

{
question:"HTML is used for?",
options:[
"Structure",
"Database",
"Server",
"Networking"
],
answer:"Structure"
},

{
question:"CSS is used for?",
options:[
"Styling",
"Database",
"Logic",
"Server"
],
answer:"Styling"
},

{
question:"JS stands for?",
options:[
"Java Style",
"JavaScript",
"JSON",
"Java Source"
],
answer:"JavaScript"
},

{
question:"Which company made Windows?",
options:[
"Google",
"Microsoft",
"Apple",
"Meta"
],
answer:"Microsoft"
}

],

history:[

{
question:"India became independent in?",
options:[
"1945",
"1946",
"1947",
"1948"
],
answer:"1947"
},

{
question:"Who built Taj Mahal?",
options:[
"Akbar",
"Babur",
"Humayun",
"Shah Jahan"
],
answer:"Shah Jahan"
},

{
question:"First President of India?",
options:[
"Nehru",
"Rajendra Prasad",
"Gandhi",
"Patel"
],
answer:"Rajendra Prasad"
},

{
question:"Who discovered America?",
options:[
"Columbus",
"Newton",
"Einstein",
"Galileo"
],
answer:"Columbus"
},

{
question:"Who was known as Iron Man of India?",
options:[
"Gandhi",
"Patel",
"Nehru",
"Subhash Bose"
],
answer:"Patel"
}

],

sports:[

{
question:"How many players in a cricket team?",
options:[
"9","10","11","12"
],
answer:"11"
},

{
question:"Which country won Cricket World Cup 2011?",
options:[
"Australia",
"India",
"England",
"Pakistan"
],
answer:"India"
},

{
question:"Football is played for how many minutes?",
options:[
"60","70","80","90"
],
answer:"90"
},

{
question:"Olympics held every?",
options:[
"2 Years",
"3 Years",
"4 Years",
"5 Years"
],
answer:"4 Years"
},

{
question:"National sport of India?",
options:[
"Hockey",
"Cricket",
"Kabaddi",
"No official national sport"
],
answer:"No official national sport"
}

]

};

// =====================
// CATEGORY SELECTION
// =====================

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category =
        button.dataset.category;

        currentCategory =
        shuffleArray([...quizData[category]]);

        currentQuestionIndex = 0;
        score = 0;

        homeScreen.classList.add("hidden");
        quizScreen.classList.remove("hidden");

        loadQuestion();

        console.log(
            "Quiz Started:",
            category
        );

    });

});
let selectedAnswer = null;

function loadQuestion(){

    clearInterval(timerInterval);
    startTimer();

    selectedAnswer = null;

    const currentQuestion =
    currentCategory[currentQuestionIndex];

    // 👇 STEP 1: fade out effect start
    questionText.classList.add("fade-out");

    // 👇 STEP 2: delay ke baad new question load
    setTimeout(() => {

        questionText.textContent =
        currentQuestion.question;

        questionText.classList.remove("fade-out");

    }, 150);

    questionCount.textContent =
    `Question ${currentQuestionIndex + 1}/${currentCategory.length}`;

    progressBar.style.width =
    `${((currentQuestionIndex + 1) / currentCategory.length) * 100}%`;

    optionsContainer.innerHTML = "";

    let shuffledOptions =
    shuffleArray([...currentQuestion.options]);

    shuffledOptions.forEach(option => {

        const button =
        document.createElement("button");

        button.textContent = option;

        button.classList.add("option-btn");

        button.addEventListener("click", () =>
            selectAnswer(button, option)
        );

        optionsContainer.appendChild(button);

    });

}

function selectAnswer(button, option){

    if(selectedAnswer !== null){
        return;
    }

    selectedAnswer = option;

    const correctAnswer =
    currentCategory[currentQuestionIndex].answer;

    const allButtons =
    document.querySelectorAll(".option-btn");

    allButtons.forEach(btn => {

        if(btn.textContent === correctAnswer){
            btn.classList.add("correct");
        }

    });

    if(option !== correctAnswer){
        button.classList.add("wrong");
    }

    if(option === correctAnswer){
        score++;
    }

}

nextBtn.addEventListener("click", () => {

    if(selectedAnswer === null){

        alert(
            "Please select an answer first."
        );

        clearInterval(timerInterval);

        return;
    }
    
    clearInterval(timerInterval); 

    currentQuestionIndex++;

    if(
        currentQuestionIndex <
        currentCategory.length
    ){

        loadQuestion();


    }else{

        showResult();

    }

});

function showResult(){

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    finalScore.textContent =
    `Score: ${score}/${currentCategory.length}`;

    let percent =
Math.round((score / currentCategory.length) * 100);

percentage.textContent = `${percent}%`;

let message = "";

if(percent >= 90){
    message = "🔥 Excellent! You're a pro!";
}
else if(percent >= 70){
    message = "🎯 Great job! Strong knowledge!";
}
else if(percent >= 50){
    message = "👍 Good effort! Keep improving!";
}
else{
    message = "📚 Need more practice!";
}

performanceMessage.textContent = message;

    saveHighScore();
}

function saveHighScore(){

    if(score > highScore){

        highScore = score;

        localStorage.setItem(
            "quizverseHighScore",
            highScore
        );

        highScoreElement.textContent =
        highScore;
    }

}

function restartQuiz(){

    currentQuestionIndex = 0;

    score = 0;

    resultScreen.classList.add("hidden");

    homeScreen.classList.remove("hidden");

}

restartBtn.addEventListener(
    "click",
    restartQuiz
);

function startTimer(){

    timeLeft = 15;

    document.getElementById("timer").textContent =
    `⏳ ${timeLeft}s`;

    timerInterval = setInterval(() => {

        timeLeft--;

        document.getElementById("timer").textContent =
        `⏳ ${timeLeft}s`;

        if(timeLeft <= 0){

            clearInterval(timerInterval);

            autoNextQuestion();

        }

    }, 1000);
}

function autoNextQuestion(){
    
    clearInterval(timerInterval); 

    currentQuestionIndex++;

    if(currentQuestionIndex < currentCategory.length){

        loadQuestion();

    }else{

        showResult();

    }

}