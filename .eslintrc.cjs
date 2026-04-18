module.exports = {
  root: true,
  env: {
    node: true,
    es2022: true
  },
  extends: ["eslint:recommended"],
  plugins: ["security"],
  parserOptions: {
    ecmaVersion: "latest"
  },
  rules: {
    "security/detect-child-process": "warn",
    "security/detect-non-literal-fs-filename": "warn",
    "security/detect-unsafe-regex": "warn",
    "security/detect-non-literal-regexp": "warn",
    "security/detect-object-injection": "off"
  }
};
