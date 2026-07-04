let quiz = [

    {
        question: "Which language runs in the browser?",
        options: ["Python","Java","JavaScript","C++"],
        answer: "JavaScript"
    },

    {
        question: "HTML is used for?",
        options: ["Styling","Programming","Structure","Database"],
        answer: "Structure"
    },

    {
        question: "CSS is used for?",
        options: ["Styling","Backend","Database","AI"],
        answer: "Styling"
    }

];

let currentQuestion = 0;
let score = 0;

let question = document.getElementById("question");
let options = document.getElementById("options");
let nextBtn = document.getElementById("nextBtn");

showQuestion();

function showQuestion(){

    options.innerHTML = "";

    question.innerText = quiz[currentQuestion].question;

    for(let i=0; i<quiz[currentQuestion].options.length; i++){

        let button = document.createElement("button");

        button.innerText = quiz[currentQuestion].options[i];

        button.className = "optionBtn";

        button.addEventListener("click", function(){

            if(button.innerText == quiz[currentQuestion].answer){

                score++;

            }

            nextQuestion();

        });

        options.appendChild(button);

    }

}

function nextQuestion(){

    currentQuestion++;

    if(currentQuestion < quiz.length){

        showQuestion();

    }
    else{

        question.innerText = "Quiz Finished!";

        options.innerHTML = "<h2>Your Score: " + score + " / " + quiz.length + "</h2>";

        nextBtn.style.display = "none";

    }

}

nextBtn.addEventListener("click", function(){

    nextQuestion();

});