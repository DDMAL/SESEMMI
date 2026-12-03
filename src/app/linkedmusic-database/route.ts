import { readFile } from "node:fs/promises";

export const dynamic = "force-dynamic";

const publicRelease = "https://zenodo.org/records/24694176";
const headers = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" };

export async function GET() {
  const reviewFile = process.env.LINKEDMUSIC_REVIEW_URL_FILE;
  let location = publicRelease;
  if (reviewFile !== undefined) {
    try {
      const url = new URL((await readFile(reviewFile, "utf8")).trim());
      if (
        url.origin !== "https://zenodo.org" ||
        url.username ||
        url.password ||
        !/^\/records\/\d+\/?$/.test(url.pathname) ||
        !url.searchParams.get("token")?.trim()
      ) {
        throw new Error("Invalid Zenodo preview link");
      }
      location = url.href;
    } catch {
      return new Response("The reviewer dataset preview is unavailable.", { status: 503, headers });
    }
  }
  return new Response(null, { status: 307, headers: { ...headers, Location: location } });
}
