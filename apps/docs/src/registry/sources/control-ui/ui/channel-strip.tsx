"use client";

import type { ComponentProps, CSSProperties } from "react";
import { createContext, use, useId, useLayoutEffect, useState, useSyncExternalStore } from "react";
import type { ChannelStripKnobStyle } from "@/components/control-ui/knob-contracts/channel-strip-knobs";
import { cn } from "@/components/control-ui/lib/cn";

export type ChannelStripVariant = "default" | "master";

type ChannelStripPartProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & ChannelStripKnobStyle };

export type MixerProps = ChannelStripPartProps;

export type ChannelStripProps = ChannelStripPartProps & { variant?: ChannelStripVariant };

export type ChannelStripHeaderProps = ChannelStripPartProps;

export type ChannelStripTitleProps = ComponentProps<"span">;

export type ChannelStripActionsProps = ChannelStripPartProps;

export type ChannelStripBodyProps = ChannelStripPartProps;

export type ChannelStripValueProps = ChannelStripPartProps;

export type ChannelStripControlsProps = ChannelStripPartProps;

type ChannelStripTitleRegistry = { defaultId: string; register: (id: string) => () => void };

const ChannelStripTitleContext = createContext<ChannelStripTitleRegistry | null>(null);

function subscribeToNothing() {
  return () => {};
}

export function Mixer({ className, ...props }: MixerProps) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: a mixer is a named group of channel strips, not a fieldset form group.
    <div
      role="group"
      data-control-ui="channel-strip"
      data-control-family="channel-strip"
      data-slot="mixer"
      className={cn("cui-channel-strip", className)}
      {...props}
    />
  );
}

export function ChannelStrip({ variant = "default", className, "aria-label": ariaLabel, ...props }: ChannelStripProps) {
  const defaultTitleId = useId();
  const [titleId, setTitleId] = useState<string>();
  const [titleRegistry] = useState<ChannelStripTitleRegistry>(() => ({
    defaultId: defaultTitleId,
    register: (id) => {
      setTitleId(id);
      return () => setTitleId((current) => (current === id ? undefined : current));
    },
  }));
  // the server cannot see a title nested in the header, so it references one; the client drops the reference when none mounted
  const hydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
  const labelledBy = hydrated ? titleId : defaultTitleId;
  return (
    <ChannelStripTitleContext value={titleRegistry}>
      {/* biome-ignore lint/a11y/useSemanticElements: a channel strip is a labelled group of controls, not a fieldset form group. */}
      <div
        role="group"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabel === undefined ? labelledBy : undefined}
        data-control-ui="channel-strip"
        data-control-family="channel-strip"
        data-slot="root"
        data-variant={variant}
        className={cn("cui-channel-strip min-w-0", className)}
        {...props}
      />
    </ChannelStripTitleContext>
  );
}

export function ChannelStripHeader({ className, ...props }: ChannelStripHeaderProps) {
  return (
    <div
      data-control-ui="channel-strip"
      data-control-family="channel-strip"
      data-slot="header"
      className={cn("cui-channel-strip flex min-w-0 items-center", className)}
      {...props}
    />
  );
}

export function ChannelStripTitle({ className, id, ...props }: ChannelStripTitleProps) {
  const registry = use(ChannelStripTitleContext);
  const register = registry?.register;
  const titleId = id ?? registry?.defaultId;
  useLayoutEffect(() => (titleId === undefined ? undefined : register?.(titleId)), [register, titleId]);
  return (
    <span
      data-control-ui="channel-strip"
      data-control-family="channel-strip"
      data-slot="title"
      className={cn("cui-channel-strip min-w-0 flex-1 truncate", className)}
      {...props}
      id={titleId}
    />
  );
}

export function ChannelStripActions({ className, ...props }: ChannelStripActionsProps) {
  return (
    <div
      data-control-ui="channel-strip"
      data-control-family="channel-strip"
      data-slot="actions"
      className={cn("cui-channel-strip flex shrink-0 items-center", className)}
      {...props}
    />
  );
}

export function ChannelStripBody({ className, ...props }: ChannelStripBodyProps) {
  return (
    <div
      data-control-ui="channel-strip"
      data-control-family="channel-strip"
      data-slot="body"
      className={cn("cui-channel-strip flex items-stretch justify-center", className)}
      {...props}
    />
  );
}

export function ChannelStripValue({ className, ...props }: ChannelStripValueProps) {
  return (
    <div
      data-control-ui="channel-strip"
      data-control-family="channel-strip"
      data-slot="value"
      className={cn("cui-channel-strip tabular-nums", className)}
      {...props}
    />
  );
}

export function ChannelStripControls({ className, ...props }: ChannelStripControlsProps) {
  return (
    <div
      data-control-ui="channel-strip"
      data-control-family="channel-strip"
      data-slot="controls"
      className={cn("cui-channel-strip flex flex-wrap content-start items-center justify-center", className)}
      {...props}
    />
  );
}
