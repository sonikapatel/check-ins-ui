// Renders every story and runs axe (structure, names, ARIA). Color contrast needs a real
// browser, so it is checked in Storybook's Accessibility panel instead (light and dark).
// heading-order is a page-level rule: cards use <h3> by default and stories are not pages.
import type { ComponentType } from "react";
import { render, cleanup } from "@testing-library/react";
import { composeStories, setProjectAnnotations } from "@storybook/react-vite";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import preview from "../.storybook/preview";

setProjectAnnotations(preview);

const modules = import.meta.glob<Record<string, unknown>>("./**/*.stories.tsx", { eager: true });

describe("a11y: every story", () => {
  for (const [path, mod] of Object.entries(modules)) {
    const stories = composeStories(mod as Parameters<typeof composeStories>[0]);
    for (const [name, S] of Object.entries(stories)) {
      const Story = S as ComponentType;
      it(`${path.replace("./components/", "")} › ${name}`, async () => {
        render(<Story />);
        const result = await axe.run(document.body, {
          rules: { "color-contrast": { enabled: false }, region: { enabled: false }, "heading-order": { enabled: false } },
        });
        const problems = result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
        cleanup();
        expect(problems).toEqual([]);
      });
    }
  }
});
