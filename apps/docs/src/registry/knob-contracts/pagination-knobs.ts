// Generated from src/registry/sources/control-ui/recipes/pagination.css by scripts/gen-knob-contracts.ts — run `bun run sync:knobs`.
export const paginationKnobs = [
  "--cui-pagination-link-radius",
  "--cui-pagination-link-background",
  "--cui-pagination-link-hover-background",
  "--cui-pagination-link-foreground",
  "--cui-pagination-link-active-foreground",
  "--cui-pagination-link-shadow",
  "--cui-pagination-link-font-size",
  "--cui-pagination-link-height",
  "--cui-pagination-link-active-background",
  "--cui-pagination-link-active-border-color",
  "--cui-pagination-link-active-shadow",
] as const;
export type PaginationKnobStyle = Partial<Record<(typeof paginationKnobs)[number], string>>;
