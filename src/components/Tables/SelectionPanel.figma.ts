// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-747
// source=src/components/Tables/Tables.tsx
// component=SelectionPanel
import figma from "figma";
const instance = figma.selectedInstance;

const heading = instance.getString("Heading");
const labels = instance
  .findConnectedInstances((n) => n.codeConnectId() === "tag")
  .map((n) => n.executeTemplate().metadata?.props?.label);
const show3 = instance.getBoolean("Show tag 3");
const show4 = instance.getBoolean("Show tag 4");
const visible = labels.filter((_, i) => i < 2 || (i === 2 && show3) || (i === 3 && show4));
const tag = (i: number) => (visible[i] ? figma.code`${i ? ", " : ""}"${String(visible[i])}"` : "");

export default {
  example: figma.code`<SelectionPanel heading="${heading}" tags={[${tag(0)}${tag(1)}${tag(2)}${tag(3)}]} />`,
  imports: ['import { SelectionPanel } from "@check-ins/ui"'],
  id: "selection-panel",
  metadata: { nestable: true },
};
