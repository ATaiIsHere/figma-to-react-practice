import type { Meta, StoryObj } from "@storybook/react";
import {
  Card,
  CardSlot,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./Card";
import { Button } from "../Button/Button";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    slots: {
      control: "select",
      options: ["1", "2", "3"],
      description:
        "Number of content slots (maps to Figma: Slot No. = 1 Slot / 2 Slots / 3 Slots)",
      table: {
        defaultValue: { summary: "1" },
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm p-8">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Card>;

// ─── Figma Slot variants ───────────────────────────────────────────────────

export const OneSlot: Story = {
  name: "1 Slot (Figma: Slot No.=1 Slot)",
  args: { slots: "1" },
};

export const TwoSlots: Story = {
  name: "2 Slots (Figma: Slot No.=2 Slots)",
  args: { slots: "2" },
};

export const ThreeSlots: Story = {
  name: "3 Slots (Figma: Slot No.=3 Slots)",
  args: { slots: "3" },
};

// ─── Composed examples ─────────────────────────────────────────────────────

export const SimpleCard: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>
          This is a description for the card component.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-neutral-600">
          Card body content goes here. You can place any content inside.
        </p>
      </CardContent>
    </Card>
  ),
};

export const WithFooter: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-neutral-600">
          Click below to view your notifications.
        </p>
      </CardContent>
      <CardFooter className="gap-2 pt-4">
        <Button variant="default" size="sm">
          View All
        </Button>
        <Button variant="ghost" size="sm">
          Dismiss
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const WithSlots: Story = {
  render: () => (
    <Card>
      <CardSlot>
        <span className="text-sm font-medium">Slot content A</span>
      </CardSlot>
      <CardSlot>
        <span className="text-sm font-medium">Slot content B</span>
      </CardSlot>
    </Card>
  ),
};

// ─── All Slot variants showcase ────────────────────────────────────────────

export const AllSlotVariants: Story = {
  decorators: [
    (Story) => (
      <div className="p-8">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className="flex flex-wrap gap-6">
      {(["1", "2", "3"] as const).map((s) => (
        <div key={s} className="max-w-xs flex-1">
          <p className="mb-2 text-sm font-medium text-neutral-500">
            Slot No. = {s} Slot{s !== "1" ? "s" : ""}
          </p>
          <Card slots={s} />
        </div>
      ))}
    </div>
  ),
};
