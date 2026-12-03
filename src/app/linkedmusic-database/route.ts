import { readFile } from "node:fs/promises";

export const dynamic = "force-dynamic";

const headers = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" };

export async function GET() {
  const file = process.env.LINKEDMUSIC_REVIEW_URL_FILE;
  if (file) {
    try {
      const url = new URL((await readFile(file, "utf8")).trim());
      if (
        url.origin === "https://zenodo.org" &&
        !url.username &&
        !url.password &&
        /^\/records\/\d+\/?$/.test(url.pathname) &&
        url.searchParams.get("token")?.trim()
      ) {
        return new Response(null, { status: 307, headers: { ...headers, Location: url.href } });
      }
    } catch {
      // An unreadable file or malformed URL makes the preview unavailable.
    }
  }
  return new Response("The dataset preview is unavailable.", { status: 503, headers });
}
