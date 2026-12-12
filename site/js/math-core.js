(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.PharmMath = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var categories = [
    { id: "days-supply", label: "Days supply" },
    { id: "quantity", label: "Quantity to dispense" },
    { id: "concentration", label: "Concentration" },
    { id: "dilution", label: "Dilution and alligation" },
    { id: "iv-rate", label: "IV rates" },
    { id: "conversion", label: "Conversions" },
    { id: "business", label: "Business math" }
  ];

  var questions = [
    {
      id: "ds-01",
      category: "days-supply",
      prompt: "A prescription is written for 90 tablets, 1 tablet by mouth three times daily. What is the days supply?",
      answer: 30,
      unit: "days",
      tolerance: 0.01,
      hint: "Find the number of tablets used per day first.",
      steps: [
        "1 tablet three times daily = 3 tablets per day.",
        "90 tablets ÷ 3 tablets per day = 30 days."
      ]
    },
    {
      id: "ds-02",
      category: "days-supply",
      prompt: "A 10 mL vial of U-100 insulin contains 100 units per mL. If the prescribed dose is 25 units per day, what is the calculated days supply?",
      answer: 40,
      unit: "days",
      tolerance: 0.01,
      hint: "Find the total units in the vial, then divide by the daily units.",
      steps: [
        "10 mL × 100 units/mL = 1,000 units in the vial.",
        "1,000 units ÷ 25 units per day = 40 days.",
        "For real billing, storage limits and payer rules can shorten the days supply."
      ]
    },
    {
      id: "ds-03",
      category: "days-supply",
      prompt: "A prescription is written for 180 tablets, 1 tablet by mouth twice daily. What is the days supply?",
      answer: 90,
      unit: "days",
      tolerance: 0.01,
      hint: "Two tablets are used each day.",
      steps: [
        "1 tablet twice daily = 2 tablets per day.",
        "180 ÷ 2 = 90 days."
      ]
    },
    {
      id: "qty-01",
      category: "quantity",
      prompt: "Order: 2 teaspoons by mouth four times daily for 10 days. How many milliliters should be dispensed?",
      answer: 400,
      unit: "mL",
      tolerance: 0.01,
      hint: "1 teaspoon = 5 mL. Find mL per dose, then per day, then for 10 days.",
      steps: [
        "2 teaspoons = 10 mL per dose.",
        "10 mL × 4 doses per day = 40 mL per day.",
        "40 mL per day × 10 days = 400 mL."
      ]
    },
    {
      id: "qty-02",
      category: "quantity",
      prompt: "Order: 1.5 tablets by mouth every morning and 1 tablet by mouth every evening for 30 days. How many tablets should be dispensed?",
      answer: 75,
      unit: "tablets",
      tolerance: 0.01,
      hint: "Add the morning and evening amounts, then multiply by 30.",
      steps: [
        "1.5 + 1 = 2.5 tablets per day.",
        "2.5 × 30 = 75 tablets."
      ]
    },
    {
      id: "qty-03",
      category: "quantity",
      prompt: "Order: 1 teaspoon by mouth three times daily for 14 days. How many milliliters should be dispensed?",
      answer: 210,
      unit: "mL",
      tolerance: 0.01,
      hint: "1 teaspoon = 5 mL.",
      steps: [
        "1 teaspoon = 5 mL per dose.",
        "5 mL × 3 doses per day = 15 mL per day.",
        "15 mL × 14 days = 210 mL."
      ]
    },
    {
      id: "conc-01",
      category: "concentration",
      prompt: "How many milliliters of a 250 mg/5 mL suspension contain 375 mg?",
      answer: 7.5,
      unit: "mL",
      tolerance: 0.01,
      hint: "Set up 250 mg / 5 mL = 375 mg / x mL.",
      steps: [
        "250 mg / 5 mL = 375 mg / x mL.",
        "250x = 1,875.",
        "x = 7.5 mL.",
        "Check: 375 mg is 1.5 times 250 mg, so the volume is 1.5 × 5 mL = 7.5 mL."
      ]
    },
    {
      id: "conc-02",
      category: "concentration",
      prompt: "A 2% cream contains how many milligrams of drug per gram? Enter the number only.",
      answer: 20,
      unit: "mg/g",
      tolerance: 0.01,
      hint: "2% means 2 g per 100 g. Convert grams to milligrams.",
      steps: [
        "2% w/w = 2 g per 100 g.",
        "2 g = 2,000 mg, so there are 2,000 mg per 100 g.",
        "2,000 mg ÷ 100 g = 20 mg per gram."
      ]
    },
    {
      id: "dil-01",
      category: "dilution",
      prompt: "How many milliliters of a 20% solution are needed to make 1,000 mL of a 5% solution?",
      answer: 250,
      unit: "mL",
      tolerance: 0.01,
      hint: "Use C1 × V1 = C2 × V2.",
      steps: [
        "C1 × V1 = C2 × V2.",
        "20% × V1 = 5% × 1,000 mL.",
        "V1 = (5 × 1,000) ÷ 20 = 250 mL.",
        "Add diluent to reach 1,000 mL total, not 1,000 mL of diluent."
      ]
    },
    {
      id: "dil-02",
      category: "dilution",
      prompt: "A 1:1000 solution contains how many milligrams per milliliter? Enter the number only.",
      answer: 1,
      unit: "mg/mL",
      tolerance: 0.01,
      hint: "1:1000 means 1 g per 1,000 mL.",
      steps: [
        "1:1000 = 1 g per 1,000 mL.",
        "1 g = 1,000 mg.",
        "1,000 mg ÷ 1,000 mL = 1 mg/mL."
      ]
    },
    {
      id: "dil-03",
      category: "dilution",
      prompt: "How many milliliters of the 70% solution are needed to make 500 mL of a 30% solution using 70% and 20% solutions?",
      answer: 100,
      unit: "mL",
      tolerance: 0.01,
      hint: "Use alligation: the parts of 70% are 30 − 20 = 10; total parts are 10 + 40 = 50.",
      steps: [
        "Alligation parts: 70% gives 30 − 20 = 10 parts; 20% gives 70 − 30 = 40 parts.",
        "Total parts = 10 + 40 = 50.",
        "70% volume = (10 ÷ 50) × 500 mL = 100 mL.",
        "Check: 0.70 × 100 + 0.20 × 400 = 70 + 80 = 150 g in 500 mL = 30%."
      ]
    },
    {
      id: "dil-04",
      category: "dilution",
      prompt: "How many milliliters of a 25% solution are needed to make 400 mL of a 15% solution using 25% and 5% solutions?",
      answer: 200,
      unit: "mL",
      tolerance: 0.01,
      hint: "The alligation parts are 10 parts of 25% and 10 parts of 5%, a 1:1 ratio.",
      steps: [
        "Alligation parts: 25% gives 15 − 5 = 10 parts; 5% gives 25 − 15 = 10 parts.",
        "The ratio is 1:1, so each solution supplies half of the 400 mL.",
        "25% volume = 200 mL; 5% volume = 200 mL.",
        "Check: 0.25 × 200 + 0.05 × 200 = 50 + 10 = 60 g in 400 mL = 15%."
      ]
    },
    {
      id: "ratio-01",
      category: "dilution",
      prompt: "Express 1:2000 as a percentage. Enter the number without the percent sign.",
      answer: 0.05,
      unit: "%",
      tolerance: 0.001,
      hint: "Convert to grams per 100 mL.",
      steps: [
        "1:2000 = 1 g per 2,000 mL.",
        "1 g ÷ 2,000 mL = 0.0005 g/mL.",
        "0.0005 g/mL × 100 mL = 0.05 g per 100 mL = 0.05%."
      ]
    },
    {
      id: "iv-01",
      category: "iv-rate",
      prompt: "An IV is ordered at 1,000 mL over 8 hours with a 20 gtt/mL set. What is the drip rate in drops per minute? Round to the nearest whole drop.",
      answer: 42,
      unit: "gtt/min",
      tolerance: 0.5,
      hint: "Convert hours to minutes, find mL/min, then multiply by the drop factor.",
      steps: [
        "8 hours = 480 minutes.",
        "1,000 mL ÷ 480 min = 2.0833 mL/min.",
        "2.0833 mL/min × 20 gtt/mL = 41.67 gtt/min.",
        "Round to the nearest whole drop: 42 gtt/min."
      ]
    },
    {
      id: "iv-02",
      category: "iv-rate",
      prompt: "An IV is ordered at 500 mL over 4 hours. What is the pump rate in milliliters per hour?",
      answer: 125,
      unit: "mL/h",
      tolerance: 0.01,
      hint: "Divide the volume by the time in hours.",
      steps: [
        "500 mL ÷ 4 hours = 125 mL/h."
      ]
    },
    {
      id: "iv-03",
      category: "iv-rate",
      prompt: "An IV is running at 75 mL/h with a 15 gtt/mL set. What is the drip rate in drops per minute? Round to the nearest whole drop.",
      answer: 19,
      unit: "gtt/min",
      tolerance: 0.5,
      hint: "Use (mL/h × drop factor) ÷ 60.",
      steps: [
        "(75 mL/h × 15 gtt/mL) ÷ 60 min/h = 1,125 ÷ 60 = 18.75 gtt/min.",
        "Round to the nearest whole drop: 19 gtt/min."
      ]
    },
    {
      id: "conv-01",
      category: "conversion",
      prompt: "Convert 165 lb to kg using 1 kg = 2.2 lb. Round to the nearest whole number.",
      answer: 75,
      unit: "kg",
      tolerance: 0.01,
      hint: "Divide pounds by 2.2.",
      steps: [
        "165 lb ÷ 2.2 lb/kg = 75 kg."
      ]
    },
    {
      id: "conv-02",
      category: "conversion",
      prompt: "Convert 98.6°F to °C. Enter the number only.",
      answer: 37,
      unit: "°C",
      tolerance: 0.05,
      hint: "Use (°F − 32) × 5/9.",
      steps: [
        "(98.6 − 32) × 5/9 = 66.6 × 5/9 = 37°C."
      ]
    },
    {
      id: "conv-03",
      category: "conversion",
      prompt: "Convert 0.25 g to milligrams. Enter the number only.",
      answer: 250,
      unit: "mg",
      tolerance: 0.01,
      hint: "1 g = 1,000 mg.",
      steps: [
        "0.25 g × 1,000 mg/g = 250 mg."
      ]
    },
    {
      id: "biz-01",
      category: "business",
      prompt: "A product costs $40. What is the selling price with a 25% markup on cost? Enter the number only.",
      answer: 50,
      unit: "dollars",
      tolerance: 0.01,
      hint: "Selling price = cost × (1 + markup rate).",
      steps: [
        "Selling price = $40 × 1.25 = $50.",
        "The markup amount is $10."
      ]
    },
    {
      id: "biz-02",
      category: "business",
      prompt: "A product regularly sells for $80 and is marked 30% off. What is the sale price? Enter the number only.",
      answer: 56,
      unit: "dollars",
      tolerance: 0.01,
      hint: "Sale price = original × (1 − discount rate).",
      steps: [
        "Sale price = $80 × (1 − 0.30) = $80 × 0.70 = $56.",
        "The discount is $24."
      ]
    },
    {
      id: "biz-03",
      category: "business",
      prompt: "A product costs $60 and sells for $78. What is the gross margin percentage? Round to the nearest whole percent. Enter the number without the percent sign.",
      answer: 23,
      unit: "%",
      tolerance: 0.5,
      hint: "Gross margin = (selling price − cost) ÷ selling price × 100.",
      steps: [
        "Gross profit = $78 − $60 = $18.",
        "Gross margin = $18 ÷ $78 × 100 = 23.08%.",
        "Rounded to the nearest whole percent: 23%."
      ]
    }
  ];

  function parseNumeric(value) {
    if (typeof value === "number") {
      return value;
    }
    if (typeof value !== "string") {
      return NaN;
    }
    var cleaned = value.replace(/,/g, "");
    var match = cleaned.match(/-?\d+(?:\.\d+)?/);
    if (!match) {
      return NaN;
    }
    var number = Number(match[0]);
    return Number.isFinite(number) ? number : NaN;
  }

  function checkAnswer(question, value) {
    if (!question || typeof question.answer !== "number") {
      return { correct: false, expected: null, difference: null };
    }
    var parsed = parseNumeric(value);
    if (!Number.isFinite(parsed)) {
      return { correct: false, expected: question.answer, difference: null };
    }
    var tolerance = typeof question.tolerance === "number" ? question.tolerance : 0.01;
    var difference = Math.abs(parsed - question.answer);
    return {
      correct: difference <= tolerance,
      expected: question.answer,
      difference: difference
    };
  }

  function getCategories() {
    return categories.map(function (category) {
      return { id: category.id, label: category.label };
    });
  }

  function getQuestions(categoryId) {
    if (!categoryId || categoryId === "all") {
      return questions.slice();
    }
    return questions.filter(function (question) {
      return question.category === categoryId;
    });
  }

  function getQuestionById(id) {
    for (var i = 0; i < questions.length; i += 1) {
      if (questions[i].id === id) {
        return questions[i];
      }
    }
    return null;
  }

  function shuffle(items) {
    var copy = items.slice();
    for (var i = copy.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var temporary = copy[i];
      copy[i] = copy[j];
      copy[j] = temporary;
    }
    return copy;
  }

  return {
    categories: categories,
    questions: questions,
    parseNumeric: parseNumeric,
    checkAnswer: checkAnswer,
    getCategories: getCategories,
    getQuestions: getQuestions,
    getQuestionById: getQuestionById,
    shuffle: shuffle
  };
});
