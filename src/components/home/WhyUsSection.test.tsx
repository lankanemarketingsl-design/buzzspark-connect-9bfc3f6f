import { render, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import WhyUsSection from "./WhyUsSection";

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("FAQ data arriving during a homepage refresh", () => {
  it("does not crash before the parent supplies its FAQ list", () => {
    expect(() => {
      const view = render(<WhyUsSection />);
      view.rerender(<WhyUsSection faqs={[{ q: "Question", a: "Answer" }]} />);
      view.rerender(<WhyUsSection faqs={undefined} />);
    }).not.toThrow();
  });
});