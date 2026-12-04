import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChatComposer } from "./ChatComposer";

const meta = {
  title: "Chat/ChatComposer",
  component: ChatComposer,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-77" } },
  args: { text: "Add anything else, or send your summary…" },
  decorators: [(S) => <div className="max-w-3xl">{S()}</div>],
} satisfies Meta<typeof ChatComposer>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Click in and type: the ring and Send button react (Focus / Typing states). */
export const Default: Story = {};
export const Typing: Story = { args: { value: "The launch went well", onValueChange: () => {} } };
export const Disabled: Story = { args: { disabled: true, text: "This check-in is closed" } };
