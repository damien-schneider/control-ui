"use client";

import type { ToastManagerAddOptions, ToastManagerPromiseOptions, ToastManagerUpdateOptions, ToastObject } from "@base-ui/react/toast";
import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { CircleCheckIcon, CircleXIcon, InfoIcon, TriangleAlertIcon } from "lucide-react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { PopupCloseButton } from "@/components/control-ui/popup-parts";
import { type SkinIconComponent, type SkinIconName, skinScopeAttributes } from "@/components/control-ui/skin";
import { SkinIcon, useSkin } from "@/components/control-ui/skin-provider";
import { Button, type ButtonProps } from "@/components/control-ui/ui/button";
import { Spinner } from "@/components/control-ui/ui/spinner";

export type ToasterProps = Omit<ComponentProps<"div">, "style"> & {
  style?: CSSProperties & PopupKnobStyle;
  /** Rendered inside the toast provider, where `useToast` works. */
  children?: ReactNode;
  /** The edge of the window that toasts enter from and stack away from. */
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
  timeout?: number;
  limit?: number;
  rootStyle?: CSSProperties & PopupKnobStyle;
  indicatorStyle?: CSSProperties & PopupKnobStyle;
  actionStyle?: ButtonProps["style"];
  closeStyle?: ButtonProps["style"];
  label?: string;
  closeLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  warningLabel?: string;
  infoLabel?: string;
  loadingLabel?: string;
};

export const toastManager = ToastPrimitive.createToastManager();

type ToastOptions = Omit<ToastManagerAddOptions<object>, "title">;
type ToastUpdate = ToastManagerUpdateOptions<object>;

const errorDefaults: ToastUpdate = { timeout: 0, priority: "high" };

function persistenceDefaults(options: ToastOptions): ToastUpdate | undefined {
  if (options.type === "error") return errorDefaults;
  return options.actionProps ? { timeout: 0 } : undefined;
}

function show(title: ReactNode, options: ToastOptions = {}) {
  return toastManager.add({ title, ...persistenceDefaults(options), ...options });
}

function withType(type: string) {
  return (title: ReactNode, options?: ToastOptions) => show(title, { type, ...options });
}

function persistentError(update: string | ToastUpdate): ToastUpdate {
  return typeof update === "string" ? { ...errorDefaults, description: update } : { ...errorDefaults, ...update };
}

export const toast = Object.assign(show, {
  success: withType("success"),
  error: withType("error"),
  warning: withType("warning"),
  info: withType("info"),
  /** Stays until it is updated or dismissed: resolve it with `toastManager.update(id, …)` or `toast.dismiss(id)`. */
  loading: withType("loading"),
  message: (title: ReactNode, options?: ToastOptions) => show(title, options),
  promise: <Value,>(promise: Promise<Value>, options: ToastManagerPromiseOptions<Value, object>) => {
    const settled = toastManager.promise(promise, {
      ...options,
      error: (reason: unknown) => persistentError(typeof options.error === "function" ? options.error(reason) : options.error),
    });
    // The error toast already reports the failure, so a caller that does not await must not get an unhandled rejection.
    settled.catch(() => {});
    return settled;
  },
  dismiss: (id?: string) => toastManager.close(id),
});

const statusIcons = {
  success: { name: "success", fallback: CircleCheckIcon },
  error: { name: "error", fallback: CircleXIcon },
  warning: { name: "warning", fallback: TriangleAlertIcon },
  info: { name: "info", fallback: InfoIcon },
} satisfies Record<string, { name: SkinIconName; fallback: SkinIconComponent }>;

type ToastStatus = keyof typeof statusIcons | "loading";

function isToastStatus(type: string | undefined): type is ToastStatus {
  return type === "loading" || (type !== undefined && Object.hasOwn(statusIcons, type));
}

export const useToast = ToastPrimitive.useToastManager;

type ToastListProps = Pick<ToasterProps, "rootStyle" | "indicatorStyle" | "actionStyle" | "closeStyle"> & {
  side: "top" | "bottom";
  closeLabel: string;
  statusLabels: Record<ToastStatus, string>;
};

function ToastIndicator({ status, style }: { status: ToastStatus | undefined; style: ToasterProps["indicatorStyle"] }) {
  if (!status) return null;
  const statusIcon = status === "loading" ? null : statusIcons[status];
  return (
    <span
      aria-hidden="true"
      data-control-ui="toast"
      data-control-family="popup"
      data-popup-kind="toast"
      data-slot="indicator"
      style={style}
      className="cui-popup shrink-0"
    >
      {statusIcon ? <SkinIcon {...statusIcon} /> : <Spinner size="sm" />}
    </span>
  );
}

// A toast with one line of text shows it as its title, so the toast always has an accessible name.
function ToastText({ entry, statusPrefix }: { entry: ToastObject<object>; statusPrefix: ReactNode }) {
  const title = entry.title || entry.description;
  const description = entry.title ? entry.description : null;
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      {title ? (
        <ToastPrimitive.Title
          data-control-ui="toast"
          data-control-family="popup"
          className="cui-popup"
          data-popup-kind="toast"
          data-slot="title"
        >
          {statusPrefix}
          {title}
        </ToastPrimitive.Title>
      ) : null}
      {description ? (
        <ToastPrimitive.Description
          data-control-ui="toast"
          data-control-family="popup"
          className="cui-popup"
          data-popup-kind="toast"
          data-slot="description"
        >
          {description}
        </ToastPrimitive.Description>
      ) : null}
    </div>
  );
}

function ToastList({ side, rootStyle, indicatorStyle, actionStyle, closeStyle, closeLabel, statusLabels }: ToastListProps) {
  const { toasts } = ToastPrimitive.useToastManager();
  return toasts.map((entry) => {
    const status = isToastStatus(entry.type) ? entry.type : undefined;
    const statusPrefix = status ? <span className="sr-only">{`${statusLabels[status]}: `}</span> : null;
    return (
      <ToastPrimitive.Root
        key={entry.id}
        toast={entry}
        swipeDirection={[side === "top" ? "up" : "down", "left", "right"]}
        data-control-ui="toast"
        data-control-family="popup"
        data-popup-kind="toast"
        data-popup-part="surface"
        data-type={entry.type ?? "message"}
        style={rootStyle}
        data-slot="root"
        data-surface="floating"
        className={cn(
          "cui-popup [--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))]",
          "absolute end-0 z-[calc(var(--z-toast)-var(--toast-index))] h-[var(--height)] w-full select-none data-[expanded]:h-[var(--toast-height)]",
          "after:absolute after:start-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
          side === "top" ? "top-0 after:bottom-full" : "bottom-0 after:top-full",
        )}
      >
        <ToastPrimitive.Content
          data-control-ui="toast"
          data-control-family="popup"
          data-popup-kind="toast"
          data-slot="content"
          className="cui-popup flex items-start"
        >
          <ToastIndicator status={status} style={indicatorStyle} />
          <ToastText entry={entry} statusPrefix={statusPrefix} />
          {entry.actionProps ? (
            <ToastPrimitive.Action
              style={actionStyle}
              onClick={(event) => {
                if (!event.defaultPrevented) toastManager.close(entry.id);
              }}
              render={(renderProps) => (
                <Button {...renderProps} data-popup-kind="toast" data-popup-part="action" variant="surface" size="xs" />
              )}
            />
          ) : null}
          <ToastPrimitive.Close
            style={closeStyle}
            render={(renderProps) => <PopupCloseButton {...renderProps} data-popup-kind="toast" label={closeLabel} variant="quiet" />}
          />
        </ToastPrimitive.Content>
      </ToastPrimitive.Root>
    );
  });
}

const viewportSideClasses = {
  top: "top-[max(--spacing(4),env(safe-area-inset-top))] sm:top-[max(--spacing(6),env(safe-area-inset-top))]",
  bottom: "bottom-[max(--spacing(4),env(safe-area-inset-bottom))] sm:bottom-[max(--spacing(6),env(safe-area-inset-bottom))]",
};

const viewportAlignClasses = {
  start: "start-4 sm:start-6",
  center: "inset-x-0",
  end: "end-4 sm:end-6",
};

export function Toaster({
  className,
  children,
  side = "bottom",
  align = "end",
  timeout,
  limit,
  rootStyle,
  indicatorStyle,
  actionStyle,
  closeStyle,
  label = "Notifications",
  closeLabel = "Dismiss notification",
  successLabel = "Success",
  errorLabel = "Error",
  warningLabel = "Warning",
  infoLabel = "Info",
  loadingLabel = "Loading",
  ...props
}: ToasterProps) {
  const skin = useSkin();
  return (
    <ToastPrimitive.Provider toastManager={toastManager} timeout={timeout} limit={limit}>
      {children}
      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport
          aria-label={label}
          data-control-ui="toast"
          data-control-family="popup"
          data-popup-kind="toast"
          data-slot="viewport"
          data-side={side}
          data-align={align}
          {...skinScopeAttributes(skin)}
          className={cn(
            "cui-popup fixed z-(--z-toast) mx-auto w-[calc(100vw-2rem)] sm:w-[22.5rem]",
            viewportSideClasses[side],
            viewportAlignClasses[align],
            className,
          )}
          {...props}
        >
          <ToastList
            side={side}
            rootStyle={rootStyle}
            indicatorStyle={indicatorStyle}
            actionStyle={actionStyle}
            closeStyle={closeStyle}
            closeLabel={closeLabel}
            statusLabels={{ success: successLabel, error: errorLabel, warning: warningLabel, info: infoLabel, loading: loadingLabel }}
          />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  );
}
