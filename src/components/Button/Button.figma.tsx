/* @ds-generated — Figma: Primary Buttons (238:2153) */
import figma from "@figma/code-connect";
import { Button } from "./Button";

figma.connect(Button, "https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=238-2153", {
  props: {
    variant: figma.enum("Type", {
      "Primary": "primary",
    }),
    size: figma.enum("Size", {
      "Full Width": "full",
      "Small": "small",
    }),
    hasIcon: figma.boolean("Has icon"),
    loading: figma.enum("State", {
      "Loading": true,
      "Default": false,
      "Disabled": false,
      "Focus": false,
      "Hover": false,
      "Pressed": false,
    }),
    children: figma.string("Label"),
  },
  example: ({ variant, size, hasIcon, loading, children }) => (
    <Button variant={variant} size={size} hasIcon={hasIcon} loading={loading as boolean}>{children}</Button>
  ),
});
