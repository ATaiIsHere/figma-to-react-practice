import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type CarouselVisibleSlides = "1" | "2" | "3";

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Number of slides visible at once.
   * Maps to Figma: Slides = "1 Slide" | "2 Slides" | "3 Slides"
   */
  visibleSlides?: CarouselVisibleSlides;
  /** Content items (each child is treated as one slide) */
  children: React.ReactNode;
}

export interface CarouselContextValue {
  currentIndex: number;
  totalSlides: number;
  visibleCount: number;
  canGoPrev: boolean;
  canGoNext: boolean;
  goPrev: () => void;
  goNext: () => void;
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const ctx = React.useContext(CarouselContext);
  if (!ctx) throw new Error("useCarousel must be used within <Carousel>");
  return ctx;
}

// ---------------------------------------------------------------------------
// Carousel (root)
// ---------------------------------------------------------------------------

/**
 * Carousel component
 *
 * ## Figma componentPropertyDefinitions (Carousel — 164:18293)
 *
 * | Figma Property | Type    | Figma 枚舉值                     | React prop    | TypeScript type         |
 * |----------------|---------|----------------------------------|---------------|-------------------------|
 * | Slides         | VARIANT | 1 Slide, 2 Slides, 3 Slides      | visibleSlides | "1" \| "2" \| "3"       |
 */
export function Carousel({
  visibleSlides = "1",
  children,
  className,
  ...props
}: CarouselProps) {
  const items = React.Children.toArray(children);
  const visibleCount = Number(visibleSlides);
  const totalSlides = items.length;
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex + visibleCount < totalSlides;

  const goPrev = React.useCallback(() => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = React.useCallback(() => {
    setCurrentIndex((i) => Math.min(totalSlides - visibleCount, i + 1));
  }, [totalSlides, visibleCount]);

  // Keyboard support
  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    },
    [goPrev, goNext]
  );

  const ctx: CarouselContextValue = {
    currentIndex,
    totalSlides,
    visibleCount,
    canGoPrev,
    canGoNext,
    goPrev,
    goNext,
  };

  return (
    <CarouselContext.Provider value={ctx}>
      <div
        className={cn("flex flex-row items-center gap-4", className)}
        role="region"
        aria-label="carousel"
        onKeyDown={handleKeyDown}
        tabIndex={0}
        {...props}
      >
        {/* Previous button — flex sibling (Figma: Icon Button left) */}
        <CarouselPrevious />

        {/* Slide track */}
        <div className="flex-1 overflow-hidden rounded-[var(--radius)]">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{
              transform: `translateX(-${(currentIndex * 100) / visibleCount}%)`,
            }}
          >
            {items.map((item, idx) => (
              <div
                key={idx}
                className="shrink-0"
                style={{ width: `${100 / visibleCount}%` }}
                role="group"
                aria-label={`Slide ${idx + 1} of ${totalSlides}`}
                aria-hidden={
                  idx < currentIndex || idx >= currentIndex + visibleCount
                }
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Next button — flex sibling (Figma: Icon Button right) */}
        <CarouselNext />
      </div>
    </CarouselContext.Provider>
  );
}
Carousel.displayName = "Carousel";

// ---------------------------------------------------------------------------
// CarouselPrevious
// ---------------------------------------------------------------------------

export interface CarouselNavigationButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const CarouselPrevious = React.forwardRef<
  HTMLButtonElement,
  CarouselNavigationButtonProps
>(({ className, onClick, ...props }, ref) => {
  const { canGoPrev, goPrev } = useCarousel();

  return (
    <button
      ref={ref}
      aria-label="Previous slide"
      disabled={!canGoPrev}
      onClick={(e) => {
        goPrev();
        onClick?.(e);
      }}
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius)] border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] shadow-sm transition-colors",
        "hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-foreground)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      <ChevronLeft className="h-4 w-4" />
    </button>
  );
});
CarouselPrevious.displayName = "CarouselPrevious";

// ---------------------------------------------------------------------------
// CarouselNext
// ---------------------------------------------------------------------------

export const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  CarouselNavigationButtonProps
>(({ className, onClick, ...props }, ref) => {
  const { canGoNext, goNext } = useCarousel();

  return (
    <button
      ref={ref}
      aria-label="Next slide"
      disabled={!canGoNext}
      onClick={(e) => {
        goNext();
        onClick?.(e);
      }}
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius)] border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] shadow-sm transition-colors",
        "hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-foreground)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      <ChevronRight className="h-4 w-4" />
    </button>
  );
});
CarouselNext.displayName = "CarouselNext";

// ---------------------------------------------------------------------------
// CarouselContent
// ---------------------------------------------------------------------------

export interface CarouselContentProps
  extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * Optional wrapper for carousel slide content.
 * Can wrap individual slide items for consistent padding/styling.
 */
export const CarouselContent = React.forwardRef<
  HTMLDivElement,
  CarouselContentProps
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("p-2", className)}
    {...props}
  />
));
CarouselContent.displayName = "CarouselContent";
