import { useState } from "react";
import type { ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppShell, NavItem, SideNavigation } from "@/components/Navigation";
import type { NavMode } from "@/components/Navigation";
import { GreetingHeader } from "@/components/GreetingHeader";
import { FocusCard, MantraCard } from "@/components/FocusCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Tab, TabBar } from "@/components/Tabs";
import { PersonStatusCard } from "@/components/PersonStatusCard";
import type { PersonStatusCardProps } from "@/components/PersonStatusCard";
import { MetricTile } from "@/components/MetricTile";
import type { MetricTileProps } from "@/components/MetricTile";
import { ChartCard, LineChart } from "@/components/Charts";
import { AddProjectSlot, DayHeader, ProjectCard } from "@/components/Career";
import { IconButton } from "@/components/IconButton";
import { PageHeader } from "@/components/PageHeader";
import { PersonHeader } from "@/components/PersonHeader";
import { SectionCard } from "@/components/SectionCard";
import { GoalsTrackingCard } from "@/components/Goals";
import { AreaChart } from "@/components/Charts";
import { Icon } from "@/icons/Icon";
import { cn } from "@/lib/utils";

/**
 * Home dashboard, one layout with a variant per role.
 * Figma page "Check-Ins Design System applied" (44:44), sections Manager, IC and Executive.
 * Built only from @check-ins/ui components and tokens.
 */
const FIGMA = "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=";

const navItems = [
  { label: "Dashboard", icon: "table-cells-large" },
  { label: "Insights", icon: "chart-simple" },
  { label: "Projects", icon: "folder" },
  { label: "Team", icon: "users" },
  { label: "Messages", icon: "comment" },
  { label: "Settings", icon: "gear" },
] as const;

/* ---------- Shared pieces ---------- */

type Tile = Pick<MetricTileProps, "metric" | "value" | "trend" | "trendLabel">;

function Tiles({ tiles }: { tiles: Tile[] }) {
  return (
    <div className="grid grid-cols-4 gap-24">
      {tiles.map((t, i) => (
        <MetricTile key={i} {...t} />
      ))}
    </div>
  );
}

/** Same line shapes in every trends chart in the file (Mood, then two other series). */
const trendData = [
  [7, 50, 47, 84],
  [54, 22, 38, 49],
  [23, 52, 71, 65],
];

/** Chart card with a range switch (Figma "Chart Card" 50:572 + Line Chart 50:434). */
function TrendsCard({
  title,
  ranges,
  labels,
  seriesLabels,
  summary,
}: {
  title: string;
  ranges: readonly string[];
  labels: string[];
  seriesLabels: [string, string, string];
  summary: string;
}) {
  const [range, setRange] = useState(ranges[0]);
  return (
    <ChartCard
      title={title}
      tabs={
        <TabBar aria-label={`${title} range`}>
          {ranges.map((r) => (
            <Tab key={r} label={r} active={range === r} onClick={() => setRange(r)} />
          ))}
        </TabBar>
      }
      summary={summary}
    >
      <LineChart
        labels={labels}
        series={seriesLabels.map((label, i) => ({ label, data: trendData[i] }))}
        yDomain={[0, 100]}
        caption={`${title}, ${range.toLowerCase()}`}
      />
    </ChartCard>
  );
}

type Person = Pick<PersonStatusCardProps, "name" | "initials" | "description" | "status">;

/** How the person is doing. Sets the 1:1 modal's tint: success = green, warning = yellow, error = red. */
type Tone = "success" | "warning" | "error";

/*
  Person Status Card only has On track / Not achieving in Figma, so cards open green or red.
  Yellow (warning) is ready for an "At risk" card status once Figma adds one.
*/
const toneFor = (status: Person["status"]): Tone =>
  status === "not-achieving" ? "error" : "success";

/** Opens a person's 1:1 prep modal. */
type Open = (tone: Tone) => void;

function People({ people, onOpen }: { people: Person[]; onOpen: Open }) {
  return (
    <div className="grid grid-cols-3 gap-16">
      {people.map((p, i) => (
        /*
          Figma has no clickable state for Person Status Card, so the card is wrapped in a plain link:
          keyboard focus uses the global Border/focus ring; no hover style is invented.
        */
        <a
          key={i}
          href="#"
          className="block rounded-16"
          onClick={(e) => {
            e.preventDefault();
            onOpen(toneFor(p.status));
          }}
        >
          <PersonStatusCard {...p} duration="10 WEEKS" sentiment="SENTIMENT 4.6 / 5" />
        </a>
      ))}
    </div>
  );
}

/* ---------- Role content ---------- */

const jordanDown: Person = {
  name: "Jordan Lee",
  initials: "JL",
  description: "Engagement down 3 weeks running · 2 of 4 check-ins in",
  status: "not-achieving",
};
const priyaUp: Person = {
  name: "Priya Shah",
  initials: "PS",
  description: "Engagement up 3 weeks running · 4 of 4 check-ins in",
  status: "on-track",
};

/** Manager · My Team (61:23102). */
const ManagerTeam = (open: Open) => (
  <People onOpen={open} people={[jordanDown, priyaUp, priyaUp, priyaUp, jordanDown, jordanDown]} />
);

/** Manager · Team Performance (61:23124). */
function ManagerPerformance() {
  const flat: Tile = {
    metric: "Check-ins Completion",
    value: "50%",
    trend: "neutral",
    trendLabel: "No change since last 2 weeks",
  };
  return (
    <>
      <Tiles
        tiles={[flat, { ...flat, trend: "up", trendLabel: "▲ 8% vs last 2 weeks" }, flat, flat]}
      />
      <TrendsCard
        title="The Past 4 weeks"
        ranges={["This week", "Past 4 weeks", "Past 52 weeks"]}
        labels={["Week of Dec 26", "Week of Jan 3", "Week of Jan 10", "Week of Jan 17"]}
        seriesLabels={["Mood", "Progress", "Readiness"]}
        summary="Krishna is energized by clear strategic direction and meaningful team connections - both the product vision clarity and in-person team reconnection were important elements of a productive week."
      />
    </>
  );
}

const healthTiles: Tile[] = [
  { metric: "Participation", value: "82%", trend: "up", trendLabel: "▲ 4% vs prior 30 days" },
  {
    metric: "Average mood",
    value: "3.8 / 5",
    trend: "neutral",
    trendLabel: "No change since prior 30 days",
  },
  {
    metric: "Readiness score",
    value: "3.6 / 5",
    trend: "down",
    trendLabel: "▼ 0.2 vs prior 30 days",
  },
  {
    metric: "Teams at risk",
    value: "3 of 24",
    trend: "down",
    trendLabel: "Engineering · Support · Sales West",
  },
];
const healthSummary =
  "Customer Success leads at 96% participation after launching peer recognition. Engineering and Support show workload strain 3 weeks running — issues surfaced about 3 weeks earlier than last quarter’s survey.";

function HealthView({ chartTitle }: { chartTitle: string }) {
  return (
    <>
      <Tiles tiles={healthTiles} />
      <TrendsCard
        title={chartTitle}
        ranges={["Past 30 days", "Past 90 days", "Past 365 days"]}
        labels={["Sep", "Oct", "Nov", "Dec"]}
        seriesLabels={["Mood", "Participation", "Readiness"]}
        summary={healthSummary}
      />
    </>
  );
}

const days = [
  ["Nov 10, 2025", "Monday"],
  ["Nov 11, 2025", "Tuesday"],
  ["Nov 12, 2025", "Wednesday"],
  ["Nov 13, 2025", "Thursday"],
  ["Nov 14, 2025", "Friday"],
] as const;

/** IC · Projects (63:26273): the week board. Composed from Career components (no single board component in Figma). */
function ICProjects() {
  const [range, setRange] = useState<"All time" | "Current week">("Current week");
  const columns: ReactNode[] = [
    <>
      <ProjectCard
        showThumbnail
        title="Design System Organization in Figma"
        links={["Criteria UI Library", "Criteria Platform Library"]}
        tag="S/O Aiyu Chen"
      />
      <ProjectCard
        showThumbnail
        title="Completed UX Research with 6 participants"
        links={["Research Findings", "Figjam Synthesis"]}
        tag="S/O Sara Zimmerman"
      />
    </>,
    <AddProjectSlot className="flex-1" />,
    <AddProjectSlot className="flex-1" />,
    <AddProjectSlot className="flex-1" />,
    <>
      <ProjectCard
        showThumbnail
        title="Develop Check-Ins v1"
        links={["Develop Updates"]}
        tag="S/O Tarun Singh"
      />
      <AddProjectSlot className="flex-1" />
    </>,
  ];
  return (
    <section
      aria-label="Completed projects"
      className="flex flex-col gap-16 rounded-16 border border-border-subtle bg-surface-page p-16"
    >
      <SectionHeader
        size="large"
        title="January"
        tabs={
          <TabBar aria-label="Project range">
            {(["All time", "Current week"] as const).map((r) => (
              <Tab key={r} label={r} active={range === r} onClick={() => setRange(r)} />
            ))}
          </TabBar>
        }
      />
      <div className="flex items-center gap-16">
        <IconButton icon="chevron-left" variant="ghost" size="sm" aria-label="Previous week" />
        <div className="grid flex-1 grid-cols-5 gap-16">
          {days.map(([date, weekday]) => (
            <DayHeader key={date} date={date} weekday={weekday} />
          ))}
        </div>
        <IconButton icon="chevron-right" variant="ghost" size="sm" aria-label="Next week" />
      </div>
      {/* As in Figma, the columns span the full board width; only the day-header row has the chevrons. */}
      <div
        className="grid grid-cols-5 gap-16"
        style={{ minHeight: "calc(var(--spacing-56) * 10)" }}
      >
        {columns.map((c, i) => (
          <div key={i} className="flex flex-col gap-16">
            {c}
          </div>
        ))}
      </div>
    </section>
  );
}

const jordanVP: Person = {
  name: "Jordan Lee | VP of Engineering",
  initials: "JL",
  description: "Engagement up 3 weeks running · 4 of 4 check-ins in",
  status: "on-track",
};

/** Executive · Direct reports (63:25944). */
const ExecDirect = (open: Open) => (
  <People
    onOpen={open}
    people={(
      ["on-track", "not-achieving", "on-track", "on-track", "not-achieving", "on-track"] as const
    ).map((status) => ({ ...jordanVP, status }))}
  />
);

type Role = "manager" | "ic" | "executive";

interface RoleConfig {
  name: string;
  subtitle: string;
  focus: string;
  cta: string;
  mantra: string;
  section: string;
  views: { label: string; node: string; render: (open: Open) => ReactNode }[];
}

const LEADER_SUBTITLE = "Here’s the pulse of the organization and your leadership team this week.";
const IC_FOCUS =
  "You’re preparing for a compensation conversation with your manager and finishing the onboarding flow for Project X before Friday’s review.";
const CULTURE = "“Culture is what happens when no one is in the room. Make the room bigger.”";

const roles: Record<Role, RoleConfig> = {
  manager: {
    name: "Medhaswi",
    subtitle: "Let’s set the tone for a great week. What matters most to you right now?",
    focus: IC_FOCUS,
    cta: "Check in with Bo",
    mantra: "“Your temperament is your weather. Live by 78 degrees and sunny everyday.”",
    section: "Check-In Overview",
    views: [
      { label: "My Team", node: "61-23102", render: ManagerTeam },
      { label: "Team Performance", node: "61-23124", render: ManagerPerformance },
    ],
  },
  ic: {
    name: "Amy",
    subtitle: LEADER_SUBTITLE,
    focus: IC_FOCUS,
    cta: "Draft QBR notes with Bo",
    mantra: CULTURE,
    section: "Your Progress",
    views: [
      { label: "Projects", node: "63-26273", render: ICProjects },
      {
        label: "Health",
        node: "63-26250",
        render: () => <HealthView chartTitle="Your progress" />,
      },
    ],
  },
  executive: {
    name: "Jordan",
    subtitle: LEADER_SUBTITLE,
    focus:
      "Engineering participation dropped to 61% after the reorg. Align with your VPs on a recovery plan before the quarterly business review.",
    cta: "Draft QBR notes with Bo",
    mantra: CULTURE,
    section: "Organizational Health",
    views: [
      { label: "Direct reports", node: "63-25944", render: ExecDirect },
      {
        label: "Organization",
        node: "63-25967",
        render: () => <HealthView chartTitle="Organization trends" />,
      },
    ],
  },
};

/* ---------- 1:1 prep (opened from a person card) ---------- */

/**
 * "Prepare for your next 1:1" (Figma 63:27760, same content in 63:27834, 63:27907 and the Executive
 * copies 63:27538, 63:27612, 63:27685). Figma only has Krishna's page, so every card opens this sample.
 * Privacy: this page must only show what the person chose to share (their sent summaries).
 */
/** Rule: the 1:1 modal is 80% of the screen width (w-4/5), centered, 24px from top and bottom; it scrolls inside. */
/* Gradient from the status surface at the top to the page surface, like the Figma frames' tints. */
const TINT: Record<Tone, string> = {
  success: "from-surface-success",
  warning: "from-surface-warning",
  error: "from-surface-error",
};
const HEADER_STATUS = { success: "on-track", warning: "at-risk", error: "off-track" } as const;

function OneOnOnePrep({
  tone,
  onOpenChange,
}: {
  /** Undefined = closed. */
  tone?: Tone;
  onOpenChange: (open: boolean) => void;
}) {
  const [goal, setGoal] = useState(1);
  return (
    <Dialog.Root open={!!tone} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-surface-inverse/50" />
        <Dialog.Content
          aria-describedby={undefined}
          className={cn(
            "fixed inset-x-0 inset-y-24 z-50 mx-auto w-4/5 flex flex-col gap-24 overflow-y-auto rounded-16 bg-surface-page bg-linear-to-b to-surface-page p-24 shadow-5 focus:outline-none",
            tone && TINT[tone],
          )}
        >
          {/* role="none": inside a dialog this is the dialog's title row, not a second page banner. */}
          <Dialog.Title asChild>
            <PageHeader
              role="none"
              title="Prepare for your next 1:1 with Krishna."
              action={
                <Dialog.Close asChild>
                  <IconButton icon="xmark" variant="ghost" size="md" aria-label="Close" />
                </Dialog.Close>
              }
            />
          </Dialog.Title>
          <PersonHeader
            name="Krishna Desai"
            role="Sales Manager"
            detail="On par for a promotion on Q1 2026"
            status={HEADER_STATUS[tone ?? "success"]}
          />
          <SectionCard
            title="Next week’s Goals"
            body="Krishna is working on redefining the check-ins experience for Beta launch."
            overline="BLOCKERS"
            detail="Multiple dependencies for clearance"
            link={{ label: "More details", onClick: () => {} }}
          />
          <ChartCard
            title="Energy Levels"
            summaryOverline="Over the past 4 weeks"
            summary="Krishna is energized by clear strategic direction and meaningful team connections - both the product vision clarity and in-person team reconnection were important elements of a productive week."
          >
            <AreaChart
              labels={["11/1", "11/8", "11/15", "11/22"]}
              data={[45, 72, 55, 70]}
              yDomain={[0, 100]}
              highlightIndex={1}
              seriesLabel="Energy"
              caption="Krishna’s energy levels, past 4 weeks"
              tooltip={{
                title: "Week of 11/10",
                subtitle: "Dip in Sentiment",
                body: "Check in with Krishna about lack of accountability on sales project with 3 clients.",
              }}
            />
          </ChartCard>
          <GoalsTrackingCard
            meta="Product Designer → Senior Product Designer"
            goals={[
              { goal: "Design Systems", date: "Week of 11/1", status: "completed" },
              { goal: "UX Research Study", date: "Week of 11/10", status: "completed" },
              { goal: "Lead a Team Flex Meeting", date: "Week of 11/25", status: "completed" },
            ]}
            selectedIndex={goal}
            onSelectGoal={setGoal}
          />
          <div className="grid grid-cols-2 gap-16">
            <SectionCard
              title="Overall Motivators"
              body="Krishna is energized by clear strategic direction and meaningful team connections - both the product vision clarity and in-person team reconnection were important elements of a productive week."
            />
            <SectionCard
              title="Strengths Observed"
              body="Strategic Planning - Tom’s detailed two-tier launch strategy demonstates exceptional ability to balance immediate business needs with long term objectives while accounting for various stakeholder considerations."
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/* ---------- Screen ---------- */

function Dashboard({
  role,
  initialView = 0,
  initialPrep,
}: {
  role: Role;
  initialView?: 0 | 1;
  /** Open the 1:1 modal on load, with this tint. */
  initialPrep?: Tone;
}) {
  const r = roles[role];
  const [mode, setMode] = useState<NavMode>("collapsed");
  const [view, setView] = useState<number>(initialView);
  const [prepFor, setPrepFor] = useState<Tone | undefined>(initialPrep);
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
      <GreetingHeader title={`Happy Monday, ${r.name}!`} subtitle={r.subtitle} showAvatar={false} />

      {/*
        Instance overrides from the frames, applied here only (library components keep Figma's defaults):
        16px padding, Heading 2 titles (frames use an outside "Heading" style; Heading 2 Semi Bold is the
        nearest Check-Ins style at 24px) and left-aligned page dots.
      */}
      <div className="grid grid-cols-2 gap-24">
        <FocusCard
          className="p-16 [&_h3]:text-heading-2-semibold"
          title="Your focus right now"
          body={r.focus}
          actionLabel={r.cta}
          showMenu
        />
        <MantraCard
          className="p-16 [&_h3]:text-heading-2-semibold [&>[aria-label^=Step]]:self-start"
          title="This week’s mantra"
          mantra={r.mantra}
          page={2}
          pageCount={3}
        />
      </div>

      {/* No library component for this panel in Figma (raw frame): composed from tokens + components. */}
      <section className="flex flex-col gap-16 rounded-16 border border-border-subtle bg-surface-page p-16">
        <div className="flex items-center gap-8">
          <div className="flex size-40 shrink-0 items-center justify-center rounded-full bg-surface-secondary text-icon-action">
            <Icon name="snowflake" size={20} />
          </div>
          <SectionHeader
            className="flex-1"
            size="large"
            title={r.section}
            tabs={
              <TabBar aria-label={`${r.section} view`}>
                {r.views.map((v, i) => (
                  <Tab
                    key={v.label}
                    label={v.label}
                    active={view === i}
                    onClick={() => setView(i)}
                  />
                ))}
              </TabBar>
            }
          />
        </div>
        {r.views[view].render(setPrepFor)}
      </section>

      <OneOnOnePrep tone={prepFor} onOpenChange={(o) => !o && setPrepFor(undefined)} />
    </AppShell>
  );
}

const meta = {
  title: "Screens/Dashboard",
  component: Dashboard,
  parameters: {
    layout: "fullscreen",
    a11y: { config: { rules: [{ id: "heading-order", enabled: false }] } },
  },
  argTypes: { role: { control: "inline-radio", options: ["manager", "ic", "executive"] } },
} satisfies Meta<typeof Dashboard>;
export default meta;
type Story = StoryObj<typeof meta>;

const story = (role: Role, initialView: 0 | 1, name: string): Story => ({
  name,
  args: { role, initialView },
  parameters: { design: { type: "figma", url: FIGMA + roles[role].views[initialView].node } },
});

export const ManagerMyTeam = story("manager", 0, "Manager · My Team");
export const ManagerTeamPerformance = story("manager", 1, "Manager · Team Performance");
export const ICProjectsView = story("ic", 0, "IC · Projects");
export const ICHealth = story("ic", 1, "IC · Health");
export const ExecutiveDirectReports = story("executive", 0, "Executive · Direct reports");
export const ExecutiveOrganization = story("executive", 1, "Executive · Organization");

const prep = (tone: Tone, name: string): Story => ({
  name,
  args: { role: "manager", initialView: 0, initialPrep: tone },
  parameters: {
    design: { type: "figma", url: FIGMA + "63-27760" },
    // On the Docs page, keep the open modal inside its own frame so it doesn't cover the other stories.
    docs: { story: { inline: false, height: "900px" } },
  },
});

/** The modal that opens when you click a person card (Manager My Team or Executive Direct reports). Tint follows status. */
export const OneOnOnePrepPage = prep("success", "1:1 prep modal · On track (green)");
export const OneOnOnePrepAtRisk = prep("warning", "1:1 prep modal · At risk (yellow)");
export const OneOnOnePrepOffTrack = prep("error", "1:1 prep modal · Not achieving (red)");
