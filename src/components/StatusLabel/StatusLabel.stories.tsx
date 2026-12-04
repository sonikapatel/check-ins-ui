import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusLabel, statusStyles } from "./StatusLabel";
import type { Status } from "./StatusLabel";

const statuses = Object.keys(statusStyles) as Status[];
const meta = {
  title: "Basics/StatusLabel",
  component: StatusLabel,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-66" } },
  args: { status: "on-track", showLabel: true },
  argTypes: { status: { control: "select", options: statuses } },
} satisfies Meta<typeof StatusLabel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllStatuses: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {statuses.map((s) => (
        <StatusLabel key={s} status={s} />
      ))}
      <div className="flex gap-8">
        {statuses.map((s) => (
          <StatusLabel key={s} status={s} showLabel={false} />
        ))}
      </div>
    </div>
  ),
};
