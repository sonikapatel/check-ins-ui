import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tag } from "./Tag";

const tones = ["info", "warning", "success", "neutral", "error"] as const;
const meta = {
  title: "Basics/Tag",
  component: Tag,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-498" } },
  args: { label: "23 check-ins", tone: "info" },
  argTypes: { tone: { control: "inline-radio", options: tones } },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllTones: Story = {
  render: () => (
    <div className="flex items-center gap-8">
      {tones.map((tone) => (
        <Tag key={tone} label="23 check-ins" tone={tone} />
      ))}
    </div>
  ),
};
