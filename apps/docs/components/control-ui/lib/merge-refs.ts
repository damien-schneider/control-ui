import type { Ref } from "react";
import { useMemo } from "react";

type MaybeRef<T> = Ref<T> | undefined;

function attachRef<T>(ref: MaybeRef<T>, node: T) {
  if (typeof ref === "function") {
    const cleanup = ref(node);
    return typeof cleanup === "function" ? cleanup : () => ref(null);
  }
  if (!ref) return () => {};
  ref.current = node;
  return () => {
    ref.current = null;
  };
}

/** One callback ref for several, each detached the way it asked for: its own cleanup, or a call with `null`. */
export function mergeRefs<T>(...refs: MaybeRef<T>[]) {
  return (node: T | null) => {
    if (node === null) return;
    const cleanups = refs.map((ref) => attachRef(ref, node));
    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  };
}

/** `mergeRefs` with a stable identity, so a caller's ref re-attaches only when one of the refs changes, not on every render. */
export function useMergedRefs<T>(first: MaybeRef<T>, second: MaybeRef<T>, third?: MaybeRef<T>) {
  return useMemo(() => mergeRefs(first, second, third), [first, second, third]);
}
