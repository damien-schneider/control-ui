// Generated from src/registry/sources/control-ui/recipes/button-group.css by scripts/gen-knob-contracts.ts — run `bun run sync:knobs`.
export const buttonGroupKnobs = [
  "--cui-button-group-radius",
  "--cui-button-group-shadow",
  "--cui-button-group-text-background",
  "--cui-button-group-text-foreground",
  "--cui-button-group-separator-color",
  "--cui-button-group-text-border-color",
  "--cui-button-group-text-shadow",
] as const;
export type ButtonGroupKnobStyle = Partial<Record<(typeof buttonGroupKnobs)[number], string>>;
