/**
 * Carousel — Figma ↔ Code mapping
 *
 * Figma file : Obra shadcn/ui kit community edition
 * File key   : awmp5bjhM7himC7J6CFNZJ
 * Nodes      :
 *   164:18291  Carousel — Slides=1 Slide
 *   164:18290  Carousel — Slides=2 Slides
 *   164:18292  Carousel — Slides=3 Slides
 *   164:18350  Carousel with Image
 * Last synced: 2026-02-26
 *
 * ─── Figma structure → component mapping ─────────────────────────────────
 *
 * Figma "Carousel" frame
 *   Figma "Slides" variant (1/2/3)
 *     → <Carousel> + <CarouselContent> + N × <CarouselItem>
 *       (slidesPerView controlled via CarouselItem basis-* class)
 *
 * Figma "Icon Button (arrow-left)"  → <CarouselPrevious>
 * Figma "Icon Button (arrow-right)" → <CarouselNext>
 * Figma "Card"                      → <CarouselItem> children
 *
 * ─── Visual tokens ────────────────────────────────────────────────────────
 * Icon Button  : border border-border, bg-background, shadow-sm, rounded-lg
 * Card         : border border-border, bg-card, shadow-sm, rounded-lg, p-4
 *
 * ─── Figma: "Slides" variant → CarouselItem className ────────────────────
 *   1 Slide   → basis-full
 *   2 Slides  → basis-1/2
 *   3 Slides  → basis-1/3
 * ──────────────────────────────────────────────────────────────────────────
 */

import figma from "@figma/code-connect";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "./Carousel";

// ── 1 Slide variant ───────────────────────────────────────────────────────
figma.connect(
  Carousel,
  "https://www.figma.com/design/awmp5bjhM7himC7J6CFNZJ/Obra-shadcn-ui-kit-community-edition--Community-?node-id=164-18291",
  {
    example: () => (
      <Carousel className="w-full max-w-sm mx-auto">
        <CarouselContent>
          {[1, 2, 3].map((i) => (
            <CarouselItem key={i}>
              <div className="flex aspect-square items-center justify-center rounded-lg border bg-card p-6 shadow-sm">
                <span className="text-4xl font-semibold">{i}</span>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    ),
  },
);

// ── 3 Slides variant ──────────────────────────────────────────────────────
figma.connect(
  Carousel,
  "https://www.figma.com/design/awmp5bjhM7himC7J6CFNZJ/Obra-shadcn-ui-kit-community-edition--Community-?node-id=164-18292",
  {
    example: () => (
      <Carousel className="w-full">
        <CarouselContent>
          {[1, 2, 3, 4, 5].map((i) => (
            <CarouselItem key={i} className="basis-1/3">
              <div className="flex aspect-square items-center justify-center rounded-lg border bg-card p-6 shadow-sm">
                <span className="text-4xl font-semibold">{i}</span>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    ),
  },
);
