/**
 * Carousel
 *
 * Figma source : Obra shadcn/ui kit community edition
 * File key     : awmp5bjhM7himC7J6CFNZJ
 * Node         : 842:52056  (Carousel page)
 * Last synced  : 2026-02-26
 *
 * Structure (shadcn/ui pattern):
 *   <Carousel>
 *     <CarouselContent>
 *       <CarouselItem>…</CarouselItem>
 *     </CarouselContent>
 *     <CarouselPrevious />
 *     <CarouselNext />
 *   </Carousel>
 */

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// ─────────────────────────────────────────────────────────────────────────────
// Context
// ─────────────────────────────────────────────────────────────────────────────

interface CarouselContextValue {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  scrollPrev: () => void;
  scrollNext: () => void;
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const ctx = React.useContext(CarouselContext);
  if (!ctx) throw new Error("useCarousel must be used within <Carousel>");
  return ctx;
}

// ─────────────────────────────────────────────────────────────────────────────
// Carousel (root)
// ─────────────────────────────────────────────────────────────────────────────

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Accessible label for the carousel region */
  "aria-label"?: string;
}

const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  ({ className, children, ...props }, ref) => {
    const scrollRef = React.useRef<HTMLDivElement>(null);
    const [canScrollPrev, setCanScrollPrev] = React.useState(false);
    const [canScrollNext, setCanScrollNext] = React.useState(true);

    const updateScrollState = React.useCallback(() => {
      const el = scrollRef.current;
      if (!el) return;
      setCanScrollPrev(el.scrollLeft > 4);
      setCanScrollNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
    }, []);

    React.useEffect(() => {
      const el = scrollRef.current;
      if (!el) return;
      updateScrollState();
      el.addEventListener("scroll", updateScrollState, { passive: true });
      const ro = new ResizeObserver(updateScrollState);
      ro.observe(el);
      return () => {
        el.removeEventListener("scroll", updateScrollState);
        ro.disconnect();
      };
    }, [updateScrollState]);

    const scrollPrev = React.useCallback(() => {
      const el = scrollRef.current;
      if (!el) return;
      el.scrollBy({ left: -el.clientWidth, behavior: "smooth" });
    }, []);

    const scrollNext = React.useCallback(() => {
      const el = scrollRef.current;
      if (!el) return;
      el.scrollBy({ left: el.clientWidth, behavior: "smooth" });
    }, []);

    // Keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); scrollPrev(); }
      if (e.key === "ArrowRight") { e.preventDefault(); scrollNext(); }
    };

    return (
      <CarouselContext.Provider
        value={{ scrollRef, canScrollPrev, canScrollNext, scrollPrev, scrollNext }}
      >
        <div
          ref={ref}
          role="region"
          aria-roledescription="carousel"
          aria-label={props["aria-label"] ?? "carousel"}
          className={cn("relative", className)}
          onKeyDownCapture={handleKeyDown}
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  },
);
Carousel.displayName = "Carousel";

// ─────────────────────────────────────────────────────────────────────────────
// CarouselContent
// ─────────────────────────────────────────────────────────────────────────────

export interface CarouselContentProps extends React.HTMLAttributes<HTMLDivElement> {}

const CarouselContent = React.forwardRef<HTMLDivElement, CarouselContentProps>(
  ({ className, ...props }, _ref) => {
    const { scrollRef } = useCarousel();
    return (
      <div className="overflow-hidden">
        <div
          ref={scrollRef}
          className={cn(
            "flex -ml-4 flex-row overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            className,
          )}
          {...props}
        />
      </div>
    );
  },
);
CarouselContent.displayName = "CarouselContent";

// ─────────────────────────────────────────────────────────────────────────────
// CarouselItem
// ─────────────────────────────────────────────────────────────────────────────

export interface CarouselItemProps extends React.HTMLAttributes<HTMLDivElement> {}

const CarouselItem = React.forwardRef<HTMLDivElement, CarouselItemProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="slide"
        className={cn(
          "min-w-0 shrink-0 grow-0 snap-start pl-4 basis-full",
          className,
        )}
        {...props}
      />
    );
  },
);
CarouselItem.displayName = "CarouselItem";

// ─────────────────────────────────────────────────────────────────────────────
// CarouselPrevious / CarouselNext
// Figma: Icon Button with arrow-left/arrow-right, border, shadow-sm, rounded-lg
// ─────────────────────────────────────────────────────────────────────────────

export interface CarouselButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const carouselButtonBase =
  "inline-flex items-center justify-center size-9 rounded-lg border border-border bg-background shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

const CarouselPrevious = React.forwardRef<HTMLButtonElement, CarouselButtonProps>(
  ({ className, onClick, ...props }, ref) => {
    const { canScrollPrev, scrollPrev } = useCarousel();
    return (
      <button
        ref={ref}
        aria-label="Previous slide"
        className={cn(
          carouselButtonBase,
          "absolute -left-12 top-1/2 -translate-y-1/2",
          className,
        )}
        disabled={!canScrollPrev}
        onClick={(e) => { scrollPrev(); onClick?.(e); }}
        {...props}
      >
        <ChevronLeft className="size-5" />
      </button>
    );
  },
);
CarouselPrevious.displayName = "CarouselPrevious";

const CarouselNext = React.forwardRef<HTMLButtonElement, CarouselButtonProps>(
  ({ className, onClick, ...props }, ref) => {
    const { canScrollNext, scrollNext } = useCarousel();
    return (
      <button
        ref={ref}
        aria-label="Next slide"
        className={cn(
          carouselButtonBase,
          "absolute -right-12 top-1/2 -translate-y-1/2",
          className,
        )}
        disabled={!canScrollNext}
        onClick={(e) => { scrollNext(); onClick?.(e); }}
        {...props}
      >
        <ChevronRight className="size-5" />
      </button>
    );
  },
);
CarouselNext.displayName = "CarouselNext";

// ─────────────────────────────────────────────────────────────────────────────

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  useCarousel,
};
