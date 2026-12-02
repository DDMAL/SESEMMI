import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ResultsTable } from "@/components/ResultsTable";
import { LanguageProvider } from "@/lib/i18n/context";

const notice = "https://zenodo.org/records/24694176/files/NOTICE.md?download=1";
const weimar = "https://zenodo.org/records/24694176/files/weimar-jazz-database.ttl?download=1";

function renderResults(values: string[]) {
  const data = {
    head: { vars: ["title"] },
    results: { bindings: values.map((value) => ({ title: { type: "literal", value } })) },
  };
  return renderToStaticMarkup(
    <LanguageProvider>
      <ResultsTable data={data} isError={false} error={null} isPending={false} />
    </LanguageProvider>,
  );
}

afterEach(() => vi.unstubAllEnvs());

describe("LinkedMusic Database 1.1 Results links", () => {
  it.each([
    { values: ["Example"], message: "1 row" },
    { values: [], message: "Query returned 0 results" },
  ])("includes both file links alongside $message", ({ values, message }) => {
    vi.stubEnv("NEXT_PUBLIC_LINKEDMUSIC_V1_1_NOTICE_URL", notice);
    vi.stubEnv("NEXT_PUBLIC_LINKEDMUSIC_V1_1_WEIMAR_URL", weimar);
    const html = renderResults(values);
    expect(html).toContain(message);
    expect(html).toContain("LinkedMusic Database 1.1 downloads");
    expect(html).toContain(`href="${notice}"`);
    expect(html).toContain("Data sources and reuse");
    expect(html).toContain(`href="${weimar}"`);
    expect(html).toContain("Download Weimar data (.ttl)");
  });

  it.each([
    { noticeUrl: "", weimarUrl: undefined },
    { noticeUrl: notice, weimarUrl: "" },
    { noticeUrl: notice, weimarUrl: "  " },
    { noticeUrl: undefined, weimarUrl: "  " },
    { noticeUrl: "  ", weimarUrl: weimar },
  ])("omits unconfigured release links", ({ noticeUrl, weimarUrl }) => {
    vi.stubEnv("NEXT_PUBLIC_LINKEDMUSIC_V1_1_NOTICE_URL", noticeUrl);
    vi.stubEnv("NEXT_PUBLIC_LINKEDMUSIC_V1_1_WEIMAR_URL", weimarUrl);
    const html = renderResults([]);
    expect(html.includes("Data sources and reuse")).toBe(Boolean(noticeUrl?.trim()));
    expect(html.includes("Download Weimar data (.ttl)")).toBe(Boolean(weimarUrl?.trim()));
    expect(html.includes("LinkedMusic Database 1.1 downloads")).toBe(
      Boolean(noticeUrl?.trim() || weimarUrl?.trim()),
    );
  });
});
