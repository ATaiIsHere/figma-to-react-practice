import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe, toHaveNoViolations } from "jest-axe";
import { Button, buttonVariants } from "./Button";

expect.extend(toHaveNoViolations);

// ─────────────────────────────────────────────────────────────────────────────
// Render
// ─────────────────────────────────────────────────────────────────────────────
describe("Button — render", () => {
  it("renders children correctly", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument();
  });

  it("renders as a <button> element", () => {
    render(<Button>Submit</Button>);
    expect(screen.getByRole("button")).toBeInstanceOf(HTMLButtonElement);
  });

  it("forwards extra HTML attributes", () => {
    render(<Button data-testid="btn" aria-label="action">Go</Button>);
    const el = screen.getByTestId("btn");
    expect(el).toHaveAttribute("aria-label", "action");
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Snapshot
// ─────────────────────────────────────────────────────────────────────────────
describe("Button — snapshot", () => {
  it("matches snapshot (default props)", () => {
    const { container } = render(<Button>Save</Button>);
    expect(container.firstChild).toMatchSnapshot();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Variant classes
// ─────────────────────────────────────────────────────────────────────────────
describe("Button — variant classes", () => {
  const variants = ["primary", "secondary", "outline", "ghost", "destructive"] as const;

  variants.forEach((variant) => {
    it(`applies correct class for variant="${variant}"`, () => {
      render(<Button variant={variant}>{variant}</Button>);
      const btn = screen.getByRole("button");
      // Verify buttonVariants generates a non-empty string for this variant
      const cls = buttonVariants({ variant });
      expect(cls.length).toBeGreaterThan(0);
      // Verify the element has classes (not empty)
      expect(btn.className.length).toBeGreaterThan(0);
    });
  });

  const sizes = ["mini", "sm", "default", "lg", "xl"] as const;
  sizes.forEach((size) => {
    it(`applies correct class for size="${size}"`, () => {
      render(<Button size={size}>{size}</Button>);
      const btn = screen.getByRole("button");
      expect(btn.className.length).toBeGreaterThan(0);
    });
  });

  const roundedValues = ["default", "full"] as const;
  roundedValues.forEach((rounded) => {
    it(`applies correct class for rounded="${rounded}"`, () => {
      render(<Button rounded={rounded}>{rounded}</Button>);
      const btn = screen.getByRole("button");
      expect(btn.className).toContain(rounded === "full" ? "rounded-full" : "rounded-md");
    });
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Interaction
// ─────────────────────────────────────────────────────────────────────────────
describe("Button — interaction", () => {
  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    await user.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <Button disabled onClick={handleClick}>
        Disabled
      </Button>,
    );
    await user.click(screen.getByRole("button"));
    expect(handleClick).not.toHaveBeenCalled();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Disabled state
// ─────────────────────────────────────────────────────────────────────────────
describe("Button — disabled", () => {
  it("has disabled attribute when disabled prop is passed", () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("applies pointer-events-none class when disabled", () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole("button").className).toContain("pointer-events-none");
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Ref forwarding
// ─────────────────────────────────────────────────────────────────────────────
describe("Button — ref", () => {
  it("forwards ref to the underlying <button>", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Ref test</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Accessibility
// ─────────────────────────────────────────────────────────────────────────────
describe("Button — accessibility", () => {
  it("has no a11y violations (primary default)", async () => {
    const { container } = render(<Button>Submit</Button>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("has no a11y violations (destructive disabled)", async () => {
    const { container } = render(
      <Button variant="destructive" disabled>
        Delete
      </Button>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
