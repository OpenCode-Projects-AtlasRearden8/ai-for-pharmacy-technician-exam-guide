# After-Shift Pharmacy Technician Study Guide

A free, plain-English study manual for retail pharmacy technicians preparing for the PTCB or ExCPT exam after long shifts. It is built for short sessions, low energy, and real life: an eight-week schedule, original practice questions, pharmacy math with worked answers, drug-class flashcards, a mock-exam plan, printable trackers, and a source-verification method.

Built by **Asdale Dynamics, LLC** (Indiana) for beginner-friendly, local-first education.

> **Education only.** This project is not medical advice, legal advice, or a guarantee of any exam result. Always confirm current exam rules with the official certifying body and take patient-care questions to a pharmacist. Never put patient information in a study tool.

## What is inside

| Path | What it is |
| --- | --- |
| `docs/` | The full Markdown manual. Four substantial guides plus a mock-exam guide, a verification guide, and an index. |
| `site/` | A static website with the same study path, interactive math drills, flashcards, and printable trackers. |
| `test/` | Offline automated checks for links, word counts, content markers, math answers, and flashcard integrity. |
| `idea.md` | The quality-gate note that explains the problem and the build decision. |
| `LICENSE` | MIT License. |

### The guides

1. [The After-Shift Study Schedule](docs/01-study-schedule-with-ai.md) — an eight-week plan, session templates, AI scheduling prompts, and a shame-free reset.
2. [Practice Questions That Actually Teach You Something](docs/02-practice-questions-and-blueprints.md) — the predict-commit-check-sort-return cycle, blueprint mapping, and AI question-writing guardrails.
3. [Pharmacy Math Drills](docs/03-pharmacy-math-drills.md) — setup methods, twenty worked examples, a fifteen-question practice set, and calm checks.
4. [Drug-Class Flashcards](docs/04-drug-class-flashcards.md) — card anatomy, a high-yield class map, common confusions, and a four-week plan.
5. [Mock Exams, Trackers, and Confidence Logs](docs/05-mock-exam-and-trackers.md) — mock plans, review protocol, progress tracking, and confidence logging.
6. [Verifying Answers Against Official Blueprints and Employer Training](docs/06-verify-answers-and-sources.md) — source hierarchy, claim types, AI verification, and red flags.

The manual index is at [docs/README.md](docs/README.md).

## Who it is for

New and returning retail pharmacy technicians studying for certification after full shifts, especially people using phone apps, borrowed notes, and fragmented breaks. It is also for coworkers and mentors who want a calm, structured way to help. No prior teaching experience is needed.

## Usage

No build step is required. The website is static HTML, CSS, and vanilla JavaScript. Tests use only Node.js built-ins and run offline.

### 1. Run the website locally

From this folder, start a small local server so the site can reach the Markdown manual and license file:

```bash
cd ai-for-pharmacy-technician-exam-guide
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/site/
```

If port 8000 is busy, choose another port:

```bash
python3 -m http.server 8001
```

Then open `http://localhost:8001/site/`.

You can also use the npm shortcut:

```bash
npm start
```

The same `http://localhost:8000/site/` address applies. Stop the server with `Ctrl+C`.

### 2. Run the automated checks

```bash
npm test
```

Or run the test runner directly:

```bash
node --test test/*.test.js
```

The checks verify that the required guides have at least 3,000 words each, all local links resolve, the required copyright line and Usage section are present, there are no unfinished-content markers, every math answer matches an independent calculation, and the flashcard deck is complete. All tests run offline.

### 3. Read the Markdown guides directly

Open `docs/README.md` in any Markdown reader, or read the files in `docs/` as plain text. Local links between the guides are relative, so they work when the folder is kept together.

### 4. Print the trackers

Open `http://localhost:8000/site/printables.html` and use your browser's print function. The page includes a twelve-week progress tracker, session log, mock exam log, confidence log, source log, exam-day checklist, and blank drug-class cards. Print only the sheets you need.

## Study path

1. Read the schedule guide and choose a ten-minute minimum session.
2. Take a short diagnostic and make a one-page blueprint sheet.
3. Practice the written math setup with the drills.
4. Build a small, interleaved flashcard deck.
5. Plan one mock exam and start the trackers.
6. Verify claims against the current official source before you rely on them.

The site follows the same order, starting at `site/index.html`.

## Safety and scope

- This is education only, not medical or legal advice.
- It is not a pharmacology textbook, a dosing reference, or a statement of any state's scope of practice.
- It does not reproduce exam questions or question banks.
- It is not affiliated with or endorsed by PTCB, NHA, or any employer.
- Drug facts and exam rules change. Verify with a current reference and the official certifying body.
- For patient care, ask a pharmacist. For workplace policy, ask your employer or compliance team.
- Do not put patient information, prescription details, coworker names, or confidential employer documents into an AI tool or a shared study file.

## Official sources to verify

- PTCB: [ptcb.org](https://www.ptcb.org)
- NHA ExCPT: [nhanow.com](https://www.nhanow.com)

This project deliberately does not copy or claim to reproduce the current blueprint. Download the current content outline and candidate guide yourself.

## Project notes

- **Local-first:** the site has no accounts, analytics, external fonts, tracking scripts, or network calls. Flashcard progress is stored only in your browser's local storage.
- **No secrets:** no API keys, credentials, or personal data belong in this repository.
- **Testing:** the test suite is designed to run with Node.js 18 or newer. The project was verified with Node.js 20.
- **Accessibility:** semantic headings, a skip link, labeled form controls, visible focus styles, and print styles are included.
- **License:** MIT. See [LICENSE](LICENSE).

## Copyright

Copyright (c) 2026 Asdale Dynamics, LLC.

Released under the MIT License. See [LICENSE](LICENSE).
