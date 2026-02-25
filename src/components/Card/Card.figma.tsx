import figma from "@figma/code-connect";
import { Card, CardSlot } from "./Card";

/**
 * Figma componentPropertyDefinitions（Card — 179:29234）
 *
 * | Figma Property | Type    | Figma 枚舉值                   | React prop | TypeScript type     |
 * |----------------|---------|-------------------------------|------------|---------------------|
 * | Slot No.       | VARIANT | 1 Slot, 2 Slots, 3 Slots      | slots      | "1" \| "2" \| "3"   |
 *
 * Note: Each slot contains a .Slot instance with INSTANCE_SWAP (Instance#189:584),
 * represented in React as children passed into <CardSlot>.
 */
figma.connect(
  Card,
  "https://www.figma.com/design/awmp5bjhM7himC7J6CFNZJ/?node-id=179-29234",
  {
    props: {
      slots: figma.enum("Slot No.", {
        "1 Slot": "1",
        "2 Slots": "2",
        "3 Slots": "3",
      }),
    },
    example: ({ slots }) => (
      <Card slots={slots}>
        {Array.from({ length: Number(slots ?? 1) }).map((_, i) => (
          <CardSlot key={i} />
        ))}
      </Card>
    ),
  }
);
