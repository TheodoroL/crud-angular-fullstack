import baseDefault from "@phoenix35/eslint-config";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig(
  ...baseDefault,
  ...tseslint.configs.strict,
  ...tseslint.configs.stylistic,
  {
    ignores: [
      "**/dev/*",
      "**/dist/*",
      "**/tests/*",
      "tsconfig.json",
    ],
  },
  {
    languageOptions: { sourceType: "module" },
    rules: {
      // curly braces for all blocks
      curly: [ "error", "all" ],
      // single quotes
      "@stylistic/js/quotes": [ "error", "double", { avoidEscape: true } ],
      // statement beside the control
      "@stylistic/js/nonblock-statement-body-position": [ "error", "below" ],
      // desativa números mágicos (permitir números literais sem aviso)
      "no-magic-numbers": "off",
    },
  },
);
