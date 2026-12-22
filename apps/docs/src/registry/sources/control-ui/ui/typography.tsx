import type { ComponentProps, HTMLAttributes, ReactElement, Ref } from "react";
import { cloneElement } from "react";

import { cn } from "@/components/control-ui/lib/cn";
import { mergeRefs } from "@/components/control-ui/lib/merge-refs";

const sizeClassNames = {
  hero: "text-hero",
  display: "text-display",
  "heading-1": "text-heading-1",
  "heading-2": "text-heading-2",
  "heading-3": "text-heading-3",
  "heading-4": "text-heading-4",
  "body-lg": "text-body-lg",
  body: "text-body",
  label: "text-label",
  caption: "text-caption",
  micro: "text-micro",
  inherit: undefined,
} as const;

const toneClassNames = {
  default: undefined,
  foreground: "text-foreground",
  muted: "text-muted-foreground",
  primary: "text-primary-text",
  success: "text-success-text",
  warning: "text-warning-text",
  danger: "text-destructive-text",
} as const;

const weightClassNames = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
} as const;

export type TypeSize = keyof typeof sizeClassNames;
export type TypeTone = keyof typeof toneClassNames;
export type TextWeight = keyof typeof weightClassNames;
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

const headingSizeByLevel = {
  1: "heading-1",
  2: "heading-2",
  3: "heading-3",
  4: "heading-4",
  5: "heading-4",
  6: "heading-4",
} as const satisfies Record<HeadingLevel, TypeSize>;

type TypeFace = {
  /** Sets the text in the monospace face, for code, paths, and identifiers. */
  mono?: boolean;
  /** Uses tabular figures so changing numbers keep their width. */
  numeric?: boolean;
};

function faceClassNames({ mono, numeric }: TypeFace) {
  return cn(mono && "font-mono", numeric && "tabular-nums");
}

export type HeadingProps = ComponentProps<"h1"> & TypeFace & { level: HeadingLevel; size?: TypeSize; weight?: TextWeight; tone?: TypeTone };

export function headingClassName({
  level,
  size = headingSizeByLevel[level],
  weight,
  tone = "default",
  mono,
  numeric,
  className,
}: HeadingProps) {
  return cn(
    sizeClassNames[size],
    weight ? weightClassNames[weight] : undefined,
    toneClassNames[tone],
    faceClassNames({ mono, numeric }),
    className,
  );
}

const programmaticFocusTarget = "[&[tabindex='-1']]:outline-none";

export function Heading({ level, size, weight, tone, mono, numeric, className, ...props }: HeadingProps) {
  const Tag: `h${HeadingLevel}` = `h${level}`;
  return (
    <Tag
      data-control-ui="typography"
      data-control-family="typography"
      data-slot="heading"
      className={cn(
        "cui-typography",
        headingClassName({ level, size, weight, tone, mono, numeric, className: cn(programmaticFocusTarget, className) }),
      )}
      {...props}
    />
  );
}

export type TextTag =
  | "p"
  | "span"
  | "div"
  | "small"
  | "strong"
  | "em"
  | "code"
  | "li"
  | "dt"
  | "dd"
  | "figcaption"
  | "legend"
  | "blockquote";

export type TextProps = HTMLAttributes<HTMLElement> &
  TypeFace & {
    ref?: Ref<HTMLElement>;
    as?: TextTag;
    /** `"inherit"` follows the text around it, such as a menu item whose size the skin sets. */
    size?: TypeSize;
    weight?: TextWeight;
    tone?: TypeTone;
  };

export function Text({ as: Tag = "span", size = "body", weight, tone = "default", mono, numeric, className, ref, ...props }: TextProps) {
  return (
    <Tag
      // each tag narrows the ref type, and a callback ref is contravariant, so it fits every tag in the union
      ref={ref ? mergeRefs(ref) : undefined}
      data-control-ui="typography"
      data-control-family="typography"
      data-slot="text"
      className={cn(
        "cui-typography",
        sizeClassNames[size],
        weight ? weightClassNames[weight] : undefined,
        toneClassNames[tone],
        faceClassNames({ mono, numeric }),
        className,
      )}
      {...props}
    />
  );
}

export type TextLinkProps = ComponentProps<"a"> & { render?: ReactElement<ComponentProps<"a">> };

const textLinkClassName = "font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground";

export function TextLink({ render, className, ...props }: TextLinkProps) {
  const linkProps = {
    "data-control-ui": "typography",
    "data-control-family": "typography",
    "data-slot": "link",
    ...props,
    className: cn("cui-typography", textLinkClassName, render?.props.className, className),
  };
  return render ? cloneElement(render, linkProps) : <a {...linkProps} />;
}
