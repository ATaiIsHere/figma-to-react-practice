import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// buttonVariants
// Figma source: Obra shadcn/ui kit — Button component set (node 9:1071)
// Variant × Size × Roundness × State
// ---------------------------------------------------------------------------

export const buttonVariants = cva(
  // Base styles shared across all variants
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium",
    "transition-colors duration-150",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      /** Figma: Variant */
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90 active:bg-primary/80",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 active:bg-secondary/70",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground active:bg-accent/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground active:bg-accent/80",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 active:bg-destructive/80",
      },
      /** Figma: Size — Mini=24px, Small=32px, Default=36px, Large=40px, Extra Large=48px */
      size: {
        mini: "h-6 px-3 text-xs [&_svg]:size-3",
        sm: "h-8 px-3 text-sm [&_svg]:size-3.5",
        default: "h-9 px-4 text-sm [&_svg]:size-4",
        lg: "h-10 px-6 text-base [&_svg]:size-4",
        xl: "h-12 px-8 text-base [&_svg]:size-5",
      },
      /** Figma: Roundness */
      rounded: {
        default: "rounded-md",
        full: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
      rounded: "default",
    },
  },
);

// ---------------------------------------------------------------------------
// ButtonProps
// ---------------------------------------------------------------------------

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Renders as icon-only button (square aspect ratio) */
  iconOnly?: boolean;
}

// ---------------------------------------------------------------------------
// Button
// ---------------------------------------------------------------------------

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, rounded, iconOnly, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          buttonVariants({ variant, size, rounded }),
          // Icon-only: remove horizontal padding and make square
          iconOnly && {
            mini: "w-6 px-0",
            sm: "w-8 px-0",
            default: "w-9 px-0",
            lg: "w-10 px-0",
            xl: "w-12 px-0",
          }[size ?? "default"],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button };
