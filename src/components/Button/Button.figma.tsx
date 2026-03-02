/**
 * Button — Figma ↔ Code mapping
 *
 * Figma file : Obra shadcn/ui kit community edition
 * File key   : awmp5bjhM7himC7J6CFNZJ
 * Node       : 9:1071  (Button component set frame)
 * Last synced: 2026-02-25
 *
 * ─── Figma property → prop mapping ───────────────────────────────────────
 *
 * Figma "Variant"   → variant
 *   Primary         → "primary"
 *   Secondary       → "secondary"
 *   Outline         → "outline"
 *   Ghost           → "ghost"
 *   Destructive     → "destructive"
 *
 * Figma "Size"      → size
 *   Mini            → "mini"     (height: 24px)
 *   Small           → "sm"       (height: 32px)
 *   Default         → "default"  (height: 36px)
 *   Large           → "lg"       (height: 40px)
 *   Extra Large     → "xl"       (height: 48px)
 *
 * Figma "Roundness" → rounded
 *   Default         → "default"  (rounded-md)
 *   Round           → "full"     (rounded-full)
 *
 * Figma "State"     → (handled via CSS pseudo-classes / disabled prop)
 *   Default         → —
 *   Hover & Active  → :hover / :active  (Tailwind hover:/active: utilities)
 *   Focus           → :focus-visible    (focus-visible:ring-*)
 *   Disabled        → disabled prop     (pointer-events-none + opacity-50)
 * ──────────────────────────────────────────────────────────────────────────
 */

import figma from "@figma/code-connect";
import { Button } from "./Button";

// ── Variant enum ──────────────────────────────────────────────────────────
figma.connect(Button, "https://www.figma.com/design/awmp5bjhM7himC7J6CFNZJ/Obra-shadcn-ui-kit-community-edition--Community-?node-id=9-1071", {
  props: {
    variant: figma.enum("Variant", {
      Primary: "primary",
      Secondary: "secondary",
      Outline: "outline",
      Ghost: "ghost",
      Destructive: "destructive",
    }),
    size: figma.enum("Size", {
      Mini: "mini",
      Small: "sm",
      Default: "default",
      Large: "lg",
      "Extra Large": "xl",
    }),
    rounded: figma.enum("Roundness", {
      Default: "default",
      Round: "full",
    }),
    disabled: figma.enum("State", {
      Disabled: true,
    }),
    children: figma.string("Label"),
  },
  example: ({ variant, size, rounded, disabled, children }) => (
    <Button
      variant={variant}
      size={size}
      rounded={rounded}
      disabled={disabled}
    >
      {children}
    </Button>
  ),
});
