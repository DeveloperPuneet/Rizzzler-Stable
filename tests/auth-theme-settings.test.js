const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { Settings } = require('../models/Settings');
const registry = require('../shared/registry');

test('email login and registration remain enabled by default', () => {
  const settings = new Settings();
  assert.equal(settings.emailLoginEnabled, true);
  assert.equal(settings.emailRegistrationEnabled, true);
});

test('Halloween theme is registered with an available stylesheet', () => {
  const theme = registry.themes.find((entry) => entry.key === 'halloween');
  assert.ok(theme, 'Halloween theme should be available in the theme registry');
  assert.equal(theme.css, '/css/themes/halloween.css');
  assert.equal(registry.isValidTheme(theme.key), true);
  assert.ok(fs.existsSync(path.join(__dirname, '..', 'public', theme.css.slice(1))));
});