# Status

## What was built

A complete beginner study manual and static companion site for retail pharmacy technicians preparing for PTCB or ExCPT exams after long shifts. The scope stays deliberately small: six focused Markdown guides, a printable tracker pack, and two local-first interactive practice tools.

### Manual

- `docs/01-study-schedule-with-ai.md` — eight-week after-shift schedule, session templates, AI scheduling prompts, shift-pattern adaptations, shame-free reset, four-week emergency plan.
- `docs/02-practice-questions-and-blueprints.md` — five-step practice cycle, right/wrong/guess grid, blueprint mapping, error taxonomy, ten original practice questions with answers and reasons, AI question-writing guardrails.
- `docs/03-pharmacy-math-drills.md` — five-line setup, conversions, ratio/proportion, dimensional analysis, days supply, quantity, concentration, dilution, alligation, IV rates, weight-based and business math, twenty worked examples, fifteen-question practice set with answers.
- `docs/04-drug-class-flashcards.md` — card anatomy, retrieval and spacing routine, high-yield class map, drug-name clues, common confusions, four-week class plan, sample quiz.
- `docs/05-mock-exam-and-trackers.md` — mock-exam plans for eight-week and four-week schedules, exam-like conditions, scoring without false prophecy, 90-minute review, trackers, confidence log.
- `docs/06-verify-answers-and-sources.md` — source hierarchy, claim classification, official blueprint checks, drug/law/math verification, AI verification, red flags, source log.
- `docs/README.md` — manual index, study path, safety notes, local links.

Four guides exceed 3,000 words each. All local Markdown links resolve.

### Static site

- `site/index.html` — home, study path, eight-week overview, tool links, disclaimers, credit.
- `site/study-schedule.html` — schedule guide with the ten-minute minimum, eight-week table, shift adaptations, AI prompt.
- `site/practice.html` — practice cycle, blueprint mapping, error notes, AI prompt, review protocol.
- `site/math-drills.html` — interactive 22-question math drill with topic filter, hints, worked steps, session accuracy, and original questions.
- `site/flashcards.html` — interactive 48-card drug-class deck with body-system filter, flip, got-it/review marks, local-only progress, shuffle, and reset.
- `site/printables.html` — twelve-week progress tracker, session log, mock exam log, confidence log, source log, exam-day checklist, blank drug-class cards.
- `site/verify.html` — source hierarchy, claim types, verification walkthroughs, AI prompt, red flags, source log.
- `site/css/style.css` — responsive warm visual design, accessible focus states, print styles.
- `site/js/` — vanilla JavaScript with no accounts, tracking, external requests, or build step.

### Tests and project files

- `test/content.test.js` — quality gate, license, README Usage, guide word counts, local link and anchor resolution, required pages/tools, official-source links, unfinished-content markers, education-only language.
- `test/math.test.js` — unique IDs, data completeness, independent recalculation of all 22 answers, answer parsing, tolerance, filtering, shuffling.
- `test/flashcards.test.js` — unique IDs, valid systems, required fields, per-system coverage, no patient-specific dosing instructions, core-class coverage.
- `idea.md`, `README.md`, `LICENSE`, `package.json`, `.gitignore`.

## How to run it

From the project folder:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/site/`.

Or use:

```bash
npm start
```

Run the automated checks:

```bash
npm test
```

Run the test runner directly:

```bash
node --test test/*.test.js
```

There is no build step and no dependency install. Node.js 18+ is sufficient; verification used Node.js 20.

## Verification results

- `npm test`: 23 tests passed, 0 failed, offline.
- `node --test test/*.test.js`: same 23 passing tests.
- Local-link checks: all Markdown and site links and site anchors resolve.
- Word-count checks: all four core guides exceed 3,000 words.
- Content checks: required copyright line, README Usage commands, license, education disclaimers, no unfinished-content markers, no CI workflow files.
- Math checks: all 22 answers matched independently calculated values, including rounding for drip rates and margin.
- Flashcard checks: 48 unique cards across 7 systems, complete fields, core classes represented.
- Runtime checks: `python3 -m http.server` served every page and asset with HTTP 200.
- Browser checks: headless Chrome loaded the site and ran the interactive tools. Math checking, invalid-input handling, topic filtering, flashcard flipping, got-it/review marking, local-storage persistence after reload, filter changes, and progress reset all passed.
- Responsive checks: desktop and mobile screenshots rendered the home page cleanly; the navigation wraps on narrow screens.
- Print check: Chrome produced a multi-page letter-size PDF from the printables page with each sheet starting on a new page.

## Known gaps

- This project is education only. It is not medical advice, legal advice, a dosing reference, a statement of any state's scope of practice, or a guarantee of passing.
- It is not affiliated with or endorsed by PTCB, NHA, or any employer.
- It does not reproduce the official content outline or any exam question bank. Readers must download the current blueprint and candidate guide from PTCB or NHA and confirm all exam rules.
- Drug facts and legal rules change. Every drug-class card and claim must be checked against a current reference and, for patient care, a pharmacist.
- The site stores flashcard progress only in the browser's local storage on one device. There is no account, sync, export, or spaced-repetition algorithm.
- The interactive tools were tested in headless Chrome. Firefox and Safari were not separately tested, and no formal accessibility audit or screen-reader session was performed. Semantic markup, labels, focus states, and print styles are included, but a dedicated audit would be a useful next step.
- All content is in English. Exam candidates in languages other than English are not addressed.
- The printable schedule is a template, not personalized medical, educational, or accommodation advice. Users should adapt it to their own exam date and circumstances.
- No remote repository was created, nothing was pushed, and nothing was published.
