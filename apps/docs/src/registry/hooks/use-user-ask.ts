import type { ComponentProps, CSSProperties, KeyboardEvent, ReactNode } from "react";
import { useState } from "react";
import type { UserAskKnobStyle } from "@/components/control-ui/knob-contracts/user-ask-knobs";

export type UserAskAnswers = Record<string, string | string[]>;

export type UserAskProps = Omit<ComponentProps<"section">, "style"> & {
  children?: ReactNode;
  onComplete?: (answers: UserAskAnswers) => void;
  onDismiss?: () => void;
  questionStatusLabel?: (current: number, total: number, title: string) => string;
  style?: CSSProperties & UserAskKnobStyle;
};

export type UserAskQuestionEntry = {
  key: string;
  id: string;
  title: string;
  multiple?: boolean;
  defaultValues?: string[];
};

export type UserAskOptionEntry = {
  key: string;
  value: string;
  disabled?: boolean;
  /** Freeform options resolve to user's typed text instead of `value`. */
  freeform?: boolean;
};

function upsert<Entry extends { key: string }>(entries: Entry[], entry: Entry) {
  const index = entries.findIndex((existing) => existing.key === entry.key);
  if (index === -1) return [...entries, entry];
  if (JSON.stringify(entries[index]) === JSON.stringify(entry)) return entries;
  const next = [...entries];
  next[index] = entry;
  return next;
}

function sameEntries<Entry>(first: Entry[], second: Entry[]) {
  return first.length === second.length && first.every((entry, index) => entry === second[index]);
}

/** Parts register as they mount, so one added between two others arrives last; its place in the document is what the visitor sees. */
function inDocumentOrder<Entry extends { key: string }>(entries: Entry[], elements: ReadonlyMap<string, Element>) {
  return [...entries].sort((first, second) => {
    const firstElement = elements.get(first.key);
    const secondElement = elements.get(second.key);
    if (!firstElement || !secondElement || firstElement === secondElement) return 0;
    return firstElement.compareDocumentPosition(secondElement) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });
}

const arrowDeltas: Record<string, number | undefined> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

export function useUserAsk({ onComplete, onDismiss }: Pick<UserAskProps, "onComplete" | "onDismiss">) {
  const [questions, setQuestions] = useState<UserAskQuestionEntry[]>([]);
  const [optionsByQuestion, setOptionsByQuestion] = useState<Record<string, UserAskOptionEntry[]>>({});
  // Explicit picks by option registration key; question's defaultValue is DERIVED in selectionFor, never copied here.
  const [selections, setSelections] = useState<Record<string, string[]>>({});
  const [freeformTexts, setFreeformTexts] = useState<Record<string, string>>({});
  // The index stands in once the requested question unmounts, so its neighbour takes over instead of the first one.
  const [requested, setRequested] = useState<{ key?: string; index: number }>({ index: 0 });
  const [hasNavigated, setHasNavigated] = useState(false);

  const [elements] = useState(() => new Map<string, Element>());

  // useState-once keeps identities stable. Parts register on every render, so the state object only changes when an entry or the order does.
  const [registerQuestion] = useState(() => (entry: UserAskQuestionEntry, element?: Element | null) => {
    if (element) elements.set(entry.key, element);
    setQuestions((previous) => {
      const next = inDocumentOrder(upsert(previous, entry), elements);
      return sameEntries(previous, next) ? previous : next;
    });
  });

  const [unregisterQuestion] = useState(() => (key: string) => {
    elements.delete(key);
    setQuestions((previous) => previous.filter((question) => question.key !== key));
  });

  const [registerOption] = useState(() => (questionId: string, entry: UserAskOptionEntry, element?: Element | null) => {
    if (element) elements.set(entry.key, element);
    setOptionsByQuestion((previous) => {
      const current = previous[questionId] ?? [];
      const next = inDocumentOrder(upsert(current, entry), elements);
      return sameEntries(current, next) ? previous : { ...previous, [questionId]: next };
    });
  });

  const [unregisterOption] = useState(() => (questionId: string, key: string) => {
    elements.delete(key);
    setOptionsByQuestion((previous) => ({
      ...previous,
      [questionId]: (previous[questionId] ?? []).filter((option) => option.key !== key),
    }));
  });

  const requestedIndex = questions.findIndex((question) => question.key === requested.key);
  const activeIndex = requestedIndex === -1 ? Math.max(0, Math.min(requested.index, questions.length - 1)) : requestedIndex;
  const activeQuestion = questions[activeIndex];

  function optionsFor(questionId: string) {
    return optionsByQuestion[questionId] ?? [];
  }

  function allowsMultiple(questionId: string) {
    return questions.find((question) => question.id === questionId)?.multiple === true;
  }

  function selectedKeysFor(questionId: string) {
    const explicit = selections[questionId];
    if (explicit) return explicit;
    const defaults = questions.find((question) => question.id === questionId)?.defaultValues;
    if (defaults === undefined) return [];
    return optionsFor(questionId)
      .filter((option) => !option.freeform && defaults.includes(option.value))
      .map((option) => option.key);
  }

  function selectionFor(questionId: string) {
    return selectedKeysFor(questionId)[0];
  }

  function isSelected(questionId: string, optionKey: string) {
    return selectedKeysFor(questionId).includes(optionKey);
  }

  function select(questionId: string, optionKey: string) {
    if (!allowsMultiple(questionId)) {
      setSelections((previous) => ({ ...previous, [questionId]: [optionKey] }));
      return;
    }
    const derived = selectedKeysFor(questionId);
    setSelections((previous) => {
      const current = previous[questionId] ?? derived;
      const next = current.includes(optionKey) ? current.filter((entry) => entry !== optionKey) : [...current, optionKey];
      return { ...previous, [questionId]: next };
    });
  }

  function freeformTextFor(questionId: string) {
    return freeformTexts[questionId] ?? "";
  }

  function setFreeformText(questionId: string, text: string) {
    setFreeformTexts((previous) => ({ ...previous, [questionId]: text }));
  }

  function answerFor(questionId: string) {
    const options = optionsFor(questionId);
    const resolve = (optionKey: string) => {
      const option = options.find((entry) => entry.key === optionKey);
      if (!option) return undefined;
      if (!option.freeform) return option.value;
      const text = freeformTextFor(questionId).trim();
      return text.length > 0 ? text : undefined;
    };
    const values = selectedKeysFor(questionId)
      .map(resolve)
      .filter((value): value is string => value !== undefined);
    if (!allowsMultiple(questionId)) return values[0];
    return values.length > 0 ? values : undefined;
  }

  const canContinue = activeQuestion !== undefined && answerFor(activeQuestion.id) !== undefined;
  const isLastQuestion = activeIndex === questions.length - 1;

  function goTo(index: number) {
    const targetIndex = Math.max(0, Math.min(index, questions.length - 1));
    if (targetIndex !== activeIndex) setHasNavigated(true);
    setRequested({ key: questions[targetIndex]?.key, index: targetIndex });
  }

  function resolveAnswers() {
    const answers: UserAskAnswers = {};
    for (const question of questions) {
      const answer = answerFor(question.id);
      if (answer !== undefined) answers[question.id] = answer;
    }
    return answers;
  }

  function advance() {
    if (!canContinue) return;
    if (isLastQuestion) onComplete?.(resolveAnswers());
    else goTo(activeIndex + 1);
  }

  function dismiss() {
    onDismiss?.();
  }

  function isTabStop(questionId: string, optionKey: string) {
    if (allowsMultiple(questionId)) return true;
    const options = optionsFor(questionId);
    const selectedKey = selectionFor(questionId);
    const selected = options.find((option) => option.key === selectedKey && !option.disabled);
    return (selected ?? options.find((option) => !option.disabled))?.key === optionKey;
  }

  function selectDigit(digit: number) {
    if (!activeQuestion) return;
    const option = optionsFor(activeQuestion.id)[digit - 1];
    if (option && !option.disabled) select(activeQuestion.id, option.key);
  }

  function moveActiveOption(event: KeyboardEvent<HTMLElement>, delta: number) {
    if (!activeQuestion) return;
    const group = event.currentTarget.querySelector('[data-slot="question"][data-active]');
    const rows = [...(group?.querySelectorAll<HTMLElement>('[data-slot="option"]:not([disabled])') ?? [])];
    if (rows.length === 0) return;
    const focused = rows.findIndex((candidate) => candidate.contains(document.activeElement));
    let start = focused;
    if (focused === -1) start = delta > 0 ? -1 : 0;
    const row = rows[(start + delta + rows.length) % rows.length];
    const target = row?.matches("button, input") ? row : row?.querySelector<HTMLElement>("input, button");
    target?.focus();
    if (!allowsMultiple(activeQuestion.id) && target?.matches("button")) target.click();
  }

  function handleEnter(event: KeyboardEvent<HTMLElement>) {
    if (event.target instanceof Element && event.target.closest('button:not([role="radio"]):not([role="checkbox"]), a[href]')) return;
    event.preventDefault();
    // A held Enter must not run through every pre-selected question and submit.
    if (!event.repeat) advance();
  }

  function handleOptionKey(event: KeyboardEvent<HTMLElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const editable = event.target instanceof Element ? event.target.closest("input, textarea, [contenteditable]") : null;
    // Vertical arrows do nothing in a one-line input, so they leave the selected freeform row; otherwise a radiogroup dead-ends there.
    const leavesFreeform =
      editable?.matches('[data-slot="option-input"]') === true && !event.shiftKey && (event.key === "ArrowUp" || event.key === "ArrowDown");
    if (editable && !leavesFreeform) return;
    const delta = arrowDeltas[event.key];
    if (delta !== undefined) {
      event.preventDefault();
      moveActiveOption(event, delta);
      return;
    }
    if (/^[1-9]$/.test(event.key)) {
      // preventDefault: selecting freeform option moves focus into its input before keypress — without this digit would be typed there.
      event.preventDefault();
      selectDigit(Number(event.key));
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229) return;
    // React bubbles keys out of portals: a digit pressed in a popup opened from the card picks no answer.
    if (!(event.target instanceof Node && event.currentTarget.contains(event.target))) return;
    if (event.key === "Escape") {
      event.preventDefault();
      dismiss();
    } else if (event.key === "Enter") {
      handleEnter(event);
    } else {
      handleOptionKey(event);
    }
  }

  return {
    questions,
    activeIndex,
    activeQuestion,
    hasNavigated,
    canContinue,
    isLastQuestion,
    registerQuestion,
    unregisterQuestion,
    registerOption,
    unregisterOption,
    optionsFor,
    allowsMultiple,
    selectionFor,
    isSelected,
    isTabStop,
    select,
    freeformTextFor,
    setFreeformText,
    answerFor,
    resolveAnswers,
    goTo,
    advance,
    dismiss,
    handleKeyDown,
  };
}
