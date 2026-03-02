import type { Meta, StoryObj } from "@storybook/react";
import { GetLinkModal } from "./GetLinkModal";

// ─────────────────────────────────────────────────────────────────────────────
// Meta
// Figma: 联盟 — 取得連結 modal (node 13453:11569)
// ─────────────────────────────────────────────────────────────────────────────

const meta = {
  title: "Components/GetLinkModal",
  component: GetLinkModal,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Jhj8GsFa5JhkfTM5HV6T9s/%E8%81%94%E7%9B%9F--Copy-?node-id=13453-11569",
    },
  },
  argTypes: {
    activeTab: {
      control: "select",
      options: ["standard", "advanced"],
      description: "Figma: Horizontal tabs — 標準 / 進階",
    },
    productTitle: {
      control: "text",
      description: "Figma: 商品名稱 text content",
    },
    price: {
      control: "number",
      description: "Figma: 現價",
    },
    originalPrice: {
      control: "number",
      description: "Figma: 原價（已劃線）",
    },
    commissionRate: {
      control: "number",
      description: "Figma: 分潤比例 (%)",
    },
    estimatedEarnings: {
      control: "number",
      description: "Figma: 預估收益",
    },
    shareUrl: {
      control: "text",
      description: "Figma: 短連結 URL",
    },
  },
  args: {
    productTitle: "伯希和PELLIOT 登山服硬核全防護硬殼外套",
    price: 1899,
    originalPrice: 2299,
    commissionRate: 15,
    estimatedEarnings: 99,
    shareUrl: "https://s.momoshop.com.tw/aik123",
    activeTab: "standard",
    subId1Options: [
      { label: "FB廣告", value: "fb" },
      { label: "Instagram", value: "ig" },
      { label: "LINE", value: "line" },
    ],
    subId1Value: "",
    subId2: "",
    subId3: "",
    subId4: "",
  },
} satisfies Meta<typeof GetLinkModal>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─────────────────────────────────────────────────────────────────────────────
// 標準 tab (Figma: Tab=標準, active)
// ─────────────────────────────────────────────────────────────────────────────

export const Standard: Story = {
  name: "標準 tab",
  args: {
    activeTab: "standard",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// 進階 tab (Figma: Tab=進階, active)
// ─────────────────────────────────────────────────────────────────────────────

export const Advanced: Story = {
  name: "進階 tab",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Jhj8GsFa5JhkfTM5HV6T9s/%E8%81%94%E7%9B%9F--Copy-?node-id=13453-11521",
    },
  },
  args: {
    activeTab: "advanced",
    subId1Options: [
      { label: "FB廣告", value: "fb" },
      { label: "Instagram", value: "ig" },
      { label: "LINE", value: "line" },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// With product image (Figma: 商品圖片 instance swap)
// ─────────────────────────────────────────────────────────────────────────────

export const WithProductImage: Story = {
  name: "有商品圖片",
  args: {
    productImage:
      "https://www.figma.com/api/mcp/asset/70c1486e-50ae-40f8-94f6-b82a7f6d7e19",
    activeTab: "standard",
  },
};
