import { isCatalogIntegrationId } from "@/app/(features)/catalog/shared";
import type { IntegrationId } from "@/app/(features)/model/types";
import { isRecord } from "@/components/theme-drawer/is-record";

export const SETUP_STORAGE_KEY = "control-ui-docs-setup";

export const defaultSetupIntegration: IntegrationId = "mastra";

const ROW_ID = "active";
const ROW_KEY = `s:${ROW_ID}`;

function parseRows(stored: string) {
  try {
    const rows: unknown = JSON.parse(stored);
    return isRecord(rows) ? rows : {};
  } catch {
    return {};
  }
}

// The rows keep the format TanStack DB saved them in: earlier visits stored it, and older open tabs still read it.
function storedPreference(stored: string | null) {
  if (stored === null) return undefined;
  const rows = parseRows(stored);
  const row = rows[ROW_KEY] ?? rows[ROW_ID];
  if (!isRecord(row) || typeof row.versionKey !== "string" || !isRecord(row.data)) return undefined;
  return row.data.id === ROW_ID ? row.data : undefined;
}

export function parseSetupIntegration(stored: string | null): IntegrationId {
  const integration = storedPreference(stored)?.integration;
  return typeof integration === "string" && isCatalogIntegrationId(integration) ? integration : defaultSetupIntegration;
}

export function serializeSetupIntegration(stored: string | null, integration: IntegrationId) {
  // Other tabs only pick up a row whose versionKey changed. `crypto.randomUUID` is missing on plain-HTTP dev hosts.
  const versionKey = `${Date.now()}-${Math.random()}`;
  return JSON.stringify({ [ROW_KEY]: { versionKey, data: { ...storedPreference(stored), id: ROW_ID, integration } } });
}
