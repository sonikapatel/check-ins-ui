import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { AreaChart } from "./AreaChart";
import { ChartCard } from "./ChartCard";
import { ChartTooltip } from "./ChartTooltip";
import { LineChart } from "./LineChart";
import { Sparkline } from "./Sparkline";
import { Tab, TabBar } from "../Tabs";

const weeks = ["Week of Dec 26", "Week of Jan 3", "Week of Jan 10", "Week of Jan 17"];
const series = [
  { label: "Mood", data: [3.2, 3.8, 3.5, 4.3] },
  { label: "Progress", data: [2.8, 3.1, 3.9, 3.6] },
  { label: "Readiness", data: [3.9, 3.4, 3.0, 3.7] },
];
const tip = {
  title: "Week of 11/10",
  subtitle: "Dip in Sentiment",
  body: "Check in with Krishna about lack of accountability on sales goals.",
};

const meta = {
  title: "Charts/LineChart",
  component: LineChart,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-434" } },
  args: { labels: weeks, series, yDomain: [1, 5], caption: "Team scores by week" },
  decorators: [(S) => <div className="w-full"><S /></div>],
} satisfies Meta<typeof LineChart>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ThreeSeries: Story = {};
export const OneSeriesNoLegend: Story = { args: { series: series.slice(0, 1), showLegend: false } };

export const Area: Story = {
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-459" } },
  render: () => (
    <AreaChart labels={["11/1", "11/8", "11/15", "11/22"]} data={[3.9, 2.6, 3.4, 4.1]} highlightIndex={1} tooltip={tip} caption="Energy levels" />
  ),
};

export const AreaSelectable: Story = {
  render: function Render() {
    const [hi, setHi] = useState(1);
    const labels = ["11/1", "11/8", "11/15", "11/22"];
    return (
      <div className="flex flex-col gap-24">
        <AreaChart labels={labels} data={[3.9, 2.6, 3.4, 4.1]} highlightIndex={hi} tooltip={{ ...tip, title: `Week of ${labels[hi]}` }} />
        <div className="flex gap-8">
          {labels.map((l, i) => (
            <button key={l} className="rounded-4 border border-border-secondary px-8 text-body-3 text-text-primary" onClick={() => setHi(i)}>
              Select {l}
            </button>
          ))}
        </div>
      </div>
    );
  },
};

export const Tooltip: Story = {
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-115" } },
  render: () => <ChartTooltip {...tip} />,
};

export const Sparklines: Story = {
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-487" } },
  render: () => (
    <div className="grid grid-cols-3 gap-24">
      <Sparkline trend="up" />
      <Sparkline trend="down" />
    </div>
  ),
};

export const InChartCard: Story = {
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-572" } },
  render: (args) => (
    <ChartCard
      title="Energy Levels"
      tabs={
        <TabBar aria-label="Range">
          <Tab label="4 weeks" active />
          <Tab label="Quarter" />
        </TabBar>
      }
      summaryOverline="Over the past 4 weeks"
      summary="Krishna is energized by clear strategic direction and meaningful work, and drained by unclear ownership."
    >
      <LineChart {...args} />
    </ChartCard>
  ),
};
