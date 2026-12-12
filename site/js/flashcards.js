(function () {
  "use strict";

  var data = window.PharmFlashcards;
  if (!data) {
    return;
  }

  var STORAGE_GOT = "pharmTechFlashGot";
  var STORAGE_REVIEW = "pharmTechFlashReview";

  var elements = {
    filter: document.getElementById("systemFilter"),
    cardClass: document.getElementById("cardClass"),
    cardExamples: document.getElementById("cardExamples"),
    cardUse: document.getElementById("cardUse"),
    cardPoint: document.getElementById("cardPoint"),
    cardMonitoring: document.getElementById("cardMonitoring"),
    answer: document.getElementById("cardAnswer"),
    counter: document.getElementById("cardCounter"),
    progress: document.getElementById("cardProgress"),
    gotCount: document.getElementById("gotCount"),
    reviewCount: document.getElementById("reviewCount"),
    status: document.getElementById("cardStatus"),
    flip: document.getElementById("flipBtn"),
    got: document.getElementById("gotBtn"),
    review: document.getElementById("reviewBtn"),
    next: document.getElementById("nextBtn"),
    shuffle: document.getElementById("shuffleBtn"),
    reset: document.getElementById("resetBtn")
  };

  var state = {
    filter: "all",
    order: [],
    index: 0,
    flipped: false,
    got: loadSet(STORAGE_GOT),
    review: loadSet(STORAGE_REVIEW)
  };

  function loadSet(key) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) {
        return {};
      }
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return {};
      }
      var set = {};
      parsed.forEach(function (id) {
        set[id] = true;
      });
      return set;
    } catch (error) {
      return {};
    }
  }

  function saveSet(key, set) {
    try {
      window.localStorage.setItem(key, JSON.stringify(Object.keys(set)));
    } catch (error) {
      elements.status.textContent = "Your browser could not save progress. The deck still works for this session.";
    }
  }

  function currentDeck() {
    return data.getCards(state.filter);
  }

  function buildOrder(cards) {
    state.order = cards.map(function (card) {
      return card.id;
    });
    state.index = 0;
    state.flipped = false;
  }

  function currentCard() {
    var id = state.order[state.index];
    for (var i = 0; i < data.cards.length; i += 1) {
      if (data.cards[i].id === id) {
        return data.cards[i];
      }
    }
    return null;
  }

  function updateCounts() {
    var total = state.order.length;
    elements.counter.textContent = total === 0 ? "No cards in this view" : "Card " + (state.index + 1) + " of " + total;
    var reviewed = 0;
    var got = 0;
    var review = 0;
    state.order.forEach(function (id) {
      if (state.got[id]) {
        got += 1;
      }
      if (state.review[id]) {
        review += 1;
      }
      if (state.got[id] || state.review[id]) {
        reviewed += 1;
      }
    });
    elements.gotCount.textContent = String(got);
    elements.reviewCount.textContent = String(review);
    var percent = total === 0 ? 0 : Math.round((reviewed / total) * 100);
    elements.progress.style.width = percent + "%";
    elements.progress.setAttribute("aria-valuenow", String(percent));
    elements.progress.parentElement.setAttribute("aria-label", percent + " percent of this deck marked");
  }

  function render() {
    var card = currentCard();
    if (!card) {
      elements.cardClass.textContent = "No cards";
      elements.cardExamples.textContent = "";
      elements.cardUse.textContent = "";
      elements.cardPoint.textContent = "";
      elements.cardMonitoring.textContent = "";
      elements.answer.classList.add("hidden");
      elements.flip.disabled = true;
      elements.got.disabled = true;
      elements.review.disabled = true;
      elements.next.disabled = true;
      updateCounts();
      return;
    }

    elements.flip.disabled = false;
    elements.got.disabled = false;
    elements.review.disabled = false;
    elements.next.disabled = false;
    elements.cardClass.textContent = card.className;
    elements.cardExamples.textContent = "Examples: " + card.examples;
    elements.cardUse.textContent = "Common use category: " + card.use;
    elements.cardPoint.textContent = card.point;
    elements.cardMonitoring.textContent = "Monitoring or caution: " + card.monitoring;
    elements.answer.classList.toggle("hidden", !state.flipped);
    elements.flip.textContent = state.flipped ? "Hide answer" : "Show answer";
    updateCounts();
  }

  function nextCard(keepMessage) {
    if (state.order.length === 0) {
      return;
    }
    state.index = (state.index + 1) % state.order.length;
    state.flipped = false;
    if (!keepMessage) {
      elements.status.textContent = "";
    }
    render();
  }

  function mark(kind) {
    var card = currentCard();
    if (!card) {
      return;
    }
    if (kind === "got") {
      state.got[card.id] = true;
      delete state.review[card.id];
      saveSet(STORAGE_GOT, state.got);
      saveSet(STORAGE_REVIEW, state.review);
      elements.status.textContent = "Marked as got it. Keep going.";
    } else {
      state.review[card.id] = true;
      delete state.got[card.id];
      saveSet(STORAGE_GOT, state.got);
      saveSet(STORAGE_REVIEW, state.review);
      elements.status.textContent = "Marked for review. That is useful information, not a failure.";
    }
    updateCounts();
    nextCard(true);
  }

  function filtered() {
    state.filter = elements.filter.value;
    var cards = currentDeck();
    buildOrder(cards);
    elements.status.textContent = "";
    render();
  }

  function shuffleDeck() {
    var ids = state.order.slice();
    for (var i = ids.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var temporary = ids[i];
      ids[i] = ids[j];
      ids[j] = temporary;
    }
    state.order = ids;
    state.index = 0;
    state.flipped = false;
    elements.status.textContent = "Deck shuffled.";
    render();
  }

  function resetDeck() {
    state.got = {};
    state.review = {};
    saveSet(STORAGE_GOT, state.got);
    saveSet(STORAGE_REVIEW, state.review);
    state.flipped = false;
    elements.status.textContent = "Progress cleared for this browser. The cards are not changed.";
    render();
  }

  data.systems.forEach(function (system) {
    var option = document.createElement("option");
    option.value = system;
    option.textContent = system;
    elements.filter.appendChild(option);
  });

  elements.flip.addEventListener("click", function () {
    state.flipped = !state.flipped;
    render();
  });

  elements.got.addEventListener("click", function () {
    mark("got");
  });

  elements.review.addEventListener("click", function () {
    mark("review");
  });

  elements.next.addEventListener("click", function () {
    nextCard();
  });

  elements.shuffle.addEventListener("click", shuffleDeck);
  elements.reset.addEventListener("click", resetDeck);
  elements.filter.addEventListener("change", filtered);

  buildOrder(currentDeck());
  render();
})();
