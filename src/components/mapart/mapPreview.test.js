import React from "react";
import { fireEvent, render } from "@testing-library/react";
import MapPreview from "./mapPreview";

const props = {
  getLocaleString: (key) => key,
  optionValue_mapSize_x: 1,
  optionValue_mapSize_y: 1,
  optionValue_showGridOverlay: true,
  uploadedImage: null,
};

beforeEach(() => {
  window.Worker = jest.fn(() => ({ terminate: jest.fn() }));
  Object.defineProperty(document.documentElement, "clientWidth", { configurable: true, value: 1000 });
  Object.defineProperty(window, "innerHeight", { configurable: true, value: 800 });
  document.body.style.margin = "0";
  jest.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function () {
    // Simulate 100px of title, controls and padding around the canvas.
    return { height: this.classList.contains("mapPreviewDiv") ? 600 : 500 };
  });
});

afterEach(() => {
  jest.restoreAllMocks();
  document.body.style.margin = "";
});

test("caps wide and tall maps, keeping the grid aligned and the canvas resolution unchanged", () => {
  const { container, rerender } = render(<MapPreview {...props} optionValue_mapSize_x={16} optionValue_mapSize_y={2} />);
  const canvas = container.querySelector(".mapCanvas");
  const grid = container.querySelector(".gridOverlay");
  expect(canvas.style.width).toBe("1000px");
  expect(canvas.style.height).toBe("125px");
  expect(canvas.width).toBe(2048);
  expect(grid.style.width).toBe(canvas.style.width);
  expect(grid.style.height).toBe(canvas.style.height);
  expect(grid.style.backgroundSize).toBe("62.5px");

  rerender(<MapPreview {...props} optionValue_mapSize_x={2} optionValue_mapSize_y={16} />);
  expect(canvas.style.width).toBe("87.5px");
  expect(canvas.style.height).toBe("700px");
  expect(grid.style.height).toBe(canvas.style.height);
});

test("restores the normal scale when the map becomes small again", () => {
  const { container, rerender } = render(<MapPreview {...props} optionValue_mapSize_x={16} />);
  rerender(<MapPreview {...props} />);
  expect(container.querySelector(".mapCanvas").style.width).toBe("256px");
});

test("manual zoom starts from the fitted size and can exceed screen bounds", () => {
  const { container, getByAltText, rerender } = render(<MapPreview {...props} optionValue_mapSize_x={16} />);
  const canvas = container.querySelector(".mapCanvas");
  fireEvent.click(getByAltText("+"));
  expect(canvas.style.width).toBe("1200px");
  fireEvent(window, new Event("resize"));
  expect(canvas.style.width).toBe("1200px");
  fireEvent.click(getByAltText("-"));
  expect(canvas.style.width).toBe("1000px");
  fireEvent.click(getByAltText("-"));
  expect(parseFloat(canvas.style.width)).toBeCloseTo(1000 / 1.2);
  fireEvent.click(getByAltText("+"));
  fireEvent.click(getByAltText("+"));

  rerender(<MapPreview {...props} optionValue_mapSize_x={20} />);
  expect(canvas.style.width).toBe("1000px");
});

test("automatic fitting accounts for page spacing and browser resizing", () => {
  document.body.style.padding = "16px";
  const { container, unmount } = render(<MapPreview {...props} optionValue_mapSize_x={16} />);
  const canvas = container.querySelector(".mapCanvas");
  expect(canvas.style.width).toBe("968px");
  Object.defineProperty(document.documentElement, "clientWidth", { configurable: true, value: 600 });
  fireEvent(window, new Event("resize"));
  expect(canvas.style.width).toBe("568px");
  const removeListener = jest.spyOn(window, "removeEventListener");
  unmount();
  expect(removeListener).toHaveBeenCalledWith("resize", expect.any(Function));
  document.body.style.padding = "";
});
