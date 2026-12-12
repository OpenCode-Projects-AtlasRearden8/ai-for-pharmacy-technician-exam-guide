"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function stripFencedCode(text) {
  return text.replace(/```[\s\S]*?```/g, "");
}

function extractMarkdownLinks(text) {
  const links = [];
  const pattern = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let match = pattern.exec(text);
  while (match) {
    links.push(match[1]);
    match = pattern.exec(text);
  }
  return links;
}

function extractHtmlLinks(text) {
  const links = [];
  const pattern = /(?:href|src)\s*=\s*["']([^"']+)["']/gi;
  let match = pattern.exec(text);
  while (match) {
    links.push(match[1]);
    match = pattern.exec(text);
  }
  return links;
}

function isExternal(target) {
  return /^(https?:|mailto:|tel:|data:|javascript:)/i.test(target);
}

function localTarget(target) {
  const withoutQuery = target.split("?")[0];
  const hashIndex = withoutQuery.indexOf("#");
  if (hashIndex === -1) {
    return { filePart: withoutQuery, anchor: "" };
  }
  return {
    filePart: withoutQuery.slice(0, hashIndex),
    anchor: withoutQuery.slice(hashIndex + 1)
  };
}

function assertLocalLinks(file, links) {
  const directory = path.dirname(path.join(root, file));
  let checked = 0;
  for (const link of links) {
    if (!link || link.startsWith("#") || isExternal(link)) {
      continue;
    }
    const target = localTarget(link);
    let filePart = target.filePart;
    if (filePart === "") {
      filePart = path.basename(file);
    }
    let decoded = filePart;
    try {
      decoded = decodeURIComponent(filePart);
    } catch (error) {
      // Keep the original string when a link is not valid percent-encoding.
    }
    const resolved = path.resolve(directory, decoded);
    assert.ok(
      fs.existsSync(resolved),
      `${file}: local link target does not exist: ${link} (resolved to ${resolved})`
    );
    checked += 1;

    if (target.anchor && /\.html?$/i.test(resolved)) {
      const html = fs.readFileSync(resolved, "utf8");
      const escaped = target.anchor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const idPattern = new RegExp(`id\\s*=\\s*["']${escaped}["']`);
      assert.match(
        html,
        idPattern,
        `${file}: anchor does not exist in ${link}: #${target.anchor}`
      );
    }
  }
  return checked;
}

test("idea.md clears the quality gate with a specific build verdict", () => {
  assert.ok(exists("idea.md"), "idea.md must exist");
  const idea = read("idea.md").trim();
  const lines = idea.split(/\r?\n/).map((line) => line.trim());
  const labels = ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:"];
  let position = 0;
  for (const label of labels) {
    while (position < lines.length && !lines[position].startsWith(label)) {
      position += 1;
    }
    assert.ok(position < lines.length, `idea.md is missing the label ${label}`);
    const value = lines[position].slice(label.length).trim();
    assert.ok(value.length >= 50, `${label} needs a specific, non-generic answer`);
    assert.ok(!/^(n\/a|none|tbd|todo)$/i.test(value), `${label} cannot be filler`);
    position += 1;
  }
  assert.equal(lines[lines.length - 1], "VERDICT: BUILD");
  assert.match(idea, /Pocket Prep/i);
  assert.match(idea, /PTCB/i);
});

test("LICENSE is MIT with the required copyright line", () => {
  const license = read("LICENSE");
  assert.match(license, /^MIT License$/m);
  assert.match(license, /^Copyright \(c\) 2026 Asdale Dynamics, LLC$/m);
  assert.match(license, /Permission is hereby granted, free of charge/i);
  assert.match(license, /THE SOFTWARE IS PROVIDED "AS IS"/);
});

test("README has a usable Usage section and credits the LLC", () => {
  const readme = read("README.md");
  const usageIndex = readme.indexOf("## Usage");
  assert.ok(usageIndex >= 0, "README.md must have a Usage section");
  const nextHeading = readme.indexOf("\n## ", usageIndex + 1);
  const usage = readme.slice(usageIndex, nextHeading === -1 ? undefined : nextHeading);
  assert.match(usage, /```/);
  assert.match(usage, /npm test/);
  assert.match(usage, /python3 -m http\.server/);
  assert.match(usage, /node --test/);
  assert.match(readme, /Asdale Dynamics, LLC/);
  assert.match(readme, /Copyright \(c\) 2026 Asdale Dynamics, LLC/);
});

test("no CI workflow files are present", () => {
  assert.equal(exists(".github/workflows"), false);
  assert.equal(exists(".github"), false);
});

test("at least three guides are substantive (3000+ words)", () => {
  const guideFiles = fs
    .readdirSync(path.join(root, "docs"))
    .filter((name) => name.endsWith(".md") && name !== "README.md");
  const substantive = guideFiles.filter((name) => wordCount(read(path.join("docs", name))) >= 3000);
  assert.ok(
    substantive.length >= 3,
    `expected at least 3 guides with 3000+ words; found ${substantive.length}: ${substantive.join(", ")}`
  );
  for (const name of ["01-study-schedule-with-ai.md", "02-practice-questions-and-blueprints.md", "03-pharmacy-math-drills.md", "04-drug-class-flashcards.md"]) {
    assert.ok(
      wordCount(read(path.join("docs", name))) >= 3000,
      `${name} should have at least 3000 words`
    );
  }
});

test("all local links in the Markdown manual resolve", () => {
  const markdownFiles = ["README.md", "docs/README.md"];
  for (const name of fs.readdirSync(path.join(root, "docs"))) {
    if (name.endsWith(".md")) {
      markdownFiles.push(path.join("docs", name));
    }
  }
  let checked = 0;
  for (const file of markdownFiles) {
    const text = stripFencedCode(read(file));
    checked += assertLocalLinks(file, extractMarkdownLinks(text));
  }
  assert.ok(checked >= 10, "expected several local Markdown links to be checked");
});

test("all local links and anchors in the static site resolve", () => {
  const htmlFiles = fs
    .readdirSync(path.join(root, "site"))
    .filter((name) => name.endsWith(".html"));
  assert.ok(htmlFiles.length >= 6, "expected the full static site");
  let checked = 0;
  for (const name of htmlFiles) {
    const file = path.join("site", name);
    const text = read(file);
    checked += assertLocalLinks(file, extractHtmlLinks(text));
  }
  assert.ok(checked >= 30, "expected many local site links to be checked");
});

test("required site pages and working tools are present", () => {
  const required = [
    "site/index.html",
    "site/study-schedule.html",
    "site/practice.html",
    "site/math-drills.html",
    "site/flashcards.html",
    "site/printables.html",
    "site/verify.html",
    "site/favicon.svg",
    "site/css/style.css",
    "site/js/math-core.js",
    "site/js/math-drills.js",
    "site/js/flashcards-data.js",
    "site/js/flashcards.js"
  ];
  for (const file of required) {
    assert.ok(exists(file), `${file} is required`);
    assert.ok(read(file).length > 100, `${file} should not be empty`);
  }
  const mathPage = read("site/math-drills.html");
  assert.match(mathPage, /id="mathForm"/);
  assert.match(mathPage, /id="mathAnswer"/);
  assert.match(mathPage, /js\/math-core\.js/);
  const cardPage = read("site/flashcards.html");
  assert.match(cardPage, /id="systemFilter"/);
  assert.match(cardPage, /js\/flashcards-data\.js/);
  const printablePage = read("site/printables.html");
  assert.match(printablePage, /Twelve-week progress tracker/);
  assert.match(printablePage, /Mock exam log/);
  assert.match(printablePage, /Confidence log/);
  assert.match(printablePage, /Blueprint coverage audit/);
  const practicePage = read("site/practice.html");
  assert.match(practicePage, /Try eight mixed questions/);
  const practiceCards = practicePage.match(/<details class="card">/g) || [];
  assert.ok(practiceCards.length >= 8, "practice page should include at least eight mixed questions");
  for (const name of fs.readdirSync(path.join(root, "site")).filter((item) => item.endsWith(".html"))) {
    assert.match(read(path.join("site", name)), /rel="icon" href="favicon\.svg"/, `${name} should declare the local favicon`);
  }
});

test("the manual starts from real app and borrowed-note habits", () => {
  const scheduleGuide = read("docs/01-study-schedule-with-ai.md");
  const schedulePage = read("site/study-schedule.html");
  assert.match(scheduleGuide, /If you are starting from phone apps and borrowed notes/);
  assert.match(scheduleGuide, /twenty-minute source audit/i);
  assert.match(schedulePage, /Starting from apps and borrowed notes/);
});

test("the flashcard UI does not duplicate its monitoring label", () => {
  const flashcardUi = read("site/js/flashcards.js");
  assert.doesNotMatch(
    flashcardUi,
    /["']Monitoring or caution:\s*["']\s*\+/,
    "the HTML already provides the monitoring label; do not repeat it in the rendered value"
  );
});

test("the static site is local-first and has no remote runtime dependencies", () => {
  const htmlFiles = fs
    .readdirSync(path.join(root, "site"))
    .filter((name) => name.endsWith(".html"));
  for (const name of htmlFiles) {
    const file = path.join("site", name);
    const text = read(file);
    assert.doesNotMatch(
      text,
      /(?:src|action)\s*=\s*["']https?:/i,
      `${file} should not load scripts, styles, or forms from a remote URL`
    );
    assert.doesNotMatch(
      text,
      /<link[^>]+rel=["']stylesheet["'][^>]+href=["']https?:/i,
      `${file} should not load remote stylesheets`
    );
  }
  const script = read("site/js/math-drills.js") + read("site/js/flashcards.js") + read("site/js/math-core.js");
  assert.doesNotMatch(script, /\bfetch\s*\(/, "runtime JavaScript should not make network requests");
  assert.doesNotMatch(script, /XMLHttpRequest/, "runtime JavaScript should not make network requests");
  assert.doesNotMatch(read("site/css/style.css"), /@import\s+url\(\s*["']?https?:/i, "CSS should not import remote assets");
});

test("official source links are included for verification", () => {
  const verify = read("site/verify.html") + read("docs/06-verify-answers-and-sources.md");
  assert.match(verify, /ptcb\.org/i);
  assert.match(verify, /nhanow\.com/i);
});

test("no unfinished-content markers remain", () => {
  const extensions = new Set([".md", ".html", ".js", ".json", ".css"]);
  const directories = ["docs", "site"];
  const files = ["README.md", "idea.md", "package.json", "LICENSE"];
  for (const directory of directories) {
    for (const name of fs.readdirSync(path.join(root, directory))) {
      const full = path.join(root, directory, name);
      if (fs.statSync(full).isFile() && extensions.has(path.extname(name))) {
        files.push(path.join(directory, name));
      }
    }
  }
  const unfinishedWord = "place" + "holder";
  const patterns = [
    new RegExp("\\bTO" + "DO\\b"),
    new RegExp("\\bTB" + "D\\b"),
    new RegExp("lorem " + "ipsum", "i"),
    new RegExp("coming " + "soon", "i"),
    new RegExp("under " + "construction", "i"),
    new RegExp(unfinishedWord + " content", "i"),
    new RegExp("\\[insert " + "[^\\]]+\\]", "i"),
    new RegExp("Load" + "ing (question|card)\\.\\.\\.", "i")
  ];
  for (const file of files) {
    const text = read(file);
    for (const pattern of patterns) {
      assert.doesNotMatch(text, pattern, `${file} contains a disallowed marker: ${pattern}`);
    }
  }
});

test("README, docs, and site use education-only language", () => {
  const combined = read("README.md") + read("docs/README.md") + read("site/index.html");
  assert.match(combined, /Education only/i);
  assert.match(combined, /not medical advice/i);
  assert.match(combined, /pharmacist/i);
});
