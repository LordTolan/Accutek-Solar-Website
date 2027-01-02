const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");

test("quote page source does not bail out of static HTML", () => {
  const source = fs.readFileSync(path.join(root, "src/app/quote/QuotePageClient.tsx"), "utf8");
  assert.equal(source.includes("useSearchParams("), false);
  assert.equal(source.includes("<Suspense"), false);
  assert.match(source, /your bill, your budget/);
  assert.match(source, /HCPLeadCapture/);
});

test("exported quote HTML includes the heading and Housecall Pro form", () => {
  const htmlPath = path.join(root, "out/quote/index.html");
  assert.equal(fs.existsSync(htmlPath), true, "run npm run build before this test");
  const html = fs.readFileSync(htmlPath, "utf8");
  assert.match(html, /data-testid="quote-page"/);
  assert.match(html, /your bill, your budget/);
  assert.match(html, /data-testid="hcp-lead-capture"/);
  assert.match(html, /hcp-lead-iframe/);
  assert.equal(html.includes("BAILOUT_TO_CLIENT_SIDE_RENDERING"), false);
});

test("tax-credit guide CTA is a solar quote, not a backup plan", () => {
  const source = fs.readFileSync(
    path.join(root, "src/app/guides/solar-after-federal-tax-credit/page.tsx"),
    "utf8",
  );
  assert.match(source, /LeadCta topic="after-tax-credit"/);
  assert.equal(source.includes('topic="backup-plan"'), false);

  const htmlPath = path.join(root, "out/guides/solar-after-federal-tax-credit/index.html");
  assert.equal(fs.existsSync(htmlPath), true, "run npm run build before this test");
  const html = fs.readFileSync(htmlPath, "utf8");
  assert.match(html, /data-testid="cta-after-tax-credit"/);
  assert.match(html, /Request a Solar Quote/);
  assert.match(html, /topic=after-tax-credit/);
  assert.equal(html.includes("Design My Backup Power Plan"), false);
  assert.equal(html.includes("topic=backup-plan"), false);
});
