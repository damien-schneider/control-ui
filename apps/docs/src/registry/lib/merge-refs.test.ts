import { describe, expect, test } from "bun:test";
import { createRef } from "react";
import { mergeRefs } from "./merge-refs";

describe("mergeRefs", () => {
  test("attaches every kind of ref and skips the missing ones", () => {
    const object = createRef<string>();
    const calls: (string | null)[] = [];
    mergeRefs<string>(object, null, undefined, (node) => {
      calls.push(node);
    })("node");
    expect(object.current).toBe("node");
    expect(calls).toEqual(["node"]);
  });

  test("detaching empties object refs and calls plain callbacks with null", () => {
    const object = createRef<string>();
    const calls: (string | null)[] = [];
    const detach = mergeRefs<string>(object, (node) => {
      calls.push(node);
    })("node");
    detach?.();
    expect(object.current).toBeNull();
    expect(calls).toEqual(["node", null]);
  });

  test("a callback that returned a cleanup gets the cleanup, never null", () => {
    const calls: string[] = [];
    const detach = mergeRefs<string>((node) => {
      calls.push(`attach ${node}`);
      return () => {
        calls.push("cleanup");
      };
    })("node");
    detach?.();
    expect(calls).toEqual(["attach node", "cleanup"]);
  });
});
