import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "./Icon";

const meta = {
  title: "Basics/Icon",
  component: Icon,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=25-63" } },
  args: { name: "circle-check", size: 24 },
  argTypes: { size: { control: "inline-radio", options: [12, 16, 20, 24, 32] } },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-16 text-icon-primary">
      {([12, 16, 20, 24, 32] as const).map((size) => (
        <Icon key={size} name="circle-check" size={size} />
      ))}
    </div>
  ),
};
