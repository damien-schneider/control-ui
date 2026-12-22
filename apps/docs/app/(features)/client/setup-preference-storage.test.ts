import { describe, expect, test } from "bun:test";
import { createCollection, localStorageCollectionOptions } from "@tanstack/react-db";
import type { IntegrationId } from "@/app/(features)/model/types";
import { parseSetupIntegration, SETUP_STORAGE_KEY, serializeSetupIntegration } from "./setup-preference-storage";

function tanStackStore(initial: string | null) {
  let stored = initial;
  const collection = createCollection(
    localStorageCollectionOptions<{ id: string; integration: IntegrationId }, string>({
      storageKey: SETUP_STORAGE_KEY,
      getKey: (preference) => preference.id,
      startSync: true,
      storage: {
        getItem: () => stored,
        setItem: (_key, value) => {
          stored = value;
        },
        removeItem: () => {
          stored = null;
        },
      },
    }),
  );
  return { collection, stored: () => stored };
}

describe("setup preference storage", () => {
  test("reads a preference TanStack DB saved", () => {
    const store = tanStackStore(null);
    store.collection.insert({ id: "active", integration: "ai-sdk" });
    expect(parseSetupIntegration(store.stored())).toBe("ai-sdk");

    store.collection.update("active", (draft) => {
      draft.integration = "mastra";
    });
    expect(parseSetupIntegration(store.stored())).toBe("mastra");
  });

  test("saves a preference TanStack DB can read and update", () => {
    const store = tanStackStore(serializeSetupIntegration(null, "ai-sdk"));
    expect(store.collection.get("active")).toMatchObject({ id: "active", integration: "ai-sdk" });

    store.collection.update("active", (draft) => {
      draft.integration = "mastra";
    });
    expect(parseSetupIntegration(store.stored())).toBe("mastra");
  });

  test("reads rows saved before keys were prefixed and saves them with the prefix", () => {
    const legacy = JSON.stringify({ active: { versionKey: "1", data: { id: "active", integration: "ai-sdk" } } });
    expect(parseSetupIntegration(legacy)).toBe("ai-sdk");
    expect(Object.keys(JSON.parse(serializeSetupIntegration(legacy, "mastra")))).toEqual(["s:active"]);
  });

  test("keeps the other fields of the saved preference and gives every save a new version", () => {
    const stored = JSON.stringify({ "s:active": { versionKey: "1", data: { id: "active", integration: "mastra", note: "kept" } } });
    const saved = JSON.parse(serializeSetupIntegration(stored, "ai-sdk"))["s:active"];
    const savedAgain = JSON.parse(serializeSetupIntegration(stored, "ai-sdk"))["s:active"];
    expect(saved.data).toEqual({ id: "active", integration: "ai-sdk", note: "kept" });
    expect(new Set(["1", saved.versionKey, savedAgain.versionKey]).size).toBe(3);
  });

  test.each([
    ["nothing", null],
    ["text that is not JSON", "not json"],
    ["null", "null"],
    ["a list", "[]"],
    ["a row without a version", JSON.stringify({ "s:active": { data: { id: "active", integration: "ai-sdk" } } })],
    ["a row saved under another id", JSON.stringify({ "s:active": { versionKey: "1", data: { id: "other", integration: "ai-sdk" } } })],
    ["an unknown integration", JSON.stringify({ "s:active": { versionKey: "1", data: { id: "active", integration: "langchain" } } })],
    ["an integration that is not text", JSON.stringify({ "s:active": { versionKey: "1", data: { id: "active", integration: 1 } } })],
  ])("falls back to the default integration for %s and can save over it", (_name, stored) => {
    expect(parseSetupIntegration(stored)).toBe("mastra");
    expect(parseSetupIntegration(serializeSetupIntegration(stored, "ai-sdk"))).toBe("ai-sdk");
  });
});
