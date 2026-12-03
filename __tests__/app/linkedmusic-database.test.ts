import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { GET } from "@/app/linkedmusic-database/route";

const key = "LINKEDMUSIC_REVIEW_URL_FILE";
const testPreview = "https://zenodo.org/records/12345?preview=1&token=test-marker";
let directory: string;
let file: string;

beforeEach(async () => {
  directory = await mkdtemp(join(tmpdir(), "sesemmi-dataset-"));
  file = join(directory, "url");
  vi.stubEnv(key, file);
});

afterEach(async () => {
  vi.unstubAllEnvs();
  await rm(directory, { recursive: true, force: true });
});

it("opens the published release on the public site", async () => {
  vi.stubEnv(key, undefined);
  const response = await GET();
  expect(response.status).toBe(307);
  expect(response.headers.get("Location")).toBe("https://zenodo.org/records/24694176");
});

it("opens the runtime preview link without caching it", async () => {
  await writeFile(file, testPreview + "\n");
  const response = await GET();
  expect(response.status).toBe(307);
  expect(response.headers.get("Location")).toBe(testPreview);
  expect(response.headers.get("Cache-Control")).toContain("no-store");
  expect(response.headers.get("Referrer-Policy")).toBe("no-referrer");
});

it.each([
  undefined,
  "",
  "https://zenodo.org/records/24694176",
  "https://example.org/records/12345?token=test-marker",
])("keeps readers on the review site when the preview is unavailable (%s)", async (value) => {
  if (value !== undefined) await writeFile(file, value);
  const response = await GET();
  expect(response.status).toBe(503);
  expect(response.headers.has("Location")).toBe(false);
  expect(response.headers.get("Cache-Control")).toContain("no-store");
});
