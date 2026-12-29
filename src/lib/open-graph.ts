import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";

export const OPEN_GRAPH_SIZE = { width: 1200, height: 630 };

async function loadFont() {
  "use cache";
  cacheLife("max");
  const file = await readFile(
    join(process.cwd(), "src/assets/fonts/AlegreyaSans-Black.ttf"),
  );
  return new Uint8Array(file).buffer;
}

export async function loadLogo() {
  "use cache";
  cacheLife("max");
  const file = await readFile(
    join(process.cwd(), "brand/logo-on-orange.svg"),
    "base64",
  );
  return `data:image/svg+xml;base64,${file}`;
}

export async function getOpenGraphOptions() {
  const data = await loadFont();
  return {
    ...OPEN_GRAPH_SIZE,
    fonts: [{ name: "Alegreya Sans", data, weight: 900 as const }],
  };
}
