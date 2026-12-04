// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=42-456
// source=src/components/Merchandising/Merchandising.tsx
// component=PromoBanner
import figma from "figma";
const instance = figma.selectedInstance;

const audience = instance.getEnum("Audience", { Employee: "employee", Manager: "manager" });
const showIllustration = instance.getBoolean("Show illustration");
const text = (name: string) => {
  const t = instance.findText(name);
  return "textContent" in t ? t.textContent : "";
};
let badge: Record<string, unknown> = {};
const b = instance.findInstance("Badge");
if (b && b.type === "INSTANCE") badge = b.executeTemplate().metadata?.props ?? {};
const tone = audience === "manager" ? "success" : "info";

export default {
  example: figma.code`<PromoBanner
  audience="${audience}"
  overline="${text("Overline")}"
  badge={{ label: "${String(badge.label ?? "")}", tone: "${tone}" }}
  title="${text("Title")}"
  body="${text("Body")}"${audience === "manager" ? figma.code`
  onBookDemo={() => {}}` : ""}
  onLearnMore={() => setLearnMoreOpen(true)}${showIllustration ? figma.code`
  illustration={<img src="…" alt="" />}` : figma.code`
  showIllustration={false}`}
/>`,
  imports: ['import { PromoBanner } from "@check-ins/ui"'],
  id: "promo-banner",
  metadata: { nestable: true },
};
