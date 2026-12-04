// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=30-113
// source=src/components/MetricTile/MetricTile.tsx
// component=MetricTile
import figma from "figma";
const instance = figma.selectedInstance;

const metric = instance.getString("Metric");
const value = instance.getString("Value");
const trend = instance.getEnum("Trend", { Neutral: "neutral", Up: "up", Down: "down" });

export default {
  example: figma.code`<MetricTile metric="${metric}" value="${value}" trend="${trend}" />`,
  imports: ['import { MetricTile } from "@check-ins/ui"'],
  id: "metric-tile",
  metadata: { nestable: true, props: { metric, value, trend } },
};
