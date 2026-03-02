import type { Meta, StoryObj } from "@storybook/react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "./Carousel";

// ─────────────────────────────────────────────────────────────────────────────
// Meta
// Figma: Obra shadcn/ui kit — Carousel (node 842:52056)
// ─────────────────────────────────────────────────────────────────────────────

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/awmp5bjhM7himC7J6CFNZJ/Obra-shadcn-ui-kit-community-edition--Community-?node-id=842-52056",
    },
  },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Slide card helper ────────────────────────────────────────────────────
function SlideCard({ number }: { number: number }) {
  return (
    <div className="flex aspect-square h-48 w-full items-center justify-center rounded-lg border bg-card shadow-sm">
      <span className="text-4xl font-semibold text-foreground">{number}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Figma: Slides=1 Slide
// ─────────────────────────────────────────────────────────────────────────────

export const OneSlide: Story = {
  name: "1 Slide (Figma: Slides=1 Slide)",
  render: () => (
    <div className="flex justify-center px-16">
      <Carousel className="w-full max-w-sm">
        <CarouselContent>
          {[1, 2, 3, 4, 5].map((i) => (
            <CarouselItem key={i}>
              <SlideCard number={i} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Figma: Slides=2 Slides
// ─────────────────────────────────────────────────────────────────────────────

export const TwoSlides: Story = {
  name: "2 Slides (Figma: Slides=2 Slides)",
  render: () => (
    <div className="flex justify-center px-16">
      <Carousel className="w-full max-w-lg">
        <CarouselContent>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <CarouselItem key={i} className="basis-1/2">
              <SlideCard number={i} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Figma: Slides=3 Slides
// ─────────────────────────────────────────────────────────────────────────────

export const ThreeSlides: Story = {
  name: "3 Slides (Figma: Slides=3 Slides)",
  render: () => (
    <div className="flex justify-center px-16">
      <Carousel className="w-full max-w-2xl">
        <CarouselContent>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <CarouselItem key={i} className="basis-1/3">
              <SlideCard number={i} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Figma: Carousel with Image
// ─────────────────────────────────────────────────────────────────────────────

export const WithImage: Story = {
  name: "With Image (Figma: Carousel with Image)",
  render: () => (
    <div className="flex justify-center px-16">
      <Carousel className="w-full max-w-sm">
        <CarouselContent>
          {[
            "https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=400&auto=format",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&auto=format",
            "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&auto=format",
          ].map((src, i) => (
            <CarouselItem key={i}>
              <div className="overflow-hidden rounded-lg border shadow-sm">
                <img
                  src={src}
                  alt={`Slide ${i + 1}`}
                  className="h-48 w-full object-cover"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Rich content cards
// ─────────────────────────────────────────────────────────────────────────────

export const RichContent: Story = {
  name: "Rich Content Cards",
  render: () => (
    <div className="flex justify-center px-16">
      <Carousel className="w-full max-w-sm">
        <CarouselContent>
          {[
            { title: "Design", desc: "Create beautiful interfaces" },
            { title: "Develop", desc: "Build with modern tools" },
            { title: "Deploy", desc: "Ship with confidence" },
          ].map((item, i) => (
            <CarouselItem key={i}>
              <div className="flex flex-col gap-2 rounded-lg border bg-card p-6 shadow-sm">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
};
