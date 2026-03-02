import type { Meta, StoryObj } from "@storybook/react";
import { Search, Plus, Trash2, ArrowRight } from "lucide-react";
import { Button } from "./Button";

// ─────────────────────────────────────────────────────────────────────────────
// Meta
// Figma: Obra shadcn/ui kit — Button (node 9:1071)
// ─────────────────────────────────────────────────────────────────────────────

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/awmp5bjhM7himC7J6CFNZJ/Obra-shadcn-ui-kit-community-edition--Community-?node-id=9-1071",
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost", "destructive"],
      description: "Figma: Variant",
    },
    size: {
      control: "select",
      options: ["mini", "sm", "default", "lg", "xl"],
      description: "Figma: Size — mini=24px, sm=32px, default=36px, lg=40px, xl=48px",
    },
    rounded: {
      control: "select",
      options: ["default", "full"],
      description: "Figma: Roundness",
    },
    disabled: {
      control: "boolean",
      description: "Figma: State=Disabled",
    },
  },
  args: {
    variant: "primary",
    size: "default",
    rounded: "default",
    disabled: false,
    children: "Button",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─────────────────────────────────────────────────────────────────────────────
// Default
// ─────────────────────────────────────────────────────────────────────────────

export const Default: Story = {};

// ─────────────────────────────────────────────────────────────────────────────
// Variants — Figma: Variant
// ─────────────────────────────────────────────────────────────────────────────

export const Primary: Story = {
  args: { variant: "primary", children: "Primary" },
};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Secondary" },
};

export const Outline: Story = {
  args: { variant: "outline", children: "Outline" },
};

export const Ghost: Story = {
  args: { variant: "ghost", children: "Ghost" },
};

export const Destructive: Story = {
  args: { variant: "destructive", children: "Destructive" },
};

// ─────────────────────────────────────────────────────────────────────────────
// Sizes — Figma: Size
// ─────────────────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: "Sizes",
  render: () => (
    <div className="flex items-center gap-3">
      <Button size="mini">Mini</Button>
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra Large</Button>
    </div>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Roundness — Figma: Roundness
// ─────────────────────────────────────────────────────────────────────────────

export const Rounded: Story = {
  name: "Roundness",
  render: () => (
    <div className="flex items-center gap-3">
      <Button rounded="default">Default</Button>
      <Button rounded="full">Full Round</Button>
    </div>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// States — Figma: State
// ─────────────────────────────────────────────────────────────────────────────

export const Disabled: Story = {
  args: { disabled: true, children: "Disabled" },
};

// ─────────────────────────────────────────────────────────────────────────────
// With Icons
// ─────────────────────────────────────────────────────────────────────────────

export const WithLeadingIcon: Story = {
  name: "With Leading Icon",
  render: () => (
    <div className="flex items-center gap-3">
      <Button variant="primary">
        <Plus />
        Add item
      </Button>
      <Button variant="outline">
        <Search />
        Search
      </Button>
      <Button variant="destructive">
        <Trash2 />
        Delete
      </Button>
    </div>
  ),
};

export const WithTrailingIcon: Story = {
  name: "With Trailing Icon",
  render: () => (
    <Button variant="primary">
      Continue
      <ArrowRight />
    </Button>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// All Variants Grid
// ─────────────────────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: "All Variants",
  render: () => (
    <div className="flex flex-col gap-3">
      {(["primary", "secondary", "outline", "ghost", "destructive"] as const).map(
        (variant) => (
          <div key={variant} className="flex items-center gap-3">
            <Button variant={variant}>Default</Button>
            <Button variant={variant} rounded="full">
              Round
            </Button>
            <Button variant={variant} disabled>
              Disabled
            </Button>
          </div>
        ),
      )}
    </div>
  ),
};
