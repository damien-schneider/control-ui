"use client";

import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import type { ComponentProps, CSSProperties } from "react";
import type { ControlSize } from "@/components/control-ui/control-variants";
import type { AvatarKnobStyle } from "@/components/control-ui/knob-contracts/avatar-knobs";
import { cn } from "@/components/control-ui/lib/cn";

export type AvatarProps = Omit<ComponentProps<"span">, "style"> & {
  /** Named step of `--cui-avatar-size`. Omit it to keep the size the recipe or an ancestor recipe sets. */
  size?: ControlSize;
  style?: CSSProperties & AvatarKnobStyle;
};

export type AvatarGroupProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & AvatarKnobStyle };

export type AvatarImageProps = ComponentProps<"img"> & {
  onLoadingStatusChange?: (status: "idle" | "loading" | "loaded" | "error") => void;
} & { style?: CSSProperties & AvatarKnobStyle };

export type AvatarFallbackProps = Omit<ComponentProps<"span">, "style"> & {
  delay?: number;
  style?: CSSProperties & AvatarKnobStyle;
};

export const avatarBadgeStatuses = ["online", "away", "busy", "offline"] as const;

export type AvatarBadgeStatus = (typeof avatarBadgeStatuses)[number];

export type AvatarBadgeProps = Omit<ComponentProps<"span">, "style"> & {
  status?: AvatarBadgeStatus;
  /** Text alternative for the badge. Defaults to `status` so presence is never colour-only; pass `""` for a decorative badge. */
  label?: string;
  style?: CSSProperties & AvatarKnobStyle;
};

export function Avatar({ size, className, ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      data-control-ui="avatar"
      data-control-family="avatar"
      data-slot="root"
      data-size={size}
      className={cn("cui-avatar relative inline-flex shrink-0 select-none items-center justify-center align-middle", className)}
      {...props}
    />
  );
}

export function AvatarGroup({ className, ...props }: AvatarGroupProps) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: Profile imagery is not a form fieldset.
    <div
      role="group"
      data-control-ui="avatar"
      data-control-family="avatar"
      data-slot="group"
      className={cn("cui-avatar isolate inline-flex items-center", className)}
      {...props}
    />
  );
}

export function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <AvatarPrimitive.Image
      data-control-ui="avatar"
      data-control-family="avatar"
      data-slot="image"
      className={cn("cui-avatar size-full object-cover", className)}
      {...props}
    />
  );
}

export function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return (
    <AvatarPrimitive.Fallback
      data-control-ui="avatar"
      data-control-family="avatar"
      data-slot="fallback"
      className={cn("cui-avatar flex size-full items-center justify-center", className)}
      {...props}
    />
  );
}

export function AvatarBadge({ className, status, label = status, children, ...props }: AvatarBadgeProps) {
  return (
    <span
      data-control-ui="avatar"
      data-control-family="avatar"
      data-slot="badge"
      data-status={status}
      className={cn("cui-avatar absolute inline-flex items-center justify-center", className)}
      {...props}
    >
      {children}
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  );
}
