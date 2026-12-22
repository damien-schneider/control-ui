const keyWasLastInput = new WeakMap<Document, boolean>();

function followLastInput(document: Document) {
  if (keyWasLastInput.has(document)) return;
  keyWasLastInput.set(document, false);
  document.addEventListener("keydown", () => keyWasLastInput.set(document, true), true);
  document.addEventListener("pointerdown", () => keyWasLastInput.set(document, false), true);
}

/**
 * A ref for a group whose keys move focus between its items. After a click, WebKit hides the ring on whatever a key handler
 * focuses next, unless that `focus()` call asks for one, and Base UI's roving focus does not. The item is focused again with
 * the request, and nothing below the group hears of the first time.
 */
export function keepRingOnKeyboardFocus(group: HTMLElement | null) {
  if (!group) return;
  followLastInput(group.ownerDocument);
  let isLettingGo = false;
  let refocused: HTMLElement | null = null;
  const listeners = new AbortController();

  const handleFocusOut = (event: FocusEvent) => {
    if (isLettingGo) event.stopPropagation();
  };
  const handleFocusIn = (event: FocusEvent) => {
    const item = event.target;
    if (!(item instanceof HTMLElement) || item === refocused || !keyWasLastInput.get(group.ownerDocument)) return;
    if (item.matches(":focus-visible")) return;
    event.stopPropagation();
    isLettingGo = true;
    item.blur();
    isLettingGo = false;
    // an engine that ignores the request must not send the item round again
    refocused = item;
    item.focus({ preventScroll: true, focusVisible: true });
    refocused = null;
  };

  group.addEventListener("focusout", handleFocusOut, { capture: true, signal: listeners.signal });
  group.addEventListener("focusin", handleFocusIn, { capture: true, signal: listeners.signal });
  return () => listeners.abort();
}
