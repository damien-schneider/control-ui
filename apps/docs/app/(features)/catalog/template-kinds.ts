export const templateKinds = [
  {
    id: "screen",
    slug: "screens",
    label: "Screens",
    singularLabel: "Screen",
    summary: "Complete screens and workspace shells that establish the primary application layout.",
  },
  {
    id: "pattern",
    slug: "patterns",
    label: "Patterns",
    singularLabel: "Pattern",
    summary: "Focused, installable compositions for one interaction or feature.",
  },
] as const;

export type TemplateKindId = (typeof templateKinds)[number]["id"];

export function getTemplateKind(id: TemplateKindId): (typeof templateKinds)[number] {
  const kind = templateKinds.find((candidate) => candidate.id === id);
  if (!kind) throw new Error(`Unknown template kind: ${id}`);
  return kind;
}
