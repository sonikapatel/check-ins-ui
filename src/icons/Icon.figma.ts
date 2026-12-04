// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=25-63
// source=src/icons/Icon.tsx
// component=Icon
import figma from "figma";
const instance = figma.selectedInstance;

// Glyph = Font Awesome 6 Free Solid name, same as the `name` prop in code.
const name = instance.getString("Glyph");
const size = instance.getEnum("Size", { "12": "12", "16": "16", "20": "20", "24": "24", "32": "32" });

export default {
  example: figma.code`<Icon name="${name}" size={${size}} />`,
  imports: ['import { Icon } from "@check-ins/ui"'],
  id: "icon",
  // `name` is passed up so parents (Button, IconButton…) can use it as a prop value.
  metadata: { nestable: true, props: { name } },
};
