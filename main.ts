// The pillow pleads its case in a single line.
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const testimony =
  "Your honour, I only held his head because he set three alarms, snoozed them all, and called me 'five more minutes' — I was following orders.";

// Defence rests on obedience: the snooze button gave the orders.
async function plead(): Promise<void> {
  if ([...testimony].length > 160) throw new Error("alibi too long");
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(folder, { recursive: true });
  await writeFile(resolve(folder, "entry.txt"), testimony, "utf8");
}

await plead();
