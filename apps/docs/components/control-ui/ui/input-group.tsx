"use client";

import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps, CSSProperties, MouseEvent, Ref, RefCallback } from "react";
import { createContext, use, useRef, useState } from "react";
import type { RenderProp } from "@/components/control-ui/control-props";
import type { ControlSize } from "@/components/control-ui/control-variants";
import type { FieldKnobStyle } from "@/components/control-ui/knob-contracts/field-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { focusTextControlOnPress } from "@/components/control-ui/lib/press-focus";

export type InputGroupProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & FieldKnobStyle } & {
  render?: RenderProp<ComponentProps<"div">>;
  size?: ControlSize;
};

export type InputGroupAddonProps = ComponentProps<"span"> & { style?: CSSProperties & FieldKnobStyle };

const InputGroupSurfaceContext = createContext(false);
const InputGroupControlContext = createContext<RefCallback<HTMLElement> | undefined>(undefined);

export function useIsInsideInputGroup() {
  return use(InputGroupSurfaceContext);
}

// In-group text controls pass their ref through this, so the group can focus them from its addons and padding.
export function useInputGroupControlRef<Control extends HTMLElement>(ref?: Ref<Control>) {
  return useMergedRefs<Control>(use(InputGroupControlContext), ref);
}

export function InputGroup({ size = "md", className, render, children, onMouseDown, ...props }: InputGroupProps) {
  const controlRef = useRef<HTMLElement | null>(null);
  const [attachControl] = useState(() => (control: HTMLElement) => {
    controlRef.current = control;
    return () => {
      if (controlRef.current === control) controlRef.current = null;
    };
  });
  const classes = cn("flex min-w-0 w-full items-center overflow-hidden", className);

  const group = useRender({
    defaultTagName: "div",
    render,
    props: {
      "data-field-kind": "input-group",
      ...props,
      "data-control-ui": "input-group",
      "data-slot": "root",
      "data-control-family": "field",
      "data-control": "true",
      "data-size": size,
      className: cn("cui-field", classes),
      onMouseDown(event: MouseEvent<HTMLDivElement>) {
        onMouseDown?.(event);
        focusTextControlOnPress(event, controlRef.current);
      },
      children,
    },
  });
  return (
    <InputGroupSurfaceContext value={true}>
      <InputGroupControlContext value={attachControl}>{group}</InputGroupControlContext>
    </InputGroupSurfaceContext>
  );
}

export function InputGroupAddon({ className, ...props }: InputGroupAddonProps) {
  return (
    <span
      {...props}
      data-control-ui="input-group"
      data-control-family="field"
      data-field-kind="input-group"
      data-slot="addon"
      className={cn("cui-field inline-flex shrink-0 items-center", className)}
    />
  );
}
