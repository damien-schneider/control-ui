// Generated from src/registry/sources/control-ui/recipes/thread-rail.css by scripts/gen-knob-contracts.ts — run `bun run sync:knobs`.
export const threadRailKnobs = [
  "--cui-thread-rail-item-radius",
  "--cui-thread-rail-item-background",
  "--cui-thread-rail-line-radius",
  "--cui-thread-rail-line-background",
  "--cui-thread-rail-line-in-view-background",
  "--cui-thread-rail-line-hover-background",
  "--cui-thread-rail-popover-radius",
  "--cui-thread-rail-popover-background",
  "--cui-thread-rail-popover-border-color",
  "--cui-thread-rail-popover-border-width",
  "--cui-thread-rail-popover-shadow",
  "--cui-thread-rail-popover-backdrop-blur",
] as const;
export type ThreadRailKnobStyle = Partial<Record<(typeof threadRailKnobs)[number], string>>;
