import type { Meta, StoryObj } from "@storybook/react-vite";
import { AddProjectSlot, DayHeader, ProjectCard } from "./Career";

const meta = {
  title: "Cards/Career",
  component: ProjectCard,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-761" } },
  args: {
    title: "Design System Organization in Figma",
    links: ["Criteria UI Library", "Criteria Platform Library"],
    tag: "S/O Aiyu Chen",
    showThumbnail: true,
  },
} satisfies Meta<typeof ProjectCard>;
export default meta;
type Story = StoryObj<typeof meta>;
const narrow: Story["decorators"] = [(S) => <div className="grid w-full grid-cols-3"><S /></div>];

export const Project: Story = { decorators: narrow };
export const ProjectNoThumbnail: Story = { decorators: narrow, args: { showThumbnail: false, links: ["Criteria UI Library"] } };
export const AddSlot: Story = {
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-768" } },
  render: () => <AddProjectSlot className="h-120 w-full" />,
};
export const Day: Story = {
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-758" } },
  render: () => <DayHeader date="Nov 10, 2025" weekday="Monday" />,
};

/** How the pieces combine on the week board. */
export const WeekBoard: Story = {
  render: (args) => (
    <div className="grid w-full grid-cols-3 gap-16">
      <div className="flex flex-col gap-12">
        <DayHeader date="Nov 10, 2025" weekday="Monday" />
        <ProjectCard {...args} />
      </div>
      <div className="flex flex-col gap-12">
        <DayHeader date="Nov 11, 2025" weekday="Tuesday" />
        <AddProjectSlot className="flex-1" />
      </div>
      <div className="flex flex-col gap-12">
        <DayHeader date="Nov 12, 2025" weekday="Wednesday" />
        <ProjectCard {...args} showThumbnail={false} links={["Research readout"]} tag="S/O Krishna Rao" title="Check-ins usability study" />
      </div>
    </div>
  ),
};
