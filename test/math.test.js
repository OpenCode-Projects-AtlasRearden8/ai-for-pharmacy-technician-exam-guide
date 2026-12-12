"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const math = require("../site/js/math-core.js");

const expected = {
  "ds-01": 90 / 3,
  "ds-02": (10 * 100) / 25,
  "ds-03": 180 / 2,
  "qty-01": 2 * 5 * 4 * 10,
  "qty-02": (1.5 + 1) * 30,
  "qty-03": 5 * 3 * 14,
  "conc-01": 375 / (250 / 5),
  "conc-02": (2 * 1000) / 100,
  "dil-01": (5 * 1000) / 20,
  "dil-02": (1 * 1000) / 1000,
  "dil-03": (10 / 50) * 500,
  "dil-04": 200,
  "ratio-01": (1 / 2000) * 100,
  "iv-01": Math.round(((1000 / (8 * 60)) * 20)),
  "iv-02": 500 / 4,
  "iv-03": Math.round((75 * 15) / 60),
  "conv-01": 165 / 2.2,
  "conv-02": ((98.6 - 32) * 5) / 9,
  "conv-03": 0.25 * 1000,
  "biz-01": 40 * 1.25,
  "biz-02": 80 * 0.7,
  "biz-03": Math.round(((78 - 60) / 78) * 100)
};

test("math data has unique IDs and complete fields", () => {
  assert.ok(math.questions.length >= 20);
  const ids = new Set();
  const categoryIds = new Set(math.categories.map((category) => category.id));
  const counts = {};
  for (const question of math.questions) {
    assert.ok(!ids.has(question.id), `duplicate question id: ${question.id}`);
    ids.add(question.id);
    assert.ok(categoryIds.has(question.category), `${question.id} has an unknown category`);
    counts[question.category] = (counts[question.category] || 0) + 1;
    assert.equal(typeof question.prompt, "string");
    assert.ok(question.prompt.length > 20);
    assert.equal(typeof question.answer, "number");
    assert.ok(Number.isFinite(question.answer));
    assert.equal(typeof question.unit, "string");
    assert.ok(question.unit.length > 0);
    assert.equal(typeof question.hint, "string");
    assert.ok(question.hint.length > 5);
    assert.ok(Array.isArray(question.steps));
    assert.ok(question.steps.length >= 1);
    for (const step of question.steps) {
      assert.equal(typeof step, "string");
      assert.ok(step.length > 5);
    }
    assert.equal(typeof question.tolerance, "number");
  }
  for (const category of math.categories) {
    assert.ok(counts[category.id] >= 2, `${category.label} needs at least two questions`);
  }
});

test("every math answer matches an independent calculation", () => {
  const ids = new Set(math.questions.map((question) => question.id));
  assert.deepEqual([...ids].sort(), Object.keys(expected).sort());
  for (const question of math.questions) {
    assert.ok(Object.prototype.hasOwnProperty.call(expected, question.id), `no expected value for ${question.id}`);
    const difference = Math.abs(question.answer - expected[question.id]);
    assert.ok(
      difference <= 0.01,
      `${question.id}: answer ${question.answer} does not match independent calculation ${expected[question.id]}`
    );
  }
});

test("checkAnswer accepts correct values with formatting", () => {
  const days = math.getQuestionById("ds-01");
  assert.equal(math.checkAnswer(days, "30").correct, true);
  assert.equal(math.checkAnswer(days, " 30 ").correct, true);
  const dollars = math.getQuestionById("biz-01");
  assert.equal(math.checkAnswer(dollars, "$50").correct, true);
  assert.equal(math.checkAnswer(dollars, "50.00").correct, true);
  const ratio = math.getQuestionById("ratio-01");
  assert.equal(math.checkAnswer(ratio, "0.05%").correct, true);
});

test("checkAnswer rejects wrong, blank, and non-numeric values", () => {
  const days = math.getQuestionById("ds-01");
  assert.equal(math.checkAnswer(days, "31").correct, false);
  assert.equal(math.checkAnswer(days, "").correct, false);
  assert.equal(math.checkAnswer(days, "not a number").correct, false);
  assert.equal(math.checkAnswer(days, null).correct, false);
});

test("rounding tolerance is applied for drip rates", () => {
  const drip = math.getQuestionById("iv-01");
  assert.equal(math.checkAnswer(drip, "42").correct, true);
  assert.equal(math.checkAnswer(drip, "41.67").correct, true);
  assert.equal(math.checkAnswer(drip, "40").correct, false);
});

test("filtering and shuffling preserve the question set", () => {
  const iv = math.getQuestions("iv-rate");
  assert.ok(iv.length >= 3);
  assert.ok(iv.every((question) => question.category === "iv-rate"));
  const all = math.getQuestions("all");
  assert.equal(all.length, math.questions.length);
  const shuffled = math.shuffle(math.questions.map((question) => question.id));
  assert.equal(shuffled.length, math.questions.length);
  assert.deepEqual(shuffled.slice().sort(), math.questions.map((question) => question.id).sort());
});

test("parseNumeric handles common study formatting", () => {
  assert.equal(math.parseNumeric("1,000"), 1000);
  assert.equal(math.parseNumeric("$42.50"), 42.5);
  assert.equal(math.parseNumeric("0.05%"), 0.05);
  assert.equal(math.parseNumeric(" 7.5 "), 7.5);
  assert.equal(math.parseNumeric("42 gtt/min"), 42);
  assert.equal(math.parseNumeric("75 kg"), 75);
  assert.ok(Number.isNaN(math.parseNumeric("")));
  assert.ok(Number.isNaN(math.parseNumeric("abc")));
});
