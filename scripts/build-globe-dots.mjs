// Turns country outlines into the dots drawn on the planet.
//
//   npm install --no-save h3-js
//   node scripts/build-globe-dots.mjs <countries.geojson>
//
// The outlines are the ones the first globe used. Each dot is one land cell of
// Uber's H3 grid, stored as two 16-bit numbers: longitude, then latitude.
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const h3 = await import(
  process.env.H3_PATH
    ? pathToFileURL(resolve(process.env.H3_PATH)).href
    : "h3-js"
);
const { cellToLatLng, polygonToCells } = h3.default ?? h3;
const { features } = JSON.parse(await readFile(process.argv[2], "utf8"));
const cells = new Set();
for (const { geometry } of features) {
  const polygons =
    geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  for (const polygon of polygons) {
    for (const cell of polygonToCells(polygon, 3, true)) cells.add(cell);
  }
}

const dots = new Int16Array(cells.size * 2);
let offset = 0;
for (const cell of [...cells].sort()) {
  const [latitude, longitude] = cellToLatLng(cell);
  dots[offset++] = Math.round((longitude / 180) * 32767);
  dots[offset++] = Math.round((latitude / 90) * 32767);
}
await writeFile("public/globe/land.bin", new Uint8Array(dots.buffer));
console.log(`${cells.size} dots`);
