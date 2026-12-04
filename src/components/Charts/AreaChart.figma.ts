// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-459
// source=src/components/Charts/AreaChart.tsx
// component=AreaChart
import figma from "figma";
const instance = figma.selectedInstance;

const x1 = instance.getString("X label 1");
const x2 = instance.getString("X label 2");
const x3 = instance.getString("X label 3");
const x4 = instance.getString("X label 4");
const showDataPoint = instance.getBoolean("Show data point");
const showTooltip = instance.getBoolean("Show tooltip");
let tip;
if (showTooltip) {
  const t = instance.findInstance("Chart Tooltip");
  if (t && t.type === "INSTANCE") tip = t.executeTemplate().metadata?.props;
}

export default {
  example: figma.code`<AreaChart
  labels={["${x1}", "${x2}", "${x3}", "${x4}"]}
  data={[/* 4 values */]}${showDataPoint || tip ? figma.code`
  highlightIndex={1}` : ""}${showDataPoint ? "" : figma.code`
  showDataPoint={false}`}${tip ? figma.code`
  tooltip={{ title: "${String(tip.title)}", subtitle: "${String(tip.subtitle)}", body: "${String(tip.body)}"${tip.showAction ? "" : ", showAction: false"} }}` : ""}
/>`,
  imports: ['import { AreaChart } from "@check-ins/ui"'],
  id: "area-chart",
  metadata: { nestable: true },
};
