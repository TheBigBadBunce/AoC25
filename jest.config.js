const { defineConfig } = require("jest");

module.exports = defineConfig({
  rootDir: ".",
  roots: ["2025"],
  testPathIgnorePatterns: ["/node_modules/|/example/"],
});
