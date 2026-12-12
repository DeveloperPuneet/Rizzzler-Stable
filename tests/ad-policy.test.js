const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const ejs = require('ejs');
const { isAdPage } = require('../config/adPolicy');

test('ads are enabled only on approved public discovery and information pages', () => {
  for (const pathname of [
    '/explore',
    '/featured-creators',
    '/trending-developers',
    '/spotlight-stories',
    '/docs',
    '/documentation',
    '/faq',
  ]) {
    assert.equal(isAdPage(pathname), true, `${pathname} should allow ads`);
  }
});

test('the shared footer renders the ad script and slot only when enabled', async () => {
  const footer = path.join(__dirname, '..', 'views', 'partials', 'footer.ejs');
  const enabled = await ejs.renderFile(footer, { showAds: true, adTestMode: true });
  const disabled = await ejs.renderFile(footer, { showAds: false, adTestMode: false });

  assert.match(enabled, /cdn\.apitiny\.net\/scripts\/v2\.0\/main\.js/);
  assert.match(enabled, /data-site-id="6b0bb1ae3ffa58ba48b7bb83"/);
  assert.match(enabled, /data-test-mode="true"/);
  assert.match(enabled, /<div ta-ad-container><\/div>/);
  assert.doesNotMatch(disabled, /cdn\.apitiny\.net/);
  assert.doesNotMatch(disabled, /ta-ad-container/);
});

test('ads stay off on private, profile, landing, and legal pages', () => {
  for (const pathname of [
    '/',
    '/some-profile',
    '/dashboard',
    '/dashboard/settings',
    '/dashboard/security',
    '/login',
    '/register',
    '/admin',
    '/privacy-policy',
    '/terms',
    '/contact',
    '/about-developer',
    '/explore/extra',
  ]) {
    assert.equal(isAdPage(pathname), false, `${pathname} should not allow ads`);
  }
});
