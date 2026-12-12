# Status

## What was built

A complete beginner study manual and static companion site for retail pharmacy technicians preparing for PTCB or ExCPT exams after long shifts. The project stays deliberately small: six focused Markdown guides, a printable tracker pack, and three local-first practice tools.

### Manual

- `docs/01-study-schedule-with-ai.md` — eight-week after-shift schedule, session templates, AI scheduling prompts, shift-pattern adaptations, a twenty-minute audit for people starting from phone apps and borrowed notes, shame-free reset, and a four-week emergency plan.
- `docs/02-practice-questions-and-blueprints.md` — five-step practice cycle, right/wrong/guess grid, blueprint mapping, error taxonomy, ten original practice questions with answers and reasons, and AI question-writing guardrails.
- `docs/03-pharmacy-math-drills.md` — five-line setup, conversions, ratio/proportion, dimensional analysis, days supply, quantity, concentration, dilution, alligation, IV rates, weight-based and business math, twenty worked examples, and a fifteen-question practice set with answers.
- `docs/04-drug-class-flashcards.md` — card anatomy, retrieval and spacing routine, high-yield class map, drug-name clues, common confusions, four-week class plan, and a sample quiz.
- `docs/05-mock-exam-and-trackers.md` — mock-exam plans for eight-week and four-week schedules, exam-like conditions, scoring without false prophecy, 90-minute review, trackers, and confidence log.
- `docs/06-verify-answers-and-sources.md` — source hierarchy, claim classification, official blueprint checks, a blueprint coverage audit, drug/law/math verification, AI verification, red flags, and source log.
- `docs/README.md` — manual index, study path, companion-site links, safety notes, and local links.

Four guides exceed 3,000 words each. All local Markdown links resolve.

### Static site

- `site/index.html` — home, study path, eight-week overview, tool links, disclaimers, and LLC credit.
- `site/study-schedule.html` — schedule guide with the ten-minute minimum, eight-week table, shift adaptations, app/borrowed-note starting plan, and AI prompt.
- `site/practice.html` — practice cycle, confidence grid, eight original mixed practice questions with hidden answers, blueprint mapping, error notes, AI prompt, and review protocol.
- `site/math-drills.html` — interactive 22-question math drill with topic filter, hints, worked steps, session accuracy, and original questions.
- `site/flashcards.html` — interactive 48-card drug-class deck with body-system filter, flip, got-it/review marks, local-only progress, shuffle, and reset.
- `site/printables.html` — twelve-week progress tracker, session log, mock exam log, confidence log, blueprint coverage audit, source log, exam-day checklist, and blank drug-class cards.
- `site/verify.html` — source hierarchy, claim types, verification walkthroughs, AI prompt, red flags, and source log.
- `site/css/style.css` — responsive warm visual design, accessible focus states, expandable practice cards, and print styles.
- `site/js/` — vanilla JavaScript with no accounts, tracking, external requests, or build step.
- `site/favicon.svg` — local favicon so the site loads without a missing-resource request.

### Tests and project files

- `test/content.test.js` — quality gate, license, README Usage, guide word counts, local link and anchor resolution, required pages/tools, app/borrowed-note onboarding, local-first behavior, official-source links, unfinished-content markers, education-only language, and the flashcard label regression check.
- `test/math.test.js` — unique IDs, data completeness, independent recalculation of all 22 answers, answer parsing, tolerance, filtering, and shuffling.
- `test/flashcards.test.js` — unique IDs, valid systems, required fields, per-system coverage, no patient-specific dosing instructions, and core-class coverage.
- `idea.md`, `README.md`, `LICENSE`, `package.json`, and `.gitignore`.

### Review changes in this pass

- Added the twenty-minute source audit for readers moving away from phone apps and borrowed notes, plus a short site version.
- Added eight mixed practice questions to the practice page.
- Added a printable blueprint coverage audit and linked it from the practice and verification pages.
- Fixed a flashcard UI bug that repeated the "Monitoring or caution" label.
- Added a local favicon and a regression test for site resource requests.
- Expanded the tests from 23 to 26 and improved the README quick start, rationale, run instructions, and scope notes.

## How to run it

From the project root:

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

There is no build step and no dependency install. Node.js 18+ is sufficient for the tests; verification used Node.js 20. The local server uses Python 3.

## Verification results

- `npm test`: 26 tests passed, 0 failed, offline.
- `node --test test/*.test.js`: the same 26 passing tests.
- Local-link checks: all Markdown and site links and site anchors resolve.
- Word-count checks: all four core guides exceed 3,000 words; `docs/01-study-schedule-with-ai.md` is now about 5,400 words.
- Content checks: required copyright line, README Usage commands, license, education disclaimers, no unfinished-content markers, no CI workflow files, and no remote runtime dependencies.
- Math checks: all 22 answers matched independently calculated values, including rounding for drip rates and margin.
- Flashcard checks: 48 unique cards across 7 systems, complete fields, core classes represented, and no duplicate monitoring label.
- HTTP checks: every page, stylesheet, script, manual file, license, and favicon returned HTTP 200 from the local server.
- Browser checks: headless Chrome loaded all seven site pages with no console errors. Math checking, invalid-input handling, topic filtering, flashcard flipping, got-it marking, local-storage persistence, practice answer expansion, and the blueprint audit all worked.
- Responsive checks: desktop and narrow mobile screenshots rendered the updated practice page cleanly; the navigation wraps at phone width.
- Print check: Chrome produced a ten-page letter-size PDF from the printables page, with each sheet starting on a new page.
- Git checks: no co-author trailers, no `.github/workflows` files, no secrets or personal data added.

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
