// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-572
// source=src/components/Charts/ChartCard.tsx
// component=ChartCard
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const showSummary = instance.getBoolean("Show summary");
const overline = showSummary ? instance.getString("Summary overline") : undefined;
const summary = showSummary ? instance.getString("Summary") : undefined;
const type = instance.getEnum("Type", { Line: "Line Chart", Area: "Area Chart" });
let chart;
const c = instance.findInstance(type ?? "Line Chart");
if (c && c.type === "INSTANCE") chart = c.executeTemplate().example;
let tabs;
const t = instance.findInstance("Tab Bar");
if (t && t.type === "INSTANCE") tabs = t.executeTemplate().example;

export default {
  example: figma.code`<ChartCard
  title="${title}"${tabs ? figma.code`
  tabs={${tabs}}` : ""}${summary ? figma.code`
  summaryOverline="${overline}"
  summary="${summary}"` : ""}
>
  ${chart}
</ChartCard>`,
  imports: ['import { ChartCard } from "@check-ins/ui"'],
  id: "chart-card",
  metadata: { nestable: true },
};
