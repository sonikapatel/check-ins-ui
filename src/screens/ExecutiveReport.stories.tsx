import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppShell, NavItem, SideNavigation } from "@/components/Navigation";
import type { NavMode } from "@/components/Navigation";
import { GreetingHeader } from "@/components/GreetingHeader";
import { FocusCard, MantraCard } from "@/components/FocusCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Tab, TabBar } from "@/components/Tabs";
import { PersonStatusCard } from "@/components/PersonStatusCard";
import { Icon } from "@/icons/Icon";

/**
 * Executive report · Direct reports (alt). Figma 63:25944.
 * Built only from @check-ins/ui components and tokens.
 */
const navItems = [
  { label: "Dashboard", icon: "table-cells-large" },
  { label: "Insights", icon: "chart-simple" },
  { label: "Projects", icon: "folder" },
  { label: "Team", icon: "users" },
  { label: "Messages", icon: "comment" },
  { label: "Settings", icon: "gear" },
] as const;

const people = [
  { status: "on-track" },
  { status: "not-achieving" },
  { status: "on-track" },
  { status: "on-track" },
  { status: "not-achieving" },
  { status: "on-track" },
] as const;

function ExecutiveReport() {
  const [mode, setMode] = useState<NavMode>("collapsed");
  const [view, setView] = useState<"direct" | "org">("direct");
  return (
    <AppShell
      nav={
        <SideNavigation mode={mode} onModeChange={setMode}>
          {navItems.map((i) => (
            <NavItem key={i.label} {...i} href="#" selected={i.label === "Dashboard"} />
          ))}
        </SideNavigation>
      }
    >
      <GreetingHeader
        title="Happy Monday, Jordan!"
        subtitle="Here’s the pulse of the organization and your leadership team this week."
        showAvatar={false}
      />

      {/*
        Instance overrides from the frame, applied here only (the library components keep Figma's defaults):
        16px padding, Heading 2 titles (frame uses an outside "Heading" style; Heading 2 Semi Bold is the
        nearest Check-Ins style at 24px) and left-aligned page dots.
      */}
      <div className="grid grid-cols-2 gap-24">
        <FocusCard
          className="p-16 [&_h3]:text-heading-2-semibold"
          title="Your focus right now"
          body="Engineering participation dropped to 61% after the reorg. Align with your VPs on a recovery plan before the quarterly business review."
          actionLabel="Draft QBR notes with Bo"
          showMenu
        />
        <MantraCard
          className="p-16 [&_h3]:text-heading-2-semibold [&>[aria-label^=Step]]:self-start"
          title="This week’s mantra"
          mantra="“Culture is what happens when no one is in the room. Make the room bigger.”"
          page={2}
          pageCount={3}
        />
      </div>

      {/* No library component for this panel in Figma (raw frame 63:25952): composed from tokens + components. */}
      <section className="flex flex-col gap-16 rounded-16 border border-border-subtle bg-surface-page p-16">
        <div className="flex items-center gap-8">
          <div className="flex size-40 shrink-0 items-center justify-center rounded-full bg-surface-secondary text-icon-action">
            <Icon name="snowflake" size={20} />
          </div>
          <SectionHeader
            className="flex-1"
            size="large"
            title="Organizational Health"
            tabs={
              <TabBar aria-label="Organizational Health view">
                <Tab label="Direct reports" active={view === "direct"} onClick={() => setView("direct")} />
                <Tab label="Organization" active={view === "org"} onClick={() => setView("org")} />
              </TabBar>
            }
          />
        </div>
        <div className="grid grid-cols-3 gap-16">
          {people.map((p, i) => (
            <PersonStatusCard
              key={i}
              name="Jordan Lee | VP of Engineering"
              initials="JL"
              description="Engagement up 3 weeks running · 4 of 4 check-ins in"
              duration="10 WEEKS"
              sentiment="SENTIMENT 4.6 / 5"
              status={p.status}
            />
          ))}
        </div>
      </section>
    </AppShell>
  );
}

const meta = {
  title: "Screens/Executive report",
  component: ExecutiveReport,
  parameters: {
    layout: "fullscreen",
    a11y: { config: { rules: [{ id: "heading-order", enabled: false }] } },
    design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=63-25944" },
  },
} satisfies Meta<typeof ExecutiveReport>;
export default meta;
type Story = StoryObj<typeof meta>;

export const DirectReports: Story = {};
