"use client";

import { useSyncExternalStore } from "react";

import type { Generation } from "./theme-generation";

type GenerationState = {
  // the saved skin these turns belong to; the live buffer wins over the saved copy only while they match
  skinId: string | null;
  generations: Generation[];
  isOpen: boolean;
  isRunning: boolean;
};

// A generated theme may select a skin that scrolls the page instead of an inset viewport, and that
// choice remounts everything under PageLayout — this drawer included. Keeping the log and the open flag
// outside React means the drawer comes back up where it left off instead of vanishing at the finish line.
// The abort handle lives here for the same reason: a remounted drawer still has to stop the run it shows.
let state: GenerationState = { skinId: null, generations: [], isOpen: false, isRunning: false };
let activeRun: AbortController | null = null;
const listeners = new Set<() => void>();

function setState(next: GenerationState) {
  state = next;
  for (const listener of listeners) listener();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const emptyState: GenerationState = { skinId: null, generations: [], isOpen: false, isRunning: false };

export function useGenerationState(): GenerationState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => emptyState,
  );
}

export function setDrawerOpen(isOpen: boolean) {
  setState({ ...state, isOpen });
}

export function startRun(): AbortSignal {
  activeRun = new AbortController();
  setState({ ...state, isRunning: true });
  return activeRun.signal;
}

export function stopRun() {
  activeRun?.abort();
}

export function finishRun() {
  activeRun = null;
  setState({ ...state, isRunning: false });
}

export function generationState() {
  return state;
}

export function beginTurn(skinId: string | null, earlierTurns: readonly Generation[], generation: Generation) {
  setState({ ...state, skinId, generations: [...earlierTurns, generation] });
}

export function linkConversation(skinId: string) {
  setState({ ...state, skinId });
}

export function resetConversation() {
  setState({ ...state, skinId: null, generations: [] });
}

export function updateGeneration(id: string, update: (generation: Generation) => Generation) {
  setState({
    ...state,
    generations: state.generations.map((generation) => (generation.id === id ? update(generation) : generation)),
  });
}
