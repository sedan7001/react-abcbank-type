/** @type {import('eslint').Linter.Config} */
module.exports = {
  extends: ['next/core-web-vitals', 'prettier'],
  rules: {
    '@next/next/no-html-link-for-pages': ['error', 'src/pages'],
  },
  ignorePatterns: ['serena/'],
  root: true,
};
