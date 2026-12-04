// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-758
// source=src/components/Career/Career.tsx
// component=DayHeader
import figma from "figma";
const instance = figma.selectedInstance;

const date = instance.getString("Date");
const weekday = instance.getString("Weekday");

export default {
  example: figma.code`<DayHeader date="${date}" weekday="${weekday}" />`,
  imports: ['import { DayHeader } from "@check-ins/ui"'],
  id: "day-header",
  metadata: { nestable: true },
};
