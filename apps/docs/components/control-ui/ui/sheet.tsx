"use client";

import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { type ComponentProps, type CSSProperties, createContext, useContext } from "react";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn, stateClassName } from "@/components/control-ui/lib/cn";
import { PopupCloseButton, popupBackdropStyle } from "@/components/control-ui/popup-parts";
import { skinScopeAttributes } from "@/components/control-ui/skin";
import { useSkin } from "@/components/control-ui/skin-provider";

export const sheetBodyPaddings = ["default", "none"] as const;

export type SheetBodyPadding = (typeof sheetBodyPaddings)[number];

export const sheetSides = ["right", "left"] as const;

export type SheetSide = (typeof sheetSides)[number];

// Only a modal sheet blocks the page behind it: the others carry no aria-modal and draw no backdrop over it.
const SheetModalContext = createContext(true);

export type SheetProps<Payload = unknown> = SheetPrimitive.Root.Props<Payload>;

export function Sheet<Payload>(props: SheetProps<Payload>) {
  return (
    <SheetModalContext value={(props.modal ?? true) === true}>
      <SheetPrimitive.Root {...props} />
    </SheetModalContext>
  );
}

export type SheetTriggerProps = ComponentProps<typeof SheetPrimitive.Trigger> & { style?: CSSProperties & PopupKnobStyle };

export function SheetTrigger({ className, ...props }: SheetTriggerProps) {
  return <SheetPrimitive.Trigger data-control-ui="sheet" data-popup-kind="sheet" data-slot="trigger" className={className} {...props} />;
}

export type SheetCloseProps = ComponentProps<typeof SheetPrimitive.Close> & { style?: CSSProperties & PopupKnobStyle };

export function SheetClose({ className, ...props }: SheetCloseProps) {
  return <SheetPrimitive.Close data-control-ui="sheet" data-popup-kind="sheet" data-slot="close" className={className} {...props} />;
}

export type SheetContentProps = Omit<ComponentProps<typeof SheetPrimitive.Popup>, "style"> & { style?: CSSProperties & PopupKnobStyle } & {
  /** `left` is the inline-start edge and `right` the inline-end edge, so the sheet follows the writing direction like Sidebar does. */
  side?: SheetSide;
  showCloseButton?: boolean;
  closeLabel?: string;
};

export function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = false,
  closeLabel = "Close",
  style,
  ...props
}: SheetContentProps) {
  const skin = useSkin();
  const backdropStyle = popupBackdropStyle(style);
  const modal = useContext(SheetModalContext);
  return (
    <SheetPrimitive.Portal {...skinScopeAttributes(skin)}>
      {modal ? (
        <SheetPrimitive.Backdrop
          data-control-ui="sheet"
          data-popup-kind="sheet"
          data-slot="backdrop"
          data-control-family="popup"
          data-popup-part="backdrop"
          className="cui-popup fixed inset-0 z-(--z-overlay)"
          style={backdropStyle}
        />
      ) : null}
      <SheetPrimitive.Popup
        aria-modal={modal || undefined}
        data-control-ui="sheet"
        data-popup-kind="sheet"
        data-control-family="popup"
        data-slot="content"
        data-popup-part="surface"
        data-surface="modal"
        className={stateClassName(
          cn("cui-popup fixed inset-y-0 z-(--z-modal) flex h-full w-3/4 max-w-sm flex-col", side === "left" ? "start-0" : "end-0"),
          className,
        )}
        style={style}
        {...props}
        data-side={side}
      >
        {children}
        {showCloseButton ? <SheetPrimitive.Close render={<PopupCloseButton label={closeLabel} />} /> : null}
      </SheetPrimitive.Popup>
    </SheetPrimitive.Portal>
  );
}

export type SheetHeaderProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return (
    <div
      data-control-ui="sheet"
      data-control-family="popup"
      data-popup-kind="sheet"
      data-slot="header"
      className={cn("cui-popup flex shrink-0 flex-col", className)}
      {...props}
    />
  );
}

export type SheetBodyProps = ComponentProps<"div"> & { padding?: SheetBodyPadding; style?: CSSProperties & PopupKnobStyle };

export function SheetBody({ padding = "default", className, ...props }: SheetBodyProps) {
  return (
    <div
      data-control-ui="sheet"
      data-control-family="popup"
      data-popup-kind="sheet"
      data-slot="body"
      data-padding={padding}
      className={cn("cui-popup flex min-h-0 flex-1 flex-col overflow-y-auto", className)}
      {...props}
    />
  );
}

export type SheetFooterProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export function SheetFooter({ className, ...props }: SheetFooterProps) {
  return (
    <div
      data-control-ui="sheet"
      data-control-family="popup"
      data-popup-kind="sheet"
      data-slot="footer"
      className={cn("cui-popup mt-auto flex shrink-0 flex-col-reverse sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

export type SheetTitleProps = ComponentProps<typeof SheetPrimitive.Title> & { style?: CSSProperties & PopupKnobStyle };

export function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <SheetPrimitive.Title
      data-control-ui="sheet"
      data-control-family="popup"
      data-popup-kind="sheet"
      data-slot="title"
      className={stateClassName("cui-popup", className)}
      {...props}
    />
  );
}

export type SheetDescriptionProps = ComponentProps<typeof SheetPrimitive.Description> & { style?: CSSProperties & PopupKnobStyle };

export function SheetDescription({ className, ...props }: SheetDescriptionProps) {
  return (
    <SheetPrimitive.Description
      data-control-ui="sheet"
      data-control-family="popup"
      data-popup-kind="sheet"
      data-slot="description"
      className={stateClassName("cui-popup", className)}
      {...props}
    />
  );
}
