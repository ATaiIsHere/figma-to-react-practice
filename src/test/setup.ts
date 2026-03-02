import "@testing-library/jest-dom";

// jsdom does not implement ResizeObserver — provide a no-op stub
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// jsdom does not implement scrollBy — provide a no-op stub
if (!Element.prototype.scrollBy) {
  Element.prototype.scrollBy = function () {};
}
