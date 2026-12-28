import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["node_modules/**", "dist/**", ".wrangler/**", ".next/**", ".open-next/**", ".claude/**", "public/**", "src/routeTree.gen.ts", "src/data/*.generated.ts"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { plugins: { "react-hooks": reactHooks }, rules: { "react-hooks/rules-of-hooks": "error", "react-hooks/exhaustive-deps": "warn", "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }] } },
  // Copied from another project (see its NOTICE.md) and kept as it came.
  { files: ["src/components/stage/**"], linterOptions: { reportUnusedDisableDirectives: "off" }, rules: { "@typescript-eslint/no-unused-vars": "off", "@typescript-eslint/no-unused-expressions": "off", "react-hooks/exhaustive-deps": "off" } },
  // TypeScript already reports names that do not exist.
  { rules: { "no-undef": "off" } },
);
