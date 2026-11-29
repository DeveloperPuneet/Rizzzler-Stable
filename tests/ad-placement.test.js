const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const readView = (file) => fs.readFileSync(path.join(root, "views", file), "utf8");

test("ads are enabled only on selected public discovery pages", () => {
  const enabledPages = [
    "explore.ejs",
    "featured-creators.ejs",
    "trending-developers.ejs",
    "spotlight-stories.ejs",
  ];
  const excludedPages = [
    "landing.ejs",
    "showcase.ejs",
    "dashboard/settings.ejs",
    "dashboard/index.ejs",
    "auth/login.ejs",
    "privacy-policy.ejs",
    "terms.ejs",
  ];

  for (const page of enabledPages) {
    const content = readView(page);
    assert.match(content, /partials\/ad-slot/);
    assert.match(content, /partials\/footer', \{ adsEnabled: true \}/);
  }

  for (const page of excludedPages) {
    const content = readView(page);
    assert.doesNotMatch(content, /partials\/ad-slot/);
    assert.doesNotMatch(content, /adsEnabled:\s*true/);
  }
});

test("the shared ad slot and script use the configured ApiTiny site id", () => {
  assert.match(readView("partials/ad-slot.ejs"), /ta-ad-container/);
  const footer = readView("partials/footer.ejs");
  assert.match(footer, /cdn\.apitiny\.net\/scripts\/v2\.0\/main\.js/);
  assert.match(footer, /6b0bb1ae3ffa58ba48b7bb83/);
  assert.match(footer, /adsEnabled/);
});
