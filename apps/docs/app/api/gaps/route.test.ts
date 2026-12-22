import { expect, spyOn, test } from "bun:test";

const workingDirectory = spyOn(process, "cwd").mockReturnValue("/dev/null");
const { POST } = await import("./route");
workingDirectory.mockRestore();

function postGap(body: unknown) {
  return POST(new Request("http://localhost/api/gaps", { method: "POST", body: JSON.stringify(body) }));
}

test("gap reports reject oversized fields", async () => {
  const response = await postGap({ item: "button", reason: "x".repeat(2001) });

  expect(response.status).toBe(400);
  expect(await response.json()).toMatchObject({ code: "ERR_INVALID_GAP" });
});

test("a deployment that cannot write to disk answers 503 instead of crashing", async () => {
  const response = await postGap({ item: "button", reason: "no icon slot" });

  expect(response.status).toBe(503);
  expect(await response.json()).toMatchObject({ code: "ERR_GAP_STORAGE" });
});
