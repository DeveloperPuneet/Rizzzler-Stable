const AD_PAGE_PATHS = new Set([
  "/explore",
  "/featured-creators",
  "/trending-developers",
  "/spotlight-stories",
  "/docs",
  "/documentation",
  "/faq",
]);

function isAdPage(pathname) {
  return AD_PAGE_PATHS.has(pathname);
}

module.exports = { isAdPage };
