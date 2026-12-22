"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useState, useSyncExternalStore } from "react";
import type { OpenChangeEventDetails } from "@/components/control-ui/control-props";
import { cn } from "@/components/control-ui/lib/cn";
import { PopupCloseButton } from "@/components/control-ui/popup-parts";
import { Button } from "@/components/control-ui/ui/button";
import type { DialogContentProps, DialogProps } from "@/components/control-ui/ui/dialog";
import {
  Dialog,
  DialogBody,
  type DialogBodyProps,
  DialogClose,
  type DialogCloseProps,
  DialogContent,
  DialogDescription,
  type DialogDescriptionProps,
  DialogFooter,
  type DialogFooterProps,
  DialogHeader,
  type DialogHeaderProps,
  DialogTitle,
  type DialogTitleProps,
  DialogTrigger,
  type DialogTriggerProps,
} from "@/components/control-ui/ui/dialog";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/control-ui/ui/drawer";

export type ResponsiveDialogProps = Pick<
  DialogProps,
  "modal" | "open" | "defaultOpen" | "onOpenChangeComplete" | "disablePointerDismissal"
> & {
  children?: ReactNode;
  onOpenChange?: (open: boolean, eventDetails: OpenChangeEventDetails) => void;
};

export type ResponsiveDialogContentProps = DialogContentProps & {
  dialogClassName?: string;
  drawerClassName?: string;
};

// Same boundary as the `sm:` footer and header rules, so the drawer and its stacked layout switch together.
const MOBILE_QUERY = "(width < 40rem)";
const ResponsiveDialogContext = createContext<boolean | null>(null);

function subscribeToMobileDialog(onStoreChange: () => void) {
  const query = window.matchMedia(MOBILE_QUERY);
  query.addEventListener("change", onStoreChange);
  return () => query.removeEventListener("change", onStoreChange);
}

function getMobileDialogSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getMobileDialogServerSnapshot() {
  return false;
}

function useResponsiveDialogContext() {
  const isMobile = useContext(ResponsiveDialogContext);
  if (isMobile === null) throw new Error("Responsive dialog parts must be used within ResponsiveDialog");
  return isMobile;
}

export function ResponsiveDialog({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  onOpenChangeComplete,
  modal,
  disablePointerDismissal,
  children,
}: ResponsiveDialogProps) {
  const isMobile = useSyncExternalStore(subscribeToMobileDialog, getMobileDialogSnapshot, getMobileDialogServerSnapshot);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = controlledOpen ?? uncontrolledOpen;

  function handleOpenChange(nextOpen: boolean, eventDetails: OpenChangeEventDetails) {
    onOpenChange?.(nextOpen, eventDetails);
    if (controlledOpen === undefined && !eventDetails.isCanceled) setUncontrolledOpen(nextOpen);
  }

  return (
    <ResponsiveDialogContext.Provider value={isMobile}>
      {isMobile ? (
        <Drawer
          open={open}
          onOpenChange={handleOpenChange}
          onOpenChangeComplete={onOpenChangeComplete}
          modal={modal}
          disablePointerDismissal={disablePointerDismissal}
          side="bottom"
        >
          {children}
        </Drawer>
      ) : (
        <Dialog
          open={open}
          onOpenChange={handleOpenChange}
          onOpenChangeComplete={onOpenChangeComplete}
          modal={modal}
          disablePointerDismissal={disablePointerDismissal}
        >
          {children}
        </Dialog>
      )}
    </ResponsiveDialogContext.Provider>
  );
}

// handle brands to one primitive — a Dialog handle cannot address a Drawer
export type ResponsiveDialogTriggerProps = Omit<DialogTriggerProps, "handle">;

export function ResponsiveDialogTrigger(props: ResponsiveDialogTriggerProps) {
  const isMobile = useResponsiveDialogContext();
  return isMobile ? <DrawerTrigger {...props} /> : <DialogTrigger {...props} />;
}

export type ResponsiveDialogCloseProps = DialogCloseProps;

export function ResponsiveDialogClose({
  variant = "surface",
  size = "sm",
  tone = "neutral",
  iconOnly,
  ...props
}: ResponsiveDialogCloseProps) {
  const isMobile = useResponsiveDialogContext();

  if (!isMobile) {
    return <DialogClose variant={variant} size={size} tone={tone} iconOnly={iconOnly} {...props} />;
  }

  return (
    <DrawerClose render={<Button data-popup-part="close" variant={variant} size={size} tone={tone} iconOnly={iconOnly} />} {...props} />
  );
}

export function ResponsiveDialogContent({
  className,
  dialogClassName,
  drawerClassName,
  children,
  showCloseButton = true,
  closeLabel = "Close",
  ...props
}: ResponsiveDialogContentProps) {
  const isMobile = useResponsiveDialogContext();

  if (!isMobile) {
    return (
      <DialogContent className={cn(className, dialogClassName)} showCloseButton={showCloseButton} closeLabel={closeLabel} {...props}>
        {children}
      </DialogContent>
    );
  }

  return (
    <DrawerContent className={cn("relative", className, drawerClassName)} {...props}>
      <DrawerBody padding="none">{children}</DrawerBody>
      {showCloseButton ? <DrawerClose render={<PopupCloseButton label={closeLabel} />} /> : null}
    </DrawerContent>
  );
}

export type ResponsiveDialogHeaderProps = DialogHeaderProps;

export function ResponsiveDialogHeader(props: ResponsiveDialogHeaderProps) {
  const isMobile = useResponsiveDialogContext();
  return isMobile ? <DrawerHeader {...props} /> : <DialogHeader {...props} />;
}

export type ResponsiveDialogBodyProps = DialogBodyProps;

export function ResponsiveDialogBody(props: ResponsiveDialogBodyProps) {
  return <DialogBody {...props} />;
}

export type ResponsiveDialogFooterProps = DialogFooterProps;

export function ResponsiveDialogFooter(props: ResponsiveDialogFooterProps) {
  const isMobile = useResponsiveDialogContext();
  return isMobile ? <DrawerFooter {...props} /> : <DialogFooter {...props} />;
}

export type ResponsiveDialogTitleProps = DialogTitleProps;

export function ResponsiveDialogTitle(props: ResponsiveDialogTitleProps) {
  const isMobile = useResponsiveDialogContext();
  return isMobile ? <DrawerTitle {...props} /> : <DialogTitle {...props} />;
}

export type ResponsiveDialogDescriptionProps = DialogDescriptionProps;

export function ResponsiveDialogDescription(props: ResponsiveDialogDescriptionProps) {
  const isMobile = useResponsiveDialogContext();
  return isMobile ? <DrawerDescription {...props} /> : <DialogDescription {...props} />;
}
