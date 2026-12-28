// Squeezed Into the Night Shift
// One picture: a penguin too big for the tiny lighthouse lamp room,
// cranking the lit lamp for three sleepy boats.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const TITLE = "Squeezed Into the Night Shift";
const MAX_PICTURE_BYTES = 1048576;
const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "picture.jpg");
const outDir = process.argv[2] ?? "/output";
const outFile = join(outDir, "entry.png");

function publish(): void {
  const bytes = statSync(picture).size;
  if (bytes <= 0 || bytes > MAX_PICTURE_BYTES) {
    throw new Error(`picture size out of gate: ${bytes}`);
  }
  mkdirSync(outDir, { recursive: true });
  copyFileSync(picture, outFile);
  console.log(`wrote ${outFile} (${bytes} bytes)`);
}

publish();
