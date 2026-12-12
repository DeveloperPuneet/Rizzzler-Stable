const assert = require('assert');
const test = require('node:test');
const dashboardController = require('../controllers/dashboardController');

assert.strictEqual(typeof dashboardController.shouldRemoveUploadedAudioForSelection, 'function', 'audio selection helper should exist');

assert.strictEqual(
  dashboardController.shouldRemoveUploadedAudioForSelection(
    { fileId: 'abc123', key: null, filename: 'track.mp3' },
    null,
    false
  ),
  false,
  'saving unrelated settings should not delete uploaded audio when no audio selection was made'
);

assert.strictEqual(
  dashboardController.shouldRemoveUploadedAudioForSelection(
    { fileId: 'abc123', key: null, filename: 'track.mp3' },
    'soft-chill',
    true
  ),
  true,
  'choosing a different preset should replace an uploaded custom track'
);

console.log('custom audio save logic checks passed');

test('the unified settings save persists checked and unchecked email preferences', async () => {
  const user = {
    _id: 'user-id',
    showLegacyBadge: true,
    emailPreferences: {
      newsletter: true,
      aiMail: true,
      milestoneEmails: true,
    },
    async save() {},
  };
  let redirectPath;

  await dashboardController.updateProfile(
    {
      user,
      body: {
        emailPreferencesForm: '1',
        legacyBadgeForm: '1',
        emailNewsletter: 'true',
      },
    },
    {
      redirect(path) {
        redirectPath = path;
      },
    }
  );

  assert.deepStrictEqual(user.emailPreferences, {
    newsletter: true,
    aiMail: false,
    milestoneEmails: false,
  });
  assert.strictEqual(user.showLegacyBadge, false);
  assert.strictEqual(redirectPath, '/dashboard/settings?saved=1');
});
