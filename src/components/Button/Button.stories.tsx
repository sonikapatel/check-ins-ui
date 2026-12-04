import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";

const meta = {
  title: "Basics/Button",
  component: Button,
  parameters: {
    design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-407" },
  },
  args: { label: "Check in with Bo", variant: "primary", size: "sm", shape: "rounded" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    shape: { control: "inline-radio", options: ["rounded", "pill"] },
    leadingIcon: { control: "text" },
    trailingIcon: { control: "text" },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const variants = ["primary", "secondary", "ghost"] as const;
const sizes = ["sm", "md"] as const;
const shapes = ["rounded", "pill"] as const;

/** Every variant × size × shape, default and disabled. Hover, press and Tab to see the other states. */
export const Matrix: Story = {
  render: () => (
    <div className="flex flex-col gap-24">
      {shapes.map((shape) =>
        sizes.map((size) => (
          <div key={`${shape}-${size}`} className="flex items-center gap-16">
            <span className="text-body-4 text-text-tertiary w-96">
              {shape} · {size}
            </span>
            {variants.map((variant) => (
              <Button key={variant} label="Button" variant={variant} size={size} shape={shape} />
            ))}
            {variants.map((variant) => (
              <Button key={`${variant}-d`} label="Button" variant={variant} size={size} shape={shape} disabled />
            ))}
          </div>
        )),
      )}
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex items-center gap-16">
      <Button label="Add goal" leadingIcon="plus" size="md" />
      <Button label="Continue" trailingIcon="arrow-right" variant="secondary" size="md" />
      <Button label="Keep private" leadingIcon="lock" variant="ghost" size="md" />
    </div>
  ),
};

export const Secondary: Story = { args: { variant: "secondary", label: "Edit" } };
export const Ghost: Story = { args: { variant: "ghost", label: "Skip for now" } };
export const Pill: Story = { args: { shape: "pill", label: "Send to manager" } };
export const Disabled: Story = { args: { disabled: true } };

/** Same grid as the Figma comparison frame: default ×3, disabled ×3, primary with a leading icon. */
export const FigmaComparison: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="bg-surface-page inline-flex flex-col gap-24 p-24">
      {shapes.map((shape) =>
        sizes.map((size) => (
          <div key={`${shape}-${size}`} className="flex items-center gap-16">
            {variants.map((variant) => (
              <Button key={variant} label="Button" variant={variant} size={size} shape={shape} />
            ))}
            {variants.map((variant) => (
              <Button key={`${variant}-d`} label="Button" variant={variant} size={size} shape={shape} disabled />
            ))}
            <Button label="Add goal" leadingIcon="plus" size={size} shape={shape} />
          </div>
        )),
      )}
    </div>
  ),
};
