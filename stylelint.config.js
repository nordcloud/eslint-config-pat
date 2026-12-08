/** @type {import("stylelint").Config} */
module.exports = {
  customSyntax: "postcss-styled-syntax",
  extends: ["stylelint-config-recommended"],
  rules: {
    // Inlined from the unmaintained stylelint-config-styled-components@0.1.1.
    // Its `no-missing-end-of-source-newline` entry is dropped because that
    // rule no longer exists in Stylelint 16 and would be reported as unknown.
    "value-no-vendor-prefix": true,
    "property-no-vendor-prefix": true,
    "no-empty-source": null,
    // Added in stylelint-config-recommended@14. It reports JS interpolations
    // such as `@media (max-width: ${md})` as invalid media queries, which is a
    // valid and common pattern in styled-components / emotion.
    "media-query-no-invalid": null,
  },
};
