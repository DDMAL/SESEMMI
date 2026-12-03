import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import Home from "@/app/page";
import { Providers } from "@/app/providers";

it("links to the public database release once, beside the application name", () => {
  const html = renderToStaticMarkup(
    <Providers>
      <Home />
    </Providers>,
  );
  const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0];
  expect(header).toContain("Powered by the LinkedMusic Database</a>");
  expect(header).toContain('href="https://zenodo.org/records/24694176"');
  expect(html.match(/href="https:\/\/zenodo\.org\//g)).toHaveLength(1);
  expect(html).not.toContain("#data-credits");
});
