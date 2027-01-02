const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");

test("shared Reveal component respects reduced motion", () => {
  const source = fs.readFileSync(path.join(root, "src/components/Reveal.tsx"), "utf8");
  assert.match(source, /useReducedMotion/);
  assert.match(source, /whileInView/);
});

test("globals include reduced-motion overrides for polish utilities", () => {
  const css = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.interactive-lift/);
  assert.match(css, /\.hero-sun-wash/);
  assert.match(css, /scroll-behavior:\s*smooth/);
});

test("homepage hero uses an h1 and keeps Accutek Solar branding intact", () => {
  const headline = fs.readFileSync(path.join(root, "src/components/RotatingHeadline.tsx"), "utf8");
  const hero = fs.readFileSync(path.join(root, "src/components/OriginalHomeHero.tsx"), "utf8");
  assert.match(headline, /motion\.h1|<h1/);
  assert.equal(headline.includes("motion.h2"), false);
  assert.match(headline, /Accutek Solar/);
  assert.match(hero, /hero-sun-wash/);
  assert.match(hero, /interactive-lift/);
});

test("homepage wires Reveal without touching quote/sunny PR #94 files", () => {
  const page = fs.readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
  assert.match(page, /from "@\/components\/Reveal"/);
  assert.match(page, /<Reveal/);
  assert.equal(fs.existsSync(path.join(root, "src/app/quote/QuotePageClient.tsx")), true);
});
