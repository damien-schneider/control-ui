"use client";

import { useSyncExternalStore } from "react";

import { CUSTOM_SKINS_STORAGE_KEY, type CustomSkin } from "./custom-skin";
import type { Generation } from "./theme-generation";
import type { ThemeState } from "./types";

const noCustomSkins: readonly CustomSkin[] = [];
const subscribers = new Set<() => void>();
let customSkins = noCustomSkins;
let loading: ReturnType<typeof startCustomSkinStore> | undefined;

async function startCustomSkinStore() {
  const store = await import("./custom-skins");
  const publish = () => {
    customSkins = store.customSkinCollection.toArray;
    for (const onChange of subscribers) onChange();
  };
  store.customSkinCollection.subscribeChanges(publish);
  publish();
  return store;
}

// Most visitors never save a skin, so TanStack DB loads on the first read of a saved one or the first write.
async function customSkinStore() {
  loading ??= startCustomSkinStore();
  try {
    return await loading;
  } catch (error) {
    loading = undefined;
    throw error;
  }
}

function hasSavedCustomSkins() {
  try {
    return localStorage.getItem(CUSTOM_SKINS_STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

function loadSavedCustomSkins() {
  if (hasSavedCustomSkins()) void customSkinStore();
}

function subscribeToCustomSkins(onChange: () => void) {
  subscribers.add(onChange);
  window.addEventListener("storage", loadSavedCustomSkins);
  loadSavedCustomSkins();
  return () => {
    subscribers.delete(onChange);
    if (subscribers.size === 0) window.removeEventListener("storage", loadSavedCustomSkins);
  };
}

export function useCustomSkins() {
  return useSyncExternalStore(
    subscribeToCustomSkins,
    () => customSkins,
    () => noCustomSkins,
  );
}

export async function nameCustomSkin(id: string, name: string) {
  (await customSkinStore()).nameCustomSkin(id, name);
}

export async function writeCustomSkinTheme(theme: ThemeState) {
  if (theme.customSkinId) (await customSkinStore()).writeCustomSkinTheme(theme);
}

export async function writeCustomSkinConversation(id: string, generations: readonly Generation[]) {
  (await customSkinStore()).writeCustomSkinConversation(id, generations);
}

export async function deleteCustomSkin(id: string) {
  (await customSkinStore()).deleteCustomSkin(id);
}
