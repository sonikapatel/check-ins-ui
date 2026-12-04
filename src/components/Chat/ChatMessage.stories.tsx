import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChatMessage } from "./ChatMessage";

const meta = {
  title: "Chat/ChatMessage",
  component: ChatMessage,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-53" } },
  args: { sender: "bot", message: "Last week you mentioned the launch was slipping. How did it land?" },
  argTypes: { sender: { control: "inline-radio", options: ["bot", "user"] } },
  decorators: [(S) => <div className="max-w-3xl">{S()}</div>],
} satisfies Meta<typeof ChatMessage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Bot: Story = {};
export const User: Story = { args: { sender: "user", message: "It shipped Thursday! Still waiting on analytics access though." } };
