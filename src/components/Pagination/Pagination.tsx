import * as React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Pagination (nav container)
// ---------------------------------------------------------------------------

export interface PaginationProps extends React.HTMLAttributes<HTMLElement> {}

/**
 * Pagination root nav element.
 *
 * ## Figma componentPropertyDefinitions (Pagination — 133:11358)
 *
 * | Figma Property | Type    | Figma 枚舉值         | React component               | Notes                         |
 * |----------------|---------|---------------------|-------------------------------|-------------------------------|
 * | Type           | VARIANT | Previous, Next      | PaginationPrevious / PaginationNext | Each direction is a sub-component |
 * | State          | VARIANT | Regular, Disabled   | disabled prop                 | State=Disabled → disabled=true |
 */
export function Pagination({ className, ...props }: PaginationProps) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}
Pagination.displayName = "Pagination";

// ---------------------------------------------------------------------------
// PaginationContent
// ---------------------------------------------------------------------------

export interface PaginationContentProps
  extends React.HTMLAttributes<HTMLUListElement> {}

export const PaginationContent = React.forwardRef<
  HTMLUListElement,
  PaginationContentProps
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cn("flex flex-row items-center gap-1", className)}
    {...props}
  />
));
PaginationContent.displayName = "PaginationContent";

// ---------------------------------------------------------------------------
// PaginationItem
// ---------------------------------------------------------------------------

export interface PaginationItemProps
  extends React.HTMLAttributes<HTMLLIElement> {}

export const PaginationItem = React.forwardRef<
  HTMLLIElement,
  PaginationItemProps
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn("", className)} {...props} />
));
PaginationItem.displayName = "PaginationItem";

// ---------------------------------------------------------------------------
// PaginationButton
// ---------------------------------------------------------------------------

export interface PaginationButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Whether this page is the currently active page.
   * Maps to Figma: Active = "On" | "Off"
   * componentSet: 133:12195
   */
  active?: boolean;
}

/**
 * ## Figma componentPropertyDefinitions (Pagination Button — 133:12195)
 *
 * | Figma Property | Type    | Figma 枚舉值 | React prop | TypeScript type |
 * |----------------|---------|-------------|------------|-----------------|
 * | Active         | VARIANT | On, Off     | active     | boolean         |
 */
export const PaginationButton = React.forwardRef<
  HTMLButtonElement,
  PaginationButtonProps
>(({ active = false, className, children, ...props }, ref) => (
  <button
    ref={ref}
    aria-current={active ? "page" : undefined}
    className={cn(
      "inline-flex h-9 min-w-9 items-center justify-center rounded-[var(--radius)] px-3 text-sm font-medium transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      active
        ? "border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] shadow-xs"
        : "hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-foreground)] text-[var(--color-foreground)]",
      className
    )}
    {...props}
  >
    {children}
  </button>
));
PaginationButton.displayName = "PaginationButton";

// ---------------------------------------------------------------------------
// PaginationPrevious  (Type=Previous)
// ---------------------------------------------------------------------------

export interface PaginationPreviousProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const PaginationPrevious = React.forwardRef<
  HTMLButtonElement,
  PaginationPreviousProps
>(({ className, ...props }, ref) => (
  <button
    ref={ref}
    aria-label="Go to previous page"
    className={cn(
      "inline-flex h-9 items-center justify-center gap-1 rounded-[var(--radius)] px-3 text-sm font-medium transition-colors",
      "text-[var(--color-foreground)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-foreground)]",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      className
    )}
    {...props}
  >
    <ChevronLeft className="h-4 w-4" />
    <span>Previous</span>
  </button>
));
PaginationPrevious.displayName = "PaginationPrevious";

// ---------------------------------------------------------------------------
// PaginationNext  (Type=Next)
// ---------------------------------------------------------------------------

export interface PaginationNextProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const PaginationNext = React.forwardRef<
  HTMLButtonElement,
  PaginationNextProps
>(({ className, ...props }, ref) => (
  <button
    ref={ref}
    aria-label="Go to next page"
    className={cn(
      "inline-flex h-9 items-center justify-center gap-1 rounded-[var(--radius)] px-3 text-sm font-medium transition-colors",
      "text-[var(--color-foreground)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-foreground)]",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      className
    )}
    {...props}
  >
    <span>Next</span>
    <ChevronRight className="h-4 w-4" />
  </button>
));
PaginationNext.displayName = "PaginationNext";

// ---------------------------------------------------------------------------
// PaginationEllipsis (code-only — no Figma counterpart)
// ---------------------------------------------------------------------------

export interface PaginationEllipsisProps
  extends React.HTMLAttributes<HTMLSpanElement> {}

/**
 * ↓ code-only：Figma 無此元件，純前端擴充
 */
export function PaginationEllipsis({ className, ...props }: PaginationEllipsisProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center text-[var(--color-muted-foreground)]",
        className
      )}
      {...props}
    >
      <MoreHorizontal className="h-4 w-4" />
      <span className="sr-only">More pages</span>
    </span>
  );
}
PaginationEllipsis.displayName = "PaginationEllipsis";
