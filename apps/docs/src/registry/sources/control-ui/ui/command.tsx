"use client";

import { Command as CommandPrimitive, useCommandState } from "cmdk";
import { type ComponentProps, type CSSProperties, type ReactNode, useEffect, useRef } from "react";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import type { SkinIconProps } from "@/components/control-ui/skin";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import { popupItemStructureClasses } from "@/components/control-ui/surface-variants";
import {
  Dialog,
  DialogContent,
  type DialogContentProps,
  DialogDescription,
  type DialogProps,
  DialogTitle,
} from "@/components/control-ui/ui/dialog";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/control-ui/ui/empty";
import { LiveStatus } from "@/components/control-ui/ui/live-status";
import { ScrollArea } from "@/components/control-ui/ui/scroll-area";

export type CommandChrome = "standalone" | "embedded";

export type CommandProps = Omit<ComponentProps<typeof CommandPrimitive>, "style"> & {
  chrome?: CommandChrome;
  style?: CSSProperties & PopupKnobStyle;
};

export function Command({ chrome = "standalone", label = "Command menu", className, ...props }: CommandProps) {
  return (
    <CommandPrimitive
      data-control-ui="command"
      data-popup-kind="command"
      data-slot="root"
      data-control-family="popup"
      data-popup-part={chrome === "standalone" ? "surface" : undefined}
      data-popup-static=""
      data-chrome={chrome}
      data-surface={chrome === "standalone" ? "panel" : undefined}
      label={label}
      className={cn("cui-popup flex h-full w-full flex-col", className)}
      {...props}
    />
  );
}

export type CommandDialogProps = Omit<DialogProps, "children"> & {
  children?: ReactNode;
  title?: string;
  description?: string;
  className?: string;
  /** Props of the dialog surface, such as `finalFocus` or the popup knobs in `style`. */
  contentProps?: Omit<DialogContentProps, "children">;
  commandProps?: CommandProps;
};

export function CommandDialog({
  title = "Command palette",
  description = "Search for a command to run…",
  children,
  className,
  contentProps,
  commandProps,
  ...props
}: CommandDialogProps) {
  return (
    <Dialog {...props}>
      <DialogContent showCloseButton={false} {...contentProps} className={cn("p-0", className, contentProps?.className)}>
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">{description}</DialogDescription>
        <Command
          chrome="embedded"
          label={title}
          {...commandProps}
          data-control-ui="command"
          data-popup-kind="command"
          data-control-family="popup"
          data-slot="dialog-root"
          className={cn("cui-popup grid grid-rows-[auto_1fr]", commandProps?.className)}
        >
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
}

export type CommandInputProps = Omit<ComponentProps<typeof CommandPrimitive.Input>, "style"> & { style?: CSSProperties & PopupKnobStyle };

function CommandSearchIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.3" />
      <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function CommandInput({ className, ...props }: CommandInputProps) {
  const hasResults = useCommandState((state) => state.filtered.count > 0);
  const SearchGlyph = useSkinIcon("search", CommandSearchIcon);
  return (
    <div
      data-control-ui="command"
      data-popup-kind="command"
      data-slot="input-wrapper"
      data-control-family="popup"
      data-control="true"
      data-focus-ring="none"
      data-size="lg"
      className="cui-popup flex items-center"
    >
      <SearchGlyph
        data-control-ui="command"
        data-popup-kind="command"
        data-control-family="popup"
        data-slot="input-icon"
        className="cui-popup shrink-0"
        aria-hidden="true"
      />
      <CommandPrimitive.Input
        asChild
        data-control-ui="command"
        data-popup-kind="command"
        data-control-family="popup"
        data-slot="input"
        className={cn("cui-popup h-full w-full", className)}
        {...props}
      >
        <input role="combobox" aria-expanded={hasResults} />
      </CommandPrimitive.Input>
    </div>
  );
}

function CommandListSurface({ hasResults, ...props }: ComponentProps<"div"> & { hasResults: boolean }) {
  return <div {...props} role={hasResults ? "listbox" : "group"} />;
}

function defaultResultsLabel(count: number) {
  if (count === 0) return "No results found";
  return count === 1 ? "1 result" : `${count} results`;
}

export type CommandListProps = Omit<ComponentProps<typeof CommandPrimitive.List>, "style"> & {
  style?: CSSProperties & PopupKnobStyle;
  getResultsLabel?: (count: number) => string;
};

export function CommandList({ className, children, getResultsLabel = defaultResultsLabel, ...props }: CommandListProps) {
  const count = useCommandState((state) => state.filtered.count);
  const search = useCommandState((state) => state.search);
  const hasResults = count > 0;
  const viewportRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: search is the trigger; cmdk scrolls the stale selection on search and a zero-height viewport on open, so reset the next frame.
  useEffect(() => {
    const frame = requestAnimationFrame(() => viewportRef.current?.scrollTo({ top: 0 }));
    return () => cancelAnimationFrame(frame);
  }, [search]);

  return (
    <>
      <ScrollArea
        lockAxis="x"
        viewportRef={viewportRef}
        maxHeight="min(var(--cui-popup-list-max-height), var(--available-height, 100dvh))"
        className="min-h-0 w-full"
      >
        <CommandPrimitive.List
          asChild
          data-control-ui="command"
          data-control-family="popup"
          data-popup-kind="command"
          data-slot="list"
          className={cn("cui-popup p-[var(--popover-padding)]", className)}
          {...props}
        >
          <CommandListSurface hasResults={hasResults}>{children}</CommandListSurface>
        </CommandPrimitive.List>
      </ScrollArea>
      <LiveStatus message={search ? getResultsLabel(count) : ""} />
    </>
  );
}

export type CommandEmptyProps = Omit<ComponentProps<typeof CommandPrimitive.Empty>, "style" | "title"> & {
  style?: CSSProperties & PopupKnobStyle;
  title?: ReactNode;
  description?: ReactNode;
};

export function CommandEmpty({
  className,
  children,
  title = "No results found",
  description = "Try a different search term.",
  ...props
}: CommandEmptyProps) {
  const SearchGlyph = useSkinIcon("search", CommandSearchIcon);
  return (
    <CommandPrimitive.Empty
      asChild
      data-control-ui="command"
      data-control-family="popup"
      data-popup-kind="command"
      data-slot="empty"
      className={cn("cui-popup", className)}
      {...props}
    >
      <div>
        {children ?? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia>
                <SearchGlyph aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>{title}</EmptyTitle>
              {description ? <EmptyDescription>{description}</EmptyDescription> : null}
            </EmptyHeader>
          </Empty>
        )}
      </div>
    </CommandPrimitive.Empty>
  );
}

export type CommandLoadingProps = Omit<ComponentProps<typeof CommandPrimitive.Loading>, "style"> & {
  style?: CSSProperties & PopupKnobStyle;
};

export function CommandLoading({ label = "Loading results", className, ...props }: CommandLoadingProps) {
  return (
    <CommandPrimitive.Loading
      data-control-ui="command"
      data-control-family="popup"
      data-popup-kind="command"
      data-slot="loading"
      label={label}
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export type CommandGroupProps = Omit<ComponentProps<typeof CommandPrimitive.Group>, "style"> & { style?: CSSProperties & PopupKnobStyle };

export function CommandGroup({ className, ...props }: CommandGroupProps) {
  return (
    <CommandPrimitive.Group
      data-control-ui="command"
      data-control-family="popup"
      data-popup-kind="command"
      data-slot="group"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export type CommandSeparatorProps = Omit<ComponentProps<typeof CommandPrimitive.Separator>, "style"> & {
  style?: CSSProperties & PopupKnobStyle;
};

export function CommandSeparator({ className, ...props }: CommandSeparatorProps) {
  return (
    <CommandPrimitive.Separator
      aria-hidden="true"
      data-control-ui="command"
      data-popup-kind="command"
      data-control-family="popup"
      data-popup-part="separator"
      data-slot="separator"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export type CommandItemProps = Omit<ComponentProps<typeof CommandPrimitive.Item>, "style"> & { style?: CSSProperties & PopupKnobStyle };

export function CommandItem({ className, ...props }: CommandItemProps) {
  return (
    <CommandPrimitive.Item
      data-control-ui="command"
      data-popup-kind="command"
      data-control-family="popup"
      data-popup-part="item"
      data-slot="item"
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...props}
    />
  );
}

export type CommandItemContentProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export function CommandItemContent({ className, ...props }: CommandItemContentProps) {
  return (
    <div
      data-control-ui="command"
      data-popup-kind="command"
      data-control-family="popup"
      data-slot="item-content"
      className={cn("cui-popup flex min-w-0 flex-1 flex-col", className)}
      {...props}
    />
  );
}

export type CommandItemTitleProps = Omit<ComponentProps<"span">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export function CommandItemTitle({ className, ...props }: CommandItemTitleProps) {
  return (
    <span
      data-control-ui="command"
      data-popup-kind="command"
      data-control-family="popup"
      data-slot="item-title"
      className={cn("cui-popup truncate", className)}
      {...props}
    />
  );
}

export type CommandItemDescriptionProps = Omit<ComponentProps<"span">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export function CommandItemDescription({ className, ...props }: CommandItemDescriptionProps) {
  return (
    <span
      data-control-ui="command"
      data-popup-kind="command"
      data-control-family="popup"
      data-slot="item-description"
      className={cn("cui-popup truncate", className)}
      {...props}
    />
  );
}

export type CommandShortcutProps = Omit<ComponentProps<"span">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export function CommandShortcut({ className, ...props }: CommandShortcutProps) {
  return (
    <span
      data-control-ui="command"
      data-popup-kind="command"
      data-control-family="popup"
      data-popup-part="shortcut"
      data-slot="shortcut"
      aria-hidden="true"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}
