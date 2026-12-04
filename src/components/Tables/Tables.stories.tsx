import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Pagination, RecipientRow, RecipientSummary, SearchField, SelectionPanel, SettingRow, TableHeaderRow } from "./Tables";
import { Button } from "../Button";

const U = "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=";
const people = [
  { name: "Pamela Beesly", title: "Sales Manager", team: 1, enabled: true },
  { name: "Jim Halpert", title: "Sales Lead", team: 4, enabled: true },
  { name: "Dwight Schrute", title: "Assistant to the Regional Manager", team: 0, enabled: false },
  { name: "Stanley Hudson", title: "Sales", team: 2, enabled: true },
];

const meta = {
  title: "Tables/Recipients",
  component: RecipientRow,
  parameters: { design: { type: "figma", url: U + "52-667" } },
  args: people[0],
  decorators: [(S) => <div className="w-full"><S /></div>],
} satisfies Meta<typeof RecipientRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Row: Story = {
  render: (args) => (
    <div role="table" aria-label="Recipients">
      <TableHeaderRow />
      <RecipientRow {...args} />
    </div>
  ),
};

/** How the table pieces fit together on the recipients step. */
export const RecipientsTable: Story = {
  render: function Render() {
    const [q, setQ] = useState("");
    const [page, setPage] = useState(1);
    const rows = people.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
    return (
      <div className="flex flex-col gap-16">
        <RecipientSummary count="13 Employees will receive weekly check-ins" detail="24% of users" progress={25} onAction={() => {}} />
        <SearchField className="w-1/3" placeholder="Search by user name, department name" value={q} onValueChange={setQ} />
        <div role="table" aria-label="Recipients">
          <TableHeaderRow />
          {rows.map((p) => <RecipientRow key={p.name} {...p} onTeamClick={() => {}} />)}
        </div>
        <Pagination page={page} pageCount={10} onPageChange={setPage} meta={`Page ${page} of 10 · Show 10 per page`} />
      </div>
    );
  },
};

export const Settings: Story = {
  parameters: { design: { type: "figma", url: U + "52-735" } },
  render: () => (
    <div className="flex flex-col gap-24">
      <SettingRow
        title="Choose who receives Executive Intelligence"
        body="Executives will receive an email each week with grouped team trends."
        action={<Button label="No one" variant="secondary" size="sm" trailingIcon="chevron-down" />}
      />
      <div className="grid grid-cols-2 gap-24">
        <SelectionPanel heading="Managers" tags={["Jim Halpert · 4", "Stanley J. Hudson · 3", "Temp Temp · 2", "Francis Swayze · 1"]} />
      </div>
    </div>
  ),
};
