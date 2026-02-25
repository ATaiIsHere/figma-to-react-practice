import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "secondary", "outline", "ghost", "destructive", "link"],
      description: "Button style variant (maps to Figma Variant property)",
      table: {
        defaultValue: { summary: "default" },
      },
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg", "xl", "mini", "icon"],
      description: "Button size (maps to Figma Size property: Default/Small/Large/Extra Large/Mini)",
      table: {
        defaultValue: { summary: "default" },
      },
    },
    rounded: {
      control: "select",
      options: ["default", "full"],
      description: "Border radius style (maps to Figma Roundness property)",
      table: {
        defaultValue: { summary: "default" },
      },
    },
    disabled: {
      control: "boolean",
      description: "Disabled state (maps to Figma State=Disabled)",
    },
    children: {
      control: "text",
    },
  },
  args: {
    children: "Button",
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// ─── Default ───────────────────────────────────────────────────────────────

export const Default: Story = {};

// ─── All Variants ──────────────────────────────────────────────────────────

export const Primary: Story = {
  args: { variant: "default", children: "Primary" },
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

export const Link: Story = {
  args: { variant: "link", children: "Link" },
};

// ─── Sizes ─────────────────────────────────────────────────────────────────

export const Small: Story = {
  args: { size: "sm", children: "Small" },
};

export const Large: Story = {
  args: { size: "lg", children: "Large" },
};

export const Icon: Story = {
  args: { size: "icon", children: "+" , "aria-label": "add" },
};

// ─── Roundness ─────────────────────────────────────────────────────────────

export const FullRounded: Story = {
  args: { rounded: "full", children: "Rounded Full" },
};

// ─── State ─────────────────────────────────────────────────────────────────

export const Disabled: Story = {
  args: { disabled: true, children: "Disabled" },
};

// ─── All Variants Showcase ─────────────────────────────────────────────────

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 p-4">
      <Button variant="default">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <Button size="mini">Mini</Button>
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra Large</Button>
    </div>
  ),
};

export const AllRoundness: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 p-4">
      <Button rounded="default">Default Radius</Button>
      <Button rounded="full">Full Rounded</Button>
    </div>
  ),
};
