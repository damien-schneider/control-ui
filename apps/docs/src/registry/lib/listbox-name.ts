const MAX_FRAMES = 30;

/**
 * A ref that names the listbox at or inside its node after the control that owns it, unless the listbox already has a name:
 * ARIA requires one and Base UI leaves popup listboxes without. The owner's aria-controls appears a few renders after mount.
 */
export function nameListboxAfterOwner(node: HTMLElement | null) {
  if (!node) return;
  let frame = 0;
  let attempts = 0;
  const attempt = () => {
    const list = node.matches('[role="listbox"]') ? node : node.querySelector<HTMLElement>('[role="listbox"]');
    const owner = list?.id ? list.ownerDocument.querySelector<HTMLElement>(`[aria-controls~="${CSS.escape(list.id)}"]`) : null;
    if (list && owner) nameListbox(list, owner);
    else if (++attempts < MAX_FRAMES) frame = requestAnimationFrame(attempt);
  };
  frame = requestAnimationFrame(attempt);
  return () => cancelAnimationFrame(frame);
}

function isLabelable(element: HTMLElement): element is HTMLInputElement | HTMLButtonElement | HTMLTextAreaElement {
  return element.matches("input, button, textarea");
}

function nameListbox(list: HTMLElement, owner: HTMLElement) {
  if (list.hasAttribute("aria-label") || list.hasAttribute("aria-labelledby")) return;
  const label = owner.getAttribute("aria-label");
  if (label) {
    list.setAttribute("aria-label", label);
    return;
  }
  const labelledBy = owner.getAttribute("aria-labelledby");
  if (labelledBy) {
    list.setAttribute("aria-labelledby", labelledBy);
    return;
  }
  const labelElement = isLabelable(owner) ? owner.labels?.[0] : undefined;
  if (!labelElement) return;
  labelElement.id ||= `${list.id}-label`;
  list.setAttribute("aria-labelledby", labelElement.id);
}
