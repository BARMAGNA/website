import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function GET() {
  const geography = await readFile(
    join(process.cwd(), "src/constants/globe/countries.geojson"),
    "utf8",
  );

  return new Response(geography, {
    headers: {
      "Content-Type": "application/geo+json",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
