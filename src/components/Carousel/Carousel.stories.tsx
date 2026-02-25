import type { Meta, StoryObj } from "@storybook/react";
import { Carousel, CarouselContent } from "./Carousel";

const meta: Meta<typeof Carousel> = {
  title: "Components/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  argTypes: {
    visibleSlides: {
      control: "select",
      options: ["1", "2", "3"],
      description:
        "Number of slides visible at once (maps to Figma: Slides = 1 Slide / 2 Slides / 3 Slides)",
      table: {
        defaultValue: { summary: "1" },
      },
    },
  },
  args: {
    visibleSlides: "1",
  },
  decorators: [
    (Story) => (
      <div className="max-w-xl p-4">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Carousel>;

// ─── Slides ────────────────────────────────────────────────────────────────

const ITEMS = [
  { label: "Slide 1", bg: "bg-neutral-100" },
  { label: "Slide 2", bg: "bg-neutral-200" },
  { label: "Slide 3", bg: "bg-neutral-300" },
  { label: "Slide 4", bg: "bg-neutral-400" },
];

function SlideCard({ label, bg }: { label: string; bg: string }) {
  return (
    <div
      className={`${bg} flex h-48 items-center justify-center rounded-lg text-lg font-semibold text-neutral-700`}
    >
      {label}
    </div>
  );
}

export const OneSlide: Story = {
  name: "1 Slide (Figma: Slides=1 Slide)",
  args: { visibleSlides: "1" },
  render: (args) => (
    <Carousel {...args}>
      {ITEMS.map((item) => (
        <CarouselContent key={item.label}>
          <SlideCard {...item} />
        </CarouselContent>
      ))}
    </Carousel>
  ),
};

export const TwoSlides: Story = {
  name: "2 Slides (Figma: Slides=2 Slides)",
  args: { visibleSlides: "2" },
  render: (args) => (
    <Carousel {...args}>
      {ITEMS.map((item) => (
        <CarouselContent key={item.label}>
          <SlideCard {...item} />
        </CarouselContent>
      ))}
    </Carousel>
  ),
};

export const ThreeSlides: Story = {
  name: "3 Slides (Figma: Slides=3 Slides)",
  args: { visibleSlides: "3" },
  render: (args) => (
    <Carousel {...args}>
      {ITEMS.map((item) => (
        <CarouselContent key={item.label}>
          <SlideCard {...item} />
        </CarouselContent>
      ))}
    </Carousel>
  ),
};

// ─── Playground ────────────────────────────────────────────────────────────

export const Playground: Story = {
  render: (args) => (
    <Carousel {...args}>
      {ITEMS.map((item) => (
        <CarouselContent key={item.label}>
          <SlideCard {...item} />
        </CarouselContent>
      ))}
    </Carousel>
  ),
};

// ─── All variants showcase ────────────────────────────────────────────────

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-4">
      {(["1", "2", "3"] as const).map((v) => (
        <div key={v}>
          <p className="mb-2 text-sm font-medium text-neutral-500">
            Slides = {v} Slide{v !== "1" ? "s" : ""}
          </p>
          <Carousel visibleSlides={v}>
            {ITEMS.map((item) => (
              <CarouselContent key={item.label}>
                <SlideCard {...item} />
              </CarouselContent>
            ))}
          </Carousel>
        </div>
      ))}
    </div>
  ),
};
