import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "./IconButton";

const meta = {
  title: "Basics/IconButton",
  component: IconButton,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-463" } },
  args: { icon: "arrow-up", "aria-label": "Send message", variant: "primary", size: "sm" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Matrix: Story = {
  render: () => (
    <div className="flex flex-col gap-16">
      {(["sm", "md"] as const).map((size) => (
        <div key={size} className="flex items-center gap-16">
          {(["primary", "secondary", "ghost"] as const).map((variant) => (
            <IconButton key={variant} icon="arrow-up" aria-label="Send" variant={variant} size={size} />
          ))}
          {(["primary", "secondary", "ghost"] as const).map((variant) => (
            <IconButton key={variant + "d"} icon="arrow-up" aria-label="Send" variant={variant} size={size} disabled />
          ))}
        </div>
      ))}
    </div>
  ),
};
