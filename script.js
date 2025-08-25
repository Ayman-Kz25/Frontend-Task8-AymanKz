let questions = [
  {
    num: 1,
    question: "What does HTML stand for?",
    answer: "b. HyperText Markup Language",
    options: [
      "a. HyperText Markdown Language",
      "b. HyperText Markup Language",
      "c. Hyper Transfer Markup Language",
      "d. Hyperlink and Text Marking Language",
    ],
  },
  {
    num: 2,
    question: "Which HTML tag is used to link an external CSS file?",
    answer: "c. <link>",
    options: ["a. <script>", "b. <style>", "c. <link>", "d. <css>"],
  },
  {
    num: 3,
    question: "Which property is used in CSS to change text color?",
    answer: "b. color",
    options: [
      "a. font-color",
      "b. color",
      "c. text-style",
      "d. background-color",
    ],
  },
  {
    num: 4,
    question: "Inside which HTML element do we put JavaScript?",
    answer: "c. <script>",
    options: ["a. <javascript>", "b. <js>", "c. <script>", "d. <code>"],
  },
  {
    num: 5,
    question: "Which of the following is NOT a JavaScript data type?",
    answer: "d. float",
    options: ["a. string", "b. number", "c. boolean", "d. float"],
  },
  {
    num: 6,
    question:
      "Which attribute is used in HTML to provide alternate text for an image?",
    answer: "b. alt",
    options: ["a. src", "b. alt", "c. title", "d. href"],
  },
  {
    num: 7,
    question: "Which CSS property controls the size of text?",
    answer: "b. font-size",
    options: [
      "a. text-style",
      "b. font-size",
      "c. text-size",
      "d. font-weight",
    ],
  },
  {
    num: 8,
    question:
      "Which of the following symbols is used for single-line comments in JavaScript?",
    answer: "a. //",
    options: ["a. //", "b. /* */", "c. <!-- -->", "d. #"],
  },
  {
    num: 9,
    question: "Which protocol is used for secure communication over the web?",
    answer: "c. HTTPS",
    options: ["a. FTP", "b. HTTP", "c. HTTPS", "d. SMTP"],
  },
  {
    num: 10,
    question: "Which tag is used to create a hyperlink in HTML?",
    answer: "a. <a>",
    options: ["a. <a>", "b. <link>", "c. <href>", "d. <button>"],
  },
];

/* ====== Start button Function ====== */
const startBtn = document.querySelector(".start-btn");
const popupInfo = document.querySelector(".popup-info");
const exitBtn = document.querySelector(".exit-btn");
const main = document.querySelector(".main");
const continueBtn = document.querySelector(".continue-btn");
const quizSect = document.querySelector(".quiz-section");
const quizBox = document.querySelector(".quiz-box");
const resultBox = document.querySelector(".result-box");
const tryAgainBtn = document.querySelector(".try-btn");
const goHomeBtn = document.querySelector(".goHome-btn");

/* Start Button */
startBtn.onclick = () => {
  popupInfo.classList.add("active");
  main.classList.add("active");
};

/* Exit Button */
exitBtn.onclick = () => {
  popupInfo.classList.remove("active");
  main.classList.remove("active");
};

/* Continue Button */
continueBtn.onclick = () => {
  quizSect.classList.add("active");
  popupInfo.classList.remove("active");
  main.classList.remove("active");
  quizBox.classList.add("active");

  showQuestion(0);
  questionCounter(1);
  headerScore();

  startTimer();
};

/* Try Again Button */
tryAgainBtn.onclick = () => {
  quizBox.classList.add("active");
  resultBox.classList.remove("active");
  nextBtn.classList.remove("active");

  questionCount = 0;
  questionNum = 1;
  userScore = 0;

  userAnswers = new Array(questions.length).fill(null);

  showQuestion(questionCount);
  questionCounter(questionNum);
  headerScore();

  startTimer();
};

/* Go Home Button */
goHomeBtn.onclick = () => {
  quizSect.classList.remove("active");
  resultBox.classList.remove("active");
  nextBtn.classList.remove("active");

  questionCount = 0;
  questionNum = 1;
  userScore = 0;

  userAnswers = new Array(questions.length).fill(null);

  showQuestion(questionCount);
  questionCounter(questionNum);
  headerScore();
};

/* Previous Button */
const prevBtn = document.querySelector(".prev-btn");

prevBtn.onclick = () => {
  if (questionCount > 0) {
    questionCount--;
    showQuestion(questionCount);

    questionNum--;
    questionCounter(questionNum);

    headerScore();

    if (questionCount === 0) {
      prevBtn.classList.remove("active");
    }else{
      prevBtn.classList.add("active");
    }
  }
};

/* Next Button */
const nextBtn = document.querySelector(".next-btn");

nextBtn.onclick = () => {
  if (questionCount < questions.length - 1) {
    questionCount++;

    showQuestion(questionCount);

    questionNum++;
    questionCounter(questionNum);

  } else {
    showResult();
  }
};

/* Quiz Box Questions */
let questionCount = 0;
let questionNum = 1;
let userScore = 0;

let userAnswers = new Array(questions.length).fill(null);

const optionList = document.querySelector(".option-list");

// getting question and options from the array
function showQuestion(index) {
  const questionText = document.querySelector(".question-text");
  questionText.textContent = `${questions[index].num}. ${questions[index].question}`;

  optionList.innerHTML = "";

  //Dynamically create option elements safely
  questions[index].options.forEach((option) => {
    let optionDiv = document.createElement("div");
    optionDiv.classList.add("option");

    let span = document.createElement("span");
    span.textContent = option; //prevent <tag> from rendering as HTML

    optionDiv.appendChild(span);
    optionList.appendChild(optionDiv);
  });

  const option = document.querySelectorAll(".option");
  for (let i = 0; i < option.length; i++) {
    option[i].setAttribute("onclick", "optionSelected(this)");
  }

  //Restore previous answer
  if (userAnswers[index] !== null ) {
    for (let i = 0; i < option.length; i++) {
      if (option[i].textContent === userAnswers[index]) {
        option[i].classList.add(
          userAnswers[index] === questions[index].answer
            ? "correct"
            : "incorrect"
        );
      }

      if (option[i].textContent === questions[index].answer) {
        option[i].classList.add("correct");
      }

      option[i].classList.add("disabled");
    }
  }

  if (index > 0) {
    prevBtn.classList.add("active");
  } else {
    prevBtn.classList.remove("active");
  }

  if (userAnswers[index] !== null) {
    nextBtn.classList.add("active");
  } else {
    nextBtn.classList.remove("active");
  }
}

//Option Correct/Incorrect functionality
function optionSelected(answer) {
  let userAns = answer.textContent;
  let correctAns = questions[questionCount].answer;
  let allOpt = optionList.children.length;

  userAnswers[questionCount] = userAns;

  if (userAns == correctAns) {
    answer.classList.add("correct");
    userScore += 1;
    headerScore();
  } else {
    answer.classList.add("incorrect");

    //if answer is incorrect, auto select correct one
    for (let i = 0; i < allOpt; i++) {
      if (optionList.children[i].textContent == correctAns) {
        optionList.children[i].setAttribute("class", "option correct");
      }
    }
  }

  //if user has selected 1 opt, then disable all others
  for (let i = 0; i < allOpt; i++) {
    optionList.children[i].classList.add("disabled");
  }

  nextBtn.classList.add("active");
}

function questionCounter(num) {
  const questionTotal = document.querySelector(".question-total");

  questionTotal.textContent = `${num} of ${questions.length} Questions`;
}

function headerScore() {
  const headerScoreText = document.querySelector(".header-score");
  headerScoreText.textContent = `Score: ${userScore} / ${questions.length}`;
}

function showResult() {

  clearInterval(timer);

  quizBox.classList.remove("active");
  resultBox.classList.add("active");

  const scoreText = document.querySelector(".score-text");
  scoreText.textContent = `${userScore} out of ${questions.length}`;

  const circularProgress = document.querySelector(".circular-progress");
  const progressValue = document.querySelector(".progess-value");

  let progressStart = -1;
  let progressEnd = (userScore / questions.length) * 100;
  let speed = 20;

  let progess = setInterval(() => {
    progressStart++;

    progressValue.textContent = `${progressStart}%`;

    circularProgress.style.background = `conic-gradient(#ac0182 ${
      progressStart * 3.6
    }deg, rgba(255, 255, 255, 0.1) 0deg)`;

    if (progressStart == progressEnd) {
      clearInterval(progess);
    }
  }, speed);
} 


//Quiz Timer 
let timer;
let timeLeft = 60;
const timerElement = document.querySelector('.timer');

function startTimer() {
  timeLeft = 60; //reset everytime quiz starts
  timerElement.textContent = `Time Left: ${timeLeft}s`;
  
  timer = setInterval(() => {
    timeLeft--;
    timerElement.textContent = `Time Left: ${timeLeft}s`;


    if(timeLeft <= 0){
      clearInterval(timer);
      showResult();
    }
  }, 1000);
}