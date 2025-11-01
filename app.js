console.log("js connected");

var quiz = [
  { question: "1. Which language runs in a web browser?", options: ["Java", "C", "Python", "JavaScript"], answer: "JavaScript" },
  { question: "2. What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Colorful Style System", "Computer Style Syntax"], answer: "Cascading Style Sheets" },
  { question: "3. What does HTML stand for?", options: ["HyperText Markup Language", "Hyper Transfer Markup Language", "HighText Machine Language", "Hyper Tool Multi Language"], answer: "HyperText Markup Language" },
  { question: "4. Inside which HTML element do we put JavaScript?", options: ["<js>", "<script>", "<javascript>", "<scripting>"], answer: "<script>" },
  { question: "5. Which symbol is used for comments in JavaScript?", options: ["//", "/* */", "#", "<!-- -->"], answer: "//" },
  { question: "6. Which HTML attribute defines inline styles?", options: ["font", "style", "class", "styles"], answer: "style" },
  { question: "7. How do you create a function in JavaScript?", options: ["function myFunc()", "func myFunc()", "create.myFunc()", "make function"], answer: "function myFunc()" },
  { question: "8. How do you call a function named myFunction?", options: ["call myFunction()", "myFunction()", "run myFunction", "execute myFunction"], answer: "myFunction()" },
  { question: "9. How can you add a comment in CSS?", options: ["// comment", "<!-- comment -->", "/* comment */", "# comment"], answer: "/* comment */" },
  { question: "10. Which tag is used to define a paragraph in HTML?", options: ["<para>", "<text>", "<p>", "<h1>"], answer: "<p>" }
];

var currentQuestion = 0;
var score = 0;
var studentData = {};

document.getElementById("startBtn").addEventListener("click", function() {
  studentData.name = document.getElementById("name").value;
  studentData.email = document.getElementById("email").value;
  studentData.roll = document.getElementById("roll").value;
  studentData.institute = document.getElementById("institute").value;

  if (studentData.name && studentData.email && studentData.roll && studentData.institute) {
    document.getElementById("student-form").style.display = "none";
    document.getElementById("quiz-section").style.display = "block";
    showQuestion();
  } else {
    alert("Please fill all fields!");
  }
});

function showQuestion() {
  var q = quiz[currentQuestion];
  document.getElementById("question").textContent = q.question;
  var optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  document.getElementById("nextBtn").style.display = "none";

  q.options.forEach(function(opt) {
    var btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = function() {
      checkAnswer(btn, opt, q.answer);
    };
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(btn, selected, correct) {
  var buttons = document.querySelectorAll("#options button");
  buttons.forEach(b => b.disabled = true);

  if (selected === correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    
    buttons.forEach(b => {
      if (b.textContent === correct) b.classList.add("correct");
    });
  }

  document.getElementById("nextBtn").style.display = "block";
}

document.getElementById("nextBtn").addEventListener("click", function() {
  currentQuestion++;
  if (currentQuestion < quiz.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz-section").style.display = "none";
  document.getElementById("result-section").style.display = "block";

  var percentage = ((score / quiz.length) * 100).toFixed(2);
  var grade = "";
  if (percentage >= 80) grade = "A+";
  else if (percentage >= 70) grade = "A";
  else if (percentage >= 60) grade = "B";
  else grade = "Fail";

  document.getElementById("student-info").textContent =
    `Name: ${studentData.name} | Roll: ${studentData.roll} | Institute: ${studentData.institute}`;

  document.getElementById("score").innerHTML =
    `Score: <b>${score}/${quiz.length}</b><br>Percentage: <b>${percentage}%</b><br>Grade: <b>${grade}</b>`;
}

document.getElementById("restartBtn").addEventListener("click", function() {
  location.reload();
});