"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const flashcards = require("../site/js/flashcards-data.js");

test("flashcard deck is complete and has unique IDs", () => {
  assert.ok(flashcards.cards.length >= 40, "expected a substantial starter deck");
  assert.ok(flashcards.systems.length >= 6);
  const ids = new Set();
  const systemSet = new Set(flashcards.systems);
  for (const card of flashcards.cards) {
    assert.ok(!ids.has(card.id), `duplicate card id: ${card.id}`);
    ids.add(card.id);
    assert.ok(systemSet.has(card.system), `${card.id} has an unknown system: ${card.system}`);
    for (const field of ["className", "examples", "use", "point", "monitoring"]) {
      assert.equal(typeof card[field], "string", `${card.id} is missing ${field}`);
      assert.ok(card[field].trim().length > 5, `${card.id} has an empty ${field}`);
    }
  }
});

test("every system has enough cards for a useful filter", () => {
  for (const system of flashcards.systems) {
    const cards = flashcards.getCards(system);
    assert.ok(cards.length >= 2, `${system} needs at least two cards`);
    assert.ok(cards.every((card) => card.system === system));
  }
});

test("filtering all returns the whole deck", () => {
  assert.equal(flashcards.getCards("all").length, flashcards.cards.length);
  assert.equal(flashcards.getCards().length, flashcards.cards.length);
});

test("cards do not contain patient-specific dosing instructions", () => {
  for (const card of flashcards.cards) {
    const text = `${card.point} ${card.monitoring}`;
    assert.doesNotMatch(text, /\b\d+(\.\d+)?\s?(mg|mcg|mL|units?)\b/i, `${card.id} contains a dose-like amount`);
    assert.doesNotMatch(text, /take \d/i, `${card.id} sounds like a dosing instruction`);
  }
});

test("core classes are represented", () => {
  const names = flashcards.cards.map((card) => `${card.className} ${card.examples}`).join(" ").toLowerCase();
  for (const term of ["statin", "ace inhibitor", "metformin", "insulin", "ssri", "opioid", "penicillin", "albuterol"]) {
    assert.ok(names.includes(term), `missing core class: ${term}`);
  }
});
