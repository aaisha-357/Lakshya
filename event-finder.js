// event-finder.js: EVENTS PAGE. A pop-up with 3 questions that ends with one recommended event.

// Each answer is [answer text, category it points to]
const questions = [
  { text: "Your free evening looks like...", answers: [
    ["Tinkering with a gadget or code", "technical"],
    ["Rehearsing a dance or song", "cultural"],
    ["Playing a match with friends", "sports"] ] },
  { text: "What gives you the best rush?", answers: [
    ["Fixing a bug that stumped everyone", "technical"],
    ["Hearing a crowd cheer", "cultural"],
    ["Winning at the last second", "sports"] ] },
  { text: "Pick one to carry to the fest", answers: [
    ["A laptop", "technical"],
    ["A microphone", "cultural"],
    ["Running shoes", "sports"] ] }
];

// The event recommended for each category (placeholders)
const results = {
  technical: { name: "Code Sprint", id: "code-sprint" },
  cultural: { name: "Battle of Bands", id: "battle-of-bands" },
  sports: { name: "Cricket Cup", id: "cricket-cup" }
};

const finder = document.getElementById("finder");
const finderStep = document.getElementById("finderStep");
const finderTitle = document.getElementById("finderTitle");
const finderBody = document.getElementById("finderBody");
const finderBack = document.getElementById("finderBack");

let currentQuestion = 0;   // which question we are on (0, 1 or 2)
let picks = [];            // the categories the visitor has chosen so far

function showQuestion() {
  const q = questions[currentQuestion];
  finderStep.textContent = "Question " + (currentQuestion + 1) + " of 3";
  finderTitle.textContent = q.text;
  finderBack.hidden = currentQuestion === 0;        // no Back button on question 1

  finderBody.innerHTML = "";
  q.answers.forEach(function (answer) {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.textContent = answer[0];
    button.addEventListener("click", function () {
      picks[currentQuestion] = answer[1];           // remember the choice
      currentQuestion++;
      if (currentQuestion < 3) { showQuestion(); } else { showResult(); }
    });
    finderBody.appendChild(button);
  });
}

function showResult() {
  // Count how many times each category was chosen
  const counts = { technical: 0, cultural: 0, sports: 0 };
  picks.forEach(function (category) { counts[category]++; });

  // The category chosen twice or more wins. If all three differ, question 1 decides.
  let winner = picks[0];
  for (const category in counts) {
    if (counts[category] >= 2) { winner = category; }
  }
  const event = results[winner];

  finderStep.textContent = "Your event";
  finderTitle.textContent = event.name;
  finderBack.hidden = true;
  finderBody.innerHTML =
    '<p>This one looks like a great match for you.</p>' +
    '<a class="button" href="register.html?event=' + event.id + '">Register for this event</a>' +
    '<p><button class="link-button" id="retake">Retake the questions</button></p>';
  document.getElementById("retake").addEventListener("click", openFinder);
}

function openFinder() {
  currentQuestion = 0;
  picks = [];
  showQuestion();
  finder.hidden = false;
}

function closeFinder() { finder.hidden = true; }

document.getElementById("openFinder").addEventListener("click", openFinder);
document.getElementById("finderClose").addEventListener("click", closeFinder);
finderBack.addEventListener("click", function () { currentQuestion--; showQuestion(); });

// Close with the Escape key, or by clicking the dark area around the box
document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeFinder(); } });
finder.addEventListener("click", function (e) { if (e.target === finder) { closeFinder(); } });
