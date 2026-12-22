"use client";

import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
import type { ComponentProps, CSSProperties } from "react";
import type { ToolbarKnobStyle } from "@/components/control-ui/knob-contracts/toolbar-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { keepRingOnKeyboardFocus } from "@/components/control-ui/lib/keyboard-focus-ring";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";

export type ToolbarVariant = "default" | "inverse" | "floating";
export type ToolbarChrome = "standalone" | "embedded";

export type ToolbarLinkVariant = "default" | "track";

export type ToolbarProps = Omit<ComponentProps<"div">, "style"> & {
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  loopFocus?: boolean;
  variant?: ToolbarVariant;
  chrome?: ToolbarChrome;
  style?: CSSProperties & ToolbarKnobStyle;
};

export type ToolbarButtonProps = Omit<ComponentProps<"button">, "style"> &
  Pick<ComponentProps<typeof ToolbarPrimitive.Button>, "render" | "nativeButton" | "focusableWhenDisabled"> & {
    iconOnly?: boolean;
    style?: CSSProperties & ToolbarKnobStyle;
  };

export type ToolbarLinkProps = Omit<ComponentProps<"a">, "style"> &
  Pick<ComponentProps<typeof ToolbarPrimitive.Link>, "render"> & {
    variant?: ToolbarLinkVariant;
    active?: boolean;
    style?: CSSProperties & ToolbarKnobStyle;
  };

export type ToolbarGroupProps = ComponentProps<"div"> & { disabled?: boolean; style?: CSSProperties & ToolbarKnobStyle };

export type ToolbarSeparatorProps = Omit<ComponentProps<"div">, "style"> & {
  orientation?: "horizontal" | "vertical";
  style?: CSSProperties & ToolbarKnobStyle;
};

export type ToolbarInputProps = Omit<ComponentProps<"input">, "style"> &
  Pick<ComponentProps<typeof ToolbarPrimitive.Input>, "render"> & {
    style?: CSSProperties & ToolbarKnobStyle;
  };

export function Toolbar({
  orientation = "horizontal",
  variant = "default",
  chrome = "standalone",
  className,
  children,
  ref,
  ...props
}: ToolbarProps) {
  const groupRef = useMergedRefs(keepRingOnKeyboardFocus, ref);
  return (
    <ToolbarPrimitive.Root
      ref={groupRef}
      orientation={orientation}
      data-control-ui="toolbar"
      data-control-family="toolbar"
      data-slot="root"
      data-variant={variant}
      data-chrome={chrome}
      className={cn(
        "cui-toolbar group/toolbar inline-flex",
        orientation === "vertical" ? "flex-col items-stretch" : "items-center",
        className,
      )}
      {...props}
    >
      {variant === "floating" && (
        <div
          aria-hidden="true"
          data-control-ui="toolbar"
          data-control-family="popup"
          data-popup-kind="toolbar"
          data-popup-part="surface"
          data-popup-static=""
          data-surface="floating"
          data-slot="surface"
          className="cui-popup pointer-events-none absolute inset-0 -z-1"
        />
      )}
      {children}
    </ToolbarPrimitive.Root>
  );
}

export function ToolbarButton({ iconOnly = false, className, ...props }: ToolbarButtonProps) {
  return (
    <ToolbarPrimitive.Button
      data-control-ui="toolbar"
      data-control-family="toolbar"
      data-slot="button"
      data-control="true"
      data-size="sm"
      data-icon-only={iconOnly ? "true" : undefined}
      className={cn(
        "cui-toolbar inline-flex shrink-0 items-center justify-center select-none data-[disabled]:pointer-events-none [&_svg]:block [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

export function ToolbarLink({ variant = "default", active = false, className, ...props }: ToolbarLinkProps) {
  return (
    <ToolbarPrimitive.Link
      data-control-ui="toolbar"
      data-control-family="toolbar"
      data-slot="link"
      data-control="true"
      data-size="sm"
      data-variant={variant}
      data-active={active || undefined}
      aria-current={active ? "page" : undefined}
      className={cn(
        "cui-toolbar inline-flex shrink-0 items-center justify-center [&_svg]:block [&_svg]:pointer-events-none [&_svg]:shrink-0",
        variant === "track" && "relative z-[2]",
        className,
      )}
      {...props}
    />
  );
}

export function ToolbarGroup({ className, ...props }: ToolbarGroupProps) {
  return (
    <ToolbarPrimitive.Group
      data-control-ui="toolbar"
      data-control-family="toolbar"
      data-slot="group"
      className={cn(
        "cui-toolbar inline-flex items-center data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className,
      )}
      {...props}
    />
  );
}

export function ToolbarSeparator({ orientation, className, ...props }: ToolbarSeparatorProps) {
  return (
    <ToolbarPrimitive.Separator
      {...(orientation && { orientation })}
      data-control-ui="toolbar"
      data-control-family="toolbar"
      data-slot="separator"
      className={cn("cui-toolbar shrink-0 self-stretch", className)}
      {...props}
    />
  );
}

export function ToolbarInput({ className, ...props }: ToolbarInputProps) {
  return (
    <ToolbarPrimitive.Input
      data-control-ui="toolbar"
      data-control-family="toolbar"
      data-slot="input"
      data-control="true"
      data-size="sm"
      className={cn("cui-toolbar min-w-0", className)}
      {...props}
    />
  );
}
