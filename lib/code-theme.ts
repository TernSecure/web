/**
 * The colors of every code block, on the site and in the docs. Each color is
 * the end of a variable in `app/globals.css`: `keyword` is `--code-keyword`.
 * The variables change with the theme, so light and dark share one theme here.
 */
const theme = {
  name: "TernSecure",
  appearance: "light",
  cssVariables: { prefix: "--code-" },
  style: {
    text: "foreground",
    "editor.foreground": "foreground",
    syntax: {
      attribute: "function",
      boolean: "constant",
      comment: "comment",
      constant: "constant",
      constructor: "function",
      function: "function",
      keyword: "keyword",
      number: "constant",
      operator: "foreground",
      property: "foreground",
      "property.json_key": "function",
      punctuation: "foreground",
      string: "string",
      tag: "function",
      type: "function",
      variable: "foreground",
      "variable.special": "keyword",
    },
  },
};

export const codeThemes = { light: theme, dark: theme };
