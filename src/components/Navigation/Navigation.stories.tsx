import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { AppShell, NavItem, SideNavigation } from "./Navigation";
import type { NavMode } from "./Navigation";
import { GreetingHeader } from "../GreetingHeader";
import { FocusCard, MantraCard } from "../FocusCard";

const items = [
  { label: "Dashboard", icon: "table-cells-large" },
  { label: "Insights", icon: "chart-simple" },
  { label: "Projects", icon: "folder" },
  { label: "Team", icon: "users" },
  { label: "Messages", icon: "comment", count: 3 },
  { label: "Settings", icon: "gear" },
] as const;

function Nav({ initial = "collapsed" as NavMode }) {
  const [mode, setMode] = useState<NavMode>(initial);
  const [current, setCurrent] = useState("Dashboard");
  return (
    <SideNavigation mode={mode} onModeChange={setMode}>
      {items.map((i) => (
        <NavItem key={i.label} {...i} href="#" selected={current === i.label} onClick={() => setCurrent(i.label)} />
      ))}
    </SideNavigation>
  );
}

const meta = {
  title: "Navigation/SideNavigation",
  component: SideNavigation,
  parameters: { layout: "fullscreen", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-171" } },
  args: { children: null },
} satisfies Meta<typeof SideNavigation>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = { render: () => <div className="h-screen"><Nav /></div> };
export const Expanded: Story = { render: () => <div className="h-screen"><Nav initial="expanded" /></div> };

/** Figma: Nav Item, all modes and states (hover the Default ones). */
export const NavItemStates: Story = {
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-84" } },
  render: () => (
    <div className="flex gap-24 rounded-8 bg-surface-inverse p-16">
      <ul className="flex w-128 flex-col gap-4">
        <NavItem mode="expanded" label="Dashboard" icon="table-cells-large" href="#" />
        <NavItem mode="expanded" label="Dashboard" icon="table-cells-large" href="#" selected />
        <NavItem mode="expanded" label="Messages" icon="comment" href="#" count={3} />
      </ul>
      <ul className="flex flex-col gap-4">
        <NavItem mode="collapsed" label="Dashboard" icon="table-cells-large" href="#" />
        <NavItem mode="collapsed" label="Dashboard" icon="table-cells-large" href="#" selected />
        <NavItem mode="collapsed" label="Messages" icon="comment" href="#" count={3} />
      </ul>
    </div>
  ),
};

export const Shell: Story = {
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-267" } },
  render: () => (
    <AppShell nav={<Nav />}>
      <GreetingHeader title="Good morning, Krishna" subtitle="Here’s what Bo noticed this week." />
      <div className="grid grid-cols-3 gap-24">
        <FocusCard className="col-span-2" title="This week’s focus" body="Unblock the Beta launch." />
        <MantraCard title="Weekly mantra" mantra="Progress over perfection." />
      </div>
    </AppShell>
  ),
};
