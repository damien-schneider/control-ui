"use client";

import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps, CSSProperties } from "react";
import type { RenderProp } from "@/components/control-ui/control-props";
import type { CardKnobStyle } from "@/components/control-ui/knob-contracts/card-knobs";
import { cn } from "@/components/control-ui/lib/cn";

export type CardVariant = "default" | "sectioned";

export type CardSize = "default" | "sm";

export type CardProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & CardKnobStyle } & {
  variant?: CardVariant;
  size?: CardSize;
};

export type CardHeaderProps = ComponentProps<"div"> & { style?: CSSProperties & CardKnobStyle };

export type CardTitleProps = Omit<ComponentProps<"div">, "style"> & {
  render?: RenderProp<ComponentProps<"div">>;
  style?: CSSProperties & CardKnobStyle;
};

export type CardDescriptionProps = ComponentProps<"div"> & { style?: CSSProperties & CardKnobStyle };

export type CardActionProps = ComponentProps<"div"> & { style?: CSSProperties & CardKnobStyle };

export type CardContentProps = ComponentProps<"div"> & { style?: CSSProperties & CardKnobStyle };

export type CardFooterProps = ComponentProps<"div"> & { style?: CSSProperties & CardKnobStyle };

export type CardLinkProps = Omit<ComponentProps<"button">, "style"> & {
  render?: RenderProp<ComponentProps<"button">>;
  style?: CSSProperties & CardKnobStyle;
};

export function Card({ variant = "default", size = "default", className, ...props }: CardProps) {
  return (
    <div
      data-control-ui="card"
      data-control-family="card"
      data-slot="root"
      data-surface="panel"
      data-variant={variant}
      data-size={size}
      className={cn("cui-card flex flex-col", className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <div
      data-control-ui="card"
      data-control-family="card"
      data-slot="header"
      className={cn(
        "cui-card grid auto-rows-min grid-cols-1 grid-rows-[auto_auto] items-start has-[>[data-slot=action]]:grid-cols-[minmax(min(30%,7.5rem),1fr)_auto] has-[>[data-slot=action]:nth-child(2):last-child]:grid-rows-[auto] has-[>[data-slot=action]:nth-child(2):last-child]:items-center",
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle({ render, className, ...props }: CardTitleProps) {
  return useRender({
    defaultTagName: "div",
    render,
    props: {
      ...props,
      "data-control-ui": "card",
      "data-control-family": "card",
      "data-slot": "title",
      className: cn("cui-card", className),
    },
  });
}

export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return <div data-control-ui="card" data-control-family="card" data-slot="description" className={cn("cui-card", className)} {...props} />;
}

export function CardAction({ className, ...props }: CardActionProps) {
  return (
    <div
      data-control-ui="card"
      data-control-family="card"
      data-slot="action"
      className={cn(
        "cui-card col-start-2 row-span-2 row-start-1 self-start justify-self-end nth-2:last:row-span-1 nth-2:last:self-center",
        className,
      )}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: CardContentProps) {
  return <div data-control-ui="card" data-control-family="card" data-slot="content" className={cn("cui-card", className)} {...props} />;
}

export function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      data-control-ui="card"
      data-control-family="card"
      data-slot="footer"
      className={cn("cui-card flex items-center [.border-t]:pt-(--cui-card-gap)", className)}
      {...props}
    />
  );
}

export function CardLink({ render, className, ...props }: CardLinkProps) {
  return useRender({
    defaultTagName: "button",
    render,
    props: {
      type: render ? undefined : "button",
      ...props,
      "data-control-ui": "card",
      "data-control-family": "card",
      "data-slot": "link",
      "data-focus-ring": "none",
      className: cn("cui-card", className),
    },
  });
}
