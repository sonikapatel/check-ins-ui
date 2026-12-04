import type { Meta, StoryObj } from "@storybook/react-vite";
import { Divider } from "./Divider";
import { Overlay } from "../Overlay/Overlay";

const meta = {
  title: "Basics/Divider & Overlay",
  component: Divider,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-773" } },
} satisfies Meta<typeof Divider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const DividerStory: Story = {
  name: "Divider",
  render: () => (
    <div className="flex w-96 flex-col gap-16 text-body-3 text-text-primary">
      Above
      <Divider />
      Below
    </div>
  ),
};

export const OverlayStory: Story = {
  name: "Overlay",
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="relative h-128 p-24 text-body-3 text-text-primary">
      Page content behind the scrim
      <Overlay className="absolute" />
    </div>
  ),
};
