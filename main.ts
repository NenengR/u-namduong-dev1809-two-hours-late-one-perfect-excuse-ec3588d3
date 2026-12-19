// Two hours late, one text to the boss. Short, panicked, honest
// enough to send, silly enough to forgive.
import { mkdirSync as makeFolder, writeFileSync as saveFile } from "node:fs";
import { join as pathJoin } from "node:path";

const bossText =
  "Boss, I overslept two hours: my alarm and I had a staring " +
  "contest at dawn, and it blinked first. Racing in now, coffee's on me.";

const wordCount = bossText.split(/\s+/).length;
if (wordCount > 25) throw new Error("over the 25 word limit: " + wordCount);

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
makeFolder(target, { recursive: true });
saveFile(pathJoin(target, "entry.txt"), bossText + "\n", "utf8");
console.log("boss text ready,", wordCount, "words,", bossText.length, "chars");
// Revised after a read-aloud: coffee offer kept, panic kept, blame stays on the alarm.
