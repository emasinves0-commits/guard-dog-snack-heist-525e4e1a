// World's Worst Guard Dog: The Snack Heist
// Wordless comedy image entry: the picture is committed beside this
// entrypoint as entry.png; the program copies it to /output/entry.png,
// the one artifact the judge compares head to head.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [
  join(here, "entry.png"),
  join(process.cwd(), "entry.png"),
];
const source = candidates.find((p) => existsSync(p));
if (!source) {
  throw new Error("entry.png not found beside main.ts");
}

mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/entry.png");
const bytes = statSync("/output/entry.png").size;
console.log(`entry.png written to /output/entry.png (${bytes} bytes)`);
