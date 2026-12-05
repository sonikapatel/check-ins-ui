import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppShell, NavItem, SideNavigation } from "@/components/Navigation";
import type { NavMode } from "@/components/Navigation";
import { GreetingHeader } from "@/components/GreetingHeader";
import { FocusCard, MantraCard } from "@/components/FocusCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Tab, TabBar } from "@/components/Tabs";
import { PersonStatusCard } from "@/components/PersonStatusCard";
import { MetricTile } from "@/components/MetricTile";
import { ChartCard, LineChart } from "@/components/Charts";
import { Icon } from "@/icons/Icon";

/**
 * Executive report. Figma: Direct reports (alt) 63:25944, Organizational health (alt) 63:25967.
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

type View = "direct" | "org";

const trendRanges = ["Past 30 days", "Past 90 days", "Past 365 days"] as const;

/** Organization tab: KPI tiles + trends chart (Figma 63:25975). */
function OrganizationView() {
  const [range, setRange] = useState<(typeof trendRanges)[number]>("Past 30 days");
  return (
    <>
      <div className="grid grid-cols-4 gap-24">
        <MetricTile metric="Participation" value="82%" trend="up" trendLabel="▲ 4% vs prior 30 days" />
        <MetricTile metric="Average mood" value="3.8 / 5" trend="neutral" trendLabel="No change since prior 30 days" />
        <MetricTile metric="Readiness score" value="3.6 / 5" trend="down" trendLabel="▼ 0.2 vs prior 30 days" />
        <MetricTile metric="Teams at risk" value="3 of 24" trend="down" trendLabel="Engineering · Support · Sales West" />
      </div>
      <ChartCard
        title="Organization trends"
        tabs={
          <TabBar aria-label="Trend range">
            {trendRanges.map((r) => (
              <Tab key={r} label={r} active={range === r} onClick={() => setRange(r)} />
            ))}
          </TabBar>
        }
        summary="Customer Success leads at 96% participation after launching peer recognition. Engineering and Support show workload strain 3 weeks running — issues surfaced about 3 weeks earlier than last quarter’s survey."
      >
        <LineChart
          labels={["Sep", "Oct", "Nov", "Dec"]}
          series={[
            { label: "Mood", data: [7, 50, 47, 84] },
            { label: "Participation", data: [54, 22, 38, 49] },
            { label: "Readiness", data: [23, 52, 71, 65] },
          ]}
          yDomain={[0, 100]}
          caption="Organization trends, past 30 days"
        />
      </ChartCard>
    </>
  );
}

function ExecutiveReport({ initialView = "direct" }: { initialView?: View }) {
  const [mode, setMode] = useState<NavMode>("collapsed");
  const [view, setView] = useState<View>(initialView);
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
        {view === "direct" ? (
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
        ) : (
          <OrganizationView />
        )}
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
export const Organization: Story = {
  args: { initialView: "org" },
  parameters: {
    design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=63-25967" },
  },
};
