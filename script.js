let current = 0;
let answers = [];
let selectedOption = null;

const quizData = [
  {
    question: "What is your main goal?",
    options: ["Muscle Gain", "Fat Loss", "Weight Gain", "Performance"],
    type: "goal"
  },
  {
    question: "How active are you?",
    options: ["Low", "Moderate", "High"],
    type: "activity"
  },
  {
    question: "How often do you feel tired?",
    options: ["Rarely", "Sometimes", "Often"],
    type: "fatigue"
  },
  {
    question: "How is your sleep quality?",
    options: ["Good", "Average", "Poor"],
    type: "sleep"
  }
];

function loadQuestion() {
  const quizBox = document.getElementById("quizBox");
  const progress = document.getElementById("progressBar");

  progress.style.width = (current / quizData.length) * 100 + "%";

  if (current >= quizData.length) {
    showResult();
    return;
  }

  const q = quizData[current];
  selectedOption = null;

  let html = `<div class="question fade">${q.question}</div>`;

  q.options.forEach(opt => {
    html += `<div class="option" onclick="selectOption(this, '${opt}')">${opt}</div>`;
  });

  quizBox.innerHTML = html;
}

function selectOption(element, value) {
  document.querySelectorAll(".option").forEach(el => {
    el.classList.remove("selected");
  });

  element.classList.add("selected");
  selectedOption = value;
}

function nextQuestion() {
  if (!selectedOption) {
    alert("Please select an option");
    return;
  }

  answers.push(selectedOption);

  // Basic branching logic example
  if (current === 0 && selectedOption === "Fat Loss") {
    quizData.push({
      question: "Do you have sugar cravings?",
      options: ["Yes", "No"],
      type: "fatloss_extra"
    });
  }

  current++;
  loadQuestion();
}

function showResult() {
  const quizBox = document.getElementById("quizBox");

  let goal = answers[0];
  let fatigue = answers.includes("Often");
  let poorSleep = answers.includes("Poor");

  let persona = "";
  let supplements = [];
  let deficiencies = [];

  if (goal === "Muscle Gain") {
    persona = "Lean Muscle Builder";
    supplements = ["Whey Protein", "Creatine", "Multivitamin"];
  } else if (goal === "Fat Loss") {
    persona = "Fat Loss Beginner";
    supplements = ["Green Tea Extract", "L-Carnitine"];
  } else if (goal === "Weight Gain") {
    persona = "Underweight Gainer";
    supplements = ["Mass Gainer", "Protein"];
  } else {
    persona = "Performance Optimizer";
    supplements = ["Electrolytes", "Omega-3"];
  }

  if (fatigue) deficiencies.push("Possible Iron/B12 deficiency");
  if (poorSleep) deficiencies.push("Low recovery / Magnesium");

  let html = `
    <div class="result-box fade">
      <h2>Your Result</h2>
      <p><strong>Persona:</strong> ${persona}</p>

      <p><strong>Possible Deficiencies:</strong></p>
      <ul>
        ${deficiencies.map(d => `<li>${d}</li>`).join("")}
      </ul>

      <p><strong>Recommended Supplements:</strong></p>
      <ul>
        ${supplements.map(s => `<li>${s}</li>`).join("")}
      </ul>

      <div class="footer">
        *This is indicative only, not medical advice.
      </div>
    </div>
  `;

  quizBox.innerHTML = html;
  document.getElementById("nextBtn").style.display = "none";
}

// Start
loadQuestion();
