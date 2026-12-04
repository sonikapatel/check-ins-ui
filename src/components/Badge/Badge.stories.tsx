import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";

const tones = ["info", "neutral", "success", "warning", "error"] as const;
const meta = {
  title: "Basics/Badge",
  component: Badge,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-485" } },
  args: { label: "Shared with Sam", tone: "info", size: "sm" },
  argTypes: {
    tone: { control: "inline-radio", options: tones },
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Matrix: Story = {
  render: () => (
    <div className="flex flex-col gap-16">
      {(["sm", "md"] as const).map((size) => (
        <div key={size} className="flex items-center gap-8">
          {tones.map((tone) => (
            <Badge key={tone} label={tone === "neutral" ? "Private" : "Review before sending"} tone={tone} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};
