"use client";

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import type { ComponentProps, CSSProperties } from "react";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { popupBackdropStyle } from "@/components/control-ui/popup-parts";
import { skinScopeAttributes } from "@/components/control-ui/skin";
import { useSkin } from "@/components/control-ui/skin-provider";
import type { ButtonProps } from "@/components/control-ui/ui/button";
import { Button } from "@/components/control-ui/ui/button";

export type AlertDialogProps<Payload = unknown> = AlertDialogPrimitive.Root.Props<Payload>;

export type AlertDialogContentProps = Omit<ComponentProps<"div">, "style"> &
  Pick<ComponentProps<typeof AlertDialogPrimitive.Popup>, "initialFocus" | "finalFocus"> & {
    style?: CSSProperties & PopupKnobStyle;
  };

export function AlertDialog<Payload>(props: AlertDialogProps<Payload>) {
  return <AlertDialogPrimitive.Root {...props} />;
}

export type AlertDialogTriggerProps = ComponentProps<typeof AlertDialogPrimitive.Trigger> & { style?: CSSProperties & PopupKnobStyle };

export function AlertDialogTrigger({ className, ...props }: AlertDialogTriggerProps) {
  return (
    <AlertDialogPrimitive.Trigger
      data-control-ui="alert-dialog"
      data-popup-kind="alert-dialog"
      data-slot="trigger"
      className={className}
      {...props}
    />
  );
}

export type AlertDialogCloseProps = ComponentProps<typeof AlertDialogPrimitive.Close> &
  Pick<ButtonProps, "variant" | "size" | "tone" | "iconOnly">;

export function AlertDialogClose({ variant = "surface", size = "sm", tone = "neutral", iconOnly, ...props }: AlertDialogCloseProps) {
  return (
    <AlertDialogPrimitive.Close
      render={<Button data-popup-part="close" variant={variant} size={size} tone={tone} iconOnly={iconOnly} />}
      {...props}
    />
  );
}

export function AlertDialogContent({ className, children, style, ...props }: AlertDialogContentProps) {
  const skin = useSkin();
  const backdropStyle = popupBackdropStyle(style);
  return (
    <AlertDialogPrimitive.Portal {...skinScopeAttributes(skin)}>
      <AlertDialogPrimitive.Backdrop
        data-control-ui="alert-dialog"
        data-popup-kind="alert-dialog"
        data-slot="backdrop"
        data-control-family="popup"
        data-popup-part="backdrop"
        className="cui-popup fixed inset-0 z-(--z-overlay)"
        style={backdropStyle}
      />
      <AlertDialogPrimitive.Popup
        aria-modal
        data-control-ui="alert-dialog"
        data-popup-kind="alert-dialog"
        data-slot="content"
        data-control-family="popup"
        data-popup-part="surface"
        data-surface="modal"
        className={cn("cui-popup fixed left-1/2 top-[12vh] z-(--z-modal) flex w-[calc(100%-2rem)] -translate-x-1/2 flex-col", className)}
        style={style}
        {...props}
      >
        {children}
      </AlertDialogPrimitive.Popup>
    </AlertDialogPrimitive.Portal>
  );
}

export type AlertDialogHeaderProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export function AlertDialogHeader({ className, ...props }: AlertDialogHeaderProps) {
  return (
    <div
      data-control-ui="alert-dialog"
      data-control-family="popup"
      data-popup-kind="alert-dialog"
      data-slot="header"
      className={cn("cui-popup grid shrink-0 grid-cols-1", className)}
      {...props}
    />
  );
}

export type AlertDialogBodyProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export function AlertDialogBody({ className, ...props }: AlertDialogBodyProps) {
  return (
    <div
      data-control-ui="alert-dialog"
      data-control-family="popup"
      data-popup-kind="alert-dialog"
      data-slot="body"
      className={cn("cui-popup grid min-h-0 grid-cols-1 overflow-y-auto", className)}
      {...props}
    />
  );
}

export type AlertDialogFooterProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export function AlertDialogFooter({ className, ...props }: AlertDialogFooterProps) {
  return (
    <div
      data-control-ui="alert-dialog"
      data-control-family="popup"
      data-popup-kind="alert-dialog"
      data-slot="footer"
      className={cn("cui-popup flex shrink-0 flex-col-reverse sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

export type AlertDialogTitleProps = ComponentProps<"h2"> & { style?: CSSProperties & PopupKnobStyle };

export function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <AlertDialogPrimitive.Title
      data-control-ui="alert-dialog"
      data-control-family="popup"
      data-popup-kind="alert-dialog"
      data-slot="title"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export type AlertDialogDescriptionProps = ComponentProps<"p"> & { style?: CSSProperties & PopupKnobStyle };

export function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps) {
  return (
    <AlertDialogPrimitive.Description
      data-control-ui="alert-dialog"
      data-control-family="popup"
      data-popup-kind="alert-dialog"
      data-slot="description"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}
