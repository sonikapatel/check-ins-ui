// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=50-434
// source=src/components/Charts/LineChart.tsx
// component=LineChart
import figma from "figma";
const instance = figma.selectedInstance;

const x1 = instance.getString("X label 1");
const x2 = instance.getString("X label 2");
const x3 = instance.getString("X label 3");
const x4 = instance.getString("X label 4");
const s1 = instance.getString("Series 1 label");
const s2 = instance.getBoolean("Show series 2") ? instance.getString("Series 2 label") : undefined;
const s3 = instance.getBoolean("Show series 3") ? instance.getString("Series 3 label") : undefined;
const showLegend = instance.getBoolean("Show legend");

export default {
  example: figma.code`<LineChart
  labels={["${x1}", "${x2}", "${x3}", "${x4}"]}
  series={[
    { label: "${s1}", data: [/* 4 values */] },${s2 ? figma.code`
    { label: "${s2}", data: [/* 4 values */] },` : ""}${s3 ? figma.code`
    { label: "${s3}", data: [/* 4 values */] },` : ""}
  ]}${showLegend ? "" : figma.code`
  showLegend={false}`}
/>`,
  imports: ['import { LineChart } from "@check-ins/ui"'],
  id: "line-chart",
  metadata: { nestable: true },
};
