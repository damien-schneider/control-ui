import { appendFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

// Swizzle gap-feedback (Astryx `swizzle --gap`): CLI posts here after eject, capturing why item fell short.
// POC persistence: one JSON line/gap in .gaps/gaps.jsonl (gitignored).
// Route stays pure — CLI stamps `ts`, never call Date here.
const gapsDir = path.join(process.cwd(), ".gaps");
const gapsFile = path.join(gapsDir, "gaps.jsonl");
const MAX_FIELD_LENGTH = 2000;

const fitsField = (value: unknown): value is string => typeof value === "string" && value.length <= MAX_FIELD_LENGTH;

export async function POST(request: Request) {
  // request.json() types as Promise<any>; annotate binding to narrow without assertion.
  const payload: { item?: unknown; reason?: unknown; ts?: unknown } | null = await request.json().catch(() => null);
  if (!payload || !fitsField(payload.item) || !fitsField(payload.reason)) {
    return NextResponse.json(
      { error: `Expected { item, reason }, each at most ${MAX_FIELD_LENGTH} characters`, code: "ERR_INVALID_GAP" },
      { status: 400 },
    );
  }

  const entry = {
    item: payload.item,
    reason: payload.reason,
    ...(fitsField(payload.ts) ? { ts: payload.ts } : {}),
  };
  try {
    mkdirSync(gapsDir, { recursive: true });
    appendFileSync(gapsFile, `${JSON.stringify(entry)}\n`);
  } catch {
    return NextResponse.json({ error: "This deployment cannot store gap reports", code: "ERR_GAP_STORAGE" }, { status: 503 });
  }
  return NextResponse.json({ type: "gap", data: entry });
}
