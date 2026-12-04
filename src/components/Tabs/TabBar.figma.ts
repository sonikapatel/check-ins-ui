// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-180
// source=src/components/Tabs/Tabs.tsx
// component=TabBar
import figma from "figma";
const instance = figma.selectedInstance;

// Tab Bar holds Tab instances as children (no component property), so read them in order.
const tabs = instance.findConnectedInstances((n) => n.codeConnectId() === "tab");
const t1 = tabs[0]?.executeTemplate().example;
const t2 = tabs[1]?.executeTemplate().example;
const t3 = tabs[2]?.executeTemplate().example;
const t4 = tabs[3]?.executeTemplate().example;
const t5 = tabs[4]?.executeTemplate().example;

export default {
  example: figma.code`<TabBar aria-label="Describe these views">
  ${t1}${t2 ? figma.code`
  ${t2}` : ""}${t3 ? figma.code`
  ${t3}` : ""}${t4 ? figma.code`
  ${t4}` : ""}${t5 ? figma.code`
  ${t5}` : ""}
</TabBar>`,
  imports: ['import { TabBar, Tab } from "@check-ins/ui"'],
  id: "tab-bar",
  metadata: { nestable: true },
};
