import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  {
    // This is a static export. Native document navigation avoids shipping the
    // client router solely for portfolio links.
    rules: {
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    ".agents/**",
    ".claude/**",
    ".codex/**",
    "next-env.d.ts",
  ]),
]);
