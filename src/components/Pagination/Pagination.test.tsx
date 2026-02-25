import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationButton,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "./Pagination";

describe("Pagination", () => {
  // 1. Renders without crashing
  it("renders without crashing", () => {
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationButton>1</PaginationButton>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
    expect(screen.getByRole("navigation", { name: "pagination" })).toBeTruthy();
  });

  // 2. Snapshot
  it("matches snapshot", () => {
    const { container } = render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious />
          </PaginationItem>
          <PaginationItem>
            <PaginationButton active>1</PaginationButton>
          </PaginationItem>
          <PaginationItem>
            <PaginationButton>2</PaginationButton>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  // 3. PaginationButton — active state
  it("active PaginationButton has aria-current=page", () => {
    render(<PaginationButton active>1</PaginationButton>);
    const btn = screen.getByRole("button", { name: "1" });
    expect(btn).toHaveAttribute("aria-current", "page");
  });

  it("inactive PaginationButton has no aria-current", () => {
    render(<PaginationButton>2</PaginationButton>);
    const btn = screen.getByRole("button", { name: "2" });
    expect(btn).not.toHaveAttribute("aria-current");
  });

  // 4. PaginationPrevious — renders with aria-label
  it("PaginationPrevious has correct aria-label", () => {
    render(<PaginationPrevious />);
    expect(screen.getByLabelText("Go to previous page")).toBeTruthy();
  });

  // 5. PaginationNext — renders with aria-label
  it("PaginationNext has correct aria-label", () => {
    render(<PaginationNext />);
    expect(screen.getByLabelText("Go to next page")).toBeTruthy();
  });

  // 6. Disabled state — PaginationPrevious
  it("PaginationPrevious can be disabled", () => {
    render(<PaginationPrevious disabled />);
    expect(screen.getByLabelText("Go to previous page")).toBeDisabled();
  });

  // 7. Disabled state — PaginationNext
  it("PaginationNext can be disabled", () => {
    render(<PaginationNext disabled />);
    expect(screen.getByLabelText("Go to next page")).toBeDisabled();
  });

  // 8. Click events
  it("calls onClick on PaginationButton", () => {
    const onClick = vi.fn();
    render(<PaginationButton onClick={onClick}>3</PaginationButton>);
    fireEvent.click(screen.getByRole("button", { name: "3" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("calls onClick on PaginationPrevious", () => {
    const onClick = vi.fn();
    render(<PaginationPrevious onClick={onClick} />);
    fireEvent.click(screen.getByLabelText("Go to previous page"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("calls onClick on PaginationNext", () => {
    const onClick = vi.fn();
    render(<PaginationNext onClick={onClick} />);
    fireEvent.click(screen.getByLabelText("Go to next page"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  // 9. PaginationEllipsis renders
  it("PaginationEllipsis renders with aria-hidden", () => {
    const { container } = render(<PaginationEllipsis />);
    const el = container.querySelector("[aria-hidden]");
    expect(el).toBeTruthy();
  });

  // 10. Ref forwarding
  it("PaginationButton forwards ref", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<PaginationButton ref={ref}>1</PaginationButton>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("PaginationPrevious forwards ref", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<PaginationPrevious ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("PaginationNext forwards ref", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<PaginationNext ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});
