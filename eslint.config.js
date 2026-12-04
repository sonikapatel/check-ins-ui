import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import storybook from "eslint-plugin-storybook";

// "Tokens only": block hex colors and Tailwind arbitrary values like bg-[#fff] or p-[13px] in components.
const noHardCodedValues = {
  "no-restricted-syntax": [
    "error",
    {
      selector: "Literal[value=/#[0-9a-fA-F]{3,8}\\b/]",
      message: "Hard-coded color. Use a token (e.g. bg-surface-primary or var(--surface-primary)).",
    },
    {
      selector: "Literal[value=/\\b[a-z-]+-\\[[^\\]]+\\]/]",
      message: "Tailwind arbitrary value. Use a token utility (e.g. p-16, rounded-12, text-body-3).",
    },
  ],
};

export default tseslint.config(
  { ignores: ["dist", "storybook-static", "node_modules", "tokens", "scripts"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { "react-hooks": reactHooks },
    rules: { ...reactHooks.configs.recommended.rules, ...noHardCodedValues },
  },
  { files: ["src/**/*.figma.tsx", "src/**/*.stories.tsx"], rules: { "no-restricted-syntax": "off" } },
  ...storybook.configs["flat/recommended"],
);
