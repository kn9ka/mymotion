/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  ignoreFiles: ['build/**/*', '.cloudflare/**/*', '.wrangler/**/*'],
  rules: {
    'import-notation': null,
    'hue-degree-notation': null,
    'lightness-notation': null,
    'at-rule-prelude-no-invalid': [true, { ignoreAtRules: ['apply'] }],
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['apply', 'custom-variant', 'layer', 'theme'],
      },
    ],
  },
};
