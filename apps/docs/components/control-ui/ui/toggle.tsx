"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { type ComponentProps, useContext } from "react";
import type { ControlledMultiChoice, HoverIndicator, SelectionIndicator } from "@/components/control-ui/control-props";
import { TrackHighlight } from "@/components/control-ui/extensions/track-highlight";
import { cn } from "@/components/control-ui/lib/cn";
import { keepRingOnKeyboardFocus } from "@/components/control-ui/lib/keyboard-focus-ring";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { type SkinIconProps, skinAdornment } from "@/components/control-ui/skin";
import { useSkin, useSkinIcon } from "@/components/control-ui/skin-provider";

import type { ButtonProps } from "@/components/control-ui/ui/button";
import {
  ButtonTrackContext,
  buttonContentClasses,
  buttonStructureClasses,
  buttonTrackStructureClasses,
} from "@/components/control-ui/ui/button";

export type ToggleProps = Omit<ButtonProps, "render" | "nativeButton" | "value" | "focusableWhenDisabled"> & {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  value?: string;
  showCheck?: boolean;
};

export type ToggleGroupIndicator = SelectionIndicator | HoverIndicator;

export type ToggleGroupProps<TValue extends string = string> = Omit<ComponentProps<"div">, "defaultValue" | "onChange"> &
  ControlledMultiChoice<TValue> & {
    multiple?: boolean;
    disabled?: boolean;
    loopFocus?: boolean;
    orientation?: "horizontal" | "vertical";
    indicator?: ToggleGroupIndicator;
  };

const toggleItemSelector = '[data-control-ui="toggle"][data-slot="root"]';
const pressedToggleSelector = '[data-control-ui="toggle"][data-slot="root"][data-active="true"]';

function ToggleCheckIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M2.5 6.5 5 9l4.5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Toggle({
  variant = "surface",
  size = "sm",
  tone = "neutral",
  active,
  iconOnly = false,
  shape = "default",
  layout = "inline",
  showCheck = false,
  className,
  pressed,
  defaultPressed,
  onPressedChange,
  value,
  disabled,
  children,
  ...props
}: ToggleProps) {
  const CheckGlyph = useSkinIcon("check", ToggleCheckIcon);
  const skin = useSkin();
  const layer = skinAdornment(skin, "button", "layer", { variant, tone });
  const tracksHover = useContext(ButtonTrackContext);
  return (
    <TogglePrimitive
      data-track-item={tracksHover ? "" : undefined}
      pressed={pressed}
      defaultPressed={defaultPressed}
      onPressedChange={onPressedChange}
      value={value}
      disabled={disabled}
      render={(renderProps, state) => {
        const isActive = active ?? state.pressed;
        return (
          <button
            type="button"
            {...renderProps}
            data-control-ui="toggle"
            data-control-family="button"
            data-slot="root"
            data-control="true"
            data-active={isActive ? "true" : undefined}
            data-variant={variant}
            data-tone={tone}
            data-size={size}
            data-icon-only={iconOnly ? "true" : undefined}
            data-shape={shape}
            data-layout={layout}
            className={cn("cui-button", buttonStructureClasses, renderProps.className, className)}
          >
            {layer}
            <span
              data-control-ui="toggle"
              data-control-family="button"
              data-slot="content"
              className={cn("cui-button", buttonContentClasses)}
            >
              {showCheck ? (
                <span
                  data-control-ui="toggle"
                  data-control-family="button"
                  data-slot="check"
                  className="cui-button flex shrink-0 items-center justify-center"
                >
                  {isActive ? <CheckGlyph aria-hidden="true" /> : null}
                </span>
              ) : null}
              {renderProps.children}
            </span>
          </button>
        );
      }}
      {...props}
    >
      {children}
    </TogglePrimitive>
  );
}

export function ToggleGroup<TValue extends string = string>({
  className,
  orientation = "horizontal",
  multiple = false,
  indicator,
  children,
  ref,
  ...props
}: ToggleGroupProps<TValue>) {
  const skin = useSkin();
  const groupRef = useMergedRefs(keepRingOnKeyboardFocus, ref);
  const requestedIndicator = indicator ?? skin.indicators?.["toggle-group"] ?? "none";
  const resolvedIndicator = multiple && requestedIndicator === "slide" ? "none" : requestedIndicator;
  const tracksHover = resolvedIndicator === "hover";
  const slides = resolvedIndicator === "slide";
  return (
    <ButtonTrackContext value={tracksHover}>
      <ToggleGroupPrimitive
        ref={groupRef}
        data-control-ui="toggle"
        data-control-family="button"
        data-slot="group"
        data-orientation={orientation}
        data-track={resolvedIndicator}
        orientation={orientation}
        multiple={multiple}
        className={cn(
          "cui-button",
          buttonTrackStructureClasses,
          "inline-flex items-center",
          orientation === "vertical" && "flex-col",
          slides && "relative isolate [&_[data-control-ui=toggle][data-slot=root]]:isolation-auto",
          className,
        )}
        {...props}
      >
        {children}
        {tracksHover ? <TrackHighlight className="z-0" /> : null}
        {slides ? (
          <TrackHighlight className="z-0" itemSelector={toggleItemSelector} activeSelector={pressedToggleSelector} followHover={false} />
        ) : null}
      </ToggleGroupPrimitive>
    </ButtonTrackContext>
  );
}
