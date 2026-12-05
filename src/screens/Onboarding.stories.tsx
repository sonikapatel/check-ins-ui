import { useState } from "react";
import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppShell, NavItem, SideNavigation } from "@/components/Navigation";
import type { NavMode } from "@/components/Navigation";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";
import { Tag } from "@/components/Tag";
import { Divider } from "@/components/Divider";
import {
  InfoPanel,
  OptionCard,
  SetupAccordion,
  SetupStatusPanel,
  WizardFooter,
  WizardHeader,
} from "@/components/Onboarding";
import {
  Pagination,
  RecipientRow,
  RecipientSummary,
  SearchField,
  SelectionPanel,
  SettingRow,
  TableHeaderRow,
} from "@/components/Tables";

/*
  Onboarding flow (Figma section 46:1638):
  Setup home (46:924, collapsed 46:1154) → "Edit Recipients" opens a 3-step wizard:
  1 · Select team members (46:1279) → 2 · Check-in recipients (46:1425) → 3 · Insights recipients (46:1565).
  Close (✕) or Continue on the last step returns to Setup home.
*/

const FIGMA = "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=";
const COLUMN_960: CSSProperties = { maxWidth: "calc(var(--spacing-120) * 8)" }; // 960px wizard column

const navItems = [
  { label: "Dashboard", icon: "table-cells-large" },
  { label: "Insights", icon: "chart-simple" },
  { label: "Projects", icon: "folder" },
  { label: "Team", icon: "users" },
  { label: "Messages", icon: "comment" },
  { label: "Settings", icon: "gear" },
] as const;

/* ---------- Setup home ---------- */

function SetupHome({
  expanded,
  onEditRecipients,
}: {
  expanded: boolean;
  onEditRecipients: () => void;
}) {
  const [mode, setMode] = useState<NavMode>("collapsed");
  const [open, setOpen] = useState(expanded);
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
      <div className="flex flex-col gap-40">
        <PageHeader
          title="Better Conversations, Better Results"
          subtitle="Identify early signs of disengagement before they affect performance, help managers understand individual needs and preferences for remote work and get a stronger pulse on the organization."
        />
        <section className="flex flex-col gap-24">
          <PageHeader
            size="medium"
            overline="HI AMY,"
            title="Continue setting up Check-Ins"
            action={<Button label="Preview Check-Ins Experience" variant="secondary" size="md" />}
          />
          {/* 8 + 4 columns (792 / 384). */}
          <div className="grid grid-cols-12 items-start gap-24">
            <div className="col-span-8 flex flex-col gap-16">
              <SetupAccordion
                title="Org Setup"
                subtitle="10,000 employees"
                icon="building"
                complete
                count="3 of 3 complete"
                detail="Complete"
              />
              <SetupAccordion
                title="Who receives Weekly Check-ins?"
                subtitle="104 employees"
                icon="user"
                count="1 of 3 complete"
                detail="About 4 minutes"
                open={open}
                onOpenChange={setOpen}
                description="Choose participants for structured weekly reflection sessions that help employees bring deeper insights to their manager conversations."
                actions={
                  <>
                    <Button label="Preview Check-Ins" variant="secondary" size="sm" />
                    <Button
                      label="Edit Recipients"
                      variant="primary"
                      size="sm"
                      onClick={onEditRecipients}
                    />
                  </>
                }
              >
                <InfoPanel
                  intro="Employees selected will be prompted to engage with structured weekly reflection sessions to:"
                  items={[
                    { icon: "route", label: "Reflect on experiences" },
                    { icon: "magnifying-glass", label: "Identify patterns & opportunities" },
                    { icon: "comments", label: "Prepare for manager conversations" },
                  ]}
                />
              </SetupAccordion>
              <SetupAccordion
                title="Who receives reports?"
                subtitle="Not started"
                icon="chart-line"
                count="1 of 3 complete"
                detail="About 4 minutes"
              />
            </div>
            <SetupStatusPanel
              className="col-span-4"
              progress={25}
              rows={[
                { step: "Org Setup", value: "10,000 employees" },
                { step: "Who receives Check-Ins?", value: "104 employees" },
                { step: "Who receives reports?", value: "—" },
              ]}
            />
          </div>
        </section>
      </div>
    </AppShell>
  );
}

/* ---------- Wizard steps ---------- */

function SelectTeamMembers() {
  const [choose, setChoose] = useState<"org" | "select">("select");
  const [add, setAdd] = useState({ managers: false, teams: true });
  return (
    <>
      <SectionHeader title="Select team members" />
      <p className="text-body-3 text-text-secondary">
        Choose the recipients for your regular check-in communications. Search and add departments
        and/or teams you want to enable Weekly Manager Check-ins for. To enable Check-ins for
        managers and their direct reports or their entire reporting structure, choose “Select
        managers” and add managers first.
      </p>
      <div className="grid grid-cols-2 items-start gap-24">
        <div className="flex flex-col gap-16">
          <h4 className="text-label-2-semibold text-text-primary">Choose Recipients</h4>
          <div className="grid grid-cols-2 gap-16">
            <OptionCard
              title="Entire Organization"
              description="Everyone in the org receives check-ins."
              icon="building"
              selected={choose === "org"}
              onSelect={() => setChoose("org")}
            />
            <OptionCard
              title="Select Recipients"
              description="Pick specific managers or teams."
              icon="user-check"
              selected={choose === "select"}
              onSelect={() => setChoose("select")}
            />
          </div>
          <h4 className="text-label-2-semibold text-text-primary">Add Check-in Recipients</h4>
          <div className="grid grid-cols-2 gap-16">
            <OptionCard
              title="Managers / Senior Managers"
              description="Add managers and their reporting structure."
              icon="user"
              selected={add.managers}
              onSelect={() => setAdd((a) => ({ ...a, managers: !a.managers }))}
            />
            <OptionCard
              title="Teams"
              description="Add whole teams by name."
              icon="users"
              selected={add.teams}
              onSelect={() => setAdd((a) => ({ ...a, teams: !a.teams }))}
            />
          </div>
          <div className="flex flex-wrap gap-8">
            {["New Team", "Michael Scott’s Team", "Testing Great Team"].map((t) => (
              <Tag key={t} label={t} tone="info" />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-12">
          <SelectionPanel
            heading="Managers"
            tags={[
              "Jim Halpert · 4",
              "Stanley J. Hudson · 1",
              "Temp Temp · 2",
              "Francis Swayze · 1",
            ]}
          />
          <SelectionPanel
            heading="Teams"
            tags={[
              "Sample Team · 2 members",
              "Jim Halpert’s Team · 4 members",
              "Testing Weekly Check In Team · 4 members",
            ]}
          />
        </div>
      </div>
      <RecipientSummary
        count="13 Employees will receive weekly check-ins"
        detail="24% of users"
        progress={24}
      />
    </>
  );
}

const recipients = [
  {
    name: "Pamela Beesly",
    title: "Sales Manager",
    team: 1,
    roleIcon: "user",
    roleLabel: "Individual",
  },
  {
    name: "Angela Martin",
    title: "Senior Accountant",
    team: 2,
    roleIcon: "user",
    roleLabel: "Individual",
  },
  {
    name: "Dwight Shrute",
    title: "Sales Associate",
    team: 1,
    roleIcon: "users",
    roleLabel: "Team",
  },
  { name: "David Wallace", title: "CFO", team: 5, roleIcon: "sitemap", roleLabel: "Manager" },
  {
    name: "Jan Levinson",
    title: "VP of Sales",
    team: 3,
    roleIcon: "sitemap",
    roleLabel: "Manager",
  },
  {
    name: "Pamela Beesly",
    title: "Sales Manager",
    team: 2,
    roleIcon: "user",
    roleLabel: "Individual",
  },
] as const;

function CheckInRecipients() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const rows = recipients.filter((r) => r.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <SectionHeader title="Check-in Recipients" />
      <p className="text-body-3 text-text-secondary">
        Verify who will receive the check-in chat experience. Review the list of selected recipients
        to ensure it includes all relevant stakeholders and excludes anyone who shouldn’t have
        access to weekly check-ins. You can change this information at any time by returning to the
        previous step.
      </p>
      <div className="flex items-center gap-12">
        <SearchField
          className="flex-1"
          label="Search recipients"
          placeholder="Search by user name, department name, or team name"
          value={query}
          onValueChange={setQuery}
        />
        <Tag label="Teams · 2" tone="info" />
      </div>
      <div role="table" aria-label="Check-in recipients" className="flex flex-col">
        <TableHeaderRow />
        {rows.map((r, i) => (
          <RecipientRow key={i} {...r} />
        ))}
      </div>
      <Pagination
        page={page}
        pageCount={10}
        onPageChange={setPage}
        meta={`Page ${page} of 10 · Show 10 per page`}
      />
    </>
  );
}

function InsightsRecipients() {
  const [level, setLevel] = useState<"direct" | "senior">("senior");
  return (
    <>
      <PageHeader
        size="medium"
        title="Choose who in your organization receives Insights."
        subtitle="Set up how insights are shared with organizational leaders."
        action={<Button label="Preview Insights" variant="secondary" size="md" />}
      />
      <div className="grid grid-cols-2 gap-16">
        <OptionCard
          title="Direct Managers +"
          description="Individual managers get insights to improve their teams — no cross-team visibility. Managers: 14."
          icon="user"
          selected={level === "direct"}
          onSelect={() => setLevel("direct")}
        />
        <OptionCard
          title="Senior Manager +"
          description="Each management level gets appropriate insights for their scope and responsibilities. Managers: 14 · Senior Managers: 12."
          icon="sitemap"
          selected={level === "senior"}
          onSelect={() => setLevel("senior")}
        />
      </div>
      <p className="text-body-4 text-text-tertiary">
        *Admins will always have access to all reports and summaries within Check-Ins.
      </p>
      <Divider />
      <SettingRow
        title="Choose who receives Executive Intelligence Reports"
        body="Executives will receive an email each week with organization wide insights, themes, and sentiments. This report also includes department level updates, a spotlight for successes, and people to connect with for the week."
        action={<Button label="No one" variant="secondary" size="sm" trailingIcon="arrow-right" />}
      />
    </>
  );
}

const steps = [SelectTeamMembers, CheckInRecipients, InsightsRecipients];

function Wizard({
  step,
  onStep,
  onExit,
}: {
  step: number;
  onStep: (s: number) => void;
  onExit: () => void;
}) {
  const Step = steps[step - 1];
  return (
    <div className="flex min-h-screen flex-col bg-surface-page">
      {/* Figma uses the same header copy on all three steps. */}
      <WizardHeader
        title="Who receives Weekly Check-Ins?"
        subtitle="280 employees"
        icon="user"
        onClose={onExit}
        step={step}
        totalSteps={steps.length}
      />
      <main className="flex flex-1 justify-center px-24 py-40">
        <section
          style={COLUMN_960}
          className="flex w-full flex-col gap-16 self-start rounded-16 border border-border-subtle bg-surface-page p-24"
        >
          <Step />
        </section>
      </main>
      <div className="sticky bottom-0 flex justify-center bg-surface-page">
        <WizardFooter
          style={COLUMN_960}
          className="w-full"
          onBack={step > 1 ? () => onStep(step - 1) : onExit}
          onContinue={() => (step === steps.length ? onExit() : onStep(step + 1))}
        />
      </div>
    </div>
  );
}

/* ---------- Flow ---------- */

/** The whole onboarding flow: Setup home and the recipients wizard. `step` 0 = Setup home. */
function Onboarding({
  initialStep = 0,
  expanded = true,
}: {
  initialStep?: number;
  expanded?: boolean;
}) {
  const [step, setStep] = useState(initialStep);
  return step === 0 ? (
    <SetupHome expanded={expanded} onEditRecipients={() => setStep(1)} />
  ) : (
    <Wizard step={step} onStep={setStep} onExit={() => setStep(0)} />
  );
}

const meta = {
  title: "Screens/Onboarding",
  component: Onboarding,
  parameters: {
    layout: "fullscreen",
    a11y: { config: { rules: [{ id: "heading-order", enabled: false }] } },
  },
  argTypes: { initialStep: { control: "inline-radio", options: [0, 1, 2, 3] } },
} satisfies Meta<typeof Onboarding>;
export default meta;
type Story = StoryObj<typeof meta>;

const story = (
  name: string,
  node: string,
  args: { initialStep: number; expanded?: boolean },
): Story => ({
  name,
  args,
  parameters: { design: { type: "figma", url: FIGMA + node } },
});

export const SetupHomeExpanded = story("Setup home", "46-924", { initialStep: 0, expanded: true });
export const SetupHomeCollapsed = story("Setup home · collapsed", "46-1154", {
  initialStep: 0,
  expanded: false,
});
export const Step1SelectTeamMembers = story("Wizard 1 · Select team members", "46-1279", {
  initialStep: 1,
});
export const Step2CheckInRecipients = story("Wizard 2 · Check-in recipients", "46-1425", {
  initialStep: 2,
});
export const Step3InsightsRecipients = story("Wizard 3 · Insights recipients", "46-1565", {
  initialStep: 3,
});
