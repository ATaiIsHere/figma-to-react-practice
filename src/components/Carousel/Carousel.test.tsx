import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  Carousel,
  CarouselPrevious,
  CarouselNext,
  CarouselContent,
} from "./Carousel";

const slides = ["Slide 1", "Slide 2", "Slide 3", "Slide 4"];

function TestCarousel({
  visibleSlides = "1" as const,
  items = slides,
}) {
  return (
    <Carousel visibleSlides={visibleSlides}>
      {items.map((s) => (
        <CarouselContent key={s}>{s}</CarouselContent>
      ))}
    </Carousel>
  );
}

describe("Carousel", () => {
  // 1. Renders without crashing
  it("renders without crashing", () => {
    render(<TestCarousel />);
    expect(screen.getByRole("region", { name: "carousel" })).toBeTruthy();
  });

  // 2. Default snapshot
  it("matches snapshot for default (1 slide visible)", () => {
    const { container } = render(<TestCarousel />);
    expect(container.firstChild).toMatchSnapshot();
  });

  // 3. Props — visibleSlides variants
  it("shows correct width style for visibleSlides='1'", () => {
    const { container } = render(<TestCarousel visibleSlides="1" />);
    const slideItems = container.querySelectorAll("[role='group']");
    expect(slideItems[0]).toHaveStyle({ width: "100%" });
  });

  it("shows correct width style for visibleSlides='2'", () => {
    const { container } = render(<TestCarousel visibleSlides="2" />);
    const slideItems = container.querySelectorAll("[role='group']");
    expect(slideItems[0]).toHaveStyle({ width: "50%" });
  });

  it("shows correct width style for visibleSlides='3'", () => {
    const { container } = render(<TestCarousel visibleSlides="3" />);
    const slideItems = container.querySelectorAll("[role='group']");
    expect(slideItems[0]).toHaveStyle({ width: `${100 / 3}%` });
  });

  // 4. Navigation — previous button disabled on first slide
  it("previous button is disabled on the first slide", () => {
    render(<TestCarousel />);
    const prevBtn = screen.getByLabelText("Previous slide");
    expect(prevBtn).toBeDisabled();
  });

  // 5. Navigation — next button enabled when there are more slides
  it("next button is enabled when slides remain", () => {
    render(<TestCarousel />);
    const nextBtn = screen.getByLabelText("Next slide");
    expect(nextBtn).not.toBeDisabled();
  });

  // 6. Navigation — clicking next advances the carousel
  it("clicking next advances to next slide", () => {
    const { container } = render(<TestCarousel />);
    const nextBtn = screen.getByLabelText("Next slide");
    const track = container.querySelector<HTMLDivElement>(".flex.transition-transform");
    expect(track?.style.transform).toBe("translateX(-0%)");
    fireEvent.click(nextBtn);
    expect(track?.style.transform).toBe("translateX(-100%)");
  });

  // 7. Navigation — clicking prev after next goes back
  it("clicking previous after advancing goes back", () => {
    const { container } = render(<TestCarousel />);
    const nextBtn = screen.getByLabelText("Next slide");
    const prevBtn = screen.getByLabelText("Previous slide");
    const track = container.querySelector<HTMLDivElement>(".flex.transition-transform");
    fireEvent.click(nextBtn);
    fireEvent.click(prevBtn);
    expect(track?.style.transform).toBe("translateX(-0%)");
  });

  // 8. Keyboard navigation
  it("ArrowRight key advances slide", () => {
    const { container } = render(<TestCarousel />);
    const carousel = screen.getByRole("region", { name: "carousel" });
    const track = container.querySelector<HTMLDivElement>(".flex.transition-transform");
    fireEvent.keyDown(carousel, { key: "ArrowRight" });
    expect(track?.style.transform).toBe("translateX(-100%)");
  });

  it("ArrowLeft key goes to previous slide", () => {
    const { container } = render(<TestCarousel />);
    const carousel = screen.getByRole("region", { name: "carousel" });
    const track = container.querySelector<HTMLDivElement>(".flex.transition-transform");
    fireEvent.keyDown(carousel, { key: "ArrowRight" });
    fireEvent.keyDown(carousel, { key: "ArrowLeft" });
    expect(track?.style.transform).toBe("translateX(-0%)");
  });

  // 9. Accessibility — ARIA attributes
  it("each slide has correct aria-label", () => {
    render(<TestCarousel />);
    const slide1 = screen.getByLabelText("Slide 1 of 4");
    expect(slide1).toBeTruthy();
  });

  it("carousel has role=region", () => {
    render(<TestCarousel />);
    expect(screen.getByRole("region")).toBeTruthy();
  });

  // 10. Slide items rendered
  it("renders all slide items", () => {
    render(<TestCarousel />);
    slides.forEach((s) => {
      expect(screen.getByText(s)).toBeTruthy();
    });
  });

  // 11. Next button disabled when at last slide
  it("next button is disabled on the last slide", () => {
    render(<TestCarousel items={["Only"]} />);
    const nextBtn = screen.getByLabelText("Next slide");
    expect(nextBtn).toBeDisabled();
  });

  // 12. CarouselContent renders children
  it("CarouselContent renders children correctly", () => {
    render(
      <Carousel>
        <CarouselContent>Content</CarouselContent>
      </Carousel>
    );
    expect(screen.getByText("Content")).toBeTruthy();
  });

  // 13. onClick forwarded for CarouselPrevious / CarouselNext must be tested via carousel context
  it("accepts custom className", () => {
    const { container } = render(
      <Carousel className="custom-class">
        <div>Slide</div>
      </Carousel>
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });
});
