"use client";

import { useRender } from "@base-ui/react/use-render";
import { Check, ChevronLeft, ChevronRight, PencilLine } from "lucide-react";
import type { ChangeEvent, ComponentProps, CSSProperties, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef } from "react";
import type { RenderProp } from "@/components/control-ui/control-props";
import type { UserAskProps } from "@/components/control-ui/hooks/use-user-ask";
import { useUserAsk } from "@/components/control-ui/hooks/use-user-ask";
import type { UserAskKnobStyle } from "@/components/control-ui/knob-contracts/user-ask-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { keepRingOnKeyboardFocus } from "@/components/control-ui/lib/keyboard-focus-ring";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import { Button } from "@/components/control-ui/ui/button";
import { Kbd } from "@/components/control-ui/ui/kbd";
import { LiveStatus } from "@/components/control-ui/ui/live-status";

type UserAskStyleProps<Props, Style> = Omit<Props, "style"> & { style?: CSSProperties & Style };

type UserAskContextValue = ReturnType<typeof useUserAsk> & {
  titleId: string;
};

const UserAskContext = createContext<UserAskContextValue | null>(null);

function useUserAskContext() {
  const context = useContext(UserAskContext);
  if (!context) throw new Error("UserAsk compound components must be rendered inside <UserAsk>.");
  return context;
}

type UserAskQuestionContextValue = {
  id: string;
  active: boolean;
  multiple: boolean;
};

const UserAskQuestionContext = createContext<UserAskQuestionContextValue | null>(null);

function useUserAskQuestionContext() {
  const context = useContext(UserAskQuestionContext);
  if (!context) throw new Error("UserAsk options must be rendered inside <UserAskQuestion>.");
  return context;
}

function defaultQuestionStatusLabel(current: number, total: number, title: string) {
  return `Question ${current} of ${total}: ${title}`;
}

export function UserAsk({
  onComplete,
  onDismiss,
  autoFocus = false,
  questionStatusLabel = defaultQuestionStatusLabel,
  className,
  children,
  onKeyDown,
  ref,
  ...props
}: UserAskProps) {
  const ask = useUserAsk({ onComplete, onDismiss });
  const titleId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const questionStatus =
    ask.hasNavigated && ask.activeQuestion ? questionStatusLabel(ask.activeIndex + 1, ask.questions.length, ask.activeQuestion.title) : "";

  // native autofocus only fires at document load, and this panel mounts mid-conversation
  useEffect(() => {
    if (autoFocus) panelRef.current?.focus();
  }, [autoFocus]);

  // Hiding a question, or disabling the button that led to it, blurs to <body> and kills the Enter/Escape flow.
  // The browser may not have processed that blur yet at effect time, so test whether the element can still hold focus.
  // biome-ignore lint/correctness/useExhaustiveDependencies: each change of active question is the trigger.
  useEffect(() => {
    if (!ask.hasNavigated) return;
    const panel = panelRef.current;
    const active = document.activeElement;
    const activeIsUsable =
      active instanceof HTMLElement && panel?.contains(active) && active.checkVisibility() && !active.matches(":disabled");
    if (panel && !activeIsUsable) panel.focus();
  }, [ask.activeIndex, ask.hasNavigated]);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    onKeyDown?.(event);
    ask.handleKeyDown(event);
  }

  return (
    <UserAskContext.Provider value={{ ...ask, titleId }}>
      {/* fx anchor candidate: "user-ask:panel-layer" */}
      <section
        ref={useMergedRefs(panelRef, keepRingOnKeyboardFocus, ref)}
        data-control-ui="user-ask"
        data-control-family="user-ask"
        data-slot="root"
        data-surface="panel"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn("cui-user-ask relative w-full min-w-0", className)}
        {...props}
        onKeyDown={handleKeyDown}
      >
        {children}
        <LiveStatus message={questionStatus} />
      </section>
    </UserAskContext.Provider>
  );
}

export type UserAskHeaderProps = ComponentProps<"header"> & { style?: CSSProperties & UserAskKnobStyle };

export function UserAskHeader({ className, ...props }: UserAskHeaderProps) {
  return (
    <header
      data-control-ui="user-ask"
      data-control-family="user-ask"
      data-slot="header"
      className={cn("cui-user-ask flex items-start justify-between", className)}
      {...props}
    />
  );
}

export type UserAskTitleProps = UserAskStyleProps<ComponentProps<"h3">, UserAskKnobStyle> & {
  /** Renders an `h3`; pass the level that follows the page's own headings. */
  render?: RenderProp<ComponentProps<"h3">>;
};

export function UserAskTitle({ render, className, children, ...props }: UserAskTitleProps) {
  const ask = useUserAskContext();
  return useRender({
    defaultTagName: "h3",
    render,
    props: {
      ...props,
      id: ask.titleId,
      "data-control-ui": "user-ask",
      "data-control-family": "user-ask",
      "data-slot": "title",
      className: cn("cui-user-ask min-w-0", className),
      children: children ?? ask.activeQuestion?.title,
    },
  });
}

export type UserAskPaginationProps = UserAskStyleProps<ComponentProps<"div">, UserAskKnobStyle> & {
  previousLabel?: string;
  nextLabel?: string;
  countLabel?: (current: number, total: number) => string;
};

function defaultPaginationCountLabel(current: number, total: number) {
  return `${current} of ${total}`;
}

export function UserAskPagination({
  previousLabel = "Previous question",
  nextLabel = "Next question",
  countLabel = defaultPaginationCountLabel,
  className,
  ...props
}: UserAskPaginationProps) {
  const ChevronLeftGlyph = useSkinIcon("chevronLeft", ChevronLeft);
  const ChevronRightGlyph = useSkinIcon("chevronRight", ChevronRight);
  const ask = useUserAskContext();
  if (ask.questions.length <= 1) return null;

  return (
    <div
      data-control-ui="user-ask"
      data-control-family="user-ask"
      data-slot="pagination"
      className={cn("cui-user-ask flex shrink-0 items-center", className)}
      {...props}
    >
      <Button
        type="button"
        variant="quiet"
        size="xs"
        iconOnly
        aria-label={previousLabel}
        disabled={ask.activeIndex === 0}
        onClick={() => ask.goTo(ask.activeIndex - 1)}
      >
        <ChevronLeftGlyph aria-hidden="true" data-icon-dir="inline" />
      </Button>
      <span data-control-ui="user-ask" data-control-family="user-ask" className="cui-user-ask" data-slot="pagination-count">
        {countLabel(ask.activeIndex + 1, ask.questions.length)}
      </span>
      <Button
        type="button"
        variant="quiet"
        size="xs"
        iconOnly
        aria-label={nextLabel}
        disabled={ask.isLastQuestion}
        onClick={() => ask.goTo(ask.activeIndex + 1)}
      >
        <ChevronRightGlyph aria-hidden="true" data-icon-dir="inline" />
      </Button>
    </div>
  );
}

export type UserAskQuestionProps = Omit<ComponentProps<"div">, "title"> & {
  id: string;
  title: string;
  /** Lets the question keep several answers; resolves to a string array. */
  multiple?: boolean;
  /** Pre-selects options carrying these values (e.g. recommended one) until user picks another. */
  defaultValue?: string | string[];
} & { style?: CSSProperties & UserAskKnobStyle };

export function UserAskQuestion({ id, title, multiple = false, defaultValue, className, children, ref, ...props }: UserAskQuestionProps) {
  const ask = useUserAskContext();
  const key = useId();
  const questionRef = useRef<HTMLDivElement>(null);
  const active = ask.activeQuestion?.key === key;

  const defaultKey = Array.isArray(defaultValue) ? defaultValue.join("\u0000") : defaultValue;
  // Registered before paint: the card has no title and shows no question until its parts are known.
  // Every render registers again, because a reordered part keeps its props and only its place in the document changes.
  useLayoutEffect(() => {
    const defaultValues = defaultKey === undefined ? undefined : defaultKey.split("\u0000");
    ask.registerQuestion({ key, id, title, multiple, defaultValues }, questionRef.current);
  });
  useLayoutEffect(() => () => ask.unregisterQuestion(key), [ask.unregisterQuestion, key]);

  return (
    <UserAskQuestionContext.Provider value={{ id, active, multiple }}>
      {/* inactive questions stay mounted so their registrations keep pagination and answers alive */}
      {/* biome-ignore lint/a11y/useAriaPropsSupportedByRole: role resolves to radiogroup or group at runtime; both support aria-labelledby. */}
      <div
        ref={useMergedRefs(questionRef, ref)}
        role={multiple ? "group" : "radiogroup"}
        aria-labelledby={active ? ask.titleId : undefined}
        hidden={!active}
        data-control-ui="user-ask"
        data-control-family="user-ask"
        data-slot="question"
        data-active={active ? "" : undefined}
        className={cn("cui-user-ask flex flex-col", className)}
        {...props}
      >
        {children}
      </div>
    </UserAskQuestionContext.Provider>
  );
}

type UserAskOptionContextValue = {
  selected: boolean;
  recommended: boolean;
};

const UserAskOptionContext = createContext<UserAskOptionContextValue | null>(null);

function useUserAskOptionContext() {
  const context = useContext(UserAskOptionContext);
  if (!context) throw new Error("UserAskOption parts must be rendered inside <UserAskOption>.");
  return context;
}

/** Empty in server HTML, where no option has registered yet. */
function optionPosition(options: { key: string }[], key: string) {
  const index = options.findIndex((option) => option.key === key);
  return index === -1 ? null : index + 1;
}

const optionRowClasses = "grid w-full grid-cols-[auto_minmax(0,1fr)] items-start";

export type UserAskOptionProps = UserAskStyleProps<Omit<ComponentProps<"button">, "value">, UserAskKnobStyle> & {
  value: string;
  recommended?: boolean;
};

export function UserAskOption({
  value,
  recommended = false,
  disabled = false,
  className,
  children,
  onClick,
  ref,
  ...props
}: UserAskOptionProps) {
  const CheckGlyph = useSkinIcon("check", Check);
  const ask = useUserAskContext();
  const question = useUserAskQuestionContext();
  const key = useId();
  const optionRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => ask.registerOption(question.id, { key, value, disabled }, optionRef.current));
  useLayoutEffect(() => () => ask.unregisterOption(question.id, key), [ask.unregisterOption, question.id, key]);

  const position = optionPosition(ask.optionsFor(question.id), key);
  const selected = ask.isSelected(question.id, key);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    if (!event.defaultPrevented) ask.select(question.id, key);
  }

  return (
    <UserAskOptionContext.Provider value={{ selected, recommended }}>
      {/* biome-ignore lint/a11y/useAriaPropsSupportedByRole: role resolves to radio or checkbox at runtime; both support aria-checked. */}
      <button
        ref={useMergedRefs(optionRef, ref)}
        type="button"
        role={question.multiple ? "checkbox" : "radio"}
        aria-checked={selected}
        disabled={disabled}
        tabIndex={ask.isTabStop(question.id, key) ? 0 : -1}
        data-control-ui="user-ask"
        data-control-family="user-ask"
        data-slot="option"
        data-multiple={question.multiple ? "" : undefined}
        data-selected={selected ? "" : undefined}
        data-recommended={recommended ? "" : undefined}
        onClick={handleClick}
        className={cn("cui-user-ask", optionRowClasses, className)}
        {...props}
      >
        <span
          aria-hidden="true"
          data-control-ui="user-ask"
          data-control-family="user-ask"
          data-slot="option-indicator"
          data-multiple={question.multiple ? "" : undefined}
          data-selected={selected ? "" : undefined}
          className="cui-user-ask inline-flex shrink-0 items-center justify-center"
        >
          {selected ? <CheckGlyph /> : position}
        </span>
        <span className="min-w-0">{children}</span>
      </button>
    </UserAskOptionContext.Provider>
  );
}

export type UserAskOptionLabelProps = UserAskStyleProps<ComponentProps<"span">, UserAskKnobStyle> & {
  recommendedLabel?: string;
};

export function UserAskOptionLabel({ recommendedLabel = "(Recommended)", className, children, ...props }: UserAskOptionLabelProps) {
  const option = useUserAskOptionContext();

  return (
    <span
      data-control-ui="user-ask"
      data-control-family="user-ask"
      data-slot="option-label"
      className={cn("cui-user-ask block", className)}
      {...props}
    >
      {children}
      {option.recommended ? (
        <span data-control-ui="user-ask" data-control-family="user-ask" className="cui-user-ask" data-slot="recommended">
          {" "}
          {recommendedLabel}
        </span>
      ) : null}
    </span>
  );
}

export type UserAskOptionDescriptionProps = UserAskStyleProps<ComponentProps<"span">, UserAskKnobStyle>;

export function UserAskOptionDescription({ className, ...props }: UserAskOptionDescriptionProps) {
  return (
    <span
      data-control-ui="user-ask"
      data-control-family="user-ask"
      data-slot="option-description"
      className={cn("cui-user-ask block", className)}
      {...props}
    />
  );
}

export type UserAskOptionInputProps = UserAskStyleProps<Omit<ComponentProps<"input">, "value">, UserAskKnobStyle> & {
  /** Row label while unselected (option's "Other" affordance). */
  label?: string;
};

export function UserAskOptionInput({
  label = "Other",
  placeholder = "Type your own answer",
  disabled = false,
  className,
  onChange,
  style,
  ref,
  ...props
}: UserAskOptionInputProps) {
  const CheckGlyph = useSkinIcon("check", Check);
  const EditGlyph = useSkinIcon("edit", PencilLine);
  const ask = useUserAskContext();
  const question = useUserAskQuestionContext();
  const key = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const mergedInputRef = useMergedRefs(inputRef, ref);

  const rowRef = useRef<HTMLElement>(null);
  const attachRow = (row: HTMLElement | null) => {
    rowRef.current = row;
  };
  useLayoutEffect(() => ask.registerOption(question.id, { key, value: "", disabled, freeform: true }, rowRef.current));
  useLayoutEffect(() => () => ask.unregisterOption(question.id, key), [ask.unregisterOption, question.id, key]);

  const position = optionPosition(ask.optionsFor(question.id), key);
  const selected = ask.isSelected(question.id, key);

  // digits, arrows, and clicks all land here — move caret in so typing starts immediately
  useEffect(() => {
    if (selected && question.active) inputRef.current?.focus();
  }, [selected, question.active]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange?.(event);
    if (!event.defaultPrevented) ask.setFreeformText(question.id, event.currentTarget.value);
  }

  if (!selected) {
    return (
      // biome-ignore lint/a11y/useAriaPropsSupportedByRole: role resolves to radio or checkbox at runtime; both support aria-checked.
      <button
        ref={attachRow}
        type="button"
        role={question.multiple ? "checkbox" : "radio"}
        aria-checked={false}
        disabled={disabled}
        tabIndex={ask.isTabStop(question.id, key) ? 0 : -1}
        data-control-ui="user-ask"
        data-control-family="user-ask"
        data-slot="option"
        data-multiple={question.multiple ? "" : undefined}
        data-freeform=""
        onClick={() => ask.select(question.id, key)}
        className={cn("cui-user-ask", optionRowClasses, className)}
        style={style}
      >
        <span
          aria-hidden="true"
          data-control-ui="user-ask"
          data-control-family="user-ask"
          data-slot="option-indicator"
          data-multiple={question.multiple ? "" : undefined}
          className="cui-user-ask inline-flex shrink-0 items-center justify-center"
        >
          {position}
        </span>
        <span data-control-ui="user-ask" data-control-family="user-ask" data-slot="freeform-label" className="cui-user-ask min-w-0">
          {label}
        </span>
      </button>
    );
  }

  return (
    <div
      ref={attachRow}
      data-control-ui="user-ask"
      data-control-family="user-ask"
      data-slot="option"
      data-multiple={question.multiple ? "" : undefined}
      data-selected=""
      data-freeform=""
      className={cn("cui-user-ask", optionRowClasses, className)}
      style={style}
    >
      {question.multiple ? (
        // biome-ignore lint/a11y/useSemanticElements: the indicator doubles as the uncheck control for a row whose label is the text input beside it.
        <button
          type="button"
          role="checkbox"
          aria-checked={true}
          aria-label={label}
          disabled={disabled}
          data-control-ui="user-ask"
          data-control-family="user-ask"
          data-slot="option-indicator"
          data-multiple=""
          data-selected=""
          onClick={() => ask.select(question.id, key)}
          className="cui-user-ask inline-flex shrink-0 items-center justify-center"
        >
          <CheckGlyph />
        </button>
      ) : (
        // biome-ignore lint/a11y/useSemanticElements: the selected freeform row's label is the text input beside it; the indicator exposes checked state and hands focus to that input.
        <button
          type="button"
          role="radio"
          aria-checked={true}
          aria-label={label}
          disabled={disabled}
          tabIndex={-1}
          data-control-ui="user-ask"
          data-control-family="user-ask"
          data-slot="option-indicator"
          data-selected=""
          onClick={() => inputRef.current?.focus()}
          className="cui-user-ask inline-flex shrink-0 items-center justify-center"
        >
          <EditGlyph />
        </button>
      )}
      <input
        {...props}
        ref={mergedInputRef}
        type="text"
        aria-label={label}
        disabled={disabled}
        data-control-ui="user-ask"
        data-control-family="user-ask"
        data-slot="option-input"
        value={ask.freeformTextFor(question.id)}
        onChange={handleChange}
        placeholder={placeholder}
        className="cui-user-ask min-w-0"
      />
    </div>
  );
}

export type UserAskFooterProps = ComponentProps<"footer"> & { style?: CSSProperties & UserAskKnobStyle };

export function UserAskFooter({ className, ...props }: UserAskFooterProps) {
  return (
    <footer
      data-control-ui="user-ask"
      data-control-family="user-ask"
      data-slot="footer"
      className={cn("cui-user-ask flex items-center justify-end", className)}
      {...props}
    />
  );
}

export type UserAskDismissProps = ComponentProps<typeof Button> & {
  label?: string;
  /** The key shown after the label; `null` hides it. */
  shortcut?: ReactNode;
};

export function UserAskDismiss({ label = "Dismiss", shortcut = "Esc", className, children, onClick, ...props }: UserAskDismissProps) {
  const ask = useUserAskContext();

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    if (!event.defaultPrevented) ask.dismiss();
  }

  return (
    <Button
      data-control-ui="user-ask"
      data-user-ask-dismiss="true"
      data-slot="dismiss"
      type="button"
      variant="quiet"
      size="xs"
      aria-keyshortcuts="Escape"
      onClick={handleClick}
      className={cn(className)}
      {...props}
    >
      {children ?? (
        <>
          {label}
          {shortcut ? <Kbd aria-hidden="true">{shortcut}</Kbd> : null}
        </>
      )}
    </Button>
  );
}

export type UserAskSubmitProps = ComponentProps<typeof Button> & {
  continueLabel?: string;
  submitLabel?: string;
  /** The key shown after the label; `null` hides it. */
  shortcut?: ReactNode;
};

export function UserAskSubmit({
  continueLabel = "Continue",
  submitLabel = "Submit answers",
  shortcut = "⏎",
  className,
  children,
  disabled,
  onClick,
  onKeyDown,
  ...props
}: UserAskSubmitProps) {
  const ask = useUserAskContext();

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    if (!event.defaultPrevented) ask.advance();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);
    // A held Enter repeats the button's click and would run through every remaining question.
    if (event.key === "Enter" && event.repeat) event.preventDefault();
  }

  return (
    <Button
      data-control-ui="user-ask"
      data-user-ask-submit="true"
      data-slot="submit"
      type="button"
      variant="solid"
      tone="primary"
      size="xs"
      disabled={disabled || !ask.canContinue}
      aria-keyshortcuts="Enter"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={className}
      {...props}
    >
      {children ?? (
        <>
          {ask.isLastQuestion ? submitLabel : continueLabel}
          {shortcut ? <Kbd aria-hidden="true">{shortcut}</Kbd> : null}
        </>
      )}
    </Button>
  );
}
