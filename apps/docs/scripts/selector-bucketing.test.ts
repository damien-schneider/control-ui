import { expect, test } from "bun:test";
import { joinSubject } from "./selector-bucketing";

test.each([
  ["a part of a family", '[family="x"]:where([slot])', ':where([family="x"][slot])'],
  ["a part on its own line", '[family="x"]:where(\n  [slot]\n)', ':where([family="x"][slot]\n)'],
  ["a part below another element", '[skin] [family="x"]:where([slot] > [part])', '[skin] :where([slot] > [family="x"][part])'],
  ["a part inside a condition", "[a]:where([b]:has(> [c]:where([d])))", ":where([a][b]:has(> :where([c][d])))"],
  ["a pseudo-element", "[a]:where([b])::before", ":where([a][b])::before"],
  ["an ancestor that is wrapped", ":where([a]) > [b]", ":where([a]) > [b]"],
  ["a wrapped list", "[a]:where([b], [c])", "[a]:where([b], [c])"],
])("joins what one element answers to: %s", (_name, selector, joined) => {
  expect(joinSubject(selector)).toBe(joined);
});
