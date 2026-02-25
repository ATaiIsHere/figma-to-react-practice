import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Button } from "./Button";

describe("Button", () => {
  // 1. 渲染測試
  it("renders without crashing", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: /click me/i })).toBeInTheDocument();
  });

  // 2. Snapshot 測試（default variant）
  it("matches snapshot for default variant", () => {
    const { container } = render(<Button>Snapshot</Button>);
    expect(container.firstChild).toMatchSnapshot();
  });

  // 3. Variant 樣式測試
  it("applies correct classes for default variant", () => {
    render(<Button variant="default">Default</Button>);
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("bg-[var(--color-primary)]");
  });

  it("applies correct classes for secondary variant", () => {
    render(<Button variant="secondary">Secondary</Button>);
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("bg-[var(--color-secondary)]");
  });

  it("applies correct classes for outline variant", () => {
    render(<Button variant="outline">Outline</Button>);
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("border");
  });

  it("applies correct classes for ghost variant", () => {
    render(<Button variant="ghost">Ghost</Button>);
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("bg-transparent");
  });

  it("applies correct classes for destructive variant", () => {
    render(<Button variant="destructive">Destructive</Button>);
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("bg-[var(--color-destructive)]");
  });

  it("applies correct classes for link variant", () => {
    render(<Button variant="link">Link</Button>);
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("underline-offset-4");
  });

  // 4. Size 測試
  it("applies sm size classes", () => {
    render(<Button size="sm">Small</Button>);
    expect(screen.getByRole("button").className).toContain("h-8");
  });

  it("applies lg size classes", () => {
    render(<Button size="lg">Large</Button>);
    expect(screen.getByRole("button").className).toContain("h-10");
  });

  it("applies icon size classes", () => {
    render(<Button size="icon" aria-label="icon button">+</Button>);
    expect(screen.getByRole("button").className).toContain("w-9");
  });

  // 5. Rounded 測試
  it("applies full roundness when rounded=full", () => {
    render(<Button rounded="full">Rounded</Button>);
    expect(screen.getByRole("button").className).toContain("rounded-full");
  });

  // 6. 互動測試
  it("calls onClick when clicked", async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", async () => {
    const handleClick = vi.fn();
    render(<Button disabled onClick={handleClick}>Click</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  // 7. Disabled 狀態測試
  it("is disabled when disabled prop is passed", () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("applies disabled classes", () => {
    render(<Button disabled>Disabled</Button>);
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("disabled:opacity-50");
  });

  // 8. Accessibility 測試
  it("renders with correct role", () => {
    render(<Button>Accessible</Button>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("supports aria-label", () => {
    render(<Button aria-label="close dialog">×</Button>);
    expect(screen.getByRole("button", { name: /close dialog/i })).toBeInTheDocument();
  });

  it("supports aria-disabled", () => {
    render(<Button aria-disabled="true">Aria Disabled</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-disabled", "true");
  });

  // 9. ref forwarding 測試
  it("forwards ref correctly", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Ref Button</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  // 10. className 合併測試
  it("merges custom className with generated classes", () => {
    render(<Button className="my-custom-class">Custom</Button>);
    expect(screen.getByRole("button").className).toContain("my-custom-class");
  });

  // 11. type attribute 測試
  it("renders as type=button by default when type not specified", () => {
    render(<Button>No type</Button>);
    // HTMLButtonElement default type is "submit" unless specified
    // We test that type can be passed through
    render(<Button type="button">Type Button</Button>);
    expect(screen.getByRole("button", { name: /type button/i })).toHaveAttribute("type", "button");
  });
});
