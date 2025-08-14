
//^ HTML Elements
const quizOptionsForm = document.querySelector("#quizOptions");
const categoryInput = quizOptionsForm.querySelector("#categoryMenu");
const difficultyInput = quizOptionsForm.querySelector("#difficultyOptions");
const questionsCount = quizOptionsForm.querySelector("#questionsNumber");
const startQuizbtn = quizOptionsForm.querySelector("#startQuiz");
const questionContainer = document.querySelector("#myData");
const scoreContainer = document.querySelector("#finish");

let allQuestions;
let myQuiz;

startQuizbtn.addEventListener("click" , async function() {
    const categoryValue = categoryInput.value;
    const difficultyValue = difficultyInput.value;
    const questionsCountValue = questionsCount.value;

    myQuiz = new Quiz(categoryValue ,difficultyValue ,questionsCountValue);

    allQuestions = await myQuiz.getAllQuestions();
    console.log(allQuestions)
    const myQuestion = new Question(0)

    myQuestion.display();


})


//^ Blue print Class of quiz
class Quiz {
    constructor(category, difficulty, questionCount) {
        this.category = category;
        this.difficulty = difficulty;
        this.questionCount = questionCount;
        this.score = 0;
    }

    #getAPI() {
        return `https://opentdb.com/api.php?amount=${this.questionCount}&category=${this.category}&difficulty=${this.difficulty}`;
    };

    async getAllQuestions() {
        let data = await fetch(this.#getAPI());
        data = await data.json();
        return data.results;
    }

    displayScore() {
        const content = `<h2 class="mb-0">${this.score==allQuestions.length ? "Congratulations 🤩🥳" : "Ops!"} your score is ${this.score} of ${allQuestions.length}</h2>
                        <button id="tryBtn" class="again btn btn-try-again rounded-pill">
                        <i class="bi bi-arrow-repeat"></i> Try Again
                        </button>
                        `
        questionContainer.classList.replace("d-block","d-none");
        scoreContainer.classList.replace("d-none","d-block");
        scoreContainer.innerHTML = content;

        scoreContainer.querySelector("#tryBtn").addEventListener("click" , function() {
            window.location.reload();
        })

    }
}

//^ Blue print Class of question
class Question {
    constructor(index) {
        this.index = index;
        this.question = allQuestions[index].question;
        this.category = allQuestions[index].category;
        this.difficulty = allQuestions[index].difficulty;
        this.correctAnswer = allQuestions[index].correct_answer;
        this.incorrectAnswers = allQuestions[index].incorrect_answers;
        this.allAnswers = this.#getAllAnswers();
        this.isClicked = false;


    }

    #getAllAnswers() {
        const allAnswers = [...this.incorrectAnswers , this.correctAnswer];
        allAnswers.sort();
        return allAnswers;

    }

    display() {
        const content = `<div class="w-100 d-flex justify-content-between">
              <span class="h5 btn-category">${this.category}</span>
              <span class="h5 btn-questions"> ${this.index + 1} of ${allQuestions.length}</span>
            </div>
            <h2 class="text-capitalize h4 text-center">${this.question}</h2>
            <ul
              class="choices w-100 list-unstyled m-0 d-flex flex-wrap text-center"
            >
              ${this.allAnswers.map((answer)=>{return `<li>${answer}</li>`;}).join(" ")}
            </ul>

            <h2 class="text-capitalize text-center score-color w-100 fw-bold">
              <i class="bi bi-emoji-laughing"></i> Score : ${myQuiz.score}
            </h2>
        `
        quizOptionsForm.classList.replace("d-block","d-none");
        questionContainer.classList.replace("d-none","d-block");
        
        questionContainer.innerHTML = content;

        const allLis = questionContainer.querySelectorAll("li");
        allLis.forEach((li) => {
            li.addEventListener("click",()=>{
                if(!this.isClicked) {
                    this.isClicked = true;
                    this.checkAnswer(li);

                }

            })
        })
    }

    checkAnswer (li) {
        if(li.innerHTML == this.correctAnswer) {
            li.classList.add("correct");
            myQuiz.score++;

        }
        else {
            li.classList.add("wrong");
        }
        setTimeout(()=>{
        this.nextQuestion()
        },1000)
    }

    nextQuestion() {
        this.index++;
        if(this.index < allQuestions.length) {
            const newQuestion = new Question (this.index);
            newQuestion.display();
        }
        else{
            myQuiz.displayScore();
        }
    }
}

