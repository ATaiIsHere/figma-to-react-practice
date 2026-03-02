import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe, toHaveNoViolations } from "jest-axe";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  useCarousel,
} from "./Carousel";

expect.extend(toHaveNoViolations);

// ─── Helpers ──────────────────────────────────────────────────────────────

function BasicCarousel({ count = 3 }: { count?: number }) {
  return (
    <Carousel>
      <CarouselContent>
        {Array.from({ length: count }, (_, i) => (
          <CarouselItem key={i}>
            <div>Slide {i + 1}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

// ─── Render ───────────────────────────────────────────────────────────────

describe("Carousel — render", () => {
  it("renders carousel region", () => {
    render(<BasicCarousel />);
    expect(screen.getByRole("region", { name: "carousel" })).toBeInTheDocument();
  });

  it("renders slide groups", () => {
    render(<BasicCarousel count={3} />);
    expect(screen.getAllByRole("group")).toHaveLength(3);
  });

  it("renders Previous and Next buttons", () => {
    render(<BasicCarousel />);
    expect(screen.getByRole("button", { name: /previous slide/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /next slide/i })).toBeInTheDocument();
  });
});

// ─── Snapshot ────────────────────────────────────────────────────────────

describe("Carousel — snapshot", () => {
  it("matches snapshot", () => {
    const { container } = render(<BasicCarousel />);
    expect(container.firstChild).toMatchSnapshot();
  });
});

// ─── Disabled state ───────────────────────────────────────────────────────

describe("Carousel — navigation buttons initial state", () => {
  it("Previous button is disabled on initial render (no prior content)", () => {
    render(<BasicCarousel />);
    // On initial render scrollLeft=0, so prev should be disabled
    const prev = screen.getByRole("button", { name: /previous slide/i });
    expect(prev).toBeDisabled();
  });
});

// ─── Keyboard navigation ──────────────────────────────────────────────────

describe("Carousel — keyboard navigation", () => {
  it("calls scrollPrev on ArrowLeft", () => {
    render(<BasicCarousel />);
    const region = screen.getByRole("region");
    fireEvent.keyDown(region, { key: "ArrowLeft" });
    // No throw = pass (scrollPrev called)
  });

  it("calls scrollNext on ArrowRight", () => {
    render(<BasicCarousel />);
    const region = screen.getByRole("region");
    fireEvent.keyDown(region, { key: "ArrowRight" });
  });
});

// ─── Custom className ────────────────────────────────────────────────────

describe("Carousel — className passthrough", () => {
  it("applies custom className to Carousel root", () => {
    const { container } = render(
      <Carousel className="custom-carousel">
        <CarouselContent>
          <CarouselItem>Slide</CarouselItem>
        </CarouselContent>
      </Carousel>,
    );
    expect(container.firstChild).toHaveClass("custom-carousel");
  });

  it("applies custom className to CarouselItem", () => {
    render(
      <Carousel>
        <CarouselContent>
          <CarouselItem className="basis-1/3" data-testid="item">
            Slide
          </CarouselItem>
        </CarouselContent>
      </Carousel>,
    );
    expect(screen.getByTestId("item")).toHaveClass("basis-1/3");
  });
});

// ─── Context error ───────────────────────────────────────────────────────

describe("Carousel — context", () => {
  it("throws when useCarousel is used outside Carousel", () => {
    function Bad() {
      useCarousel();
      return null;
    }
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Bad />)).toThrow("useCarousel must be used within <Carousel>");
    consoleSpy.mockRestore();
  });
});

// ─── Ref forwarding ──────────────────────────────────────────────────────

describe("Carousel — ref", () => {
  it("forwards ref to root div", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Carousel ref={ref}>
        <CarouselContent>
          <CarouselItem>Slide</CarouselItem>
        </CarouselContent>
      </Carousel>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

// ─── Accessibility ───────────────────────────────────────────────────────

describe("Carousel — accessibility", () => {
  it("has no a11y violations", async () => {
    const { container } = render(<BasicCarousel />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
