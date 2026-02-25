import figma from "@figma/code-connect";
import { Carousel, CarouselContent } from "./Carousel";

/**
 * Figma componentPropertyDefinitions（Carousel — 164:18293）
 *
 * Props 對照表：
 * | Figma Property | Type    | Figma 枚舉值                     | React prop    | TypeScript type       |
 * |----------------|---------|----------------------------------|---------------|-----------------------|
 * | Slides         | VARIANT | 1 Slide, 2 Slides, 3 Slides      | visibleSlides | "1" \| "2" \| "3"    |
 *
 * Layout 結構表（根節點: 164:18291 "Slides=1 Slide"）：
 * | 節點          | layout.mode | children 順序                  | sizing          | 備註             |
 * |---------------|-------------|-------------------------------|-----------------|------------------|
 * | 根節點        | row         | [Icon Button, Card, Icon Button] | fixed (342×200) | flex flex-row, gap-4, items-center |
 * | Icon Button   | row         | [icon]                         | hug             | shrink-0, 左側 prev 按鈕 |
 * | Card          | column      | [text]                         | fill (flex-1)   | flex-1 overflow-hidden |
 * | Icon Button   | row         | [icon]                         | hug             | shrink-0, 右側 next 按鈕 |
 */
figma.connect(
  Carousel,
  "https://www.figma.com/design/awmp5bjhM7himC7J6CFNZJ/?node-id=164-18293",
  {
    props: {
      visibleSlides: figma.enum("Slides", {
        "1 Slide": "1",
        "2 Slides": "2",
        "3 Slides": "3",
      }),
    },
    example: ({ visibleSlides }) => (
      <Carousel visibleSlides={visibleSlides}>
        <CarouselContent>Slide 1</CarouselContent>
        <CarouselContent>Slide 2</CarouselContent>
        <CarouselContent>Slide 3</CarouselContent>
      </Carousel>
    ),
  }
);
