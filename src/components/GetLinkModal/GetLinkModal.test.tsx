import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe, toHaveNoViolations } from "jest-axe";
import { GetLinkModal } from "./GetLinkModal";

expect.extend(toHaveNoViolations);

const defaultProps = {
  productImage: "https://example.com/product.jpg",
  productTitle: "伯希和PELLIOT 登山服硬核全防護硬殼外套",
  price: 1899,
  originalPrice: 2299,
  commissionRate: 15,
  estimatedEarnings: 99,
  shareUrl: "https://s.momoshop.com.tw/aik123",
};

// ─────────────────────────────────────────────────────────────────────────────
// Render
// ─────────────────────────────────────────────────────────────────────────────
describe("GetLinkModal — render", () => {
  it("renders the dialog title", () => {
    render(<GetLinkModal {...defaultProps} />);
    expect(screen.getByText("取得連結")).toBeInTheDocument();
  });

  it("renders product title", () => {
    render(<GetLinkModal {...defaultProps} />);
    expect(
      screen.getByText("伯希和PELLIOT 登山服硬核全防護硬殼外套"),
    ).toBeInTheDocument();
  });

  it("renders price correctly", () => {
    render(<GetLinkModal {...defaultProps} />);
    expect(screen.getByText("1,899")).toBeInTheDocument();
  });

  it("renders original price with strikethrough text", () => {
    render(<GetLinkModal {...defaultProps} />);
    expect(screen.getByText("$2,299")).toBeInTheDocument();
  });

  it("renders commission rate", () => {
    render(<GetLinkModal {...defaultProps} />);
    expect(screen.getByText("15%")).toBeInTheDocument();
  });

  it("renders estimated earnings", () => {
    render(<GetLinkModal {...defaultProps} />);
    expect(screen.getByText("$99")).toBeInTheDocument();
  });

  it("renders share URL", () => {
    render(<GetLinkModal {...defaultProps} />);
    expect(
      screen.getByText("https://s.momoshop.com.tw/aik123"),
    ).toBeInTheDocument();
  });

  it("renders warning notice", () => {
    render(<GetLinkModal {...defaultProps} />);
    expect(
      screen.getByText("分潤金額以後台最終結算報表為準"),
    ).toBeInTheDocument();
  });

  it("renders both tab buttons", () => {
    render(<GetLinkModal {...defaultProps} />);
    expect(screen.getByRole("tab", { name: "標準" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "進階" })).toBeInTheDocument();
  });

  it("renders product image with alt text", () => {
    render(<GetLinkModal {...defaultProps} />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute(
      "alt",
      "伯希和PELLIOT 登山服硬核全防護硬殼外套",
    );
  });

  it("renders close button with aria-label", () => {
    render(<GetLinkModal {...defaultProps} />);
    expect(screen.getByRole("button", { name: "關閉" })).toBeInTheDocument();
  });

  it("renders copy button", () => {
    render(<GetLinkModal {...defaultProps} />);
    expect(screen.getByRole("button", { name: "複製連結" })).toBeInTheDocument();
  });

  it("forwards extra HTML attributes", () => {
    render(<GetLinkModal {...defaultProps} data-testid="modal" />);
    expect(screen.getByTestId("modal")).toBeInTheDocument();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Snapshot
// ─────────────────────────────────────────────────────────────────────────────
describe("GetLinkModal — snapshot", () => {
  it("matches snapshot (default props)", () => {
    const { container } = render(<GetLinkModal {...defaultProps} />);
    expect(container.firstChild).toMatchSnapshot();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Tab variants (Figma: 標準 / 進階)
// ─────────────────────────────────────────────────────────────────────────────
describe("GetLinkModal — tabs", () => {
  it("sets aria-selected=true on the active tab (standard)", () => {
    render(<GetLinkModal {...defaultProps} activeTab="standard" />);
    expect(screen.getByRole("tab", { name: "標準" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tab", { name: "進階" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
  });

  it("sets aria-selected=true on the active tab (advanced)", () => {
    render(<GetLinkModal {...defaultProps} activeTab="advanced" />);
    expect(screen.getByRole("tab", { name: "進階" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tab", { name: "標準" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Interaction
// ─────────────────────────────────────────────────────────────────────────────
describe("GetLinkModal — interaction", () => {
  it("calls onTabChange with 'advanced' when 進階 tab is clicked", async () => {
    const user = userEvent.setup();
    const handleTabChange = vi.fn();
    render(
      <GetLinkModal
        {...defaultProps}
        activeTab="standard"
        onTabChange={handleTabChange}
      />,
    );
    await user.click(screen.getByRole("tab", { name: "進階" }));
    expect(handleTabChange).toHaveBeenCalledWith("advanced");
  });

  it("calls onTabChange with 'standard' when 標準 tab is clicked", async () => {
    const user = userEvent.setup();
    const handleTabChange = vi.fn();
    render(
      <GetLinkModal
        {...defaultProps}
        activeTab="advanced"
        onTabChange={handleTabChange}
      />,
    );
    await user.click(screen.getByRole("tab", { name: "標準" }));
    expect(handleTabChange).toHaveBeenCalledWith("standard");
  });

  it("calls onCopy when 複製連結 button is clicked", async () => {
    const user = userEvent.setup();
    const handleCopy = vi.fn();
    render(<GetLinkModal {...defaultProps} onCopy={handleCopy} />);
    await user.click(screen.getByRole("button", { name: "複製連結" }));
    expect(handleCopy).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when close button is clicked", async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    render(<GetLinkModal {...defaultProps} onClose={handleClose} />);
    await user.click(screen.getByRole("button", { name: "關閉" }));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Ref forwarding
// ─────────────────────────────────────────────────────────────────────────────
describe("GetLinkModal — ref", () => {
  it("forwards ref to the root element", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<GetLinkModal {...defaultProps} ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Accessibility
// ─────────────────────────────────────────────────────────────────────────────
describe("GetLinkModal — accessibility", () => {
  it("has no axe violations", async () => {
    const { container } = render(<GetLinkModal {...defaultProps} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
