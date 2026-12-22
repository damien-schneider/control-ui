"use client";

import { CircleAlertIcon, CloudUpload, FileIcon, LoaderCircle, Search, XIcon } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  type ReactNode,
  type Ref,
  type RefCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { DropzoneVisualState } from "@/components/control-ui/hooks/use-dropzone";
import {
  type DropzoneDropDetails,
  type DropzoneGetFilesFromEvent,
  type DropzoneValueChangeDetails,
  type UseDropzoneReturn,
  useDropzone,
} from "@/components/control-ui/hooks/use-dropzone";
import type { DropzoneKnobStyle } from "@/components/control-ui/knob-contracts/dropzone-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { type DropzoneFileRejection, type DropzonePolicy, formatDropzoneFileSize } from "@/components/control-ui/lib/dropzone-validation";
import { keepRingOnKeyboardFocus } from "@/components/control-ui/lib/keyboard-focus-ring";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import { Button } from "@/components/control-ui/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/control-ui/ui/item";

export type DropzoneOverlayScope = "local" | "global";

export type DropzoneSize = "default" | "sm";

export type DropzoneProps = Omit<ComponentProps<"div">, "defaultValue" | "onChange" | "onDrop" | "onError"> & {
  value?: readonly File[];
  defaultValue?: readonly File[];
  onValueChange?: (value: readonly File[], details: DropzoneValueChangeDetails) => void;
  policy?: DropzonePolicy;
  disabled?: boolean;
  drag?: boolean;
  paste?: boolean;
  getFilesFromEvent?: DropzoneGetFilesFromEvent;
  onDrop?: (details: DropzoneDropDetails) => void;
  onError?: (error: Error) => void;
  size?: DropzoneSize;
} & { style?: CSSProperties & DropzoneKnobStyle };
export type DropzoneAreaProps = ComponentProps<"div"> & { style?: CSSProperties & DropzoneKnobStyle };
export type DropzoneInputProps = Omit<ComponentProps<"input">, "accept" | "disabled" | "multiple" | "onChange" | "onClick" | "type"> & {
  style?: CSSProperties & DropzoneKnobStyle;
};
export type DropzoneFeedbackMessages = Partial<Record<DropzoneVisualState, ReactNode>>;
export type DropzoneTriggerProps = Omit<ComponentProps<"button">, "style"> & {
  messages?: DropzoneFeedbackMessages;
  style?: CSSProperties & DropzoneKnobStyle;
};
export type DropzoneOverlayProps = Omit<ComponentProps<"div">, "style"> & {
  scope?: DropzoneOverlayScope;
  messages?: DropzoneFeedbackMessages;
  style?: CSSProperties & DropzoneKnobStyle;
};
export type DropzoneFileListProps = Omit<ComponentProps<"ul">, "children"> & {
  children?: (file: File, index: number) => ReactNode;
} & { style?: CSSProperties & DropzoneKnobStyle };
export type DropzoneRejectionListProps = Omit<ComponentProps<"ul">, "children"> & {
  children?: (rejection: DropzoneFileRejection, index: number) => ReactNode;
} & { style?: CSSProperties & DropzoneKnobStyle };
export type DropzoneContextValue = UseDropzoneReturn & {
  registerGlobalOverlay: () => () => void;
  size: DropzoneSize;
};
export type DropzoneStatusProps = Omit<ComponentProps<"div">, "children" | "style"> & {
  children?: (state: DropzoneContextValue) => ReactNode;
  style?: CSSProperties & DropzoneKnobStyle;
};
export type DropzoneRemoveProps = ComponentProps<typeof Button> & { file: File };
export type DropzoneRejectionRemoveProps = ComponentProps<typeof Button> & { file: File };
export type DropzoneClearProps = ComponentProps<typeof Button>;

type DropzoneFocusTargetKind = "trigger" | "remove";

type DropzoneFocusTargets = {
  refs: Record<DropzoneFocusTargetKind, RefCallback<HTMLElement>>;
  focusAfterRemoval: (control: HTMLElement, all: boolean) => void;
};

const DropzoneContext = createContext<DropzoneContextValue | null>(null);
const DropzoneFocusContext = createContext<DropzoneFocusTargets | null>(null);
const fileRenderKeys = new WeakMap<File, string>();
let nextFileRenderKey = 0;

function getFileRenderKey(file: File) {
  const existingKey = fileRenderKeys.get(file);
  if (existingKey) return existingKey;
  const key = `dropzone-file-${nextFileRenderKey}`;
  nextFileRenderKey += 1;
  fileRenderKeys.set(file, key);
  return key;
}

export function useDropzoneContext() {
  const context = useContext(DropzoneContext);
  if (!context) throw new Error("Dropzone parts must be used inside Dropzone.");
  return context;
}

function createFocusTargets(): DropzoneFocusTargets {
  const triggers = new Set<HTMLElement>();
  const removes = new Set<HTMLElement>();
  const registerIn = (nodes: Set<HTMLElement>) => (node: HTMLElement) => {
    nodes.add(node);
    return () => {
      nodes.delete(node);
    };
  };
  const inDocumentOrder = (nodes: Set<HTMLElement>) =>
    [...nodes]
      .filter((node) => !node.matches(":disabled"))
      .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  return {
    refs: { trigger: registerIn(triggers), remove: registerIn(removes) },
    focusAfterRemoval(control, all) {
      const siblings = all ? [] : inDocumentOrder(removes);
      const index = siblings.indexOf(control);
      const next = siblings[index + 1] ?? siblings[index - 1] ?? inDocumentOrder(triggers)[0];
      next?.focus();
    },
  };
}

function useFocusTargetRef<T extends HTMLElement>(kind: DropzoneFocusTargetKind, ref: Ref<T> | undefined) {
  return useMergedRefs<T>(useContext(DropzoneFocusContext)?.refs[kind], ref);
}

export function Dropzone({
  value,
  defaultValue,
  onValueChange,
  policy,
  disabled,
  drag,
  paste,
  getFilesFromEvent,
  onDrop,
  onError,
  size = "default",
  className,
  children,
  ref,
  ...props
}: DropzoneProps) {
  const groupRef = useMergedRefs(keepRingOnKeyboardFocus, ref);
  const [globalOverlayCount, setGlobalOverlayCount] = useState(0);
  const [focusTargets] = useState(createFocusTargets);
  const [registerGlobalOverlay] = useState<() => () => void>(() => () => {
    let registered = true;
    setGlobalOverlayCount((count) => count + 1);
    return () => {
      if (!registered) return;
      registered = false;
      setGlobalOverlayCount((count) => Math.max(0, count - 1));
    };
  });
  const dropzone = useDropzone({
    value,
    defaultValue,
    onValueChange,
    policy,
    disabled,
    drag,
    paste,
    getFilesFromEvent,
    onDrop,
    onError,
    trackDocumentDrag: globalOverlayCount > 0,
  });
  const context = { ...dropzone, registerGlobalOverlay, size };
  const empty = dropzone.value.length === 0 && dropzone.fileRejections.length === 0;

  return (
    <DropzoneContext.Provider value={context}>
      <DropzoneFocusContext.Provider value={focusTargets}>
        <div
          {...props}
          ref={groupRef}
          data-control-ui="dropzone"
          data-control-family="dropzone"
          data-slot="root"
          data-size={size}
          data-disabled={dropzone.disabled ? "true" : undefined}
          data-empty={empty ? "true" : undefined}
          className={cn("cui-dropzone min-w-0", className)}
        >
          {children}
        </div>
      </DropzoneFocusContext.Provider>
    </DropzoneContext.Provider>
  );
}

export function DropzoneArea({ className, ...props }: DropzoneAreaProps) {
  const context = useDropzoneContext();
  const areaProps = context.getRootProps(props);
  return (
    <div
      {...areaProps}
      aria-busy={context.isProcessing ? "true" : "false"}
      data-control-ui="dropzone"
      data-control-family="dropzone"
      data-slot="area"
      data-state={context.visualState}
      data-disabled={context.disabled ? "true" : undefined}
      className={cn("cui-dropzone relative isolate min-w-0", className)}
    />
  );
}

export function DropzoneInput({ className, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, ...props }: DropzoneInputProps) {
  const context = useDropzoneContext();
  const inputProps = context.getInputProps({
    ...props,
    "aria-label": ariaLabelledBy ? ariaLabel : (ariaLabel ?? "Choose files"),
    "aria-labelledby": ariaLabelledBy,
  });
  return (
    <input
      {...inputProps}
      tabIndex={-1}
      data-control-ui="dropzone"
      data-control-family="dropzone"
      data-slot="input"
      className={cn("cui-dropzone sr-only", className)}
    />
  );
}

export function DropzoneTrigger({ className, children, messages, onClick, disabled, ref, ...props }: DropzoneTriggerProps) {
  const context = useDropzoneContext();
  const triggerRef = useFocusTargetRef("trigger", ref);
  const triggerDisabled = disabled || context.disabled;
  const busy = context.isProcessing && !triggerDisabled;

  return (
    <button
      {...props}
      ref={triggerRef}
      type="button"
      disabled={triggerDisabled}
      aria-disabled={busy ? "true" : undefined}
      data-control-ui="dropzone"
      data-control-family="dropzone"
      data-slot="trigger"
      data-state={context.visualState}
      data-disabled={triggerDisabled || busy ? "true" : undefined}
      className={cn(
        "cui-dropzone flex w-full items-center",
        context.size === "sm" ? "flex-row justify-start" : "flex-col justify-center",
        className,
      )}
      onClick={(event) => {
        if (busy) return;
        onClick?.(event);
        if (!event.defaultPrevented) context.open();
      }}
    >
      {children ?? <DropzoneFeedback state={context.visualState} size={context.size} messages={messages} />}
    </button>
  );
}

export function DropzoneOverlay({ scope = "local", className, children, messages, ...props }: DropzoneOverlayProps) {
  const context = useDropzoneContext();
  const active = scope === "global" ? context.isDragGlobal : context.isDragActive;

  useEffect(() => {
    if (scope !== "global") return;
    return context.registerGlobalOverlay();
  }, [context.registerGlobalOverlay, scope]);

  return (
    <div
      {...props}
      aria-hidden="true"
      data-control-ui="dropzone"
      data-control-family="dropzone"
      data-slot="overlay"
      data-state={context.visualState}
      data-active={active ? "true" : undefined}
      data-scope={scope}
      className={cn(
        "cui-dropzone pointer-events-none absolute inset-0 z-1 hidden items-center justify-center data-[active=true]:flex",
        className,
      )}
    >
      {children ?? <DropzoneFeedback state={context.visualState} size={context.size} messages={messages} />}
    </div>
  );
}

export function DropzoneFileList({
  className,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: DropzoneFileListProps) {
  const context = useDropzoneContext();
  const empty = context.value.length === 0;

  return (
    <ul
      {...props}
      hidden={empty}
      aria-label={ariaLabelledBy ? ariaLabel : (ariaLabel ?? "Selected files")}
      aria-labelledby={ariaLabelledBy}
      data-control-ui="dropzone"
      data-control-family="dropzone"
      data-slot="file-list"
      data-empty={empty ? "true" : undefined}
      className={cn("cui-dropzone flex flex-col", className)}
    >
      {context.value.map((file, index) => (
        <li
          key={getFileRenderKey(file)}
          data-control-ui="dropzone"
          data-control-family="dropzone"
          data-slot="file"
          className={cn("cui-dropzone", undefined)}
        >
          {children ? children(file, index) : <DefaultFile file={file} />}
        </li>
      ))}
    </ul>
  );
}

export function DropzoneRejectionList({
  className,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: DropzoneRejectionListProps) {
  const context = useDropzoneContext();
  const empty = context.fileRejections.length === 0;

  return (
    <ul
      {...props}
      hidden={empty}
      aria-label={ariaLabelledBy ? ariaLabel : (ariaLabel ?? "Rejected files")}
      aria-labelledby={ariaLabelledBy}
      data-control-ui="dropzone"
      data-control-family="dropzone"
      data-slot="rejection-list"
      data-empty={empty ? "true" : undefined}
      className={cn("cui-dropzone flex flex-col", className)}
    >
      {context.fileRejections.map((rejection, index) => (
        <li
          key={getFileRenderKey(rejection.file)}
          data-control-ui="dropzone"
          data-control-family="dropzone"
          data-slot="rejection"
          className={cn("cui-dropzone", undefined)}
        >
          {children ? children(rejection, index) : <DefaultRejection rejection={rejection} />}
        </li>
      ))}
    </ul>
  );
}

export function DropzoneStatus({ className, children, role = "status", "aria-live": ariaLive = "polite", ...props }: DropzoneStatusProps) {
  const context = useDropzoneContext();
  return (
    <div
      {...props}
      role={role}
      aria-live={ariaLive}
      data-control-ui="dropzone"
      data-control-family="dropzone"
      data-slot="status"
      data-state={context.visualState}
      className={cn("cui-dropzone", className)}
    >
      {children ? children(context) : getDropzoneStatusMessage(context)}
    </div>
  );
}

function DropzoneItemRemove({
  label,
  onRemove,
  children,
  onClick,
  disabled,
  ref,
  ...props
}: ComponentProps<typeof Button> & { label: string; onRemove: () => void }) {
  const CloseGlyph = useSkinIcon("close", XIcon);
  const context = useDropzoneContext();
  const focusTargets = useContext(DropzoneFocusContext);
  const removeRef = useFocusTargetRef("remove", ref);
  return (
    <Button
      {...props}
      ref={removeRef}
      type="button"
      variant={props.variant ?? "quiet"}
      size={props.size ?? "sm"}
      iconOnly={props.iconOnly ?? true}
      aria-label={props["aria-label"] ?? label}
      disabled={disabled || context.disabled || context.isProcessing}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        focusTargets?.focusAfterRemoval(event.currentTarget, false);
        onRemove();
      }}
    >
      {children ?? <CloseGlyph aria-hidden="true" />}
    </Button>
  );
}

export function DropzoneRemove({ file, ...props }: DropzoneRemoveProps) {
  const { removeFile } = useDropzoneContext();
  return <DropzoneItemRemove label={`Remove ${file.name}`} onRemove={() => removeFile(file)} {...props} />;
}

export function DropzoneRejectionRemove({ file, ...props }: DropzoneRejectionRemoveProps) {
  const { removeRejection } = useDropzoneContext();
  return <DropzoneItemRemove label={`Dismiss ${file.name}`} onRemove={() => removeRejection(file)} {...props} />;
}

export function DropzoneClear({ children, onClick, disabled, ...props }: DropzoneClearProps) {
  const context = useDropzoneContext();
  const focusTargets = useContext(DropzoneFocusContext);
  const empty = context.value.length === 0 && context.fileRejections.length === 0;
  return (
    <Button
      {...props}
      type="button"
      variant={props.variant ?? "quiet"}
      size={props.size ?? "sm"}
      disabled={disabled || context.disabled || context.isProcessing || empty}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        focusTargets?.focusAfterRemoval(event.currentTarget, true);
        context.reset();
      }}
    >
      {children ?? "Clear all"}
    </Button>
  );
}

const feedbackMessages: Record<DropzoneVisualState, string> = {
  idle: "Drop files here or choose files.",
  processing: "Checking files…",
  accept: "Release to add files.",
  reject: "Some files are not accepted.",
  unknown: "Release to check files.",
};

function DropzoneFeedback({
  state,
  size,
  messages,
}: {
  state: DropzoneVisualState;
  size: DropzoneSize;
  messages?: DropzoneFeedbackMessages;
}) {
  const UploadGlyph = useSkinIcon("upload", CloudUpload);
  const SpinnerGlyph = useSkinIcon("spinner", LoaderCircle);
  const ErrorGlyph = useSkinIcon("error", CircleAlertIcon);
  const SearchGlyph = useSkinIcon("search", Search);
  let icon: ReactNode = <UploadGlyph aria-hidden="true" />;
  if (state === "processing") {
    icon = (
      <SpinnerGlyph
        data-control-ui="dropzone"
        data-control-family="dropzone"
        className="cui-dropzone"
        data-slot="feedback-spinner"
        data-motion-essential=""
        aria-hidden="true"
      />
    );
  } else if (state === "reject") {
    icon = <ErrorGlyph aria-hidden="true" />;
  } else if (state === "unknown") {
    icon = <SearchGlyph aria-hidden="true" />;
  }

  return (
    <span
      data-control-ui="dropzone"
      data-control-family="dropzone"
      data-slot="feedback"
      className={cn("cui-dropzone flex items-center", size === "sm" ? "flex-row" : "flex-col")}
    >
      <span
        data-control-ui="dropzone"
        data-control-family="dropzone"
        data-slot="feedback-icon"
        className={cn("cui-dropzone", size === "sm" ? "flex" : undefined)}
      >
        {icon}
      </span>
      <span data-control-ui="dropzone" data-control-family="dropzone" className="cui-dropzone" data-slot="feedback-message">
        {messages?.[state] ?? feedbackMessages[state]}
      </span>
    </span>
  );
}

function DefaultFile({ file }: { file: File }) {
  const FileGlyph = useSkinIcon("file", FileIcon);
  return (
    <Item variant="muted">
      <ItemMedia>
        <FileGlyph aria-hidden="true" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle className="wrap-anywhere">{file.name}</ItemTitle>
        <ItemDescription className="tabular-nums">{formatDropzoneFileSize(file.size)}</ItemDescription>
      </ItemContent>
      <ItemActions>
        <DropzoneRemove file={file} />
      </ItemActions>
    </Item>
  );
}

const rejectedItemStyle = {
  "--cui-item-media-foreground": "var(--destructive-text)",
  "--cui-item-description-foreground": "var(--destructive-text)",
};

function DefaultRejection({ rejection }: { rejection: DropzoneFileRejection }) {
  const ErrorGlyph = useSkinIcon("error", CircleAlertIcon);
  return (
    <Item variant="muted" style={rejectedItemStyle}>
      <ItemMedia>
        <ErrorGlyph aria-hidden="true" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle className="wrap-anywhere">{rejection.file.name}</ItemTitle>
        {rejection.errors.map((error) => (
          <ItemDescription key={`${error.code}-${error.message}`}>{error.message}</ItemDescription>
        ))}
      </ItemContent>
      <ItemActions>
        <DropzoneRejectionRemove file={rejection.file} />
      </ItemActions>
    </Item>
  );
}

function getDropzoneStatusMessage(context: DropzoneContextValue) {
  if (context.isProcessing) return "Checking files…";
  if (context.isDragActive && context.isDragReject) return "Some files are not accepted.";
  if (context.isDragActive && context.isDragAccept) return "Release to add files.";
  if (context.isDragActive && context.isDragUnknown) return "Release to check files.";
  if (context.fileRejections.length > 0) {
    const count = context.fileRejections.length;
    return `${count} ${count === 1 ? "file" : "files"} could not be added.`;
  }
  if (context.value.length > 0) {
    const count = context.value.length;
    return `${count} ${count === 1 ? "file" : "files"} selected.`;
  }
  return "No files selected.";
}

export type {
  DropzoneDropDetails,
  DropzoneEvent,
  DropzoneGetFilesFromEvent,
  DropzoneValueChangeDetails,
  DropzoneValueChangeReason,
  DropzoneVisualState,
  UseDropzoneOptions,
  UseDropzoneReturn,
} from "@/components/control-ui/hooks/use-dropzone";
// biome-ignore lint/performance/noBarrelFile: The component intentionally exposes one install-facing API.
export { useDropzone } from "@/components/control-ui/hooks/use-dropzone";
export type {
  DropzoneAccept,
  DropzoneErrorCodeValue,
  DropzoneFileError,
  DropzoneFileRejection,
  DropzonePolicy,
  DropzoneSelectionMode,
  DropzoneValidator,
  DropzoneValidatorResult,
} from "@/components/control-ui/lib/dropzone-validation";
export {
  DropzoneErrorCode,
  formatDropzoneFileSize,
} from "@/components/control-ui/lib/dropzone-validation";
