const yaml = require("js-yaml");

module.exports = function (eleventyConfig) {
  // Inhalte liegen als YAML in src/_data und werden von Pages CMS bearbeitet
  eleventyConfig.addDataExtension("yml,yaml", (contents) => yaml.load(contents));
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // Zeilenumbrüche aus mehrzeiligen Feldern als <br> ausgeben
  eleventyConfig.addFilter("nl2br", (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .split(/\r?\n/).join("<br>")
  );

  return {
    dir: { input: "src", output: "_site" },
    htmlTemplateEngine: "njk",
  };
};
