import { describe, expect, test } from "bun:test";
import { infiniteCanvasGridStyle } from "./infinite-canvas-camera-store";

describe("infiniteCanvasGridStyle", () => {
  test("falls back to the base grid for a scale the camera would reject", () => {
    for (const scale of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(infiniteCanvasGridStyle({ x: 4, y: 8, scale })).toEqual({
        backgroundPosition: "4px 8px",
        backgroundSize: "24px 24px",
      });
    }
  });

  test("keeps a custom gap readable when the camera zooms out", () => {
    expect(infiniteCanvasGridStyle({ x: 0, y: 0, scale: 1 }, 40).backgroundSize).toBe("40px 40px");
    expect(infiniteCanvasGridStyle({ x: 0, y: 0, scale: 0.25 }, 40).backgroundSize).toBe("20px 20px");
    expect(infiniteCanvasGridStyle({ x: 0, y: 0, scale: 1 }, 0).backgroundSize).toBe("24px 24px");
  });
});
