// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-768
// source=src/components/Career/Career.tsx
// component=AddProjectSlot
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");

export default {
  example: figma.code`<AddProjectSlot label="${label}" onClick={() => {}} />`,
  imports: ['import { AddProjectSlot } from "@check-ins/ui"'],
  id: "add-project-slot",
  metadata: { nestable: true },
};
