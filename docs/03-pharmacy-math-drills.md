# Pharmacy Math Drills: Setup, Worked Answers, and Calm Checks

Pharmacy math is not a talent. It is a set of small, repeatable habits: read the order, write the units, choose a method, cancel, calculate, and check whether the answer makes sense. Technicians who struggle with math are usually not bad at arithmetic. They are trying to hold too many steps in their head after a ten-hour shift.

This guide teaches those habits for retail pharmacy technician exam practice. It is education only. It is not medical advice, and it is not a dosing reference for real patients. Always follow your employer's policies, the prescriber's order, and a pharmacist's direction. Exam rounding rules and calculator policies can change, so confirm the current candidate guide from PTCB at [ptcb.org](https://www.ptcb.org) or the NHA ExCPT at [nhanow.com](https://www.nhanow.com).

The companion pages are [the after-shift schedule](01-study-schedule-with-ai.md), [the practice-question guide](02-practice-questions-and-blueprints.md), [the drug-class flashcards](04-drug-class-flashcards.md), [the mock-exam and tracker guide](05-mock-exam-and-trackers.md), and [the source-verification guide](06-verify-answers-and-sources.md). Interactive practice lives at [the math drills page](../site/math-drills.html); a printable worksheet lives at [the printables page](../site/printables.html).

## Start with a five-line setup

Before you calculate anything, write five lines:

1. **Given:** what the order or label tells you, with units.
2. **Find:** what the question asks for, with the unit you expect.
3. **Convert:** any units that do not match.
4. **Set up:** a proportion, a dimensional-analysis string, or a formula.
5. **Check:** does the size, unit, and direction of the answer make sense?

This takes twenty seconds and prevents most errors. On a busy day, it feels slow. On an exam, it is faster than redoing a problem three times.

### The unit rule

Write units next to every number. If the units do not cancel to the unit you want, the setup is wrong. This is the single most useful habit in pharmacy math. You can often catch a wrong answer before you multiply because the units are upside down.

Example: you want milliliters, you have milligrams per milliliter, and you have a dose in milligrams. The milligrams should cancel, leaving milliliters:

```text
dose (mg) × volume (mL) / amount (mg) = volume (mL)
```

If your setup leaves mg/mL × mg, the units are wrong. Stop and fix the setup.

### The estimate rule

Estimate before you calculate. If a suspension is 250 mg per 5 mL and the dose is 375 mg, the answer should be more than 5 mL but less than 10 mL. If your calculator says 75 mL, the decimal is wrong. Estimation catches factor-of-ten errors, which are common and costly.

### The rounding rule

Do not round in the middle of a calculation. Carry the full value until the end, then round according to the exam's instructions or the label's measurable unit. Common conventions:

- Drops: round to the nearest whole drop.
- Tablets: do not split unless the prescription and product allow it; many exam questions expect whole units.
- Milliliters: follow the question's requested precision; often to the nearest tenth or whole milliliter.
- Days supply: usually a whole number of days, but payer rules can differ.
- Money: round to the nearest cent at the end.

When the exam gives a rounding instruction, it wins. When it does not, choose the measurable unit and state your assumption in practice. Do not round a raw calculation and then round again.

## The core conversions

Memorize the common equivalences, but keep a reference card until they are automatic.

| Conversion | Equivalent |
| --- | --- |
| 1 kg | 1,000 g |
| 1 g | 1,000 mg |
| 1 mg | 1,000 mcg |
| 1 L | 1,000 mL |
| 1 tsp | 5 mL |
| 1 tbsp | 15 mL |
| 1 fl oz | 30 mL |
| 1 cup | 240 mL |
| 1 kg | 2.2 lb (approximate) |
| 1 lb | 454 g (approximate) |
| 1 inch | 2.54 cm |
| 1 oz (weight) | 28.35 g |

Note that a fluid ounce measures volume and an ounce measures weight. They are not interchangeable. The abbreviation "oz" can mean either depending on context. Read the unit, not the habit.

### Temperature

```text
°F to °C: (°F − 32) × 5/9
°C to °F: (°C × 9/5) + 32
```

### Percentage strength

- Percent weight/volume (% w/v): grams per 100 mL.
- Percent weight/weight (% w/w): grams per 100 g.
- Percent volume/volume (% v/v): milliliters per 100 mL.

A 2% cream contains 2 g of drug per 100 g of cream, which is the same as 20 mg per gram. A 0.9% sodium chloride solution contains 0.9 g per 100 mL, which is 9 mg per mL.

### Ratio strength

A 1:1000 ratio means 1 g per 1000 mL (for a liquid) or 1 g per 1000 g (for a solid). Convert to a percentage by remembering that percent is per 100:

- 1:100 = 1%
- 1:200 = 0.5%
- 1:1000 = 0.1%
- 1:2000 = 0.05%
- 1:5000 = 0.02%
- 1:10,000 = 0.01%

## Method 1: Ratio and proportion

Use ratio and proportion when the relationship is simple and the units already match or can be matched in one step.

```text
known amount / known volume = desired amount / desired volume
```

Example: a label says 250 mg per 5 mL. How many milliliters contain 375 mg?

```text
250 mg / 5 mL = 375 mg / x mL
250x = 1,875
x = 7.5 mL
```

Check: 375 mg is 1.5 times 250 mg, so the volume should be 1.5 times 5 mL, which is 7.5 mL. The estimate and the calculation agree.

## Method 2: Dimensional analysis

Dimensional analysis is a chain of fractions arranged so unwanted units cancel. It is especially useful when several conversions are needed.

Example: order 0.5 g; stock is 250 mg per 5 mL. How many milliliters?

```text
0.5 g × (1,000 mg / 1 g) × (5 mL / 250 mg)
= 0.5 × 1,000 × 5 / 250
= 10 mL
```

The grams cancel, the milligrams cancel, and milliliters remain. If you get lost, write the units first and fill in the numbers second.

## Days supply

Days supply answers "how long will this quantity last at the prescribed use?"

```text
days supply = total quantity dispensed / quantity used per day
```

### Tablets and capsules

Example: 90 tablets, 1 tablet by mouth three times daily.

```text
3 tablets/day
90 ÷ 3 = 30 days
```

### Liquids

Example: 2 teaspoons four times daily for 10 days. How many milliliters should be dispensed?

```text
2 tsp = 10 mL per dose
10 mL × 4 doses/day = 40 mL/day
40 mL/day × 10 days = 400 mL
```

If the pharmacy stocks 200 mL bottles, the dispensed quantity is 400 mL, which is two bottles. The exam may ask for milliliters or bottles; read the question.

### Injectables and insulin

Example: a 10 mL vial of U-100 insulin contains 100 units per mL. How many days will it last at 25 units per day?

```text
10 mL × 100 units/mL = 1,000 units
1,000 ÷ 25 = 40 days
```

In real practice, storage limits, expiration dates, and payer rules can shorten the billed days supply. For exam questions, follow the question's assumptions; for work, follow policy and label instructions.

### Eye drops

Drops per milliliter is an estimate that varies by bottle and technique. Exam questions often state the assumption, such as 20 drops per mL. Use the stated number, count both eyes if the order says both, and round down for a whole-day supply only if the question or policy requires it.

Example: 5 mL bottle, 1 drop in each eye twice daily, 20 drops/mL.

```text
20 drops/mL × 5 mL = 100 drops
1 drop × 2 eyes × 2 times/day = 4 drops/day
100 ÷ 4 = 25 days
```

Do not treat this as a real-world guarantee. It is a calculation exercise. Real counseling and administration technique matter.

## Quantity to dispense

```text
quantity = amount per dose × doses per day × days
```

Example: 1.5 tablets by mouth every morning and 1 tablet by mouth every evening for 30 days.

```text
1.5 + 1 = 2.5 tablets/day
2.5 × 30 = 75 tablets
```

Example: 1 teaspoon three times daily for 14 days.

```text
1 tsp = 5 mL
5 mL × 3 × 14 = 210 mL
```

Watch for orders that specify "days" versus "doses." A 10-day order with four doses per day needs 40 doses, not 10.

## Concentration and dilution

### Finding the amount of drug

```text
amount of drug = concentration × volume
```

Example: how many grams of drug are in 250 mL of a 15% solution?

```text
15% = 15 g / 100 mL
15 g / 100 mL × 250 mL = 37.5 g
```

### Dilution formula

```text
C1 × V1 = C2 × V2
```

Where C1 and V1 are the starting concentration and volume, and C2 and V2 are the final concentration and volume.

Example: how much 20% solution is needed to make 1 L of 5% solution?

```text
20% × V1 = 5% × 1,000 mL
V1 = (5 × 1,000) / 20 = 250 mL
```

Measure 250 mL of the 20% solution and add enough diluent to reach 1,000 mL total. The amount of diluent is 750 mL, but the final volume is what matters. A common mistake is adding 1,000 mL of diluent to 250 mL of stock, which makes 1,250 mL and the wrong concentration.

### Ratio strength to percentage

Example: express 1:5000 as a percentage.

```text
1 g / 5,000 mL = 0.0002 g / mL
0.0002 g/mL × 100 mL = 0.02 g / 100 mL = 0.02%
```

## Alligation

Alligation is a way to mix two strengths to get a desired strength. It looks strange the first time and becomes mechanical with practice.

### The alligation alternate grid

1. Write the two starting strengths in a column.
2. Write the desired strength in the middle.
3. Subtract diagonally, using absolute values.
4. The results are the parts of each starting strength.
5. Scale the parts to the total amount you need.

Example: mix 70% and 20% to make 30%.

```text
70%        10 parts of 70%
      30%
20%        40 parts of 20%
```

The parts come from:

```text
70 − 30 = 40 → 40 parts of the 20% strength
30 − 20 = 10 → 10 parts of the 70% strength
```

So the ratio is 10 parts of 70% to 40 parts of 20%, which simplifies to 1:4.

Example: how much of each to make 500 mL of 30%?

```text
total parts = 10 + 40 = 50
70%: 10/50 × 500 mL = 100 mL
20%: 40/50 × 500 mL = 400 mL
```

Check the amount of drug:

```text
0.70 × 100 = 70 g
0.20 × 400 = 80 g
total = 150 g in 500 mL = 30%
```

The check confirms the answer. Always check alligation with the drug amount if you have time.

### Another alligation example

Mix 50% and 10% to make 20%.

```text
50%        10 parts of 50%
      20%
10%        30 parts of 10%
```

The ratio is 10:30, or 1:3. To make 400 mL:

```text
total parts = 40
50%: 10/40 × 400 = 100 mL
10%: 30/40 × 400 = 300 mL
check: 0.50 × 100 + 0.10 × 300 = 50 + 30 = 80 g in 400 mL = 20%
```

## IV flow rates

### Milliliters per hour

```text
mL/h = total volume (mL) / total time (h)
```

Example: 500 mL over 4 hours.

```text
500 ÷ 4 = 125 mL/h
```

### Drops per minute

```text
gtt/min = (mL/h × drop factor) / 60
```

or

```text
gtt/min = (total mL × drop factor) / total minutes
```

Example: 1,000 mL over 8 hours with a 20 gtt/mL set.

```text
1,000 mL / 480 min = 2.0833 mL/min
2.0833 × 20 = 41.67 → 42 gtt/min
```

Using the hourly method:

```text
1,000 ÷ 8 = 125 mL/h
125 × 20 / 60 = 41.67 → 42 gtt/min
```

Example: 75 mL/h with a 15 gtt/mL set.

```text
75 × 15 / 60 = 18.75 → 19 gtt/min
```

Drops are rounded to a whole number because you cannot count a fraction of a drop. Confirm the exam's rounding instruction if one is given.

### Infusion time

```text
time (h) = volume (mL) / rate (mL/h)
```

Example: 250 mL at 50 mL/h.

```text
250 ÷ 50 = 5 h
```

## Weight-based calculations

```text
daily dose = dose per kg per day × weight in kg
dose per administration = daily dose / number of doses per day
```

Example: 15 mg/kg/day divided into two doses for a 20 kg patient.

```text
15 × 20 = 300 mg/day
300 ÷ 2 = 150 mg per dose
```

Example: convert 165 lb to kg.

```text
165 ÷ 2.2 = 75 kg
```

Use the conversion factor the question provides. If the question gives 1 kg = 2.2 lb, use 2.2. If it asks for a more precise conversion, use 2.20462 and follow the rounding instruction.

## Business math for retail

### Markup on cost

```text
selling price = cost × (1 + markup rate)
markup amount = selling price − cost
```

Example: cost $40, 25% markup on cost.

```text
40 × 1.25 = $50
gross profit = $10
```

### Gross margin

```text
gross margin = (selling price − cost) / selling price × 100
```

For the same example:

```text
(50 − 40) / 50 × 100 = 20%
```

Markup and margin are not the same. A 25% markup on cost produces a 20% gross margin. Read the question carefully.

### Discounts

```text
sale price = original price × (1 − discount rate)
discount amount = original price × discount rate
```

Example: 30% off $80.

```text
80 × 0.70 = $56
discount = $24
```

### AWP and acquisition cost

If a question gives an average wholesale price (AWP) and a discount, the acquisition cost is:

```text
cost = AWP × (1 − discount rate)
```

Example: AWP $100, 15% discount.

```text
cost = 100 × 0.85 = $85
```

If the reimbursement is $95 and the acquisition cost is $85, the gross profit is $10 before other costs. Do not add the dispensing fee twice; read what the reimbursement includes.

## Ten calm checks

Use these after any calculation:

1. **Unit check:** do the units cancel to what the question asks for?
2. **Size check:** is the answer plausible for the dosage form?
3. **Direction check:** if the dose is larger than the stock amount, should the volume be larger?
4. **Factor-of-ten check:** is the decimal in the right place?
5. **Conversion check:** did you convert grams to milligrams correctly?
6. **Time check:** are you using hours or minutes consistently?
7. **Both-eyes check:** does the order apply to one eye or both?
8. **Days check:** did you multiply by days as well as doses per day?
9. **Rounding check:** did you round only at the end, to the right unit?
10. **Reverse check:** plug the answer back into the original relationship.

If two checks disagree, trust the slower method and find the discrepancy. Speed is not a virtue if the answer is wrong.

## Twenty worked examples

Cover the answers and try each one first. Then read the setup, not just the number.

**1. Days supply.** 120 tablets, 1 tablet twice daily.

```text
2 tablets/day; 120 ÷ 2 = 60 days
```

**2. Quantity to dispense.** 2 teaspoons three times daily for 10 days.

```text
2 tsp = 10 mL; 10 × 3 × 10 = 300 mL
```

**3. Suspension volume.** 250 mg/5 mL; dose 375 mg.

```text
375/250 × 5 = 7.5 mL
```

**4. Weight-based dose.** 15 mg/kg/day divided twice daily; 20 kg.

```text
15 × 20 = 300 mg/day; 300 ÷ 2 = 150 mg/dose
```

**5. IV drip rate.** 1,000 mL over 8 h; 20 gtt/mL.

```text
1,000 ÷ 480 = 2.0833 mL/min; × 20 = 41.67 → 42 gtt/min
```

**6. Pump rate.** 500 mL over 4 h.

```text
500 ÷ 4 = 125 mL/h
```

**7. Ratio strength volume.** 1:1000 solution; dose 0.5 mg.

```text
1:1000 = 1 mg/mL; 0.5 mg ÷ 1 mg/mL = 0.5 mL
```

**8. Ratio to percent.** 1:5000.

```text
1 g/5,000 mL = 0.02 g/100 mL = 0.02%
```

**9. Alligation ratio.** 70% and 20% to make 30%.

```text
10 parts 70% : 40 parts 20% = 1:4
```

**10. Alligation volume.** 500 mL of 30% from 70% and 20%.

```text
100 mL of 70% + 400 mL of 20%
```

**11. Dilution.** Make 1 L of 5% from 20%.

```text
20% × V1 = 5% × 1,000; V1 = 250 mL; add diluent to 1,000 mL
```

**12. Markup.** Cost $40; 25% markup on cost.

```text
40 × 1.25 = $50; profit $10
```

**13. Discount.** $80 with 30% off.

```text
80 × 0.70 = $56
```

**14. Percentage strength.** 2% cream in mg per gram.

```text
2 g/100 g = 2,000 mg/100 g = 20 mg/g
```

**15. Temperature.** 98.6°F to °C.

```text
(98.6 − 32) × 5/9 = 37°C
```

**16. Temperature.** 39°C to °F.

```text
39 × 9/5 + 32 = 102.2°F
```

**17. Weight conversion.** 165 lb to kg.

```text
165 ÷ 2.2 = 75 kg
```

**18. Insulin days supply.** 10 mL U-100; 25 units/day.

```text
10 × 100 = 1,000 units; 1,000 ÷ 25 = 40 days
```

**19. Tablet quantity.** 1.5 tablets every evening plus 1 tablet every morning for 30 days.

```text
2.5/day × 30 = 75 tablets
```

**20. Reconstitution.** 500 mg vial brought to 10 mL; dose 250 mg.

```text
500 mg/10 mL = 50 mg/mL; 250 ÷ 50 = 5 mL
```

Reconstitution questions usually assume the final volume after adding diluent. Real labels may have displacement volume instructions. Read the label, and for the exam follow the question's stated assumption.

## Practice set: fifteen questions

Try these without looking at the answers. Write your setup even if you can do the arithmetic in your head.

1. 180 tablets, 1 tablet twice daily. Days supply?
2. 1 teaspoon three times daily for 14 days. Milliliters to dispense?
3. 125 mg/5 mL suspension; dose 200 mg. Volume?
4. 1,000 mL over 6 hours; 15 gtt/mL. Drops per minute?
5. Express 1:2000 as a percentage.
6. Mix 50% and 10% to make 20%. Ratio of 50% to 10%?
7. How much of 25% and 5% to make 400 mL of 15%?
8. Cost $60 with a 30% markup on cost. Selling price and gross margin?
9. Convert 90 kg to pounds using 1 kg = 2.2 lb.
10. Convert 102°F to °C.
11. 10 mL U-100 vial at 30 units/day. Days supply?
12. 1.5 tablets twice daily for 30 days. Quantity?
13. 250 mL over 45 minutes. Milliliters per hour?
14. 0.25 g equals how many milligrams?
15. 500 mcg equals how many milligrams?

### Answers and setups

1. 180 ÷ 2 = **90 days**.
2. 5 mL × 3 × 14 = **210 mL**.
3. 200/125 × 5 = **8 mL**.
4. 1,000 ÷ 360 = 2.7778; × 15 = 41.67 → **42 gtt/min**.
5. **0.05%**.
6. 10 parts 50% to 30 parts 10%, which simplifies to **1:3**. Check: 100 mL of 50% plus 300 mL of 10% gives 80 g in 400 mL, or 20%.
7. The ratio is 1:1, so **200 mL of 25% and 200 mL of 5%**. Check: 50 + 10 = 60 g in 400 mL = 15%.
8. 60 × 1.30 = **$78**; gross margin = (78 − 60)/78 × 100 = **23.1%** (about 23%).
9. 90 × 2.2 = **198 lb**.
10. (102 − 32) × 5/9 = 70 × 5/9 = **38.9°C**.
11. 1,000 ÷ 30 = 33.33 → **about 33 days** as a calculation; real-world billing may be limited by storage and payer rules.
12. 1.5 × 2 = 3/day; × 30 = **90 tablets**.
13. 250 ÷ 45 × 60 = **333.3 mL/h**.
14. 0.25 × 1,000 = **250 mg**.
15. 500 ÷ 1,000 = **0.5 mg**.

If you missed a question, do not just read the answer. Write the error category and redo a similar question tomorrow. The review protocol in [the practice-question guide](02-practice-questions-and-blueprints.md) explains how.

## Math anxiety and test-day pacing

Math anxiety is real, and it gets worse when you try to do everything mentally. Give yourself permission to write. Scrap paper is not a crutch; it is a professional tool.

A calm sequence for a math question:

1. Read the question twice. The second time, underline the units.
2. Write the five-line setup.
3. Estimate the answer.
4. Calculate with units.
5. Check with a second method or a reverse calculation.
6. Choose the answer and move on.

If you get stuck, mark the question and come back. Do not spend five minutes on one item and then rush the rest. A blank or rushed answer on easy questions costs more than a hard question you skip temporarily.

Practice timing only after your accuracy is stable. First learn the method, then learn the pace. The exam tests both, but they are separate skills.

## Using AI for math practice

AI can generate practice problems and check your setup. It can also make arithmetic mistakes, use the wrong rounding rule, or invent a formula. Treat it as a study partner who needs supervision.

### Prompt: check my setup, not just my answer

```text
I am practicing pharmacy technician math. Here is a problem in my own words: [problem]. Here is my setup: [write every step and unit]. Here is my answer: [answer].

Do not just give me the answer. Check:
1. Are my units set up correctly?
2. Did I convert units correctly?
3. Did I round at the right time?
4. Is my answer plausible in size?
5. What is the most likely mistake if I am wrong?

Then show a second way to solve it and tell me which official source or label detail I should use to verify the assumption. Do not give patient-specific dosing advice.
```

### Prompt: generate a short mixed drill

```text
Create 6 original pharmacy technician math practice problems at beginner level: 2 days supply, 2 concentration or dilution, 1 IV rate, and 1 business math. Use realistic but fictional prescriptions. Do not copy any exam question. For each, show the setup, the answer, and a one-line check. State any rounding assumption. Keep all examples educational, not patient-specific advice.
```

Then verify each problem yourself. If the AI's explanation and answer disagree, trust your setup and a calculator, not the prose.

### Prompt: explain a method without doing the work for me

```text
Explain alligation in plain English as if I have never seen it. Use a simple 70% and 20% to 30% example. Then give me one practice problem and wait for my answer. Do not give me the answer until I show my setup. If my setup is wrong, point to the unit or subtraction error, not just the final number.
```

The "wait for my answer" instruction turns a lecture into retrieval practice.

## A one-page math checklist

- [ ] Read the order twice and underline units.
- [ ] Write Given, Find, Convert, Set up, Check.
- [ ] Write units next to every number.
- [ ] Estimate before calculating.
- [ ] Do not round until the end.
- [ ] Check the answer's size and direction.
- [ ] Reverse-check when possible.
- [ ] For dilutions, add diluent to the final volume, not to the stock volume.
- [ ] For alligation, check the final drug amount.
- [ ] For days supply, check doses per day and days.
- [ ] For IV rates, check hours versus minutes.
- [ ] For business math, check markup versus margin.
- [ ] For every miss, write trap, rule, check, and source.
- [ ] Redo a similar problem in 1, 3, and 7 days.
- [ ] Confirm current exam calculator and rounding policies.

## The bottom line

Pharmacy math becomes manageable when you stop trying to do it in your head. Write the units, use a repeatable setup, estimate, calculate, and check. Practice a small number of mixed problems often, review your errors by category, and verify assumptions against the exam's current instructions.

You do not need to be fast first. You need to be reliable first. Speed follows accuracy, and accuracy follows a calm, written method.

Next: [Drug-class flashcards that build recall](04-drug-class-flashcards.md).
