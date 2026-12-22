"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { type ComponentProps, type CSSProperties, createContext, useContext } from "react";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { PopupCloseButton, popupBackdropStyle } from "@/components/control-ui/popup-parts";
import { skinAdornment, skinScopeAttributes } from "@/components/control-ui/skin";
import { useSkin } from "@/components/control-ui/skin-provider";
import type { ButtonProps } from "@/components/control-ui/ui/button";
import { Button } from "@/components/control-ui/ui/button";

export type DialogProps<Payload = unknown> = DialogPrimitive.Root.Props<Payload>;

export type DialogContentProps = Omit<ComponentProps<"div">, "style"> &
  Pick<ComponentProps<typeof DialogPrimitive.Popup>, "initialFocus" | "finalFocus"> & {
    style?: CSSProperties & PopupKnobStyle;
    showCloseButton?: boolean;
    closeLabel?: string;
  };

// APG marks a modal dialog with aria-modal, which Base UI's popup omits. `false` and "trap-focus" keep the page behind
// the dialog interactive, so those dialogs aren't modal and draw no backdrop over it.
const DialogModalContext = createContext(true);

export function Dialog<Payload>(props: DialogProps<Payload>) {
  return (
    <DialogModalContext value={(props.modal ?? true) === true}>
      <DialogPrimitive.Root {...props} />
    </DialogModalContext>
  );
}

export type DialogTriggerProps = ComponentProps<typeof DialogPrimitive.Trigger> & { style?: CSSProperties & PopupKnobStyle };

export function DialogTrigger({ className, ...props }: DialogTriggerProps) {
  return <DialogPrimitive.Trigger data-control-ui="dialog" data-popup-kind="dialog" data-slot="trigger" className={className} {...props} />;
}

export type DialogCloseProps = ComponentProps<typeof DialogPrimitive.Close> & Pick<ButtonProps, "variant" | "size" | "tone" | "iconOnly">;

export function DialogClose({ variant = "surface", size = "sm", tone = "neutral", iconOnly, ...props }: DialogCloseProps) {
  return (
    <DialogPrimitive.Close
      render={<Button data-popup-part="close" variant={variant} size={size} tone={tone} iconOnly={iconOnly} />}
      {...props}
    />
  );
}

export function DialogContent({ className, children, showCloseButton = true, closeLabel = "Close", style, ...props }: DialogContentProps) {
  const skin = useSkin();
  const backdropStyle = popupBackdropStyle(style);
  const modal = useContext(DialogModalContext);
  return (
    <DialogPrimitive.Portal {...skinScopeAttributes(skin)}>
      {modal ? (
        <DialogPrimitive.Backdrop
          data-control-ui="dialog"
          data-popup-kind="dialog"
          data-slot="backdrop"
          data-control-family="popup"
          data-popup-part="backdrop"
          className="cui-popup fixed inset-0 z-(--z-overlay)"
          style={backdropStyle}
        />
      ) : null}
      <DialogPrimitive.Popup
        aria-modal={modal || undefined}
        data-control-ui="dialog"
        data-popup-kind="dialog"
        data-slot="content"
        data-control-family="popup"
        data-popup-part="surface"
        data-surface="modal"
        className={cn("cui-popup fixed left-1/2 top-[12vh] z-(--z-modal) flex w-[calc(100%-2rem)] -translate-x-1/2 flex-col", className)}
        style={style}
        {...props}
      >
        {skinAdornment(skin, "dialog", "titlebar", {})}
        {children}
        {showCloseButton ? <DialogPrimitive.Close render={<PopupCloseButton label={closeLabel} />} /> : null}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

export type DialogHeaderProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return (
    <div
      data-control-ui="dialog"
      data-control-family="popup"
      data-popup-kind="dialog"
      data-slot="header"
      className={cn("cui-popup grid shrink-0 grid-cols-1", className)}
      {...props}
    />
  );
}

export type DialogBodyProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export function DialogBody({ className, ...props }: DialogBodyProps) {
  return (
    <div
      data-control-ui="dialog"
      data-control-family="popup"
      data-popup-kind="dialog"
      data-slot="body"
      className={cn("cui-popup grid min-h-0 grid-cols-1 overflow-y-auto", className)}
      {...props}
    />
  );
}

export type DialogFooterProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return (
    <div
      data-control-ui="dialog"
      data-control-family="popup"
      data-popup-kind="dialog"
      data-slot="footer"
      className={cn("cui-popup flex shrink-0 flex-col-reverse sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

export type DialogTitleProps = ComponentProps<"h2"> & { style?: CSSProperties & PopupKnobStyle };

export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      data-control-ui="dialog"
      data-control-family="popup"
      data-popup-kind="dialog"
      data-slot="title"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export type DialogDescriptionProps = ComponentProps<"p"> & { style?: CSSProperties & PopupKnobStyle };

export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description
      data-control-ui="dialog"
      data-control-family="popup"
      data-popup-kind="dialog"
      data-slot="description"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}
