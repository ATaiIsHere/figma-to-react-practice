import figma from "@figma/code-connect";
import { Button } from "./Button";

/**
 * Figma Code Connect mapping for the Button component.
 * Figma file: Obra shadcn/ui kit community edition
 * Node: Button (componentSet 9:1071)
 *
 * Figma Variant properties:
 *   - Variant:   Primary | Secondary | Outline | Ghost | Destructive
 *                (Note: "link" is a code-only variant, not in Figma)
 *   - Size:      Default | Small | Large | Extra Large | Mini
 *   - Roundness: Default | Full
 *   - State:     Default | Hover & Active | Focus | Disabled
 *
 * Mapping:
 *   - Figma "Primary"     → variant="default"
 *   - Figma "Default"     → size="default"
 *   - Figma "Small"       → size="sm"
 *   - Figma "Large"       → size="lg"
 *   - Figma "Extra Large" → size="xl"
 *   - Figma "Mini"        → size="mini"
 *   - Figma "Full"        → rounded="full"
 *   - Figma "Disabled"    → disabled={true}
 */
figma.connect(
  Button,
  "https://www.figma.com/design/awmp5bjhM7himC7J6CFNZJ/Obra-shadcn-ui-kit-community-edition--Community-?node-id=9-1071",
  {
    props: {
      variant: figma.enum("Variant", {
        Primary: "default",
        Secondary: "secondary",
        Outline: "outline",
        Ghost: "ghost",
        Destructive: "destructive",
      }),
      size: figma.enum("Size", {
        Default: "default",
        Small: "sm",
        Large: "lg",
        "Extra Large": "xl",
        Mini: "mini",
      }),
      rounded: figma.enum("Roundness", {
        Default: "default",
        Full: "full",
      }),
      disabled: figma.enum("State", {
        Disabled: true,
      }),
      children: figma.textContent("Label"),
    },
    example: ({ variant, size, rounded, disabled, children }) => (
      <Button variant={variant} size={size} rounded={rounded} disabled={disabled}>
        {children}
      </Button>
    ),
  }
);
