const TREE_BRANCH = '[data-control-family="tree"][data-slot="item-content"]';
const BRANCHES_PER_FRAME = 4;

const isOffscreen = (element: Element) => {
  const { top, bottom } = element.getBoundingClientRect();
  return bottom < 0 || top > window.innerHeight;
};

let finishLastHold: (() => void) | undefined;

/**
 * Keeps the tree branches outside the window at their width, so each step of a resize lays out only the rows that show.
 * Once the returned function runs they follow the new width a few per frame, or all at once as soon as anything scrolls.
 * Until then each branch's row clips it, so a tree that gets narrower does not start to scroll sideways.
 */
export function holdOffscreenBranches(container: Element | null) {
  finishLastHold?.();
  const held = [...(container?.querySelectorAll<HTMLElement>(TREE_BRANCH) ?? [])].filter(isOffscreen).map((branch) => {
    const row = branch.parentElement;
    return {
      branch,
      row,
      width: getComputedStyle(branch).inlineSize,
      ownWidth: branch.style.inlineSize,
      ownOverflow: row?.style.overflowX,
    };
  });
  let frame = 0;

  for (const { branch, row, width } of held) {
    branch.style.inlineSize = width;
    if (row) row.style.overflowX = "clip";
  }

  function letGo(count: number) {
    for (const { branch, row, ownWidth, ownOverflow } of held.splice(0, count)) {
      branch.style.inlineSize = ownWidth;
      if (row) row.style.overflowX = ownOverflow ?? "";
    }
  }

  function finish() {
    window.removeEventListener("scroll", finish, { capture: true });
    cancelAnimationFrame(frame);
    letGo(held.length);
    if (finishLastHold === finish) finishLastHold = undefined;
  }

  function letGoGradually() {
    letGo(BRANCHES_PER_FRAME);
    if (held.length > 0) frame = requestAnimationFrame(letGoGradually);
    else finish();
  }

  window.addEventListener("scroll", finish, { capture: true });
  finishLastHold = finish;
  return letGoGradually;
}
