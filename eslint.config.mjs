import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import nPlugin from "eslint-plugin-n";

export default [
  { files: ["**/*.{js,mjs,cjs,ts}"] },
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: {
      n: nPlugin,
    },
    languageOptions: {
      // Allow eslint-plugin-n to resolve .ts files
      parserOptions: {
        ecmaVersion: "latest", // Use latest ECMAScript features
        sourceType: "module", // Enable ES Modules
      },
    },
    rules: {
      "no-console": "warn",
      "n/no-unpublished-import": "off", // Disable this if you're working with TypeScript
      "n/no-missing-import": "off", // Let TypeScript handle this
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          varsIgnorePattern: "^_",
          argsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
    },
    settings: {
      n: {
        tryExtensions: [".ts", ".js", ".json", ".node", ".mjs"], // Resolve these extensions for imports
      },
    },
  },
];
