import * as React from "react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type CardSlots = "1" | "2" | "3";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Number of content slots in the card layout.
   * Maps to Figma: Slot No. = "1 Slot" | "2 Slots" | "3 Slots"
   *
   * When provided, renders the specified number of empty <CardSlot> sections.
   * Pass children instead to supply custom content.
   */
  slots?: CardSlots;
}

// ---------------------------------------------------------------------------
// Card (root)
// ---------------------------------------------------------------------------

/**
 * Card component
 *
 * ## Figma componentPropertyDefinitions (Card — 179:29234)
 *
 * | Figma Property | Type    | Figma 枚舉值                   | React prop | TypeScript type     |
 * |----------------|---------|-------------------------------|------------|---------------------|
 * | Slot No.       | VARIANT | 1 Slot, 2 Slots, 3 Slots      | slots      | "1" \| "2" \| "3"   |
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ slots, children, className, ...props }, ref) => {
    const content =
      children ??
      Array.from({ length: Number(slots ?? 1) }).map((_, i) => (
        <CardSlot key={i} />
      ));

    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-6 text-[var(--color-card-foreground)] shadow-sm",
          className
        )}
        {...props}
      >
        {content}
      </div>
    );
  }
);
Card.displayName = "Card";

// ---------------------------------------------------------------------------
// CardSlot  (maps to Figma .Slot placeholder)
// ---------------------------------------------------------------------------

export interface CardSlotProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CardSlot = React.forwardRef<HTMLDivElement, CardSlotProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex w-full items-center justify-center gap-2 rounded-[var(--radius)] min-h-10",
        className
      )}
      {...props}
    />
  )
);
CardSlot.displayName = "CardSlot";

// ---------------------------------------------------------------------------
// CardHeader  (code-only — common pattern, no Figma variant)
// ---------------------------------------------------------------------------

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * ↓ code-only：Figma 無此 slot variant，純前端擴充
 */
export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    />
  )
);
CardHeader.displayName = "CardHeader";

// ---------------------------------------------------------------------------
// CardTitle  (code-only)
// ---------------------------------------------------------------------------

export interface CardTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement> {}

/**
 * ↓ code-only：Figma 無此元件，純前端擴充
 */
export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        "text-lg font-semibold leading-none tracking-tight text-[var(--color-foreground)]",
        className
      )}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

// ---------------------------------------------------------------------------
// CardDescription  (code-only)
// ---------------------------------------------------------------------------

export interface CardDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement> {}

/**
 * ↓ code-only：Figma 無此元件，純前端擴充
 */
export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  CardDescriptionProps
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-[var(--color-muted-foreground)]", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

// ---------------------------------------------------------------------------
// CardContent  (code-only)
// ---------------------------------------------------------------------------

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * ↓ code-only：Figma 無此元件，純前端擴充
 */
export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

// ---------------------------------------------------------------------------
// CardFooter  (code-only)
// ---------------------------------------------------------------------------

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * ↓ code-only：Figma 無此元件，純前端擴充
 */
export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center pt-0", className)}
      {...props}
    />
  )
);
CardFooter.displayName = "CardFooter";
