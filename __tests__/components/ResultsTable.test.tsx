import type { ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ResultsTable } from "@/components/ResultsTable";
import { LanguageProvider } from "@/lib/i18n/context";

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

describe("ResultsTable", () => {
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
  ])("renders the $state state without a credits panel", ({ props, marker }) => {
    const html = renderResults(props);
    expect(html).toContain(marker);
    expect(html).not.toMatch(/data-credits|zenodo\.org|Data credits &amp; downloads/);
  });
});
