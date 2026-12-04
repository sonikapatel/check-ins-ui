// Guards rule 2 of CLAUDE.md ("tokens only"): every token-looking utility class used in
// components must exist. Tailwind silently ignores unknown classes, so a typo like
// `text-heading-1-medium` or `p-15` would otherwise ship unstyled.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { tokenNames } from "./tokens.generated";

const root = join(__dirname, "..");
const theme = readFileSync(join(root, "styles/theme.css"), "utf8") + readFileSync(join(root, "styles/shadcn.css"), "utf8");
const colors = new Set([...theme.matchAll(/--color-([a-z0-9-]+):/g)].map((m) => m[1]));
const text = new Set<string>(tokenNames.text);
const spacing = new Set<string>(tokenNames.spacing);
const radius = new Set<string>(tokenNames.radius);
const shadow = new Set<string>(tokenNames.shadow);

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return files(p);
    return /\.(tsx?)$/.test(f) && !f.endsWith(".figma.ts") && !f.endsWith(".test.ts") && !f.endsWith(".test.tsx") ? [p] : [];
  });
}

const checks: [RegExp, (v: string) => boolean, string][] = [
  [/(?<![\w-])text-((?:title|heading|body|label|caption)-[a-z0-9-]+)/g, (v) => text.has(v), "text style"],
  [/(?<![\w-])(?:bg|text|border|border-[trblxy]|outline|ring|fill|stroke|divide)-((?:surface|text|border|icon|chart)-[a-z0-9-]+)/g, (v) => colors.has(v), "color"],
  [/(?<![\w/])-?(?:p[xytrbl]?|m[xytrbl]?|gap(?:-[xy])?|w|h|size|min-w|min-h|max-w|max-h|top|right|bottom|left|inset(?:-[xy])?|space-[xy])-(\d+)(?![\d/.\w])/g, (v) => spacing.has(v), "spacing"],
  [/(?<![\w-])rounded(?:-[trbl]{1,2})?-(\d+|full)(?![\w/])/g, (v) => radius.has(v), "radius"],
  [/(?<![\w-])shadow-(\d+)(?![\w/])/g, (v) => shadow.has(v), "shadow"],
];

describe("token utilities", () => {
  it("every token class used in src exists", () => {
    const unknown: string[] = [];
    for (const f of files(root)) {
      const src = readFileSync(f, "utf8");
      for (const [re, ok, kind] of checks) {
        for (const m of src.matchAll(re)) {
          if (!ok(m[1]!)) unknown.push(`${f.replace(root, "src")}: ${m[0]} (${kind})`);
        }
      }
    }
    expect(unknown).toEqual([]);
  });
});
