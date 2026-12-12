(function () {
  "use strict";

  var math = window.PharmMath;
  if (!math) {
    return;
  }

  var elements = {
    filter: document.getElementById("mathFilter"),
    counter: document.getElementById("mathCounter"),
    category: document.getElementById("mathCategory"),
    prompt: document.getElementById("mathPrompt"),
    hint: document.getElementById("mathHint"),
    input: document.getElementById("mathAnswer"),
    form: document.getElementById("mathForm"),
    check: document.getElementById("checkBtn"),
    next: document.getElementById("nextBtn"),
    shuffle: document.getElementById("shuffleBtn"),
    reset: document.getElementById("resetBtn"),
    feedback: document.getElementById("mathFeedback"),
    score: document.getElementById("mathScore"),
    attempted: document.getElementById("mathAttempted"),
    progress: document.getElementById("mathProgress"),
    unitHint: document.getElementById("answerUnit")
  };

  var state = {
    filter: "all",
    order: [],
    index: 0,
    answered: false,
    attempted: 0,
    correct: 0
  };

  function buildOrder() {
    var questions = math.getQuestions(state.filter);
    state.order = questions.map(function (question) {
      return question.id;
    });
    state.index = 0;
    state.answered = false;
  }

  function currentQuestion() {
    return math.getQuestionById(state.order[state.index]);
  }

  function updateProgress() {
    var total = state.order.length;
    elements.counter.textContent = total === 0 ? "No questions" : "Question " + (state.index + 1) + " of " + total;
    elements.score.textContent = state.attempted === 0 ? "0%" : Math.round((state.correct / state.attempted) * 100) + "%";
    elements.attempted.textContent = state.attempted + " checked";
    var percent = state.attempted === 0 ? 0 : Math.round((state.correct / state.attempted) * 100);
    elements.progress.style.width = percent + "%";
    elements.progress.setAttribute("aria-valuenow", String(percent));
    elements.progress.parentElement.setAttribute("aria-label", percent + " percent correct this session");
  }

  function clearFeedback() {
    elements.feedback.className = "feedback";
    elements.feedback.textContent = "Check your setup before you answer. Write the units.";
  }

  function render() {
    var question = currentQuestion();
    if (!question) {
      elements.prompt.textContent = "No questions in this view.";
      elements.hint.textContent = "";
      elements.input.value = "";
      elements.input.disabled = true;
      elements.check.disabled = true;
      elements.next.disabled = true;
      updateProgress();
      return;
    }
    elements.input.disabled = false;
    elements.check.disabled = false;
    elements.next.disabled = false;
    elements.category.textContent = categoryLabel(question.category);
    elements.prompt.textContent = question.prompt;
    elements.hint.textContent = "Hint: " + question.hint;
    elements.unitHint.textContent = "Answer unit: " + question.unit;
    elements.input.value = "";
    state.answered = false;
    clearFeedback();
    updateProgress();
  }

  function categoryLabel(id) {
    for (var i = 0; i < math.categories.length; i += 1) {
      if (math.categories[i].id === id) {
        return math.categories[i].label;
      }
    }
    return id;
  }

  function showSteps(question) {
    var list = document.createElement("ol");
    question.steps.forEach(function (step) {
      var item = document.createElement("li");
      item.textContent = step;
      list.appendChild(item);
    });
    return list;
  }

  function check() {
    if (state.answered) {
      return;
    }
    var question = currentQuestion();
    if (!question) {
      return;
    }
    var parsed = math.parseNumeric(elements.input.value);
    if (!Number.isFinite(parsed)) {
      elements.feedback.className = "feedback incorrect";
      elements.feedback.textContent = "";
      var missingHeading = document.createElement("h3");
      missingHeading.textContent = "Enter a number";
      elements.feedback.appendChild(missingHeading);
      var missing = document.createElement("p");
      missing.textContent = "Use digits, a decimal point, and an optional unit. For example: 42 or 0.05. Then check again.";
      elements.feedback.appendChild(missing);
      elements.input.focus();
      return;
    }
    var result = math.checkAnswer(question, elements.input.value);
    state.answered = true;
    state.attempted += 1;
    if (result.correct) {
      state.correct += 1;
    }
    elements.feedback.className = "feedback " + (result.correct ? "correct" : "incorrect");
    elements.feedback.textContent = "";
    var heading = document.createElement("h3");
    heading.textContent = result.correct ? "Correct" : "Not yet";
    elements.feedback.appendChild(heading);
    var message = document.createElement("p");
    if (result.correct) {
      message.textContent = "The answer is " + question.answer + " " + question.unit + ". Check the units and the reason below.";
    } else {
      message.textContent = "The expected answer is " + question.answer + " " + question.unit + ". Compare your setup with the steps below.";
    }
    elements.feedback.appendChild(message);
    var stepsHeading = document.createElement("p");
    stepsHeading.innerHTML = "<strong>Worked steps</strong>";
    elements.feedback.appendChild(stepsHeading);
    elements.feedback.appendChild(showSteps(question));
    elements.check.disabled = true;
    updateProgress();
  }

  function nextQuestion() {
    if (state.order.length === 0) {
      return;
    }
    state.index = (state.index + 1) % state.order.length;
    render();
  }

  function filtered() {
    state.filter = elements.filter.value;
    buildOrder();
    render();
  }

  function shuffleQuestions() {
    if (state.order.length === 0) {
      return;
    }
    state.order = math.shuffle(state.order);
    state.index = 0;
    render();
  }

  function resetSession() {
    state.attempted = 0;
    state.correct = 0;
    buildOrder();
    render();
  }

  math.categories.forEach(function (category) {
    var option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.label;
    elements.filter.appendChild(option);
  });

  elements.form.addEventListener("submit", function (event) {
    event.preventDefault();
    check();
  });

  elements.next.addEventListener("click", nextQuestion);
  elements.shuffle.addEventListener("click", shuffleQuestions);
  elements.reset.addEventListener("click", resetSession);
  elements.filter.addEventListener("change", filtered);

  buildOrder();
  render();
})();
