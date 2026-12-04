import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionCard } from "./SectionCard";

const meta = {
  title: "Cards/SectionCard",
  component: SectionCard,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-68" } },
  args: {
    title: "Next week’s Goals",
    body: "Krishna is working on redefining the check-ins experience for Beta launch.",
    overline: "BLOCKERS",
    detail: "Multiple dependencies for clearance",
    link: { label: "More details", href: "#" },
  },
} satisfies Meta<typeof SectionCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};
export const Minimal: Story = { args: { overline: undefined, detail: undefined, link: undefined } };
export const WithContent: Story = {
  args: {
    overline: undefined,
    detail: undefined,
    link: undefined,
    children: <div className="flex h-120 items-center justify-center rounded-8 bg-surface-primary text-body-4 text-text-tertiary">Chart / custom content</div>,
  },
};
