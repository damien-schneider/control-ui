"use client";

import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps, CSSProperties } from "react";
import type { RenderProp } from "@/components/control-ui/control-props";
import type { TableKnobStyle } from "@/components/control-ui/knob-contracts/table-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { ScrollArea } from "@/components/control-ui/ui/scroll-area";

export type TableProps = Omit<ComponentProps<"table">, "style"> & { style?: CSSProperties & TableKnobStyle } & {
  containerClassName?: string;
  maxHeight?: string;
  /** Pins the header cells while the body scrolls under `maxHeight`; they paint `--cui-table-header-sticky-background`. */
  stickyHeader?: boolean;
};

export type TableHeaderProps = Omit<ComponentProps<"thead">, "style"> & { style?: CSSProperties & TableKnobStyle };

export type TableBodyProps = Omit<ComponentProps<"tbody">, "style"> & { style?: CSSProperties & TableKnobStyle };

export type TableFooterProps = Omit<ComponentProps<"tfoot">, "style"> & { style?: CSSProperties & TableKnobStyle };

export type TableRowProps = Omit<ComponentProps<"tr">, "style"> & { style?: CSSProperties & TableKnobStyle };

export type TableHeadProps = Omit<ComponentProps<"th">, "style"> & { style?: CSSProperties & TableKnobStyle };

export type TableCellProps = ComponentProps<"td"> & { style?: CSSProperties & TableKnobStyle };

export type TableRowLinkProps = Omit<ComponentProps<"button">, "style"> & {
  render?: RenderProp<ComponentProps<"button">>;
  style?: CSSProperties & TableKnobStyle;
};

export type TableCaptionProps = Omit<ComponentProps<"caption">, "style"> & { style?: CSSProperties & TableKnobStyle };

export function Table({ className, containerClassName, maxHeight, stickyHeader = false, ...props }: TableProps) {
  return (
    <div
      data-control-ui="table"
      data-control-family="table"
      data-slot="container"
      className={cn("cui-table relative w-full", containerClassName)}
    >
      <ScrollArea
        maxHeight={maxHeight}
        mask={stickyHeader ? "x" : true}
        lockAxis={maxHeight ? undefined : "y"}
        aria-label={props["aria-label"]}
        aria-labelledby={props["aria-labelledby"]}
      >
        <table
          data-control-ui="table"
          data-control-family="table"
          data-slot="root"
          data-sticky-header={stickyHeader ? "true" : undefined}
          className={cn("cui-table w-full caption-bottom", className)}
          {...props}
        />
      </ScrollArea>
    </div>
  );
}

export function TableHeader({ className, ...props }: TableHeaderProps) {
  return <thead data-control-ui="table" data-control-family="table" data-slot="header" className={cn("cui-table", className)} {...props} />;
}

export function TableBody({ className, ...props }: TableBodyProps) {
  return <tbody data-control-ui="table" data-control-family="table" data-slot="body" className={cn("cui-table", className)} {...props} />;
}

export function TableFooter({ className, ...props }: TableFooterProps) {
  return <tfoot data-control-ui="table" data-control-family="table" data-slot="footer" className={cn("cui-table", className)} {...props} />;
}

export function TableRow({ className, ...props }: TableRowProps) {
  return <tr data-control-ui="table" data-control-family="table" data-slot="row" className={cn("cui-table", className)} {...props} />;
}

export function TableHead({ className, ...props }: TableHeadProps) {
  return (
    <th
      data-control-ui="table"
      data-control-family="table"
      data-slot="head"
      className={cn("cui-table whitespace-nowrap align-middle [&:has([role=checkbox])]:pe-0", className)}
      {...props}
    />
  );
}

export function TableCell({ className, ...props }: TableCellProps) {
  return (
    <td
      data-control-ui="table"
      data-control-family="table"
      data-slot="cell"
      className={cn("cui-table whitespace-nowrap align-middle [&:has([role=checkbox])]:pe-0", className)}
      {...props}
    />
  );
}

export function TableCaption({ className, ...props }: TableCaptionProps) {
  return (
    <caption data-control-ui="table" data-control-family="table" data-slot="caption" className={cn("cui-table", className)} {...props} />
  );
}

export function TableRowLink({ render, className, ...props }: TableRowLinkProps) {
  return useRender({
    defaultTagName: "button",
    render,
    props: {
      type: render ? undefined : "button",
      ...props,
      "data-control-ui": "table",
      "data-control-family": "table",
      "data-slot": "row-link",
      "data-focus-ring": "none",
      className: cn("cui-table", className),
    },
  });
}
