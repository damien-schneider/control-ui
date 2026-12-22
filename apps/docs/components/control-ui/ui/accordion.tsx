"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import type { ComponentProps, CSSProperties } from "react";
import type { AccordionKnobStyle } from "@/components/control-ui/knob-contracts/accordion-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import type { HeadingLevel } from "@/components/control-ui/ui/typography";

export type AccordionValue = (string | number)[];

export type AccordionProps = Omit<ComponentProps<"div">, "defaultValue" | "onChange"> & {
  value?: AccordionValue;
  defaultValue?: AccordionValue;
  onValueChange?: (value: AccordionValue) => void;
  multiple?: boolean;
  disabled?: boolean;
  /** Keeps every closed panel in the page. */
  keepMounted?: boolean;
  /** Keeps every closed panel searchable: finding its text with the browser opens the item. */
  hiddenUntilFound?: boolean;
} & { style?: CSSProperties & AccordionKnobStyle };

export type AccordionItemProps = Omit<
  ComponentProps<"div"> & {
    value?: string | number;
    disabled?: boolean;
  },
  "style"
> & { style?: CSSProperties & AccordionKnobStyle };

export type AccordionTriggerProps = Omit<ComponentProps<"button">, "style"> & {
  headingLevel?: HeadingLevel;
  style?: CSSProperties & AccordionKnobStyle;
};

export type AccordionPanelProps = Omit<ComponentProps<"div">, "style"> & {
  keepMounted?: boolean;
  hiddenUntilFound?: boolean;
  style?: CSSProperties & AccordionKnobStyle;
};

export function Accordion({ className, ...props }: AccordionProps) {
  return (
    <AccordionPrimitive.Root
      data-control-ui="accordion"
      data-control-family="accordion"
      data-slot="root"
      className={cn("cui-accordion", className)}
      {...props}
    />
  );
}

export function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <AccordionPrimitive.Item
      data-control-ui="accordion"
      data-control-family="accordion"
      data-slot="item"
      className={cn("cui-accordion", className)}
      {...props}
    />
  );
}

export function AccordionTrigger({ headingLevel = 3, className, children, ...props }: AccordionTriggerProps) {
  const ChevronDownGlyph = useSkinIcon("chevronDown", ChevronDown);
  const Heading: `h${HeadingLevel}` = `h${headingLevel}`;

  return (
    <AccordionPrimitive.Header className="flex" render={<Heading />}>
      <AccordionPrimitive.Trigger
        data-control-ui="accordion"
        data-control-family="accordion"
        data-slot="trigger"
        className={cn("cui-accordion group flex flex-1 select-none items-center justify-between", className)}
        {...props}
      >
        {children}
        <ChevronDownGlyph
          aria-hidden="true"
          data-control-ui="accordion"
          data-control-family="accordion"
          data-slot="icon"
          className="cui-accordion shrink-0"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionPanel({ className, children, ...props }: AccordionPanelProps) {
  return (
    <AccordionPrimitive.Panel
      data-control-ui="accordion"
      data-control-family="accordion"
      data-slot="panel"
      className="cui-accordion"
      {...props}
    >
      <div data-control-ui="accordion" data-control-family="accordion" data-slot="panel-content" className={cn("cui-accordion", className)}>
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}
