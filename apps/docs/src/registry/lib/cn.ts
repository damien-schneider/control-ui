import { clsx } from "clsx";
import { type Config, extendTailwindMerge, mergeConfigs } from "tailwind-merge";

// tw-merge only knows stock sizes and misreads these as text COLOR group, so size and color in one cn() collide and one is dropped.
const textScale = ["micro", "caption", "label", "body", "body-lg", "heading-1", "heading-2", "heading-3", "heading-4", "display", "hero"];

// unregistered, tw-merge reads these as shadow COLOR and lets them ride alongside later box-shadow util, so skin's override loses by CSS order instead of argument order
const shadowScale = ["pop", "soft", "modal", "overlay", "inset"];

// theme.css maps --control-h* and the role radii into Tailwind's spacing and radius namespaces (h-control-sm, size-control-md, rounded-panel).
// Unregistered, tw-merge treats them as unknown classes, so caller's `h-10` or `rounded-none` stays beside the default and CSS order picks the winner.
const controlSpacingScale = ["control", "control-xs", "control-sm", "control-md", "control-lg"];
const radiusScale = ["control", "field", "panel", "scene"];

export function withControlUiMerge(config: Config<string, string>) {
  return mergeConfigs(config, {
    extend: {
      theme: {
        spacing: controlSpacingScale,
        radius: radiusScale,
      },
      classGroups: {
        "font-size": [{ text: textScale }],
        shadow: [{ shadow: shadowScale }],
      },
    },
    // stock Tailwind bakes line-height into `text-*`, so twMerge lets font-size clear preceding `leading-*`; this scale is size-only, so that conflict must go
    override: {
      conflictingClassGroups: {
        "font-size": [],
      },
    },
  });
}

const twMerge = extendTailwindMerge(withControlUiMerge);

/** clsx's own type lets a function through as a dictionary, and a class that depends on state would then be dropped without a word. */
export type ClassInput = string | number | bigint | boolean | null | undefined | Record<string, unknown> | ClassInput[];

export function cn(...inputs: ClassInput[]) {
  return twMerge(clsx(inputs));
}

/** Base UI parts also take `className` as a function of their state. */
export function stateClassName<State>(base: string, className: string | ((state: State) => string | undefined) | undefined) {
  return typeof className === "function" ? (state: State) => cn(base, className(state)) : cn(base, className);
}
