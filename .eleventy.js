module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");

  eleventyConfig.addNunjucksFilter("split", function (str, separator) {
    return str.split(separator);
  });

  return {
    templateFormats: ["njk"],

    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
  };
};
