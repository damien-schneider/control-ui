"use client";

import { createContext, type ReactNode, useContext, useLayoutEffect } from "react";
import {
  type ControlUiSkin,
  type SkinAdornmentContexts,
  type SkinAdornmentPart,
  type SkinAdornmentScope,
  type SkinIconComponent,
  type SkinIconName,
  type SkinIconProps,
  skinAdornment,
} from "./skin";

const defaultSkin: ControlUiSkin = {};
const SkinContext = createContext(defaultSkin);

export type SkinProviderProps = { skin: ControlUiSkin; children: ReactNode };

export type SkinAdornmentProps<Scope extends SkinAdornmentScope, Part extends SkinAdornmentPart<Scope>> = {
  scope: Scope;
  part: Part;
  context: SkinAdornmentContexts[Scope][Part];
};

export type SkinIconElementProps = Omit<SkinIconProps, "name"> & {
  name: SkinIconName;
  fallback: SkinIconComponent;
};

let reducedMotionClaims = 0;

function reduceRootMotion(root: HTMLElement) {
  const reducedByHost = reducedMotionClaims === 0 && root.getAttribute("data-motion") === "reduced";
  if (reducedByHost) return undefined;
  reducedMotionClaims += 1;
  root.setAttribute("data-motion", "reduced");
  return () => {
    reducedMotionClaims -= 1;
    if (reducedMotionClaims === 0) root.removeAttribute("data-motion");
  };
}

function lockRootColorScheme(root: HTMLElement, colorScheme: "light" | "dark") {
  const dark = colorScheme === "dark";
  let requestedDark = root.classList.contains("dark");
  const enforce = () => {
    const current = root.classList.contains("dark");
    if (current === dark) return;
    requestedDark = current;
    root.classList.toggle("dark", dark);
  };
  enforce();
  const observer = new MutationObserver(enforce);
  observer.observe(root, { attributes: true, attributeFilter: ["class"] });
  return () => {
    observer.disconnect();
    // a theme manager that already moved the page off the locked mode owns the class again; restoring would undo it
    if (root.classList.contains("dark") === dark) root.classList.toggle("dark", requestedDark);
  };
}

function claimRoot(root: HTMLElement, motion: ControlUiSkin["motion"], colorScheme: ControlUiSkin["colorScheme"]) {
  const restoreMotion = motion === "reduced" ? reduceRootMotion(root) : undefined;
  const unlockColorScheme = colorScheme ? lockRootColorScheme(root, colorScheme) : undefined;
  return () => {
    restoreMotion?.();
    unlockColorScheme?.();
  };
}

// A skin installed on <html> declares page-wide intents no stylesheet can derive from data-skin alone. Nested
// scopes carry motion through skinScopeAttributes instead; a fixed color scheme only exists at the root.
function useRootSkinScope({ id, motion, colorScheme }: ControlUiSkin) {
  useLayoutEffect(() => {
    if (!id || !(motion || colorScheme)) return undefined;
    const root = document.documentElement;
    let releaseRoot: (() => void) | undefined;
    const syncClaim = () => {
      const skinsRoot = root.getAttribute("data-skin") === id;
      if (skinsRoot === Boolean(releaseRoot)) return;
      if (skinsRoot) {
        releaseRoot = claimRoot(root, motion, colorScheme);
      } else {
        releaseRoot?.();
        releaseRoot = undefined;
      }
    };
    syncClaim();
    // a skin switcher can stamp data-skin after this effect ran
    const observer = new MutationObserver(syncClaim);
    observer.observe(root, { attributes: true, attributeFilter: ["data-skin"] });
    return () => {
      observer.disconnect();
      releaseRoot?.();
    };
  }, [id, motion, colorScheme]);
}

export function SkinProvider({ skin, children }: SkinProviderProps) {
  useRootSkinScope(skin);
  return <SkinContext value={skin}>{children}</SkinContext>;
}

export function useSkin(): ControlUiSkin {
  return useContext(SkinContext);
}

export function SkinAdornment<Scope extends SkinAdornmentScope, Part extends SkinAdornmentPart<Scope>>({
  scope,
  part,
  context,
}: SkinAdornmentProps<Scope, Part>) {
  const skin = useSkin();
  return skinAdornment(skin, scope, part, context);
}

/** The skin's icon for `name`, or the component's own `fallback` when the skin leaves it unset. */
export function useSkinIcon(name: SkinIconName, fallback: SkinIconComponent): SkinIconComponent {
  return useSkin().icons?.[name] ?? fallback;
}

/** Element form of `useSkinIcon`, for icons declared outside a render body, such as module-level status maps. */
export function SkinIcon({ name, fallback, ...props }: SkinIconElementProps) {
  const Icon = useSkinIcon(name, fallback);
  return <Icon {...props} />;
}
