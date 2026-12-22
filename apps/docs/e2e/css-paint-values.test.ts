import { expect, test } from "bun:test";
import { colorsIn, imagePaint } from "./css-paint-values";

test("reads every color a shadow or a stack of gradients names", () => {
  expect(colorsIn("none")).toEqual([]);
  expect(colorsIn("rgb(0, 0, 0) 1px 1px 0px, oklch(1 0 0 / 0.5) 0px 1px 2px")).toEqual(["rgb(0, 0, 0)", "oklch(1 0 0 / 0.5)"]);
  expect(
    colorsIn("linear-gradient(90deg, rgb(1, 2, 3), rgb(4, 5, 6)), radial-gradient(circle at 0px 0px, rgb(7, 8, 9), rgba(0, 0, 0, 0))"),
  ).toEqual(["rgb(1, 2, 3)", "rgb(4, 5, 6)", "rgb(7, 8, 9)", "rgba(0, 0, 0, 0)"]);
});

test("a picture names no color", () => {
  expect(imagePaint('url("a.png"), linear-gradient(rgb(0, 0, 0), rgb(1, 1, 1))')).toEqual({ colors: [], line: null });
});

test("places the stops of a linear gradient, spreading the ones without a position", () => {
  expect(imagePaint("linear-gradient(rgb(1, 1, 1), rgb(2, 2, 2) 25%, rgb(3, 3, 3), rgb(4, 4, 4) 75%, rgb(5, 5, 5))").line).toEqual({
    angle: 180,
    stops: [
      { color: "rgb(1, 1, 1)", at: 0 },
      { color: "rgb(2, 2, 2)", at: 0.25 },
      { color: "rgb(3, 3, 3)", at: 0.5 },
      { color: "rgb(4, 4, 4)", at: 0.75 },
      { color: "rgb(5, 5, 5)", at: 1 },
    ],
  });
  expect(imagePaint("linear-gradient(to right, rgb(1, 1, 1), rgb(2, 2, 2), rgb(3, 3, 3))").line).toEqual({
    angle: 90,
    stops: [
      { color: "rgb(1, 1, 1)", at: 0 },
      { color: "rgb(2, 2, 2)", at: 0.5 },
      { color: "rgb(3, 3, 3)", at: 1 },
    ],
  });
});

test("keeps a stop from falling before the one it follows, and a doubled position as two stops", () => {
  expect(imagePaint("linear-gradient(135deg, rgb(1, 1, 1) 60%, rgb(2, 2, 2) 20% 80%)").line).toEqual({
    angle: 135,
    stops: [
      { color: "rgb(1, 1, 1)", at: 0.6 },
      { color: "rgb(2, 2, 2)", at: 0.6 },
      { color: "rgb(2, 2, 2)", at: 0.8 },
    ],
  });
});

test("places nothing for a gradient whose geometry it cannot read", () => {
  for (const image of [
    "linear-gradient(to right bottom, rgb(1, 1, 1), rgb(2, 2, 2))",
    "linear-gradient(in oklch, rgb(1, 1, 1), rgb(2, 2, 2))",
    "linear-gradient(rgb(1, 1, 1) 0px, rgb(2, 2, 2) 4px)",
    "linear-gradient(rgb(1, 1, 1), 30%, rgb(2, 2, 2))",
    "repeating-linear-gradient(rgb(1, 1, 1), rgb(2, 2, 2) 10%)",
    "linear-gradient(rgb(1, 1, 1), rgb(2, 2, 2)), linear-gradient(rgb(3, 3, 3), rgb(4, 4, 4))",
  ]) {
    expect(imagePaint(image).line).toBeNull();
    expect(imagePaint(image).colors.length).toBeGreaterThan(1);
  }
});
