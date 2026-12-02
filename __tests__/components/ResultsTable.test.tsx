import type { ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ResultsTable } from "@/components/ResultsTable";
import { LanguageProvider } from "@/lib/i18n/context";

const release = "https://zenodo.org/records/24694176";
const weimar = release + "/files/weimar-jazz-database.ttl?download=1";
const releaseKey = "NEXT_PUBLIC_LINKEDMUSIC_V1_1_RELEASE_URL";
const weimarKey = "NEXT_PUBLIC_LINKEDMUSIC_V1_1_WEIMAR_URL";
const data = (values: string[]) => ({
  head: { vars: ["title"] },
  results: { bindings: values.map((value) => ({ title: { type: "literal", value } })) },
});

function renderResults(props: Partial<ComponentProps<typeof ResultsTable>> = {}) {
  return renderToStaticMarkup(
    <LanguageProvider>
      <ResultsTable data={null} isError={false} error={null} isPending={false} {...props} />
    </LanguageProvider>,
  );
}

afterEach(() => vi.unstubAllEnvs());

describe("Data credits & downloads", () => {
  it.each([
    { state: "idle", props: {}, marker: "Run a query" },
    { state: "loading", props: { isPending: true }, marker: "animate-pulse" },
    {
      state: "error",
      props: { isError: true, error: Error("Endpoint offline") },
      marker: "Endpoint offline",
    },
    {
      state: "populated",
      props: { data: data(["Thriving on a Riff"]) },
      marker: "Thriving on a Riff",
    },
    { state: "zero rows", props: { data: data([]) }, marker: "Query returned 0 results" },
  ])("keeps the directory and configured links in the $state state", ({ props, marker }) => {
    vi.stubEnv(releaseKey, " " + release + " ");
    vi.stubEnv(weimarKey, " " + weimar + " ");
    const html = renderResults(props);
    expect(html).toContain(marker);
    expect(html).toContain("Data credits &amp; downloads");
    const releaseLinks = Array.from(
      html.matchAll(/href="(https:\/\/zenodo\.org[^"]*)"/g),
      (match) => match[1],
    );
    expect(releaseLinks).toEqual([release, weimar]);
    const entries = html.match(/<dt\b[\s\S]*?<\/dd>/g) ?? [];
    expect(entries).toHaveLength(12);
    const weimarEntry = entries.find((entry) => entry.includes("Weimar Jazz Database"));
    expect(weimarEntry).toContain(`href="${weimar}"`);
  });

  it.each([
    [undefined, undefined],
    ["  ", ""],
    [release, undefined],
    [release, "  "],
    [undefined, weimar],
    ["  ", weimar],
  ])("keeps credits and omits only unconfigured links (%s, %s)", (record, file) => {
    vi.stubEnv(releaseKey, record);
    vi.stubEnv(weimarKey, file);
    const html = renderResults();
    expect(html).toContain("Data credits &amp; downloads");
    expect(html.match(/<dt\b/g)).toHaveLength(12);
    expect(html.includes("Open LinkedMusic Database 1.1 on Zenodo")).toBe(Boolean(record?.trim()));
    expect(html.includes("Download Weimar data (.ttl)")).toBe(Boolean(file?.trim()));
    expect(html).toContain("The Jazzomat Research Project");
    expect(html).toContain("https://opendatacommons.org/licenses/odbl/1-0/");
    expect(html).not.toMatch(/href="\s*"/);
  });
});
