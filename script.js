let questionArray = [
  {
    question: "Q1. What is HTML?",
    options: [
      "Programming Language",
      "Markup Language",
      "Database",
      "Operating System",
    ],
    answer: "Markup Language",
  },
  {
    question: "Q2.What is CSS?",
    options: ["Styling Language", "Programming Language", "Database", "Rules"],
    answer: "Styling Language",
  },
  {
    question: "Q3. Which keyword declares a variable in JavaScript?",
    options: ["var", "int", "string", "float"],
    answer: "var",
  },
  {
    question: "Q4. Which method selects an element by ID?",
    options: [
      "querySelectorAll()",
      "getElementById()",
      "getElementsByClassName()",
      "getElementsByTagName()",
    ],
    answer: "getElementById()",
  },
  {
    question: "Q5. Which symbol is used for comments in JavaScript?",
    options: ["//", "##", "//**", "**"],
    answer: "//",
  },
  {
    question:
      "Q6. Which is NOT a legal keyword to declare a variable in JavaScript?",
    options: ["var", "Constant", "let", "const"],
    answer: "Constant",
  },
  {
    question: "Q7. Which method adds an element to an array?",
    options: ["push()", "pop()", "shift()", "slice()"],
    answer: "push()",
  },
  {
    question: "Q8. Which property changes HTML content?",
    options: ["style", "value", "innerHTML", "classList"],
    answer: "innerHTML",
  },
  {
    question: "Q9. Which method selects an element by Class?",
    options: [
      "querySelectorAll()",
      "getElementById()",
      "getElementsByClassName()",
      "getElementsByTagName()",
    ],
    answer: "getElementsByClassName()",
  },
  {
    question: "Q10. Which method removes an element from an array end?",
    options: ["push()", "pop()", "shift()", "slice()"],
    answer: "pop()",
  },
];
let quesTxt = document.getElementById("questionId");
let optionsID = document.getElementById("optionsID");
let resultTxt = document.getElementById("resultId");
let nextBtn = document.getElementById("nextBtn");
nextBtn.disabled = true;
let currentIndex = 0;
let count = 0;
function displayQuestions() {
  quesTxt.innerHTML = questionArray[currentIndex].question;
  optionsID.innerHTML = "";
  resultTxt.innerHTML = "";
  nextBtn.disabled = true;
  questionArray[currentIndex].options.forEach((element) => {
    let optionDiv = document.createElement("div");
    optionDiv.classList.add("option-item");

    let radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = element;

    let label = document.createElement("label");
    label.innerHTML = element;
    label.style.padding = "10px 10px";
    label.style.fontSize = "18px";
    optionsID.appendChild(radio);
    optionsID.appendChild(label);
    optionsID.appendChild(optionDiv);
    radio.addEventListener("change", function () {
      if (element === questionArray[currentIndex].answer) {
        label.style.color = "green";
        resultTxt.innerHTML = "Correct Answer!";
        count++;
      } else {
        label.style.color = "red";
        resultTxt.innerHTML =
          "Wrong Answer ! Correct Answer is : " +
          questionArray[currentIndex].answer;
      }
      let allRadios = optionsID.querySelectorAll("input");
      allRadios.forEach((radio) => {
        radio.disabled = true;
      });

      nextBtn.disabled = false;
    });
  });
}
displayQuestions();

// next button code
nextBtn.addEventListener("click", function () {
  currentIndex++;
  if (currentIndex < questionArray.length) {
    displayQuestions();
  } else {
    showResult();
  }
});
//Show Results
function showResult() {
  quesTxt.innerHTML = "Quiz Completed!";
  nextBtn.style.display = "none";
  optionsID.innerHTML = "";
  resultTxt.innerHTML = "";
  optionsID.style.fontSize = "18px";
  optionsID.innerHTML =
    "You scored " + count + " out of " + questionArray.length;

  if (count >= 8) {
    optionsID.innerHTML += "- Excellent! Great Job!";
  } else if (count >= 5) {
    optionsID.innerHTML += "- Grood! Keep Practicing!";
  } else {
    optionsID.innerHTML += " - Keep Learning! Try Again!";
  }
  let restartBtn = document.createElement("button");
  restartBtn.innerHTML = "Restart Quiz";
  restartBtn.classList.add("btn", "btn-success", "ms-3");
  resultTxt.appendChild(restartBtn);
  restartBtn.addEventListener("click", function () {
    count = 0;
    currentIndex = 0;
    nextBtn.style.display = "inline-block";
    displayQuestions();
    restartBtn.remove();
  });
}
