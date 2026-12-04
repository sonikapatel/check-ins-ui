// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-179
// source=src/components/Tabs/Tabs.tsx
// component=Tab
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");
const active = instance.getEnum("State", { Default: false, Hover: false, Active: true });

export default {
  example: figma.code`<Tab label="${label}"${active ? " active" : ""} />`,
  imports: ['import { Tab } from "@check-ins/ui"'],
  id: "tab",
  metadata: { nestable: true },
};
