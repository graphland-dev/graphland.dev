import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      ".open-next/**",
      ".wrangler/**",
      "next-env.d.ts",
    ],
  },
  {
    rules: {
      // Apostrophes / quotes in user-facing copy are fine; escaping every
      // single one in JSX text is noisy and hurts readability.
      "react/no-unescaped-entities": "off",
    },
  },
];

export default eslintConfig;
