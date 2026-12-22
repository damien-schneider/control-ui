"use client";

import { useSyncExternalStore } from "react";
import type { SetupPreferenceUpdate } from "@/app/(features)/model/types";
import { defaultSetupIntegration, parseSetupIntegration, SETUP_STORAGE_KEY, serializeSetupIntegration } from "./setup-preference-storage";

const sameTabSubscribers = new Set<() => void>();

const subscribeToHydration = () => () => {};
const getHydratedClientSnapshot = () => true;
const getHydratedServerSnapshot = () => false;

function subscribeToSetupPreference(onChange: () => void) {
  sameTabSubscribers.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    sameTabSubscribers.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readSetupIntegration() {
  try {
    return parseSetupIntegration(localStorage.getItem(SETUP_STORAGE_KEY));
  } catch {
    return defaultSetupIntegration;
  }
}

const readDefaultSetupIntegration = () => defaultSetupIntegration;

export function useDocsSetupIntegration() {
  return useSyncExternalStore(subscribeToSetupPreference, readSetupIntegration, readDefaultSetupIntegration);
}

export function updateDocsSetupPreference({ integration = readSetupIntegration() }: SetupPreferenceUpdate) {
  localStorage.setItem(SETUP_STORAGE_KEY, serializeSetupIntegration(localStorage.getItem(SETUP_STORAGE_KEY), integration));
  for (const onChange of sameTabSubscribers) onChange();
}

export function useIsHydrated() {
  return useSyncExternalStore(subscribeToHydration, getHydratedClientSnapshot, getHydratedServerSnapshot);
}
