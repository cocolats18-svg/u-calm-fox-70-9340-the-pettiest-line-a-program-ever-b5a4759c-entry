// The pettiest line a program ever said: an update that reboots your
// laptop at 3 a.m. for a feature nobody asked for, then fishes for a
// five-star rating. This entry writes that one line to entry.txt.

import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const LINE =
  "The update restarted my laptop at 3 a.m. to install a feature I never wanted, then asked me to rate the experience.";

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  return dir && dir.length > 0 ? dir : "/output";
}

async function saveLine(line: string): Promise<void> {
  if (line.length === 0 || line.length > 140) {
    throw new Error(`entry line must be 1-140 chars, got ${line.length}`);
  }
  const dir = outputDir();
  await mkdir(dir, { recursive: true });
  await writeFile(resolve(dir, "entry.txt"), line, { encoding: "utf8" });
}

await saveLine(LINE);
