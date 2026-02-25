import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  Card,
  CardSlot,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./Card";

describe("Card", () => {
  // 1. Renders without crashing
  it("renders without crashing", () => {
    const { container } = render(<Card />);
    expect(container.firstChild).toBeTruthy();
  });

  // 2. Snapshot — default (no slots, no children)
  it("matches snapshot with default props", () => {
    const { container } = render(<Card />);
    expect(container.firstChild).toMatchSnapshot();
  });

  // 3. slots prop — renders correct number of CardSlot placeholders
  it("renders 1 CardSlot when slots='1'", () => {
    const { container } = render(<Card slots="1" />);
    // CardSlot uses flex + min-h-10 class
    const slots = container.querySelectorAll(".min-h-10");
    expect(slots).toHaveLength(1);
  });

  it("renders 2 CardSlots when slots='2'", () => {
    const { container } = render(<Card slots="2" />);
    const slots = container.querySelectorAll(".min-h-10");
    expect(slots).toHaveLength(2);
  });

  it("renders 3 CardSlots when slots='3'", () => {
    const { container } = render(<Card slots="3" />);
    const slots = container.querySelectorAll(".min-h-10");
    expect(slots).toHaveLength(3);
  });

  // 4. children override slots
  it("renders children when provided (ignores slots)", () => {
    render(
      <Card slots="3">
        <p>Custom Content</p>
      </Card>
    );
    expect(screen.getByText("Custom Content")).toBeTruthy();
    // Should not render CardSlot placeholders when children provided
  });

  // 5. Compound sub-components render correctly
  it("CardHeader renders children", () => {
    render(<CardHeader>Header</CardHeader>);
    expect(screen.getByText("Header")).toBeTruthy();
  });

  it("CardTitle renders as h3", () => {
    render(<CardTitle>My Title</CardTitle>);
    expect(screen.getByRole("heading", { level: 3, name: "My Title" })).toBeTruthy();
  });

  it("CardDescription renders as paragraph", () => {
    const { container } = render(<CardDescription>Desc</CardDescription>);
    expect(container.querySelector("p")).toBeTruthy();
    expect(screen.getByText("Desc")).toBeTruthy();
  });

  it("CardContent renders children", () => {
    render(<CardContent>Body</CardContent>);
    expect(screen.getByText("Body")).toBeTruthy();
  });

  it("CardFooter renders children", () => {
    render(<CardFooter>Footer</CardFooter>);
    expect(screen.getByText("Footer")).toBeTruthy();
  });

  // 6. Full composition renders correctly
  it("renders full composed card", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
        </CardHeader>
        <CardContent>Card body content</CardContent>
        <CardFooter>Card footer</CardFooter>
      </Card>
    );
    expect(screen.getByText("Card Title")).toBeTruthy();
    expect(screen.getByText("Card Description")).toBeTruthy();
    expect(screen.getByText("Card body content")).toBeTruthy();
    expect(screen.getByText("Card footer")).toBeTruthy();
  });

  // 7. Accepts custom className
  it("accepts custom className", () => {
    const { container } = render(<Card className="custom-card" />);
    expect(container.firstChild).toHaveClass("custom-card");
  });

  // 8. Ref forwarding
  it("Card forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Card ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it("CardTitle forwards ref", () => {
    const ref = React.createRef<HTMLHeadingElement>();
    render(<CardTitle ref={ref}>Title</CardTitle>);
    expect(ref.current).toBeInstanceOf(HTMLHeadingElement);
  });

  it("CardSlot forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<CardSlot ref={ref}>slot</CardSlot>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
