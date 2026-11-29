const test = require("node:test");
const assert = require("node:assert/strict");

process.env.MONGO_URI ||= "mongodb://127.0.0.1:27017/rizzzler";
const dashboardController = require("../controllers/dashboardController");

test("customizer save persists checked and unchecked preferences together", async () => {
  let saveCount = 0;
  let redirectTo;
  const user = {
    _id: "customizer-test-user",
    links: [],
    emailPreferences: {
      newsletter: true,
      aiMail: true,
      milestoneEmails: true,
    },
    showLegacyBadge: true,
    async save() {
      saveCount += 1;
    },
  };
  const req = {
    user,
    body: {
      customizeForm: "1",
      emailNewsletter: "true",
    },
  };
  const res = {
    redirect(location) {
      redirectTo = location;
    },
  };

  await dashboardController.updateProfile(req, res);

  assert.equal(saveCount, 1);
  assert.equal(user.emailPreferences.newsletter, true);
  assert.equal(user.emailPreferences.aiMail, false);
  assert.equal(user.emailPreferences.milestoneEmails, false);
  assert.equal(user.showLegacyBadge, false);
  assert.equal(redirectTo, "/dashboard/settings?saved=1");
});
