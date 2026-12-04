// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=28-171
// source=src/components/Navigation/Navigation.tsx
// component=SideNavigation
import figma from "figma";
const instance = figma.selectedInstance;

const mode = instance.getEnum("Mode", { Expanded: "expanded", Collapsed: "collapsed" });
const items = instance.findConnectedInstances((n) => n.codeConnectId() === "nav-item").map((n) => n.executeTemplate().example);
const [a, b, c, d, e, f, g, h] = items;

export default {
  example: figma.code`<SideNavigation mode="${mode}" onModeChange={setMode}>${a ? figma.code`
  ${a}` : ""}${b ? figma.code`
  ${b}` : ""}${c ? figma.code`
  ${c}` : ""}${d ? figma.code`
  ${d}` : ""}${e ? figma.code`
  ${e}` : ""}${f ? figma.code`
  ${f}` : ""}${g ? figma.code`
  ${g}` : ""}${h ? figma.code`
  ${h}` : ""}
</SideNavigation>`,
  imports: ['import { NavItem, SideNavigation } from "@check-ins/ui"'],
  id: "side-navigation",
  metadata: { nestable: true },
};
