"use client";

import type { ChangeEvent, ComponentProps, CSSProperties, KeyboardEvent, MouseEvent, RefObject } from "react";
import { createContext, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { FormSubmitEvent } from "@/components/control-ui/control-props";
import { createDynamicNotificationGlass } from "@/components/control-ui/dynamic-notification-glass";
import { createDynamicNotificationLiquid } from "@/components/control-ui/dynamic-notification-liquid";
import type { DynamicNotificationProps, DynamicNotificationVariant } from "@/components/control-ui/hooks/use-dynamic-notification";
import { type DynamicNotificationController, useDynamicNotification } from "@/components/control-ui/hooks/use-dynamic-notification";
import type { DynamicNotificationKnobStyle } from "@/components/control-ui/knob-contracts/dynamic-notification-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import type { SkinIconProps } from "@/components/control-ui/skin";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import { Button } from "@/components/control-ui/ui/button";
import { LiveStatus } from "@/components/control-ui/ui/live-status";

export type {
  DynamicNotificationController,
  DynamicNotificationProps,
  DynamicNotificationReplyPayload,
  DynamicNotificationVariant,
} from "@/components/control-ui/hooks/use-dynamic-notification";

export type DynamicNotificationState = "collapsed" | "thinking" | "expanded";

type DynamicNotificationWordStyle = CSSProperties & { "--_dynamic-notification-word-index"?: string };

type DynamicNotificationShellContextValue = Pick<DynamicNotificationController, "open" | "disabled" | "setOpen"> & {
  state: DynamicNotificationState;
  variant: DynamicNotificationVariant;
  contentId: string;
  publishContentId: (id: string | undefined) => void;
  publishMessage: (text: string) => void;
  pillRef: RefObject<HTMLButtonElement | null>;
  focusReplyOnExpandRef: RefObject<boolean>;
};

type DynamicNotificationReplyContextValue = Pick<
  DynamicNotificationController,
  | "reply"
  | "setReply"
  | "normalizedReply"
  | "canSubmit"
  | "replyPending"
  | "replyFailed"
  | "resetReplyError"
  | "clear"
  | "submitReply"
  | "handleReplySubmit"
> & { replyErrorLabel: string; replyErrorId: string };

const DynamicNotificationShellContext = createContext<DynamicNotificationShellContextValue | null>(null);
const DynamicNotificationReplyContext = createContext<DynamicNotificationReplyContextValue | null>(null);

function resolveNotificationState(open: boolean, loading: boolean): DynamicNotificationState {
  if (!open) return "collapsed";
  if (loading) return "thinking";
  return "expanded";
}

function resolveAnnouncement({
  state,
  loading,
  replyFailed,
  message,
  thinkingLabel,
  replyErrorLabel,
}: {
  state: DynamicNotificationState;
  loading: boolean;
  replyFailed: boolean;
  message: string;
  thinkingLabel: string;
  replyErrorLabel: string;
}) {
  if (loading) return thinkingLabel;
  if (replyFailed) return replyErrorLabel;
  if (state === "expanded") return message;
  return "";
}

function useDynamicNotificationShellContext() {
  const context = useContext(DynamicNotificationShellContext);
  if (!context) throw new Error("DynamicNotification compound components must be rendered inside <DynamicNotification>.");
  return context;
}

function useDynamicNotificationReplyContext() {
  const context = useContext(DynamicNotificationReplyContext);
  if (!context) throw new Error("DynamicNotification reply components must be rendered inside <DynamicNotification>.");
  return context;
}

export function useDynamicNotificationContext() {
  const shell = useDynamicNotificationShellContext();
  const reply = useDynamicNotificationReplyContext();
  return { ...shell, ...reply };
}

export function DynamicNotification({
  open,
  defaultOpen,
  onOpenChange,
  loading = false,
  replyValue,
  defaultReplyValue,
  onReplyValueChange,
  onReply,
  variant = "surface",
  disabled = false,
  thinkingLabel = "Assistant is thinking",
  replyErrorLabel = "Couldn't send your reply. Try again.",
  className,
  children,
  ...props
}: DynamicNotificationProps) {
  const notification = useDynamicNotification({
    open,
    defaultOpen,
    onOpenChange,
    replyValue,
    defaultReplyValue,
    onReplyValueChange,
    onReply,
    disabled,
  });
  const generatedContentId = useId();
  const [customContentId, setCustomContentId] = useState<string>();
  const contentId = customContentId ?? generatedContentId;
  const replyErrorId = useId();
  const [message, setMessage] = useState("");
  const pillRef = useRef<HTMLButtonElement | null>(null);
  const focusReplyOnExpandRef = useRef(false);
  const state = resolveNotificationState(notification.open, loading);
  // A new assistant turn supersedes a failed reply; left set, its label would outrank that turn's message in the live region.
  const [wasLoading, setWasLoading] = useState(loading);
  if (wasLoading !== loading) {
    setWasLoading(loading);
    if (loading) notification.resetReplyError();
  }

  // Without a reply input nothing consumes the focus request, and a stale one would pull focus into the island on a later state change.
  useEffect(() => {
    if (state !== "expanded") return;
    const frame = requestAnimationFrame(() => {
      focusReplyOnExpandRef.current = false;
    });
    return () => cancelAnimationFrame(frame);
  }, [state]);

  const announcement = resolveAnnouncement({
    state,
    loading,
    replyFailed: notification.replyFailed,
    message,
    thinkingLabel,
    replyErrorLabel,
  });
  const shellContext = useMemo(
    () =>
      ({
        open: notification.open,
        disabled: notification.disabled,
        setOpen: notification.setOpen,
        state,
        variant,
        contentId,
        publishContentId: setCustomContentId,
        publishMessage: setMessage,
        pillRef,
        focusReplyOnExpandRef,
      }) satisfies DynamicNotificationShellContextValue,
    [notification.open, notification.disabled, notification.setOpen, state, variant, contentId],
  );
  const replyContext = useMemo(
    () =>
      ({
        reply: notification.reply,
        setReply: notification.setReply,
        normalizedReply: notification.normalizedReply,
        canSubmit: notification.canSubmit,
        replyPending: notification.replyPending,
        replyFailed: notification.replyFailed,
        resetReplyError: notification.resetReplyError,
        replyErrorLabel,
        replyErrorId,
        clear: notification.clear,
        submitReply: notification.submitReply,
        handleReplySubmit: notification.handleReplySubmit,
      }) satisfies DynamicNotificationReplyContextValue,
    [
      notification.reply,
      notification.setReply,
      notification.normalizedReply,
      notification.canSubmit,
      notification.replyPending,
      notification.replyFailed,
      notification.resetReplyError,
      replyErrorLabel,
      replyErrorId,
      notification.clear,
      notification.submitReply,
      notification.handleReplySubmit,
    ],
  );

  return (
    <DynamicNotificationShellContext.Provider value={shellContext}>
      <DynamicNotificationReplyContext.Provider value={replyContext}>
        <div
          data-control-ui="dynamic-notification"
          data-control-family="dynamic-notification"
          data-slot="root"
          data-state={state}
          data-variant={variant}
          className={cn("cui-dynamic-notification relative flex w-full justify-center", className)}
          {...props}
        >
          <LiveStatus message={announcement} />
          {children}
        </div>
      </DynamicNotificationReplyContext.Provider>
    </DynamicNotificationShellContext.Provider>
  );
}

export type DynamicNotificationIslandProps = ComponentProps<"section"> & { style?: CSSProperties & DynamicNotificationKnobStyle };

export function DynamicNotificationIsland({ className, onKeyDown, ...props }: DynamicNotificationIslandProps) {
  const { open, setOpen, state, variant } = useDynamicNotificationShellContext();

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    onKeyDown?.(event);
    // Escape also cancels an IME composition in the reply, which is not a wish to close the notification.
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
    // A disabled button that keeps focus cancels every key but Tab; Send is one right after a reply leaves.
    const onDisabledButton = event.target instanceof Element && event.target.closest('[aria-disabled="true"]') !== null;
    if (event.defaultPrevented && !onDisabledButton) return;
    if (event.key === "Escape" && open) {
      setOpen(false, "escape-key", event.nativeEvent, event.currentTarget);
    }
  }

  return (
    <section
      aria-label="Assistant notification"
      aria-busy={state === "thinking" || undefined}
      data-control-ui="dynamic-notification"
      data-control-family="dynamic-notification"
      data-slot="island"
      tabIndex={-1}
      data-state={state}
      data-variant={variant}
      onKeyDown={handleKeyDown}
      className={cn("cui-dynamic-notification relative isolate overflow-hidden", className)}
      {...props}
    />
  );
}

export type DynamicNotificationGlassProps = ComponentProps<"canvas"> & { style?: CSSProperties & DynamicNotificationKnobStyle };

/** Optional upgrade for variant="glass" — CSS fallback stays underneath. */
export function DynamicNotificationGlass({ className, ref, ...props }: DynamicNotificationGlassProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return createDynamicNotificationGlass(canvas);
  }, []);

  return (
    <canvas
      ref={useMergedRefs(canvasRef, ref)}
      aria-hidden="true"
      tabIndex={-1}
      data-control-ui="dynamic-notification"
      data-control-family="dynamic-notification"
      data-slot="glass"
      className={cn("cui-dynamic-notification pointer-events-none absolute inset-0 -z-1 size-full", className)}
      {...props}
    />
  );
}

export type DynamicNotificationLiquidProps = ComponentProps<"canvas"> & { style?: CSSProperties & DynamicNotificationKnobStyle };

/** WebGL transmits nearest scene through surface while keeping distortion concentrated at its edge. */
export function DynamicNotificationLiquid({ className, ref, ...props }: DynamicNotificationLiquidProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return createDynamicNotificationLiquid(canvas);
  }, []);

  return (
    <canvas
      ref={useMergedRefs(canvasRef, ref)}
      aria-hidden="true"
      tabIndex={-1}
      data-control-ui="dynamic-notification"
      data-control-family="dynamic-notification"
      data-slot="liquid"
      className={cn("cui-dynamic-notification pointer-events-none absolute inset-0 -z-1 size-full", className)}
      {...props}
    />
  );
}

export type DynamicNotificationPillProps = ComponentProps<"button"> & { style?: CSSProperties & DynamicNotificationKnobStyle };

// Each state change turns the focused part inert, which blurs it to <body> and puts Escape out of reach.
// Focus goes back to the pill on collapse; while open the island holds it until the reply input can take it.
function keepFocusInsideIsland(pill: HTMLButtonElement, state: DynamicNotificationState, focusReplyOnExpandRef: RefObject<boolean>) {
  const island = pill.closest('[data-slot="island"]');
  const active = pill.ownerDocument.activeElement;
  if (!active || !(island instanceof HTMLElement)) return;
  const focusInside = island.contains(active);
  if (state === "collapsed") {
    focusReplyOnExpandRef.current = false;
    if (focusInside && active !== pill) pill.focus({ preventScroll: true });
    return;
  }
  if (state === "thinking" && focusInside) focusReplyOnExpandRef.current = true;
  const focusDropped = focusInside || active === pill.ownerDocument.body;
  if (active === pill || (focusReplyOnExpandRef.current && focusDropped)) island.focus({ preventScroll: true });
}

export function DynamicNotificationPill({ className, children, onClick, ref, ...props }: DynamicNotificationPillProps) {
  const { contentId, disabled, open, state, setOpen, pillRef, focusReplyOnExpandRef } = useDynamicNotificationShellContext();

  useLayoutEffect(() => {
    if (pillRef.current) keepFocusInsideIsland(pillRef.current, state, focusReplyOnExpandRef);
  }, [state, pillRef, focusReplyOnExpandRef]);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (setOpen(true, "trigger-press", event.nativeEvent, event.currentTarget)) focusReplyOnExpandRef.current = true;
  }

  return (
    <button
      ref={useMergedRefs(pillRef, ref)}
      type="button"
      aria-expanded={open}
      aria-controls={contentId}
      // inert, not CSS visibility: it lands with React commit, so tab order is right mid-morph instead of flipping halfway through
      inert={open}
      data-control-ui="dynamic-notification"
      data-control-family="dynamic-notification"
      data-slot="pill"
      onClick={handleClick}
      disabled={disabled}
      className={cn("cui-dynamic-notification absolute inset-0 flex items-center justify-center", className)}
      {...props}
    >
      {children}
    </button>
  );
}

export type DynamicNotificationIndicatorProps = ComponentProps<"span"> & { style?: CSSProperties & DynamicNotificationKnobStyle };

/** Breathing orb marking assistant activity; dynamic-notification.css animates it. */
export function DynamicNotificationIndicator({ className, ...props }: DynamicNotificationIndicatorProps) {
  return (
    <span
      aria-hidden="true"
      data-control-ui="dynamic-notification"
      data-control-family="dynamic-notification"
      data-slot="indicator"
      className={cn("cui-dynamic-notification shrink-0", className)}
      {...props}
    />
  );
}

export type DynamicNotificationContentProps = ComponentProps<"div"> & { style?: CSSProperties & DynamicNotificationKnobStyle };

export function DynamicNotificationContent({ className, id, ...props }: DynamicNotificationContentProps) {
  const { contentId, publishContentId, state } = useDynamicNotificationShellContext();

  // The pill's aria-controls has to name this element, whichever id it ends up with.
  useEffect(() => {
    publishContentId(id);
    return () => publishContentId(undefined);
  }, [id, publishContentId]);

  return (
    <div
      id={id ?? contentId}
      inert={state !== "expanded"}
      data-control-ui="dynamic-notification"
      data-control-family="dynamic-notification"
      data-slot="content"
      className={cn("cui-dynamic-notification flex flex-col", className)}
      {...props}
    />
  );
}

export type DynamicNotificationTitleProps = ComponentProps<"div"> & { style?: CSSProperties & DynamicNotificationKnobStyle };

export function DynamicNotificationTitle({ className, ...props }: DynamicNotificationTitleProps) {
  return (
    <div
      data-control-ui="dynamic-notification"
      data-control-family="dynamic-notification"
      data-slot="title"
      className={cn("cui-dynamic-notification flex-1", className)}
      {...props}
    />
  );
}

export type DynamicNotificationMessageProps = Omit<ComponentProps<"p">, "children"> & {
  children: string;
} & { style?: CSSProperties & DynamicNotificationKnobStyle };

export function DynamicNotificationMessage({ className, children, ...props }: DynamicNotificationMessageProps) {
  const { publishMessage } = useDynamicNotificationShellContext();

  useEffect(() => {
    publishMessage(children);
    return () => publishMessage("");
  }, [children, publishMessage]);

  return (
    <p
      data-control-ui="dynamic-notification"
      data-control-family="dynamic-notification"
      data-slot="message"
      className={cn("cui-dynamic-notification", className)}
      {...props}
    >
      {/* Per-word spans make screen readers stop at every word, so they hear this copy instead. */}
      <span className="sr-only select-none">{children}</span>
      <span aria-hidden="true">
        <DynamicNotificationWords text={children} />
      </span>
    </p>
  );
}

function DynamicNotificationWords({ text }: { text: string }) {
  let wordIndex = 0;
  return text.split(/(\s+)/).map((part, position) => {
    if (part.length === 0 || /^\s+$/.test(part)) return part;
    const style: DynamicNotificationWordStyle = { "--_dynamic-notification-word-index": `${wordIndex}` };
    wordIndex += 1;
    return (
      <span
        // biome-ignore lint/suspicious/noArrayIndexKey: a word's split position is its only identity.
        key={position}
        data-control-ui="dynamic-notification"
        data-control-family="dynamic-notification"
        className="cui-dynamic-notification"
        data-slot="word"
        style={style}
      >
        {part}
      </span>
    );
  });
}

export type DynamicNotificationReplyProps = ComponentProps<"form"> & { style?: CSSProperties & DynamicNotificationKnobStyle };

export function DynamicNotificationReply({ className, onSubmit, children, ...props }: DynamicNotificationReplyProps) {
  const { handleReplySubmit, replyPending, replyFailed, replyErrorLabel, replyErrorId } = useDynamicNotificationReplyContext();

  function handleSubmit(event: FormSubmitEvent) {
    onSubmit?.(event);
    if (event.defaultPrevented) return;
    handleReplySubmit(event);
  }

  return (
    <form
      aria-busy={replyPending || undefined}
      aria-describedby={replyFailed ? replyErrorId : undefined}
      data-control-ui="dynamic-notification"
      data-control-family="dynamic-notification"
      data-slot="reply"
      onSubmit={handleSubmit}
      className={cn("cui-dynamic-notification flex flex-wrap items-center", className)}
      {...props}
    >
      {children}
      {replyFailed ? (
        <p
          id={replyErrorId}
          data-control-ui="dynamic-notification"
          data-control-family="dynamic-notification"
          data-slot="reply-error"
          className="cui-dynamic-notification basis-full"
        >
          {replyErrorLabel}
        </p>
      ) : null}
    </form>
  );
}

export type DynamicNotificationReplyInputProps = ComponentProps<"input"> & { style?: CSSProperties & DynamicNotificationKnobStyle };

export function DynamicNotificationReplyInput({ className, onChange, disabled, ref, ...props }: DynamicNotificationReplyInputProps) {
  const { disabled: contextDisabled, state, focusReplyOnExpandRef } = useDynamicNotificationShellContext();
  const { reply, setReply, replyFailed, replyErrorId } = useDynamicNotificationReplyContext();
  const inputRef = useRef<HTMLInputElement>(null);

  // waits out the "thinking" phase — content is inert until expanded, so focus would be dropped
  useEffect(() => {
    if (state !== "expanded" || !focusReplyOnExpandRef.current) return;
    const frame = requestAnimationFrame(() => {
      focusReplyOnExpandRef.current = false;
      inputRef.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [state, focusReplyOnExpandRef]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange?.(event);
    if (!event.defaultPrevented) setReply(event.currentTarget.value);
  }

  return (
    <input
      ref={useMergedRefs(inputRef, ref)}
      type="text"
      aria-label="Reply"
      aria-describedby={replyFailed ? replyErrorId : undefined}
      data-control-ui="dynamic-notification"
      data-control-family="dynamic-notification"
      data-slot="reply-input"
      value={reply}
      onChange={handleChange}
      disabled={disabled ?? contextDisabled}
      className={cn("cui-dynamic-notification min-w-0 flex-1", className)}
      {...props}
    />
  );
}

export type DynamicNotificationReplySubmitProps = ComponentProps<typeof Button>;

function DynamicNotificationSendIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="M8 12.5v-9M4 7l4-3.5L12 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DynamicNotificationReplySubmit({ className, disabled, children, ...props }: DynamicNotificationReplySubmitProps) {
  const { canSubmit } = useDynamicNotificationReplyContext();
  const { disabled: contextDisabled } = useDynamicNotificationShellContext();
  const ArrowUpGlyph = useSkinIcon("arrowUp", DynamicNotificationSendIcon);

  return (
    <Button
      data-control-ui="dynamic-notification"
      data-dynamic-notification-submit="true"
      data-slot="reply-submit"
      type="submit"
      variant="solid"
      size="lg"
      iconOnly
      shape="circle"
      aria-label="Send reply"
      disabled={disabled || !canSubmit}
      // Sending empties the reply, which disables this button under the finger or key that pressed it.
      focusableWhenDisabled={!(disabled || contextDisabled)}
      className={cn("shrink-0", className)}
      {...props}
    >
      {children ?? <ArrowUpGlyph aria-hidden="true" />}
    </Button>
  );
}

export type DynamicNotificationCloseProps = ComponentProps<typeof Button> & { collapseLabel?: string };

function DynamicNotificationCloseIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="M4 4 12 12M12 4 4 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function DynamicNotificationClose({
  className,
  children,
  onClick,
  disabled,
  collapseLabel = "Collapse notification",
  ...props
}: DynamicNotificationCloseProps) {
  const { disabled: contextDisabled, setOpen } = useDynamicNotificationShellContext();
  const CloseGlyph = useSkinIcon("close", DynamicNotificationCloseIcon);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    setOpen(false, "close-press", event.nativeEvent, event.currentTarget);
  }

  return (
    <Button
      data-control-ui="dynamic-notification"
      data-dynamic-notification-close="true"
      data-slot="close"
      variant="quiet"
      size="sm"
      iconOnly
      shape="circle"
      aria-label={collapseLabel}
      onClick={handleClick}
      disabled={disabled ?? contextDisabled}
      className={cn("shrink-0", className)}
      {...props}
    >
      {children ?? <CloseGlyph aria-hidden="true" />}
    </Button>
  );
}
