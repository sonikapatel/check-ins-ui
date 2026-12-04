// url=https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=26-407
// source=src/components/Button/Button.tsx
// component=Button
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");
const variant = instance.getEnum("Variant", {
  Primary: "primary",
  Secondary: "secondary",
  Ghost: "ghost",
});
const size = instance.getEnum("Size", { sm: "sm", md: "md" });
const shape = instance.getEnum("Shape", { Rounded: "rounded", Pill: "pill" });
// Hover / Pressed / Focus are CSS states in code. Only Disabled becomes a prop.
const disabled = instance.getEnum("State", {
  Default: false,
  Hover: false,
  Pressed: false,
  Focus: false,
  Disabled: true,
});

// Icons: the code prop takes the icon name, which the Icon template passes up as metadata.
let leadingIcon;
if (instance.getBoolean("Show leading icon")) {
  const icon = instance.getInstanceSwap("Leading icon");
  if (icon && icon.type === "INSTANCE") leadingIcon = icon.executeTemplate().metadata?.props?.name;
}
let trailingIcon;
if (instance.getBoolean("Show trailing icon")) {
  const icon = instance.getInstanceSwap("Trailing icon");
  if (icon && icon.type === "INSTANCE") trailingIcon = icon.executeTemplate().metadata?.props?.name;
}

export default {
  example: figma.code`<Button
  label="${label}"
  variant="${variant}"
  size="${size}"
  shape="${shape}"${leadingIcon ? figma.code`
  leadingIcon="${leadingIcon}"` : ""}${trailingIcon ? figma.code`
  trailingIcon="${trailingIcon}"` : ""}${disabled ? figma.code`
  disabled` : ""}
/>`,
  imports: ['import { Button } from "@check-ins/ui"'],
  id: "button",
  metadata: { nestable: true, props: { label } },
};
